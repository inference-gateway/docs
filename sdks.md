---
title: SDKs
description: Official Inference Gateway SDKs for Python, TypeScript, Go, and Rust. Quick-start examples for chat completions, streaming, tool calls, and vision input across every supported language.
---

# Software Development Kits (SDKs)

Inference Gateway ships official SDKs for Python, TypeScript, Go, and Rust. Each one wraps the gateway's OpenAI-compatible REST API behind typed clients, handles streaming over Server-Sent Events, and exposes the same provider-agnostic surface (chat, tool calls, vision, MCP).

This page is a per-language quick reference. For the canonical REST contract see the [API Reference](/api-reference/). For Model Context Protocol setup see [MCP Integration](/mcp/). For Agent-to-Agent endpoints see [A2A Integration](/a2a/).

## Picking an SDK

All four SDKs target the same gateway endpoints, so the choice is driven by your runtime, not by feature parity. The matrix below tracks which language-level helpers are exposed today.

| Capability             | Python | TypeScript | Go  | Rust |
| ---------------------- | ------ | ---------- | --- | ---- |
| Chat completions       | Yes    | Yes        | Yes | Yes  |
| Streaming (SSE)        | Yes    | Yes        | Yes | Yes  |
| Tool / function calls  | Yes    | Yes        | Yes | Yes  |
| Vision (image input)   | Yes    | Yes        | Yes | Yes  |
| MCP JSON-RPC client    | Yes    | Yes        | Yes | Yes  |
| Reasoning content      | Yes    | Yes        | Yes | Yes  |
| Proxy passthrough      | Yes    | Yes        | No  | No   |
| Built-in retry/backoff | No     | No         | Yes | No   |
| A2A JSON-RPC client    | No     | No         | No  | No   |

A2A is a gateway-side capability today and is consumed via raw HTTP / JSON-RPC against the gateway's `/a2a/*` endpoints rather than a typed SDK surface. See the [A2A page](/a2a/) for the wire format.

MCP tools are managed server-side. The SDKs surface tool-call deltas during streaming, so you do not need to ship per-tool client glue, and they wrap the gateway's own MCP endpoint - discovery is the `tools/list` method of [`POST /mcp`](/api-reference/#mcp-server-json-rpc), not a REST listing. Set `MCP_ENABLED=true` and `MCP_EXPOSE=true` on the gateway to expose that endpoint.

Reasoning content is emitted by reasoning-capable models rather than toggled by a dedicated flag: every SDK surfaces `reasoning` and `reasoning_content` on the streaming delta, and the TypeScript SDK adds an `onReasoning` callback. The shared `reasoning_format` request field (`raw` or `parsed`) controls whether think-tags stay inline or are split into `reasoning_content`.

## Supported providers

All four SDKs target the same gateway, so they share a single provider set. Route to a provider either by prefixing the model with its id - for example `nvidia/meta/llama-3.1-8b-instruct` - or, on `list_models`/`proxy`, by passing the id through your SDK's `Provider` enum (the Python SDK also accepts a plain string). The gateway routes to:

<!-- GENERATED:sdks-provider-list START (do not edit - run: task generate) -->

`openai`, `deepseek`, `anthropic`, `cohere`, `groq`, `cloudflare`, `ollama_cloud`, `ollama`, `llamacpp`, `google`, `mistral`, `minimax`, `moonshot`, `nvidia`, `zai`, `webwright`, `greenpt`, `martllm`, `nexroute`, `elevenlabs`, and `mirelo`.

<!-- GENERATED:sdks-provider-list END (do not edit - run: task generate) -->

The `nvidia` provider reaches the Nvidia Nim catalog at `https://integrate.api.nvidia.com/v1` (Nemotron, Llama, DeepSeek, Mistral, and Qwen) with bearer-token auth. See [Supported Providers](/supported-providers/) for auth modes, default URLs, and vision-capable models, and [Configuration](/configuration/) for the matching `*_API_KEY` and `*_API_URL` variables.

## Python

The Python SDK targets Python 3.12+, uses Pydantic models for validation, and ships with both a `requests` and an `httpx` backend.

- Package: [`inference-gateway`](https://pypi.org/project/inference-gateway/) (latest: `0.30.0`)
- Repository: [inference-gateway/python-sdk](https://github.com/inference-gateway/python-sdk)
- Examples: [python-sdk/examples](https://github.com/inference-gateway/python-sdk/tree/main/examples)

```bash
pip install inference-gateway
```

### Chat completion

```python
from inference_gateway import InferenceGatewayClient, Message

client = InferenceGatewayClient('http://localhost:8080/v1')

response = client.create_chat_completion(
    model='deepseek/deepseek-v4-flash',
    messages=[
        Message(role='system', content='You are a helpful assistant.'),
        Message(role='user', content='What is Python?'),
    ],
)

print(response.choices[0].message.content.root)
```

### Streaming

`create_chat_completion_stream` yields `SSEvent` objects. Decode `chunk.data` with `json.loads` and read the deltas from the resulting dict.

```python
import json
from inference_gateway import InferenceGatewayClient, Message

client = InferenceGatewayClient('http://localhost:8080/v1')

for chunk in client.create_chat_completion_stream(
    model='deepseek/deepseek-v4-flash',
    messages=[Message(role='user', content='Tell me a story.')],
):
    if not chunk.data:
        continue
    data = json.loads(chunk.data)
    for choice in data.get('choices', []):
        content = choice['delta'].get('content')
        if content:
            print(content, end='', flush=True)
```

::: tip Read stream chunks as plain JSON
Avoid validating each chunk with `CreateChatCompletionStreamResponse.model_validate`. That generated model currently rejects standard OpenAI-format chunks - a `null` `finish_reason`, or a delta without `role` or `content` - so the loop would raise or print nothing on a normal stream.
:::

### Tool calls

```python
from inference_gateway import InferenceGatewayClient, Message
from inference_gateway.models import ChatCompletionTool, FunctionObject, FunctionParameters

client = InferenceGatewayClient('http://localhost:8080/v1')

tools = [
    ChatCompletionTool(
        type='function',
        function=FunctionObject(
            name='get_current_weather',
            description='Get the current weather in a given location',
            parameters=FunctionParameters(
                type='object',
                properties={
                    'location': {
                        'type': 'string',
                        'description': 'The city and state, e.g. San Francisco, CA',
                    },
                    'unit': {
                        'type': 'string',
                        'enum': ['celsius', 'fahrenheit'],
                    },
                },
                required=['location'],
            ),
        ),
    ),
]

response = client.create_chat_completion(
    model='deepseek/deepseek-v4-flash',
    messages=[Message(role='user', content='What is the weather in New York?')],
    tools=tools,
)

for tool_call in response.choices[0].message.tool_calls or []:
    print(tool_call.function.name, tool_call.function.arguments)
```

### Request parameters

`create_chat_completion` and `create_chat_completion_stream` require only `model` and `messages`. Every other field of the OpenAI-compatible chat-completion request - sampling controls, penalties, structured outputs, tool choice, and so on - is optional and passed as a keyword argument. These keyword arguments map one-to-one onto the fields of `CreateChatCompletionRequest`, which the client validates before sending.

The SDK forwards only the parameters you set explicitly. Unset spec defaults (`temperature=1`, `top_p=1`, `n=1`, `parallel_tool_calls=True`, and so on) are never added to the request body, so a bare call ships just `model`, `messages`, and `stream`.

```python
from inference_gateway import InferenceGatewayClient, Message

client = InferenceGatewayClient('http://localhost:8080/v1')

response = client.create_chat_completion(
    model='openai/gpt-4o',
    messages=[Message(role='user', content='Summarize the CAP theorem.')],
    temperature=0.7,           # 0-2, default 1
    top_p=0.9,                 # 0-1, default 1
    n=1,                       # 1-128 choices, default 1
    max_completion_tokens=512, # upper bound incl. reasoning tokens
    frequency_penalty=0.0,     # -2..2, default 0
    presence_penalty=0.0,      # -2..2, default 0
    seed=42,                   # best-effort determinism
    user='user-123',           # end-user identifier
    reasoning_effort='low',    # none | minimal | low | medium | high | xhigh | max
)
```

Values are validated against `CreateChatCompletionRequest` before the request goes out, so an out-of-range argument (for example `temperature=3`) raises `InferenceGatewayValidationError` rather than reaching the gateway. The same keyword arguments work on `create_chat_completion_stream`.

The full set of optional request fields:

| Parameter               | Python value         | Values                                                           | Notes                                        |
| ----------------------- | -------------------- | ---------------------------------------------------------------- | -------------------------------------------- |
| `temperature`           | `float`              | `0`-`2` (default `1`)                                            | Higher is more random. Tune this or `top_p`  |
| `top_p`                 | `float`              | `0`-`1` (default `1`)                                            | Nucleus sampling mass                        |
| `n`                     | `int`                | `1`-`128` (default `1`)                                          | Number of choices to generate                |
| `stop`                  | `str` or `list[str]` | string or up to 4 strings                                        | See below                                    |
| `frequency_penalty`     | `float`              | `-2`-`2` (default `0`)                                           | Penalize tokens by existing frequency        |
| `presence_penalty`      | `float`              | `-2`-`2` (default `0`)                                           | Penalize tokens that already appeared        |
| `seed`                  | `int`                | any integer                                                      | Best-effort deterministic sampling           |
| `logprobs`              | `bool`               | default `False`                                                  | Return log probabilities of output tokens    |
| `top_logprobs`          | `int`                | `0`-`20`                                                         | Requires `logprobs=True`                     |
| `logit_bias`            | `dict[str, int]`     | bias `-100`-`100`                                                | Maps token ID to a sampling bias             |
| `response_format`       | `dict`               | text / json_object / json_schema                                 | See below                                    |
| `tool_choice`           | `str` or `dict`      | `none` / `auto` / `required` / named                             | See below                                    |
| `parallel_tool_calls`   | `bool`               | default `True`                                                   | Allow parallel function calls during tools   |
| `reasoning_effort`      | `str`                | `none` / `minimal` / `low` / `medium` / `high` / `xhigh` / `max` | Reasoning models only, `none` turns it off   |
| `user`                  | `str`                | any string                                                       | End-user identifier for abuse monitoring     |
| `max_completion_tokens` | `int`                | any integer                                                      | Upper bound incl. reasoning tokens           |
| `max_tokens`            | `int`                | any integer                                                      | **Deprecated** - use `max_completion_tokens` |

#### Stop sequences

`stop` halts generation when the model is about to emit one of your sequences. Pass a single string or a list of up to four strings:

```python
# A single stop sequence.
client.create_chat_completion(
    model='openai/gpt-4o',
    messages=[Message(role='user', content='Count to ten.')],
    stop='\n\n',
)

# Or up to four sequences.
client.create_chat_completion(
    model='openai/gpt-4o',
    messages=[Message(role='user', content='Count to ten.')],
    stop=['END', 'STOP'],
)
```

#### Response format (Structured Outputs)

`response_format` constrains the shape of the model's output. Pass a dict whose `type` selects one of three modes:

- `{'type': 'text'}` - free-form text, the default when the field is omitted.
- `{'type': 'json_object'}` - JSON mode: the model is constrained to emit syntactically valid JSON. Tell it to produce JSON in a system or user message, otherwise it may stall.
- `{'type': 'json_schema', 'json_schema': {...}}` - Structured Outputs: pins the response to a JSON Schema on models that support it.

```python
response = client.create_chat_completion(
    model='openai/gpt-4o',
    messages=[
        Message(role='system', content='Respond with a JSON object.'),
        Message(role='user', content='Return the capital of France as {"city": "..."}.'),
    ],
    response_format={'type': 'json_object'},
)
```

For strict Structured Outputs, switch to `json_schema` and supply a named schema with `strict` set. Only a subset of JSON Schema is supported when `strict` is `True`.

```python
response = client.create_chat_completion(
    model='openai/gpt-4o',
    messages=[Message(role='user', content='Which city is the Eiffel Tower in?')],
    response_format={
        'type': 'json_schema',
        'json_schema': {
            'name': 'city',
            'strict': True,
            'schema': {
                'type': 'object',
                'properties': {'city': {'type': 'string'}},
                'required': ['city'],
            },
        },
    },
)
```

#### Tool choice

When you attach tools (see [Tool calls](#tool-calls)), `tool_choice` controls whether and which tool the model calls. Pass one of the string modes - `'none'`, `'auto'`, or `'required'` - or a dict that names a specific function. Here `tools` comes from the Tool calls example above.

```python
# Force the model to call at least one tool.
client.create_chat_completion(
    model='openai/gpt-4o',
    messages=[Message(role='user', content='What is the weather in New York?')],
    tools=tools,
    tool_choice='required',
)

# Or force one specific function by name.
client.create_chat_completion(
    model='openai/gpt-4o',
    messages=[Message(role='user', content='What is the weather in New York?')],
    tools=tools,
    tool_choice={'type': 'function', 'function': {'name': 'get_current_weather'}},
)
```

`parallel_tool_calls` (default `True`) governs whether the model may emit several tool calls in one turn. Pass `parallel_tool_calls=False` to force them one at a time.

#### Log probabilities and logit bias

Set `logprobs=True` to receive per-token log probabilities on each choice's `logprobs`, and `top_logprobs` (0-20) to also list the most likely alternatives at each position - `top_logprobs` requires `logprobs=True`. `logit_bias` nudges sampling by mapping a token ID (as a string) to a bias from -100 to 100:

```python
response = client.create_chat_completion(
    model='openai/gpt-4o',
    messages=[Message(role='user', content='Pick a number.')],
    logprobs=True,
    top_logprobs=5,             # 0-20; requires logprobs=True
    logit_bias={'50256': -100}, # token ID -> bias (-100..100)
)
```

#### Deprecation: `max_tokens`

`max_tokens` still serializes to the wire, but it is deprecated in favor of `max_completion_tokens`, which also counts reasoning tokens and is compatible with o-series models. Prefer `max_completion_tokens` in new code.

### Vision (image input)

```python
from inference_gateway import (
    InferenceGatewayClient,
    Message,
    TextContentPart,
    ImageContentPart,
    ImageURL,
)

client = InferenceGatewayClient('http://localhost:8080/v1')

response = client.create_chat_completion(
    model='anthropic/claude-opus-4-8',
    messages=[
        Message(
            role='user',
            content=[
                TextContentPart(type='text', text='What is in this image?'),
                ImageContentPart(
                    type='image_url',
                    image_url=ImageURL(
                        url='https://example.com/image.jpg',
                        detail='auto',
                    ),
                ),
            ],
        ),
    ],
)
```

Base64 data URLs (`data:image/jpeg;base64,...`) are accepted for the `url` field. Detail levels: `auto` (default), `low`, `high`.

### Reasoning

Reasoning-capable models emit their chain-of-thought separately from the answer. The `reasoning_format` request field controls the shape: `raw` leaves think-tags inline in the content, while `parsed` splits the chain-of-thought into the message's `reasoning_content` (also mirrored on `reasoning`). Pass it as a keyword argument and it flows through to the request body.

```python
from inference_gateway import InferenceGatewayClient, Message

client = InferenceGatewayClient('http://localhost:8080/v1')

response = client.create_chat_completion(
    model='deepseek/deepseek-reasoner',
    messages=[Message(role='user', content='How many r are in strawberry?')],
    reasoning_format='parsed',
)

message = response.choices[0].message
print('Reasoning:', message.reasoning_content)
print('Answer:', message.content.root)
```

During streaming the same fields ride on each delta. In the Streaming loop above, read them next to the content:

```python
for choice in data.get('choices', []):
    delta = choice['delta']
    if delta.get('reasoning_content'):
        print(delta['reasoning_content'], end='', flush=True)
    if delta.get('content'):
        print(delta['content'], end='', flush=True)
```

### Provider-specific tool-call metadata

Some providers attach opaque metadata to a tool call that must survive the round-trip. Google Gemini's extended-thinking models return a `thought_signature` on every reasoning-enabled tool call. The gateway surfaces it on `tool_call.extra_content.google.thought_signature` (typed as `ToolCallExtraContent` / `Google`). Gemini rejects the follow-up request unless that signature is echoed back verbatim with the same tool call.

The SDK preserves it for you: append the returned assistant `Message` to your conversation unchanged and `extra_content` round-trips automatically. Inspect it directly only if you need to log or forward it. (Here `messages` and `tools` come from the Tool calls example above, and `run_tool` is your own executor that runs a tool call and returns its result as a string.)

```python
response = client.create_chat_completion(
    model='google/gemini-3-flash',
    messages=messages,
    tools=tools,
)

assistant_message = response.choices[0].message

for tool_call in assistant_message.tool_calls or []:
    extra = tool_call.extra_content
    if extra and extra.google and extra.google.thought_signature:
        print('thought_signature:', extra.google.thought_signature)

# Append the assistant message unchanged so extra_content (Google's
# thought_signature) is echoed back verbatim on the follow-up request.
messages.append(assistant_message)
for tool_call in assistant_message.tool_calls or []:
    result = run_tool(tool_call)  # your executor -> str
    messages.append(Message(role='tool', tool_call_id=tool_call.id, content=result))

final = client.create_chat_completion(
    model='google/gemini-3-flash',
    messages=messages,
    tools=tools,
)
```

### Responses API

`create_response` calls the OpenAI-compatible Responses API at `POST /responses` - an alternative to chat completions that takes either a single text `input` or a list of input items (for batched, multi-turn input in one request) and returns a `Response` whose `output` is a list of typed items (output messages, function tool calls, and reasoning items). `create_response_stream` streams the same request, yielding `SSEvent` chunks you decode into `ResponseStreamEvent`.

> **Note:** The Responses API is provider-dependent. Today only the **OpenAI** provider implements it - routing to any other provider returns `400 Bad Request`, so use [`create_chat_completion`](#chat-completion) for those providers. It is also not served by the gateway yet: `POST /responses` is defined in the OpenAI-compatible schema and the SDK ships the typed client, but the gateway does not route the endpoint at this time, so calls return `404` until a future gateway release adds the handler.

```python
from inference_gateway import InferenceGatewayClient
from inference_gateway.models import ResponseOutputMessage, ResponseOutputText

client = InferenceGatewayClient('http://localhost:8080/v1')

response = client.create_response(
    model='openai/gpt-4o',
    input='Write a haiku about the ocean.',
    max_output_tokens=256,
)

# response.output is a list of typed items; print each output_text part.
for item in response.output:
    message = item.root
    if isinstance(message, ResponseOutputMessage):
        for part in message.content:
            if isinstance(part.root, ResponseOutputText):
                print(part.root.text)
```

`input` accepts a plain string (above) or a list of `ResponseInputItem` (or plain dicts) for multi-turn conversations. Pass `tools` as a list of `ResponseTool` to expose function tools - note the Responses API uses a flattened function shape (`name`, `description`, and `parameters` at the top level) rather than the nested `function` object that [chat completions](#tool-calls) uses. Extra request fields (`instructions`, `temperature`, `top_p`, `tool_choice`, `reasoning`, and so on) pass through as keyword arguments and are validated against `CreateResponseRequest` before the request is sent.

#### Streaming

`create_response_stream` yields `SSEvent` objects. Parse `chunk.data` into `ResponseStreamEvent` and switch on `event.type` - text arrives on `response.output_text.delta` events (mirroring the chat [Streaming](#streaming) example).

```python
import json
from inference_gateway import InferenceGatewayClient
from inference_gateway.models import ResponseStreamEvent

client = InferenceGatewayClient('http://localhost:8080/v1')

for chunk in client.create_response_stream(
    model='openai/gpt-4o',
    input='Tell me a story about a lighthouse.',
):
    if not chunk.data:
        continue
    event = ResponseStreamEvent.model_validate(json.loads(chunk.data))
    if event.type == 'response.output_text.delta' and event.delta:
        print(event.delta, end='', flush=True)
```

### Speech synthesis

`create_speech(model, input, voice, provider=None, ...)` synthesizes speech via the OpenAI-compatible [`POST /v1/audio/speech`](/api-reference/#audio-api) endpoint. Unlike the other methods it parses no JSON - it returns the raw audio as `bytes` in the requested `response_format` (`mp3` by default), ready to write to a file or hand to a player. Pass `provider=` to pin the request to one provider, or omit it to let the gateway route from the model prefix.

The endpoint is gated twice: the gateway must run with `AUDIO_ENABLED=true` (otherwise every call fails with `404`), and only the OpenAI provider and the gateway's built-in `local/qwen3-tts` engine serve it (`llamacpp` speech is a work in progress and not supported yet). Anything else answers `400` with the `SpeechNotSupported` body, which the SDK raises as `InferenceGatewayAPIError` carrying `The Audio API is not supported by this provider yet.`

```python
from inference_gateway import InferenceGatewayClient

client = InferenceGatewayClient('http://localhost:8080/v1')

audio = client.create_speech(
    model='gpt-4o-mini-tts',
    input='What is Python?',
    voice='alloy',
    provider='openai',
)

with open('speech.mp3', 'wb') as f:
    f.write(audio)
```

The keyword arguments mirror the OpenAI `POST /v1/audio/speech` body:

| Argument          | Python type               | Description                                                                                                                                                            |
| ----------------- | ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `model`           | `str`                     | Model ID to use for speech synthesis, for example `gpt-4o-mini-tts` or `tts-1` (required).                                                                             |
| `input`           | `str`                     | The text to synthesize, 4096 characters maximum (required). Longer text raises `InferenceGatewayValidationError` before any request is sent.                           |
| `voice`           | `str`                     | Voice to speak with (required). OpenAI built-ins are `alloy`, `ash`, `ballad`, `coral`, `echo`, `fable`, `onyx`, `nova`, `sage`, `shimmer`, `verse`, `marin`, `cedar`. |
| `provider`        | `Provider \| str \| None` | Pins the request to one provider. Omit it to route from the model prefix.                                                                                              |
| `instructions`    | `str \| None`             | Extra guidance on how the voice should sound. Ignored by `tts-1` and `tts-1-hd`.                                                                                       |
| `response_format` | `str \| None`             | Audio format: `mp3` (gateway default), `opus`, `aac`, `flac`, `wav`, or `pcm`.                                                                                         |
| `speed`           | `float \| None`           | Playback speed between `0.25` and `4.0` (gateway default `1.0`).                                                                                                       |
| `reference_audio` | `str \| None`             | Base64-encoded audio sample for zero-shot voice cloning. Only `local/qwen3-tts` honors it today. OpenAI does not support cloning.                                      |

Every optional argument left at `None` is omitted from the request body rather than sent as a null, so `response_format` and `speed` fall back to the gateway defaults unless you set them. The request is validated as a `CreateSpeechRequest` before it goes out, so bad values raise `InferenceGatewayValidationError` locally.

`reference_audio` is already-encoded base64 rather than raw bytes - encode the sample yourself:

```python
import base64

with open('my-voice-sample.wav', 'rb') as f:
    sample = base64.b64encode(f.read()).decode()

audio = client.create_speech(
    model='local/qwen3-tts',
    input='This is my cloned voice speaking.',
    voice='custom',
    response_format='wav',
    reference_audio=sample,
)
```

See the [Audio API reference](/api-reference/#audio-api) for the endpoint-level details.

### Sound effects and music

`create_sfx(model, prompt, provider=None, ...)` and `create_music(model, prompt, provider=None, ...)` wrap the sibling [`POST /v1/audio/sfx`](/api-reference/#sound-effects) and [`POST /v1/audio/music`](/api-reference/#music) endpoints. Both are shaped exactly like `create_speech` - JSON in, raw audio `bytes` out in the requested `response_format` (`mp3` by default) - and share the `AUDIO_ENABLED` gate. `elevenlabs` is the only provider serving them today. Anything else answers `400`, raised as `InferenceGatewayAPIError`.

```python
from inference_gateway import InferenceGatewayClient

client = InferenceGatewayClient('http://localhost:8080/v1')

sfx = client.create_sfx(
    'elevenlabs/eleven_text_to_sound_v2',
    'distant thunder rolling over a valley',
    provider='elevenlabs',
    duration_seconds=5.0,
)

music = client.create_music(
    'elevenlabs/music_v2_5',
    'upbeat synthwave with driving bass',
    provider='elevenlabs',
    instrumental=True,
)

with open('thunder.mp3', 'wb') as f:
    f.write(sfx)
```

`model` and `prompt` are positional and required. Everything else is keyword-only and omitted from the body when left at `None`, so the gateway defaults apply. The bodies are validated as `CreateSFXRequest` / `CreateMusicRequest` before the request goes out, so bad values raise `InferenceGatewayValidationError` locally.

| Argument           | Applies to     | Python type               | Description                                                                                              |
| ------------------ | -------------- | ------------------------- | -------------------------------------------------------------------------------------------------------- |
| `provider`         | both           | `Provider \| str \| None` | Pins the request to one provider. Omit it to route from the model prefix.                                |
| `duration_seconds` | both           | `float \| None`           | Clip length - `0.5` to `30` for sound effects, `3` to `600` for music. Omit it to let the provider pick. |
| `prompt_influence` | `create_sfx`   | `float \| None`           | How closely generation follows the prompt, between `0` and `1`.                                          |
| `loop`             | `create_sfx`   | `bool \| None`            | Generate a clip that loops seamlessly, for ambience beds.                                                |
| `instrumental`     | `create_music` | `bool \| None`            | Compose without vocals (gateway default `false`).                                                        |
| `response_format`  | both           | `str \| None`             | Audio format: `mp3` (default), `opus`, `aac`, `flac`, or `pcm`. `wav` is not accepted here.              |

See the [sound effects](/api-reference/#sound-effects) and [music](/api-reference/#music) references for the endpoint-level details.

### Transcription

`create_transcription(file, model, ...)` is the reverse of `create_speech`: it uploads audio as `multipart/form-data` to [`POST /v1/audio/transcriptions`](/api-reference/#transcription-local-whisper-tiny) and returns a `CreateTranscriptionResponseJson` (a `CreateTranscriptionResponseVerboseJson` for `response_format='verbose_json'`), or the plain string for `text`, `srt` and `vtt`. `file` is bytes, a file-like object or a `(filename, fileobj)` tuple. The gateway must run with `TRANSCRIPTIONS_ENABLED=true` (otherwise every call fails with `404`), and the built-in `local/whisper-tiny` engine is the only model today - a provider model answers `400`.

```python
with open('speech.wav', 'rb') as f:
    transcription = client.create_transcription(f, model='local/whisper-tiny')
print(transcription.text)
```

The keyword arguments `language`, `prompt`, `response_format`, `temperature`, `timestamp_granularities` and `provider` mirror the endpoint's form fields and are omitted from the request when left at `None`.

### Models, tools, and health

`list_models` returns every model across configured providers, or a single provider's catalog when you pass `provider=`. `input_modalities=` and `output_modalities=` narrow it to the models that accept and produce those modalities - see [List All Models](/api-reference/#list-all-models) for the matching rule. `mcp_jsonrpc(method, params=None, request_id=1, client_info=None)` calls the gateway's MCP endpoint (`POST /mcp`) - use `tools/list` to discover tools and `tools/call` to run one. It requires MCP to be exposed (`MCP_ENABLED=true` and `MCP_EXPOSE=true`), otherwise the call raises `InferenceGatewayAPIError`. The endpoint lives at the root, so a `/v1` suffix on the base URL is stripped for you, and the `params._meta` block and MCP headers the protocol requires are filled in automatically. `get_mcp_protected_resource_metadata` fetches the [RFC 9728](https://datatracker.ietf.org/doc/html/rfc9728) document for that endpoint. `health_check` probes the gateway's root `/health` endpoint (a root-level route, so the `/v1` suffix on the base URL is stripped) and returns a `bool` - it swallows transport errors and returns `False` rather than raising.

```python
from inference_gateway import InferenceGatewayClient

client = InferenceGatewayClient('http://localhost:8080/v1')

# Liveness probe - True when healthy, False on any error (never raises).
if not client.health_check():
    raise RuntimeError('gateway is not healthy')

# Every model across all configured providers.
models = client.list_models()
for model in models.data:
    print('model:', model.id, '->', model.served_by.root)

# Narrow the listing to a single provider.
openai_models = client.list_models(provider='openai')
nvidia_models = client.list_models(provider='nvidia')

# Discover the built-in models that transcribe audio to text.
transcribers = client.list_models(
    provider='local', input_modalities=['audio'], output_modalities=['text']
)

# MCP tools (requires MCP exposed on the gateway).
response = client.mcp_jsonrpc('tools/list')
for tool in response.result['tools']:
    print('tool:', tool['name'])

# Run one of them.
call = client.mcp_jsonrpc(
    'tools/call',
    params={
        'name': 'mcp_deepwiki_ask_question',
        'arguments': {
            'repoName': 'inference-gateway/inference-gateway',
            'question': 'How is MCP wired up?',
        },
    },
)
print('content:', call.result['content'] if call.error is None else call.error)

# Who mints tokens for POST /mcp (needs AUTH_ENABLED=true).
metadata = client.get_mcp_protected_resource_metadata()
print('authorization servers:', metadata.authorization_servers)
```

`list_models` accepts a `Provider` or a plain string. `model.served_by` is a `Provider`, so read its string via `.root`.

### Proxy passthrough

`proxy_request` forwards a raw request to a provider through the gateway's `/proxy/{provider}/{path}` route and returns the parsed JSON body as a `dict`, letting you reach provider endpoints the typed surface doesn't wrap (for example embeddings). The proxy route lives at the gateway root rather than under `/v1`, so the suffix is stripped from the base URL. Pass `method='POST'` with a `json_data` dict for write calls. The gateway answers `403` on this route while `ALLOWED_MODELS` or `DISALLOWED_MODELS` is set (see [Proxy Requests](/api-reference/#proxy-requests)).

```python
from inference_gateway import InferenceGatewayClient

client = InferenceGatewayClient('http://localhost:8080/v1')

embeddings = client.proxy_request(
    provider='openai',
    path='embeddings',
    method='POST',
    json_data={
        'model': 'text-embedding-3-small',
        'input': 'Hello world',
    },
)

print(embeddings)
```

`provider` accepts a `Provider` or a plain string. `method` defaults to `GET`.

### Client options

The constructor takes the gateway URL plus three optional settings.

| Parameter   | Type            | Default      | Purpose                                                        |
| ----------- | --------------- | ------------ | -------------------------------------------------------------- |
| `base_url`  | `str`           | _(required)_ | Gateway base URL, including the `/v1` suffix.                  |
| `token`     | `str` \| `None` | `None`       | Sent as an `Authorization: Bearer` header on every request.    |
| `timeout`   | `float`         | `30.0`       | Per-request timeout in seconds.                                |
| `use_httpx` | `bool`          | `False`      | Use the `httpx` backend instead of the default `requests` one. |

The client is also a context manager: enter it with `with` and it calls `close()` on exit, which releases the connection pool when you're on the `httpx` backend.

```python
from inference_gateway import InferenceGatewayClient, Message

with InferenceGatewayClient(
    'http://localhost:8080/v1',
    token='your-api-token',
    timeout=60.0,
    use_httpx=True,
) as client:
    response = client.create_chat_completion(
        model='deepseek/deepseek-v4-flash',
        messages=[Message(role='user', content='Hello!')],
    )
    print(response.choices[0].message.content.root)
```

## TypeScript

The TypeScript SDK targets Node 24.15+ and runs in any environment with `fetch` and Web Streams (Node, Deno, Bun, modern browsers, edge runtimes).

- Package: [`@inference-gateway/sdk`](https://www.npmjs.com/package/@inference-gateway/sdk) (latest: `0.35.0`)
- Repository: [inference-gateway/typescript-sdk](https://github.com/inference-gateway/typescript-sdk)
- Examples: [typescript-sdk/examples](https://github.com/inference-gateway/typescript-sdk/tree/main/examples) - every example pins `^0.30.0`. The `list` example discovers MCP tools through `mcpJsonRpc` (`tools/list`) and needs the gateway started with `MCP_ENABLED=true` and `MCP_EXPOSE=true`.

> **Upgrading from 0.x pins.** A caret range on a 0.x version only allows patch updates - `^0.15.0` resolves to `0.15.x`, never `0.30.0`. Raise the pin by hand to pick up a new minor release. `listTools()` was removed - list tools with `mcpJsonRpc({ jsonrpc: '2.0', id: 1, method: 'tools/list' })` as shown in [Models, tools, and health](#models-tools-and-health-1) below.

```bash
npm i @inference-gateway/sdk
```

### Chat completion

```typescript
import { InferenceGatewayClient, MessageRole } from '@inference-gateway/sdk';

const client = new InferenceGatewayClient({
  baseURL: 'http://localhost:8080/v1',
});

const response = await client.createChatCompletion({
  model: 'deepseek/deepseek-v4-flash',
  messages: [
    { role: MessageRole.System, content: 'You are a helpful assistant.' },
    { role: MessageRole.User, content: 'Tell me a joke.' },
  ],
});

console.log(response.choices[0].message.content);
```

### Streaming

Streaming uses a callback API rather than an async iterator so consumers can plug straight into UI event loops.

```typescript
import { InferenceGatewayClient, MessageRole } from '@inference-gateway/sdk';

const client = new InferenceGatewayClient({
  baseURL: 'http://localhost:8080/v1',
});

await client.streamChatCompletion(
  {
    model: 'deepseek/deepseek-v4-flash',
    messages: [{ role: MessageRole.User, content: 'Tell me a story.' }],
  },
  {
    onOpen: () => console.log('Stream opened'),
    onContent: (content) => process.stdout.write(content),
    onUsageMetrics: (metrics) => console.log('Usage:', metrics),
    onFinish: () => console.log('\nDone'),
    onError: (error) => console.error('Stream error:', error),
  }
);
```

### Tool calls

The `onTool` callback fires for every tool-call delta the model emits. Inspect `toolCall.function.name` and `toolCall.function.arguments` to dispatch.

```typescript
import { InferenceGatewayClient, MessageRole } from '@inference-gateway/sdk';

const client = new InferenceGatewayClient({
  baseURL: 'http://localhost:8080/v1',
});

await client.streamChatCompletion(
  {
    model: 'deepseek/deepseek-v4-flash',
    messages: [{ role: MessageRole.User, content: "What's the weather in San Francisco?" }],
    tools: [
      {
        type: 'function',
        function: {
          name: 'get_weather',
          parameters: {
            type: 'object',
            properties: {
              location: { type: 'string', description: 'City and state' },
            },
            required: ['location'],
          },
        },
      },
    ],
  },
  {
    onTool: (toolCall) => {
      console.log('Tool:', toolCall.function.name, toolCall.function.arguments);
    },
    onContent: (content) => process.stdout.write(content),
    onFinish: () => console.log('\nDone'),
  }
);
```

### Request parameters

`createChatCompletion` and `streamChatCompletion` take a single request object, and only `model` and `messages` are required. Every other field of the OpenAI-compatible chat-completion request - sampling controls, penalties, structured outputs, tool choice, and so on - is optional. The object is typed as `SchemaCreateChatCompletionRequest` (exported from the package), so your editor type-checks and autocompletes every field.

The SDK serializes only the fields you set, then manages `stream` for you - it forces `stream: false` for `createChatCompletion` and `stream: true` for `streamChatCompletion`, so you never set it yourself (both `stream` and `stream_options` are stripped from the request type). Unset fields, and the spec defaults they would carry (`temperature` `1`, `top_p` `1`, `n` `1`, `parallel_tool_calls` `true`, and so on), never appear in the request body, so a bare call ships just `model`, `messages`, and `stream`.

```typescript
import { InferenceGatewayClient, MessageRole } from '@inference-gateway/sdk';

const client = new InferenceGatewayClient({
  baseURL: 'http://localhost:8080/v1',
});

const response = await client.createChatCompletion({
  model: 'openai/gpt-4o',
  messages: [{ role: MessageRole.User, content: 'Summarize the CAP theorem.' }],
  temperature: 0.7, // 0-2, default 1
  top_p: 0.9, // 0-1, default 1
  n: 1, // 1-128 choices, default 1
  max_completion_tokens: 512, // upper bound incl. reasoning tokens
  frequency_penalty: 0.0, // -2..2, default 0
  presence_penalty: 0.0, // -2..2, default 0
  seed: 42, // best-effort determinism
  user: 'user-123', // end-user identifier
  reasoning_effort: 'low', // none | minimal | low | medium | high | xhigh | max
});
```

The same fields work on `streamChatCompletion`. The full set of optional request fields:

| Parameter               | TypeScript type          | Values                                                           | Notes                                        |
| ----------------------- | ------------------------ | ---------------------------------------------------------------- | -------------------------------------------- |
| `temperature`           | `number`                 | `0`-`2` (default `1`)                                            | Higher is more random. Tune this or `top_p`  |
| `top_p`                 | `number`                 | `0`-`1` (default `1`)                                            | Nucleus sampling mass                        |
| `n`                     | `number`                 | `1`-`128` (default `1`)                                          | Number of choices to generate                |
| `stop`                  | `string \| string[]`     | string or up to 4 strings                                        | See below                                    |
| `frequency_penalty`     | `number`                 | `-2`-`2` (default `0`)                                           | Penalize tokens by existing frequency        |
| `presence_penalty`      | `number`                 | `-2`-`2` (default `0`)                                           | Penalize tokens that already appeared        |
| `seed`                  | `number`                 | any integer                                                      | Best-effort deterministic sampling           |
| `logprobs`              | `boolean`                | default `false`                                                  | Return log probabilities of output tokens    |
| `top_logprobs`          | `number`                 | `0`-`20`                                                         | Requires `logprobs: true`                    |
| `logit_bias`            | `Record<string, number>` | bias `-100`-`100`                                                | Maps token ID to a sampling bias             |
| `response_format`       | `object`                 | text / json_object / json_schema                                 | See below                                    |
| `tool_choice`           | `string \| object`       | `none` / `auto` / `required` / named                             | See below                                    |
| `parallel_tool_calls`   | `boolean`                | default `true`                                                   | Allow parallel function calls during tools   |
| `reasoning_effort`      | `string`                 | `none` / `minimal` / `low` / `medium` / `high` / `xhigh` / `max` | Reasoning models only, `none` turns it off   |
| `user`                  | `string`                 | any string                                                       | End-user identifier for abuse monitoring     |
| `max_completion_tokens` | `number`                 | any integer                                                      | Upper bound incl. reasoning tokens           |
| `max_tokens`            | `number`                 | any integer                                                      | **Deprecated** - use `max_completion_tokens` |

#### Stop sequences

`stop` halts generation when the model is about to emit one of your sequences. Pass a single string or an array of up to four strings:

```typescript
// A single stop sequence.
await client.createChatCompletion({
  model: 'openai/gpt-4o',
  messages: [{ role: MessageRole.User, content: 'Count to ten.' }],
  stop: '\n\n',
});

// Or up to four sequences.
await client.createChatCompletion({
  model: 'openai/gpt-4o',
  messages: [{ role: MessageRole.User, content: 'Count to ten.' }],
  stop: ['END', 'STOP'],
});
```

#### Response format (Structured Outputs)

`response_format` constrains the shape of the model's output. The `type` field selects one of three modes:

- `{ type: 'text' }` - free-form text, the default when the field is omitted.
- `{ type: 'json_object' }` - JSON mode: the model is constrained to emit syntactically valid JSON. Tell it to produce JSON in a system or user message, otherwise it may stall.
- `{ type: 'json_schema', json_schema: { ... } }` - Structured Outputs: pins the response to a JSON Schema on models that support it.

```typescript
const response = await client.createChatCompletion({
  model: 'openai/gpt-4o',
  messages: [
    { role: MessageRole.System, content: 'Respond with a JSON object.' },
    { role: MessageRole.User, content: 'Return the capital of France as {"city": "..."}.' },
  ],
  response_format: { type: 'json_object' },
});
```

For strict Structured Outputs, switch to `json_schema` and supply a named schema with `strict` set. Only a subset of JSON Schema is supported when `strict` is `true`.

```typescript
const response = await client.createChatCompletion({
  model: 'openai/gpt-4o',
  messages: [{ role: MessageRole.User, content: 'Which city is the Eiffel Tower in?' }],
  response_format: {
    type: 'json_schema',
    json_schema: {
      name: 'city',
      strict: true,
      schema: {
        type: 'object',
        properties: { city: { type: 'string' } },
        required: ['city'],
      },
    },
  },
});
```

#### Tool choice

When you attach tools (see the Tool calls example above), `tool_choice` controls whether and which tool the model calls. Pass one of the string modes - `'none'`, `'auto'`, or `'required'` - or an object that names a specific function. Here `tools` is the weather-tool array from that example.

```typescript
// Force the model to call at least one tool.
await client.createChatCompletion({
  model: 'openai/gpt-4o',
  messages: [{ role: MessageRole.User, content: "What's the weather in San Francisco?" }],
  tools,
  tool_choice: 'required',
});

// Or force one specific function by name.
await client.createChatCompletion({
  model: 'openai/gpt-4o',
  messages: [{ role: MessageRole.User, content: "What's the weather in San Francisco?" }],
  tools,
  tool_choice: { type: 'function', function: { name: 'get_weather' } },
});
```

`parallel_tool_calls` (default `true`) governs whether the model may emit several tool calls in one turn. Pass `parallel_tool_calls: false` to force them one at a time.

#### Log probabilities and logit bias

Set `logprobs: true` to receive per-token log probabilities on each choice's `logprobs`, and `top_logprobs` (0-20) to also list the most likely alternatives at each position - `top_logprobs` requires `logprobs: true`. `logit_bias` nudges sampling by mapping a token ID (as a string) to a bias from -100 to 100:

```typescript
const response = await client.createChatCompletion({
  model: 'openai/gpt-4o',
  messages: [{ role: MessageRole.User, content: 'Pick a number.' }],
  logprobs: true,
  top_logprobs: 5, // 0-20; requires logprobs: true
  logit_bias: { '50256': -100 }, // token ID -> bias (-100..100)
});
```

#### Deprecation: `max_tokens`

`max_tokens` still serializes to the wire, but it is deprecated in favor of `max_completion_tokens`, which also counts reasoning tokens and is compatible with o-series models. Prefer `max_completion_tokens` in new code.

### Vision (image input)

Pass an array of content parts (text + `image_url`) as the message content. Works with the same `createChatCompletion` / `streamChatCompletion` methods.

```typescript
import { InferenceGatewayClient, MessageRole } from '@inference-gateway/sdk';

const client = new InferenceGatewayClient({
  baseURL: 'http://localhost:8080/v1',
});

const response = await client.createChatCompletion({
  model: 'anthropic/claude-opus-4-8',
  messages: [
    {
      role: MessageRole.User,
      content: [
        { type: 'text', text: 'What is in this image?' },
        {
          type: 'image_url',
          image_url: {
            url: 'https://example.com/image.jpg',
            detail: 'auto',
          },
        },
      ],
    },
  ],
});

console.log(response.choices[0].message.content);
```

### Reasoning and MCP tool callbacks

`streamChatCompletion` decodes each SSE delta and fans it out to typed callbacks. Beyond the handlers shown above, the full set covers reasoning models and gateway-managed MCP tools:

| Callback         | Fires on                                                       |
| ---------------- | -------------------------------------------------------------- |
| `onOpen`         | the stream connection opening                                  |
| `onChunk`        | every raw `CreateChatCompletionStreamResponse` delta           |
| `onReasoning`    | `reasoning` / `reasoning_content` deltas from reasoning models |
| `onContent`      | assistant content deltas                                       |
| `onTool`         | a completed tool call you supplied in `request.tools`          |
| `onMCPTool`      | a completed server-side MCP tool call                          |
| `onUsageMetrics` | the final usage block (the SDK sets `include_usage` for you)   |
| `onFinish`       | the stream ending (receives the final chunk or `null`)         |
| `onError`        | transport failures and mid-stream gateway errors               |

`onReasoning` receives the reasoning text as a plain string. Pair it with the request's `reasoning_format` field (`raw` or `parsed`) to control whether think-tags stay inline or are split into `reasoning_content`.

```typescript
import { InferenceGatewayClient, MessageRole } from '@inference-gateway/sdk';

const client = new InferenceGatewayClient({
  baseURL: 'http://localhost:8080/v1',
});

await client.streamChatCompletion(
  {
    model: 'deepseek/deepseek-reasoner',
    messages: [{ role: MessageRole.User, content: 'How many r are in strawberry?' }],
  },
  {
    onReasoning: (reasoning) => process.stdout.write(reasoning),
    onContent: (content) => process.stdout.write(content),
    onFinish: () => console.log('\nDone'),
  }
);
```

`onMCPTool` is distinct from `onTool`. The SDK records every tool name you pass in `request.tools`. A completed tool call whose name matches one of those routes to `onTool`, and any other completed call is treated as a gateway-managed MCP tool and routed to `onMCPTool` once its JSON arguments parse cleanly. MCP tools are discovered and executed server-side, so you never register them on the request - enable them with `MCP_ENABLED=true` and `MCP_EXPOSE=true` on the gateway and they stream in alongside your own tools.

```typescript
await client.streamChatCompletion(
  {
    model: 'deepseek/deepseek-v4-flash',
    messages: [{ role: MessageRole.User, content: 'What files are in the project root?' }],
  },
  {
    onMCPTool: (toolCall) => {
      console.log('MCP tool:', toolCall.function.name);
      console.log('Arguments:', toolCall.function.arguments);
    },
    onContent: (content) => process.stdout.write(content),
    onFinish: () => console.log('\nDone'),
  }
);
```

### Speech synthesis

`createSpeech(request, provider?)` synthesizes speech via the OpenAI-compatible [`POST /v1/audio/speech`](/api-reference/#audio-api) endpoint. Unlike the other methods it parses no JSON - it resolves to a `Blob` holding the raw audio, whose `type` reflects the requested `response_format` (`audio/mpeg` for the default `mp3`). The optional second argument pins the request to one `Provider`. Omit it to let the gateway route from the model prefix.

The endpoint is gated twice: the gateway must run with `AUDIO_ENABLED=true` (otherwise every call fails with `404`), and only the OpenAI provider and the gateway's built-in `local/qwen3-tts` engine serve it (`llamacpp` speech is a work in progress and not supported yet). Anything else rejects the request with `400` and the SDK throws an `Error` carrying `The Audio API is not supported by this provider yet.`

```typescript
import { InferenceGatewayClient, Provider } from '@inference-gateway/sdk';
import { writeFile } from 'node:fs/promises';

const client = new InferenceGatewayClient({
  baseURL: 'http://localhost:8080/v1',
});

const speech = await client.createSpeech(
  {
    model: 'gpt-4o-mini-tts',
    input: 'What is TypeScript?',
    voice: 'alloy',
  },
  Provider.openai
);

await writeFile('speech.mp3', Buffer.from(await speech.arrayBuffer()));
```

The `SchemaCreateSpeechRequest` fields mirror the OpenAI `POST /v1/audio/speech` body:

| Field             | TypeScript type                      | Description                                                                                                                                                            |
| ----------------- | ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `model`           | `string`                             | Model ID to use for speech synthesis, for example `gpt-4o-mini-tts` or `tts-1` (required).                                                                             |
| `input`           | `string`                             | The text to synthesize, 4096 characters maximum (required). Longer text is rejected by the gateway.                                                                    |
| `voice`           | `string`                             | Voice to speak with (required). OpenAI built-ins are `alloy`, `ash`, `ballad`, `coral`, `echo`, `fable`, `onyx`, `nova`, `sage`, `shimmer`, `verse`, `marin`, `cedar`. |
| `instructions`    | `string`                             | Extra guidance on how the voice should sound. Ignored by `tts-1` and `tts-1-hd`.                                                                                       |
| `response_format` | `CreateSpeechRequestResponse_format` | Audio format: `mp3` (default), `opus`, `aac`, `flac`, `wav`, or `pcm`.                                                                                                 |
| `speed`           | `number`                             | Playback speed between `0.25` and `4.0` (default `1.0`).                                                                                                               |
| `reference_audio` | `string`                             | Base64-encoded audio sample for zero-shot voice cloning. Only `local/qwen3-tts` honors it today. OpenAI does not support cloning.                                      |

`reference_audio` is already-encoded base64 rather than raw bytes - encode the sample yourself:

```typescript
import { readFile } from 'node:fs/promises';
import { CreateSpeechRequestResponse_format } from '@inference-gateway/sdk';

const sample = await readFile('my-voice-sample.wav');

const speech = await client.createSpeech({
  model: 'local/qwen3-tts',
  input: 'This is my cloned voice speaking.',
  voice: 'custom',
  response_format: CreateSpeechRequestResponse_format.wav,
  reference_audio: sample.toString('base64'),
});
```

In the browser, hand the `Blob` straight to an `<audio>` element with `URL.createObjectURL(speech)` instead of writing a file.

See the [Audio API reference](/api-reference/#audio-api) for the endpoint-level details.

### Sound effects and music

`createSFX(request, provider?)` and `createMusic(request, provider?)` wrap the sibling [`POST /v1/audio/sfx`](/api-reference/#sound-effects) and [`POST /v1/audio/music`](/api-reference/#music) endpoints. Both are shaped exactly like `createSpeech` - JSON in, a `Blob` of raw audio out, in the requested `response_format` (`mp3` by default) - and share the `AUDIO_ENABLED` gate. `elevenlabs` is the only provider serving them today. Anything else throws with `Sound effect generation is not supported by this provider yet.` or its music equivalent.

```typescript
import { InferenceGatewayClient, Provider } from '@inference-gateway/sdk';
import { writeFile } from 'node:fs/promises';

const client = new InferenceGatewayClient({
  baseURL: 'http://localhost:8080/v1',
});

const sfx = await client.createSFX(
  {
    model: 'elevenlabs/eleven_text_to_sound_v2',
    prompt: 'distant thunder rolling over a valley',
    duration_seconds: 5,
  },
  Provider.elevenlabs
);
await writeFile('thunder.mp3', Buffer.from(await sfx.arrayBuffer()));

const music = await client.createMusic(
  {
    model: 'elevenlabs/music_v2_5',
    prompt: 'upbeat synthwave',
    instrumental: true,
  },
  Provider.elevenlabs
);
await writeFile('track.mp3', Buffer.from(await music.arrayBuffer()));
```

The request bodies are `SchemaCreateSfxRequest` and `SchemaCreateMusicRequest`. Their fields are listed in the [sound effects](/api-reference/#sound-effects) and [music](/api-reference/#music) reference.

### Transcription

`createTranscription(request, provider?)` goes the other way: it uploads an audio `Blob` as `multipart/form-data` to [`POST /v1/audio/transcriptions`](/api-reference/#transcription-local-whisper-tiny) and resolves to the transcription object, or to plain text for the `text`, `srt` and `vtt` formats. The gateway must run with `TRANSCRIPTIONS_ENABLED=true` (otherwise every call fails with `404`), and the built-in `local/whisper-tiny` engine is the only model today - a provider model answers `400`.

```typescript
import { readFile } from 'node:fs/promises';

const transcription = await client.createTranscription({
  file: new Blob([await readFile('speech.wav')], { type: 'audio/wav' }),
  model: 'local/whisper-tiny',
});
console.log(transcription.text);
```

### Models, tools, and health

`listModels(provider?, include?, filters?)` returns every model across configured providers, or a single provider's catalog when you pass a `Provider`. The optional `include` array requests additional per-model metadata - pass `'context_window'` to populate `model.context_window`, `'pricing'` for pricing data, or both. The third argument narrows the listing by modality with `inputModalities` and `outputModalities` - see [List All Models](/api-reference/#list-all-models) for the matching rule. `mcpJsonRpc(request)` calls the gateway's MCP endpoint (`POST /mcp`) with a `SchemaMcpjsonrpcRequest` - `tools/list` to discover tools, `tools/call` to run one - and only resolves when MCP is exposed on the gateway. An un-exposed gateway answers `403 Forbidden`. The endpoint lives at the root, so the `/v1` suffix is stripped from the base URL for you, and the `params._meta` entries and MCP headers the protocol requires are derived from the request. JSON-RPC-level failures come back as an `error` envelope rather than throwing. `getMCPProtectedResourceMetadata` fetches the [RFC 9728](https://datatracker.ietf.org/doc/html/rfc9728) document for that endpoint. `healthCheck` probes the gateway's root `/health` endpoint and resolves to a boolean rather than throwing: `true` on a 2xx response, `false` for any non-2xx status - a 502 or 503 from an ingress in front of a stopped gateway, or a 404 from a misconfigured baseURL - or when the request fails at the network level.

```typescript
import { InferenceGatewayClient, Modality, Provider } from '@inference-gateway/sdk';

const client = new InferenceGatewayClient({
  baseURL: 'http://localhost:8080/v1',
});

// Liveness probe - true only on a 2xx response; false on non-2xx or network failure.
if (!(await client.healthCheck())) {
  throw new Error('gateway is not healthy');
}

// Every model from every configured provider.
const models = await client.listModels();
for (const model of models.data) {
  console.log('model:', model.id);
}

// Narrow the listing to a single provider.
const openaiModels = await client.listModels(Provider.openai);
const nvidiaModels = await client.listModels(Provider.nvidia);

// Discover the built-in models that transcribe audio to text.
const transcribers = await client.listModels(Provider.local, undefined, {
  inputModalities: [Modality.audio],
  outputModalities: [Modality.text],
});

// Request context_window metadata for every model.
const detailedModels = await client.listModels(undefined, ['context_window']);
for (const model of detailedModels.data) {
  if (model.context_window) {
    console.log(
      `${model.id}: ${model.context_window.tokens} tokens (source: ${model.context_window.source})`
    );
  }
}

// Combine with a provider filter and request both context_window and pricing.
const groqModels = await client.listModels(Provider.groq, ['context_window', 'pricing']);
for (const model of groqModels.data) {
  if (model.pricing) {
    console.log(
      `${model.id}: ${model.pricing.currency} ${model.pricing.input_price}/${model.pricing.output_price}`
    );
  }
}

// MCP tools (requires MCP exposed on the gateway).
const listed = await client.mcpJsonRpc({
  jsonrpc: '2.0',
  id: 1,
  method: 'tools/list',
});
// `result` is an untyped JSON object, so narrow it to the shape you need.
const tools = (listed.result?.tools ?? []) as { name: string }[];
for (const tool of tools) {
  console.log('tool:', tool.name);
}

// Run one of them.
const called = await client.mcpJsonRpc({
  jsonrpc: '2.0',
  id: 2,
  method: 'tools/call',
  params: {
    name: 'mcp_deepwiki_ask_question',
    arguments: {
      repoName: 'inference-gateway/inference-gateway',
      question: 'How is MCP wired up?',
    },
  },
});
console.log(called.error ?? called.result);

// Who mints tokens for POST /mcp (needs AUTH_ENABLED=true).
const metadata = await client.getMCPProtectedResourceMetadata();
console.log('authorization servers:', metadata.authorization_servers);
```

### Proxy passthrough

`proxy` forwards a raw request to a provider through the gateway's `/proxy/{provider}/{path}` route and returns the parsed JSON body, letting you reach provider endpoints the typed surface doesn't wrap (for example embeddings). The proxy route lives at the gateway root rather than under `/v1`, so point the client at the base host for these calls. The gateway answers `403` on this route while `ALLOWED_MODELS` or `DISALLOWED_MODELS` is set (see [Proxy Requests](/api-reference/#proxy-requests)).

```typescript
import { InferenceGatewayClient, Provider } from '@inference-gateway/sdk';

// Proxy and health live at the gateway root, not under /v1.
const client = new InferenceGatewayClient({
  baseURL: 'http://localhost:8080',
});

const embeddings = await client.proxy(Provider.openai, 'embeddings', {
  method: 'POST',
  body: JSON.stringify({
    model: 'text-embedding-3-small',
    input: 'Hello world',
  }),
});

console.log(embeddings);
```

`proxy` is generic (`proxy<T>(...)`), so annotate the call with the provider's response type when you know its shape.

### Client options

The constructor accepts a `ClientOptions` object. Every field is optional.

| Option           | Type                     | Default                    | Purpose                                                              |
| ---------------- | ------------------------ | -------------------------- | -------------------------------------------------------------------- |
| `baseURL`        | `string`                 | `http://localhost:8080/v1` | Gateway base URL.                                                    |
| `apiKey`         | `string`                 | -                          | Sent as an `Authorization: Bearer` header on every request.          |
| `defaultHeaders` | `Record<string, string>` | `{}`                       | Merged into the headers of every request.                            |
| `defaultQuery`   | `Record<string, string>` | `{}`                       | Merged into the query string of every request.                       |
| `timeout`        | `number`                 | `60000`                    | Per-request timeout in milliseconds, enforced via `AbortController`. |
| `fetch`          | `typeof fetch`           | `globalThis.fetch`         | Custom `fetch` implementation for non-standard runtimes.             |

`withOptions` returns a new client with the supplied options merged over the current ones - `defaultHeaders` and `defaultQuery` are shallow-merged while the other fields are replaced - so you can derive a per-call client without mutating the original.

```typescript
import { InferenceGatewayClient } from '@inference-gateway/sdk';

const client = new InferenceGatewayClient({
  baseURL: 'http://localhost:8080/v1',
  apiKey: process.env.INFERENCE_GATEWAY_API_KEY,
  timeout: 30000,
});

// Derive a client that adds a tracing header without touching the original.
const traced = client.withOptions({
  defaultHeaders: { 'X-Trace-Id': 'checkout-flow' },
});
```

## Go

The Go SDK ships an idiomatic context-aware client with built-in exponential-backoff retries and header chaining.

- Module: [`github.com/inference-gateway/sdk`](https://pkg.go.dev/github.com/inference-gateway/sdk) (latest: `v1.53.0`)
- Repository: [inference-gateway/sdk](https://github.com/inference-gateway/sdk)
- Examples: [sdk/examples](https://github.com/inference-gateway/sdk/tree/main/examples)

```bash
go get github.com/inference-gateway/sdk
```

### Chat completion

```go
package main

import (
    "context"
    "fmt"
    "log"

    sdk "github.com/inference-gateway/sdk"
)

func main() {
    client := sdk.NewClient(&sdk.ClientOptions{
        BaseURL: "http://localhost:8080/v1",
    })

    ctx := context.Background()
    resp, err := client.GenerateContent(
        ctx,
        sdk.Deepseek,
        "deepseek/deepseek-v4-flash",
        []sdk.Message{
            {Role: sdk.System, Content: sdk.NewMessageContent("You are a helpful assistant.")},
            {Role: sdk.User, Content: sdk.NewMessageContent("What is Go?")},
        },
    )
    if err != nil {
        log.Fatalf("generate: %v", err)
    }

    text, err := resp.Choices[0].Message.Content.AsMessageContent0()
    if err != nil {
        log.Fatalf("content: %v", err)
    }
    fmt.Println(text)
}
```

### Streaming

`GenerateContentStream` returns a channel of typed SSE events. Decode `event.Data` into `CreateChatCompletionStreamResponse` to read deltas.

```go
events, err := client.GenerateContentStream(
    ctx,
    sdk.Deepseek,
    "deepseek/deepseek-v4-flash",
    []sdk.Message{
        {Role: sdk.User, Content: sdk.NewMessageContent("Write a poem.")},
    },
)
if err != nil {
    log.Fatalf("stream: %v", err)
}

for event := range events {
    if event.Event == nil || event.Data == nil {
        continue
    }
    switch *event.Event {
    case sdk.ContentDelta:
        var chunk sdk.CreateChatCompletionStreamResponse
        if err := json.Unmarshal(*event.Data, &chunk); err != nil {
            continue
        }
        for _, choice := range chunk.Choices {
            if choice.Delta.Content != nil {
                fmt.Print(*choice.Delta.Content)
            }
        }
    case sdk.StreamEnd:
        fmt.Println()
    }
}
```

### Tool calls

`WithTools` attaches tools to the next request. The model's tool calls land on `Message.ToolCalls`.

```go
tools := []sdk.ChatCompletionTool{
    {
        Type: sdk.Function,
        Function: sdk.FunctionObject{
            Name:        "get_current_weather",
            Description: new("Get the current weather in a given location"),
            Parameters: &sdk.FunctionParameters{
                "type": "object",
                "properties": map[string]any{
                    "location": map[string]any{
                        "type":        "string",
                        "description": "City and state",
                    },
                    "unit": map[string]any{
                        "type": "string",
                        "enum": []string{"celsius", "fahrenheit"},
                    },
                },
                "required": []string{"location"},
            },
        },
    },
}

resp, err := client.WithTools(&tools).GenerateContent(
    ctx,
    sdk.Deepseek,
    "deepseek/deepseek-v4-flash",
    []sdk.Message{
        {Role: sdk.User, Content: sdk.NewMessageContent("What is the weather in New York?")},
    },
)
```

### Request parameters

`GenerateContent` and `GenerateContentStream` only take the provider, model, and messages. Every other field of the chat-completion request - sampling controls, penalties, structured outputs, and so on - is optional and set through `WithOptions`, which stores a `*sdk.CreateChatCompletionRequest` and merges it into each subsequent call on that client.

The optional fields are pointers, so the examples below use a one-line generic helper to take the address of a literal:

```go
func ptr[T any](v T) *T { return &v }
```

```go
options := &sdk.CreateChatCompletionRequest{
    Temperature:         ptr(float32(0.7)), // 0-2, default 1
    TopP:                ptr(float32(0.9)), // 0-1, default 1
    N:                   ptr(1),            // 1-128 choices, default 1
    MaxCompletionTokens: ptr(512),          // upper bound incl. reasoning tokens
    FrequencyPenalty:    ptr(float32(0.0)), // -2..2, default 0
    PresencePenalty:     ptr(float32(0.0)), // -2..2, default 0
    Seed:                ptr(42),           // best-effort determinism
    User:                ptr("user-123"),   // end-user identifier
    ReasoningEffort:     ptr(sdk.CreateChatCompletionRequestReasoningEffortLow),
}

resp, err := client.WithOptions(options).GenerateContent(
    ctx,
    sdk.Openai,
    "openai/gpt-4o",
    []sdk.Message{
        {Role: sdk.User, Content: sdk.NewMessageContent("Summarize the CAP theorem.")},
    },
)
```

Three rules govern how `WithOptions` interacts with the generation calls:

- `Stream` is overwritten on every call - forced to `false` for `GenerateContent` and `true` for `GenerateContentStream` - so you never set it yourself.
- The `model` and `messages` passed to `GenerateContent` / `GenerateContentStream` win over anything carried in the options.
- Options persist on the client for all later calls. Pass `WithOptions(nil)` to clear them.

The full set of optional fields on `CreateChatCompletionRequest`:

| Field                 | Go type                                       | Values                                                                                                                           | Notes                                      |
| --------------------- | --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `Temperature`         | `*float32`                                    | `0`-`2` (default `1`)                                                                                                            | Higher is more random. Tune this or `TopP` |
| `TopP`                | `*float32`                                    | `0`-`1` (default `1`)                                                                                                            | Nucleus sampling mass                      |
| `N`                   | `*int`                                        | `1`-`128` (default `1`)                                                                                                          | Number of choices to generate              |
| `Stop`                | `*CreateChatCompletionRequest_Stop`           | string or up to 4 strings                                                                                                        | oneOf union - see below                    |
| `FrequencyPenalty`    | `*float32`                                    | `-2`-`2` (default `0`)                                                                                                           | Penalize tokens by existing frequency      |
| `PresencePenalty`     | `*float32`                                    | `-2`-`2` (default `0`)                                                                                                           | Penalize tokens that already appeared      |
| `Seed`                | `*int`                                        | any integer                                                                                                                      | Best-effort deterministic sampling         |
| `Logprobs`            | `*bool`                                       | default `false`                                                                                                                  | Return log probabilities of output tokens  |
| `TopLogprobs`         | `*int`                                        | `0`-`20`                                                                                                                         | Requires `Logprobs: ptr(true)`             |
| `LogitBias`           | `*map[string]int`                             | bias `-100`-`100`                                                                                                                | Maps token ID to a sampling bias           |
| `ResponseFormat`      | `*CreateChatCompletionRequest_ResponseFormat` | text / json_object / json_schema                                                                                                 | oneOf union - see below                    |
| `ToolChoice`          | `*ChatCompletionToolChoiceOption`             | `none` / `auto` / `required` / named                                                                                             | oneOf union - see below                    |
| `ParallelToolCalls`   | `*bool`                                       | default `true`                                                                                                                   | Allow parallel function calls during tools |
| `ReasoningEffort`     | `*CreateChatCompletionRequestReasoningEffort` | `sdk.CreateChatCompletionRequestReasoningEffortLow` (also `...None`, `...Minimal`, `...Medium`, `...High`, `...Xhigh`, `...Max`) | Reasoning models only, `none` turns it off |
| `User`                | `*string`                                     | any string                                                                                                                       | End-user identifier for abuse monitoring   |
| `MaxCompletionTokens` | `*int`                                        | any integer                                                                                                                      | Upper bound incl. reasoning tokens         |
| `MaxTokens`           | `*int`                                        | any integer                                                                                                                      | **Deprecated** - use `MaxCompletionTokens` |

#### Log probabilities and logit bias

```go
options := &sdk.CreateChatCompletionRequest{
    Logprobs:    ptr(true),                     // return token log probabilities
    TopLogprobs: ptr(5),                        // 0-20; requires Logprobs: ptr(true)
    LogitBias:   &map[string]int{"1234": -100}, // token ID -> bias (-100..100)
}
```

#### Stop sequences

`stop` is a oneOf - a single string or an array of up to four strings. Build the value with the generated constructors, then point the field at it. The `From...` constructors return an `error` you should check in production code.

```go
// A single stop sequence.
var stop sdk.CreateChatCompletionRequest_Stop
_ = stop.FromCreateChatCompletionRequestStop0("\n\n")

// Or up to four sequences.
var stops sdk.CreateChatCompletionRequest_Stop
_ = stops.FromCreateChatCompletionRequestStop1([]string{"END", "STOP"})

options := &sdk.CreateChatCompletionRequest{Stop: &stop}
```

#### Response format (Structured Outputs)

`response_format` is a oneOf over plain text, JSON mode, and a JSON Schema. Use the matching `From...` constructor. Setting a JSON Schema with `Strict: ptr(true)` enables Structured Outputs, which forces the model to match your schema.

```go
schema := sdk.ResponseFormatJSONSchema{Type: sdk.JSONSchema}
schema.JSONSchema.Name = "weather"
schema.JSONSchema.Strict = ptr(true)
schema.JSONSchema.Schema = &sdk.ResponseFormatJSONSchemaSchema{
    "type": "object",
    "properties": map[string]any{
        "city": map[string]any{"type": "string"},
    },
    "required": []string{"city"},
}

var format sdk.CreateChatCompletionRequest_ResponseFormat
_ = format.FromResponseFormatJSONSchema(schema)

options := &sdk.CreateChatCompletionRequest{ResponseFormat: &format}
```

`FromResponseFormatJSONObject` (`{"type":"json_object"}`) and `FromResponseFormatText` (`{"type":"text"}`, the default) cover the other two variants.

#### Tool choice

When you attach tools (see [Tool calls](#tool-calls)), `tool_choice` controls whether and which tool the model calls. It is a oneOf over the string modes `none`, `auto`, `required` and a named-function choice:

```go
// Force the model to call at least one tool.
var choice sdk.ChatCompletionToolChoiceOption
_ = choice.FromChatCompletionToolChoiceOption0(sdk.ChatCompletionToolChoiceOption0Required)

// Or force one specific function by name.
named := sdk.ChatCompletionNamedToolChoice{Type: sdk.Function}
named.Function.Name = "get_current_weather"

var namedChoice sdk.ChatCompletionToolChoiceOption
_ = namedChoice.FromChatCompletionNamedToolChoice(named)

// Chain WithTools and WithOptions; `tools` comes from the Tool calls example.
resp, err := client.
    WithTools(&tools).
    WithOptions(&sdk.CreateChatCompletionRequest{ToolChoice: &choice}).
    GenerateContent(ctx, sdk.Openai, "openai/gpt-4o", messages)
```

`parallel_tool_calls` (default `true`) governs whether the model may emit several tool calls in one turn. Set `ParallelToolCalls: ptr(false)` to force them one at a time.

#### Deprecation: `MaxTokens`

`MaxTokens` still serializes to the wire, but it is deprecated in favor of `MaxCompletionTokens`, which also counts reasoning tokens and is compatible with o-series models. Prefer `MaxCompletionTokens` in new code.

### Vision (image input)

Use `NewImageContentPart` / `NewTextContentPart` and pass them via `NewImageMessage`.

```go
textPart, _ := sdk.NewTextContentPart("What is in this image?")
imagePart, _ := sdk.NewImageContentPart(
    "https://example.com/image.jpg",
    nil, // nil -> auto. Pass &sdk.ImageURLDetailHigh or &sdk.ImageURLDetailLow to override.
)

visionMessage, _ := sdk.NewImageMessage(sdk.User, []sdk.ContentPart{textPart, imagePart})

resp, err := client.GenerateContent(
    ctx,
    sdk.Anthropic,
    "anthropic/claude-opus-4-8",
    []sdk.Message{visionMessage},
)
```

Base64 data URLs are accepted as the image URL.

### Image generation

`CreateImage` generates images via the OpenAI-compatible `POST /v1/images/generations` endpoint. The method takes a provider, a `CreateImageRequest` with at least a `Prompt`, and returns an `ImagesResponse` with one or more generated images.

Not every provider implements the Images API. Requests routed to a provider that does not support it return a `400` error. Use chat completions for those providers.

```go
resp, err := client.CreateImage(ctx, sdk.Openai, sdk.CreateImageRequest{
    Prompt: "A cute cat sitting on a windowsill, digital art style",
    Model:  new("gpt-image-2"),
    N:      new(1),
    Size:   new("1024x1024"),
})
if err != nil {
    log.Fatalf("Error: %v", err)
}

for _, img := range resp.Data {
    if img.URL != nil {
        fmt.Println(*img.URL)
    }
}
```

The `CreateImageRequest` fields mirror the OpenAI `POST /v1/images/generations` body:

| Field            | Go type                             | Description                                                                 |
| ---------------- | ----------------------------------- | --------------------------------------------------------------------------- |
| `Prompt`         | `string`                            | A text description of the desired image (required).                         |
| `Model`          | `*string`                           | Model ID to use for image generation.                                       |
| `N`              | `*int`                              | Number of images to generate (1-10, default 1).                             |
| `Size`           | `*string`                           | Image size: `256x256`, `512x512`, `1024x1024`, `1024x1792`, or `1792x1024`. |
| `Quality`        | `*string`                           | Image quality: `standard` or `hd`.                                          |
| `ResponseFormat` | `*CreateImageRequestResponseFormat` | Response format: `url` (default) or `b64_json`.                             |

A runnable example lives at [sdk/examples/images](https://github.com/inference-gateway/sdk/tree/main/examples/images).

### Video generation and dubbing

`CreateVideo(ctx, provider, CreateVideoRequest) (*VideoJob, error)` posts the multipart body of the gateway's [Videos API](/api-reference/#videos-api). The gateway must run with `VIDEOS_ENABLED=true` - disabled, every call fails with `404`. Two providers serve it today: `elevenlabs` renders a clip from a prompt (the [audio-driven avatar](/api-reference/#audio-driven-avatars) flow, carried by `InputReference` and `Audio`), while `mirelo` [dubs a clip you upload](/api-reference/#dubbing-a-video) - send `Video` and the endpoint dubs instead of renders. Poll with `RetrieveVideo(ctx, provider, videoID)` and download the finished bytes with `DownloadVideoContent(ctx, provider, videoID)` - the returned `[]byte` is the raw MP4, ready for `os.WriteFile`.

```go
clip, _ := os.ReadFile("scene.mov")

var video openapi_types.File
video.InitFromBytes(clip, "scene.mov")

job, err := client.CreateVideo(ctx, sdk.Mirelo, sdk.CreateVideoRequest{
    Model:              "sfx-2.0",
    Prompt:             new("soft keyboard taps, gentle office ambience"),
    Seconds:            new("8"),
    Video:              &video,
    PreserveSpeech:     new(true),
    StartOffsetSeconds: new(float32(2)),
})
if err != nil {
    log.Fatalf("Error: %v", err)
}
```

The three dubbing inputs (wire names `video`, `preserve_speech` and `start_offset_seconds`):

| Field                | Go type               | Description                                                                                                                                                                          |
| -------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Video`              | `*openapi_types.File` | The clip to dub, built with `InitFromBytes(data, filename)`. Mutually exclusive with `InputReference` and `ReferenceImages` - sending it alongside either answers `400 Bad Request`. |
| `PreserveSpeech`     | `*bool`               | Keep the clip's own dialogue under the generated sound instead of replacing it.                                                                                                      |
| `StartOffsetSeconds` | `*float32`            | Where in the clip the scored window starts. Defaults to the beginning.                                                                                                               |

The remaining fields (`Model`, `Prompt`, `Seconds`, `Size`, `InputReference`, `ReferenceImages`, `Audio`) mirror the [CreateVideoRequest body](/api-reference/#videos-api) - the pointer ones are omitted from the request when left unset.

### Speech synthesis

`CreateSpeech(ctx, provider, CreateSpeechRequest) ([]byte, error)` synthesizes speech via the OpenAI-compatible `POST /v1/audio/speech` endpoint. Unlike the other methods it returns no struct - the `[]byte` is the raw audio in the requested `ResponseFormat` (`mp3` by default), ready to write to a file or stream to a player.

The endpoint is provider-gated: the gateway must run with `AUDIO_ENABLED=true` (otherwise every call fails with `404`), and only the OpenAI provider and the gateway's built-in `local/qwen3-tts` engine serve it (`llamacpp` speech is a work in progress and not supported yet). Anything else returns a `400` error carrying `The Audio API is not supported by this provider yet.`

```go
audio, err := client.CreateSpeech(ctx, sdk.Openai, sdk.CreateSpeechRequest{
    Model: "gpt-4o-mini-tts",
    Input: "What is Go?",
    Voice: "alloy",
})
if err != nil {
    log.Fatalf("Error: %v", err)
}

_ = os.WriteFile("speech.mp3", audio, 0o644)
```

The `CreateSpeechRequest` fields mirror the OpenAI `POST /v1/audio/speech` body:

| Field            | Go type                              | Description                                                                                                                                                            |
| ---------------- | ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Model`          | `string`                             | Model ID to use for speech synthesis, for example `gpt-4o-mini-tts` or `tts-1` (required).                                                                             |
| `Input`          | `string`                             | The text to synthesize, 4096 characters maximum (required).                                                                                                            |
| `Voice`          | `string`                             | Voice to speak with (required). OpenAI built-ins are `alloy`, `ash`, `ballad`, `coral`, `echo`, `fable`, `onyx`, `nova`, `sage`, `shimmer`, `verse`, `marin`, `cedar`. |
| `Instructions`   | `*string`                            | Extra guidance on how the voice should sound. Ignored by `tts-1` and `tts-1-hd`.                                                                                       |
| `ResponseFormat` | `*CreateSpeechRequestResponseFormat` | Audio format: `sdk.CreateSpeechRequestResponseFormatMp3` (default), `...Opus`, `...Aac`, `...Flac`, `...Wav`, or `...Pcm`.                                             |
| `Speed`          | `*float32`                           | Playback speed between `0.25` and `4.0` (default `1.0`).                                                                                                               |
| `ReferenceAudio` | `*[]byte`                            | Audio sample for zero-shot voice cloning, base64-encoded on the wire by `encoding/json`. Only `local/qwen3-tts` honors it today. OpenAI does not support cloning.      |

Pass `ReferenceAudio` the raw sample bytes - Go marshals `[]byte` to base64 automatically, so do not encode it yourself:

```go
sample, _ := os.ReadFile("my-voice-sample.wav")

audio, err := client.CreateSpeech(ctx, sdk.Provider(""), sdk.CreateSpeechRequest{
    Model:          "local/qwen3-tts",
    Input:          "This is my cloned voice speaking.",
    Voice:          "custom",
    ResponseFormat: new(sdk.CreateSpeechRequestResponseFormatWav),
    ReferenceAudio: &sample,
})
```

See the [Audio API reference](/api-reference/#audio-api) for the endpoint-level details. A runnable example lives at [sdk/examples/speech](https://github.com/inference-gateway/sdk/tree/main/examples/speech).

#### Sound effects and music generation

`CreateSFX(ctx, provider, CreateSFXRequest) ([]byte, error)` and `CreateMusic(ctx, provider, CreateMusicRequest) ([]byte, error)` are the `CreateSpeech` siblings for the gateway's [sound effects](/api-reference/#sound-effects) and [music](/api-reference/#music) extensions (`POST /v1/audio/sfx` and `POST /v1/audio/music`). Both have shipped since SDK `v1.38.0` and return the raw audio bytes in the requested `ResponseFormat` (`mp3` by default), exactly like `CreateSpeech` - there is no response struct. A provider without support answers `400 Bad Request`, which arrives as a Go error carrying the gateway's message and a `nil` slice.

The same `AUDIO_ENABLED=true` gate applies, and the gateway also needs the API key of the provider you call - `openai`, `elevenlabs` and `mirelo` serve the Audio API (for example `ELEVENLABS_API_KEY` for the calls below).

`CreateSFX` has two modes. Without a video it generates a sound from the text prompt:

```go
sfx, err := client.CreateSFX(ctx, sdk.Elevenlabs, sdk.CreateSFXRequest{
    Model:           "elevenlabs/eleven_text_to_sound_v2",
    Prompt:          "rain on a tin roof, steady",
    DurationSeconds: new(float32(10)),
    Loop:            new(true),
})
if err != nil {
    log.Fatalf("Error: %v", err)
}

_ = os.WriteFile("rain.mp3", sfx, 0o644)
```

With a video it scores the clip instead: set `Video` to an https URL or a `data:video/...` base64 URI, and `Output` to the track to return - `mix`, `sfx` or `speech`. `Prompt` becomes optional guidance:

```go
scored, err := client.CreateSFX(ctx, sdk.Elevenlabs, sdk.CreateSFXRequest{
    Model:  "elevenlabs/music_v2_5",
    Video:  new("https://example.com/clip.mp4"),
    Output: new(sdk.CreateSFXRequestOutputMix),
})
```

`CreateMusic` composes a clip from a prompt:

```go
music, err := client.CreateMusic(ctx, sdk.Elevenlabs, sdk.CreateMusicRequest{
    Model:           "elevenlabs/music_v2_5",
    Prompt:          "upbeat lo-fi hip hop with a warm piano loop",
    DurationSeconds: new(float32(30)),
    Instrumental:    new(true),
})
```

Runnable examples live at [sdk/examples/sfx](https://github.com/inference-gateway/sdk/tree/main/examples/sfx) (set `SFX_VIDEO_URL` to switch it to video scoring) and [sdk/examples/music](https://github.com/inference-gateway/sdk/tree/main/examples/music).

The `CreateSFXRequest` fields:

| Field                | Go type                           | Description                                                                                                                                              |
| -------------------- | --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Model`              | `string`                          | Model ID to use, for example `elevenlabs/eleven_text_to_sound_v2`, `mirelo/sfx-2.0`, or `elevenlabs/music_v2_5` to score a video (required).             |
| `Prompt`             | `string`                          | Description of the sound to generate. Required unless `Video` is set, where it is optional guidance.                                                     |
| `DurationSeconds`    | `*float32`                        | Length of the generated audio - the clip length for a text prompt, the scored window for a video. Omit for a provider-chosen length.                     |
| `PromptInfluence`    | `*float32`                        | Text prompt only. How closely the generation follows the prompt. Only models with prompt-influence support honor it.                                     |
| `Loop`               | `*bool`                           | Text prompt only. Generate a clip that loops seamlessly.                                                                                                 |
| `Video`              | `*string`                         | Video to score, as an https URL or a `data:video/...` base64 URI. The gateway never downloads the URL itself.                                            |
| `PreserveSpeech`     | `*bool`                           | Video input only. Keep the clip's own speech under the generated sound.                                                                                  |
| `StartOffsetSeconds` | `*float32`                        | Video input only. Where in the clip the scored window starts.                                                                                            |
| `Output`             | `*CreateSFXRequestOutput`         | Video input only. Which track to return: `sdk.CreateSFXRequestOutputMix`, `...OutputSFX`, or `...OutputSpeech`.                                          |
| `ResponseFormat`     | `*CreateSFXRequestResponseFormat` | Audio format: `sdk.CreateSFXRequestResponseFormatMp3` (default), `...Opus`, `...Aac`, `...Flac`, or `...Pcm`. There is no `wav` option on this endpoint. |

The `CreateMusicRequest` fields:

| Field             | Go type                             | Description                                                                                                                                                |
| ----------------- | ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Model`           | `string`                            | Model ID to use for music generation, for example `elevenlabs/music_v2_5` (required).                                                                      |
| `Prompt`          | `string`                            | Description of the music to compose - genre, mood, instruments, tempo (required).                                                                          |
| `DurationSeconds` | `*float32`                          | Length of the clip. Omit to let the provider pick a length that fits the prompt.                                                                           |
| `Instrumental`    | `*bool`                             | Guarantee the generated clip has no vocals.                                                                                                                |
| `ResponseFormat`  | `*CreateMusicRequestResponseFormat` | Audio format: `sdk.CreateMusicRequestResponseFormatMp3` (default), `...Opus`, `...Aac`, `...Flac`, or `...Pcm`. There is no `wav` option on this endpoint. |

### Transcription

`CreateTranscription(ctx, provider, CreateTranscriptionRequest) (*CreateTranscriptionResponseVerboseJSON, error)` uploads an audio file as `multipart/form-data` to [`POST /v1/audio/transcriptions`](/api-reference/#transcription-local-whisper-tiny). `json` and `verbose_json` responses are decoded into the result, and `text`, `srt` and `vtt` land in its `Text` field. Pass an empty `Provider` to let the gateway route from the model prefix. The gateway must run with `TRANSCRIPTIONS_ENABLED=true` (otherwise every call fails with `404`), and the built-in `local/whisper-tiny` engine is the only model today - a provider model answers `400`.

```go
import openapi_types "github.com/oapi-codegen/runtime/types"

var file openapi_types.File
file.InitFromBytes(wavBytes, "speech.wav")
result, err := client.CreateTranscription(ctx, "", sdk.CreateTranscriptionRequest{
    File:  file,
    Model: "local/whisper-tiny",
})
if err != nil {
    log.Fatalf("Error: %v", err)
}
fmt.Println(result.Text)
```

A runnable example lives at [sdk/examples/transcription](https://github.com/inference-gateway/sdk/tree/main/examples/transcription).

### Models, tools, and health

`ListModels` returns every model across all configured providers, while `ListProviderModels` scopes the listing to a single `Provider`. `ListModelsWithParams` takes a `ListModelsParams` with `Provider`, `Include`, `InputModalities` and `OutputModalities` for a listing narrowed by modality - see [List All Models](/api-reference/#list-all-models) for the matching rule. `MCPJSONRPC` calls the gateway's MCP endpoint (`POST /mcp`) - build the request with `sdk.NewMCPJSONRPCRequest(id, method, params)` using `sdk.ToolsList` to discover tools or `sdk.ToolsCall` to run one - and requires MCP to be exposed (`MCP_ENABLED=true` and `MCP_EXPOSE=true`). Otherwise it returns an error. JSON-RPC-level failures arrive in the envelope's `Error` field rather than as a Go error, and the `_meta` block and MCP headers the protocol requires are derived from the request. `GetMCPProtectedResourceMetadata` fetches the [RFC 9728](https://datatracker.ietf.org/doc/html/rfc9728) document for that endpoint. Unlike the other SDKs, Go's `HealthCheck` returns an `error` rather than a `bool` - it probes the gateway's root `/health` endpoint and returns `nil` when the gateway is healthy.

```go
client := sdk.NewClient(&sdk.ClientOptions{
    BaseURL: "http://localhost:8080/v1",
})
ctx := context.Background()

// Liveness probe - a nil error means healthy.
if err := client.HealthCheck(ctx); err != nil {
    log.Fatalf("gateway is not healthy: %v", err)
}

// Every model across all configured providers.
models, err := client.ListModels(ctx)
if err != nil {
    log.Fatalf("list models: %v", err)
}
for _, model := range models.Data {
    fmt.Printf("model: %s (served by %s)\n", model.ID, model.ServedBy)
}

// Narrow the listing to a single provider.
groqModels, err := client.ListProviderModels(ctx, sdk.Groq)
if err != nil {
    log.Fatalf("list provider models: %v", err)
}
fmt.Printf("provider: %s\n", *groqModels.Provider)

// Or scope to NVIDIA's GPU-served catalog.
nvidiaModels, err := client.ListProviderModels(ctx, sdk.Nvidia)
if err != nil {
    log.Fatalf("list provider models: %v", err)
}
fmt.Printf("provider: %s\n", *nvidiaModels.Provider)

// Discover the built-in models that transcribe audio to text.
local, audio, text := sdk.Local, []sdk.Modality{sdk.ModalityAudio}, []sdk.Modality{sdk.ModalityText}
transcribers, err := client.ListModelsWithParams(ctx, sdk.ListModelsParams{Provider: &local, InputModalities: &audio, OutputModalities: &text})
if err != nil {
    log.Fatalf("list transcribers: %v", err)
}
for _, model := range transcribers.Data {
    fmt.Printf("transcriber: %s\n", model.ID)
}

// MCP tools (requires MCP exposed on the gateway).
listReq, err := sdk.NewMCPJSONRPCRequest(1, sdk.ToolsList, nil)
if err != nil {
    log.Fatalf("build tools/list: %v", err)
}
listed, err := client.MCPJSONRPC(ctx, listReq)
if err != nil {
    log.Fatalf("tools/list: %v", err)
}
// Result is an untyped JSON object, so assert the shape you need.
if tools, ok := (*listed.Result)["tools"].([]any); ok {
    for _, tool := range tools {
        fmt.Printf("tool: %v\n", tool.(map[string]any)["name"])
    }
}

// Run one of them.
callReq, err := sdk.NewMCPJSONRPCRequest(2, sdk.ToolsCall, map[string]any{
    "name": "mcp_deepwiki_ask_question",
    "arguments": map[string]any{
        "repoName": "inference-gateway/inference-gateway",
        "question": "How is MCP wired up?",
    },
})
if err != nil {
    log.Fatalf("build tools/call: %v", err)
}
called, err := client.MCPJSONRPC(ctx, callReq)
if err != nil {
    log.Fatalf("tools/call: %v", err)
}
if called.Error != nil {
    log.Fatalf("tool call failed: %s", called.Error.Message)
}

// Who mints tokens for POST /mcp (needs AUTH_ENABLED=true).
metadata, err := client.GetMCPProtectedResourceMetadata(ctx)
if err != nil {
    log.Fatalf("protected resource metadata: %v", err)
}
fmt.Printf("authorization servers: %v\n", metadata.AuthorizationServers)
```

`ListModelsResponse.Provider` is a `*Provider`, so dereference it (`*groqModels.Provider`) when you read the scoped listing's provider back.

#### Requesting per-model metadata

`ListModels` and `ListProviderModels` accept optional variadic `include` values that request additional per-model fields from the gateway. Pass `sdk.ListModelsParamsIncludeContextWindow` to populate `Model.ContextWindow`, or `sdk.ListModelsParamsIncludePricing` for pricing data. Multiple values are joined as `?include=context_window,pricing`.

`Model.ContextWindow` is `nil` when not requested, populated when the gateway resolves a window, and an explicit `null` from the gateway when requested but unresolvable (for example, a local provider with no runtime window).

```go
// Request context_window for every model.
detailedModels, err := client.ListModels(ctx, sdk.ListModelsParamsIncludeContextWindow)
if err != nil {
    log.Fatalf("list models: %v", err)
}
for _, model := range detailedModels.Data {
    if model.ContextWindow != nil {
        fmt.Printf("%s context window: %d tokens (source: %s)\n",
            model.ID, model.ContextWindow.Tokens, model.ContextWindow.Source)
    }
}

// Combine with a provider filter and request both context_window and pricing.
providerModels, err := client.ListProviderModels(
    ctx, sdk.Groq,
    sdk.ListModelsParamsIncludeContextWindow,
    sdk.ListModelsParamsIncludePricing,
)
if err != nil {
    log.Fatalf("list provider models: %v", err)
}
for _, model := range providerModels.Data {
    if model.ContextWindow != nil {
        fmt.Printf("%s: %d tokens\n", model.ID, model.ContextWindow.Tokens)
    }
}
```

Example JSON output for a model with `include=context_window`:

```json
{
  "id": "llama-3.1-8b-instruct",
  "object": "model",
  "created": 1741879542,
  "owned_by": "Meta",
  "served_by": "llamacpp",
  "context_window": {
    "tokens": 4096,
    "source": "runtime"
  }
}
```

### Middleware bypass

`WithMiddlewareOptions` is a Go-only escape hatch that controls gateway middleware for subsequent requests. `SkipMCP` sends `X-MCP-Bypass: true` to skip MCP processing. `DirectProvider` sends `X-Direct-Provider: true`, but the gateway ignores that header, so the option has no effect. Both flags are off by default, and the call clears any bypass header it does not set.

```go
resp, err := client.
    WithMiddlewareOptions(&sdk.MiddlewareOptions{
        SkipMCP: true,
    }).
    GenerateContent(
        ctx,
        sdk.Deepseek,
        "deepseek/deepseek-v4-flash",
        []sdk.Message{
            {Role: sdk.User, Content: sdk.NewMessageContent("Answer without MCP tooling.")},
        },
    )
```

You can also set the header yourself:

```go
resp, err := client.
    WithHeader("X-MCP-Bypass", "true").
    GenerateContent(ctx, sdk.Deepseek, "deepseek/deepseek-v4-flash", messages)
```

A gateway build that does not recognize the bypass runs the full middleware chain anyway. A runnable walkthrough lives in [sdk/examples/middleware-bypass](https://github.com/inference-gateway/sdk/tree/main/examples/middleware-bypass).

### Custom headers

Set headers globally through `ClientOptions.Headers`, or chain them onto an existing client with `WithHeaders` (a map) and `WithHeader` (a single name/value pair). All three apply to every subsequent request, so reach for them when you need tenancy tags, tracing IDs, or provider-specific passthrough headers.

```go
// Set on construction.
client := sdk.NewClient(&sdk.ClientOptions{
    BaseURL: "http://localhost:8080/v1",
    Headers: map[string]string{
        "X-Tenant-ID": "acme",
    },
})

// Or chain onto an existing client.
client = client.
    WithHeader("X-Trace-Id", "checkout-flow").
    WithHeaders(map[string]string{
        "X-Env":    "staging",
        "X-Caller": "batch-job",
    })
```

### Retry and backoff

Retries are on by default: every request method runs through an exponential-backoff loop that retries transient transport errors plus the retryable status codes `408`, `429`, `500`, `502`, `503`, and `504`. On a `429` the client reads the response's `Retry-After` header (seconds or an HTTP-date) and waits that long instead of its computed backoff, but only while the requested wait is at most `MaxBackoffSec`. Tune or disable all of this through `ClientOptions.RetryConfig`.

| Field                  | Type                                                | Default                        | Purpose                                                                                                                        |
| ---------------------- | --------------------------------------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `Enabled`              | `bool`                                              | `true`                         | Master switch. Set `false` to issue each request exactly once.                                                                 |
| `MaxAttempts`          | `int`                                               | `3`                            | Total attempts, including the initial request. A value below `1` sends the request exactly once, the same as `Enabled: false`. |
| `InitialBackoffSec`    | `int`                                               | `2`                            | Delay before the first retry, in seconds.                                                                                      |
| `MaxBackoffSec`        | `int`                                               | `30`                           | Ceiling for the computed backoff, in seconds.                                                                                  |
| `BackoffMultiplier`    | `int`                                               | `2`                            | Factor the delay grows by on each attempt.                                                                                     |
| `RetryableStatusCodes` | `[]int`                                             | `408, 429, 500, 502, 503, 504` | Status codes that trigger a retry. Replaces the defaults when set.                                                             |
| `OnRetry`              | `func(attempt int, err error, delay time.Duration)` | `nil`                          | Callback fired before each retry - handy for logging.                                                                          |

```go
client := sdk.NewClient(&sdk.ClientOptions{
    BaseURL: "http://localhost:8080/v1",
    RetryConfig: &sdk.RetryConfig{
        Enabled:              true,
        MaxAttempts:          5,
        InitialBackoffSec:    1,
        MaxBackoffSec:        20,
        BackoffMultiplier:    2,
        RetryableStatusCodes: []int{429, 503},
        OnRetry: func(attempt int, err error, delay time.Duration) {
            log.Printf("retry %d after %s: %v", attempt, delay, err)
        },
    },
})
```

Leave `RetryConfig` nil to inherit the defaults above, or set `Enabled: false` to turn retries off entirely.

#### Rate limits and the quota wall

A `Retry-After` longer than `MaxBackoffSec` (when `MaxBackoffSec` is greater than 0) is treated as a quota wall: the client stops without retrying and returns a `*sdk.RateLimitError` instead of sleeping through a wait it was never configured to tolerate. The error carries the gateway's `StatusCode`, its `Message` (the `{"error": ...}` message, or the raw body when the response is not JSON) and `RetryAfter`, so callers can schedule their own retry.

```go
resp, err := client.GenerateContent(ctx, sdk.Openai, "openai/gpt-4o", messages)

var rateLimitErr *sdk.RateLimitError
if errors.As(err, &rateLimitErr) {
    log.Printf("rate limited: %s, retry in %s", rateLimitErr.Message, rateLimitErr.RetryAfter)
    return
}
```

A `429` without a `Retry-After` header, or with one inside `MaxBackoffSec`, is retried as usual.

#### Cancellation preserves the underlying error

Cancelling the request mid-retry keeps the failure that triggered the backoff. If the context is cancelled (or its deadline expires) while the retry loop is sleeping between attempts, the returned error wraps both the last transport or HTTP error that caused the retry and the cancellation cause, formatted as `<last error> (cancelled while retrying: <context error>)`. `errors.Is(err, context.Canceled)` and `errors.Is(err, context.DeadlineExceeded)` still report the cancellation, and the underlying HTTP status stays readable in the error message and through `errors.Is` / `errors.As`. Bounding a slow request by cancelling its context no longer collapses every failure into a bare `context canceled` / `context deadline exceeded` and hides why the request was being retried.

```go
ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
defer cancel()

resp, err := client.GenerateContent(ctx, sdk.Openai, "openai/gpt-4o", messages)
if err != nil {
    // The deadline can fire mid-retry, but the HTTP 500 that triggered the
    // backoff is still visible, e.g.:
    //   "... HTTP 500 ... (cancelled while retrying: context deadline exceeded)".
    if errors.Is(err, context.DeadlineExceeded) {
        log.Printf("gave up mid-retry, underlying failure preserved: %v", err)
    }
}
```

### Client options

`NewClient` takes a `ClientOptions` struct. Only `BaseURL` is required.

| Field         | Type                    | Default      | Purpose                                                        |
| ------------- | ----------------------- | ------------ | -------------------------------------------------------------- |
| `BaseURL`     | `string`                | _(required)_ | Gateway base URL, including the `/v1` suffix.                  |
| `APIKey`      | `string`                | -            | Sent as an `Authorization: Bearer` header on every request.    |
| `Timeout`     | `time.Duration`         | none         | Per-request timeout. Unset means no client-side timeout.       |
| `Tools`       | `*[]ChatCompletionTool` | `nil`        | Default tools attached to every request (see Tool calls).      |
| `Headers`     | `map[string]string`     | `nil`        | Custom headers merged into every request (see Custom headers). |
| `RetryConfig` | `*RetryConfig`          | _(built-in)_ | Retry/backoff tuning (see Retry and backoff).                  |

## Rust

The Rust SDK is async-only (Tokio) and exposes the gateway over a typed `InferenceGatewayAPI` trait for easy mocking in tests.

- Crate: [`inference-gateway-sdk`](https://crates.io/crates/inference-gateway-sdk) (latest: `0.39.0`)
- Repository: [inference-gateway/rust-sdk](https://github.com/inference-gateway/rust-sdk)
- Examples: [rust-sdk/examples](https://github.com/inference-gateway/rust-sdk/tree/main/examples)

```bash
cargo add inference-gateway-sdk
```

### Client setup

`InferenceGatewayClient::new(base_url)` targets an explicit gateway URL. `new_default()` instead reads the `INFERENCE_GATEWAY_URL` environment variable, falling back to `http://localhost:8080/v1` when it is unset. Both return an owned client. The builders below consume and return `self`, so chain them before issuing a request.

```rust
use std::time::Duration;

use inference_gateway_sdk::InferenceGatewayClient;

// Explicit base URL.
let client = InferenceGatewayClient::new("http://localhost:8080/v1");

// Or read INFERENCE_GATEWAY_URL (falls back to http://localhost:8080/v1).
let client = InferenceGatewayClient::new_default()
    .with_token("my-api-token") // Bearer token sent on every request.
    .with_max_tokens(Some(1024)) // Cap tokens generated per request.
    .with_temperature(Some(0.2)) // Sampling temperature for chat completions.
    .with_timeout(Duration::from_secs(30)); // Total per-request timeout.
```

| Builder                         | Argument                          | Purpose                                                                                           |
| ------------------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------- |
| `with_token(token)`             | `impl Into<String>`               | Bearer token sent on every request.                                                               |
| `with_max_tokens(max_tokens)`   | `Option<i64>`                     | Upper bound on tokens generated per request. `None` clears a previously set cap.                  |
| `with_temperature(temperature)` | `Option<f64>`                     | Sampling temperature (`0.0` - `2.0`) for chat completions. `None` keeps the API default of `1.0`. |
| `with_timeout(timeout)`         | `std::time::Duration`             | Total timeout for every request made by this client. Unset means no client-side timeout.          |
| `with_tools(tools)`             | `Option<Vec<ChatCompletionTool>>` | Default tools attached to non-streaming requests (see Tool calls).                                |

`with_temperature` applies to both streaming and non-streaming chat completions. Because `temperature` is not optional in the schema, the value is only sent when you configure it. Otherwise the gateway's default stands.

::: warning `with_timeout` also bounds streaming

The timeout covers reading the response body, not just establishing the request, so a streaming call is cut off once it elapses. Do not set a short timeout on a client you use for `generate_content_stream` - size it for the full length of the stream, or keep a separate client for streaming.

:::

### Chat completion

```rust
use inference_gateway_sdk::{
    CreateChatCompletionResponse, GatewayError, InferenceGatewayAPI, InferenceGatewayClient,
    Message, MessageContent, MessageRole, Provider,
};

fn message(role: MessageRole, text: &str) -> Message {
    Message {
        role,
        content: MessageContent::String(text.to_string()),
        reasoning: None,
        reasoning_content: None,
        tool_call_id: None,
        tool_calls: Vec::new(),
    }
}

#[tokio::main]
async fn main() -> Result<(), GatewayError> {
    let client = InferenceGatewayClient::new("http://localhost:8080/v1");

    let response: CreateChatCompletionResponse = client
        .generate_content(
            Provider::Deepseek,
            "deepseek-v4-flash",
            vec![
                message(MessageRole::System, "You are a helpful assistant."),
                message(MessageRole::User, "What is Rust?"),
            ],
        )
        .await?;

    println!("{:?}", response.choices[0].message.content);
    Ok(())
}
```

### Streaming

`generate_content_stream` returns a `Stream` of typed SSE events. Pin it and iterate with `StreamExt::next`.

```rust
use futures_util::{pin_mut, StreamExt};
use inference_gateway_sdk::{
    CreateChatCompletionStreamResponse, GatewayError, InferenceGatewayAPI,
    InferenceGatewayClient, MessageRole, Provider,
};

#[tokio::main]
async fn main() -> Result<(), GatewayError> {
    let client = InferenceGatewayClient::new("http://localhost:8080/v1");
    let stream = client.generate_content_stream(
        Provider::Deepseek,
        "deepseek-v4-flash",
        vec![message(MessageRole::User, "Write a poem")],
    );
    pin_mut!(stream);

    while let Some(event) = stream.next().await {
        let event = event?;
        if event.data == "[DONE]" {
            break;
        }
        let chunk: CreateChatCompletionStreamResponse = serde_json::from_str(&event.data)?;
        if let Some(choice) = chunk.choices.first() {
            if let Some(content) = choice.delta.content.as_ref() {
                print!("{}", content);
            }
        }
    }
    Ok(())
}
```

### Tool calls

Attach tools with `with_tools`. Tool calls show up on `choice.message.tool_calls`. Reply to them with `MessageRole::Tool` messages carrying the matching `tool_call_id`.

```rust
use inference_gateway_sdk::{
    ChatCompletionTool, ChatCompletionToolType, FunctionObject, FunctionParameters,
    GatewayError, InferenceGatewayAPI, InferenceGatewayClient, MessageRole, Provider,
};
use serde_json::json;

#[tokio::main]
async fn main() -> Result<(), GatewayError> {
    let client = InferenceGatewayClient::new("http://localhost:8080/v1");

    let parameters = json!({
        "type": "object",
        "properties": {
            "location": { "type": "string", "description": "City and state" }
        },
        "required": ["location"]
    });
    let tools = vec![ChatCompletionTool {
        type_: ChatCompletionToolType::Function,
        function: FunctionObject {
            name: "get_current_weather".to_string(),
            description: Some("Get the weather for a location".to_string()),
            parameters: Some(FunctionParameters(parameters.as_object().unwrap().clone())),
            strict: false,
        },
    }];

    let response = client
        .with_tools(Some(tools))
        .generate_content(
            Provider::Deepseek,
            "deepseek-v4-flash",
            vec![message(MessageRole::User, "What is the weather in Berlin?")],
        )
        .await?;

    if let Some(choice) = response.choices.first() {
        for call in &choice.message.tool_calls {
            println!("tool: {} args: {}", call.function.name, call.function.arguments);
        }
    }
    Ok(())
}
```

`function.arguments` arrives as a JSON-encoded string (the OpenAI wire format), not a structured object. Rather than hand-parsing it, call `parse_arguments::<T>()` on the tool-call function to deserialize straight into any `serde::Deserialize` type.

```rust
use serde::Deserialize;

#[derive(Debug, Deserialize)]
struct WeatherArgs {
    location: String,
}

if let Some(choice) = response.choices.first() {
    for call in &choice.message.tool_calls {
        // `arguments` is a JSON string; parse it into your own type.
        let args: WeatherArgs = call.function.parse_arguments()?;
        println!("tool: {} location: {}", call.function.name, args.location);
    }
}
```

### Request parameters

`generate_content` and `generate_content_stream` take only the provider, model, and messages. Internally they build a `CreateChatCompletionRequest`, shaping it through the client's two request builders - `with_tools` sets the `tools` list and `with_max_tokens` sets the (now-deprecated) `max_tokens` - and filling every remaining field from the schema default via the type's `Default` impl. The other OpenAI-compatible fields (sampling controls, penalties, structured outputs, tool choice, and so on) are not yet surfaced through a client builder, but they are public on `CreateChatCompletionRequest`, which is re-exported from the crate root with every field `pub`. Construct one with `..Default::default()` to serialize a request, assert against it in tests, or return it from a mock of the `InferenceGatewayAPI` trait.

```rust
use inference_gateway_sdk::{
    CreateChatCompletionRequest, CreateChatCompletionRequestReasoningEffort, MessageRole,
};

// `message` is the helper from the Chat completion example above.
let request = CreateChatCompletionRequest {
    model: "openai/gpt-4o".to_string(),
    messages: vec![message(MessageRole::User, "Summarize the CAP theorem.")],
    temperature: 0.7,                   // 0-2, default 1
    top_p: 0.9,                         // 0-1, default 1
    seed: Some(42),                     // best-effort determinism
    user: Some("user-123".to_string()), // end-user identifier
    reasoning_effort: Some(CreateChatCompletionRequestReasoningEffort::Low),
    max_completion_tokens: Some(512),   // upper bound incl. reasoning tokens
    ..Default::default()
};
```

Seven fields carry a schema `default:` and are generated as non-`Option`, so they serialize on every request even when you leave them untouched: `temperature` (`1.0`), `top_p` (`1.0`), `n` (`1`), `frequency_penalty` (`0.0`), `presence_penalty` (`0.0`), `logprobs` (`false`), and `parallel_tool_calls` (`true`). This is a wire-format change from earlier releases - and from the Python and Go SDKs, which omit unset fields - so a bare Rust request now ships these documented defaults. The remaining optional fields stay off the wire until you set them (`logit_bias` and `tools` are skipped while empty - the rest are `Option<...>`).

The full set of request fields on `CreateChatCompletionRequest`:

| Field                   | Rust type                                            | Values                                                           | Notes                                        |
| ----------------------- | ---------------------------------------------------- | ---------------------------------------------------------------- | -------------------------------------------- |
| `temperature`           | `f64`                                                | `0`-`2` (default `1`)                                            | Always sent. Tune this or `top_p`            |
| `top_p`                 | `f64`                                                | `0`-`1` (default `1`)                                            | Always sent. Nucleus sampling mass           |
| `n`                     | `NonZeroU64`                                         | `1`-`128` (default `1`)                                          | Always sent. Number of choices to generate   |
| `stop`                  | `Option<CreateChatCompletionRequestStop>`            | string or up to 4 strings                                        | Untagged union - see below                   |
| `frequency_penalty`     | `f64`                                                | `-2`-`2` (default `0`)                                           | Always sent. Penalize by existing frequency  |
| `presence_penalty`      | `f64`                                                | `-2`-`2` (default `0`)                                           | Always sent. Penalize already-present tokens |
| `seed`                  | `Option<i64>`                                        | any integer                                                      | Best-effort deterministic sampling           |
| `logprobs`              | `bool`                                               | default `false`                                                  | Always sent. Return token log probabilities  |
| `top_logprobs`          | `Option<i64>`                                        | `0`-`20`                                                         | Requires `logprobs = true`                   |
| `logit_bias`            | `HashMap<String, i64>`                               | bias `-100`-`100`                                                | Maps token ID to bias. Omitted when empty    |
| `response_format`       | `Option<CreateChatCompletionRequestResponseFormat>`  | text / json_object / json_schema                                 | Untagged union - see below                   |
| `tool_choice`           | `Option<ChatCompletionToolChoiceOption>`             | `none` / `auto` / `required` / named                             | Untagged union - see below                   |
| `parallel_tool_calls`   | `bool`                                               | default `true`                                                   | Always sent. Allow parallel tool calls       |
| `reasoning_effort`      | `Option<CreateChatCompletionRequestReasoningEffort>` | `none` / `minimal` / `low` / `medium` / `high` / `xhigh` / `max` | Reasoning models only, `none` turns it off   |
| `user`                  | `Option<String>`                                     | any string                                                       | End-user identifier for abuse monitoring     |
| `max_completion_tokens` | `Option<i64>`                                        | any integer                                                      | Upper bound incl. reasoning tokens           |
| `max_tokens`            | `Option<i64>`                                        | any integer                                                      | **Deprecated** - use `max_completion_tokens` |

#### Log probabilities and logit bias

Set `logprobs` to `true` to receive per-token log probabilities on each choice, and `top_logprobs` (0-20) to also list the most likely alternatives at each position - `top_logprobs` requires `logprobs = true`. `logit_bias` is a `HashMap` that maps a token ID (as a string) to a bias from -100 to 100, and is omitted from the wire while it is empty.

```rust
use std::collections::HashMap;
use inference_gateway_sdk::{CreateChatCompletionRequest, MessageRole};

let request = CreateChatCompletionRequest {
    model: "openai/gpt-4o".to_string(),
    messages: vec![message(MessageRole::User, "Pick a number.")],
    logprobs: true,                                            // always present; flip to opt in
    top_logprobs: Some(5),                                     // 0-20; requires logprobs = true
    logit_bias: HashMap::from([("50256".to_string(), -100)]),  // token ID -> bias (-100..100)
    ..Default::default()
};
```

#### Stop sequences

`stop` is a `oneOf` - a single string or an array of up to four strings - that typify emits as the `#[serde(untagged)]` enum `CreateChatCompletionRequestStop`. Build the variant you need and assign it to the field.

```rust
use inference_gateway_sdk::CreateChatCompletionRequestStop;

// A single stop sequence.
let stop = CreateChatCompletionRequestStop::String("\n\n".to_string());

// Or up to four sequences.
let stop = CreateChatCompletionRequestStop::Array(vec!["END".to_string(), "STOP".to_string()]);
```

#### Response format (Structured Outputs)

`response_format` is the untagged enum `CreateChatCompletionRequestResponseFormat` over plain text, JSON mode, and a JSON Schema. Each variant disambiguates on its inner `type` field. Setting a schema with `strict: true` enables Structured Outputs, which forces the model to match it. Only a subset of JSON Schema is supported when `strict` is `true`.

```rust
use inference_gateway_sdk::{
    CreateChatCompletionRequestResponseFormat, ResponseFormatJsonObject,
    ResponseFormatJsonObjectType, ResponseFormatJsonSchema, ResponseFormatJsonSchemaJsonSchema,
    ResponseFormatJsonSchemaSchema, ResponseFormatJsonSchemaType,
};
use serde_json::json;

// JSON mode: constrain the model to syntactically valid JSON.
let response_format =
    CreateChatCompletionRequestResponseFormat::JsonObject(ResponseFormatJsonObject {
        type_: ResponseFormatJsonObjectType::JsonObject,
    });

// Structured Outputs: pin the response to a JSON Schema.
let schema = json!({
    "type": "object",
    "properties": { "city": { "type": "string" } },
    "required": ["city"]
});
let response_format =
    CreateChatCompletionRequestResponseFormat::JsonSchema(ResponseFormatJsonSchema {
        type_: ResponseFormatJsonSchemaType::JsonSchema,
        json_schema: ResponseFormatJsonSchemaJsonSchema {
            name: "city".to_string(),
            description: None,
            schema: Some(ResponseFormatJsonSchemaSchema(schema.as_object().unwrap().clone())),
            strict: true,
        },
    });
```

The plain-text default is `CreateChatCompletionRequestResponseFormat::Text(ResponseFormatText { type_: ResponseFormatTextType::Text })`. Each enum also has `From` impls for its variants, so `.into()` works where the target type is known.

#### Tool choice

When you attach tools with `with_tools` (see the Tool calls example above), `tool_choice` controls whether and which tool the model calls. It is the untagged enum `ChatCompletionToolChoiceOption` over the string modes (`None`, `Auto`, `Required`) and a named function.

```rust
use inference_gateway_sdk::{
    ChatCompletionNamedToolChoice, ChatCompletionNamedToolChoiceFunction,
    ChatCompletionToolChoiceOption, ChatCompletionToolChoiceOptionString, ChatCompletionToolType,
};

// Force the model to call at least one tool.
let tool_choice =
    ChatCompletionToolChoiceOption::String(ChatCompletionToolChoiceOptionString::Required);

// Or force one specific function by name.
let tool_choice = ChatCompletionToolChoiceOption::ChatCompletionNamedToolChoice(
    ChatCompletionNamedToolChoice {
        type_: ChatCompletionToolType::Function,
        function: ChatCompletionNamedToolChoiceFunction {
            name: "get_current_weather".to_string(),
        },
    },
);
```

`parallel_tool_calls` (default `true`, always sent) governs whether the model may emit several tool calls in one turn. Set it to `false` to force them one at a time.

#### Deprecation: `max_tokens`

`with_max_tokens` still populates `max_tokens` for backward compatibility, and the field continues to serialize, but `max_tokens` is deprecated in favor of `max_completion_tokens`, which also counts reasoning tokens and is compatible with o-series models. There is no dedicated builder for `max_completion_tokens` yet - set it on the request struct, as in the example above - so prefer it in new code.

### Vision (image input)

`MessageContent` is an enum: `String(...)` for plain text, `Array(Vec<ContentPart>)` for multimodal. Build image messages with `ContentPart::ImageContentPart`.

```rust
use inference_gateway_sdk::{
    ContentPart, ImageContentPart, ImageContentPartType, ImageUrl, InferenceGatewayAPI,
    InferenceGatewayClient, Message, MessageContent, MessageRole, Provider, TextContentPart,
    TextContentPartType,
};

let parts = vec![
    ContentPart::TextContentPart(TextContentPart {
        type_: TextContentPartType::Text,
        text: "What is in this image?".to_string(),
    }),
    ContentPart::ImageContentPart(ImageContentPart {
        type_: ImageContentPartType::ImageUrl,
        image_url: ImageUrl {
            url: "https://example.com/image.jpg".to_string(),
            detail: None,
        },
    }),
];

let vision_message = Message {
    role: MessageRole::User,
    content: MessageContent::Array(parts),
    reasoning: None,
    reasoning_content: None,
    tool_call_id: None,
    tool_calls: Vec::new(),
};

let response = client
    .generate_content(Provider::Anthropic, "claude-opus-4-8", vec![vision_message])
    .await?;
```

### Speech synthesis

`create_speech(provider, request) -> Result<Vec<u8>, GatewayError>` synthesizes speech via the OpenAI-compatible [`POST /v1/audio/speech`](/api-reference/#audio-api) endpoint. Unlike the other methods it deserializes nothing - the `Vec<u8>` is the raw audio in the requested `response_format` (`mp3` by default), ready to write to a file or stream to a player. The `provider` argument is an `Option<Provider>`: pass `Some(...)` to pin the request to one provider, or `None` to let the gateway route it from the model prefix.

The endpoint is gated twice: the gateway must run with `AUDIO_ENABLED=true` (otherwise every call fails with `404`), and only the OpenAI provider and the gateway's built-in `local/qwen3-tts` engine serve it (`llamacpp` speech is a work in progress and not supported yet). Anything else resolves to `GatewayError::BadRequest("The Audio API is not supported by this provider yet.")`.

```rust
use inference_gateway_sdk::{
    CreateSpeechRequest, GatewayError, InferenceGatewayAPI, InferenceGatewayClient, Provider,
};

#[tokio::main]
async fn main() -> Result<(), GatewayError> {
    let client = InferenceGatewayClient::new_default();

    let audio = client
        .create_speech(
            Some(Provider::Openai),
            CreateSpeechRequest {
                model: "gpt-4o-mini-tts".to_string(),
                input: "What is Rust?".parse().expect("within 4096 characters"),
                voice: "alloy".to_string(),
                ..Default::default()
            },
        )
        .await?;

    std::fs::write("speech.mp3", audio).expect("write speech.mp3");
    Ok(())
}
```

The `CreateSpeechRequest` fields mirror the OpenAI `POST /v1/audio/speech` body:

| Field             | Rust type                                 | Description                                                                                                                                                            |
| ----------------- | ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `model`           | `String`                                  | Model ID to use for speech synthesis, for example `gpt-4o-mini-tts` or `tts-1` (required).                                                                             |
| `input`           | `CreateSpeechRequestInput`                | The text to synthesize, 4096 characters maximum (required). A validating newtype - build it with `.parse()`, which rejects longer strings.                             |
| `voice`           | `String`                                  | Voice to speak with (required). OpenAI built-ins are `alloy`, `ash`, `ballad`, `coral`, `echo`, `fable`, `onyx`, `nova`, `sage`, `shimmer`, `verse`, `marin`, `cedar`. |
| `instructions`    | `Option<CreateSpeechRequestInstructions>` | Extra guidance on how the voice should sound. Ignored by `tts-1` and `tts-1-hd`. Also a 4096-character newtype.                                                        |
| `response_format` | `CreateSpeechRequestResponseFormat`       | Audio format: `Mp3` (default), `Opus`, `Aac`, `Flac`, `Wav`, or `Pcm`.                                                                                                 |
| `speed`           | `f64`                                     | Playback speed between `0.25` and `4.0` (default `1.0`).                                                                                                               |
| `reference_audio` | `Option<String>`                          | Base64-encoded audio sample for zero-shot voice cloning. Only `local/qwen3-tts` honors it today. OpenAI does not support cloning.                                      |

`CreateSpeechRequest` implements `Default`, so `..Default::default()` fills in `response_format: Mp3` and `speed: 1.0` and leaves the optional fields unset. Unlike the Go SDK, `reference_audio` is already-encoded base64 rather than raw bytes - encode the sample yourself before assigning it:

```rust
use base64::{Engine, engine::general_purpose::STANDARD};
use inference_gateway_sdk::{CreateSpeechRequest, CreateSpeechRequestResponseFormat};

let sample = std::fs::read("my-voice-sample.wav").expect("read sample");

let audio = client
    .create_speech(
        None,
        CreateSpeechRequest {
            model: "local/qwen3-tts".to_string(),
            input: "This is my cloned voice speaking.".parse().expect("valid text"),
            voice: "custom".to_string(),
            response_format: CreateSpeechRequestResponseFormat::Wav,
            reference_audio: Some(STANDARD.encode(&sample)),
            ..Default::default()
        },
    )
    .await?;
```

See the [Audio API reference](/api-reference/#audio-api) for the endpoint-level details.

### Sound effects and music

`create_sfx(provider, request) -> Result<Vec<u8>, GatewayError>` and `create_music(provider, request) -> Result<Vec<u8>, GatewayError>` wrap the sibling [`POST /v1/audio/sfx`](/api-reference/#sound-effects) and [`POST /v1/audio/music`](/api-reference/#music) endpoints. Both behave like `create_speech`: the `Vec<u8>` is the raw audio in the requested `response_format` (`mp3` by default), and the `Option<Provider>` pins the request to one provider or lets the gateway route it from the model prefix. Both share the `AUDIO_ENABLED` gate, and `elevenlabs` is the only provider serving them today - anything else resolves to `GatewayError::BadRequest`.

```rust
use inference_gateway_sdk::{
    CreateMusicRequest, CreateMusicRequestResponseFormat, CreateSFXRequest,
    CreateSFXRequestResponseFormat, GatewayError, InferenceGatewayAPI, InferenceGatewayClient,
    Provider,
};

#[tokio::main]
async fn main() -> Result<(), GatewayError> {
    let client = InferenceGatewayClient::new_default();

    let sfx = client
        .create_sfx(
            Some(Provider::Elevenlabs),
            CreateSFXRequest {
                model: "elevenlabs/eleven_text_to_sound_v2".to_string(),
                prompt: "distant thunder rolling over a valley".to_string(),
                duration_seconds: Some(3.0),
                loop_: None,
                prompt_influence: None,
                response_format: CreateSFXRequestResponseFormat::Mp3,
            },
        )
        .await?;
    std::fs::write("thunder.mp3", sfx).expect("write thunder.mp3");

    let track = client
        .create_music(
            Some(Provider::Elevenlabs),
            CreateMusicRequest {
                model: "elevenlabs/music_v2_5".to_string(),
                prompt: "upbeat lo-fi hip hop with a warm piano loop".to_string(),
                duration_seconds: Some(30.0),
                instrumental: Some(true),
                response_format: CreateMusicRequestResponseFormat::Mp3,
            },
        )
        .await?;
    std::fs::write("track.mp3", track).expect("write track.mp3");

    Ok(())
}
```

`loop_` carries the request's `loop` field, renamed because `loop` is a Rust keyword. The optional fields take `None` for the provider default. See the [sound effects](/api-reference/#sound-effects) and [music](/api-reference/#music) field tables for the accepted ranges and formats.

### Transcription

`create_transcription(provider, file_name, audio, request) -> Result<Transcription, GatewayError>` uploads the audio bytes as `multipart/form-data` to [`POST /v1/audio/transcriptions`](/api-reference/#transcription-local-whisper-tiny). `file_name` names the upload and the bytes carry it, so `request.file` stays empty. The gateway must run with `TRANSCRIPTIONS_ENABLED=true` (otherwise every call fails with `404`), and the built-in `local/whisper-tiny` engine is the only model today - a provider model resolves to `GatewayError::BadRequest`.

```rust
use inference_gateway_sdk::{
    CreateTranscriptionRequest, CreateTranscriptionRequestResponseFormat, GatewayError,
    InferenceGatewayAPI, InferenceGatewayClient,
};

#[tokio::main]
async fn main() -> Result<(), GatewayError> {
    let client = InferenceGatewayClient::new_default();
    let audio = std::fs::read("speech.wav").map_err(|e| GatewayError::Other(Box::new(e)))?;

    let transcription = client
        .create_transcription(
            None,
            "speech.wav",
            audio,
            CreateTranscriptionRequest {
                file: String::new(),
                language: None,
                model: "local/whisper-tiny".to_string(),
                prompt: None,
                response_format: CreateTranscriptionRequestResponseFormat::Json,
                temperature: 0.0,
                timestamp_granularities: vec![],
            },
        )
        .await?;
    println!("{}", transcription.text);
    Ok(())
}
```

A runnable example lives at [rust-sdk/examples/transcription](https://github.com/inference-gateway/rust-sdk/tree/main/examples/transcription).

### Models, tools, and health

The `InferenceGatewayAPI` trait also exposes discovery and health probes. `list_models` returns every model across all configured providers, while `list_models_by_provider` scopes the listing to one `Provider`. `list_models_filtered(provider, input_modalities, output_modalities)` narrows the listing by modality - see [List All Models](/api-reference/#list-all-models) for the matching rule. `list_models_query(&ListModelsQuery { .. })` combines `provider`, `include` metadata and both modality filters in one request, and `list_models_with_include` and `list_models_filtered` are shorthands for it. `mcp_json_rpc` calls the gateway's MCP endpoint (`POST /mcp`) - build the envelope with `McpjsonrpcRequest::tools_list`, `McpjsonrpcRequest::tools_call` or `McpjsonrpcRequest::server_discover`, which fill in the `_meta` block, and the MCP headers are derived from it. It requires MCP to be exposed on the gateway - an un-exposed gateway answers `403 Forbidden` (`GatewayError::Forbidden`) - and JSON-RPC-level failures come back with `McpjsonrpcResponse::error` set rather than as a `GatewayError`. `mcp_protected_resource_metadata` fetches the [RFC 9728](https://datatracker.ietf.org/doc/html/rfc9728) document for that endpoint. `health_check` resolves to a `bool` and probes the gateway's root `/health` endpoint rather than the versioned API path.

```rust
use inference_gateway_sdk::{
    GatewayError, InferenceGatewayAPI, InferenceGatewayClient, ListModelsQuery,
    ListModelsResponse, McpjsonrpcRequest, Modality, Provider,
};
use serde_json::json;

#[tokio::main]
async fn main() -> Result<(), GatewayError> {
    let client = InferenceGatewayClient::new_default();

    // Liveness probe - true on HTTP 200.
    if !client.health_check().await? {
        eprintln!("gateway is not healthy");
        return Ok(());
    }

    // Every model from every configured provider.
    let models: ListModelsResponse = client.list_models().await?;
    for model in models.data {
        println!("model: {}", model.id);
    }

    // Narrow the listing to a single provider.
    let groq: ListModelsResponse = client.list_models_by_provider(Provider::Groq).await?;
    println!("provider: {:?}", groq.provider);

    // Discover the built-in models that transcribe audio to text.
    let transcribers: ListModelsResponse = client
        .list_models_filtered(Some(Provider::Local), &[Modality::Audio], &[Modality::Text])
        .await?;
    for model in transcribers.data {
        println!("transcriber: {}", model.id);
    }

    // The same discovery with include metadata, in one request.
    let described: ListModelsResponse = client
        .list_models_query(&ListModelsQuery {
            provider: Some(Provider::Local),
            include: vec!["modalities".into(), "pricing".into()],
            input_modalities: vec![Modality::Audio],
            output_modalities: vec![Modality::Text],
        })
        .await?;
    println!("described: {}", described.data.len());

    // MCP tools (requires MCP exposed on the gateway).
    let listed = client
        .mcp_json_rpc(McpjsonrpcRequest::tools_list(None))
        .await?;
    // `result` is an untyped JSON object, so pull out the shape you need.
    if let Some(tools) = listed.result.get("tools").and_then(|t| t.as_array()) {
        for tool in tools {
            println!("tool: {}", tool["name"]);
        }
    }

    // Run one of them.
    let called = client
        .mcp_json_rpc(McpjsonrpcRequest::tools_call(
            "mcp_deepwiki_ask_question",
            json!({
                "repoName": "inference-gateway/inference-gateway",
                "question": "How is MCP wired up?",
            }),
        ))
        .await?;
    if let Some(error) = called.error {
        eprintln!("tool call failed: {}", error.message);
    }

    // Who mints tokens for POST /mcp (needs AUTH_ENABLED=true).
    let metadata = client.mcp_protected_resource_metadata().await?;
    println!("authorization servers: {:?}", metadata.authorization_servers);

    Ok(())
}
```

## Next steps

- Spin up the gateway: [Getting Started](/getting-started/).
- Wire MCP tools end-to-end: [MCP Integration](/mcp/).
- Talk to agents over JSON-RPC: [A2A Integration](/a2a/).
- Skip the SDKs and call the REST surface directly: [API Reference](/api-reference/).
