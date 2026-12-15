---
name: using-vercel-ai-sdk
description: Use when building AI-powered features with the Vercel AI SDK (ai package) — generateText, streamText, tool calling, structured output — or when configuring model providers in this repo via lib/ai.js
---

# Using the Vercel AI SDK

The repo carries the Vercel AI SDK as a runtime dependency: `ai` plus the
official providers `@ai-sdk/anthropic`, `@ai-sdk/openai`, and
`@ai-sdk/google`, configured behind `lib/ai.js`. Full install/config
reference: `docs/vercel-ai-sdk.md`.

## Configuration first

Never instantiate providers ad hoc in feature code. Use the shared config:

```js
import { createModel, generate, stream } from './lib/ai.js';
```

- Provider resolution: `AI_SDK_PROVIDER` (anthropic|openai|google) wins,
  else the first of `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`,
  `GOOGLE_GENERATIVE_AI_API_KEY` present in the environment.
- Model: explicit `model` option, else `AI_MODEL`, else the provider
  default in `PROVIDERS` (`lib/ai.js`).

## Core patterns

One-shot text:

```js
const { text } = await generate('Summarize this transcript in one line.');
```

Streaming:

```js
const result = stream('Explain worktrees.');
for await (const chunk of result.textStream) process.stdout.write(chunk);
```

Structured output — always validate against a schema (`zod` ships with the
`ai` package's dependency tree in this repo; import it directly):

```js
import { generateObject } from 'ai';
import { z } from 'zod';

const { object } = await generateObject({
  model: createModel(),
  schema: z.object({ title: z.string(), ready: z.boolean() }),
  prompt: '…',
});
```

Tool calling — define tools with `tool()` and let the model call them;
bound loops with `stopWhen: stepCountIs(n)`:

```js
import { tool } from 'ai';
import { z } from 'zod';

const result = await generate('What is the weather in Paris?', {
  tools: {
    weather: tool({
      description: 'Get the weather for a city',
      inputSchema: z.object({ city: z.string() }),
      execute: async ({ city }) => fetchWeather(city),
    }),
  },
});
```

Multi-step runs pass `stopWhen: stepCountIs(5)` (imported from `ai`) so a
tool loop cannot run unbounded.

## Rules

- **No keys in code.** Keys come from env vars only; never commit `.env`
  files or hardcode a key. Absent keys must fail with the config's own
  "No AI provider API key found" error, not a provider stack trace.
- **Provider-agnostic call sites.** Feature code uses `generate()` /
  `stream()` / `createModel()` from `lib/ai.js`. Call a provider package
  directly only inside `lib/ai.js`.
- **Test offline.** Config logic is unit-tested in
  `tests/ai-sdk/test-ai-config.mjs` without network calls. Never gate a
  test on a live API key; integration calls belong in manual/smoke runs.
- **Validate structured output.** `generateObject` with a schema, not
  hand-parsed JSON from a text response.
