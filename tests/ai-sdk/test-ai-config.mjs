// AI SDK config tests: provider resolution and model creation, offline.
// No network calls — model objects are only constructed, never executed.
//
// Run: node tests/ai-sdk/test-ai-config.mjs
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const { PROVIDERS, resolveProvider, createModel, generate, stream } =
  await import(path.join(root, 'lib/ai.js'));

// --- resolveProvider: explicit override wins -------------------------------
assert.equal(resolveProvider({ AI_SDK_PROVIDER: 'openai' }), 'openai');
assert.throws(() => resolveProvider({ AI_SDK_PROVIDER: 'bogus' }), /Unknown AI_SDK_PROVIDER/);

// --- resolveProvider: env-key detection in priority order ------------------
assert.equal(resolveProvider({ ANTHROPIC_API_KEY: 'k' }), 'anthropic');
assert.equal(resolveProvider({ OPENAI_API_KEY: 'k' }), 'openai');
assert.equal(resolveProvider({ GOOGLE_GENERATIVE_AI_API_KEY: 'k' }), 'google');
assert.equal(
  resolveProvider({ GOOGLE_GENERATIVE_AI_API_KEY: 'k', OPENAI_API_KEY: 'k', ANTHROPIC_API_KEY: 'k' }),
  'anthropic',
  'anthropic > openai > google',
);
assert.throws(() => resolveProvider({}), /No AI provider API key found/);

// --- createModel: defaults per provider ------------------------------------
const anthropicModel = createModel({ env: { ANTHROPIC_API_KEY: 'k' } });
assert.equal(anthropicModel.modelId, 'claude-sonnet-4-5');
assert.ok(anthropicModel.provider.startsWith('anthropic'));

const openaiModel = createModel({ env: { OPENAI_API_KEY: 'k' } });
assert.equal(openaiModel.modelId, 'gpt-5-mini');
assert.ok(openaiModel.provider.startsWith('openai'));

const googleModel = createModel({ env: { GOOGLE_GENERATIVE_AI_API_KEY: 'k' } });
assert.equal(googleModel.modelId, 'gemini-2.5-flash');
assert.ok(googleModel.provider.startsWith('google'));

// --- createModel: explicit provider/model and AI_MODEL env ------------------
assert.equal(
  createModel({ provider: 'google', model: 'gemini-2.5-flash-lite', env: {} }).modelId,
  'gemini-2.5-flash-lite',
);
assert.equal(
  createModel({ env: { OPENAI_API_KEY: 'k', AI_MODEL: 'gpt-5' } }).modelId,
  'gpt-5',
);
assert.throws(() => createModel({ provider: 'nope', env: {} }), /Unknown AI provider/);

// --- helpers are exported functions (not invoked: no network) ---------------
assert.equal(typeof generate, 'function');
assert.equal(typeof stream, 'function');

// --- every provider config points at a real factory + env key ---------------
for (const [name, cfg] of Object.entries(PROVIDERS)) {
  assert.equal(typeof cfg.create, 'function', `${name}: factory`);
  assert.ok(cfg.envKey.endsWith('_API_KEY'), `${name}: env key`);
  assert.ok(cfg.defaultModel.length > 0, `${name}: default model`);
}

console.log('AI SDK config tests passed');
