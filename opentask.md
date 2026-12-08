---
title: OpenTask
description: A browser extension that makes repo skills and bot directives discoverable inside GitHub's issue and PR comment box, records a tab so the agent can distill the flow into a skill, and bridges the Inference Gateway CLI to your real browser. Chrome-first, portable to Edge, Firefox, and Safari.
---

# OpenTask

**OpenTask** is a Manifest V3 browser extension that brings your repo's [Agent Skills](/skills/) and common bot directives right into GitHub's issue and PR comment box. Type `!` to open a fuzzy-filtered dropdown of the current repo's skills, or press `Ctrl/Cmd+Shift+P` to open a searchable palette of `@opentask` directives and editable templates.

It is built Chrome-first but deliberately portable to Edge, Firefox, and Safari. Source and releases live at [github.com/inference-gateway/opentask](https://github.com/inference-gateway/opentask).

## Installation

Download the `browser-extension.zip` from the [latest release](https://github.com/inference-gateway/opentask/releases), extract it, then:

1. Open `chrome://extensions` (or `edge://extensions`).
2. Enable **Developer mode**.
3. Click **Load unpacked** and select the `dist/` folder inside the extracted ZIP.

### Firefox (`opentask-firefox.xpi`)

Releases from **v1.19.0** also attach the Firefox build as **`opentask-firefox.xpi`**, with an `opentask-firefox.xpi.sha256` beside it, so a setup script can force-install it through the `ExtensionSettings` enterprise policy. The [computer image](/cli/#the-browser-on-a-computer) does not need it - it ships Chromium with the Chrome build preloaded.

**The XPI is unsigned.** Release Firefox refuses to install it at all. Use **Firefox ESR, Developer Edition or Nightly** and turn signature enforcement off through the `Preferences` policy:

```json
{
  "policies": {
    "Preferences": {
      "xpinstall.signatures.required": { "Value": false, "Status": "locked" }
    }
  }
}
```

A default-pref file is not honoured for this, so the policy is the only way. Signing through AMO may follow.

## Usage

- **Skills**: type `!` at the start of a word in a comment box to open the skill dropdown. Arrow keys navigate, `Tab`/`Enter` inserts, `Esc` closes.
- **Quick prompts**: press `Ctrl/Cmd+Shift+P` (or click the toolbar button) to open the palette, filter, and insert a template at the caret.
- **Install the agent**: navigate to any GitHub repo and click the **Tasks** tab in the repo navigation bar to install the OpenTask Agent workflow via a pull request. The language toggle there (Go, Rust, Node/TypeScript, Python) maps to the `languages` input on the action.
- **Manage skills**: the **Skills** tab shows a searchable, multi-select list of the [skills registry](https://github.com/inference-gateway/skills). Check skills to install and uncheck to remove, then click **Apply** to open a PR.
- **Select agents**: the **Agents** tab lists available A2A agents from the [agents registry](https://github.com/inference-gateway/agents). Check the ones to include in the workflow, then re-install to bake them in.
- **Init a project**: the **Init** tab dispatches the workflow to scaffold an `AGENTS.md` for the repo and open a PR.
- **Record a workflow to turn into a skill**: click **Record tab** in the popup or side panel (Chrome and Edge only), perform the flow in the tab, then stop - or let it hard-stop at the cap. The file lands in Downloads as `opentask-recording-*.mp4`. Attach it to a task or issue and the agent inspects the frames and proposes the skill via PR. See [Tab recording](#tab-recording).

## Tab recording

Instead of writing a skill by hand, you can **demonstrate** it. The **Record tab** control captures the active tab at 10 fps into an `opentask-recording-*.mp4` file (webm fallback where mp4 muxing is unavailable), saved through the browser's download flow. Chrome shows its own recording indicator on the captured tab, and the control shows elapsed and remaining time while recording.

The loop:

1. **Record** the flow you want to teach.
2. **Attach** the saved file to a task or issue. The capture bitrate is derived from the cap so the file stays under GitHub's 10 MB attachment limit.
3. **Review the PR**: the agent inspects the frames and proposes the skill under [`.agents/skills/<name>/`](/cli/#skills-on-disk-layout) via a pull request.

Settings live under **Options -> Orchestrator -> Tab recording**:

- **Recording cap (seconds)** - the hard stop for a recording (default 60, bounded to 5-300).

**Frame extraction is CLI-managed.** When a recording is sent through the [CLI bridge](#cli-bridge-protocol) rather than attached to GitHub, the agent extracts its frames with the prebuilt `ffmpeg` the CLI owns under `~/.infer/bin/tools/`. The extension never installs that extractor itself: it checks the copy on disk with the approval-free, sha256-based `infer binaries status ffmpeg` and, only when that reports `missing` or `stale`, installs it through the connected CLI with `infer binaries install ffmpeg` - an approval card headed `# opentask: download the latest ffmpeg ...`. A send carrying a recording waits for that install and reports in the composer if it failed. A denied upgrade keeps the existing copy. Needs CLI v0.221.1 or newer, which is where `infer binaries` took ownership of the prebuilt tools - see the [command reference](/cli/#command-reference).

Audio capture and automatic upload of the recording are deliberately out of scope. Recording needs the `tabCapture`, `offscreen`, and `downloads` permissions, which only the Chrome and Edge builds request. On Firefox and Safari the control hides itself. Nothing on the gateway or SDK side is involved - the capture never leaves your machine until you attach it yourself or send it through the bridge. Full details are in the extension's [Tab recording](https://github.com/inference-gateway/opentask#tab-recording) README section.

## Configuration

Right-click the extension icon and select **Options** (or navigate to the extension's details page and click _Extension options_). From there you can:

- **Accounts** - manage per-owner PATs and optional GitHub App bot configurations.
- **Quick prompts** - edit the JSON array of `{ id, label, description, insert }` templates shown in the palette.
- **Install models** - configure the model dropdown in the Tasks tab.
- **Permissions** - control what the agent may do at runtime (create PRs, issues, comments).
- **Workflow** - set the per-run job timeout (default 25 minutes).
- **Plugins** - toggle optional [infer-action](https://github.com/inference-gateway/infer-action) plugins.
- **Tab recording** - set the recording cap under the **Orchestrator** tab (see [Tab recording](#tab-recording)).
- **Self-hosted GPU models** - provision a [RunPod](https://runpod.io) GPU running llama.cpp from the extension popup.

## CLI bridge protocol

The [Inference Gateway CLI](/cli/) can drive **your real browser** through OpenTask instead of a Playwright-launched one, and mirror the chat conversation into the extension sidepanel. The bridge itself works on every build. The side-panel chat and the [Install workflow](#usage) flow that streams through it are Chrome and Edge only, because Firefox and Safari have no side panel. The rest of this page is the wire contract the extension implements.

> **Note:** Every frame is a single JSON text message with a `type` discriminator. Unknown `type` values are ignored on both sides, so the protocol is forward-compatible by contract.

### Connecting to the daemon

The extension connects to [`infer daemon`](/cli/#daemon) - the one hub that also serves the [desktop app](/desktop/) and the messaging channels. The daemon is the only process that binds the extension port, so there is no host to pick and no port to hand back and forth: whether you chat in the terminal or in the desktop app, the browser is driven through the same connection.

1. Start the daemon (or the desktop app, which starts it for you):

   ```bash
   infer daemon
   ```

2. Enable the browser backend. The daemon's AG-UI binding listens whenever `daemon.binding.enabled` is set in `~/.infer/daemon.yaml`, or whenever `browser_use.enabled` is `true` with `backend: extension` - but the **extension relay** attaches only in the second case, so the extension needs `backend: extension` even if the binding is already up for the desktop app.

3. Read the **port** and **token** from `~/.infer/browser_use.yaml` (the desktop app shows both with **Copy** buttons under **Settings -> General -> Browser Use**). `daemon.binding.port` and `daemon.binding.token` override them when set:

   ```yaml
   # ~/.infer/browser_use.yaml
   enabled: true
   backend: extension
   extension:
     port: 52789
     token: <shared secret; infer init seeds one>
   ```

4. Paste both into the extension options, under **Orchestrator -> CLI Bridge**.

5. Connect. On Chrome and Edge, open the side panel and click **Connect**. On Firefox and Safari there is no Connect button - the bridge dials the daemon on its own as soon as the shared token is saved, so saving the token is the last step.

On Chrome and Edge the panel then lists the daemon's threads - a thread is a project directory plus a conversation - and shows the live stream of whichever one you open. A standalone `infer chat` or `infer headless` with `backend: extension` reaches the browser as another daemon client (`client: "browser"` in the handshake) and starts `infer daemon` itself on the first browser call when none is running. The daemon needs the port to be free - if another process holds it, the daemon's boot fails with the port named rather than retrying.

### Configuring the bridge by enterprise policy

On an [agent's computer](/desktop/#agent-computers) nobody is there to open the options page and paste a port and a token, so the bridge reads its settings from **enterprise policy** and connects without a click. Firefox fills them from `policies.json`:

```json
{
  "policies": {
    "3rdparty": {
      "Extensions": {
        "opentask@inference-gateway.github.io": {
          "bridge-port": "52790",
          "bridge-token": "<hex>",
          "bridge-project-dir": "/workspace"
        }
      }
    }
  }
}
```

Chrome and Chromium read the same three keys from `3rdparty.extensions` under their managed-policies directory. That is how [the computer image](/cli/#the-browser-on-a-computer) pairs its Chromium - its entrypoint writes `/etc/chromium/policies/managed/opentask.json` with a fresh token at every boot.

- Each setting is resolved **locally first, then from policy**, so a value you saved in the options page wins and a blank one falls through to the policy. A missing managed area reads as unset.
- A browser configured **by policy dials the daemon on its own**, side panel or not, and the redial alarm keeps it connected. A browser configured locally behaves as before: Chrome and Edge wait for **Connect**, Firefox and Safari dial as soon as the token is saved.
- A policy change is picked up without a restart of the extension.

The port must be one the daemon actually serves the extension on. In a pod the operator's binding requires client certificates, which an extension cannot present, so the daemon serves the extension on a separate [plain loopback port](/cli/#starting-the-daemon) - `52790` above, with the binding still on `52789`. Available from opentask **v1.19.0**.

### Transport

- The daemon listens on `ws://127.0.0.1:<port>/ws` (default port `52789`, `daemon.yaml` -> `binding.port`, falling back to `browser_use.yaml` -> `extension.port`). The extension dials in, because MV3 service workers cannot listen.
- Auth is a shared token (`binding.token` in `daemon.yaml`, falling back to `extension.token` in `browser_use.yaml`, copied into the extension options). Browser WebSocket clients cannot set headers, so the token rides in the first message.
- One extension connection at a time. A newly authenticated connection replaces the previous one (service workers restart at will). The daemon sends WebSocket pings every ~20s to keep the service worker alive.
- Only `chrome-extension://`, `moz-extension://`, `safari-web-extension://` (or absent) `Origin` headers are accepted.
- Connects, disconnects and routing errors land in the [daemon log](/cli/#the-daemon-log).

### Handshake

Extension -> daemon, first frame, within 5 seconds of connecting:

```json
{
  "type": "browser_hello",
  "token": "<shared secret>",
  "client": "extension",
  "extension_version": "1.9.2"
}
```

Daemon -> extension on success (on failure the socket is closed):

```json
{ "type": "browser_hello_ack" }
```

- `client` tells the daemon which kind of client this is (`extension` here, `desktop` for the app, `browser` for a CLI process that only needs the browser). An absent or unknown value counts as `extension`. One extension connection is kept, any number of `desktop` and `browser` ones.
- Any valid-token hello is accepted.
- `extension_version` is not interpreted by the daemon - it is carried along for diagnostics. The relay logs it when the extension attaches and again when it detaches, in the [daemon log](/cli/#the-daemon-log), so that file shows which build of the extension was talking and when it went away.
- Nothing is pushed automatically after the handshake - the panel asks for what it needs.

### Events

Past the handshake the socket carries the [shared event stream](/cli/#shared-event-stream): AG-UI events out with an uppercase `type`, app frames in with a lowercase `type`, both bare - there is no `chat_event` envelope and no dialect of its own. The same frames travel on a session worker's stdio, so the panel and the desktop app decode one vocabulary. The per-event reference is in the CLI's [`docs/ag-ui-output.md`](https://github.com/inference-gateway/cli/blob/main/docs/ag-ui-output.md).

The browser frames below are the part specific to this transport.

### Browser extension status

Daemon -> client, the state of the extension connection, sent to every client that is **not** the extension: once when the client connects, and again whenever the extension attaches or detaches. The frame a client gets on connect names the state at that moment, so a `desktop` or `browser` client's first frame is always a status one - it never has to probe the daemon to learn whether a browser is reachable.

```json
{
  "type": "browser_extension_status",
  "connected": true,
  "extension_version": "1.9.2",
  "protocol_version": 1
}
```

- `connected` - whether an extension is attached right now. While it is `false`, browser tool calls fail with `no browser extension connected on port <port>`.
- `extension_version` - the version the attached extension declared in its [handshake](#handshake). It travels only while an extension is attached, so a status frame with `connected: false` carries no version.
- `protocol_version` - this frame's own schema version. Clients gate on it to decide what they render or how they parse the frame.

There is deliberately **no** frame and no CUSTOM event for pausing or resuming browser use. A client that wants to interrupt the agent's browsing stops the run - the run ends with outcome `cancelled` - and continues with a new run on the same thread.

### Browser commands (daemon -> extension)

One shape, six actions. Only the fields relevant to the action are set. `timeout_ms` is the per-action budget the extension must enforce.

Every action except `tabs` acts only on the **controlled tab** - the tab the extension opened for the agent. The first `navigate` creates it and the other actions stick to it. There is deliberately no fallback to the user's focused tab, so a command sent before any `navigate` fails with `no controlled tab: navigate to a page first`.

```json
{"type": "browser_command", "id": "<uuid>", "action": "navigate",   "url": "https://example.com", "timeout_ms": 30000}
{"type": "browser_command", "id": "<uuid>", "action": "click",      "selector": "button.submit", "timeout_ms": 30000}
{"type": "browser_command", "id": "<uuid>", "action": "type",       "selector": "input[name=q]", "text": "hello", "press_enter": true, "timeout_ms": 30000}
{"type": "browser_command", "id": "<uuid>", "action": "read",       "selector": "", "timeout_ms": 30000}
{"type": "browser_command", "id": "<uuid>", "action": "screenshot", "timeout_ms": 30000}
{"type": "browser_command", "id": "<uuid>", "action": "tabs",       "timeout_ms": 30000}
```

- `navigate` - open the URL in the controlled tab, creating it when none exists. Only `http:` and `https:` URLs are accepted. Every other scheme (`file:`, `chrome:`, `data:`, `javascript:`, custom ones) is rejected with an error, which keeps model-driven navigation off local and privileged pages. The CLI's `BrowserNavigate` tool applies the same rule before the command is sent. The protocol has no tab id.
- `click` - `document.querySelector(selector).click()` semantics.
- `type` - replace the element's value with `text`, dispatch `input`/`change`, then a keyboard Enter when `press_enter` is true.
- `read` - `innerText` of the selector (an empty selector means `body`). Secrets must be redacted: the extension never returns the value of password, `current-password`/`new-password`/`one-time-code` autocomplete, or otherwise secret-looking inputs.
- `screenshot` - capture the visible controlled tab and return it base64-encoded in the result's `image` field.
- `tabs` - enumerate the open tabs and return them in the result's `tabs` array, flagging the active one. The action is opt-in. Until the user enables **List open tabs** under **Options -> Orchestrator -> CLI Bridge**, it fails with `the tabs action is off: enable "List open tabs" in Options -> Orchestrator -> CLI Bridge`.

Extension -> daemon, exactly one result per command id:

```json
{"type": "browser_result", "id": "<uuid>", "url": "https://example.com/", "title": "Example", "content": "...", "events": [], "error": ""}
{"type": "browser_result", "id": "<uuid>", "image": "<base64>", "image_mime_type": "image/png", "url": "...", "title": "..."}
{"type": "browser_result", "id": "<uuid>", "tabs": [{"index": 0, "url": "...", "title": "...", "active": true}]}
```

- `error != ""` means the command failed. Other fields may be empty.
- `content` is only meaningful for `read`, `image`/`image_mime_type` for `screenshot`, `tabs` for `tabs`. `events` carries optional browser-initiated notices (console lines and similar) and may always be empty.
- `url`/`title` reflect the controlled tab after the action.

One browser serves everyone, so the daemon serializes every command it receives - from its session workers, from the desktop app and from `browser` clients - and returns each answer to whoever asked, by `id`. A `browser_command` a `desktop` or `browser` client posts on the socket is answered only on that connection. A standalone [`infer headless --serve`](/cli/#serve-worker---serve) worker binds no port either: it writes the same `browser_command` line on **stdout** and waits for the matching `browser_result` line on **stdin**, so whoever owns the subprocess relays both frames to the extension. When no extension is connected the browser tools fail with `no browser extension connected on port <port>`, and every client learns about it from the [`browser_extension_status`](#browser-extension-status) frame.

### Threads, conversations and resume

The panel drives which thread it shows. The daemon does **not** auto-send a snapshot on connect - the panel lists and resumes conversations explicitly, scoped to a project directory.

Extension -> daemon, list the stored conversations (the same ones `infer` resumes from, under `~/.infer/projects/<project-slug>/conversations/` with the default JSONL backend):

```json
{ "type": "list_conversations", "project_dir": "/home/me/code/my-app" }
```

Daemon -> extension, newest-first (sorted by `updated_at` descending):

```json
{
  "type": "conversations",
  "conversations": [
    {
      "id": "<uuid>",
      "title": "...",
      "updated_at": "2026-08-16T12:00:00Z",
      "message_count": 12
    }
  ]
}
```

- `title` is the conversation's title (an auto-derived first-message preview until a better one is generated), `updated_at` is RFC 3339, and `message_count` is the number of stored messages.
- The array is empty when the daemon runs without conversation persistence (`storage.enabled: false`).

Extension -> daemon, open a thread on one of them (`new_session` starts a fresh conversation in the same shape, and both take the thread options - model, agent mode, prompt overrides, sandbox directories, max turns, and an `agent` name to open the thread as one of the project's [Markdown agents](/cli/#opening-a-thread-as-a-named-agent)):

```json
{ "type": "resume_conversation", "project_dir": "/home/me/code/my-app", "id": "<uuid>" }
```

Daemon -> extension, the thread's history as an [AG-UI](https://docs.ag-ui.com/) event rather than a bespoke snapshot frame:

```json
{ "type": "MESSAGES_SNAPSHOT", "messages": [{ "role": "user", "content": "..." }] }
```

When the conversation made model requests, a `STATE_DELTA` follows the snapshot at once with the session's totals, so a client's meters show them before the next run. It patches the same two state keys a run patches - `usage`, the cumulative token list, and `sessionStats`, the tool calls, cost and context window `RUN_FINISHED.result` also carries - and a fresh conversation sends none:

```json
{
  "type": "STATE_DELTA",
  "delta": [
    {
      "op": "add",
      "path": "/sessionStats",
      "value": { "totalToolCalls": 7, "cost": 0.0412, "contextWindow": 128000 }
    },
    {
      "op": "add",
      "path": "/usage",
      "value": [
        {
          "model": "openai/gpt-4o",
          "inputTokens": 4821,
          "outputTokens": 310,
          "cachedInputTokens": 3100
        }
      ]
    }
  ]
}
```

- An unknown or empty `id` is ignored and no snapshot is sent.
- A client that rebuilds its view from the `MESSAGES_SNAPSHOT` must keep or re-apply the state delta afterwards, since it arrives right behind the snapshot.
- After the snapshot the thread's live events arrive on the same socket. Each turn is one run, `RUN_STARTED` through `RUN_FINISHED` or `RUN_ERROR`, so the panel reads busy state off the run instead of guessing from message and tool events.

Extension -> daemon, to send a user message into the thread (queued if the agent is busy, exactly like typing in the TUI):

```json
{ "type": "user_message", "content": "please also check the docs page" }
```

Extension -> daemon, to stop the turn currently streaming (same as `esc` in the TUI - a no-op when nothing is running):

```json
{ "type": "interrupt" }
```

A stopped turn - from the panel or from the terminal (`esc`/Ctrl+C) - ends with `RUN_FINISHED` carrying outcome `cancelled`, which is how the panel clears its working state even when the cancel happened mid tool call.

### Skills

The panel offers a `/` autocomplete of the agent's [skills](/cli/#skills). It asks the daemon for the merged, scope-tagged list the CLI already resolves (project, `.agents`, user, plugin, catalog), so the menu mirrors what the TUI offers.

Extension -> daemon, list the available skills for a project:

```json
{ "type": "list_skills", "project_dir": "/home/me/code/my-app" }
```

Daemon -> extension, the discovered skills (empty when skills are unavailable):

```json
{
  "type": "skills",
  "skills": [{ "name": "tmux", "description": "...", "scope": "user" }]
}
```

- `name` is the qualified skill name (`pluginName:skillName` for plugin skills).
- `scope` is one of `project`, `agents`, `user`, `plugin`, `catalog`. Name conflicts are already resolved by precedence, so each name appears once. Unknown scopes are ignored by the extension.

### Shortcuts

The same `/` menu can also offer the [shortcut registry](/cli/#shortcuts) the chat TUI lists - the built-in commands and the [custom shortcuts](/cli/#custom-shortcuts) defined in YAML.

Client -> daemon, list a project's shortcuts (`project_dir` is optional - without it the daemon uses its own working directory):

```json
{ "type": "list_shortcuts", "project_dir": "/home/me/code/my-app" }
```

Daemon -> client, the registry, sorted by name:

```json
{
  "type": "shortcuts",
  "shortcuts": [
    {
      "name": "clear",
      "description": "Clear the conversation",
      "usage": "/clear",
      "kind": "command"
    }
  ]
}
```

- `name` has no leading `/`.
- `kind` is `command` for a built-in and `shortcut` for a custom shortcut.
- Skills stay on [`list_skills`](#skills). A client merges the two lists itself, and on a name clash the registry entry wins, as in the TUI.

The frame only lists. The worker does not run a `/<name>` it receives in a `run_agent_input` message, so a client runs what it offers: a snippet shortcut through a `completion_request`, anything else through its own command surface.

### GitHub issue references

A client can offer the same `#` issue autocomplete as the [chat TUI](/cli/#github-issue-references). It asks the daemon for the project's issues and sends the chosen `#N` token in the message like any other text.

Client -> daemon, list a project's issues (`project_dir` is optional - without it the daemon uses its own working directory):

```json
{ "type": "list_issues", "project_dir": "/home/me/code/my-app" }
```

Daemon -> client, the recent open issues, newest first:

```json
{
  "type": "issues",
  "issues": [{ "number": 57, "title": "Fix the flaky test", "state": "OPEN" }]
}
```

- `issues` is empty when the [`gh` CLI](/cli/#github-operations) is missing, the directory is not a git repository, or `gh` is not authenticated - the autocomplete simply offers nothing, there is no error frame.

A `#N` token in a `run_agent_input` (or `user_message`) text part is expanded by the worker into that issue's title, body and most recent comments **before the run starts**, so the client sends the short token and the agent sees the full issue.

- A token counts when it starts the text or follows whitespace, so `abc#1` and `#` alone are left alone.
- At most **10 distinct issues** are expanded per message.
- A token whose fetch fails, or one past that cap, stays in the message as the raw `#N`.

### Project file references

A client can offer the same `@` file autocomplete as the chat TUI's input. It asks the daemon for the project's files and sends the chosen `@<path>` token in the message like any other text.

Client -> daemon, list a project's files (`project_dir` is optional - without it the daemon uses its own working directory):

```json
{ "type": "list_files", "project_dir": "/home/me/code/my-app" }
```

Daemon -> client, the files the worker offers for expansion:

```json
{
  "type": "files",
  "files": ["cmd/infer/main.go", "README.md", "~/.infer/config.yaml"]
}
```

- Paths are relative to the worker's project dir, followed by the user's `~/.infer` files as `~/.infer/<path>`. Each one is usable as-is after an `@`.
- Hidden files, ignored directories and files beyond the expansion size limits are left out, as in the TUI's menu.
- `files` is empty when the project dir cannot be walked - the autocomplete simply offers nothing, there is no error frame.

An `@<path>` token in a `run_agent_input` (or `user_message`) text part is expanded by the worker **before the run starts**, so the client sends the short token and the agent sees the file:

- A text file is inlined as a fenced block.
- A Markdown file contributes its `## Summary` section when it has one, and is inlined in full otherwise.
- An image becomes a note naming its path, so the agent knows which file to look at.
- A path that does not resolve to a readable file within the size limits stays in the message as the raw token.

### Background jobs

A worker's shells, subagents, recordings and A2A tasks live in that worker, so a client lists and stops them there. These are the frames behind the chat TUI's [`/tasks` view](/cli/#tasks-view). They answer for the worker they reach, so a client follows the session first.

Client -> daemon, list the jobs (`project_dir` is optional, `id` names the conversation):

```json
{ "type": "list_tasks", "project_dir": "/home/me/code/my-app", "id": "<conversation id>" }
```

Daemon -> client, the running and recently finished jobs:

```json
{
  "type": "tasks",
  "tasks": [
    {
      "id": "shell-1",
      "kind": "shell",
      "label": "shell-1",
      "detail": "go build ./...",
      "status": "running",
      "started_at": "2026-11-06T10:00:00Z"
    }
  ]
}
```

- `status` is `running`, `completed` or `failed`. A cancelled shell shows as `failed`.
- A finished job also has `completed_at` and `output`. A subagent has its `session_id`, and `stats` once it ends.

Client -> daemon, stop a job. The job goes in `task_id`, since `id` names the conversation:

```json
{
  "type": "cancel_task",
  "project_dir": "/home/me/code/my-app",
  "id": "<conversation id>",
  "task_id": "shell-1"
}
```

Daemon -> client, once the job was told to stop:

```json
{ "type": "task_cancelled", "task_id": "shell-1" }
```

- `error` replaces the acknowledgement and says why the job could not be stopped.
- The job ends a moment later, so a client lists the jobs again to see it finished.

### Artifacts (generated images)

Chat text can reference files the agent saved under the artifacts dir (`~/.infer/projects/<project-slug>/artifacts/<...>`, for example `ImageGeneration` output). An MV3 extension cannot load a local file path in `<img>`, so the extension rewrites a markdown image whose URL contains `/.infer/projects/<project-slug>/artifacts/<relative-path>` - tilde-prefixed or spelled out as an absolute home-directory path - onto a per-project HTTP route on the bridge and renders it inline in the panel:

```text
GET http://127.0.0.1:<port>/artifacts/<project-slug>/<relative-path>
```

The daemon serves the file read-only from that project's artifacts dir, over the same loopback listener as the AG-UI binding. Because the slug is part of the route, one daemon serving many projects still resolves the right directory.

The route is unauthenticated - a browser `<img>` tag cannot send the bearer token - so it is confined in two ways instead: it listens only on loopback, and it answers only from inside `~/.infer/projects/<project-slug>/artifacts/`. A slug that is not a single local path segment, a relative path that escapes the artifacts dir, a missing file, and a directory all answer 404.

Listing one session's artifacts, or reading one over the socket rather than this route, is [session artifacts](#session-artifacts).

### Session artifacts

A client can also list the files one **session** saved under its artifacts dir (`~/.infer/projects/<project-slug>/artifacts/<conversation id>/`) and read one of them. These are the frames behind the chat TUI's [`/artifacts` view](/cli/#browsing-the-sessions-artifacts).

Client -> daemon, list them:

```json
{ "type": "list_artifacts", "project_dir": "/home/me/code/my-app", "id": "<conversation id>" }
```

Daemon -> client, newest-first (sorted by `modified_at` descending):

```json
{
  "type": "artifacts",
  "id": "<conversation id>",
  "artifacts": [
    { "name": "20261028-202514.mp4", "size": 60416, "modified_at": "2026-10-28T20:25:18Z" }
  ]
}
```

Client -> daemon, read one of them:

```json
{
  "type": "read_artifact",
  "project_dir": "/home/me/code/my-app",
  "id": "<conversation id>",
  "name": "20261028-202514.mp4"
}
```

Daemon -> client, the whole file in base64:

```json
{
  "type": "artifact",
  "id": "<conversation id>",
  "name": "20261028-202514.mp4",
  "data": "<base64>"
}
```

- Both run on the worker of the workspace that **owns the session**, so a [teleported](/cli/#workspace-lifecycle-and-cleanup) session lists and reads the artifacts in its pod. The daemon relays them there like any other [project-scoped request](/cli/#shared-event-stream), resuming a suspended `Orchestrator` on the way, and an unreachable owner answers `RUN_ERROR` without a `runId`.
- Only the files **directly under** the session's artifacts dir are listed or read. `name` is one file name, so a path, `..` or an empty name is refused, and a session that saved nothing yet lists as empty.
- `data` carries the file in **one frame, capped at 64 MiB**, the binding's frame limit. A larger file answers with `error` naming its size instead.
- `error` replaces the payload on both replies when the directory cannot be read, the name is refused or the file is missing.

Files cross the binding in both directions through two folders the CLI owns on the computer the session runs on. Both are created on first use and kept apart from the person's own downloads:

- `~/.infer/artifacts/downloads/` - files a client pushed onto the computer with `write_download` below.
- `~/.infer/artifacts/uploads/` - files the agent, or a person at the computer, stages for clients to pull. `list_artifacts` lists them next to the session's own artifacts, and `read_artifact` reads one by name when the session's artifacts dir has no file of that name. So an agent can hand a file over without saving it as a session artifact.

Client -> daemon, write a file into the computer's downloads folder. This is what the [desktop app](/desktop/) sends when a file is dropped onto an agent's computer tile:

```json
{
  "type": "write_download",
  "project_dir": "/home/me/code/my-app",
  "id": "<conversation id>",
  "name": "report.pdf",
  "data": "<base64>"
}
```

Daemon -> client, where the file landed:

```json
{
  "type": "download_written",
  "id": "<conversation id>",
  "name": "report.pdf",
  "path": "/home/agent/.infer/artifacts/downloads/report.pdf",
  "size": 60416
}
```

- It runs on the worker of the workspace that **owns the session** and is relayed like `read_artifact`, as a [project-scoped request](/cli/#shared-event-stream). A teleported session takes the file in its pod, and an unreachable owner answers `RUN_ERROR` without a `runId`.
- `name` is one file name, so a path, `..` or an empty name is refused. A name already taken gets a `-2`, `-3`, ... suffix before its extension instead of overwriting, and the reply's `name` and `path` say where the file landed.
- `data` carries the whole file in one frame, capped at the daemon's [`max_download_mb`](/cli/#workspace-lifecycle-and-cleanup) (default `10`). The daemon the client talks to refuses a larger file with `error` naming its size and the cap before relaying it, and the owning workspace checks its own cap again. Every inbound frame is also capped at 64 MB, so a `max_download_mb` above 48 is cut by that limit.
- `error` replaces `path` and `size` when the name is refused, the file is over the cap or the folder cannot be written.

### Conversation rewind

A client can send an earlier prompt again: the worker drops that prompt and everything after it from the conversation, then runs the prompt as a new turn. This is what the [desktop app's **Resend prompt** button](/desktop/#resending-a-prompt) uses.

Client -> daemon, name the prompt by its text:

```json
{
  "type": "rewind_conversation",
  "project_dir": "/abs/path/to/project",
  "id": "<conversation id>",
  "content": "<the prompt's text>",
  "occurrence": 1
}
```

Daemon -> client, the conversation as it is after the deletion:

```json
{ "type": "conversation_rewound", "id": "<conversation id>", "messages": [] }
```

Daemon -> client, when the worker refused:

```json
{
  "type": "conversation_rewound",
  "id": "<conversation id>",
  "messages": null,
  "error": "the conversation has no such prompt"
}
```

- The deletion is **permanent** and has no confirmation step, the same as the chat TUI's restore.
- `occurrence` counts the times the user sent that exact text, from the newest. `1`, or no `occurrence` at all, is the last time.
- The frame runs **only on the session its `project_dir` and `id` name**. A session that is not open answers `RUN_ERROR`.
- A worker that is **running a turn, or has one queued, refuses** and leaves the conversation as it was. So does one whose conversation has no such prompt. `error` says which it was and `messages` is `null`.
- A prompt sent with an [`@file` reference](#project-file-references) cannot be resent until the chat is reopened, because the worker stores the expanded text rather than the token. Nothing is deleted in that case.

### A2A peer endpoint

A **peer daemon** can carry the daemon-to-daemon teleport vocabulary over A2A JSON-RPC instead of the WebSocket, which is what a [workspace entry](/cli/#workspace-kinds) with `protocol: a2a` dials. The binding serves it at `POST /a2a` on the same listener, behind the same auth as the socket - the bearer token, or a client certificate the listener verified - and the frames themselves are unchanged. Extension and desktop clients keep using the WebSocket.

- `GET /a2a` is the agent card of the peer endpoint, naming its version and the facts the handshake ack declares.
- `message/stream` binds one exchange: the reply is a server-sent events stream whose first event announces the host (workspace, version, storage id, the ack's facts) and whose further events each carry one frame as a text part of an A2A message. The stream stays open for the life of the exchange.
- `message/send` puts one frame on the exchange its `contextId` names and answers with a completed task. Frames produced in response ride the stream, never the reply.

A dial into an endpoint that serves nothing over A2A fails before the exchange can carry anything, so a workspace that cannot serve its chosen protocol fails a teleport at the provisioning stage, before anything is created.

### Tool approvals

Approvals use the one contract every client shares, keyed by `tool_call_id`. The daemon sends a CUSTOM `approval_request` to each client of the thread, the extension shows Approve/Deny, and the decision goes back as an app frame. The same decision can still be made in the terminal or in the desktop app - whichever answers first wins, and the others get `approval_resolved` for the same id.

Daemon -> extension, one per pending tool call:

```json
{
  "type": "CUSTOM",
  "name": "approval_request",
  "value": {
    "tool_call_id": "call-1",
    "tool_name": "Bash",
    "tool_args": "{\"command\":\"ls\"}"
  }
}
```

- `tool_args` is the raw tool-call arguments JSON string and may be empty.

Extension -> daemon, the user's decision:

```json
{ "type": "approval_response", "tool_call_id": "call-1", "approved": true, "scope": "once" }
```

- `approved` is the decision. A missing or unparsable frame is ignored, so a rejection has to say so explicitly.
- `scope` widens the decision beyond this single call when the client offers it.

Daemon -> the thread's other clients, when the request is no longer pending:

```json
{ "type": "CUSTOM", "name": "approval_resolved", "value": { "tool_call_id": "call-1" } }
```

- A `tool_call_id` the extension does not recognize (already cleared, or never seen) is ignored. Duplicate `approval_resolved` events for the same id are fine.
- An `approval_response` for an unknown or already-answered `tool_call_id` is ignored by the daemon.

### Frame reference

Browser and session frames specific to this transport. The AG-UI and CUSTOM events both directions share are listed under [shared event stream](/cli/#shared-event-stream).

| Frame                                 | Direction        | Purpose                                                                                                                      |
| ------------------------------------- | ---------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `browser_hello`                       | ext -> daemon    | Handshake with the shared token, `client`, `extension_version`                                                               |
| `browser_hello_ack`                   | daemon -> ext    | Handshake accepted                                                                                                           |
| `browser_command`                     | daemon -> ext    | Navigate, click, type, read, screenshot, tabs                                                                                |
| `browser_result`                      | ext -> daemon    | One result per command id                                                                                                    |
| `browser_extension_status`            | daemon -> client | `connected`, `extension_version`, `protocol_version` of the extension connection                                             |
| `list_conversations`                  | ext -> daemon    | Ask for a project's stored conversations                                                                                     |
| `conversations`                       | daemon -> ext    | Conversation list, newest-first                                                                                              |
| `new_session` / `resume_conversation` | ext -> daemon    | Open a thread, answered with `MESSAGES_SNAPSHOT`, then a `STATE_DELTA` on `usage` and `sessionStats` after any model request |
| `user_message`                        | ext -> daemon    | Send a user message into the thread                                                                                          |
| `interrupt`                           | ext -> daemon    | Stop the turn currently streaming                                                                                            |
| `approval_response`                   | ext -> daemon    | Approve or reject a pending tool call                                                                                        |
| `list_skills`                         | ext -> daemon    | Ask for a project's available skills                                                                                         |
| `skills`                              | daemon -> ext    | Skill list with `name`, `description`, `scope`                                                                               |
| `list_shortcuts`                      | client -> daemon | Ask for a project's shortcut registry                                                                                        |
| `shortcuts`                           | daemon -> client | Shortcut list with `name`, `description`, `usage`, `kind`, sorted by name                                                    |
| `list_issues`                         | client -> daemon | Ask for a project's recent open issues                                                                                       |
| `issues`                              | daemon -> client | Issue list with `number`, `title`, `state`, newest first                                                                     |
| `list_files`                          | client -> daemon | Ask for a project's files, for the `@` autocomplete                                                                          |
| `files`                               | daemon -> client | File path list, project-relative then `~/.infer/<path>`                                                                      |
| `list_tasks`                          | client -> daemon | Ask for a session's running and recently finished background jobs                                                            |
| `tasks`                               | daemon -> client | Job list with `id`, `kind`, `label`, `detail`, `status`, `started_at`                                                        |
| `cancel_task`                         | client -> daemon | Stop one background job, named in `task_id`                                                                                  |
| `task_cancelled`                      | daemon -> client | The job was told to stop, or `error` says why it could not be                                                                |
| `list_artifacts`                      | client -> daemon | Ask for a session's artifacts and the computer's uploads, newest-first                                                       |
| `artifacts`                           | daemon -> client | Artifact list with `name`, `size`, `modified_at`                                                                             |
| `read_artifact`                       | client -> daemon | Read one artifact of a session by file name                                                                                  |
| `artifact`                            | daemon -> client | The artifact's bytes in base64, capped at 64 MiB                                                                             |
| `write_download`                      | client -> daemon | Push a file into the session computer's `~/.infer/artifacts/downloads/`                                                      |
| `download_written`                    | daemon -> client | The file's final `name`, `path` and `size`, or `error`                                                                       |
| `rewind_conversation`                 | client -> daemon | Drop a prompt and everything after it, named by `content` and `occurrence`                                                   |
| `conversation_rewound`                | daemon -> client | The conversation after the deletion, or `error` with `messages` as `null`                                                    |

## Related

- [CLI daemon](/cli/#daemon) - the hub on the other end of the socket
- [Desktop App](/desktop/#browser-use-opentask-extension) - the other daemon client, enabled from Settings
- [Skills Catalog](/skills/) - the skills registry OpenTask discovers
- [CLI Skills](/cli/#skills) - using skills from the Inference Gateway CLI
- [Repository](https://github.com/inference-gateway/opentask) - source, issues, and releases
