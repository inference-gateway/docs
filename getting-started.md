---
title: Getting Started
description: Install Inference Gateway with Docker, Docker Compose, or Kubernetes and send your first chat completion request.
---

# Getting Started

Learn how to install and set up Inference Gateway.

## Installation

### Using Docker

```bash
docker pull ghcr.io/inference-gateway/inference-gateway:latest
docker run --rm -it -p 8080:8080 -e OPENAI_API_KEY=your_key_here ghcr.io/inference-gateway/inference-gateway:latest
```

### Non-root user

The gateway image runs as the distroless `nonroot` user - uid/gid `65532` with `HOME=/home/nonroot` - not as root. It works under `runAsNonRoot: true` and the Kubernetes Pod Security Standards "restricted" profile without changes.

With `AUDIO_ENABLED` or `VIDEOS_ENABLED` on, the local engines cache their binaries and weights in `~/.infer`, so `/home/nonroot` must be writable. Mount any volume there, not under `/root`:

```bash
docker run --rm -it -p 8080:8080 -e AUDIO_ENABLED=true \
  -v infer-cache:/home/nonroot/.infer \
  ghcr.io/inference-gateway/inference-gateway:latest
```

On Kubernetes with `readOnlyRootFilesystem: true`, give the gateway container an `emptyDir` at `/home/nonroot`:

```yaml
securityContext:
  runAsNonRoot: true
  runAsUser: 65532
  readOnlyRootFilesystem: true
  allowPrivilegeEscalation: false
  capabilities:
    drop: [ALL]
volumeMounts:
  - name: home
    mountPath: /home/nonroot
# and in the pod spec:
# volumes:
#   - name: home
#     emptyDir: {}
```

### Using Docker Compose

Checkout the [basic Docker Compose example](https://github.com/inference-gateway/inference-gateway/tree/main/examples/basic/docker-compose), or the [examples index](https://github.com/inference-gateway/inference-gateway/blob/main/examples/README.md) for one entry per domain (auth, mcp, monitoring, hybrid, and more).

### Using Kubernetes

Deploy to Kubernetes with the [Kubernetes Operator](/operator/) - the recommended path. It manages the gateway and related resources declaratively as Custom Resources. Follow the [Operator quick start](/operator/#quick-start-minimal-gateway) to apply your first `Gateway`, or browse the runnable [basic Kubernetes example](https://github.com/inference-gateway/inference-gateway/tree/main/examples/basic/kubernetes) and the [examples index](https://github.com/inference-gateway/inference-gateway/blob/main/examples/README.md).

## Basic Usage

Send a request to the Inference Gateway:

```bash
curl -X POST http://localhost:8080/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "openai/gpt-5.6-luna",
    "messages": [
      {
        "role": "system",
        "content": "You are a helpful assistant."
      },
      {
        "role": "user",
        "content": "Hello, world!"
      }
    ]
  }'
```

The model id is always `<provider>/<model>`, so switching providers is a one-word change: set `ANTHROPIC_API_KEY` in the Docker step and ask for `anthropic/claude-opus-4-8`, or set `GOOGLE_API_KEY` and ask for `google/gemini-3-flash`. The gateway returns `400 Bad Request` if the provider in the model id has no API key configured.

## Next steps

- Explore the [Architecture Overview](/architecture-overview/) to see how requests flow through the gateway.
- Connect tools and data sources with [MCP Integration](/mcp/), or coordinate specialized agents with [A2A Integration](/a2a/).
- **Define an agent as code** with the [Agent Definition Language (ADL)](/adl/), then scaffold a Go, Rust, or TypeScript A2A server using the [ADL CLI](/adl-cli/).
