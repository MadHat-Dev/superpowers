# Vercel AI SDK in this repo

Superpowers tooling carries the [Vercel AI SDK](https://ai-sdk.dev/) as a
runtime dependency, with all official providers installed:

```bash
npm install ai @ai-sdk/anthropic @ai-sdk/openai @ai-sdk/google
```

Installed versions are pinned in the repo-root `package.json`
(`dependencies`) and `package-lock.json`. `zod` arrives with the `ai`
package's dependency tree and is used for tool/structured-output schemas.

## Configuration

All provider selection lives in [`lib/ai.js`](../lib/ai.js) — feature code
never imports a provider package directly.

| Setting | Effect |
| --- | --- |
| `AI_SDK_PROVIDER` | `anthropic` \| `openai` \| `google` — explicit provider (wins over key detection) |
| `ANTHROPIC_API_KEY` | Enables Anthropic (highest priority by key detection) |
| `OPENAI_API_KEY` | Enables OpenAI |
| `GOOGLE_GENERATIVE_AI_API_KEY` | Enables Google |
| `AI_MODEL` | Model id override (else the provider default) |

Default models: `claude-sonnet-4-5` (Anthropic), `gpt-5-mini` (OpenAI),
`gemini-2.5-flash` (Google) — see `PROVIDERS` in `lib/ai.js`.

## Usage

```js
import { createModel, generate, stream } from './lib/ai.js';

// One-shot
const { text } = await generate('Summarize this in one line.');

// Streaming
const result = stream('Explain TDD.');
for await (const chunk of result.textStream) process.stdout.write(chunk);

// Direct model access (advanced options pass through `ai` unchanged)
import { generateText } from 'ai';
const { text: t2 } = await generateText({
  model: createModel({ provider: 'openai', model: 'gpt-5' }),
  prompt: '…',
  temperature: 0.2,
});
```

Agent-facing patterns (tools, structured output, multi-step) are in the
[`using-vercel-ai-sdk`](../skills/using-vercel-ai-sdk/SKILL.md) skill.

## Testing

`tests/ai-sdk/test-ai-config.mjs` covers provider resolution and model
creation offline (no network, no real keys):

```bash
node tests/ai-sdk/test-ai-config.mjs
```

Live calls require a real API key in the environment and are smoke checks,
not unit tests.
