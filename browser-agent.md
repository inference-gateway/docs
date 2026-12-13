---
title: Browser Agent
description: The Browser Agent is an A2A agent for browser automation and web testing built on Playwright. It drives a real Chromium browser to navigate, click, fill forms, extract data, run JavaScript, authenticate, and screenshot pages, with webapp-testing, web-scraping, form-automation, and deep-research skills.
---

# Browser Agent

The **Browser Agent** is an [Agent-to-Agent (A2A)](/a2a/) server that automates a real web browser with [Playwright](https://playwright.dev/). Ask it to "log into the staging site and check that the checkout flow works" and it drives a headless Chromium session - navigating, screenshotting the rendered DOM to find selectors, clicking, filling forms, and waiting on dynamic content - then reports back with screenshots and extracted data as downloadable artifacts.

> The agent is open-source and scaffolded with the [ADL CLI](/adl-cli/). Source, releases, and the agent manifest live at [github.com/inference-gateway/browser-agent](https://github.com/inference-gateway/browser-agent). It is published as an OCI image at `ghcr.io/inference-gateway/browser-agent`.

## What it does

Reach for the Browser Agent when you want to:

- **Test a webapp end-to-end** - navigate a flow, exercise it like a user, and capture screenshots of each step to verify the UI renders and behaves.
- **Scrape structured data** - extract fields across one or more (paginated) pages and write the results out as a JSON or CSV artifact.
- **Automate forms** - fill and submit multi-step forms, optionally behind a login, and capture the post-submit confirmation.
- **Run deep research** - synthesize an answer to an open-ended question from multiple web sources, cross-referenced and written up as a cited markdown report.

It speaks the A2A protocol, so you drive it through the [Inference Gateway CLI](/cli/)'s `infer agents` commands, the [A2A Debugger](/a2a-debugger/), or any A2A-compatible client.

## How browser automation works

The agent runs as a Playwright automation expert. Its defining method is **reconnaissance-then-action**: rather than guessing selectors, it navigates, screenshots the rendered DOM, identifies the right selectors, then acts - looping until the goal is met. It also prefers the lightweight `fetch` tool over a full browser session whenever the target is static content that needs no JavaScript or session state.

```mermaid
flowchart TD
    A[User request] --> B{Needs JS, a session,<br/>or DOM interaction?}
    B -->|no| C[fetch<br/>raw bytes, no browser session]
    B -->|yes| D[navigate_to_url<br/>open page in Playwright]
    D --> E[take_screenshot<br/>inspect the rendered DOM]
    E --> F[Identify selectors]
    F --> G[Act: click_element,<br/>fill_form, extract_data]
    G --> H[wait_for_condition]
    H --> I{Goal met?}
    I -->|no| E
    I -->|yes| J[Return screenshots,<br/>data, or a report]
```

## Capabilities

The agent advertises the following on its A2A agent card (`GET /.well-known/agent-card.json`):

| Capability               | Value   | Notes                                                           |
| ------------------------ | ------- | --------------------------------------------------------------- |
| Streaming                | `true`  | Status updates stream as the automation runs.                   |
| Push notifications       | `false` | -                                                               |
| State transition history | `false` | -                                                               |
| Artifacts                | enabled | Screenshots and extracted data are saved as downloadable files. |

## Skills

The agent ships four [Agent Skills](/skills/), loaded into the system prompt as bare scaffolds and read on demand via the `read` tool. Each one orchestrates a subset of the browser tools to cover a common automation scenario:

| Skill             | What it does                                                                                                                                                      | Tools used                                                                                                        |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `webapp-testing`  | Verify, validate, or test a webapp end-to-end. Reconnaissance-then-action: navigate, screenshot the DOM, identify selectors, then exercise the flow.              | `navigate_to_url`, `click_element`, `fill_form`, `wait_for_condition`, `take_screenshot`                          |
| `web-scraping`    | Extract structured data from one or more pages. Drives extraction across paginated URLs, normalizes results, and writes a JSON/CSV artifact.                      | `extract_data`, `write`                                                                                           |
| `form-automation` | Complete a multi-step form, optionally behind a login, and capture the post-submit confirmation.                                                                  | `handle_authentication`, `navigate_to_url`, `fill_form`, `click_element`, `wait_for_condition`, `take_screenshot` |
| `deep-research`   | Answer an open-ended question by synthesizing multiple web sources. Plans sub-questions, visits and cross-references sources, and writes a cited markdown report. | `navigate_to_url`, `extract_data`, `write`                                                                        |

## Tools

The agent exposes eight purpose-built Playwright tools plus four file/fetch built-ins from the [ADK](/typescript-adk/) runtime:

| Tool                    | Source     | Purpose                                                                                 | Key parameters                                                                                       |
| ----------------------- | ---------- | --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `navigate_to_url`       | playwright | Navigate to a URL and wait for the page to load.                                        | `url` (required), `wait_until`, `timeout`                                                            |
| `click_element`         | playwright | Click an element identified by selector, text, or other locator.                        | `selector` (required), `click_count`, `button`, `force`, `timeout`                                   |
| `fill_form`             | playwright | Fill form fields with provided data, optionally submitting.                             | `fields` (required), `submit`, `submit_selector`                                                     |
| `extract_data`          | playwright | Extract structured data from the page via selectors.                                    | `extractors` (required), `format` (`json`/`csv`/`text`)                                              |
| `take_screenshot`       | playwright | Capture a screenshot of the page or a specific element.                                 | `full_page`, `selector`, `type` (`png`/`jpeg`), `quality`                                            |
| `execute_script`        | playwright | Run custom JavaScript in the page via `page.evaluate()` (browser context, not Node.js). | `script` (required), `args`, `return_value`                                                          |
| `handle_authentication` | playwright | Handle basic, form, or OAuth authentication.                                            | `type` (required: `basic`/`form`/`oauth`), `username`, `password`, `login_url`, plus field selectors |
| `wait_for_condition`    | playwright | Wait for a selector, navigation, function, timeout, or network-idle condition.          | `condition` (required), `selector`, `state`, `timeout`, `custom_function`                            |
| `fetch`                 | built-in   | Fetch a URL over HTTP(S) without a browser - faster for static content and downloads.   | `url` (required), `method`, `save_path`, `headers`                                                   |
| `read`                  | built-in   | Read a file from disk. Used to load a skill's `SKILL.md` body on demand.                | `file_path`, `offset`, `limit`                                                                       |
| `write`                 | built-in   | Write content to a file - used to persist scraped data and research reports.            | `file_path`, `content`                                                                               |
| `edit`                  | built-in   | Replace a unique string in a file with a new value.                                     | `file_path`, `old_string`, `new_string`                                                              |

The eight Playwright tools are backed by the agent's internal [Playwright service](#services-and-runtime). `read`, `write`, `edit`, and `fetch` are provided by the ADK runtime.

### fetch vs. browser

The agent is told to prefer `fetch` over `navigate_to_url` whenever the target does not need JavaScript or a stateful session: `fetch` is much faster, opens no browser session, and returns raw bytes directly (with an optional `save_path` for downloads). It reaches for `fetch` for static content (raw files, sitemaps, JSON/XML APIs, RSS feeds) and one-shot downloads, and for the full Playwright toolset when the page is a client-rendered SPA, sits behind authentication or cookies, or needs DOM interaction. When in doubt it tries `fetch` first and falls back to `navigate_to_url` if the response is an empty shell hydrated by JavaScript.

## Tool sandbox

The built-in `read`, `write`, `edit`, and `fetch` tools are sandboxed by default, so a prompt-injected page cannot talk the agent into reading `/etc/passwd` or overwriting files outside its scratch space:

| Tool    | Default limit                                                     | Widen or tighten with                                                                 |
| ------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `read`  | Paths under `/tmp/playwright/artifacts` and `.agents/skills` only | `TOOLS_READ_ALLOWED_ROOTS`                                                            |
| `write` | Paths under `/tmp/playwright/artifacts` only                      | `TOOLS_WRITE_ALLOWED_ROOTS`                                                           |
| `edit`  | Paths under `/tmp/playwright/artifacts` only                      | `TOOLS_EDIT_ALLOWED_ROOTS`                                                            |
| `fetch` | Any domain, capped at 10 MiB per response and a 30 s timeout      | `TOOLS_FETCH_ALLOWED_DOMAINS`, `TOOLS_FETCH_MAX_BYTES`, `TOOLS_FETCH_TIMEOUT_SECONDS` |

The `*_ALLOWED_ROOTS` variables take a comma-separated list of directories and **replace** the defaults, so include the artifacts directory if you still want it writable. For a deployment that persists artifacts on a shared volume:

```bash
TOOLS_WRITE_ALLOWED_ROOTS=/tmp/playwright/artifacts,/data/artifacts
TOOLS_EDIT_ALLOWED_ROOTS=/tmp/playwright/artifacts,/data/artifacts
TOOLS_READ_ALLOWED_ROOTS=/tmp/playwright/artifacts,/data/artifacts,.agents/skills
```

Restricting `fetch` to a domain allowlist is the counterpart for locking down egress:

```bash
TOOLS_FETCH_ALLOWED_DOMAINS=docs.example.com,api.example.com
TOOLS_FETCH_MAX_BYTES=2097152
TOOLS_FETCH_TIMEOUT_SECONDS=10
```

### Internal network targets

`navigate_to_url` refuses loopback, private, and link-local addresses by default - including cloud metadata endpoints like `169.254.169.254`. To test an internal webapp (a service on the same Docker network, or `localhost`), opt back in:

```bash
BROWSER_ALLOW_INTERNAL_URLS=true
```

Only enable this where the agent's prompts and the pages it visits are trusted: with it on, a page that injects instructions can point the browser at anything reachable from the container.

## Deployment and authentication

The agent images and the shipped `docker-compose.yml` publish **no port** - the agent is reachable only from the container network it joins. That is deliberate: an exposed `POST /a2a` with no auth is a browser someone else can drive.

If you publish the port, enable OIDC bearer-token auth at the same time:

```yaml
services:
  browser-agent:
    image: ghcr.io/inference-gateway/browser-agent:latest
    ports:
      - '8080:8080'
    environment:
      A2A_AUTH_ENABLED: 'true'
      A2A_AUTH_ISSUER_URL: https://keycloak.example.com/realms/inference-gateway
      A2A_AUTH_CLIENT_ID: browser-agent
      A2A_AUTH_AUDIENCE: browser-agent-api
      A2A_ARTIFACTS_ENABLED: 'true'
      A2A_AGENT_CLIENT_BASE_URL: http://inference-gateway:8080/v1
```

With auth enabled, `POST /a2a` requires a valid `Authorization: Bearer <token>`. `GET /health` and `GET /.well-known/agent-card.json` stay public for probes and discovery. See [Authentication](/authentication/) for setting up the identity provider.

## Services and runtime

- **Server**: a single Go binary (`browser-agent`). `browser-agent start` boots the A2A server on port `8080`. `--help` and `--version` behave as expected. A multi-stage `Dockerfile` and the `ghcr.io/inference-gateway/browser-agent` image are provided. It exposes the standard A2A endpoints: `GET /.well-known/agent-card.json`, `GET /health`, and `POST /a2a`.
- **Playwright service** (`NewPlaywrightService`): an internal `BrowserAutomation` service that drives a real Chromium browser and backs all eight Playwright tools. This is the agent's defining runtime dependency - the image ships the browser-automation stack so the tools work out of the box.
- **LLM access**: the agent calls an OpenAI-compatible chat-completions endpoint. Point it at the [Inference Gateway](/) (recommended) or any compatible provider via the `A2A_AGENT_CLIENT_*` variables.
- **Artifacts**: artifact support is enabled, so screenshots and extracted-data files are attached to the task and returned as download links.

## Quick start

### Register with the Inference Gateway CLI

The bare name is enough - the CLI resolves `browser-agent`, then pulls, runs, and registers it:

```bash
infer agents add browser-agent
```

Spell the URL and image out when you want to override those resolved values - for example to point at an agent you already run, or to pin an image version with `--oci`:

```bash
infer agents add browser-agent http://localhost:8080 \
  --oci ghcr.io/inference-gateway/browser-agent:latest \
  --run
```

The browser engine is baked into the image at build time, so you pick it by picking the
image tag. Use `--tag` to swap the tag on the agent's default image:

```bash
# Add browser-agent with Lightpanda engine
infer agents add browser-agent --tag lightpanda

# Pin to a specific release
infer agents add browser-agent --tag chromium-0.8.0

# Switch an existing agent's engine
infer agents update browser-agent --tag firefox
```

| Tag                  | Engine             | Image size |
| -------------------- | ------------------ | ---------- |
| `latest`, `chromium` | Chromium (default) | 3.03GB     |
| `firefox`            | Firefox            | 1.74GB     |
| `webkit`             | WebKit             | 1.95GB     |
| `lightpanda`         | Lightpanda         | 871MB      |

Each tag is also published per release (`chromium-0.8.0`, `lightpanda-0.8.0`, ...), so `--tag` doubles
as version pinning. Setting `BROWSER_ENGINE` at runtime does not work - the image ships exactly one
engine and rejects any other value at startup.

Lightpanda drives a bundled browser over CDP instead of launching one per session, which cuts cold-start
time and image size. The tradeoff is coverage: it implements a subset of the web platform, and it has no
rendering engine at all, so `take_screenshot` fails. Every skill shipped with browser-agent uses
screenshots, so choose it only for text and DOM extraction where speed matters.

**⚠️ Artifacts must be enabled.** The browser-agent returns results (screenshots, extracted
data, generated files) as **artifacts** served by an internal HTTP server. Without the artifacts
URL, the agent has no way to deliver them and data is silently lost. For known agents like
`browser-agent`, the CLI auto-computes the artifacts URL from the agent's base port + 1 and sets
`A2A_AGENT_CLIENT_TOOLS_CREATE_ARTIFACT=true` in the environment - no extra flags needed.

See the [A2A Integration guide](/a2a/#using-a2a-with-the-inference-gateway-cli) for the full CLI workflow, then start chatting:

```bash
infer chat
> "Open example.com, screenshot the page, and tell me what the main heading says"
```

### Run it directly and poke it with the debugger

Run the image and point the [A2A Debugger](/a2a-debugger/) at it to exercise the protocol by hand:

```bash
# Start the browser agent
docker run --rm -p 8080:8080 ghcr.io/inference-gateway/browser-agent:latest

# In another shell, submit a task with the debugger
docker run --rm -it --network host \
  ghcr.io/inference-gateway/a2a-debugger:latest \
  --server-url http://localhost:8080 tasks submit "What are your skills?"
```

## Configuration

The agent reads the standard ADK environment variables plus a set of custom `BROWSER_*` and `TOOLS_*` ones. The most relevant are below. The defaults come from `spec.config` in `agent.yaml` and the env vars override them at runtime.

| Category   | Variable                      | Description                                                             | Default                                       |
| ---------- | ----------------------------- | ----------------------------------------------------------------------- | --------------------------------------------- |
| Server     | `A2A_PORT`                    | Server port                                                             | `8080`                                        |
| Server     | `A2A_DEBUG`                   | Enable debug logging                                                    | `false`                                       |
| LLM Client | `A2A_AGENT_CLIENT_PROVIDER`   | LLM provider (`openai`, `anthropic`, `deepseek`, ...)                   | -                                             |
| LLM Client | `A2A_AGENT_CLIENT_MODEL`      | Model to use                                                            | -                                             |
| LLM Client | `A2A_AGENT_CLIENT_BASE_URL`   | OpenAI-compatible endpoint (e.g. the Inference Gateway)                 | -                                             |
| Artifacts  | `A2A_ARTIFACTS_ENABLED`       | Enable artifacts (required to return screenshots/data)                  | `false`                                       |
| Tools      | `TOOLS_READ_ENABLED`          | Enable the `read` tool (loads skill bodies on demand)                   | `true`                                        |
| Tools      | `TOOLS_WRITE_ENABLED`         | Enable the `write` tool (persists scraped data/reports)                 | `true`                                        |
| Tools      | `TOOLS_FETCH_ENABLED`         | Enable the `fetch` tool (HTTP fetch without a browser)                  | `true`                                        |
| Tools      | `TOOLS_FETCH_DOWNLOAD_DIR`    | Directory for `fetch` downloads                                         | `/tmp/playwright/artifacts`                   |
| Sandbox    | `TOOLS_READ_ALLOWED_ROOTS`    | Comma-separated roots the `read` tool may read from                     | `/tmp/playwright/artifacts`, `.agents/skills` |
| Sandbox    | `TOOLS_WRITE_ALLOWED_ROOTS`   | Comma-separated roots the `write` tool may write to                     | `/tmp/playwright/artifacts`                   |
| Sandbox    | `TOOLS_EDIT_ALLOWED_ROOTS`    | Comma-separated roots the `edit` tool may modify                        | `/tmp/playwright/artifacts`                   |
| Sandbox    | `TOOLS_FETCH_ALLOWED_DOMAINS` | Comma-separated domain allowlist for `fetch`                            | unset (any domain)                            |
| Sandbox    | `TOOLS_FETCH_MAX_BYTES`       | Maximum `fetch` response size in bytes                                  | `10485760` (10 MiB)                           |
| Sandbox    | `TOOLS_FETCH_TIMEOUT_SECONDS` | `fetch` request timeout in seconds                                      | `30`                                          |
| Sandbox    | `BROWSER_ALLOW_INTERNAL_URLS` | Allow `navigate_to_url` to reach loopback/private/link-local addresses  | `false`                                       |
| Auth       | `A2A_AUTH_ENABLED`            | Require an OIDC bearer token on `POST /a2a`                             | `false`                                       |
| Auth       | `A2A_AUTH_ISSUER_URL`         | OIDC issuer used for discovery and JWKS lookup                          | -                                             |
| Auth       | `A2A_AUTH_CLIENT_ID`          | OIDC client ID. The fallback `aud` when `A2A_AUTH_AUDIENCE` is empty    | `inference-gateway-client`                    |
| Auth       | `A2A_AUTH_AUDIENCE`           | Comma-separated accepted `aud` values. Empty means `A2A_AUTH_CLIENT_ID` | -                                             |

### Browser configuration

The Playwright browser is configured through `spec.config.browser` in `agent.yaml`, overridable at runtime with `BROWSER_*` variables:

| Variable                         | Description                                                         | Default                     |
| -------------------------------- | ------------------------------------------------------------------- | --------------------------- |
| `BROWSER_HEADLESS`               | Run the browser headless (no visible window)                        | `true`                      |
| `BROWSER_ENGINE`                 | Browser engine to drive                                             | `chromium`                  |
| `BROWSER_CDP_URL`                | CDP endpoint of a running browser to use instead of launching one   | unset                       |
| `BROWSER_STEALTH_MODE`           | Apply anti-automation-detection tweaks                              | `false`                     |
| `BROWSER_SESSION_TIMEOUT`        | Maximum lifetime of a browser session                               | `2m`                        |
| `BROWSER_USER_AGENT`             | User-Agent string sent with requests                                | Chrome 131 on Linux x86_64  |
| `BROWSER_VIEWPORT_WIDTH`         | Viewport width in pixels                                            | `1920`                      |
| `BROWSER_VIEWPORT_HEIGHT`        | Viewport height in pixels                                           | `1080`                      |
| `BROWSER_DATA_DIR`               | Directory for browser data and artifacts                            | `/tmp/playwright/artifacts` |
| `BROWSER_XVFB_ENABLED`           | Run inside an Xvfb virtual framebuffer (non-headless in containers) | `false`                     |
| `BROWSER_XVFB_DISPLAY`           | Xvfb display number                                                 | `:99`                       |
| `BROWSER_XVFB_SCREEN_RESOLUTION` | Xvfb screen resolution                                              | `1920x1080x24`              |
| `BROWSER_ARGS`                   | Extra Chromium launch flags (stealth, sandboxing, performance)      | see `agent.yaml`            |

The agent also exposes `BROWSER_HEADER_*` variables for the default request headers (Accept, Accept-Language, Accept-Encoding, DNT, Connection, Upgrade-Insecure-Requests). The agent's [README](https://github.com/inference-gateway/browser-agent#configuration) documents the complete set of browser, tool, server, capability, storage, and authentication variables.

### Attach to an existing Chromium browser

On the Chromium image, set `BROWSER_CDP_URL` to the browser-level Chrome DevTools Protocol endpoint of a running Chromium browser. For Chrome started with `--remote-debugging-port`, use its HTTP address with an IP, such as `http://10.0.0.5:9222`. Chrome rejects DNS hostnames on that port. Use a full `ws://` or `wss://` endpoint as supplied.

Keep the endpoint on a trusted network. A client with access to it can control the browser. The agent checks the connection at startup and skips local browser installation. The Lightpanda image configures CDP itself. Firefox and WebKit reject this setting at startup.

Each task opens a separate Playwright browser context. Cookies and local storage in the browser's existing tabs stay in their original context. To start tasks with known state, save a Playwright storage-state file named `browser-state` in `BROWSER_DATA_DIR`.

**Treat `browser-state` as a credential.** The default data directory is within the agent's allowed read roots. Before saving the file, set `BROWSER_DATA_DIR` to a directory writable by the service and outside all directories listed in `TOOLS_READ_ALLOWED_ROOTS`, `TOOLS_WRITE_ALLOWED_ROOTS`, and `TOOLS_EDIT_ALLOWED_ROOTS`.

## Related

- [A2A Integration](/a2a/) - protocol overview and how agents plug into the gateway
- [A2A Registry](/registry/) - discover and publish A2A agents
- [n8n Agent](/n8n-agent/) - a worked A2A agent with its own skill and tools
- [Grafana Agent](/grafana-agent/) - another worked A2A agent, for Grafana dashboards and PromQL
- [Mock Agent](/mock-agent/) - a zero-config A2A testing aid (mock LLM, no API keys)
- [A2A Debugger](/a2a-debugger/) - inspect and stream tasks against the agent
- [Skills Catalog](/skills/) - how Agent Skills like `webapp-testing` are authored and indexed
- [ADL CLI](/adl-cli/) - the toolchain this agent is scaffolded with
- [Inference Gateway CLI](/cli/) - register and chat with the agent
- [Repository](https://github.com/inference-gateway/browser-agent) - source, releases, and the agent manifest
