---
title: A2A Debugger
description: A2A Debugger CLI for inspecting, streaming, and replaying tasks on any Agent-to-Agent server. Install via script or Go install. Works with the Inference Gateway ecosystem.
---

# A2A Debugger

The **A2A Debugger** is the ultimate troubleshooting and inspection tool for [Agent-to-Agent (A2A)](/a2a/) servers. It's a small Go CLI (`a2a`) that connects to any A2A-compatible agent, lists and streams tasks, replays conversation histories, and inspects agent cards - so you can debug agent behaviour without writing throwaway client code.

> **Note:** A2A Debugger is in early development. Breaking changes are expected. Pin to a specific version in scripts and watch the [CHANGELOG](https://github.com/inference-gateway/a2a-debugger/blob/main/CHANGELOG.md) for releases.

## Agent requirements

The debugger speaks the [A2A v1.0.1](/a2a/#a2a-protocol-implementation) JSON-RPC methods (`ListTasks`, `GetTask`, `SendMessage`, `SendStreamingMessage`, `GetExtendedAgentCard`), so it needs an agent built on **[ADK](/adk/) v0.31.0 or newer**. Against an older v0.x agent - which still registers the slash method names - every call fails with `-32601`, reported as:

```text
Method not implemented by the agent
```

If you see that against every command, upgrade the agent's ADK dependency rather than downgrading the debugger.

## When to reach for it

Use the A2A Debugger when you need to:

- **Verify an A2A server is reachable** and see what its agent card advertises (skills, streaming support, protocol version).
- **Inspect live or historical tasks** on an agent - filter by state, dump the full payload, or follow a conversation across messages.
- **Stream a task end-to-end** and see every status/artifact event as it arrives, plus a final summary with task ID, duration, and event counts.
- **Validate your own A2A implementation** during development - especially when scaffolding a new agent with the [ADL CLI](/adl-cli/).

It complements the [Inference Gateway CLI](/cli/)'s `infer agents` commands: where `infer` manages and chats with agents at a high level, `a2a` gives you raw protocol-level visibility into a single server.

## Installation

### Install script (recommended)

```bash
curl -fsSL https://raw.githubusercontent.com/inference-gateway/a2a-debugger/main/install.sh | bash
```

Pin a specific version or use a custom directory:

```bash
# Specific version
curl -fsSL https://raw.githubusercontent.com/inference-gateway/a2a-debugger/main/install.sh | bash -s -- --version v0.11.4

# Custom install location
curl -fsSL https://raw.githubusercontent.com/inference-gateway/a2a-debugger/main/install.sh | INSTALL_DIR=~/bin bash
```

### Go install

```bash
go install github.com/inference-gateway/a2a-debugger@latest
```

### Pre-built binaries

Download from the [GitHub releases page](https://github.com/inference-gateway/a2a-debugger/releases).

### Build from source

```bash
git clone https://github.com/inference-gateway/a2a-debugger.git
cd a2a-debugger
task build
```

## Quick start

Point the debugger at a running A2A server and verify the connection:

```bash
a2a connect --server-url http://localhost:8080
```

Persist the server URL so subsequent commands don't need the flag:

```bash
a2a config set server-url http://localhost:8080
```

List recent tasks, inspect one in detail, and replay its conversation:

```bash
a2a tasks list
a2a tasks get <task-id>
a2a tasks history <context-id>
```

## Command structure

The CLI uses a namespace-based layout: top-level verbs for server interactions, plus `config` and `tasks` namespaces for grouped operations.

### Server commands

```bash
a2a connect          # Test connection and print agent info
a2a agent-card       # Fetch and display the full agent card
a2a auth <token>     # Verify a credential against the server
a2a interactive      # Open a terminal chat session (alias: chat)
a2a version          # Print version, commit and build date
```

`a2a auth <token>` sends one authenticated `ListTasks` request to prove the credential is accepted. When the public agent card advertises `capabilities.extendedAgentCard`, it also fetches the authenticated extended agent card and prints it under `extended_card`.

`a2a interactive` streams replies by default. Pass `--background` (`-b`) to submit each message as a long-running task that is polled until it completes, and `--context-id <id>` to resume an existing conversation. Press Ctrl+T to switch modes during a session and Ctrl+C to quit.

### Config commands

```bash
a2a config set <key> <value>   # Persist a value to ~/.a2a.yaml
a2a config get <key>           # Read a single value
a2a config list                # Dump every configured value
```

### Task commands

```bash
a2a tasks list                          # List tasks on the server
a2a tasks get <task-id>                 # Show full task details
a2a tasks history <context-id>          # Replay a conversation by context
a2a tasks submit <message>              # Submit a task and wait for the response
a2a tasks submit-streaming <message>    # Submit a streaming task with live events
```

## Configuration

The debugger reads from `~/.a2a.yaml` by default. Override with `--config <path>`.

```yaml
server-url: http://localhost:8080
timeout: 30s
debug: false
insecure: false
output: yaml # or json
```

### Global flags

| Flag            | Description                                                                               | Default                 |
| --------------- | ----------------------------------------------------------------------------------------- | ----------------------- |
| `--server-url`  | A2A server URL                                                                            | `http://localhost:8080` |
| `--timeout`     | Request timeout                                                                           | `30s`                   |
| `--debug`       | Enable debug logging                                                                      | `false`                 |
| `--insecure`    | Skip TLS verification                                                                     | `false`                 |
| `--config`      | Config file path                                                                          | `~/.a2a.yaml`           |
| `--output, -o`  | Output format (`yaml` or `json`)                                                          | `yaml`                  |
| `--token`       | Credential sent to the A2A server                                                         | -                       |
| `--auth-header` | Header carrying the credential. With `Authorization`, the value is prefixed with `Bearer` | `Authorization`         |

### `tasks list` flags

| Flag                  | Description                                | Default |
| --------------------- | ------------------------------------------ | ------- |
| `--state`             | Filter by task state (see below)           | -       |
| `--context-id`        | Filter by context ID                       | -       |
| `--limit`             | Maximum tasks to return                    | `50`    |
| `--offset`            | Number of tasks to skip                    | `0`     |
| `--include-history`   | Include conversation history in the output | `false` |
| `--include-artifacts` | Include artifacts in the output            | `false` |

`--state` accepts `submitted`, `working`, `input-required`, `auth-required`, `completed`, `canceled`, `failed` and `rejected`, or a raw `TASK_STATE_*` enum value such as `TASK_STATE_WORKING`.

`--limit` and `--offset` are translated into the token-based pagination A2A v1.0.1 uses on the wire (`pageSize` / `pageToken`), so the flags stay the same but very large offsets depend on the agent honouring a numeric page token.

### `tasks get` flags

| Flag               | Description                           |
| ------------------ | ------------------------------------- |
| `--history-length` | Number of history messages to include |

### `tasks submit` and `tasks submit-streaming` flags

| Flag           | Description                                                    |
| -------------- | -------------------------------------------------------------- |
| `--context-id` | Continue an existing context (a new one is generated if unset) |
| `--task-id`    | Resume an existing task                                        |
| `--raw`        | `submit-streaming` only - print raw event data                 |

## Common flows

### Inspect an agent card

```bash
$ a2a connect --server-url http://localhost:8080
agent:
    capabilities:
        extendedagentcard: null
        extensions: []
        pushnotifications: false
        streaming: true
    defaultinputmodes:
        - text/plain
    defaultoutputmodes:
        - text/plain
    description: A helpful assistant agent
    ...
    name: My A2A Agent
    ...
    version: 1.0.0
connected: true
```

`connect` prints a YAML document (JSON with `-o json`) with `connected: true` and the full agent card under `agent`. Keys are sorted, and YAML keys are the lowercased Go field names, so use `-o json` when you want the camelCase names from the wire.

For the raw agent card payload:

```bash
a2a agent-card -o json
```

### List and filter tasks

By default, `tasks list` omits conversation history to keep output readable:

```bash
$ a2a tasks list --state working --limit 5
showing: 5
tasks:
    - artifacts: []
      contextid: ctx-xyz789
      history: []
      id: task-abc123
      metadata: null
      status:
        message: null
        state: TASK_STATE_WORKING
        timestamp: ...
    ...
total: 23
```

`total` is the number of matching tasks on the server and `showing` is how many came back in this page.

Pull the full record (including message bodies) with `--include-history`:

```bash
a2a tasks list --limit 1 --include-history
```

### Drill into a single task

```bash
a2a tasks get task-abc123
```

Returns the current message, status, parts, and any artifacts attached to the task.

### Replay a conversation

`tasks history` walks every task that shares a `context-id`, in order:

```bash
$ a2a tasks history ctx-xyz789
context_id: ctx-xyz789
tasks:
    - contextid: ctx-xyz789
      history:
        - messageid: msg-123
          parts: ...
          role: ROLE_USER
          ...
        - messageid: msg-456
          parts: ...
          role: ROLE_AGENT
          ...
      id: task-abc123
      status:
        state: TASK_STATE_COMPLETED
        ...
```

### Stream a task end-to-end

`submit-streaming` keeps the connection open and prints every status/artifact event as it arrives, then closes with a summary:

```bash
$ a2a tasks submit-streaming "Hello, can you demonstrate streaming?"

📊 Status Update: submitted
📊 Status Update: working
💬 Agent Message: Working on it...
📊 Status Update: completed (Message: msg-456)

💬 Agent Response:
Sure - this reply arrived over the stream.

Streaming Summary:
  Task ID: task-xyz123
  Context ID: ctx-abc789
  Final Status: completed
  Duration: 2.5s
  Total Events: 5
    Status Updates: 3
    Artifact Updates: 2
  Final Message Parts: 2
```

Two things to know when reading that output:

- **There is no `[FINAL]` marker.** `TaskStatusUpdateEvent` dropped its `final` field in A2A v1.0.1, so the end of the stream is signalled by the stream closing - which is when the summary prints.
- **`Agent Message` lines are standalone message events**, emitted by the agent outside a status update. `Agent Response` is still the message carried on a status update.

Use `--context-id <id>` to continue an existing conversation and `--raw` to dump the underlying event JSON for protocol-level debugging:

```bash
a2a tasks submit-streaming "Continue our chat" --context-id ctx-abc789
a2a tasks submit-streaming "Debug me" --raw
```

### Output formats

All structured output supports YAML (default) and JSON via `-o`:

```bash
a2a tasks list --limit 2 -o json
```

This is the easiest way to pipe debugger output into `jq`, scripts, or test fixtures.

## Running against the example stack

The [`example/`](https://github.com/inference-gateway/a2a-debugger/tree/main/example) directory in the repo ships a `docker-compose.yml` that spins up a mock A2A server (no API keys required) alongside the debugger, so you can try every command without provisioning an agent:

```bash
git clone https://github.com/inference-gateway/a2a-debugger.git
cd a2a-debugger/example
docker compose up -d

docker compose run --rm a2a-debugger connect
docker compose run --rm a2a-debugger tasks submit-streaming "Hello"
```

The mock agent is the [Mock Agent](/mock-agent/) ([`mock-agent`](https://github.com/inference-gateway/mock-agent)) image, which simulates an LLM client end-to-end - no API keys required. See the [Mock Agent](/mock-agent/) page for its skills and tools.

## Related

- [A2A Integration](/a2a/) - protocol overview and how agents plug into the gateway
- [ADL CLI](/adl-cli/) - scaffold A2A agents you can then debug with `a2a`
- [Inference Gateway CLI](/cli/) - high-level `infer agents` workflows
- [A2A Registry](/registry/) - browse published A2A agents
- [Mock Agent](/mock-agent/) - the zero-config mock A2A server used in the example stack
- [Repository](https://github.com/inference-gateway/a2a-debugger) - source, issues, and releases
