// Kilo harness wiring test.
//
// Kilo V2 runs on the OpenCode V2 runtime, so it loads the shared plugin
// through the repo-root directory-form entrypoint (`index.js`), which
// re-exports `.opencode/plugins/superpowers.js`. This test fakes the V2
// plugin ctx lifecycle (`ctx.skill.transform`, `ctx.session.hook`,
// `ctx.session.get`) and asserts the integration contract Kilo relies on:
// every skills/<name>/SKILL.md registers, the bootstrap injects once per
// top-level session (deduped across repeated events), and child sessions
// (subagent workers) are skipped structurally.
//
// Run: node tests/kilo/test-kilo-plugin.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const marker = '<EXTREMELY_IMPORTANT>\nYou have superpowers.';

// Directory-form entrypoint must re-export the shared V2 plugin.
const entry = await import(path.join(repoRoot, 'index.js'));
assert.equal(entry.default?.id, 'superpowers', 'index.js re-exports the superpowers plugin');
assert.equal(typeof entry.default?.setup, 'function', 'plugin exposes V2 setup()');

const registered = [];
const hooks = new Map();
let lookups = [];
const sessionKinds = new Map(); // sessionID -> extra session fields

await entry.default.setup({
  skill: {
    transform: async (transform) => transform({ add: (skill) => registered.push(skill) }),
  },
  session: {
    get: async ({ sessionID }) => {
      lookups.push(sessionID);
      return { id: sessionID, ...(sessionKinds.get(sessionID) ?? {}) };
    },
    hook: async (name, callback) => hooks.set(name, callback),
  },
});

// 1. All skills register, matching skills/*/SKILL.md on disk.
const diskSkills = fs.readdirSync(path.join(repoRoot, 'skills'), { withFileTypes: true })
  .filter((e) => e.isDirectory() && !e.name.startsWith('.'))
  .map((e) => e.name)
  .sort();
assert.deepEqual(registered.map((s) => s.id).sort(), diskSkills, 'registers every skill directory');
for (const skill of registered) {
  assert.ok(skill.name, `${skill.id}: has a name`);
  assert.ok(skill.description, `${skill.id}: has a description`);
  assert.ok(skill.path?.endsWith('SKILL.md'), `${skill.id}: path points at SKILL.md`);
  assert.ok(skill.content?.length > 0, `${skill.id}: content is loaded`);
}

// 2. Bootstrap hooks register for all three V2 request shapes.
for (const name of ['context', 'compaction', 'generate']) {
  assert.equal(typeof hooks.get(name), 'function', `registers a ${name} hook`);
}

// 3. Injects once per top-level session, deduped on repeat, Kilo tool names.
const inject = hooks.get('context');
const countBootstrap = (event) => event.messages
  .flatMap((m) => m.content ?? [])
  .filter((p) => p.type === 'text' && p.text.startsWith(marker)).length;
const makeEvent = (sessionID) => ({
  sessionID,
  messages: [{ role: 'user', content: [{ type: 'text', text: "Let's make a react todo list" }] }],
});

const event = makeEvent('kilo-root');
await inject(event);
assert.equal(countBootstrap(event), 1, 'injects bootstrap into first user message');
const bootstrapText = event.messages[0].content[0].text;
assert.ok(bootstrapText.includes('Kilo Tool Mapping') || bootstrapText.includes('Tool Mapping for OpenCode'),
  'bootstrap carries a tool mapping');
assert.ok(!event.messages[0].content[0].text.includes('subagent_type'), 'no V1-only tool names');
await inject(event);
assert.equal(countBootstrap(event), 1, 'dedup guard: repeated event does not re-inject');
assert.deepEqual(lookups, ['kilo-root'], 'session classification is cached');

// 4. Child (subagent worker) sessions get no bootstrap.
sessionKinds.set('kilo-child', { parentID: 'kilo-root' });
const childEvent = makeEvent('kilo-child');
await inject(childEvent);
assert.equal(countBootstrap(childEvent), 0, 'child session is skipped');
assert.equal(childEvent.messages[0].content[0].text, "Let's make a react todo list", 'child prompt untouched');

// 5. Kilo tool-mapping reference exists and is pointed to from the bootstrap skill.
const mappingPath = path.join(repoRoot, 'skills/using-superpowers/references/kilo-tools.md');
assert.ok(fs.existsSync(mappingPath), 'references/kilo-tools.md exists');
const usingSuperpowers = fs.readFileSync(
  path.join(repoRoot, 'skills/using-superpowers/SKILL.md'), 'utf8');
assert.ok(usingSuperpowers.includes('references/kilo-tools.md'),
  'using-superpowers Platform Adaptation points at kilo-tools.md');
assert.ok(usingSuperpowers.includes('references/gemini-tools.md'),
  'using-superpowers Platform Adaptation points at gemini-tools.md');

console.log(`Kilo plugin wiring passed (${registered.length} skills registered)`);
