---
title: Configuration
description: Complete configuration reference for Inference Gateway, covering environment variables for server, client, providers, MCP, telemetry, auth, guardrails, and Kubernetes-friendly ConfigMap and Secret examples.
---

<script setup>
const generalSettings = [
  { variable: 'ENVIRONMENT', description: 'Deployment environment', defaultValue: 'production' },
  { variable: 'ALLOWED_MODELS', description: 'Comma-separated list of models to allow. If empty, all models will be available. Setting it disables the raw /proxy/{provider}/{path} route, which then returns a 403', defaultValue: '""' },
  { variable: 'DISALLOWED_MODELS', description: 'Comma-separated list of models to disallow. If empty, no models will be blocked. Takes lower precedence than ALLOWED_MODELS. Setting it disables the raw /proxy/{provider}/{path} route, which then returns a 403', defaultValue: '""' },
  { variable: 'VISION_ENABLED', description: 'Enable vision/multimodal handling for all providers. When enabled, image content is stripped from requests to models known to accept only non-image input. Unknown models are passed through. When disabled, image content is forwarded to the provider untouched', defaultValue: 'false' },
  { variable: 'IMAGES_ENABLED', description: 'Enable the Images API (POST /v1/images/generations and /v1/images/edits). When disabled, the endpoints return a 404', defaultValue: 'false' },
  { variable: 'AUDIO_ENABLED', description: 'Enable the Audio API (POST /v1/audio/speech, /v1/audio/sfx and /v1/audio/music). When disabled, the endpoints return a 404. Speech is served by the openai and elevenlabs providers and by the local llama-tts engine (local/qwen3-tts). Sound effects are served by elevenlabs and mirelo, and music by elevenlabs only. Llamacpp speech is a work in progress and not supported yet', defaultValue: 'false' },
  { variable: 'TRANSCRIPTIONS_ENABLED', description: 'Enable speech-to-text (POST /v1/audio/transcriptions), served by the built-in local/whisper-tiny engine. When true, the gateway downloads whisper-cli (pinned inference-gateway/binaries release, per-platform sha256) into ~/.infer/bin/tools and ggml-tiny.bin (pinned sha256) into ~/.infer/models/whisper in the background at startup. A whisper-cli found on PATH is left alone. Independent of AUDIO_ENABLED, so it never pulls the speech synthesis models. When disabled, the endpoint returns a 404', defaultValue: 'false' },
  { variable: 'VIDEOS_ENABLED', description: 'Enable the Videos API (POST /v1/videos, GET /v1/videos/{video_id} and GET /v1/videos/{video_id}/content). When disabled, the endpoints return a 404', defaultValue: 'false' },
  { variable: 'DECISIONS_ENABLED', description: 'Enable the Decisions API (POST /v1/decisions). When disabled, the endpoint returns a 404. Served by the openai, ollama and ollama_cloud providers and by llamacpp decision models', defaultValue: 'false' },
  { variable: 'AUDIO_LOCAL_AUTO_DOWNLOAD', description: 'Allow downloading the llama-tts binary and GGUF models, in the background at startup when the Audio API is enabled. The pinned GGUF models are treated as done once present in the cache, whoever wrote them (an earlier run, the CLI, a mounted volume, a pre-baked image layer), while the binary is pinned to one llama-tts release and sha256 per gateway release. A cached binary that does not match the pin is replaced, a matching one is used without any network call, and a newer llama-tts needs a gateway upgrade. A llama-tts found on PATH overrides the pin and is left alone - upgrading it is left to the operator. When false, the gateway serves only from the existing cache or PATH and returns an actionable error when assets are missing', defaultValue: 'true' },
  { variable: 'AUDIO_LOCAL_MAX_CONCURRENCY', description: 'Maximum concurrent local syntheses. Requests beyond the limit queue rather than fail', defaultValue: '2' },
  { variable: 'AUDIO_LOCAL_TIMEOUT', description: 'Timeout in seconds for a single local synthesis, surfaced as a 504', defaultValue: '300' },
  { variable: 'DEBUG_CONTENT_TRUNCATE_WORDS', description: 'Number of words to truncate per content section in debug logs (development mode only)', defaultValue: '10' },
  { variable: 'DEBUG_MAX_MESSAGES', description: 'Maximum number of messages to show in debug logs (development mode only)', defaultValue: '100' },
  { variable: 'AUTH_ENABLED', description: 'Enable OIDC authentication', defaultValue: 'false' },
];

const telemetrySettings = [
  { variable: 'TELEMETRY_ENABLED', description: 'Enable OpenTelemetry metrics and tracing', defaultValue: 'false' },
  { variable: 'TELEMETRY_METRICS_PUSH_ENABLED', description: 'Enable the OTLP metrics push endpoint (POST /v1/metrics)', defaultValue: 'false' },
  { variable: 'TELEMETRY_METRICS_HOST', description: 'Host the Prometheus /metrics server binds to. Empty falls back to SERVER_HOST, so a loopback-bound gateway keeps its metrics on loopback. The endpoint has no authentication - bind it to a non-loopback address (e.g. 0.0.0.0) only on a network you trust', defaultValue: '"" (SERVER_HOST)' },
  { variable: 'TELEMETRY_METRICS_PORT', description: 'Port for telemetry metrics server', defaultValue: '9464' },
  { variable: 'TELEMETRY_TRACING_ENABLED', description: 'Emit OpenTelemetry tracing spans (requires TELEMETRY_ENABLED)', defaultValue: 'false' },
  { variable: 'TELEMETRY_TRACING_OTLP_ENDPOINT', description: 'OTLP/HTTP endpoint for trace export', defaultValue: 'http://localhost:4318' },
  { variable: 'TELEMETRY_TEAM_FROM_CLAIM', description: 'Name of the claim in the verified bearer token whose string value becomes the team label of gateway-recorded metrics, so one gateway serves many teams and each request is labelled with its own. Point it at a claim your identity provider puts in every token, e.g. team, department, or azp for the calling client. Requires AUTH_ENABLED. Unset, or a token without that claim, records team=unknown', defaultValue: '""' },
];

const oidcSettings = [
  { variable: 'AUTH_OIDC_ISSUER', description: 'OIDC issuer URL. Discovery runs once at startup against {issuer}/.well-known/openid-configuration. Required when AUTH_ENABLED=true', defaultValue: '""' },
  { variable: 'AUTH_OIDC_CLIENT_ID', description: 'OIDC client ID. Used as the expected token audience when AUTH_OIDC_AUDIENCE is empty. Required when AUTH_ENABLED=true', defaultValue: '""' },
  { variable: 'AUTH_OIDC_AUDIENCE', description: 'Comma-separated list of accepted aud values, for example an API identifier. Empty means AUTH_OIDC_CLIENT_ID', defaultValue: '""' },
];

const guardrailsSettings = [
  { variable: 'GUARDRAILS_ENABLED', description: 'Enable gateway guardrails (OPA/Rego policy enforcement)', defaultValue: 'false' },
  { variable: 'GUARDRAILS_POLICY_DIR', description: 'Directory of .rego files compiled at startup. All files are compiled into one query: data.guardrails.main', defaultValue: '""' },
  { variable: 'GUARDRAILS_FAIL_MODE', description: 'closed or open: behavior when a policy evaluation, the external service, or a timeout errors', defaultValue: 'closed' },
  { variable: 'GUARDRAILS_EXTERNAL_URL', description: 'Optional external HTTP guardrail service, sent the same input document and answering with the same decision shape', defaultValue: '""' },
  { variable: 'GUARDRAILS_EXTERNAL_TIMEOUT', description: 'Timeout for the external guardrail service', defaultValue: '5s' },
];

const serverSettings = [
  { variable: 'SERVER_HOST', description: 'Server bind address. Loopback by default. Containers must use 0.0.0.0, which the published images set for you unless an env_file or ConfigMap overrides it', defaultValue: '127.0.0.1' },
  { variable: 'SERVER_PORT', description: 'Server port', defaultValue: '8080' },
  { variable: 'SERVER_MAX_REQUEST_BODY_SIZE', description: 'Maximum request body size in bytes (10 MiB). Applies to every endpoint, including the raw /proxy routes and /v1/chat/completions with MCP enabled, whether or not GUARDRAILS_ENABLED is set. Larger bodies get HTTP 413 Request body too large and are never forwarded upstream', defaultValue: '10485760' },
  { variable: 'SERVER_READ_TIMEOUT', description: 'Read timeout', defaultValue: '30s' },
  { variable: 'SERVER_WRITE_TIMEOUT', description: 'Write timeout', defaultValue: '30s' },
  { variable: 'SERVER_IDLE_TIMEOUT', description: 'Idle timeout', defaultValue: '120s' },
  { variable: 'SERVER_TLS_CERT_PATH', description: 'TLS certificate path', defaultValue: '""' },
  { variable: 'SERVER_TLS_KEY_PATH', description: 'TLS key path', defaultValue: '""' },
  { variable: 'SERVER_TLS_CLIENT_CA_PATH', description: 'CA bundle that signs accepted client certificates. Setting it makes a client certificate mandatory and verified (mutual TLS), so a request without one fails the TLS handshake. Requires SERVER_TLS_CERT_PATH and SERVER_TLS_KEY_PATH - the gateway refuses to start otherwise', defaultValue: '""' },
];

const clientSettings = [
  { variable: 'CLIENT_MAX_IDLE_CONNS', description: 'Maximum idle connections', defaultValue: '20' },
  { variable: 'CLIENT_MAX_IDLE_CONNS_PER_HOST', description: 'Maximum idle connections per host', defaultValue: '20' },
  { variable: 'CLIENT_IDLE_CONN_TIMEOUT', description: 'Idle connection timeout', defaultValue: '30s' },
  { variable: 'CLIENT_TLS_MIN_VERSION', description: 'Minimum TLS version', defaultValue: 'TLS12' },
  { variable: 'CLIENT_DISABLE_COMPRESSION', description: 'Disable compression for faster streaming', defaultValue: 'true' },
  { variable: 'CLIENT_RESPONSE_HEADER_TIMEOUT', description: 'Response header timeout', defaultValue: '10s' },
  { variable: 'CLIENT_EXPECT_CONTINUE_TIMEOUT', description: 'Expect continue timeout', defaultValue: '1s' },
  { variable: 'CLIENT_TLS_CA_PATH', description: 'Extra CA bundle trusted for provider calls, added on top of the system roots rather than replacing them', defaultValue: '""' },
  { variable: 'CLIENT_TLS_CERT_PATH', description: 'Client certificate presented to providers that require mutual TLS. Must be set together with CLIENT_TLS_KEY_PATH', defaultValue: '""' },
  { variable: 'CLIENT_TLS_KEY_PATH', description: 'Private key for CLIENT_TLS_CERT_PATH. Must be set together with it', defaultValue: '""' },
];

const routingSettings = [
  { variable: 'ROUTING_ENABLED', description: 'Enable gateway-native model routing: logical model aliases backed by a pool of upstream provider deployments, selected round-robin per replica. Opt-in. When disabled, direct provider/model routing is unchanged', defaultValue: 'false' },
  { variable: 'ROUTING_CONFIG_PATH', description: 'Path to a YAML file mapping logical model aliases to their upstream deployment pools. Required when ROUTING_ENABLED is true', defaultValue: '""' },
];

// GENERATED:provider-settings START (do not edit - run: task generate)

const openaiSettings = [
  { variable: 'OPENAI_API_URL', description: 'OpenAI API URL', defaultValue: 'https://api.openai.com/v1' },
  { variable: 'OPENAI_API_KEY', description: 'OpenAI API Key', defaultValue: '""' },
];

const deepseekSettings = [
  { variable: 'DEEPSEEK_API_URL', description: 'DeepSeek API URL', defaultValue: 'https://api.deepseek.com' },
  { variable: 'DEEPSEEK_API_KEY', description: 'DeepSeek API Key', defaultValue: '""' },
];

const anthropicSettings = [
  { variable: 'ANTHROPIC_API_URL', description: 'Anthropic API URL', defaultValue: 'https://api.anthropic.com/v1' },
  { variable: 'ANTHROPIC_API_KEY', description: 'Anthropic API Key', defaultValue: '""' },
];

const cohereSettings = [
  { variable: 'COHERE_API_URL', description: 'Cohere API URL', defaultValue: 'https://api.cohere.ai' },
  { variable: 'COHERE_API_KEY', description: 'Cohere API Key', defaultValue: '""' },
];

const groqSettings = [
  { variable: 'GROQ_API_URL', description: 'Groq API URL', defaultValue: 'https://api.groq.com/openai/v1' },
  { variable: 'GROQ_API_KEY', description: 'Groq API Key', defaultValue: '""' },
];

const cloudflareSettings = [
  { variable: 'CLOUDFLARE_API_URL', description: 'Cloudflare API URL', defaultValue: 'https://api.cloudflare.com/client/v4/accounts/{ACCOUNT_ID}/ai' },
  { variable: 'CLOUDFLARE_API_KEY', description: 'Cloudflare API Key', defaultValue: '""' },
];

const ollamaCloudSettings = [
  { variable: 'OLLAMA_CLOUD_API_URL', description: 'Ollama Cloud API URL', defaultValue: 'https://ollama.com/v1' },
  { variable: 'OLLAMA_CLOUD_API_KEY', description: 'Ollama Cloud API Key', defaultValue: '""' },
];

const ollamaSettings = [
  { variable: 'OLLAMA_API_URL', description: 'Ollama API URL', defaultValue: 'http://ollama:8080/v1' },
];

const llamacppSettings = [
  { variable: 'LLAMACPP_API_URL', description: 'llama.cpp API URL', defaultValue: 'http://llamacpp:8080/v1' },
  { variable: 'LLAMACPP_API_KEY', description: 'llama.cpp API Key', defaultValue: '""' },
];

const googleSettings = [
  { variable: 'GOOGLE_API_URL', description: 'Google AI API URL', defaultValue: 'https://generativelanguage.googleapis.com/v1beta/openai' },
  { variable: 'GOOGLE_API_KEY', description: 'Google AI API Key', defaultValue: '""' },
];

const mistralSettings = [
  { variable: 'MISTRAL_API_URL', description: 'Mistral AI API URL', defaultValue: 'https://api.mistral.ai/v1' },
  { variable: 'MISTRAL_API_KEY', description: 'Mistral AI API Key', defaultValue: '""' },
];

const minimaxSettings = [
  { variable: 'MINIMAX_API_URL', description: 'MiniMax API URL', defaultValue: 'https://api.minimax.io/v1' },
  { variable: 'MINIMAX_API_KEY', description: 'MiniMax API Key', defaultValue: '""' },
];

const moonshotSettings = [
  { variable: 'MOONSHOT_API_URL', description: 'Moonshot AI API URL', defaultValue: 'https://api.moonshot.ai/v1' },
  { variable: 'MOONSHOT_API_KEY', description: 'Moonshot AI API Key', defaultValue: '""' },
];

const nvidiaSettings = [
  { variable: 'NVIDIA_API_URL', description: 'NVIDIA NIM API URL', defaultValue: 'https://integrate.api.nvidia.com/v1' },
  { variable: 'NVIDIA_API_KEY', description: 'NVIDIA API Key', defaultValue: '""' },
];

const zaiSettings = [
  { variable: 'ZAI_API_URL', description: 'Z-AI API URL', defaultValue: 'https://api.z.ai/api/coding/paas/v4' },
  { variable: 'ZAI_API_KEY', description: 'Z-AI API Key', defaultValue: '""' },
];

const webwrightSettings = [
  { variable: 'WEBWRIGHT_API_URL', description: 'WebWright API URL', defaultValue: 'https://webwright.ai/v1' },
  { variable: 'WEBWRIGHT_API_KEY', description: 'WebWright API Key', defaultValue: '""' },
];

const greenptSettings = [
  { variable: 'GREENPT_API_URL', description: 'GreenPT API URL', defaultValue: 'https://api.greenpt.ai/v1' },
  { variable: 'GREENPT_API_KEY', description: 'GreenPT API Key', defaultValue: '""' },
];

const martllmSettings = [
  { variable: 'MARTLLM_API_URL', description: 'MartLLM API URL', defaultValue: 'https://api.martllm.com/v1' },
  { variable: 'MARTLLM_API_KEY', description: 'MartLLM API Key', defaultValue: '""' },
];

const nexrouteSettings = [
  { variable: 'NEXROUTE_API_URL', description: 'NexRoute API URL', defaultValue: 'https://nexroute.run/v1' },
  { variable: 'NEXROUTE_API_KEY', description: 'NexRoute API Key', defaultValue: '""' },
];

const elevenlabsSettings = [
  { variable: 'ELEVENLABS_API_URL', description: 'ElevenLabs API URL', defaultValue: 'https://api.elevenlabs.io/v1' },
  { variable: 'ELEVENLABS_API_KEY', description: 'ElevenLabs API Key', defaultValue: '""' },
];

const mireloSettings = [
  { variable: 'MIRELO_API_URL', description: 'Mirelo API URL', defaultValue: 'https://api.mirelo.ai/v3' },
  { variable: 'MIRELO_API_KEY', description: 'Mirelo API Key', defaultValue: '""' },
];

// GENERATED:provider-settings END (do not edit - run: task generate)

const mcpSettings = [
  { variable: 'MCP_ENABLED', description: 'Enable MCP middleware', defaultValue: 'false' },
  {
    variable: 'MCP_EXPOSE',
    description: 'Expose the gateway as an MCP server on POST /mcp (requires MCP_ENABLED)',
    defaultValue: 'false',
  },
  {
    variable: 'MCP_RESOURCE_URL',
    description:
      'Canonical public URL of POST /mcp, e.g. https://gateway.example.com/mcp. Published as the resource of the OAuth 2.0 Protected Resource Metadata (RFC 9728) document served at /.well-known/oauth-protected-resource/mcp, and pointed at by the resource_metadata of every 401 challenge on /mcp. Defaults to the request scheme (honouring X-Forwarded-Proto) and Host with /mcp appended. Set it behind an ingress that rewrites either',
    defaultValue: '""',
  },
  {
    variable: 'MCP_SERVERS',
    description:
      'Comma-separated list of MCP servers as alias=url. Without alias= the alias is derived from the URL host. Aliases must match ^[a-z0-9_-]+$ and namespace the tools as mcp_<alias>_<tool>',
    defaultValue: '""',
  },
  { variable: 'MCP_INCLUDE_TOOLS', description: 'Comma-separated allowlist of MCP tool names to inject. If empty, all tools are injected. Takes precedence over MCP_EXCLUDE_TOOLS', defaultValue: '""' },
  { variable: 'MCP_EXCLUDE_TOOLS', description: 'Comma-separated denylist of MCP tool names to skip injecting. If empty, no tools are excluded. Takes lower precedence than MCP_INCLUDE_TOOLS', defaultValue: '""' },
  { variable: 'MCP_TOOL_MODE', description: 'MCP tool exposure mode: selector (default) injects two meta-tools (mcp_tools_get, mcp_tools_execute). Direct injects every tool schema into every request', defaultValue: 'selector' },
  { variable: 'MCP_CLIENT_TIMEOUT', description: 'MCP client HTTP timeout', defaultValue: '5s' },
  { variable: 'MCP_DIAL_TIMEOUT', description: 'MCP client dial timeout', defaultValue: '3s' },
  { variable: 'MCP_TLS_HANDSHAKE_TIMEOUT', description: 'MCP client TLS handshake timeout', defaultValue: '3s' },
  { variable: 'MCP_RESPONSE_HEADER_TIMEOUT', description: 'MCP client response header timeout', defaultValue: '3s' },
  { variable: 'MCP_EXPECT_CONTINUE_TIMEOUT', description: 'MCP client expect continue timeout', defaultValue: '1s' },
  { variable: 'MCP_REQUEST_TIMEOUT', description: 'Timeout for one MCP discovery request: the startup server discovery and each tools/list refresh. Tool calls are bounded by MCP_CLIENT_TIMEOUT instead', defaultValue: '5s' },
  { variable: 'MCP_MAX_RETRIES', description: 'Maximum number of connection retry attempts', defaultValue: '3' },
  { variable: 'MCP_RETRY_INTERVAL', description: 'Interval between connection retry attempts', defaultValue: '5s' },
  { variable: 'MCP_INITIAL_BACKOFF', description: 'Initial backoff duration for exponential backoff retry', defaultValue: '1s' },
  { variable: 'MCP_ENABLE_RECONNECT', description: 'Enable automatic reconnection for failed servers', defaultValue: 'true' },
  { variable: 'MCP_RECONNECT_INTERVAL', description: 'Interval between reconnection attempts', defaultValue: '30s' },
  { variable: 'MCP_POLLING_ENABLED', description: 'Enable health check polling', defaultValue: 'true' },
  { variable: 'MCP_POLLING_INTERVAL', description: 'Interval between health check polling requests', defaultValue: '30s' },
  { variable: 'MCP_POLLING_TIMEOUT', description: 'Timeout for individual health check requests', defaultValue: '5s' },
  { variable: 'MCP_DISABLE_HEALTHCHECK_LOGS', description: 'Disable health check log messages to reduce noise', defaultValue: 'true' },
];

const a2aSettings = [
  {
    variable: 'A2A_ENABLED',
    description:
      'Expose the gateway as an A2A server that delegates every call to the agents in A2A_AGENTS: GET /.well-known/agent-card.json, POST /a2a and GET /a2a/agents. When disabled the routes return 404 and nothing A2A-related runs',
    defaultValue: 'false',
  },
  {
    variable: 'A2A_AGENTS',
    description:
      'Comma-separated list of A2A agents as alias=url, e.g. research=http://research-agent:8080. Without alias= the alias is derived from the URL host. Aliases must match ^[a-z0-9_-]+$ and be unique. They prefix the skill ids on the gateway card, name the tenant of the per-agent interface, and prefix every task id the gateway hands out as <alias>:<task id>. Per-agent credentials go in the url as basic auth',
    defaultValue: '""',
  },
  {
    variable: 'A2A_RESOURCE_URL',
    description:
      'Canonical public URL of POST /a2a, e.g. https://gateway.example.com/a2a. Published as the url of the gateway agent card interfaces and as the resource of the OAuth 2.0 Protected Resource Metadata (RFC 9728) document served at /.well-known/oauth-protected-resource/a2a. Defaults to the request scheme (honouring X-Forwarded-Proto) and Host with /a2a appended. Set it behind an ingress that rewrites either',
    defaultValue: '""',
  },
  {
    variable: 'A2A_CLIENT_TIMEOUT',
    description: 'Timeout for one non-streaming call to an agent, including the agent card fetch',
    defaultValue: '30s',
  },
  {
    variable: 'A2A_STREAM_IDLE_TIMEOUT',
    description:
      'Idle cutoff for a relayed SendStreamingMessage or SubscribeToTask stream: the relay closes when the agent sends nothing for this long. 0 disables the cutoff',
    defaultValue: '5m',
  },
  {
    variable: 'A2A_CARD_REFRESH_INTERVAL',
    description:
      'Interval at which agent cards are re-fetched in the background so unreachable agents are retried and skill changes picked up. Cards are always fetched once at startup; 0 disables the background refresh',
    defaultValue: '5m',
  },
];

const loggingSettings = [
  { variable: 'ENVIRONMENT', description: 'Log verbosity is derived from the deployment environment: development selects zap\'s development config (debug level and human-readable output), any other value selects the JSON production config (info level)', defaultValue: 'production' },
];
</script>

# Configuration

> **Breaking change (schemas v0.15.3):** All `_ENABLE` env-var suffixes have been renamed to `_ENABLED`. Existing deployments must update their configuration: `TELEMETRY_ENABLE` -> `TELEMETRY_ENABLED`, `TELEMETRY_METRICS_PUSH_ENABLE` -> `TELEMETRY_METRICS_PUSH_ENABLED`, `TELEMETRY_TRACING_ENABLE` -> `TELEMETRY_TRACING_ENABLED`, `MCP_ENABLE` -> `MCP_ENABLED`, `MCP_POLLING_ENABLE` -> `MCP_POLLING_ENABLED`, `AUTH_ENABLE` -> `AUTH_ENABLED`. (`MCP_ENABLE_RECONNECT` is unchanged.)
>
> **Breaking change (schemas v0.27.4):** `ENABLE_VISION` has been renamed to `VISION_ENABLED` to match the other feature flags (`IMAGES_ENABLED`, `AUDIO_ENABLED`, `MCP_ENABLED`, `A2A_ENABLED`). `ENABLE_VISION` is deprecated and no longer takes effect - update any existing configuration to `VISION_ENABLED`.

Inference Gateway provides flexible configuration options to adapt to your specific needs. As a proxy server designed to facilitate access to various language model APIs, proper configuration is essential for optimal performance and security.

## Configuration Methods

Inference Gateway supports multiple configuration methods to suit different deployment scenarios:

1. **Environment Variables** - Recommended for most deployments
2. **Kubernetes ConfigMaps and Secrets** - For Kubernetes-based deployments
3. **Configuration Files** - For local development and testing

## Environment Variables

Environment variables are the primary method for configuring Inference Gateway. These variables control everything from basic server settings to provider-specific API configurations.

### General Settings

<ConfigTable :rows="generalSettings" />

`VISION_ENABLED` controls whether the gateway inspects image content in chat completion requests. When disabled (the default), the gateway does not look at image content at all - image parts are forwarded to the provider untouched. When set to `true`, the gateway checks each request's model against the community modalities table: image parts are stripped only for models the table lists as accepting non-image input only (the request continues with the text parts only). Models the table does not cover are treated as image-capable and passed through. Either way, the gateway never rejects a request because it contains an image.

`IMAGES_ENABLED`, `AUDIO_ENABLED`, `TRANSCRIPTIONS_ENABLED` and `VIDEOS_ENABLED` are separate opt-ins for the [Images API](/api-reference/#images-api), the [Audio API](/api-reference/#audio-api), [transcription](/api-reference/#transcription-local-whisper-tiny) and the Videos API. While they are `false`, those endpoints return `404`, and while they are `true` the built-in engines they gate (`local/qwen3-tts`, `local/whisper-tiny`, `local/musetalk`) show up in [`GET /v1/models`](/api-reference/#list-all-models). Only providers that implement the corresponding API can serve them. Other providers return `400`. Audio is served by `openai` (speech), `elevenlabs` (speech, sound effects and music) and `mirelo` (sound effects), plus the built-in `local/qwen3-tts` engine for speech. The `llamacpp` provider has a speech endpoint wired in the gateway registry, but that path is a work in progress and is not supported yet.

The `AUDIO_LOCAL_*` variables tune the built-in [local speech engine](/api-reference/#local-speech-engine-local-qwen3-tts) that serves the reserved model id `local/qwen3-tts` without any provider. They are ignored when the request routes to a provider.

### Telemetry

These settings control telemetry and metrics exposure:

<ConfigTable :rows="telemetrySettings" />

When `TELEMETRY_ENABLED` is set to `true`, the gateway always installs the Prometheus exporter and serves pull metrics at `/metrics` on `TELEMETRY_METRICS_PORT`. There is no exporter selection to make: the `OTEL_METRICS_EXPORTER` and `OTEL_EXPORTER_PROMETHEUS_*` variables are read by the [Go](/adk/) and [TypeScript](/typescript-adk/) ADKs, not by the gateway. Distributed tracing is a separate opt-in: set `TELEMETRY_TRACING_ENABLED=true` (alongside `TELEMETRY_ENABLED=true`) to emit spans, and point `TELEMETRY_TRACING_OTLP_ENDPOINT` at your OTLP/HTTP collector (default `http://localhost:4318`). Sampling and exporter tuning use the standard `OTEL_TRACES_SAMPLER` / `OTEL_EXPORTER_OTLP_*` variables. See the [Distributed Tracing](/observability/#distributed-tracing) section for span coverage and context propagation.

When `TELEMETRY_METRICS_PUSH_ENABLED` is also set to `true` (alongside `TELEMETRY_ENABLED=true`), the gateway exposes an OTLP/HTTP metrics push endpoint at `POST /v1/metrics`. This allows subscription clients that bypass the gateway's inference path to push their usage metrics. See the [Observability](/observability/#pushing-metrics-otlp) page for details.

### OpenID Connect

If authentication is enabled (`AUTH_ENABLED=true`), configure the following OIDC settings:

<ConfigTable :rows="oidcSettings" />

`AUTH_OIDC_ISSUER` and `AUTH_OIDC_CLIENT_ID` have no defaults - with `AUTH_ENABLED=true` and either one unset, the gateway fails at startup. The gateway only verifies tokens against the issuer's public keys and never requests one, so it needs no client secret. `AUTH_OIDC_CLIENT_SECRET` was removed.

When authentication is enabled, all API requests except `/health` must include a valid JWT token in the Authorization header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

The gateway checks the token's signature, issuer, expiry and audience. `AUTH_OIDC_AUDIENCE` lists the accepted `aud` values (comma-separated for providers that need more than one, such as Microsoft Entra ID). Leaving it empty expects `AUTH_OIDC_CLIENT_ID`. A token carrying no `aud` claim at all is accepted when its `client_id` claim matches one of the configured values, which is how Amazon Cognito machine-to-machine tokens work.

Rejected requests return `401` with an [RFC 6750](https://www.rfc-editor.org/rfc/rfc6750#section-3) `WWW-Authenticate: Bearer realm="inference-gateway"` challenge, gaining `error="invalid_token"` when a token was presented but failed verification. See the [Authentication guide](/authentication/) for per-provider issuer and audience values and runnable examples.

### Guardrails

Guardrails evaluate every request against [OPA/Rego](https://www.openpolicyagent.org/docs/policy-language) policies compiled at startup, and optionally against an external HTTP service:

<ConfigTable :rows="guardrailsSettings" />

A policy returns a decision object - `{"action": "allow" | "block" | "redact" | "warn", "message": "..."}` - from the rule `data.guardrails.main`. A missing or undefined decision allows the request. `GUARDRAILS_FAIL_MODE` governs evaluation _errors_ rather than decisions: `closed` (the default) blocks, `open` allows and logs a warning.

#### Phases and policy input

A policy runs at four points in the request lifecycle and sees which one it is in `input.phase`:

| Phase         | When it runs                    | `input.method` | `input.path`                                      | `input.request.body` |
| ------------- | ------------------------------- | -------------- | ------------------------------------------------- | -------------------- |
| `pre_call`    | before the request is forwarded | the HTTP verb  | the request path                                  | the request body     |
| `post_call`   | on the response body            | the HTTP verb  | the request path                                  | the response body    |
| `tool_args`   | before an MCP tool runs         | `TOOL_CALL`    | <code v-pre>mcp_&lt;alias&gt;_&lt;tool&gt;</code> | the tool arguments   |
| `tool_output` | after an MCP tool returns       | `TOOL_CALL`    | <code v-pre>mcp_&lt;alias&gt;_&lt;tool&gt;</code> | the tool output      |

Every phase also carries `input.request.model` (the requested model, empty on the tool phases) and `input.identity` - the verified OIDC claims when [authentication](/authentication/) is enabled - so the same identity checks apply to tool arguments and tool outputs.

One chat prompt gets one `pre_call` check. The gateway forwards a `/v1/chat/completions` request to the provider through an internal, in-process `/proxy/<provider>` call that runs the same middleware chain. That internal call is checked again only when its messages differ from the ones the client's request already passed - for example an MCP agent-loop follow-up that carries tool results, or a request where the gateway injected a system prompt. A client that calls `/proxy` directly is always checked. A policy that matches on `input.path` starting with `/proxy/` therefore does not see the internal call for an unchanged prompt - the client's request, with its own path and `input.request.model`, was already evaluated.

The tool phases cover both surfaces that run MCP tools: the agent loop behind `/v1/chat/completions` and a `tools/call` on [`POST /mcp`](/mcp/#gateway-as-an-mcp-server), so one policy applies to both. On `/mcp`, a block at any phase answers HTTP `403` with a JSON-RPC error envelope carrying code `-32001`.

```rego
package guardrails

import rego.v1

default main := {"action": "allow"}

main := {"action": "block", "message": "that tool is off limits"} if {
	input.phase == "tool_args"
	input.path == "mcp_filesystem_write_file"
}
```

### Server Settings

These settings control the core HTTP server behavior:

<ConfigTable :rows="serverSettings" />

`SERVER_HOST` defaults to `127.0.0.1`, so a gateway started from a release binary listens on loopback only. Set `SERVER_HOST=0.0.0.0` to accept connections from other hosts or from inside a container network. The published container images already set `SERVER_HOST=0.0.0.0` for you.

Containerized deployments - Docker, Docker Compose, Kubernetes - must end up with `SERVER_HOST=0.0.0.0`. Bound to loopback, the gateway answers only inside the container's own network namespace, so a published port or a Service in front of it refuses the connection. The image default already covers this, but any explicitly supplied value wins over it: a Compose `env_file` or `environment:` entry, a Kubernetes ConfigMap key, or a Helm value carrying `SERVER_HOST=127.0.0.1` puts the gateway back on loopback. Either set `0.0.0.0` there too or leave `SERVER_HOST` out of the container's environment entirely. The process default stays `127.0.0.1` - it only applies when you run the binary directly.

For production deployments, it's strongly recommended to configure TLS:

```bash
SERVER_TLS_CERT_PATH=/path/to/certificate.pem
SERVER_TLS_KEY_PATH=/path/to/private-key.pem
```

### Client Settings

These settings control how Inference Gateway connects to third-party APIs:

<ConfigTable :rows="clientSettings" />

For high-throughput deployments, consider increasing the connection pool settings:

```bash
CLIENT_MAX_IDLE_CONNS=100
CLIENT_MAX_IDLE_CONNS_PER_HOST=50
```

A provider served by an internal certificate authority - a self-hosted vLLM, Ollama or llama.cpp endpoint behind a corporate CA - is trusted by pointing `CLIENT_TLS_CA_PATH` at that CA bundle. It is added on top of the system roots, so public provider endpoints keep working, unlike the process-wide `SSL_CERT_FILE` workaround that replaces them.

### Mutual TLS

Mutual TLS works in both directions and the two sides are independent: the gateway can require client certificates from its callers, present one to its providers, or both.

Inbound, `SERVER_TLS_CLIENT_CA_PATH` names the CA bundle that signs accepted client certificates. Setting it makes a client certificate mandatory and verified, so a caller without one fails the TLS handshake instead of receiving an HTTP error. It builds on server TLS and requires `SERVER_TLS_CERT_PATH` and `SERVER_TLS_KEY_PATH` - the gateway refuses to start when either is missing.

Outbound, `CLIENT_TLS_CERT_PATH` and `CLIENT_TLS_KEY_PATH` are the certificate and key presented to providers that require mutual TLS. One without the other is a startup error. Pair them with `CLIENT_TLS_CA_PATH` when the provider's own certificate is signed by a private CA.

```bash
# Callers must present a certificate signed by this CA
SERVER_TLS_CERT_PATH=/etc/tls/gateway/tls.crt
SERVER_TLS_KEY_PATH=/etc/tls/gateway/tls.key
SERVER_TLS_CLIENT_CA_PATH=/etc/tls/gateway/clients-ca.pem

# The gateway authenticates itself to a provider behind mutual TLS
CLIENT_TLS_CERT_PATH=/etc/tls/provider/client.crt
CLIENT_TLS_KEY_PATH=/etc/tls/provider/client.key
CLIENT_TLS_CA_PATH=/etc/tls/provider/internal-ca.pem
```

A caller then has to send its own certificate - for example with curl:

```bash
curl --cert client.crt --key client.key --cacert gateway-ca.pem \
  https://gateway.internal:8443/v1/models
```

On Kubernetes these paths are set for you from Secret references on the Gateway CR - see [Mutual TLS (`clientCARef` and `spec.client.tls`)](/operator/#mutual-tls-clientcaref-and-spec-client-tls).

### Provider Settings

Configure access to various LLM providers. At minimum, you should configure the providers you plan to use.

ElevenLabs and Mirelo are the exceptions to "LLM provider": neither has a chat-completions API and both serve only the [Audio API](/api-reference/#audio-api), so `ELEVENLABS_API_KEY` is worth setting only when you synthesize speech or generate audio, and `MIRELO_API_KEY` only for sound effects.

<!-- GENERATED:provider-config-sections START (do not edit - run: task generate) -->

#### OpenAI

<ConfigTable :rows="openaiSettings" />

#### DeepSeek

<ConfigTable :rows="deepseekSettings" />

#### Anthropic

<ConfigTable :rows="anthropicSettings" />

#### Cohere

<ConfigTable :rows="cohereSettings" />

#### Groq

<ConfigTable :rows="groqSettings" />

#### Cloudflare

<ConfigTable :rows="cloudflareSettings" />

#### Ollama Cloud

<ConfigTable :rows="ollamaCloudSettings" />

#### Ollama

<ConfigTable :rows="ollamaSettings" />

#### llama.cpp

<ConfigTable :rows="llamacppSettings" />

#### Google

<ConfigTable :rows="googleSettings" />

#### Mistral

<ConfigTable :rows="mistralSettings" />

#### MiniMax

<ConfigTable :rows="minimaxSettings" />

#### Moonshot

<ConfigTable :rows="moonshotSettings" />

#### NVIDIA

<ConfigTable :rows="nvidiaSettings" />

#### Z-AI

<ConfigTable :rows="zaiSettings" />

#### WebWright

<ConfigTable :rows="webwrightSettings" />

#### GreenPT

<ConfigTable :rows="greenptSettings" />

#### MartLLM

<ConfigTable :rows="martllmSettings" />

#### NexRoute

<ConfigTable :rows="nexrouteSettings" />

#### ElevenLabs

<ConfigTable :rows="elevenlabsSettings" />

#### Mirelo

<ConfigTable :rows="mireloSettings" />

<!-- GENERATED:provider-config-sections END (do not edit - run: task generate) -->

### Routing

These settings control gateway-native model routing - mapping a logical model alias to a pool of upstream provider deployments:

<ConfigTable :rows="routingSettings" />

Routing is opt-in. When `ROUTING_ENABLED=false` (the default), the gateway routes only by explicit `provider/model` prefix or `?provider=` query parameter. When enabled, set `ROUTING_CONFIG_PATH` to a YAML file that maps each logical alias to its deployment pool. Selection is round-robin per replica, and the chosen upstream is returned in the `X-Selected-Provider` / `X-Selected-Model` response headers. See the [Model Routing](/model-routing/) guide for the file format, semantics, and a migration example.

### Model Context Protocol (MCP) Settings

These settings control MCP integration for external tool access:

<ConfigTable :rows="mcpSettings" />

Each entry in `MCP_SERVERS` may be written as `alias=url`. The alias namespaces that server's tools as <code v-pre>mcp_&lt;alias&gt;_&lt;tool name&gt;</code>, both for the tools injected into chat completions and for those listed over the `/mcp` endpoint. When `alias=` is omitted the alias is derived from the URL host. Aliases must match `^[a-z0-9_-]+$`, and an invalid, duplicate, or reserved (`tools`) alias fails startup.

```bash
MCP_SERVERS="deepwiki=https://mcp.deepwiki.com/mcp,http://mcp-time-server:8081/mcp"
```

On Kubernetes, the `MCP_POLLING_*` variables are set through [`spec.mcp.healthCheck`](/operator/#health-polling-mcp-healthcheck) on the `Gateway` resource rather than on individual servers.

On Kubernetes the [Operator](/operator/#mcp-servers-spec-mcp) renders this variable for you as `name=url` entries - `spec.mcp.servers[].name` for static servers, the discovered `MCP` CR's `metadata.name` for `spec.mcp.serviceDiscovery` - and mirrors the result in `status.mcpServers`.

`MCP_EXPOSE=true` (together with `MCP_ENABLED=true`) serves the gateway's own JSON-RPC MCP endpoint at root-level `POST /mcp`, which aggregates every configured server behind one URL. The endpoint speaks MCP `2026-07-28` only and is stateless - no `initialize` handshake, no session - so every request must carry the `MCP-Protocol-Version` and `Mcp-Method` headers (`Mcp-Name` for `tools/call`). A proxy that strips them breaks the endpoint. It is covered by the gateway's `AUTH_*` settings like any other route, so with `AUTH_ENABLED=true` clients must send a bearer token. Left at the default `false`, `POST /mcp` answers `403`. Because there is no session, `/mcp` needs no session affinity. And since it is POST only (`GET` and `DELETE` answer `405`), never point a probe at it - use `/health`. See the [MCP guide](/mcp/#gateway-as-an-mcp-server).

`MCP_RESOURCE_URL` is the canonical public URL of `POST /mcp` (`https://gateway.example.com/mcp`). It is published as the `resource` of the [OAuth 2.0 Protected Resource Metadata](/mcp/#protected-resource-metadata-rfc-9728) document at `GET /.well-known/oauth-protected-resource/mcp` and referenced by the `resource_metadata` parameter of every `401` challenge on `/mcp`. Left empty it defaults to the request scheme (honouring `X-Forwarded-Proto`) and `Host` with `/mcp` appended - set it explicitly behind an ingress that rewrites either, otherwise clients discover a URL they cannot reach.

Use `MCP_INCLUDE_TOOLS` and `MCP_EXCLUDE_TOOLS` to control exactly which discovered tools are injected into LLM requests. Both accept a comma-separated list of tool names and default to empty:

- `MCP_INCLUDE_TOOLS` is an allowlist. When empty (the default), all discovered tools are injected. When set, only the listed tools are injected.
- `MCP_EXCLUDE_TOOLS` is a denylist. When empty (the default), no tools are excluded. When set, the listed tools are skipped.

`MCP_INCLUDE_TOOLS` takes precedence over `MCP_EXCLUDE_TOOLS`: when both are set, the allowlist is applied and the denylist is ignored. Both match either the bare tool name or the namespaced <code v-pre>&lt;alias&gt;_&lt;tool name&gt;</code> form, so use the namespaced form to single out one server when several expose the same tool name.

### Agent2Agent (A2A) Settings

These settings turn the gateway into an [A2A](/a2a/) server that relays to downstream agents:

<ConfigTable :rows="a2aSettings" />

With `A2A_ENABLED=true` the gateway registers `GET /.well-known/agent-card.json`, `POST /a2a`, `GET /a2a/agents` and `GET /.well-known/oauth-protected-resource/a2a`. Left at the default `false` the routes are not registered at all and answer `404`. Every A2A JSON-RPC call on `POST /a2a` is relayed to the agent the request names, resolved by alias from `A2A_AGENTS`.

```bash
A2A_ENABLED=true
A2A_AGENTS="research=http://research-agent:8080,http://mock-agent:8080"
```

On Kubernetes the [Operator](/operator/#a2a-agents-spec-a2a) renders `A2A_AGENTS` for you from `spec.a2a.agents[]` and `spec.a2a.serviceDiscovery`, and mirrors the result in `status.a2aAgents`.

### Logging and Debugging

These settings control logging and debugging behavior:

<ConfigTable :rows="loggingSettings" />

## Environment Variable File (.env)

For local development, you can use a `.env` file. Create a file named `.env` in your project root:

```bash
# .env file example
ENVIRONMENT=development
TELEMETRY_ENABLED=false
OPENAI_API_KEY=your-openai-key
ANTHROPIC_API_KEY=your-anthropic-key
```

When the gateway is started by the [CLI](/cli/), provider keys missing from both the system environment and the project `.env` fall back to `~/.infer/auth.yaml` (system environment > project `.env` > `~/.infer/auth.yaml`, first hit wins - the legacy `~/.infer/auth.json` is still read when `auth.yaml` is absent). See [Provider API keys](/cli/#provider-api-keys).

## Kubernetes ConfigMaps and Secrets

When deploying in Kubernetes, use ConfigMaps for non-sensitive configuration and Secrets for API keys and other sensitive information.

### Example ConfigMap

```yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: inference-gateway-config
data:
  ENVIRONMENT: 'production'
  TELEMETRY_ENABLED: 'true'
  SERVER_HOST: '0.0.0.0'
  SERVER_PORT: '8080'
  SERVER_READ_TIMEOUT: '30s'
  SERVER_WRITE_TIMEOUT: '30s'
  SERVER_IDLE_TIMEOUT: '120s'
```

### Example Secret

```yaml
apiVersion: v1
kind: Secret
metadata:
  name: inference-gateway-secrets
type: Opaque
data:
  ANTHROPIC_API_KEY: '<base64-encoded-key>'
  COHERE_API_KEY: '<base64-encoded-key>'
  OPENAI_API_KEY: '<base64-encoded-key>'
```

The `AUTH_OIDC_*` settings are public identifiers, not secrets, so they belong in the ConfigMap above.

## Complete Configuration Example

Here's a comprehensive example for configuring Inference Gateway in a production environment:

```bash

# General settings
ENVIRONMENT=production
ALLOWED_MODELS=
VISION_ENABLED=false
IMAGES_ENABLED=false
AUDIO_ENABLED=false
TRANSCRIPTIONS_ENABLED=false
VIDEOS_ENABLED=false
DECISIONS_ENABLED=false
DEBUG_CONTENT_TRUNCATE_WORDS=10
DEBUG_MAX_MESSAGES=100
# Telemetry
TELEMETRY_ENABLED=false
TELEMETRY_METRICS_PUSH_ENABLED=false
TELEMETRY_METRICS_HOST=
TELEMETRY_METRICS_PORT=9464
TELEMETRY_TRACING_ENABLED=false
TELEMETRY_TRACING_OTLP_ENDPOINT=http://localhost:4318
TELEMETRY_TEAM_FROM_CLAIM=
# Model Context Protocol (MCP)
MCP_ENABLED=false
MCP_EXPOSE=false
MCP_RESOURCE_URL=
MCP_SERVERS=
MCP_INCLUDE_TOOLS=
MCP_EXCLUDE_TOOLS=
MCP_TOOL_MODE=selector
MCP_CLIENT_TIMEOUT=5s
MCP_DIAL_TIMEOUT=3s
MCP_TLS_HANDSHAKE_TIMEOUT=3s
MCP_RESPONSE_HEADER_TIMEOUT=3s
MCP_EXPECT_CONTINUE_TIMEOUT=1s
MCP_REQUEST_TIMEOUT=5s
MCP_MAX_RETRIES=3
MCP_RETRY_INTERVAL=5s
MCP_INITIAL_BACKOFF=1s
MCP_ENABLE_RECONNECT=true
MCP_RECONNECT_INTERVAL=30s
MCP_POLLING_ENABLED=true
MCP_POLLING_INTERVAL=30s
MCP_POLLING_TIMEOUT=5s
MCP_DISABLE_HEALTHCHECK_LOGS=true
# Agent2Agent (A2A)
A2A_ENABLED=false
A2A_AGENTS=
A2A_RESOURCE_URL=
A2A_CLIENT_TIMEOUT=30s
A2A_STREAM_IDLE_TIMEOUT=5m
A2A_CARD_REFRESH_INTERVAL=5m
# Authentication
AUTH_ENABLED=false
AUTH_OIDC_ISSUER=
AUTH_OIDC_CLIENT_ID=
AUTH_OIDC_AUDIENCE=
# Server settings
# 127.0.0.1 is the gateway default; containers need 0.0.0.0, and a value passed
# in through an env_file or ConfigMap overrides the image default
SERVER_HOST=0.0.0.0
SERVER_PORT=8080
SERVER_MAX_REQUEST_BODY_SIZE=10485760
SERVER_READ_TIMEOUT=30s
SERVER_WRITE_TIMEOUT=30s
SERVER_IDLE_TIMEOUT=120s
SERVER_TLS_CERT_PATH=
SERVER_TLS_KEY_PATH=
SERVER_TLS_CLIENT_CA_PATH=
# Client settings
CLIENT_MAX_IDLE_CONNS=20
CLIENT_MAX_IDLE_CONNS_PER_HOST=20
CLIENT_IDLE_CONN_TIMEOUT=30s
CLIENT_TLS_MIN_VERSION=TLS12
CLIENT_DISABLE_COMPRESSION=true
CLIENT_RESPONSE_HEADER_TIMEOUT=10s
CLIENT_EXPECT_CONTINUE_TIMEOUT=1s
CLIENT_TLS_CA_PATH=
CLIENT_TLS_CERT_PATH=
CLIENT_TLS_KEY_PATH=
# Routing
ROUTING_ENABLED=false
ROUTING_CONFIG_PATH=
# Providers
OPENAI_API_URL=https://api.openai.com/v1
OPENAI_API_KEY=
DEEPSEEK_API_URL=https://api.deepseek.com
DEEPSEEK_API_KEY=
ANTHROPIC_API_URL=https://api.anthropic.com/v1
ANTHROPIC_API_KEY=
COHERE_API_URL=https://api.cohere.ai
COHERE_API_KEY=
GROQ_API_URL=https://api.groq.com/openai/v1
GROQ_API_KEY=
CLOUDFLARE_API_URL=https://api.cloudflare.com/client/v4/accounts/{ACCOUNT_ID}/ai
CLOUDFLARE_API_KEY=
OLLAMA_API_URL=http://ollama:8080/v1
OLLAMA_CLOUD_API_URL=https://ollama.com/v1
OLLAMA_CLOUD_API_KEY=
LLAMACPP_API_URL=http://llamacpp:8080/v1
LLAMACPP_API_KEY=
GOOGLE_API_URL=https://generativelanguage.googleapis.com/v1beta/openai
GOOGLE_API_KEY=
MISTRAL_API_URL=https://api.mistral.ai/v1
MISTRAL_API_KEY=
MINIMAX_API_URL=https://api.minimax.io/v1
MINIMAX_API_KEY=
MOONSHOT_API_URL=https://api.moonshot.ai/v1
MOONSHOT_API_KEY=
NVIDIA_API_URL=https://integrate.api.nvidia.com/v1
NVIDIA_API_KEY=
ZAI_API_URL=https://api.z.ai/api/coding/paas/v4
ZAI_API_KEY=
GREENPT_API_URL=https://api.greenpt.ai/v1
GREENPT_API_KEY=
ELEVENLABS_API_URL=https://api.elevenlabs.io/v1
ELEVENLABS_API_KEY=
```

## CLI Composer Settings

The [CLI](/cli/) composer - the input box of `infer chat` and of the [desktop app](/desktop/) - reads `~/.infer/composer.yaml`. The file maps trigger characters to the menus they open and holds the status bar settings. The TUI and the desktop read the same file, the desktop through `infer config get composer --format json`, which prints the resolved and validated section. `infer init` seeds the file with the defaults.

A project `.infer/composer.yaml` layers over the home file and the two merge per trigger.

```yaml
triggers:
  chat:
    '@':
      - files
      - agents
    '#':
      - issues
  room:
    '@':
      - agents
      - files
    '#':
      - issues
status_bar:
  enabled: true
  subagent_linger_seconds: 5
  indicators:
    model: true
    cost: true
    duration: true
```

### Triggers

`triggers` holds one table per context: `chat` for a plain chat session and `room` for a room. Each key is a trigger and its value lists the menu sources:

| Source   | What the menu lists                                                              | A row inserts |
| -------- | -------------------------------------------------------------------------------- | ------------- |
| `files`  | The project's files                                                              | `@<path>`     |
| `agents` | Every Markdown agent and built-in agent, or the room's members in a room context | `@<agent>`    |
| `issues` | The repository's open GitHub issues                                              | `#<number>`   |

The list order is the menu's section order, so the default chat `@` menu lists files and then agents. A row inserts its own token whatever trigger opened the menu - an issue picked from a `^` menu still inserts `#<number>`.

A trigger is any one special character - punctuation or a symbol, ASCII or not - such as `@`, `#`, `^` or `~`. Letters, digits and keys longer than one character fail the load. `/`, `!` and `!!` are reserved, because they always open the slash menu or run bash and tools directly.

### Replacing the defaults

A context set in `composer.yaml` replaces that context's default table. This file moves issues from `#` to `^` in chat and turns `#` off there:

```yaml
triggers:
  chat:
    '@':
      - files
      - agents
    '^':
      - issues
```

A context the file leaves out keeps its defaults, so `room` above still opens issues on `#`.

### Validation errors

An invalid file fails the load with the file and the key named. Mapping the letter `a` fails with `invalid composer.yaml triggers.chat."a": a trigger is one special character`, followed by examples. The other errors read:

```text
invalid composer.yaml triggers.chat."/": / is reserved: /, !, !! always open the slash menu or run bash and tools directly and cannot be mapped
invalid composer.yaml triggers.chat."^": unknown source "issue": sources are files, agents and issues
invalid composer.yaml triggers.chats: unknown context: contexts are chat and room
```

### Status bar

The status bar settings live under `status_bar` in `composer.yaml`. `status_bar.enabled` shows or hides the whole bar, and `status_bar.indicators.<key>` toggles one indicator. A key the file leaves out keeps its default. The labels each indicator renders are described under the CLI's [status indicator row](/cli/#status-indicator-row).

| Key              | Default | Desktop |
| ---------------- | ------- | ------- |
| `agent`          | `true`  | yes     |
| `model`          | `true`  | no      |
| `effort`         | `true`  | no      |
| `theme`          | `true`  | no      |
| `max_output`     | `false` | no      |
| `a2a_agents`     | `true`  | yes     |
| `tools`          | `true`  | yes     |
| `queue`          | `true`  | yes     |
| `mcp`            | `true`  | yes     |
| `context_usage`  | `true`  | yes     |
| `session_tokens` | `true`  | yes     |
| `cost`           | `true`  | yes     |
| `duration`       | `true`  | yes     |
| `git_branch`     | `true`  | no      |
| `git_pr`         | `true`  | no      |
| `subagents`      | `true`  | no      |
| `workspace`      | `true`  | no      |
| `artifacts`      | `true`  | yes     |
| `room`           | `true`  | no      |

`room` is the TUI's `Room: -` / `Room: #<room>` indicator that enters the [rooms](/cli/#rooms-in-the-chat-tui) a running daemon hosts.

The **Desktop** column marks the indicators the [desktop app's status bar](/desktop/#the-trigger-table-and-status-bar) honors as well. It also hides its bar when `status_bar.enabled` is `false`. `subagent_linger_seconds` only applies to the TUI's subagent rows.

> **Breaking change:** the status bar settings moved from `chat.status_bar` in `config.yaml` to `status_bar` in `composer.yaml`, with no fallback. A `chat.status_bar` block left in `config.yaml` is ignored, so move it into `composer.yaml` by hand. The env overrides moved too, from `INFER_CHAT_STATUS_BAR_*` to `INFER_COMPOSER_STATUS_BAR_*`.

```bash
INFER_COMPOSER_STATUS_BAR_ENABLED=false infer chat
```

## Configuration Best Practices

1. **API Key Security**: Never commit API keys to version control. Use environment variables or secrets management.
2. **TLS in Production**: Always use TLS in production environments to secure data in transit.
3. **Authentication**: Enable authentication in production environments to control access.
4. **Timeouts**: Adjust timeouts based on your expected workloads and response times from LLM providers.
5. **Monitoring**: Enable telemetry in production for observability and performance tracking.

## Next Steps

Once you've configured Inference Gateway, you might want to:

- Check out the [API Reference](/api-reference/) for details on available endpoints
- Explore [SDK options](/sdks/) for integrating with your application
- Review [Observability](/observability/) options for monitoring and logging
