/**
 * Vercel AI SDK configuration for Superpowers tooling.
 *
 * Runtime dependencies: `ai` plus the official provider packages
 * (`@ai-sdk/anthropic`, `@ai-sdk/openai`, `@ai-sdk/google`).
 *
 * Provider selection is env-based, in priority order:
 *   1. `AI_SDK_PROVIDER` — explicit provider name: anthropic | openai | google
 *   2. First provider whose API-key env var is set, checked in the order
 *      anthropic (ANTHROPIC_API_KEY), openai (OPENAI_API_KEY),
 *      google (GOOGLE_GENERATIVE_AI_API_KEY)
 *
 * The model id comes from the `model` option, else `AI_MODEL`, else the
 * provider default below. No provider code executes at import time, so this
 * module is safe to load in environments without any API keys configured.
 */

import { generateText, streamText } from 'ai';
import { anthropic } from '@ai-sdk/anthropic';
import { openai } from '@ai-sdk/openai';
import { google } from '@ai-sdk/google';

export const PROVIDERS = {
  anthropic: {
    envKey: 'ANTHROPIC_API_KEY',
    create: anthropic,
    defaultModel: 'claude-sonnet-4-5',
  },
  openai: {
    envKey: 'OPENAI_API_KEY',
    create: openai,
    defaultModel: 'gpt-5-mini',
  },
  google: {
    envKey: 'GOOGLE_GENERATIVE_AI_API_KEY',
    create: google,
    defaultModel: 'gemini-2.5-flash',
  },
};

const PROVIDER_ORDER = ['anthropic', 'openai', 'google'];

/**
 * Resolve which provider to use for a given environment.
 * @param {NodeJS.ProcessEnv} [env]
 * @returns {'anthropic'|'openai'|'google'}
 */
export function resolveProvider(env = process.env) {
  const explicit = env.AI_SDK_PROVIDER;
  if (explicit) {
    if (!Object.hasOwn(PROVIDERS, explicit)) {
      throw new Error(
        `Unknown AI_SDK_PROVIDER "${explicit}". Expected one of: ${PROVIDER_ORDER.join(', ')}.`,
      );
    }
    return explicit;
  }
  for (const name of PROVIDER_ORDER) {
    if (env[PROVIDERS[name].envKey]) return name;
  }
  throw new Error(
    'No AI provider API key found. Set one of ' +
      `${PROVIDER_ORDER.map((n) => PROVIDERS[n].envKey).join(', ')}, ` +
      'or set AI_SDK_PROVIDER (anthropic|openai|google) plus its key.',
  );
}

/**
 * Create a language model for the resolved provider.
 * @param {{provider?: string, model?: string, env?: NodeJS.ProcessEnv}} [options]
 */
export function createModel({ provider, model, env = process.env } = {}) {
  const name = provider ?? resolveProvider(env);
  const config = PROVIDERS[name];
  if (!config) {
    throw new Error(
      `Unknown AI provider "${name}". Expected one of: ${PROVIDER_ORDER.join(', ')}.`,
    );
  }
  return config.create(model ?? env.AI_MODEL ?? config.defaultModel);
}

/**
 * One-shot text generation. Extra options (system, tools, temperature, …)
 * pass straight through to the AI SDK's `generateText`.
 */
export async function generate(prompt, { provider, model, env, ...options } = {}) {
  return generateText({
    model: createModel({ provider, model, env }),
    prompt,
    ...options,
  });
}

/**
 * Streaming text generation. Extra options pass straight through to the AI
 * SDK's `streamText`; consume via `result.textStream`.
 */
export function stream(prompt, { provider, model, env, ...options } = {}) {
  return streamText({
    model: createModel({ provider, model, env }),
    prompt,
    ...options,
  });
}
