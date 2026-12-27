---
title: Kubernetes Operator
description: Declarative Kubernetes management of Inference Gateway via Custom Resources - Gateway, Agent, MCP, Orchestrator, and GPU CRDs under core.inference-gateway.com/v1alpha1.
---

# Kubernetes Operator

The Inference Gateway Operator is a Kubernetes controller that manages Inference Gateway and related resources declaratively through Custom Resources (CRs). It is the recommended way to run Inference Gateway on Kubernetes - manage gateways, A2A agents, MCP servers, and chat-channel orchestrators as first-class CRs in the same cluster API your other workloads use.

The operator publishes five CRDs under `core.inference-gateway.com/v1alpha1`:

- `Gateway` - the gateway proxy itself, with providers, auth, MCP, model routing, Gateway API routing, and HPA.
- `Agent` - an A2A worker that an `Orchestrator` (or any A2A client) can dispatch tasks to.
- `MCP` - a Model Context Protocol server.
- `Orchestrator` - runs a chat bot backed by the gateway. It listens on a messaging channel (Telegram today - more channels planned), drives the conversation with an LLM, and can delegate work to `Agent`s and MCP tools.
- `GPU` - leases an externally hosted, GPU-backed inference runtime from a cloud provider.

The API is `v1alpha1` and breaking changes can land between releases.

## Installation

The operator is distributed as pre-rendered manifests on each GitHub release. The `install.yaml` artifact bundles the namespace, CRDs, RBAC, and controller deployment.

The operator also requires the Kubernetes Gateway API standard-channel CRDs - even when Gateway API routing is never used. It watches `gateway.networking.k8s.io/v1` `Gateway` and `HTTPRoute` resources, so without those CRDs the manager fails its cache sync and the pod CrashLoopBackOffs. `install.yaml` does not bundle them. Install separately:

```bash
kubectl apply -f https://github.com/kubernetes-sigs/gateway-api/releases/download/v1.5.1/standard-install.yaml
```

Apply the manifests server-side. `spec.pod.containers` embeds the Kubernetes container and volume schemas, so each CRD is larger than the 256 KB a client-side `kubectl apply` can store in its `last-applied-configuration` annotation - a client-side apply fails with `metadata.annotations: Too long`. Add `--force-conflicts` when upgrading an installation that was made client-side.

```bash
kubectl apply --server-side -f https://github.com/inference-gateway/operator/releases/latest/download/install.yaml
```

For production, pin to a release rather than `latest` (the current release is `v0.27.0`):

```bash
kubectl apply --server-side -f https://github.com/inference-gateway/operator/releases/download/v0.27.0/install.yaml
```

### GitOps

For GitOps (ArgoCD, Flux), point your source at the operator repository's `manifests/` directory at a tagged ref - it contains the same `install.yaml` and a CRD-only `crds.yaml` for split installs.

```yaml
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: inference-gateway-operator
  namespace: argocd
spec:
  project: default
  source:
    repoURL: https://github.com/inference-gateway/operator
    targetRevision: v0.27.0
    path: manifests
  destination:
    server: https://kubernetes.default.svc
    namespace: inference-gateway-system
  syncPolicy:
    automated:
      prune: true
      selfHeal: true
    syncOptions:
      - CreateNamespace=true
      - ServerSideApply=true
```

The equivalent Flux source - Flux applies server-side already, so it needs no extra option:

```yaml
apiVersion: source.toolkit.fluxcd.io/v1
kind: GitRepository
metadata:
  name: inference-gateway-operator
  namespace: flux-system
spec:
  interval: 1h
  url: https://github.com/inference-gateway/operator
  ref:
    tag: v0.27.0
---
apiVersion: kustomize.toolkit.fluxcd.io/v1
kind: Kustomization
metadata:
  name: inference-gateway-operator
  namespace: flux-system
spec:
  interval: 10m
  prune: true
  sourceRef:
    kind: GitRepository
    name: inference-gateway-operator
  path: ./manifests
  targetNamespace: inference-gateway-system
```

At a release tag, `manifests/install.yaml` references that release's operator image, so pinning `targetRevision` (ArgoCD) or `ref.tag` (Flux) pins the operator version as well - no need to fall back to the release asset for a pinned install. On `main` the manifest tracks the most recent release.

## Verification

```bash
kubectl get pods -n inference-gateway-system
kubectl get crd | grep inference-gateway.com

# View operator logs
kubectl logs -n inference-gateway-system deployment/operator-inference-gateway -f
```

Expected output - the operator pod `Running` with a single `operator` container (`1/1`) and all five CRDs:

```bash
NAME                                          READY   STATUS    RESTARTS   AGE
operator-inference-gateway-74c9c5f5b-x4d2k    1/1     Running   0          2m

agents.core.inference-gateway.com          2025-06-21T17:30:00Z
gateways.core.inference-gateway.com        2025-06-21T17:30:00Z
gpus.core.inference-gateway.com            2025-06-21T17:30:00Z
mcps.core.inference-gateway.com            2025-06-21T17:30:00Z
orchestrators.core.inference-gateway.com   2025-06-21T17:30:00Z
```

## Namespace scoping

The shipped operator Deployment sets `WATCH_NAMESPACE_SELECTOR=inference-gateway.com/managed=true`, so **`Gateway`, `Agent`, `MCP` and `GPU` resources are only reconciled in namespaces carrying that label**. In an unlabeled namespace the operator just logs `skipping gateway, namespace does not match WATCH_NAMESPACE_SELECTOR` and creates nothing. `Orchestrator` resources are not namespace-filtered.

Label every namespace you deploy resources into:

```bash
kubectl label namespace <namespace> inference-gateway.com/managed=true
```

To change the scope, edit `WATCH_NAMESPACE_SELECTOR` on the operator Deployment - any valid label selector works, and an empty value makes the operator watch **all** namespaces:

```bash
kubectl set env -n inference-gateway-system deployment/operator-inference-gateway WATCH_NAMESPACE_SELECTOR=
```

The `Gateway`, `Agent`, `MCP` and `GPU` examples on this page assume their namespace is labeled accordingly.

## Custom Resources

### Gateway

Deploys the gateway proxy. Source: [`api/v1alpha1/gateway_types.go`](https://github.com/inference-gateway/operator/blob/main/api/v1alpha1/gateway_types.go).

| Field                                                                                                          | Description                                                                                                                                                                                |
| -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `replicas`                                                                                                     | Pod count (1-100, default `1`).                                                                                                                                                            |
| `image`                                                                                                        | Container image, default `ghcr.io/inference-gateway/inference-gateway:0.69.1`. See [Pod security](#pod-security).                                                                          |
| `environment`                                                                                                  | One of `development`, `staging`, `production` (default `production`).                                                                                                                      |
| `server.port` / `server.host` / `server.timeouts` / `server.tls`                                               | HTTP server settings. See [Gateway Server (`spec.server`)](#gateway-server-spec-server).                                                                                                   |
| `client.tls.{caRef,certificateRef,keyRef}`                                                                     | TLS material for outbound provider calls. See [Mutual TLS (`clientCARef` and `spec.client.tls`)](#mutual-tls-clientcaref-and-spec-client-tls).                                             |
| `auth.enabled` / `auth.provider` / `auth.oidc`                                                                 | Authentication. `provider` is `oidc`, `jwt`, or `basic`. See [Authentication (OIDC)](#authentication-oidc).                                                                                |
| `providers[]`                                                                                                  | Each item: `name`, `enabled`, and an `env` list of `corev1.EnvVar`. Provider keys are passed through unchanged.                                                                            |
| `telemetry.enabled` / `telemetry.metrics.{enabled,host,port}`                                                  | OpenTelemetry metrics. `metrics.host` and `metrics.port` configure the gateway process - see [Gateway Server (`spec.server`)](#gateway-server-spec-server).                                |
| `telemetry.traces.exporter.otlp.endpoint`                                                                      | Tracing. With `telemetry.enabled: true`, it sets `TELEMETRY_TRACING_ENABLED=true` and `TELEMETRY_TRACING_OTLP_ENDPOINT` on the gateway container.                                          |
| `mcp.enabled` / `mcp.expose` / `mcp.resourceUrl` / `mcp.toolMode` / `mcp.timeouts`                             | MCP client configuration. See [MCP Servers (`spec.mcp`)](#mcp-servers-spec-mcp).                                                                                                           |
| `mcp.servers[]` / `mcp.serviceDiscovery`                                                                       | Static MCP servers (`name`, `url`) and discovery of `MCP` CRs by label selector. Both feed `MCP_SERVERS`. `mcp.healthCheck` tunes the gateway's health polling of all of them.             |
| `a2a.enabled` / `a2a.resourceUrl` / `a2a.timeouts` / `a2a.cardRefreshInterval`                                 | Turn the gateway into an A2A server. See [A2A Agents (`spec.a2a`)](#a2a-agents-spec-a2a).                                                                                                  |
| `a2a.agents[]` / `a2a.serviceDiscovery`                                                                        | Static agents (`name`, `url`) and discovery of `Agent` CRs by label selector. Both feed `A2A_AGENTS`.                                                                                      |
| `service.{type,port,annotations}`                                                                              | Kubernetes Service for the gateway. See [Gateway Service (`spec.service`)](#gateway-service-spec-service).                                                                                 |
| `routing.{enabled,config,configMapRef}`                                                                        | Gateway-native round-robin model routing (`ROUTING_ENABLED` / `ROUTING_CONFIG_PATH`). Distinct from `gatewayAPI`. See [Model Routing](#model-routing).                                     |
| `gatewayAPI.{enabled,gateway,httpRoute}`                                                                       | North-south traffic via the Kubernetes Gateway API (`gateway.networking.k8s.io`). Successor to the removed `ingress` field. See [Routing (Gateway API)](#routing-gateway-api).             |
| `hpa.{enabled,config}`                                                                                         | Wraps a `HorizontalPodAutoscalerSpec`. See the [Kubernetes HPA docs](https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/) for the `metrics[]` and `behavior` shape. |
| `guardrails.{enabled,failMode,externalUrl,externalTimeout,configMapRef}`                                       | OPA/Rego policy enforcement. See [Guardrails (`spec.guardrails`)](#guardrails-spec-guardrails).                                                                                            |
| `audio.enabled`                                                                                                | Serve the gateway's Audio API (`AUDIO_ENABLED`, default `false`). See [Audio (`spec.audio`)](#audio-spec-audio).                                                                           |
| `transcriptions.enabled`                                                                                       | Serve the gateway's Transcriptions API (`TRANSCRIPTIONS_ENABLED`, default `false`). See [Transcriptions (`spec.transcriptions`)](#transcriptions-spec-transcriptions).                     |
| `serviceAccount.{create,name}`                                                                                 | Pod service account.                                                                                                                                                                       |
| `resources.requests` / `resources.limits`                                                                      | CPU and memory.                                                                                                                                                                            |
| `pod.{labels,annotations,containers,initContainers,volumes,nodeSelector,tolerations,affinity,securityContext}` | Shapes the pods the operator creates. See [Pod customization (`spec.pod`)](#pod-customization-spec-pod).                                                                                   |

Provider env vars referenced via Secrets follow the standard `valueFrom.secretKeyRef` pattern - see [Configuration](/configuration/) for the full list of variables each provider accepts.

For [GreenPT](/supported-providers/#greenpt-provider), use an operator build that lists `greenpt` as a supported provider and a gateway image with GreenPT support. Set `spec.providers[].name` to `greenpt` and `enabled` to `true`. In that provider's `env` list, load `GREENPT_API_KEY` from a Secret using `valueFrom.secretKeyRef`. Set [`GREENPT_API_URL`](/configuration/#greenpt) only to override the default EU endpoint (`https://api.greenpt.ai/v1`).

### Gateway Server (`spec.server`)

`spec.server.host`, `spec.server.port`, `spec.telemetry.metrics.host` and `spec.telemetry.metrics.port` configure the **gateway process itself**, not just the Deployment ports, probes and Service. The controller emits them as `SERVER_HOST`, `SERVER_PORT`, `TELEMETRY_METRICS_HOST` and `TELEMETRY_METRICS_PORT` on the gateway container, so any value in the CRD's `1024`-`65535` range works - not only the defaults:

```yaml
apiVersion: core.inference-gateway.com/v1alpha1
kind: Gateway
metadata:
  name: my-gateway
  namespace: inference-gateway
spec:
  server:
    host: 0.0.0.0
    port: 9000
  telemetry:
    enabled: true
    metrics:
      enabled: true
      host: 0.0.0.0
      port: 9465
```

| Field                    | Env var                  | Default   | Notes                                                                                                                                                                                                                                             |
| ------------------------ | ------------------------ | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `server.host`            | `SERVER_HOST`            | `0.0.0.0` | Bind address. Keep the default - a loopback address makes kubelet probes fail.                                                                                                                                                                    |
| `server.port`            | `SERVER_PORT`            | `8080`    | Also used for the single server container port (`http`, or `https` under TLS), the liveness and readiness probes, and the Service.                                                                                                                |
| `telemetry.metrics.host` | `TELEMETRY_METRICS_HOST` | `0.0.0.0` | Metrics bind address, independent of `server.host`. The default keeps Prometheus and ServiceMonitor scrapes working even when `server.host` is a narrower interface. Gateway only, emitted under the same conditions as `telemetry.metrics.port`. |
| `telemetry.metrics.port` | `TELEMETRY_METRICS_PORT` | `9464`    | Emitted only when both `telemetry.enabled` and `telemetry.metrics.enabled` are `true`.                                                                                                                                                            |

`spec.server` itself defaults to `{}`, so omitting the block still yields `host: 0.0.0.0` and `port: 8080` - the API server writes them into the stored object, and `kubectl get gateways` prints `8080` in the `PORT` column without any explicit `spec.server.port`.

The operator does not set `TELEMETRY_METRICS_HOST`, so the `/metrics` server binds the same address as `server.host`. With the default `0.0.0.0`, Prometheus can scrape the metrics port from inside the cluster. The endpoint has no authentication - see [Enabling Telemetry](/observability/#enabling-telemetry).

#### Server timeouts (`spec.server.timeouts`)

`spec.server.timeouts.read`, `write` and `idle` reach the gateway container as `SERVER_READ_TIMEOUT`, `SERVER_WRITE_TIMEOUT` and `SERVER_IDLE_TIMEOUT`:

```yaml
spec:
  server:
    timeouts:
      read: 60s
      write: 120s
      idle: 300s
```

The defaults depend on whether the `timeouts` block is present. Set it - even as `timeouts: {}` - and the CRD defaults (`60s` / `60s` / `300s`) fill any field left out and replace the gateway's own. Omit it and no variable is emitted, so the gateway keeps its built-in defaults (`30s` / `30s` / `120s`). Older operators accepted the block but never passed it to the gateway.

Operators older than the release that wired these variables up only shaped the Deployment and Service, so a non-default port left the gateway listening on `8080`/`9464` while the probes targeted the new port and the pod never became Ready.

#### TLS (`spec.server.tls`)

With `spec.server.tls.enabled: true` the controller mounts the certificate material into the pod and points `SERVER_TLS_CERT_PATH` and `SERVER_TLS_KEY_PATH` at the mounted files.

TLS is served on `spec.server.port` (default `8080`) - there is no separate `8443` listener. The rendered objects follow that single port:

- The gateway container declares exactly one server port, `spec.server.port`, named `https` instead of `http`. No extra `8443` container port is created.
- The liveness and readiness probes switch to `scheme: HTTPS` against that port, so the pod becomes Ready without any extra configuration. A kubelet speaking plain HTTP to a TLS listener gets an HTTP 400 back and the pod never passes its readiness check.
- The Service exposes one main port, named `https` and targeting the container port by name. No extra `8443` Service port is created, and with no `spec.server.port` the Service and `status.url` use the real default `8080`.

Breaking change for anything that selects the gateway Service port by name: under TLS that name is now `https`, not `http`. Update `HTTPRoute` backend refs, `ServiceMonitor`s and any other named-port selectors. Operators older than the release that made this change rendered HTTP probes plus the extra `8443` ports and assumed `8443` when `spec.server.port` was unset.

To keep serving TLS on `8443`, set `spec.server.port: 8443` explicitly.

`certificateRef` and `keyRef` are both `SecretKeySelector`s (`name` plus `key`). Each is mounted from its own Secret, under its own directory:

```yaml
spec:
  server:
    tls:
      enabled: true
      certificateRef:
        name: my-certs
        key: server.pem
      keyRef:
        name: my-keys
        key: server-key.pem
```

```sh
SERVER_TLS_CERT_PATH=/app/tls/cert/server.pem
SERVER_TLS_KEY_PATH=/app/tls/key/server-key.pem
```

When a reference is unset, the controller falls back to the conventional `inference-gateway-tls` Secret mounted at `/app/tls` with the standard `tls.crt` / `tls.key` keys - the shape cert-manager produces:

```yaml
spec:
  server:
    tls:
      enabled: true
```

```sh
SERVER_TLS_CERT_PATH=/app/tls/tls.crt
SERVER_TLS_KEY_PATH=/app/tls/tls.key
```

The fallback Secret must exist in the Gateway's namespace, otherwise the pod stays pending on the missing volume. Setting only one of the two references mounts both that reference and the fallback Secret, so the unset side keeps its `/app/tls` path.

#### Mutual TLS (`clientCARef` and `spec.client.tls`)

Mutual TLS has two independent directions, and the CRD keeps them apart: inbound callers are verified through `spec.server.tls.clientCARef`, outbound provider calls are configured under the top-level `spec.client.tls`. Each field is a `SecretKeySelector` mounted read-only into its own directory, and the env var it drives points at the mounted file. See [Mutual TLS](/configuration/#mutual-tls) for what the gateway does with each variable.

| Field                       | Env var                     | Mount path             | Direction |
| --------------------------- | --------------------------- | ---------------------- | --------- |
| `server.tls.clientCARef`    | `SERVER_TLS_CLIENT_CA_PATH` | `/app/tls/client-ca`   | Inbound   |
| `client.tls.caRef`          | `CLIENT_TLS_CA_PATH`        | `/app/tls/client/ca`   | Outbound  |
| `client.tls.certificateRef` | `CLIENT_TLS_CERT_PATH`      | `/app/tls/client/cert` | Outbound  |
| `client.tls.keyRef`         | `CLIENT_TLS_KEY_PATH`       | `/app/tls/client/key`  | Outbound  |

`clientCARef` builds on server TLS. `spec.client.tls` is independent of it: a gateway can present a certificate to a provider without serving TLS itself, and `caRef` is valid on its own. Two CRD rules reject the Gateway at admission rather than letting a half-configured pod start:

| Rule                                                               | Message                                                           |
| ------------------------------------------------------------------ | ----------------------------------------------------------------- |
| `server.tls.clientCARef` needs `server.tls.enabled: true`          | `spec.server.tls.clientCARef needs spec.server.tls.enabled: true` |
| `client.tls.certificateRef` and `client.tls.keyRef` come as a pair | `spec.client.tls needs certificateRef and keyRef together`        |

With `clientCARef` set, the liveness and readiness probes switch from `httpGet` to `tcpSocket` on the server port. The kubelet has no client certificate to offer, so an `httpGet` probe fails the TLS handshake whatever its `scheme` is, and the pod would never become Ready. Plain server TLS without a client CA keeps `httpGet` with `scheme: HTTPS`.

A `tcpSocket` probe only proves the listener accepts connections, it does not call `/health`. A gateway that is listening but unhealthy stays Ready under inbound mTLS, so lean on metrics or an external probe that does present a certificate.

##### Example: cert-manager mTLS

cert-manager writes `tls.crt`, `tls.key` and `ca.crt` into one Secret, so the issuing CA is already one more key off the Secret the server keypair comes from. Naming it `inference-gateway-tls` also lets `certificateRef` and `keyRef` stay unset and fall back to `/app/tls`:

```yaml
apiVersion: cert-manager.io/v1
kind: Certificate
metadata:
  name: inference-gateway-tls
  namespace: inference-gateway
spec:
  secretName: inference-gateway-tls
  issuerRef:
    name: internal-ca
    kind: ClusterIssuer
  dnsNames:
    - inference-gateway.inference-gateway.svc.cluster.local
---
apiVersion: core.inference-gateway.com/v1alpha1
kind: Gateway
metadata:
  name: inference-gateway
  namespace: inference-gateway
spec:
  server:
    tls:
      enabled: true
      clientCARef:
        name: inference-gateway-tls
        key: ca.crt
  client:
    tls:
      caRef:
        name: provider-mtls
        key: ca.crt
      certificateRef:
        name: provider-mtls
        key: tls.crt
      keyRef:
        name: provider-mtls
        key: tls.key
```

That renders:

```sh
SERVER_TLS_CERT_PATH=/app/tls/tls.crt
SERVER_TLS_KEY_PATH=/app/tls/tls.key
SERVER_TLS_CLIENT_CA_PATH=/app/tls/client-ca/ca.crt
CLIENT_TLS_CA_PATH=/app/tls/client/ca/ca.crt
CLIENT_TLS_CERT_PATH=/app/tls/client/cert/tls.crt
CLIENT_TLS_KEY_PATH=/app/tls/client/key/tls.key
```

Callers now need a certificate signed by `internal-ca`, which another cert-manager `Certificate` can issue into a Secret the client pod mounts. The `provider-mtls` Secret above is the client identity the gateway presents to a provider that requires mTLS - drop the whole `spec.client` block when no provider asks for one.

### Gateway Service (`spec.service`)

The operator creates a Service for each Gateway. `type` defaults to `ClusterIP`. Use `LoadBalancer` (or `NodePort`) to expose the gateway outside the cluster, passing cloud load balancer options via `annotations`:

```yaml
apiVersion: core.inference-gateway.com/v1alpha1
kind: Gateway
metadata:
  name: my-gateway
  namespace: inference-gateway
spec:
  service:
    type: LoadBalancer
    annotations:
      service.beta.kubernetes.io/aws-load-balancer-type: nlb
      service.beta.kubernetes.io/aws-load-balancer-scheme: internet-facing
```

These fields require operator v0.27.0 or later - older operators silently ignore `type` and `annotations` and create the Service as the API server default (`ClusterIP`, no annotations).

`annotations` are authoritative on the operator-owned Service: the reconcile loop matches the Service's annotations to `spec.service.annotations` exactly, so removing a key from the spec removes it from the Service.

### Agent

Deploys an A2A worker. Agents are dispatched to by an `Orchestrator`, by a `Gateway` with [`spec.a2a`](#a2a-agents-spec-a2a) enabled, or by any other A2A client. The agent typically calls back into the gateway for its own LLM completions via `agent.llm.baseURL`. Source: [`api/v1alpha1/agent_types.go`](https://github.com/inference-gateway/operator/blob/main/api/v1alpha1/agent_types.go). See [A2A Integration](/a2a/) for protocol background.

| Field                                                                                                          | Description                                                                                                            |
| -------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `image`                                                                                                        | Required agent container image.                                                                                        |
| `port` / `host` / `readTimeout` / `writeTimeout` / `idleTimeout`                                               | HTTP server settings (defaults: `8080`, `0.0.0.0`, `30s`, `30s`, `60s`).                                               |
| `logging.{level,format}`                                                                                       | Defaults: `info`, `json`.                                                                                              |
| `tls.{enabled,secretRef}`                                                                                      | TLS for the agent's HTTP server.                                                                                       |
| `agent.maxConversationHistory` / `agent.maxChatCompletionIterations` / `agent.maxRetries`                      | LLM loop limits (defaults `10`, `5`, `3`).                                                                             |
| `agent.llm.baseURL`                                                                                            | LLM endpoint (typically the gateway URL).                                                                              |
| `agent.llm.model`                                                                                              | `provider/model` format. The prefix is split out as `A2A_AGENT_CLIENT_PROVIDER`, the rest as `A2A_AGENT_CLIENT_MODEL`. |
| `agent.llm.maxTokens` / `agent.llm.temperature` / `agent.llm.systemPrompt` / `agent.llm.customHeaders[]`       | LLM tuning.                                                                                                            |
| `agent.llm.apiKeySecretRef`                                                                                    | `corev1.SecretKeySelector` for the LLM API key.                                                                        |
| `queue.{enabled,maxSize,cleanupInterval}`                                                                      | Optional task queue.                                                                                                   |
| `env[]`                                                                                                        | Additional pod env vars.                                                                                               |
| `pod.{labels,annotations,containers,initContainers,volumes,nodeSelector,tolerations,affinity,securityContext}` | Shapes the pods the operator creates. See [Pod customization (`spec.pod`)](#pod-customization-spec-pod).               |

The operator publishes the agent's discovered capabilities into `status.card`, which the orchestrator and [`Gateway.spec.a2a.serviceDiscovery`](#a2a-agents-spec-a2a) consume through service discovery.

`metadata.name` doubles as the agent's alias when a `Gateway` picks the CR up through [`spec.a2a.serviceDiscovery`](#a2a-agents-spec-a2a), so keep it short and matching `^[a-z0-9_-]+$`.

### MCP

Deploys a Model Context Protocol server. Source: [`api/v1alpha1/mcp_types.go`](https://github.com/inference-gateway/operator/blob/main/api/v1alpha1/mcp_types.go). See [MCP Integration](/mcp/) for protocol background.

| Field                                                                                                          | Description                                                                                              |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `replicas`                                                                                                     | Pod count (default `1`).                                                                                 |
| `image`                                                                                                        | Container image, default `node:lts`.                                                                     |
| `server.port`                                                                                                  | Listen port (default `8080`).                                                                            |
| `server.command` / `server.args`                                                                               | Override the container command.                                                                          |
| `server.timeout`                                                                                               | Request timeout (default `30s`).                                                                         |
| `server.tls.{enabled,secretName}`                                                                              | TLS cert from a Secret. `secretName` is required when TLS is enabled.                                    |
| `hpa.{enabled,config}`                                                                                         | Same shape as `Gateway.hpa`.                                                                             |
| `pod.{labels,annotations,containers,initContainers,volumes,nodeSelector,tolerations,affinity,securityContext}` | Shapes the pods the operator creates. See [Pod customization (`spec.pod`)](#pod-customization-spec-pod). |

`metadata.name` doubles as the server's alias when a `Gateway` picks the CR up through [`spec.mcp.serviceDiscovery`](#mcp-servers-spec-mcp), so keep it short and matching `^[a-z0-9_-]+$` - an `MCP` named `time` exposes its tools as <code v-pre>mcp_time_&lt;tool&gt;</code>.

### Orchestrator

Deploys the Inference Gateway CLI daemon - a chat bot that bridges a messaging channel and the gateway. It receives incoming messages, runs them through an LLM, optionally delegates work to `Agent`s and MCP tools, and posts the reply back to the channel. Source: [`api/v1alpha1/orchestrator_types.go`](https://github.com/inference-gateway/operator/blob/main/api/v1alpha1/orchestrator_types.go).

The Deployment is forced to a singleton (`replicas: 1`, `strategy: Recreate`) because Telegram allows only one active `getUpdates` consumer per bot token - running two replicas would 409. For HA today, run multiple `Orchestrator` resources with different tokens and disjoint allowed-user lists.

| Field                                                                          | Description                                                                                                                                                                                                                                                     |
| ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `image`                                                                        | Required CLI image, e.g. `ghcr.io/inference-gateway/cli:latest`. Must declare an `ENTRYPOINT` that ends up running `infer` - see [Custom orchestrator images](#custom-orchestrator-images).                                                                     |
| `channels.maxWorkers` / `channels.imageRetention` / `channels.requireApproval` | Top-level channel runtime.                                                                                                                                                                                                                                      |
| `channels.telegram.enabled`                                                    | Toggle the Telegram channel.                                                                                                                                                                                                                                    |
| `channels.telegram.tokenSecretRef`                                             | `SecretKeySelector` for the bot token (required).                                                                                                                                                                                                               |
| `channels.telegram.allowedUsersSecretRef`                                      | `SecretKeySelector` for a comma-separated allow-list.                                                                                                                                                                                                           |
| `channels.telegram.pollTimeout`                                                | `metav1.Duration` for `getUpdates` long-polling.                                                                                                                                                                                                                |
| `gateway.url` / `gateway.ref`                                                  | How the orchestrator reaches the gateway - exactly one of them is set. See [Linking the orchestrator to a Gateway](#linking-the-orchestrator-to-a-gateway).                                                                                                     |
| `gateway.apiKeySecretRef`                                                      | Optional API key for the gateway.                                                                                                                                                                                                                               |
| `agent.model`                                                                  | Required `provider/model` for the orchestrating LLM.                                                                                                                                                                                                            |
| `agent.systemPrompt`                                                           | Optional system prompt.                                                                                                                                                                                                                                         |
| `daemon.binding.{port,tokenSecretRef,tls}`                                     | Expose the daemon's AG-UI binding over a `<name>-binding` Service. See [Serving devices over the AG-UI binding](#serving-devices-over-the-ag-ui-binding).                                                                                                       |
| `daemon.binding.service.annotations` / `daemon.binding.service.labels`         | Maps copied verbatim onto the `<name>-binding` Service for other controllers to act on. See [Binding Service metadata](#binding-service-metadata).                                                                                                              |
| `tools.enabled` / `tools.schedule`                                             | Built-in CLI tools (incl. scheduling).                                                                                                                                                                                                                          |
| `a2a.enabled`                                                                  | Toggle the CLI daemon's own A2A client, so the orchestrating LLM can delegate to agents. Separate from [`Gateway.spec.a2a`](#a2a-agents-spec-a2a), which makes the gateway an A2A server.                                                                       |
| `a2a.agents[]`                                                                 | Static agent URLs - plain strings here, unlike [`Gateway.spec.a2a.agents[]`](#a2a-agents-spec-a2a), which takes `{name, url}` objects.                                                                                                                          |
| `a2a.serviceDiscovery.{enabled,namespace,selector}`                            | Discover `Agent` CRs by label selector. The pod is rolled when the discovered set changes.                                                                                                                                                                      |
| `mcp.enabled`                                                                  | Toggle MCP integration (`OrchestratorMCPSpec`).                                                                                                                                                                                                                 |
| `mcp.servers[]`                                                                | MCP servers the pod reaches by URL: `name`, `url` and optional `headers`, `includeTools`, `excludeTools` and `timeoutSeconds`, written into the pod's `mcp.yaml` as given. Names must be unique. See [MCP servers reached by URL](#mcp-servers-reached-by-url). |
| `mcp.serviceDiscovery.{enabled,namespace,selector}`                            | Discover `MCP` CRs by label selector. The pod's `~/.infer/mcp.yaml` is written whenever `mcp.enabled` is true and a server is listed or discovered, with or without discovery. The pod is rolled when the rendered file changes.                                |
| `telemetry.enabled` / `telemetry.traces` / `telemetry.metrics`                 | OpenTelemetry telemetry. The daemon consumes only a master switch and a single shared OTLP endpoint. See [Orchestrator Telemetry](#orchestrator-telemetry).                                                                                                     |
| `userData.secretRef`                                                           | `SecretKeySelector` for a cloud-init user-data script the computer runs as root when it boots, with `runtime: Sandbox` only. See [Boot a computer with user-data](#boot-a-computer-with-user-data).                                                             |
| `sandbox.volumes[]`                                                            | PersistentVolumeClaims that already exist in the namespace, mounted into the daemon's container, with `runtime: Sandbox` only. See [Mount existing volumes into a Sandbox](#mount-existing-volumes-into-a-sandbox).                                             |
| `resources` / `env[]`                                                          | Standard pod knobs.                                                                                                                                                                                                                                             |

#### Linking the orchestrator to a Gateway

`spec.gateway` takes either `url`, the address of any gateway, or `ref`, the name of a `Gateway` in the same namespace - exactly one of them, and the CRD rejects a spec that sets both or neither.

```yaml
spec:
  gateway:
    ref: inference-gateway
```

With `ref` the operator derives the daemon's gateway URL from that `Gateway`'s Service, so the URL follows a port change instead of hard-coding one, and it scales the `Gateway` with the daemon:

- A `Gateway` is parked at zero replicas while every `Orchestrator` referencing it is suspended (`spec.sandbox.operatingMode: Suspended`). Its Deployment, Service and Secrets stay, and it has no HPA while parked - an HPA would scale the parked Deployment straight back up. It gets one again once a referencing `Orchestrator` resumes.
- Resuming an `Orchestrator` (`operatingMode: Running`) scales its `Gateway` back up right away, because the `Gateway` controller watches the `Orchestrator`s that reference it.
- A `Gateway` no `Orchestrator` references keeps its own `spec.replicas` and HPA behavior.
- An `Orchestrator` whose `ref` names no `Gateway` reports `Ready=False` with reason `GatewayNotFound`.

#### Serving devices over the AG-UI binding

`spec.daemon.binding` turns on the daemon's [AG-UI binding](/cli/#starting-the-daemon), the WebSocket the chat TUI, the [browser extension](/opentask/) and other daemons sync sessions over. The binding listens on every interface, so it always serves TLS from `tls.secretName` (`tls.crt` and `tls.key`, plus `ca.crt` when `tls.clientAuth` is `true`). Clients authenticate with the token from `tokenSecretRef`, a client certificate, or both, and the API rejects a binding with neither. The controller adds a `<name>-binding` Service on the binding port (default `52789`) and holds the pod back from Ready until the binding listens.

```yaml
apiVersion: core.inference-gateway.com/v1alpha1
kind: Orchestrator
metadata:
  name: daemon
  namespace: orchestrators
spec:
  image: ghcr.io/inference-gateway/cli:latest
  daemon:
    binding:
      tokenSecretRef:
        name: daemon-binding
        key: token
      tls:
        secretName: daemon-binding-tls
  gateway:
    url: http://inference-gateway.inference-gateway.svc.cluster.local:8080
  agent:
    model: deepseek/deepseek-v4-pro
```

The certificate must name the host clients dial, `daemon-binding.orchestrators.svc` inside the cluster or `localhost` through `kubectl port-forward -n orchestrators svc/daemon-binding 52789`.

##### Binding Service metadata

`spec.daemon.binding.service.annotations` and `spec.daemon.binding.service.labels` are copied verbatim onto the `<name>-binding` Service, so another controller can act on it: a VPN operator such as Tailscale, external-dns, or a service mesh.

```yaml
spec:
  daemon:
    binding:
      service:
        annotations:
          tailscale.com/expose: 'true'
        labels:
          tier: edge
      tokenSecretRef:
        name: daemon-binding
        key: token
      tls:
        secretName: daemon-binding-tls
```

The operator ships no VPN-specific keys of its own, these maps are the only source of that metadata. Keys you did not set are left untouched, so annotations and labels other controllers add to the Service survive a reconcile.

#### Boot a computer with user-data

A computer-use pod often needs software its image does not ship, such as an image editor. Clouds solve that with cloud-init user-data, and so does KubeVirt, so `spec.userData.secretRef` gives the Sandbox runtime the same contract: a user-data script the pod runs **as root when it boots, before the daemon starts**.

```yaml
spec:
  image: ghcr.io/inference-gateway/computer:latest
  runtime: Sandbox
  userData:
    secretRef:
      name: computer-user-data
      key: userdata
```

The image also ships Vulkan, so a desktop app uses a GPU the pod is given through `spec.resources` and renders on the CPU otherwise. See [GPU acceleration on a computer](/cli/#gpu-acceleration-on-a-computer).

The Secret key is mounted **read-only** (mode `0400`) at cloud-init's NoCloud seed path, `/var/lib/cloud/seed/nocloud/user-data`, and the image runs it and then drops to the daemon's user. A CEL rule limits `userData` to `runtime: Sandbox`, so the Deployment runtime never silently ignores it.

**The pod is root in a user namespace, not root on the node.** The Sandbox runtime otherwise forces pods to run as non-root with every capability dropped, and a pod with `userData` gets no blanket exception. It runs with [`hostUsers: false`](https://kubernetes.io/docs/concepts/workloads/pods/user-namespaces/), so its root maps to an unprivileged user on the node, and such a pod still passes the Restricted Pod Security Standard. Capabilities are dropped to nothing and then narrowed back to `CHOWN`, `DAC_OVERRIDE`, `FOWNER`, `FSETID`, `SETUID` and `SETGID` - what a package install needs and no more - while `allowPrivilegeEscalation: false` and the `RuntimeDefault` seccomp profile stay. A pod without `userData` is unchanged.

**Node requirements** for the user namespace:

| Requirement | Minimum                             |
| ----------- | ----------------------------------- |
| Kubernetes  | 1.36 (where user namespaces are GA) |
| Runtime     | containerd 2.0+ or CRI-O 1.25+      |
| Linux       | 6.3+                                |

The `secretRef` has the shape of KubeVirt's `cloudInitNoCloud` volume and the script lives under the key `userdata`, the key KubeVirt reads, so a later VM runtime can boot from the same Secret without clients changing anything. The [CLI](/cli/#software-the-image-does-not-ship-user-data) writes that Secret for a `kind: kubernetes` workspace with `user_data`. Available from operator **v0.35.0**.

#### Mount existing volumes into a Sandbox

A Sandbox's own volumes start empty, so an application installed by [`spec.userData`](#boot-a-computer-with-user-data) is downloaded again on every pod, and sessions had no way to share content. `spec.sandbox.volumes` mounts PersistentVolumeClaims that **already exist in the Orchestrator's namespace** into the daemon's container, so an installed application and the material the agents work on both outlive the pod:

```yaml
spec:
  runtime: Sandbox
  sandbox:
    volumes:
      - name: resolve
        claimName: davinci-resolve
        mountPath: /opt/resolve
      - name: footage
        claimName: raw-footage
        mountPath: /mnt/footage
        readOnly: true
```

| Field       | Description                                                                |
| ----------- | -------------------------------------------------------------------------- |
| `name`      | Volume name inside the pod, unique in the list.                            |
| `claimName` | Name of an existing PersistentVolumeClaim in the Orchestrator's namespace. |
| `mountPath` | Absolute path the claim is mounted at.                                     |
| `readOnly`  | Mount the claim read-only. Defaults to `false`.                            |

At most 16 entries. The operator creates no claim of its own - a claim you have not created yourself is simply missing.

`readOnly: true` is for content the agents copy into `/workspace` before they change it, so the original stays as it is - source footage, a dataset, a reference corpus. Leave it unset for a volume the pod writes to, an installed application's directory or a cache.

**The Sandbox never owns a mounted claim.** A suspension, `spec.sandbox.retention`, `spec.sandbox.shutdownTime` and deleting the `Orchestrator` all leave the claim and its data in place. Removing a claim is a deliberate `kubectl delete pvc`.

Mount path rules, enforced by the API server:

- Absolute, and not `/`.
- Not equal to or under `/workspace`, `/home/infer/.infer/projects` or `/var/lib/cloud/seed/nocloud` - the paths the Sandbox manages itself.
- Not shared by two volumes in the list.

Changing the list cycles a running pod through `Suspended` and back, the same as other Sandbox shape changes. A claim that does not exist leaves the pod unscheduled, reported as `Ready=False` with reason `SandboxNotReady` and the scheduler's own message.

A `ReadWriteOnce` claim is shared by pods on one node only, so `Orchestrator`s spread over several nodes need a `ReadWriteMany` or `ReadOnlyMany` claim. For an application alone, a volume is not the only option - an image with the application already installed needs none.

#### MCP servers reached by URL

`spec.mcp.servers` gives the orchestrator pod an MCP server by URL under a name of its own, with the headers it authenticates by - a hosted server, or one with no `MCP` CR in the cluster. Each entry takes a `name`, a `url` and optional `headers`, `includeTools`, `excludeTools` and `timeoutSeconds`, and the API server refuses a list with a duplicate `name`. Entries are objects, not the plain URL strings earlier versions took, so a list written as strings has to be rewritten:

```yaml
mcp:
  enabled: true
  servers:
    - name: example # was: - https://mcp.example.com/mcp
      url: https://mcp.example.com/mcp
```

Header values are written into the pod's `mcp.yaml` exactly as given, so a <code v-pre>${VAR}</code> stays a reference the `infer` CLI in the pod expands from its environment. Fill that variable from a Secret through `spec.env` and never put a secret value in a header:

```yaml
apiVersion: core.inference-gateway.com/v1alpha1
kind: Orchestrator
metadata:
  name: orchestrator
  namespace: orchestrator
spec:
  image: ghcr.io/inference-gateway/cli:latest
  env:
    - name: MCP_EXAMPLE_API_KEY
      valueFrom:
        secretKeyRef:
          name: mcp-example-credentials
          key: MCP_EXAMPLE_API_KEY
  mcp:
    enabled: true
    servers:
      - name: example
        url: https://mcp.example.com/mcp
        headers:
          x-api-key: ${MCP_EXAMPLE_API_KEY}
```

The pod's `~/.infer/mcp.yaml` is rendered and mounted as soon as `spec.mcp.enabled` is true and a server is listed, with or without `serviceDiscovery` - discovery is no longer what turns it on. Each rendered entry carries `url` and `headers`, which the CLI reads since v0.248.0. The `name` namespaces the server's tools in the pod, the same way an `MCP` CR's name does.

##### Narrowing and bounding a server

`includeTools` limits the pod to the listed tools of that server, named as the server lists them. `excludeTools` hides the listed tools instead. Setting both is not an error - `includeTools` wins and `excludeTools` is ignored. `timeoutSeconds` bounds a single request to the server and must be at least 1, and left unset the pod's own default applies.

```yaml
spec:
  mcp:
    enabled: true
    servers:
      - name: example
        url: https://mcp.example.com/mcp
        includeTools:
          - search
        timeoutSeconds: 10
```

The operator writes the three into the pod's `~/.infer/mcp.yaml` as `include_tools`, `exclude_tools` and `timeout` - the keys the CLI's own `mcp.yaml` uses. The `infer` image this section already requires (v0.248.0 or newer) reads all three. Changing one rolls the pod like any other server change.

The pod rolls whenever the rendered `mcp.yaml` changes, on both the Deployment and the Sandbox runtime, because a ConfigMap mounted with `subPath` never updates in place. Upgrading to this version therefore rolls the pod once for every `Orchestrator` that already renders `mcp.yaml`, since its entries gain `url`.

#### Custom orchestrator images

The daemon container is started with `args: ["daemon"]` and no `command` override, so the pod runs the image's own `ENTRYPOINT` with `daemon` as its argument. The stock CLI image already declares `ENTRYPOINT ["infer"]`, so `ghcr.io/inference-gateway/cli:latest` needs nothing extra.

A custom `spec.image` built on the CLI image can therefore wrap the daemon with its own entrypoint - start a side process, then hand off to the CLI:

```dockerfile
FROM ghcr.io/inference-gateway/cli:latest
COPY entrypoint.sh /entrypoint.sh
ENTRYPOINT ["/entrypoint.sh"]
```

```bash
#!/bin/sh
start-my-sidecar &
exec infer "$@"
```

The `exec infer "$@"` hand-off is required: the image's `ENTRYPOINT` must end up running `infer` with the arguments it was given, otherwise the daemon never starts. An image whose entrypoint ignores its arguments, or runs something other than `infer`, leaves the orchestrator pod up but not polling its channel.

### GPU

Leases an externally hosted, GPU-backed inference runtime through a pluggable provider interface (RunPod first). The cluster acts as control plane only - GPU hardware, drivers, and inference execution stay with the external provider. Source: [`api/v1alpha1/gpu_types.go`](https://github.com/inference-gateway/operator/blob/main/api/v1alpha1/gpu_types.go).

| Field                           | Description                                                                                                                                                                 |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `provider`                      | Required provider name, e.g. `runpod`.                                                                                                                                      |
| `credentialsRef`                | Required `corev1.SecretKeySelector` for the provider management API key. Never exposed in the generated connection Secret.                                                  |
| `image` / `command`             | Required runtime container image and optional command override.                                                                                                             |
| `gpuTypes[]`                    | Required GPU type identifiers, e.g. `NVIDIA GeForce RTX 4090`.                                                                                                              |
| `endpoint.{port,readinessPath}` | Defaults `8080` and `/health`. The `Ready` condition stays `False` until the readiness path responds.                                                                       |
| `maxRuntime`                    | Required hard runtime cap, e.g. `2h`. After `startedAt + maxRuntime` the resource transitions to `Expired` - no automatic reprovision. Create a new `GPU` resource instead. |

The phase progresses `Pending` → `Provisioning` → `Starting` → `Ready` → `Terminating` (with `Expired` and `Failed` as terminal detours). When `Ready`, the operator generates a Secret named `<gpu-name>-connection` containing `url` and `apiKey` - the `apiKey` is a per-allocation token injected into the runtime as `API_KEY`, not the provider management key. Deleting the `GPU` releases the provider allocation via finalizer, and the connection Secret is garbage-collected by owner reference.

A `Gateway` consumes the connection Secret through provider `env`. The gateway only reads `<PROVIDER_ID>_API_URL` and `<PROVIDER_ID>_API_KEY` for the provider ids it registers, so wire an OpenAI-compatible runtime (vLLM, for example) in as the `openai` provider. That replaces api.openai.com on this `Gateway` - use a separate `Gateway` if you also need hosted OpenAI. The connection Secret holds the bare runtime URL without `/v1`, so declare it first and let Kubernetes expand it into `OPENAI_API_URL` with the OpenAI base path appended:

```yaml
apiVersion: core.inference-gateway.com/v1alpha1
kind: GPU
metadata:
  name: my-gpu
spec:
  provider: runpod
  credentialsRef:
    name: runpod-credentials
    key: RUNPOD_API_KEY
  image: ghcr.io/inference-gateway/inference-gateway:latest
  gpuTypes:
    - 'NVIDIA GeForce RTX 4090'
  maxRuntime: 2h
---
apiVersion: core.inference-gateway.com/v1alpha1
kind: Gateway
metadata:
  name: my-gateway
spec:
  providers:
    - name: openai
      enabled: true
      env:
        - name: GPU_RUNTIME_URL
          valueFrom:
            secretKeyRef:
              name: my-gpu-connection
              key: url
        - name: OPENAI_API_URL
          value: '$(GPU_RUNTIME_URL)/v1'
        - name: OPENAI_API_KEY
          valueFrom:
            secretKeyRef:
              name: my-gpu-connection
              key: apiKey
```

For a complete runnable example, see [`examples/gpu/`](https://github.com/inference-gateway/operator/tree/main/examples/gpu) in the operator repository.

## Pod customization (`spec.pod`)

`Gateway`, `Agent` and `MCP` share a `spec.pod` block that shapes the pods their controllers create. The labels and annotations opt the pods into a sidecar injector (Istio, Linkerd, NetBird), the container and volume fields add sidecars where there is no injector, and the three scheduling fields pass through to the pod spec unchanged. `Orchestrator` and `GPU` do not have this block.

| Field             | Type                        | Description                                                                                                               |
| ----------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `labels`          | `map[string]string`         | Added to the pod template, for example to opt into a sidecar injector. Operator-owned labels take precedence - see below. |
| `annotations`     | `map[string]string`         | Added to the pod template, for example `sidecar.istio.io/inject` or `linkerd.io/inject`.                                  |
| `nodeSelector`    | `map[string]string`         | Pins the pods to nodes carrying these labels.                                                                             |
| `tolerations`     | `[]corev1.Toleration`       | Allows the pods onto tainted nodes, for example a GPU pool.                                                               |
| `affinity`        | `corev1.Affinity`           | Constrains or spreads the pods across nodes. Standard node, pod and anti-affinity shape.                                  |
| `containers`      | `[]corev1.Container`        | Sidecar containers appended after the operator's own container. Standard Kubernetes container shape.                      |
| `initContainers`  | `[]corev1.Container`        | Init containers that run before the operator's container, or alongside it with `restartPolicy: Always`.                   |
| `volumes`         | `[]corev1.Volume`           | Volumes added to the pod so the extra containers can mount them.                                                          |
| `securityContext` | `corev1.PodSecurityContext` | Replaces the operator's default pod-level security context. See [Security contexts](#security-contexts).                  |

```yaml
apiVersion: core.inference-gateway.com/v1alpha1
kind: Gateway
metadata:
  name: my-gateway
  namespace: inference-gateway
spec:
  pod:
    labels:
      istio.io/dataplane-mode: ambient
    annotations:
      sidecar.istio.io/inject: 'true'
      linkerd.io/inject: enabled
    nodeSelector:
      node.kubernetes.io/instance-type: m6i.large
    tolerations:
      - key: dedicated
        operator: Equal
        value: inference
        effect: NoSchedule
    affinity:
      podAntiAffinity:
        preferredDuringSchedulingIgnoredDuringExecution:
          - weight: 100
            podAffinityTerm:
              topologyKey: kubernetes.io/hostname
              labelSelector:
                matchLabels:
                  app: my-gateway
```

The same block applies verbatim on an `Agent` or an `MCP`:

```yaml
apiVersion: core.inference-gateway.com/v1alpha1
kind: Agent
metadata:
  name: my-agent
  namespace: inference-gateway
spec:
  image: ghcr.io/inference-gateway/mock-agent:latest
  pod:
    annotations:
      sidecar.istio.io/inject: 'true'
    nodeSelector:
      nvidia.com/gpu.present: 'true'
    tolerations:
      - key: nvidia.com/gpu
        operator: Exists
        effect: NoSchedule
```

Operator-owned pod labels win over `spec.pod.labels`: when a key such as `app` is already on the pod template, the controller keeps its own value and discards yours. That keeps the Deployment selector matching its pods, so `app: <name>` cannot be repurposed - pick a different key for mesh and scheduling labels. The scheduling fields have no such conflict and replace whatever the template carried.

### Sidecar containers and volumes

When no injector will do it for you - a VPN or proxy sidecar such as Tailscale against a Headscale control plane - `containers`, `initContainers` and `volumes` put the sidecar in the pod spec itself:

```yaml
apiVersion: core.inference-gateway.com/v1alpha1
kind: Gateway
metadata:
  name: my-gateway
  namespace: inference-gateway
spec:
  pod:
    containers:
      - name: tailscale
        image: tailscale/tailscale:v1.104.4
        env:
          - name: TS_AUTHKEY
            valueFrom:
              secretKeyRef:
                name: tailnet-key-gateway
                key: authkey
        securityContext:
          privileged: true
        volumeMounts:
          - name: tailnet-ca
            mountPath: /etc/tailnet-ca
            readOnly: true
    volumes:
      - name: tailnet-ca
        configMap:
          name: tailnet-ca
```

The operator's own container stays first and unchanged, and your `containers` are appended after it. `initContainers` run before it, or alongside it when they set `restartPolicy: Always` (a native Kubernetes sidecar).

Names must not collide with the ones the operator owns - the workload container (`inference-gateway`, `agent` or `mcp`), the `inference-gateway-tmp` scratch volume, the Gateway's `inference-gateway-home` volume and the TLS and ConfigMap volumes it mounts. A collision fails reconciliation with an error naming the field and the name, for example `spec.pod.volumes: "tls-certs" is already used by the operator`. Nothing is rolled out - the existing Deployment is left alone and the error shows up in the operator logs.

## Security contexts

The pods the operator creates meet the Kubernetes [restricted Pod Security Standard](https://kubernetes.io/docs/concepts/security/pod-security-standards/#restricted) by default. Nothing needs to be set to get them.

| Workload                       | Pod `securityContext`                                                                                             | Workload container `securityContext`                                                               |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `Gateway`                      | `runAsNonRoot: true`, `runAsUser: 65532`, `runAsGroup: 65532`, `fsGroup: 65532`, `seccompProfile: RuntimeDefault` | `allowPrivilegeEscalation: false`, `capabilities.drop: [ALL]`, `readOnlyRootFilesystem: true`      |
| `Agent`, `MCP`                 | `runAsNonRoot: true`, `runAsUser: 65532`, `runAsGroup: 65532`, `seccompProfile: RuntimeDefault`                   | `allowPrivilegeEscalation: false`, `capabilities.drop: [ALL]`, `readOnlyRootFilesystem: true`      |
| `Orchestrator` (both runtimes) | `runAsNonRoot: true`, `runAsUser: 1000`, `runAsGroup: 1000`, `fsGroup: 1000`, `seccompProfile: RuntimeDefault`    | `allowPrivilegeEscalation: false`, `capabilities.drop: [ALL]` - the root filesystem stays writable |

Gateway, Agent and MCP pods also get an `emptyDir` volume named `inference-gateway-tmp`, mounted at `/tmp` in the workload container. It is the only writable path, except on the Gateway, which also gets `/home/nonroot` - see [Pod security](#pod-security). The Orchestrator daemon keeps a writable root filesystem because it writes its config, history and logs under `/home/infer/.infer` and into its working directory. An Orchestrator that boots with [`spec.userData`](#boot-a-computer-with-user-data) still starts as root in its own user namespace to run the script.

The operator's own container sets `readOnlyRootFilesystem: true` as well. It writes nothing to disk.

### Custom images

An image you run in an `Agent` or `MCP` (or a custom gateway image) must:

- Run as a non-root user. The operator sets a numeric UID, so an image whose `USER` is a name (`USER app`) starts as UID `65532` instead of that user.
- Work as UID `65532` and GID `65532`, or have its UID set through `spec.pod.securityContext` (below).
- Write only to `/tmp`. Any other write on the root filesystem fails with `read-only file system`.
- Need no Linux capabilities.

The container-level settings - the read-only root filesystem and the dropped capabilities - have no override yet.

### Run an image under its own UID

`spec.pod.securityContext` replaces the whole pod-level default, so restate `runAsNonRoot` and `seccompProfile` alongside the UID or the pod loses them:

```yaml
apiVersion: core.inference-gateway.com/v1alpha1
kind: Agent
metadata:
  name: my-agent
  namespace: inference-gateway
spec:
  image: ghcr.io/example/my-agent:latest
  pod:
    securityContext:
      runAsNonRoot: true
      runAsUser: 1001
      runAsGroup: 1001
      fsGroup: 1001
      seccompProfile:
        type: RuntimeDefault
```

The field exists on `Gateway`, `Agent` and `MCP`. `Orchestrator` has no `spec.pod`, so its UID `1000` default cannot be changed.

### Pod security

Gateway pods run as the image's distroless `nonroot` user (uid/gid `65532`) with `fsGroup: 65532`. The operator mounts an `emptyDir` named `inference-gateway-home` at `/home/nonroot` (the image's `HOME`), so the `~/.infer` cache of the local [audio](#audio-spec-audio), [transcription](#transcriptions-spec-transcriptions) and lip-sync engines stays writable.

With `spec.image` unset, the gateway runs `ghcr.io/inference-gateway/inference-gateway:0.69.1`, the first nonroot release. Each operator release pins this default to the latest gateway release. A `Gateway` created under an older CRD keeps the `:latest` default stored in its `spec.image` - set `spec.image` to move it to a pinned release.

`spec.pod.securityContext` replaces the whole pod security context, `fsGroup` included. Keep `runAsUser: 65532` and `fsGroup: 65532` in it so the gateway owns what it writes under `/home/nonroot`.

## Authentication (OIDC)

`spec.auth` secures the gateway proxy with OpenID Connect. When `enabled` is `true`, the Gateway controller translates the CRD fields into the gateway's `AUTH_*` environment variables, and the gateway validates every request's Bearer token against the issuer's JWKS. For the token flow, Keycloak setup, and how to obtain access tokens, see the [Authentication guide](/authentication/) - this section covers only how the same OIDC contract is expressed on the `Gateway` CR.

### `spec.auth`

| Field      | Description                                                                                                  |
| ---------- | ------------------------------------------------------------------------------------------------------------ |
| `enabled`  | Toggle authentication (default `false`). Always emitted as `AUTH_ENABLED`.                                   |
| `provider` | Provider type: `oidc` (default), `jwt`, or `basic`. `oidc` is the path wired end to end and documented here. |
| `oidc`     | OIDC configuration (see below).                                                                              |

### `spec.auth.oidc`

| Field             | Emitted env var           | Description                                                                                                                                                                                                                                                                                                                 |
| ----------------- | ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `issuerUrl`       | `AUTH_OIDC_ISSUER`        | OIDC issuer URL (default `http://keycloak:8080/realms/inference-gateway-realm`).                                                                                                                                                                                                                                            |
| `clientId`        | `AUTH_OIDC_CLIENT_ID`     | OAuth2 client id, used as the expected `aud` (default `inference-gateway-client`).                                                                                                                                                                                                                                          |
| `audiences`       | `AUTH_OIDC_AUDIENCE`      | `[]string` of token `aud` values the gateway accepts, for example a separate API identifier. Emitted comma-separated when non-empty. When empty, the gateway expects `clientId`. See [Audience validation](/authentication/#audience-validation).                                                                           |
| `clientSecretRef` | `AUTH_OIDC_CLIENT_SECRET` | `SecretKeySelector` (`name` + `key`) for the client secret. The operator wires it through as a `valueFrom.secretKeyRef`, so the secret value never lands in the CR.                                                                                                                                                         |
| `caCertRef`       | `SSL_CERT_FILE`           | `ConfigMapKeySelector` (`name` + `key`) holding a PEM-encoded CA certificate. The operator mounts it into the gateway pod at `/usr/local/share/ca-certificates/oidc-ca.crt` and points `SSL_CERT_FILE` at it, so the Go runtime trusts a self-signed issuer (for example a Keycloak with its own CA) during OIDC discovery. |

The OIDC variables are emitted only when `enabled: true` and an `oidc` block is present. `AUTH_OIDC_AUDIENCE` is added only when `audiences` is non-empty, `AUTH_OIDC_CLIENT_SECRET` only when `clientSecretRef` is set, and `SSL_CERT_FILE` only when `caCertRef` is set. The variables themselves are documented on the gateway side in [Configuration](/configuration/#openid-connect).

> One gap against the current gateway: `clientSecretRef` still emits `AUTH_OIDC_CLIENT_SECRET`, which the gateway no longer reads (it only verifies tokens, never requests them).

### Example: Gateway with OIDC

This mirrors the [Kubernetes authentication example](/authentication/#keycloak-integration) expressed as a `Gateway` CR. Create a Secret holding the client secret and (for a self-signed issuer) a ConfigMap holding the issuer's CA certificate, then reference both from `spec.auth.oidc`:

```yaml
apiVersion: v1
kind: Secret
metadata:
  name: gateway-oidc
  namespace: inference-gateway
type: Opaque
stringData:
  client-secret: <your-client-secret>
---
# Only needed for a self-signed issuer (for example Keycloak with its own CA).
apiVersion: v1
kind: ConfigMap
metadata:
  name: keycloak-ca
  namespace: inference-gateway
data:
  ca.crt: |
    -----BEGIN CERTIFICATE-----
    ...your issuer's PEM CA...
    -----END CERTIFICATE-----
---
apiVersion: core.inference-gateway.com/v1alpha1
kind: Gateway
metadata:
  name: my-gateway
  namespace: inference-gateway
spec:
  replicas: 1
  auth:
    enabled: true
    provider: oidc
    oidc:
      issuerUrl: https://keycloak.example.com/realms/inference-gateway-realm
      clientId: inference-gateway-client
      clientSecretRef:
        name: gateway-oidc
        key: client-secret
      caCertRef:
        name: keycloak-ca
        key: ca.crt
  providers:
    - name: OpenAI
      enabled: true
      env:
        - name: OPENAI_API_KEY
          valueFrom:
            secretKeyRef:
              name: openai-secret
              key: OPENAI_API_KEY
```

Drop the `caCertRef` block and its ConfigMap when the issuer presents a publicly trusted certificate - it is only required to trust a self-signed or private-CA issuer.

## Quick Start: Minimal Gateway

Create a Secret with your provider API key, then a `Gateway`. The provider shape is `name` + `enabled` + `env[]` - env vars are passed through to the gateway pod.

```yaml
apiVersion: v1
kind: Secret
metadata:
  name: openai-secret
  namespace: inference-gateway
type: Opaque
stringData:
  OPENAI_API_KEY: sk-...
---
apiVersion: core.inference-gateway.com/v1alpha1
kind: Gateway
metadata:
  name: my-gateway
  namespace: inference-gateway
spec:
  replicas: 1
  environment: development
  telemetry:
    enabled: true
    metrics:
      enabled: true
      port: 9464
  providers:
    - name: OpenAI
      enabled: true
      env:
        - name: OPENAI_API_KEY
          valueFrom:
            secretKeyRef:
              name: openai-secret
              key: OPENAI_API_KEY
```

Apply it and port-forward to test:

```bash
kubectl apply -f gateway.yaml
kubectl get gateway -n inference-gateway -w
kubectl port-forward -n inference-gateway svc/my-gateway 8080:8080
```

For a full end-to-end example with an `Orchestrator`, two `Agent`s, and Redis state, see [`examples/orchestrator/`](https://github.com/inference-gateway/operator/tree/main/examples/orchestrator) in the operator repository.

## Keyless Providers (Self-Hosted)

Self-hosted, OpenAI-compatible providers - `llamacpp` (llama.cpp's `llama-server`) and `ollama` - use `auth_type: none`, so their `Gateway` provider block needs no Secret and no `*_API_KEY`. Point the provider's `*_API_URL` at your in-cluster server and enable it:

```yaml
apiVersion: core.inference-gateway.com/v1alpha1
kind: Gateway
metadata:
  name: my-gateway
  namespace: inference-gateway
spec:
  replicas: 1
  providers:
    - name: Llamacpp
      enabled: true
      env:
        - name: LLAMACPP_API_URL
          value: http://llama-server:8080/v1
```

`name` is matched case-insensitively against the schema `Provider` enum, so `Llamacpp` resolves to the `llamacpp` provider. `LLAMACPP_API_URL` defaults to `http://llamacpp:8080/v1`. Override it (as above) to reach your own `llama-server` Service. Address models with the `llamacpp/` prefix, for example `llamacpp/llama-3.2-3b-instruct`. Ollama follows the same keyless shape with `OLLAMA_API_URL`.

The `llamacpp` provider requires operator `>= v0.19.0` - earlier releases do not recognize it, so pin at least that version when installing (see [Installation](#installation)). The gateway's hybrid example ([`examples/hybrid/kubernetes`](https://github.com/inference-gateway/inference-gateway/tree/main/examples/hybrid/kubernetes)) pins `v0.25.1` and ships the `Llamacpp` block already enabled, so `task deploy-llamacpp` brings up the local llama.cpp path with no manual edit to `gateway.yaml`.

## MCP Servers (`spec.mcp`)

`spec.mcp` wires the gateway's MCP client. The controller renders every configured server into the gateway pod's `MCP_SERVERS` env var as a comma-separated list of `name=url` entries - the `name` is the server's **alias**, and the gateway namespaces that server's tools as <code v-pre>mcp_&lt;alias&gt;_&lt;tool&gt;</code>. See [Server Aliases and Tool Namespacing](/mcp/#server-aliases-and-tool-namespacing) for how aliases reach the model.

| Field                                                                       | Description                                                                                                                            |
| --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `enabled`                                                                   | Toggle the gateway's MCP client (`MCP_ENABLED`, default `false`).                                                                      |
| `expose`                                                                    | Expose the gateway itself as an MCP server on root-level `POST /mcp`, MCP `2026-07-28` (`MCP_EXPOSE`, default `false`).                |
| `resourceUrl`                                                               | Canonical public URL of `POST /mcp` (`MCP_RESOURCE_URL`). Defaults to the first `gatewayAPI.httpRoute` hostname.                       |
| `toolMode`                                                                  | `selector` (default) or `direct` (`MCP_TOOL_MODE`). See [Tool Exposure Mode](/mcp/#tool-exposure-mode).                                |
| `healthCheck.{enabled,interval,timeout}`                                    | Gateway-wide MCP health polling: `MCP_POLLING_ENABLED` (default `true`), `MCP_POLLING_INTERVAL` (`30s`), `MCP_POLLING_TIMEOUT` (`5s`). |
| `servers[].name`                                                            | Required. Becomes the server's alias, and therefore its tool namespace.                                                                |
| `servers[].url`                                                             | Required server URL. `name` and `url` are the only per-server fields.                                                                  |
| `serviceDiscovery.{enabled,namespace,selector}`                             | Discover `MCP` CRs by label selector. `namespace` defaults to the `Gateway`'s own namespace. An empty selector matches all.            |
| `timeouts.{client,dial,tlsHandshake,responseHeader,expectContinue,request}` | MCP client timeouts, emitted as the matching `MCP_*_TIMEOUT` variables. See [MCP timeouts](#mcp-timeouts-mcp-timeouts).                |

With `expose: true`, route `POST /mcp` at the root of the gateway Service - it deliberately does not sit under `/v1`. The endpoint is stateless, so it needs no session affinity and load-balances freely across replicas, but the `HTTPRoute` (and any proxy in front of it) must pass the `MCP-Protocol-Version`, `Mcp-Method` and `Mcp-Name` headers through unchanged. Stripping or rewriting one answers `400` with `-32020`. Do not aim a probe or gateway health check at `/mcp` - it is POST only and answers `405` to `GET`. Use `/health`. See [Deploying Behind a Proxy](/mcp/#deploying-behind-a-proxy).

### Health polling (`mcp.healthCheck`)

The gateway polls every configured MCP server with `tools/list` and reconnects one that stops answering. `mcp.healthCheck` tunes that polling for all servers at once - `enabled`, `interval` and `timeout` reach the pod as `MCP_POLLING_ENABLED`, `MCP_POLLING_INTERVAL` and `MCP_POLLING_TIMEOUT`. An unset `interval` or `timeout` keeps the gateway's default (`30s` and `5s`), and leaving `healthCheck` out entirely keeps all of them.

Health polling is gateway-wide, not per server: `servers[]` entries carry `name` and `url` only. A per-server `healthCheck` block is rejected as an unknown field, so move it up to `spec.mcp.healthCheck` and drop `path`. `mcp.healthCheck` requires operator `>= v0.33.0`.

### MCP timeouts (`mcp.timeouts`)

Each `mcp.timeouts` field reaches the pod as its `MCP_*_TIMEOUT` variable - `request` as `MCP_REQUEST_TIMEOUT`, the per-request timeout for an MCP call. As with `spec.server.timeouts`, setting the `timeouts` block applies the CRD default for `request` (`10s`), while omitting it keeps the gateway's built-in `5s`. Older operators ignored `request`.

### Protected resource URL (`mcp.resourceUrl`)

`mcp.resourceUrl` pins the canonical public URL of `POST /mcp` and reaches the pod as `MCP_RESOURCE_URL`. The gateway publishes it as the `resource` of the [RFC 9728](https://datatracker.ietf.org/doc/html/rfc9728) Protected Resource Metadata document served at `GET /.well-known/oauth-protected-resource/mcp`, and in the `resource_metadata` parameter of every `401` challenge on `/mcp` - so it is what clients use as their [RFC 8707](https://datatracker.ietf.org/doc/html/rfc8707) resource indicator when requesting a token. See [Protected Resource Metadata](/mcp/#protected-resource-metadata-rfc-9728).

Left unset, the operator derives it as <code v-pre>&lt;scheme&gt;://&lt;first gatewayAPI.httpRoute hostname&gt;/mcp</code>, where the scheme is `https` when `gatewayAPI.gateway.tls.enabled` is `true` and `http` otherwise:

```yaml
spec:
  mcp:
    enabled: true
    expose: true
    resourceUrl: https://api.inference-gateway.local/mcp # optional - derived from the hostname below
  gatewayAPI:
    enabled: true
    gateway:
      tls:
        enabled: true
    httpRoute:
      hostnames:
        - api.inference-gateway.local
```

Nothing is emitted when [`spec.gatewayAPI`](#routing-gateway-api) is disabled or the first hostname is a wildcard (`*.example.com`) - there is no single public URL to derive. The gateway then falls back to building the URL from the request scheme (honouring `X-Forwarded-Proto`) and `Host`, which is wrong behind a proxy that rewrites either. **Set `resourceUrl` explicitly** in that case, or clients discover a URL they cannot reach.

The operator-managed `HTTPRoute` matches on the `/` prefix, so `/.well-known/oauth-protected-resource/mcp` is already routed alongside `/mcp` - no extra route or path match is needed for discovery to work.

Statically declared servers and discovered `MCP` CRs are unioned, deduplicated on URL, and sorted for determinism. Discovered servers use the `MCP` CR's `metadata.name` as their alias, so an `MCP` named `time` yields `mcp_time_get_current_time` rather than a long host-derived name like `mcp_time-service_inference-gateway_svc_cluster_local_get_current_time` - which matters in `direct` tool mode, where names over 64 characters are rejected by providers.

### Alias rules

A `name` (static) or `metadata.name` (discovered) is used as the alias only when it:

- matches `^[a-z0-9_-]+$`,
- is unique across static and discovered servers, and
- is not the reserved alias `tools` (which belongs to the gateway's selector meta-tools).

A name failing any of these is rendered as a **bare URL** instead, and the gateway derives the alias from the URL host.

### Example: static servers plus discovery

```yaml
apiVersion: core.inference-gateway.com/v1alpha1
kind: Gateway
metadata:
  name: my-gateway
  namespace: inference-gateway
spec:
  mcp:
    enabled: true
    expose: true
    toolMode: selector
    healthCheck:
      interval: 30s
      timeout: 5s
    servers:
      - name: deepwiki
        url: https://mcp.deepwiki.com/mcp
      - name: search
        url: http://mcp-search-server:8082/mcp
    serviceDiscovery:
      enabled: true
      selector:
        matchLabels:
          app.kubernetes.io/part-of: inference-gateway
    timeouts:
      client: 10s
      request: 10s
```

With an `MCP` CR named `time` in the same namespace matching the selector, the gateway pod receives:

```bash
MCP_SERVERS=deepwiki=https://mcp.deepwiki.com/mcp,search=http://mcp-search-server:8082/mcp,time=http://time.inference-gateway.svc.cluster.local:8080/mcp
```

The `Gateway` status mirrors that value in `status.mcpServers`, so `kubectl` shows the same `name=url` entries:

```bash
kubectl get gateway my-gateway -n inference-gateway -o jsonpath='{.status.mcpServers}'
```

```json
[
  "deepwiki=https://mcp.deepwiki.com/mcp",
  "search=http://mcp-search-server:8082/mcp",
  "time=http://time.inference-gateway.svc.cluster.local:8080/mcp"
]
```

## A2A Agents (`spec.a2a`)

`spec.a2a` turns the gateway itself into an [A2A](/a2a/) server: it publishes one merged agent card at `GET /.well-known/agent-card.json` and relays every `POST /a2a` call to the agent the request names. The controller renders every configured agent into the gateway pod's `A2A_AGENTS` env var as a comma-separated list of `name=url` entries, where `name` is the agent's **alias**.

This block requires gateway v0.58.0 or newer - `spec.a2a` is ignored by older gateway versions.

| Field                                           | Description                                                                                                                   |
| ----------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `enabled`                                       | Toggle the gateway's A2A server (`A2A_ENABLED`, default `false`). Nothing below is emitted while this is `false`.             |
| `agents[].name`                                 | Required. Becomes the agent's alias, and therefore its skill-id and task-id prefix.                                           |
| `agents[].url`                                  | Required agent base URL.                                                                                                      |
| `serviceDiscovery.{enabled,namespace,selector}` | Discover `Agent` CRs by label selector. `namespace` defaults to the `Gateway`'s own namespace. An empty selector matches all. |
| `resourceUrl`                                   | Canonical public URL of `POST /a2a` (`A2A_RESOURCE_URL`). Defaults to the first `gatewayAPI.httpRoute` hostname.              |
| `timeouts.client`                               | Timeout for one non-streaming call to an agent, including the card fetch (`A2A_CLIENT_TIMEOUT`, default `30s`).               |
| `timeouts.streamIdle`                           | Idle cutoff for a relayed stream (`A2A_STREAM_IDLE_TIMEOUT`, default `5m`). `0` disables it.                                  |
| `cardRefreshInterval`                           | How often agent cards are re-fetched in the background (`A2A_CARD_REFRESH_INTERVAL`). `0` disables the background refresh.    |

Background card refresh is what retries an agent that was unreachable at startup and picks up skill changes, so leave it on unless the agent set is frozen.

### Discovering `Agent` CRs

With `serviceDiscovery.enabled: true` the operator lists `Agent` CRs in `serviceDiscovery.namespace` (the `Gateway`'s own namespace when unset), filtered by `serviceDiscovery.selector` (`matchLabels` and `matchExpressions` both work - a nil or empty selector matches every `Agent` in the namespace). The operator watches `Agent` resources, so creating, deleting or relabeling one re-renders `A2A_AGENTS` without a `Gateway` edit.

Each discovered `Agent` contributes `<metadata.name>=<url>`, where the URL is:

1. `status.card.url` - the card URL the `Agent` controller reports, preferred once it is populated. Otherwise
2. the in-cluster Service URL <code v-pre>http://&lt;name&gt;.&lt;namespace&gt;.svc.cluster.local:&lt;spec.port&gt;</code> (or `spec.card.url` when set), used while the card URL has not been reported yet.

Static `agents[]` entries and discovered `Agent` CRs are unioned, deduplicated on URL, and sorted for determinism. A discovery error is logged and ignored, so a transient API failure leaves the static list in place rather than blanking it.

### Alias rules

A `name` (static) or `metadata.name` (discovered) is used as the alias only when it matches `^[a-z0-9_-]+$` and is unique across static and discovered agents. A name failing either check is rendered as a **bare URL** instead, and the gateway derives the alias from the URL host - the entry is never dropped.

Per-agent credentials go into the URL as basic auth (`https://user:token@agent.example.com`), because the gateway does not forward the caller's bearer token to agents. Keep such URLs out of plain `Gateway` manifests you commit.

### Protected resource URL (`a2a.resourceUrl`)

`a2a.resourceUrl` pins the canonical public URL of `POST /a2a`, which the gateway publishes on its agent card and as the `resource` of the [RFC 9728](https://datatracker.ietf.org/doc/html/rfc9728) document at `GET /.well-known/oauth-protected-resource/a2a`. Left unset, the operator derives <code v-pre>&lt;scheme&gt;://&lt;first gatewayAPI.httpRoute hostname&gt;/a2a</code>, with `https` when `gatewayAPI.gateway.tls.enabled` is `true`.

Nothing is emitted when [`spec.gatewayAPI`](#routing-gateway-api) is disabled or the first hostname is a wildcard, and the gateway then builds the URL from the request scheme and `Host` - wrong behind a proxy that rewrites either. **Set `resourceUrl` explicitly** in that case, exactly as for [`mcp.resourceUrl`](#protected-resource-url-mcp-resourceurl).

### Example: static agents plus discovery

```yaml
apiVersion: core.inference-gateway.com/v1alpha1
kind: Gateway
metadata:
  name: my-gateway
  namespace: inference-gateway
spec:
  a2a:
    enabled: true
    agents:
      - name: calendar
        url: https://calendar-agent.example.com
    serviceDiscovery:
      enabled: true
      selector:
        matchLabels:
          app.kubernetes.io/part-of: inference-gateway
    timeouts:
      client: 30s
      streamIdle: 5m
    cardRefreshInterval: 5m
  gatewayAPI:
    enabled: true
    gateway:
      tls:
        enabled: true
    httpRoute:
      hostnames:
        - api.inference-gateway.local
```

With an `Agent` CR named `documentation` in the same namespace matching the selector, the gateway pod receives:

```bash
A2A_ENABLED=true
A2A_AGENTS=calendar=https://calendar-agent.example.com,documentation=http://documentation.inference-gateway.svc.cluster.local:8080
A2A_RESOURCE_URL=https://api.inference-gateway.local/a2a
```

## Model Routing

`spec.routing` turns on the gateway's opt-in [round-robin model routing](/model-routing/): a client requests a stable logical alias (e.g. `{"model": "fast-chat"}`) and the gateway rotates round-robin through that alias's pool of upstream provider/model deployments, forwarding to the one it resolves. Operators can swap the upstreams behind an alias without touching client code.

This is **distinct from [`spec.gatewayAPI`](#routing-gateway-api)**, which exposes the gateway to north-south [Kubernetes Gateway API](https://gateway-api.sigs.k8s.io/) traffic. `spec.routing` configures the gateway's internal model-alias -> provider/model selection. The two are unrelated and can be used together or independently.

The operator maps this block onto the gateway's two routing environment variables:

| Field          | Maps to               | Description                                                                                                                                                                                                                                           |
| -------------- | --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `enabled`      | `ROUTING_ENABLED`     | Toggle model routing (default `false`). When `true`, the operator sets `ROUTING_ENABLED=true` on the gateway container.                                                                                                                               |
| `config`       | `ROUTING_CONFIG_PATH` | Inline routing YAML (a `models:` map of alias -> ordered deployment pool). The operator renders it into a ConfigMap named `<gateway>-routing` and mounts it at `/etc/inference-gateway/routing/routing.yaml`. Mutually exclusive with `configMapRef`. |
| `configMapRef` | `ROUTING_CONFIG_PATH` | Reference (`name`, `key`) to an existing ConfigMap holding the routing YAML, mounted at `/etc/inference-gateway/routing/<key>` instead of rendering `config`. Mutually exclusive with `config`.                                                       |

See [Model Routing](/model-routing/) for the routing-file schema, selection semantics, and the `X-Selected-Provider` / `X-Selected-Model` response headers.

### Example: Gateway with a routed alias

The `fast-chat` alias below fans out round-robin across a two-deployment pool (Groq and OpenAI). Every provider a deployment references must also be configured under `providers` - routing selects among configured providers, it does not configure them.

```yaml
apiVersion: core.inference-gateway.com/v1alpha1
kind: Gateway
metadata:
  name: my-gateway
  namespace: inference-gateway
spec:
  routing:
    enabled: true
    config: |
      models:
        fast-chat:
          strategy: round_robin # only strategy in Phase 1; omit to default to round_robin
          deployments:
            - provider: groq
              model: llama-3.3-70b-versatile
            - provider: openai
              model: gpt-4o-mini
  providers:
    - name: Groq
      enabled: true
      env:
        - name: GROQ_API_KEY
          valueFrom:
            secretKeyRef:
              name: provider-secrets
              key: GROQ_API_KEY
    - name: OpenAI
      enabled: true
      env:
        - name: OPENAI_API_KEY
          valueFrom:
            secretKeyRef:
              name: provider-secrets
              key: OPENAI_API_KEY
```

To reuse an existing ConfigMap instead of inline `config`, swap the `config` block for a `configMapRef`:

```yaml
spec:
  routing:
    enabled: true
    configMapRef:
      name: my-routing-config
      key: routing.yaml
```

For a runnable manifest, see [`gateway-with-model-routing`](https://github.com/inference-gateway/operator/tree/main/examples/gateway-with-model-routing) in the operator repository.

## Guardrails (`spec.guardrails`)

`spec.guardrails` turns on the gateway's OPA/Rego policy enforcement. The controller maps the block onto the gateway's `GUARDRAILS_*` environment variables, which are documented on the gateway side in [Configuration](/configuration/#guardrails).

| Field             | Maps to                       | Description                                                                                                                                                                                   |
| ----------------- | ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `enabled`         | `GUARDRAILS_ENABLED`          | Toggle policy enforcement (default `false`). When `true`, the operator sets `GUARDRAILS_ENABLED=true` and `GUARDRAILS_POLICY_DIR=/etc/inference-gateway/guardrails` on the gateway container. |
| `failMode`        | `GUARDRAILS_FAIL_MODE`        | `deny` (default) or `allow`, for what happens when a policy evaluation fails. The operator translates `deny` to `closed` and `allow` to `open`, the values the gateway reads.                 |
| `externalUrl`     | `GUARDRAILS_EXTERNAL_URL`     | URL of an external OPA policy evaluation endpoint, instead of evaluating local policies.                                                                                                      |
| `externalTimeout` | `GUARDRAILS_EXTERNAL_TIMEOUT` | Timeout for the external endpoint (default `5s`). Emitted only alongside `externalUrl`.                                                                                                       |
| `configMapRef`    | -                             | `LocalObjectReference` (`name`) to a ConfigMap holding Rego policy files. The operator mounts it at `/etc/inference-gateway/guardrails`, the policy directory.                                |

```yaml
apiVersion: core.inference-gateway.com/v1alpha1
kind: Gateway
metadata:
  name: my-gateway
  namespace: inference-gateway
spec:
  guardrails:
    enabled: true
    failMode: deny
    configMapRef:
      name: guardrails-policies
```

## Audio (`spec.audio`)

`spec.audio` turns on the gateway's [Audio API](/api-reference/#audio-api) - speech, music and sound effects under `/v1/audio`. The gateway serves none of them unless it is enabled.

| Field     | Maps to         | Description                                                                                                         |
| --------- | --------------- | ------------------------------------------------------------------------------------------------------------------- |
| `enabled` | `AUDIO_ENABLED` | Serve the Audio API (default `false`). When `true`, the operator sets `AUDIO_ENABLED=true` on the gateway container |

```yaml
apiVersion: core.inference-gateway.com/v1alpha1
kind: Gateway
metadata:
  name: my-gateway
  namespace: inference-gateway
spec:
  audio:
    enabled: true
  resources:
    limits:
      memory: 16Gi
```

`spec.audio` needs the operator at **v0.37.0 or newer**. An older one does not know the field, so the API server drops it and the Audio API stays off.

**Enable the provider that serves the audio.** `audio.enabled` only opens the endpoints - the clip still comes from a provider, so add its block to [`spec.providers`](#quick-start-minimal-gateway). `OpenAI` serves speech, `Elevenlabs` serves speech, [sound effects](/api-reference/#sound-effects) and music, and `Mirelo` serves sound effects only (`mirelo/sfx-2.0`). A `Mirelo` block needs `MIRELO_API_KEY`, and `MIRELO_API_URL` only to point at something other than `https://api.mirelo.ai/v3`:

```yaml
apiVersion: core.inference-gateway.com/v1alpha1
kind: Gateway
metadata:
  name: my-gateway
  namespace: inference-gateway
spec:
  audio:
    enabled: true
  providers:
    - name: Mirelo
      enabled: true
      env:
        - name: MIRELO_API_KEY
          valueFrom:
            secretKeyRef:
              name: mirelo-secret
              key: MIRELO_API_KEY
```

**Give the local speech engine memory.** The gateway's built-in [`local/qwen3-tts`](/api-reference/#local-speech-engine-local-qwen3-tts) engine runs the model in the gateway's own pod. Measured on an arm64 CPU node with the `latest` image and one cloned sentence: about **6 GiB** of memory for one synthesis and **11.5 GiB** for two at once, which is what `AUDIO_LOCAL_MAX_CONCURRENCY` allows by default. A **4Gi** limit was OOM-killed, so set `spec.resources.limits.memory` to **16Gi** for a gateway that serves speech locally. Speed follows the CPU: roughly 10 seconds a sentence with no CPU limit, and about 20 seconds at 2 CPUs. A provider model such as `openai/gpt-4o-mini-tts` needs none of this - only `audio.enabled`.

**The models are not persisted.** The engine's binary and GGUF weights, about 1.4 GB, are downloaded into the pod's **ephemeral storage** on first use. A restarted or rescheduled pod downloads them again, and requests answer `503` with a `Retry-After` while it does.

**The cache lives in `/home/nonroot/.infer`.** The local TTS and lip-sync engines cache their assets there, and the operator keeps it writable with an `emptyDir` at `/home/nonroot` - see [Pod security](#pod-security). A cache volume you mounted under `/root` is no longer used. Move it to `/home/nonroot/.infer` and make it writable by uid `65532`.

## Transcriptions (`spec.transcriptions`)

`spec.transcriptions` turns on the gateway's [Transcriptions API](/api-reference/#transcription-local-whisper-tiny) - `POST /v1/audio/transcriptions`, served by the built-in `local/whisper-tiny` whisper.cpp engine inside the gateway pod. It is independent of [`spec.audio`](#audio-spec-audio): turning it on downloads only the whisper binary and model, about 80 MB, and never the speech synthesis models.

| Field     | Maps to                  | Description                                                                                                                           |
| --------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| `enabled` | `TRANSCRIPTIONS_ENABLED` | Serve the Transcriptions API (default `false`). When `true`, the operator sets `TRANSCRIPTIONS_ENABLED=true` on the gateway container |

```yaml
apiVersion: core.inference-gateway.com/v1alpha1
kind: Gateway
metadata:
  name: my-gateway
  namespace: inference-gateway
spec:
  transcriptions:
    enabled: true
```

`spec.transcriptions` needs the operator at **v0.39.0 or newer**. An older one does not know the field, so the API server drops it and the Transcriptions API stays off.

**The assets are not persisted.** `whisper-cli` and `ggml-tiny.bin` land in `/home/nonroot/.infer`, the pod's writable home kept by the `emptyDir` described under [Pod security](#pod-security). A restarted or rescheduled pod downloads them again, and requests answer `503` with a `Retry-After` while it does.

## Routing (Gateway API)

`spec.gatewayAPI` exposes the gateway to north-south traffic through the [Kubernetes Gateway API](https://gateway-api.sigs.k8s.io/) (`gateway.networking.k8s.io`). It is the `v1alpha1` successor to the removed `ingress` field: instead of an `Ingress` fronted by ingress-nginx, the operator provisions a Gateway API `Gateway` and `HTTPRoute` for the gateway Service, served by [Envoy Gateway](https://gateway.envoyproxy.io/) (the `envoy` GatewayClass). It is unrelated to [`spec.routing`](#model-routing) (gateway-native model routing) above - the field was renamed from `spec.routing` to `spec.gatewayAPI` to free that name for model routing.

The `ingress:` field and the NGINX Ingress path are gone - Kubernetes deployments now front the gateway with the Gateway API. This mirrors the migration in the gateway's [Kubernetes examples](https://github.com/inference-gateway/inference-gateway/blob/main/examples/README.md).

### Install the Gateway API and Envoy Gateway

Routing needs the Gateway API CRDs plus an implementation that registers the `envoy` GatewayClass. Install them once per cluster, before applying a `Gateway` with `gatewayAPI.enabled: true`:

```bash
# 1. Gateway API standard CRDs (GatewayClass, Gateway, HTTPRoute).
kubectl apply -f https://github.com/kubernetes-sigs/gateway-api/releases/download/v1.5.1/standard-install.yaml

# 2. Envoy Gateway (the data plane).
helm upgrade --install envoy-gateway \
  oci://docker.io/envoyproxy/gateway-helm \
  --version v1.2.0 \
  --namespace envoy-gateway-system \
  --create-namespace \
  --skip-crds \
  --wait

# 3. Register the "envoy" GatewayClass.
kubectl apply -f - <<'EOF'
apiVersion: gateway.networking.k8s.io/v1
kind: GatewayClass
metadata:
  name: envoy
spec:
  controllerName: gateway.envoyproxy.io/gatewayclass-controller
EOF
```

The gateway's [`examples/basic/kubernetes`](https://github.com/inference-gateway/inference-gateway/tree/main/examples/basic/kubernetes) wraps these steps as `task deploy-infrastructure` (cluster + Gateway API + Envoy Gateway + operator).

### `spec.gatewayAPI`

| Field                                     | Description                                                                                                                                           |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `enabled`                                 | Toggle Gateway API routing (default `false`). When `true`, the operator creates the Gateway API resources for the gateway Service.                    |
| `gateway.gatewayClassName`                | GatewayClass that implements the listener (default `envoy`). Ignored when `gateway.parentRefs` is set.                                                |
| `gateway.parentRefs[]`                    | Advanced mode: attach the `HTTPRoute` to an existing, platform-managed `Gateway` instead of creating one.                                             |
| `gateway.tls.{enabled,issuer,secretName}` | Terminate TLS at the Gateway listener. `issuer` names a cert-manager `ClusterIssuer`. `secretName` defaults to the gateway name suffixed with `-tls`. |
| `httpRoute.hostnames[]`                   | Hostnames the `HTTPRoute` matches. In default mode they also become the managed Gateway listener's hostnames.                                         |

In **default mode** the operator owns both the `Gateway` and the `HTTPRoute`. Setting `gateway.parentRefs` switches to **advanced mode**, where a platform team owns a shared `Gateway` and the operator only creates the `HTTPRoute` attached to it.

### Example: Gateway with routing

```yaml
apiVersion: core.inference-gateway.com/v1alpha1
kind: Gateway
metadata:
  name: my-gateway
  namespace: inference-gateway
spec:
  replicas: 1
  providers:
    - name: OpenAI
      enabled: true
      env:
        - name: OPENAI_API_KEY
          valueFrom:
            secretKeyRef:
              name: openai-secret
              key: OPENAI_API_KEY
  gatewayAPI:
    enabled: true
    gateway:
      gatewayClassName: envoy
    httpRoute:
      hostnames:
        - api.inference-gateway.local
```

### Reach the gateway

Routing provisions a Gateway API `Gateway` and `HTTPRoute` in the gateway's namespace, while Envoy Gateway runs the data-plane Service in `envoy-gateway-system`. Confirm the resources are ready, then port-forward the Envoy Service and send the request with the routed hostname as a `Host` header (no `/etc/hosts` edit needed):

```bash
kubectl get gateway.gateway.networking.k8s.io -n inference-gateway
kubectl get httproute -n inference-gateway

ENVOY_SVC=$(kubectl get svc -n envoy-gateway-system \
  -l gateway.envoyproxy.io/owning-gateway-name=my-gateway \
  -o jsonpath='{.items[0].metadata.name}')
kubectl -n envoy-gateway-system port-forward "svc/${ENVOY_SVC}" 8080:80

curl -H 'Host: api.inference-gateway.local' http://localhost:8080/v1/models
```

For runnable manifests, see [`gateway-with-routing-simple`](https://github.com/inference-gateway/operator/tree/main/examples/gateway-with-routing-simple) and [`gateway-with-routing-advanced`](https://github.com/inference-gateway/operator/tree/main/examples/gateway-with-routing-advanced) in the operator repository.

## Orchestrator Telemetry

`spec.telemetry` on an `Orchestrator` configures OpenTelemetry traces and metrics. It reuses the shared `TelemetrySpec` that `Gateway` and `Agent` use, so the block accepts the same `enabled`, `traces`, `metrics`, and exporter fields. The orchestrator runs the CLI daemon, which consumes a narrower slice of that type: the controller maps the whole block onto just two environment variables on the orchestrator pod. When telemetry is enabled, the daemon pushes operational metrics (messages processed, message duration, active channels) over OTLP alongside traces and logs.

| Emitted env var                 | Sourced from                                                                                          | Description                                                                                                                    |
| ------------------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `INFER_TELEMETRY_ENABLED`       | `telemetry.enabled`                                                                                   | Master switch (default `false`). Always emitted - it is set to `false` when `spec.telemetry` is omitted or disabled.           |
| `INFER_TELEMETRY_OTLP_ENDPOINT` | `telemetry.traces.exporter.otlp.endpoint`, falling back to `telemetry.metrics.exporter.otlp.endpoint` | Single OTLP/HTTP collector endpoint shared by all signals. Emitted only when telemetry is enabled and an OTLP endpoint is set. |

### Single shared OTLP endpoint

Unlike `Gateway` and `Agent`, the daemon CLI exposes **one** OTLP endpoint for both traces and metrics - there is no per-signal OTLP field. When both `telemetry.traces.exporter.otlp.endpoint` and `telemetry.metrics.exporter.otlp.endpoint` are set, the **traces endpoint wins** and the metrics endpoint is ignored. Point both signals at one collector that ingests them together, or export metrics over Prometheus pull (which needs no OTLP endpoint) to sidestep the conflict.

The remaining `TelemetrySpec` fields - the `telemetry.metrics.*` Prometheus settings and the per-signal `protocol` - are accepted for schema parity with `Gateway`/`Agent` but are **inert for the orchestrator**: it is a forced singleton daemon with no scrape Service, so only the master switch and the shared OTLP endpoint reach the CLI. Configure Prometheus scraping and per-signal protocols on a `Gateway` or `Agent` instead. See [CLI Telemetry](/observability/#cli-telemetry) for how the daemon exports to the OTLP endpoint, and [Daemon](/observability/#daemon) for the daemon-specific metrics reference.

### Example: Orchestrator with OTLP traces and Prometheus metrics

```yaml
apiVersion: core.inference-gateway.com/v1alpha1
kind: Orchestrator
metadata:
  name: my-orchestrator
  namespace: inference-gateway
spec:
  image: ghcr.io/inference-gateway/cli:latest
  channels:
    telegram:
      enabled: true
      tokenSecretRef:
        name: telegram-bot
        key: token
  gateway:
    url: http://my-gateway:8080
  agent:
    model: openai/gpt-4o
  telemetry:
    enabled: true
    traces:
      exporter:
        otlp:
          endpoint: http://otel-collector:4318
    metrics:
      enabled: true
      exporter:
        prometheus:
          port: 9464
```

The orchestrator pod receives exactly two telemetry variables from this block:

```bash
INFER_TELEMETRY_ENABLED=true
INFER_TELEMETRY_OTLP_ENDPOINT=http://otel-collector:4318
```

Traces and daemon-specific operational metrics are pushed to the collector over OTLP/HTTP. The `metrics.exporter.prometheus` block is schema-valid but does not translate to any orchestrator env var today (no scrape endpoint is exposed). It is shown here to illustrate the full shared `TelemetrySpec` shape. Because Prometheus metrics do not claim an OTLP endpoint, pairing them with OTLP traces also keeps the single shared endpoint unambiguous.

The daemon emits the following metrics when telemetry is enabled:

| Metric                            | Type           | Description                     |
| --------------------------------- | -------------- | ------------------------------- |
| `infer.daemon.messages_processed` | Counter        | Inbound messages processed      |
| `infer.daemon.message.duration`   | Histogram      | Per-message processing duration |
| `infer.daemon.active_channels`    | UpDown Counter | Number of active channels       |

All daemon metrics carry the resource attribute `infer.execution.mode=daemon`. See [Daemon](/observability/#daemon) for example PromQL queries.

## Status and Monitoring

```bash
kubectl get gateway -A
kubectl describe gateway my-gateway -n inference-gateway
```

The `Gateway` status surfaces:

- `phase` - `Pending`, `Running`, `Failed`, or `Unknown`.
- `readyReplicas` / `availableReplicas`.
- `url` - the resolved access URL (the routing hostname when `spec.gatewayAPI` is enabled, otherwise the cluster service URL <code v-pre>http://&lt;name&gt;.&lt;namespace&gt;.svc.cluster.local:8080</code>). The port is named only when it is not the scheme's implicit default, so a Service on `8080` shows `:8080` while a routing hostname on 80 for `http` or 443 for `https` stays portless.
- `providerSummary` - comma-separated list of enabled providers.
- `mcpServers[]` / `mcpServerCount` - the sorted `name=url` entries (static plus discovered) the pod is configured with, mirroring `MCP_SERVERS`, and their count (`0` when MCP is disabled). See [MCP Servers (`spec.mcp`)](#mcp-servers-spec-mcp).
- `a2aAgents[]` / `a2aAgentCount` - the sorted `name=url` entries (static plus discovered) the pod is configured with, mirroring `A2A_AGENTS`, and their count (`0` when A2A is disabled). See [A2A Agents (`spec.a2a`)](#a2a-agents-spec-a2a).
- `conditions[]` - standard `Available` / `Progressing` / `ReplicaFailure` conditions.

`kubectl get gateways` prints the two counts as the `MCPS` and `A2A` columns, so a wired-up gateway is visible without `describe`. The `AUDIO` column next to them is [`spec.audio.enabled`](#audio-spec-audio), which defaults to `false` so the column always shows a value:

```bash
kubectl get gateways -n inference-gateway
```

```text
NAME         URL                                   PORT   PROVIDERS   MCPS   A2A   AUDIO   AGE
my-gateway   https://api.inference-gateway.local   8080   openai      3      2     false   5m
```

Read the full agent list the same way as the MCP one:

```bash
kubectl get gateway my-gateway -n inference-gateway -o jsonpath='{.status.a2aAgents}'
```

`Agent`, `MCP`, and `Orchestrator` expose the standard `metav1.Condition` slice plus a boolean `ready`. `Orchestrator` additionally exposes `discoveredAgents[]` and `discoveredAgentCount` when service discovery is enabled, and reports `Ready=False` with reason `GatewayNotFound` when [`spec.gateway.ref`](#linking-the-orchestrator-to-a-gateway) names no `Gateway` in the namespace. See [Observability](/observability/) for end-to-end metrics and tracing setup.

### Operator metrics

The operator serves its own controller-runtime metrics over **HTTPS** on port `9090` through the `operator-inference-gateway-metrics-service` Service in `inference-gateway-system`. Every request needs a bearer token that passes a TokenReview and a SubjectAccessReview for `get` on `/metrics`. Unauthenticated requests get `401`. The install also ships the `operator-allow-metrics-traffic` NetworkPolicy, which only admits traffic to port `9090` from namespaces labelled `metrics: enabled`.

Bind the scraper's ServiceAccount to the `operator-metrics-reader` ClusterRole and label its namespace:

```bash
kubectl create clusterrolebinding prometheus-operator-metrics \
  --clusterrole=operator-metrics-reader \
  --serviceaccount=monitoring:prometheus
kubectl label namespace monitoring metrics=enabled
```

Scrape with `scheme: https` and the ServiceAccount token, for example in a `ServiceMonitor` endpoint:

```yaml
endpoints:
  - port: https
    scheme: https
    path: /metrics
    bearerTokenFile: /var/run/secrets/kubernetes.io/serviceaccount/token
    tlsConfig:
      insecureSkipVerify: true
```

The operator serves a self-signed certificate unless you mount one and pass `--metrics-cert-path`, so either skip verification as above or mount a cert-manager issued certificate and verify it.

::: warning Upgrade impact
Scrapers that read the operator over plain HTTP stop working after upgrade. The Service and container port is now named `https` instead of `http` / `metrics`, so update any scrape config that selects the port by name. Switch scrapers to `https`, give them a token bound to `operator-metrics-reader`, and run them in a namespace labelled `metrics=enabled`. To keep the old plain, unauthenticated HTTP endpoint, pass `--metrics-secure=false` to the operator container and drop the NetworkPolicy if it blocks your scraper.
:::

## Cleanup

Delete custom resources before uninstalling the operator so finalizers can run:

```bash
kubectl delete gateway,agent,mcp,orchestrator,gpu --all -A
kubectl delete -f https://github.com/inference-gateway/operator/releases/latest/download/install.yaml
```

## Examples

The operator repository ships runnable examples for each CRD:

- [`gateway-minimal`](https://github.com/inference-gateway/operator/tree/main/examples/gateway-minimal) - single provider, no routing.
- [`gateway-complete`](https://github.com/inference-gateway/operator/tree/main/examples/gateway-complete) - HPA, multiple providers, TLS via cert-manager.
- [`gateway-with-model-routing`](https://github.com/inference-gateway/operator/tree/main/examples/gateway-with-model-routing) - round-robin model routing over a provider pool via `spec.routing`.
- [`gateway-with-routing-simple`](https://github.com/inference-gateway/operator/tree/main/examples/gateway-with-routing-simple) and [`gateway-with-routing-advanced`](https://github.com/inference-gateway/operator/tree/main/examples/gateway-with-routing-advanced) - Gateway API routing patterns (operator-managed Gateway, or an `HTTPRoute` attached to a shared Gateway).
- [`agent-server`](https://github.com/inference-gateway/operator/tree/main/examples/agent-server) - minimal A2A agent.
- [`mcp-server`](https://github.com/inference-gateway/operator/tree/main/examples/mcp-server) - MCP server.
- [`orchestrator`](https://github.com/inference-gateway/operator/tree/main/examples/orchestrator) - gateway + two agents + orchestrator with service discovery.
