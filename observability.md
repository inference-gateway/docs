---
title: Observability
description: Prometheus metrics (OpenTelemetry GenAI semantic conventions), OTLP metrics push endpoint, OpenTelemetry traces, structured JSON logs, Grafana dashboards, and reference Kubernetes monitoring stacks for production Inference Gateway deployments.
---

# Observability

Inference Gateway ships first-class observability for production deployments: a Prometheus-compatible metrics endpoint following the [OpenTelemetry GenAI semantic conventions](https://opentelemetry.io/docs/specs/semconv/gen-ai/), an opt-in OTLP/HTTP metrics push endpoint for subscription clients, OpenTelemetry-based instrumentation, structured JSON logs, and reference Grafana / Loki / Jaeger stacks you can copy directly into your cluster.

This page covers:

- Exported Prometheus metrics (names, labels, units)
- Enabling telemetry and scraping with Prometheus / kube-prometheus-stack
- Pushing metrics via the OTLP endpoint
- A reference Grafana dashboard
- Distributed tracing with OpenTelemetry Collector and Jaeger
- Log aggregation with Loki + Promtail
- The official Kubernetes monitoring stack examples

## Enabling Telemetry

Telemetry is opt-in. Set the following variables to expose metrics on a dedicated port:

```bash
TELEMETRY_ENABLED=true
TELEMETRY_METRICS_HOST=       # default: falls back to SERVER_HOST
TELEMETRY_METRICS_PORT=9464   # default
```

When enabled, the gateway exposes a Prometheus exposition endpoint at `http://<gateway>:9464/metrics`. Metrics are exported by the OpenTelemetry SDK via the Prometheus exporter, with service attributes (`service.name`, `service.version`, `deployment.environment`) attached from the gateway's runtime.

The metrics server binds `TELEMETRY_METRICS_HOST:TELEMETRY_METRICS_PORT`. An empty `TELEMETRY_METRICS_HOST` falls back to `SERVER_HOST`, so metrics follow the API's bind address:

- **Release binary** - `SERVER_HOST` defaults to `127.0.0.1`, so `/metrics` is reachable on loopback only. A Prometheus on another host needs `TELEMETRY_METRICS_HOST=0.0.0.0` or a specific interface address.
- **Container images and the operator** - both set `SERVER_HOST=0.0.0.0`, so `/metrics` already listens on every interface.

To keep the API on loopback while a remote Prometheus scrapes metrics:

```bash
SERVER_HOST=127.0.0.1
TELEMETRY_METRICS_HOST=0.0.0.0
```

The `/metrics` endpoint has no authentication. It is separate from the main API port, so `AUTH_ENABLED` does not protect it. Do not expose `9464` to the public internet. Bind it to a non-loopback address only on a network you trust, and scope it to your cluster network or behind your monitoring ingress.

### Metrics Exporter Selection

The `OTEL_METRICS_EXPORTER` environment variable controls how metrics are exported. It accepts the same values as the standard OpenTelemetry SDK and is read by the Go ADK and the TypeScript ADK. The gateway itself does not read it: it always installs the Prometheus exporter and serves pull metrics on `TELEMETRY_METRICS_PORT`.

| Value        | Behaviour                                                                                                                    |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| `otlp`       | Push metrics over OTLP to the endpoint configured by `OTEL_EXPORTER_OTLP_ENDPOINT` (default).                                |
| `prometheus` | Expose a Prometheus pull endpoint on `OTEL_EXPORTER_PROMETHEUS_HOST:OTEL_EXPORTER_PROMETHEUS_PORT` (default `0.0.0.0:9464`). |
| `none`       | Disable the metrics signal entirely. Traces and logs (when supported) are unaffected.                                        |

```bash
# Prometheus pull mode (default host/port)
OTEL_METRICS_EXPORTER=prometheus

# Custom Prometheus bind address
OTEL_METRICS_EXPORTER=prometheus
OTEL_EXPORTER_PROMETHEUS_HOST=0.0.0.0
OTEL_EXPORTER_PROMETHEUS_PORT=9464

# OTLP push mode (default)
OTEL_METRICS_EXPORTER=otlp
OTEL_EXPORTER_OTLP_ENDPOINT=http://otel-collector:4318

# Disable metrics entirely
OTEL_METRICS_EXPORTER=none
```

When `OTEL_METRICS_EXPORTER=prometheus`, the Prometheus pull server runs on the configured host and port. When `OTEL_METRICS_EXPORTER=otlp`, metrics are pushed to the OTLP endpoint with a periodic reader and the Prometheus pull server is not started. When `OTEL_METRICS_EXPORTER=none`, no metrics are collected or exported.

The default value is `otlp` in the TypeScript ADK and `prometheus` in the Go ADK. Set it explicitly to avoid ambiguity when deploying across ADKs.

## Exported Metrics

The following metrics are exported when `TELEMETRY_ENABLED=true`. Metrics follow the [OpenTelemetry GenAI semantic conventions](https://opentelemetry.io/docs/specs/semconv/gen-ai/).

Every `gen_ai_*` and `inference_gateway_*` series carries a `source` label: `gateway` for gateway-observed traffic, or a client-supplied value for pushed metrics. The `a2a_*` series carry only their own labels, listed below.

### Metric set

| Metric                                                | Type      | Description                                                             |
| ----------------------------------------------------- | --------- | ----------------------------------------------------------------------- |
| `gen_ai_client_token_usage`                           | Histogram | Token usage. `gen_ai_token_type` is `input` or `output`                 |
| `inference_gateway_cost_usd_total`                    | Counter   | Estimated cost in USD. `gen_ai_token_type` is `input` or `output`       |
| `gen_ai_server_request_duration_seconds`              | Histogram | End-to-end request duration in seconds. `error_type` set only on errors |
| `gen_ai_execute_tool_duration_seconds`                | Histogram | Tool execution duration in seconds (fed via the push endpoint)          |
| `gen_ai_client_operation_duration_seconds`            | Histogram | Client-side operation duration (push-only)                              |
| `gen_ai_client_operation_time_to_first_chunk_seconds` | Histogram | Time to first chunk (push-only)                                         |
| `gen_ai_server_time_to_first_token_seconds`           | Histogram | Time to first token (push-only)                                         |
| `inference_gateway_tool_calls_total`                  | Counter   | Total function/tool calls                                               |
| `a2a_requests_total`                                  | Counter   | A2A calls relayed to agents. `alias`, `method`, `status`                |
| `a2a_request_duration_seconds`                        | Histogram | Relayed A2A call duration (streaming: time to open). `alias`, `method`  |

`inference_gateway_tool_calls_total` counts tool calls from both surfaces that run MCP tools: the agent loop behind `/v1/chat/completions`, and a `tools/call` on [`POST /mcp`](/mcp/#gateway-as-an-mcp-server). Calls over `/mcp` carry `source=gateway`, `gen_ai_tool_type=mcp` and the namespaced <code v-pre>mcp_&lt;alias&gt;_&lt;tool&gt;</code> name, with an empty provider and model - no model is involved in that path. Only names that resolve to an advertised, allowed tool are counted, so a client cannot inflate label cardinality with arbitrary strings. Each call also opens an `execute_tool <name>` span.

`inference_gateway_cost_usd_total` prices the token usage of each `/v1/chat/completions` response at the model's per-token USD rates from the bundled [models.dev](https://models.dev) table. It carries the same labels as `gen_ai_client_token_usage`, split by `gen_ai_token_type`. Cached prompt tokens are priced at the cache-read rate when the table publishes one. Unknown, local, subscription-gated and non-USD models record nothing, and so do responses without usage. Treat the value as an estimate - it can differ from the provider invoice in either direction. The bundled table can lag behind provider price changes, and the estimate ignores prompt-cache writes as well as long-context, batch and priority price tiers.

### Labels

| Label                   | Applies to                                                      | Description                                                                                                                  |
| ----------------------- | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `gen_ai_provider_name`  | `gen_ai_*`, `inference_gateway_*`                               | LLM provider (openai, anthropic, etc.)                                                                                       |
| `gen_ai_request_model`  | `gen_ai_*`, `inference_gateway_*`                               | Model name (gpt-4o, claude-sonnet-4, etc.)                                                                                   |
| `gen_ai_operation_name` | `gen_ai_*`, `inference_gateway_*`                               | Operation (e.g. `chat`)                                                                                                      |
| `gen_ai_token_type`     | `gen_ai_client_token_usage`, `inference_gateway_cost_usd_total` | `input` or `output`                                                                                                          |
| `gen_ai_tool_type`      | `inference_gateway_tool_calls_total`                            | Tool type: `mcp` or `standard_tool_use` for gateway-observed calls, client-supplied (e.g. `a2a`, `function`) for pushed ones |
| `gen_ai_tool_name`      | `inference_gateway_tool_calls_total`                            | Fully qualified tool identifier                                                                                              |
| `error_type`            | Duration histograms                                             | HTTP status string, present only on errors                                                                                   |
| `source`                | `gen_ai_*`, `inference_gateway_*`                               | `gateway` for gateway-observed, client-supplied for pushed                                                                   |
| `team`                  | `gen_ai_*`, `inference_gateway_*`                               | Token claim named by `TELEMETRY_TEAM_FROM_CLAIM` for gateway-observed, client-supplied for pushed (see below)                |
| `alias`                 | `a2a_*`                                                         | Configured agent alias the call was relayed to                                                                               |
| `method`                | `a2a_*`                                                         | A2A JSON-RPC method (e.g. `message/send`)                                                                                    |
| `status`                | `a2a_requests_total`                                            | `ok`, or the JSON-RPC error code returned to the client                                                                      |

#### Where `team` comes from

Gateway-recorded series (`gen_ai_client_token_usage`, `gen_ai_server_request_duration_seconds`, `inference_gateway_tool_calls_total` and `inference_gateway_cost_usd_total`) take `team` from the caller's verified bearer token. `TELEMETRY_TEAM_FROM_CLAIM` names the claim to read, so one gateway serves many teams and each request is labelled with its own.

With `TELEMETRY_TEAM_FROM_CLAIM=team` and an identity provider that puts `"team": "platform"` into Alice's token and `"team": "data"` into Bob's, their requests land under `team="platform"` and `team="data"`.

It requires `AUTH_ENABLED=true`. The request records `team="unknown"` when:

- `TELEMETRY_TEAM_FROM_CLAIM` is unset
- auth is off
- the token lacks the claim
- the claim is not a string, such as a `groups` array

Pushed metrics keep taking the client-supplied `team` attribute. Pointing the setting at a high-cardinality claim such as `sub` creates one series per caller. See [Keycloak: map a team claim](/authentication/#map-a-team-claim-for-metrics) for an identity provider setup.

### Histogram bucket boundaries

Duration histograms use these bucket boundaries (seconds): `0.01, 0.02, 0.04, 0.08, 0.16, 0.32, 0.64, 1.28, 2.56, 5.12, 10.24, 20.48, 40.96, 81.92`.

Token usage histograms use these bucket boundaries: `1, 4, 16, 64, 256, 1024, 4096, 16384, 65536, 262144, 1048576, 4194304, 16777216, 67108864`.

### Migration from old `llm_*` metrics

> **Breaking change (pre-1.0):** All `llm_*` Prometheus series have been renamed. Existing dashboards and alerts must be updated. Duration histograms are now in **seconds** (previously milliseconds) — drop any `/1000` conversions in your queries.

| Old metric                          | New query                                                                   |
| ----------------------------------- | --------------------------------------------------------------------------- |
| `llm_usage_prompt_tokens_total`     | `gen_ai_client_token_usage_sum{gen_ai_token_type="input"}`                  |
| `llm_usage_completion_tokens_total` | `gen_ai_client_token_usage_sum{gen_ai_token_type="output"}`                 |
| `llm_usage_total_tokens_total`      | sum of `gen_ai_client_token_usage_sum` over both token types                |
| `llm_responses_total`               | `gen_ai_server_request_duration_seconds_count` (errors: `{error_type!=""}`) |
| `llm_request_duration_*` (ms)       | `gen_ai_server_request_duration_seconds_*` (seconds)                        |
| `llm_tool_calls_total`              | `inference_gateway_tool_calls_total`                                        |
| `llm_tool_calls_success_total`      | `gen_ai_execute_tool_duration_seconds_count{error_type=""}`                 |
| `llm_tool_calls_failure_total`      | `gen_ai_execute_tool_duration_seconds_count{error_type!=""}`                |
| `llm_tool_call_duration_*` (ms)     | `gen_ai_execute_tool_duration_seconds_*` (seconds)                          |

Label renames: `provider` → `gen_ai_provider_name`, `model` → `gen_ai_request_model`, `tool_name` → `gen_ai_tool_name`, `tool_type` → `gen_ai_tool_type`.

### Example queries (PromQL)

```promql
# Input tokens per second by provider
sum by (gen_ai_provider_name) (rate(gen_ai_client_token_usage_sum{gen_ai_token_type="input"}[5m]))

# p95 end-to-end request latency (seconds)
histogram_quantile(0.95, sum by (le, gen_ai_provider_name) (rate(gen_ai_server_request_duration_seconds_bucket[5m])))

# Error rate per provider
sum by (gen_ai_provider_name) (rate(gen_ai_server_request_duration_seconds_count{error_type!=""}[5m]))
/ sum by (gen_ai_provider_name) (rate(gen_ai_server_request_duration_seconds_count[5m]))

# Tool-call failure ratio per tool
sum by (gen_ai_tool_name) (rate(gen_ai_execute_tool_duration_seconds_count{error_type!=""}[10m]))
/ sum by (gen_ai_tool_name) (rate(gen_ai_execute_tool_duration_seconds_count[10m]))

# Tokens per minute by model and source
sum by (gen_ai_request_model, source) (rate(gen_ai_client_token_usage_sum[1m])) * 60

# Estimated spend per model over the last 24 hours (USD)
sum(increase(inference_gateway_cost_usd_total[24h])) by (gen_ai_request_model)

# Estimated spend per team in the last 24 hours (USD) - needs TELEMETRY_TEAM_FROM_CLAIM
sum(increase(inference_gateway_cost_usd_total[24h])) by (team)
```

## Prometheus Scrape Configuration

### Plain Prometheus

```yaml
scrape_configs:
  - job_name: inference-gateway
    metrics_path: /metrics
    static_configs:
      - targets: ['inference-gateway:9464']
        labels:
          service: inference-gateway
```

### Kubernetes (kube-prometheus-stack)

Expose the metrics port on the gateway Service:

```yaml
apiVersion: v1
kind: Service
metadata:
  name: inference-gateway
  namespace: inference-gateway
  labels:
    app: inference-gateway
spec:
  selector:
    app: inference-gateway
  ports:
    - name: http
      port: 8080
      targetPort: 8080
    - name: metrics
      port: 9464
      targetPort: 9464
```

Then have the Prometheus Operator pick it up via a `ServiceMonitor`:

```yaml
apiVersion: monitoring.coreos.com/v1
kind: ServiceMonitor
metadata:
  name: inference-gateway
  namespace: monitoring
  labels:
    release: kube-prometheus-stack
spec:
  selector:
    matchLabels:
      app: inference-gateway
  namespaceSelector:
    matchNames:
      - inference-gateway
  endpoints:
    - port: metrics
      path: /metrics
      interval: 15s
      scrapeTimeout: 10s
```

Make sure the `release:` label matches your kube-prometheus-stack release name so the Prometheus Operator selects the `ServiceMonitor`.

## Pushing Metrics (OTLP)

Subscription clients that bypass the gateway's inference path can push their own usage metrics to the gateway via the OTLP/HTTP metrics push endpoint.

### Enabling the push endpoint

The push endpoint is opt-in and requires both `TELEMETRY_ENABLED=true` and `TELEMETRY_METRICS_PUSH_ENABLED=true`:

```bash
TELEMETRY_ENABLED=true
TELEMETRY_METRICS_PUSH_ENABLED=true
```

When disabled, the endpoint returns `403 Forbidden`. When enabled, it sits behind the same OIDC authentication middleware as the rest of the API.

### Endpoint

```
POST /v1/metrics
```

Accepts an OTLP `ExportMetricsServiceRequest` encoded as:

- `application/x-protobuf` — binary protobuf encoding
- `application/json` — JSON encoding via protojson

Gzip compression is supported via the `Content-Encoding: gzip` header. The maximum decoded payload size is 4 MiB.

### Response

Returns `200 OK` with an OTLP `ExportMetricsServiceResponse`. If any data points were rejected (e.g. unsupported metric names, wrong temporality), the response includes `partial_success` details with the count of rejected data points and an error message.

| Status | Description                                                                       |
| ------ | --------------------------------------------------------------------------------- |
| `200`  | Success, possibly with partial success details                                    |
| `400`  | Malformed payload or invalid gzip data                                            |
| `401`  | Missing or invalid authentication                                                 |
| `403`  | Metrics push is not enabled                                                       |
| `413`  | Payload exceeds 4 MiB limit                                                       |
| `415`  | Unsupported content type (must be `application/x-protobuf` or `application/json`) |

### Ingestion rules

- Only allowlisted `gen_ai.*` metric names are accepted (see the [metric set](#metric-set) above). Unknown metrics are rejected with `partial_success`.
- Only **delta** aggregation temporality is accepted. Cumulative or unspecified temporality data points are rejected.
- Data-point attributes are filtered to an allowlist to bound cardinality. Arbitrary custom attributes are dropped.
- Histograms are replayed via bucket midpoints (first bucket at its upper bound, overflow bucket at its lower bound). This preserves `_count` exactly and `_sum` approximately. Percentile distortion is a documented v1 limitation. Replay is capped at 10,000 observations per data point.
- The `source` label is derived from the pushed payload: an explicit `source` attribute wins (unless it impersonates `gateway`), then the resource's `service.name`, then `"unknown"`.

### Example

```bash
curl -X POST http://localhost:8080/v1/metrics \
  -H 'Content-Type: application/json' \
  -d '{
    "resourceMetrics": [{
      "resource": {
        "attributes": [{ "key": "service.name", "value": { "stringValue": "infer-cli" } }]
      },
      "scopeMetrics": [{
        "metrics": [{
          "name": "gen_ai.client.token.usage",
          "sum": {
            "aggregationTemporality": 1,
            "dataPoints": [{
              "asInt": "1234",
              "attributes": [
                { "key": "gen_ai.provider.name", "value": { "stringValue": "anthropic" } },
                { "key": "gen_ai.token.type", "value": { "stringValue": "input" } },
                { "key": "source", "value": { "stringValue": "infer-cli" } }
              ]
            }]
          }
        }]
      }]
    }]
  }'
```

Pushed series carry the client-supplied `source` label, so they can be distinguished from gateway-observed traffic (`source="gateway"`) in dashboards and alerts.

### Recommended alerting rules

```yaml
apiVersion: monitoring.coreos.com/v1
kind: PrometheusRule
metadata:
  name: inference-gateway
  namespace: monitoring
spec:
  groups:
    - name: inference-gateway
      rules:
        - alert: InferenceGatewayHighErrorRate
          expr: |
            sum by (gen_ai_provider_name) (rate(gen_ai_server_request_duration_seconds_count{error_type!=""}[5m]))
              / sum by (gen_ai_provider_name) (rate(gen_ai_server_request_duration_seconds_count[5m])) > 0.05
          for: 10m
          labels:
            severity: warning
          annotations:
            summary: 'Inference Gateway error rate above 5% for {{ $labels.gen_ai_provider_name }}'
        - alert: InferenceGatewayP95LatencyHigh
          expr: |
            histogram_quantile(0.95,
              sum by (le, gen_ai_provider_name) (rate(gen_ai_server_request_duration_seconds_bucket[5m]))
            ) > 5
          for: 10m
          labels:
            severity: warning
          annotations:
            summary: 'p95 request duration > 5s for {{ $labels.gen_ai_provider_name }}'
        - alert: InferenceGatewayToolCallFailures
          expr: |
            sum by (gen_ai_tool_name) (rate(gen_ai_execute_tool_duration_seconds_count{error_type!=""}[10m]))
              / sum by (gen_ai_tool_name) (rate(gen_ai_execute_tool_duration_seconds_count[10m])) > 0.1
          for: 15m
          labels:
            severity: warning
          annotations:
            summary: 'Tool {{ $labels.gen_ai_tool_name }} failing > 10% of calls'
```

## Grafana Dashboard

A reference Grafana dashboard for these metrics is maintained in the main gateway repo:

- Docker Compose example: [`examples/monitoring/docker-compose/grafana/dashboards/inference-gateway.json`](https://github.com/inference-gateway/inference-gateway/blob/main/examples/monitoring/docker-compose/grafana/dashboards/inference-gateway.json)
- Kubernetes example with provisioned dashboards: [`examples/monitoring/kubernetes`](https://github.com/inference-gateway/inference-gateway/tree/main/examples/monitoring/kubernetes)

Import it into Grafana via **Dashboards -> New -> Import**, paste the JSON, and bind it to your Prometheus data source.

A minimal hand-rolled panel set you can build in Grafana:

| Panel                    | Query                                                                                                                                                                                             |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Requests/sec by provider | `sum by (gen_ai_provider_name) (rate(gen_ai_server_request_duration_seconds_count[1m]))`                                                                                                          |
| Error rate by provider   | `sum by (gen_ai_provider_name) (rate(gen_ai_server_request_duration_seconds_count{error_type!=""}[5m])) / sum by (gen_ai_provider_name) (rate(gen_ai_server_request_duration_seconds_count[5m]))` |
| p50 / p95 / p99 latency  | `histogram_quantile(0.95, sum by (le, gen_ai_provider_name) (rate(gen_ai_server_request_duration_seconds_bucket[5m])))`                                                                           |
| Tokens/min by model      | `sum by (gen_ai_request_model, source) (rate(gen_ai_client_token_usage_sum[1m])) * 60`                                                                                                            |
| Tool-call success rate   | `sum by (gen_ai_tool_name) (rate(gen_ai_execute_tool_duration_seconds_count{error_type=""}[5m])) / sum by (gen_ai_tool_name) (rate(gen_ai_execute_tool_duration_seconds_count[5m]))`              |

## Distributed Tracing

Tracing is a separate opt-in from metrics. Set `TELEMETRY_TRACING_ENABLED=true` **in addition to** `TELEMETRY_ENABLED=true` to have the gateway initialize the global OpenTelemetry tracer provider and emit spans. With `TELEMETRY_ENABLED=true` alone you get metrics but no traces.

Traces are exported over OTLP/HTTP to `TELEMETRY_TRACING_OTLP_ENDPOINT` (default `http://localhost:4318`). When the endpoint has no path, the gateway appends `/v1/traces`, so `http://jaeger:4318` exports to `http://jaeger:4318/v1/traces`. Any OTLP/HTTP backend works - Jaeger, Grafana Tempo, or an OpenTelemetry Collector in front of either. Resource attributes `service.name`, `service.version`, and `deployment.environment` are populated from the gateway's runtime.

```bash
TELEMETRY_ENABLED=true
TELEMETRY_TRACING_ENABLED=true
TELEMETRY_TRACING_OTLP_ENDPOINT=http://otel-collector:4318
OTEL_SERVICE_NAME=inference-gateway
OTEL_RESOURCE_ATTRIBUTES=deployment.environment=production
```

| Variable                          | Default                 | Description                                            |
| --------------------------------- | ----------------------- | ------------------------------------------------------ |
| `TELEMETRY_TRACING_ENABLED`       | `false`                 | Emit tracing spans. Requires `TELEMETRY_ENABLED=true`. |
| `TELEMETRY_TRACING_OTLP_ENDPOINT` | `http://localhost:4318` | OTLP/HTTP endpoint traces are exported to.             |

### Span coverage

- **Server span.** Every inbound request **except** `/health` and `/v1/metrics` opens an `inference-gateway` server span. Health checks and the metrics push endpoint are excluded to keep them out of your traces. Failed requests carry `error.type` (the HTTP status) and are marked as errors.
- **GenAI attributes.** On the inference routes `/v1/chat/completions`, `/v1/messages`, and `/v1/responses` the server span records which provider and model served the request as `gen_ai.provider.name` (e.g. `deepseek`) and `gen_ai.request.model` (e.g. `deepseek/deepseek-v4-flash`).
- **MCP tool execution** produces one child span per tool call - `execute_tool <namespaced name>`, carrying `gen_ai.tool.name` and the resolved `mcp.server.alias` - nested under the server span. A `tools/call` on `POST /mcp` is traced the same way as a tool call made inside the chat-completions agent loop.

### Context propagation

The gateway propagates [W3C Trace Context](https://www.w3.org/TR/trace-context/) in both directions:

- **Incoming.** A `traceparent` header on an inbound request is honored, so the gateway's spans join the caller's existing trace rather than starting a new one.
- **Outgoing.** Provider calls, proxied requests, MCP requests, and A2A agent calls all carry a `traceparent` header, so downstream spans stitch into the same trace end to end. An MCP server or A2A agent that traces itself (for example one built on the [ADK](/adk/#telemetry)) emits its spans as children of the gateway's.

### Example: curl to Jaeger

The [monitoring example](https://github.com/inference-gateway/inference-gateway/tree/main/examples/monitoring/docker-compose) in the gateway repo runs the gateway with Jaeger (`jaegertracing/all-in-one`) as the OTLP backend and the MCP time server wired in. The relevant gateway settings are:

```yaml
environment:
  - TELEMETRY_ENABLED=true
  - TELEMETRY_TRACING_ENABLED=true
  - TELEMETRY_TRACING_OTLP_ENDPOINT=http://jaeger:4318
  - MCP_ENABLED=true
  - MCP_SERVERS=time=http://mcp-time-server:8081/mcp
```

Start the stack with `docker compose up -d`, then send a chat completion:

```bash
curl -X POST http://localhost:8080/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "deepseek/deepseek-v4-flash",
    "messages": [
      {"role": "user", "content": "Say hi in five words."}
    ]
  }'
```

Open the Jaeger UI at `http://localhost:16686`, select the `inference-gateway` service and press **Find Traces**. The trace holds one `inference-gateway` server span with `gen_ai.provider.name=deepseek` and `gen_ai.request.model=deepseek/deepseek-v4-flash` in its attributes.

Now ask something that makes the model call the MCP time tool:

```bash
curl -X POST http://localhost:8080/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "deepseek/deepseek-v4-flash",
    "messages": [
      {"role": "user", "content": "What time is it right now?"}
    ]
  }'
```

This trace adds an `execute_tool mcp_time_time` span, carrying `gen_ai.tool.name` and `mcp.server.alias=time`, nested under the server span. The time server receives each JSON-RPC request with the same `traceparent`, which `docker compose logs mcp-time-server` shows.

### Sampling and exporter tuning

Sampling and exporter behavior use the standard OpenTelemetry environment variables - the gateway does not add its own knobs for these:

```bash
# Sample 10% of traces (head-based)
OTEL_TRACES_SAMPLER=traceidratio
OTEL_TRACES_SAMPLER_ARG=0.1

# Exporter tuning (headers, timeout, compression, per-signal endpoint)
OTEL_EXPORTER_OTLP_HEADERS=authorization=Bearer%20<token>
OTEL_EXPORTER_OTLP_TIMEOUT=10000
OTEL_EXPORTER_OTLP_TRACES_ENDPOINT=http://otel-collector:4318/v1/traces
```

`OTEL_EXPORTER_OTLP_TRACES_ENDPOINT` (per-signal) takes precedence over `TELEMETRY_TRACING_OTLP_ENDPOINT` when both are set. See the [OpenTelemetry SDK environment variable spec](https://opentelemetry.io/docs/specs/otel/configuration/sdk-environment-variables/) for the full list.

### OpenTelemetry Collector configuration

```yaml
receivers:
  otlp:
    protocols:
      grpc:
        endpoint: 0.0.0.0:4317
      http:
        endpoint: 0.0.0.0:4318

processors:
  batch:
    send_batch_size: 1024
    timeout: 5s
  memory_limiter:
    check_interval: 2s
    limit_mib: 512

exporters:
  otlp/jaeger:
    endpoint: jaeger-collector:4317
    tls:
      insecure: true
  debug:
    verbosity: basic

service:
  pipelines:
    traces:
      receivers: [otlp]
      processors: [memory_limiter, batch]
      exporters: [otlp/jaeger]
```

### Jaeger backend (Kubernetes)

Install Jaeger via Helm:

```bash
helm repo add jaegertracing https://jaegertracing.github.io/helm-charts
helm install jaeger jaegertracing/jaeger \
  --namespace observability --create-namespace \
  --set allInOne.enabled=true \
  --set provisionDataStore.cassandra=false \
  --set storage.type=memory
```

Then point the gateway's `TELEMETRY_TRACING_OTLP_ENDPOINT` at the OTLP/HTTP endpoint (port `4318`) of the collector service exposed by your Jaeger or OTel Collector deployment. Traces will be visible in the Jaeger UI under the `inference-gateway` service.

## Log Aggregation

The gateway emits structured JSON logs on stdout. Each entry includes a timestamp, level, message, and contextual fields such as `provider`, `model`, `request_id`, and `status_code`. Set log verbosity with:

```bash
ENVIRONMENT=production   # info-level logs
# or
ENVIRONMENT=development  # debug logs (verbose)
```

### Loki + Promtail (Kubernetes)

```bash
helm repo add grafana https://grafana.github.io/helm-charts
helm install loki grafana/loki-stack \
  --namespace observability --create-namespace \
  --set grafana.enabled=false \
  --set promtail.enabled=true
```

Promtail will discover the gateway pods automatically. To filter to gateway logs in Grafana / LogQL:

```logql
{namespace="inference-gateway", app="inference-gateway"} | json
```

Useful queries:

```logql
# Error logs only
{app="inference-gateway"} | json | level="error"

# 5xx responses with their request_id
{app="inference-gateway"} | json | status_code >= 500

# All MCP-related logs
{app="inference-gateway"} | json | logger=~"mcp.*"

# Trace a single request across providers
{app="inference-gateway"} | json | request_id="<uuid>"
```

If you also export traces to Jaeger, the `request_id` field doubles as a correlation key between logs and traces.

## CLI Telemetry

The [Inference Gateway CLI](/cli/) records OpenTelemetry signals (metrics and traces) for every session. Data is written to local files under `~/.infer/telemetry/` and can optionally be exported to an OTLP/HTTP collector. Telemetry is on by default and `telemetry.enabled: false` (`INFER_TELEMETRY_ENABLED=false`) turns it off entirely.

### Local files

| Signal  | File pattern                                     | Description                                                                |
| ------- | ------------------------------------------------ | -------------------------------------------------------------------------- |
| Metrics | `~/.infer/telemetry/\<session-id\>.jsonl`        | Token usage, tool outcomes, session duration, and cost (delta temporality) |
| Traces  | `~/.infer/telemetry/\<session-id\>-traces.jsonl` | One root span per session, child spans for each LLM turn and tool call     |

Traces are recorded locally per session, so you can render a session's span tree offline - no collector required - with [`infer traces`](/cli/#viewing-traces):

```text
session (standard, success)                38.8s
|-- chat ollama_cloud/deepseek-v4-flash     3.4s
|-- execute_tool Read                      162us
`-- chat ollama_cloud/deepseek-v4-flash     8.1s
```

Pass `--list` to enumerate sessions that have trace files, or `--format json` for structured output.

### OTLP/HTTP export

Both signals can be exported to an OpenTelemetry Collector by setting the standard OTel environment variables:

```bash
export OTEL_EXPORTER_OTLP_ENDPOINT=http://otel-collector:4318
export OTEL_SERVICE_NAME=infer-cli
```

Per-signal endpoint overrides (`OTEL_EXPORTER_OTLP_METRICS_ENDPOINT`, `OTEL_EXPORTER_OTLP_TRACES_ENDPOINT`) take precedence over the base endpoint. Headers are configured via `OTEL_EXPORTER_OTLP_HEADERS`. The CLI builds no OTel log provider, so `OTEL_EXPORTER_OTLP_LOGS_ENDPOINT` has no effect.

### Trace context propagation to subprocesses

When telemetry is enabled (the default), the CLI propagates its active trace context into the processes it spawns, using open standards so **any OpenTelemetry-instrumented tool participates with zero custom code**:

- **Environment variables.** The Bash tool (and skill scripts) and headless subagents receive `TRACEPARENT` / `TRACESTATE` ([W3C Trace Context](https://www.w3.org/TR/trace-context/), parented on the current `execute_tool` span) and `BAGGAGE` ([W3C Baggage](https://www.w3.org/TR/baggage/): `session.id`, `gen_ai.tool.call.id`, renamed with `telemetry.attr_session_id_key` / `telemetry.attr_tool_call_id_key`). Nothing is set when telemetry is disabled.
- **Sink selection is automatic.** With an OTLP endpoint configured (`telemetry.otlp.endpoint` or `OTEL_EXPORTER_OTLP_ENDPOINT`), the endpoint and headers pass through to children so their spans stitch in the remote backend. With no endpoint (the default), the CLI runs an ephemeral localhost OTLP/HTTP receiver per session and persists received spans into the local per-session trace store, where they appear in `infer traces` / `/traces` nested under the tool span.
- **Third-party spans just work.** An [`otel-cli`](https://github.com/equinix-labs/otel-cli) call inside a Bash tool step - `otel-cli exec --name "go test" -- go test ./...` - lands as a child of `execute_tool Bash`. OpenTelemetry-SDK-instrumented programs nest the same way.
- **Subagents and remote A2A.** A headless subagent nests under the caller's `execute_tool Agent` span (one cross-process trace). Outbound A2A requests carry `traceparent` / `tracestate` / `baggage` HTTP headers. Remote spans stitch via a **shared collector** both sides export to, not the local store.

See [Trace context propagation to subprocesses](/cli/#trace-context-propagation-to-subprocesses) on the CLI page for the full contract, the environment-variable table, and the limitations (interactive tmux-pane subagents are not stitched - detached shells that outlive the CLI lose late spans).

### Example collector setup

To receive both signals from the CLI, configure an OpenTelemetry Collector with OTLP/HTTP receivers:

```yaml
receivers:
  otlp:
    protocols:
      http:
        endpoint: 0.0.0.0:4318

exporters:
  debug:
    verbosity: detailed
  otlp/jaeger:
    endpoint: jaeger-collector:4317
    tls:
      insecure: true

service:
  pipelines:
    metrics:
      receivers: [otlp]
      exporters: [debug]
    traces:
      receivers: [otlp]
      processors: [batch]
      exporters: [otlp/jaeger, debug]

processors:
  batch:
    send_batch_size: 1024
    timeout: 5s
```

See the [CLI Telemetry](/cli/#telemetry) section for the full documentation, including the span hierarchy, metric names, and local file inspection commands.

### Daemon

The daemon pushes operational metrics over OTLP when telemetry is enabled. It reuses the same telemetry engine as the CLI agent, so the setup is identical - set `INFER_TELEMETRY_ENABLED=true` and `INFER_TELEMETRY_OTLP_ENDPOINT=<collector>` (or the corresponding YAML keys) before starting the daemon.

#### Daemon-specific metrics

In addition to the standard `infer.*` and `gen_ai.*` metrics from the shared telemetry engine, the daemon emits:

| Metric                            | Type           | Description                     |
| --------------------------------- | -------------- | ------------------------------- |
| `infer.daemon.messages_processed` | Counter        | Inbound messages processed      |
| `infer.daemon.message.duration`   | Histogram      | Per-message processing duration |
| `infer.daemon.active_channels`    | UpDown Counter | Number of active channels       |

All daemon metrics carry the resource attribute `infer.execution.mode=daemon`, so you can distinguish them from CLI agent sessions (`infer.execution.mode=cli`) in dashboards and alerts.

#### Example queries (PromQL)

```promql
# Messages processed per minute
rate(infer_daemon_messages_processed_total[1m])

# p95 message processing duration (seconds)
histogram_quantile(0.95, sum by (le) (rate(infer_daemon_message_duration_bucket[5m])))

# Active channels (current value)
infer_daemon_active_channels
```

### Orchestrator (Kubernetes)

When the CLI runs as an [Orchestrator](/operator/#orchestrator) under the Kubernetes operator, telemetry is configured declaratively through the CRD's `spec.telemetry` block rather than raw env vars. The operator maps it onto the same `INFER_TELEMETRY_ENABLED` and `INFER_TELEMETRY_OTLP_ENDPOINT` variables the daemon reads, using a single shared OTLP endpoint for all signals. See [Orchestrator Telemetry](/operator/#orchestrator-telemetry) for the field reference, the traces-over-metrics endpoint precedence, and an example.

## Reference Monitoring Stack

For a runnable end-to-end setup (Prometheus + Grafana + Jaeger + dashboards already wired), see the official examples:

- Docker Compose: [`examples/monitoring/docker-compose`](https://github.com/inference-gateway/inference-gateway/tree/main/examples/monitoring/docker-compose)
- Kubernetes (kube-prometheus-stack): [`examples/monitoring/kubernetes`](https://github.com/inference-gateway/inference-gateway/tree/main/examples/monitoring/kubernetes)

Both bring up the gateway with `TELEMETRY_ENABLED=true`, scrape `/metrics`, provision the reference Grafana dashboards, export traces to Jaeger with `TELEMETRY_TRACING_ENABLED=true` (see [Example: curl to Jaeger](#example-curl-to-jaeger)), and (in the Kubernetes example) install a `ServiceMonitor` for kube-prometheus-stack.

## Troubleshooting Observability

- **No data in `/metrics`** - confirm `TELEMETRY_ENABLED=true` and that you are scraping the telemetry port (`TELEMETRY_METRICS_PORT`, default `9464`), not the main API port.
- **Metrics push returns 403** - confirm both `TELEMETRY_ENABLED=true` and `TELEMETRY_METRICS_PUSH_ENABLED=true` are set.
- **Pushed metrics not appearing** - check that the OTLP payload uses delta temporality and allowlisted metric names. The response's `partial_success` field will list rejected data points and reasons.
- **ServiceMonitor not picked up** - the `release:` label on the `ServiceMonitor` must match your kube-prometheus-stack Helm release name (often `kube-prometheus-stack`). Check the Prometheus Operator's `serviceMonitorSelector`.
- **Traces missing** - confirm both `TELEMETRY_ENABLED=true` and `TELEMETRY_TRACING_ENABLED=true` are set (`TELEMETRY_ENABLED` alone enables metrics only), then verify `TELEMETRY_TRACING_OTLP_ENDPOINT` (or `OTEL_EXPORTER_OTLP_TRACES_ENDPOINT`) resolves from inside the gateway pod and that the collector is listening for OTLP/HTTP on `4318`.
- **Logs not appearing in Loki** - check that Promtail is running as a DaemonSet on the gateway's node and that its scrape config matches the gateway's namespace/labels.

For broader operational issues (auth, MCP, vision, provider 4xx debugging), see [Troubleshooting](/troubleshooting/).
