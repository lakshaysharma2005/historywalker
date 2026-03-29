/**
 * Pre-generate World Labs Marble worlds for all demo topics.
 * Patches lib/demo-data.ts in-place with the real world_id / marble_url values.
 *
 * Usage:
 *   node scripts/generate-demo-worlds.mjs
 */

import { readFileSync, writeFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');

// ── Load env ──────────────────────────────────────────────────────────────────
const env = readFileSync(resolve(ROOT, '.env.local'), 'utf8');
for (const line of env.split('\n')) {
  const eq = line.indexOf('=');
  if (eq > 0) process.env[line.slice(0, eq).trim()] = line.slice(eq + 1).trim();
}

const API_KEY = process.env.WLT_API_KEY;
if (!API_KEY) { console.error('WLT_API_KEY not found in .env.local'); process.exit(1); }

const BASE = 'https://api.worldlabs.ai';

// ── Marble API helpers ────────────────────────────────────────────────────────
async function generateWorld(display_name, text_prompt, image_uri) {
  const world_prompt = image_uri
    ? { type: 'image', image_prompt: { source: 'uri', uri: image_uri }, text_prompt }
    : { type: 'text', text_prompt };

  const res = await fetch(`${BASE}/marble/v1/worlds:generate`, {
    method: 'POST',
    headers: { 'WLT-Api-Key': API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ display_name: display_name.slice(0, 64), model: 'Marble 0.1-mini', world_prompt }),
  });

  if (!res.ok) throw new Error(`generate failed ${res.status}: ${await res.text()}`);
  return (await res.json()).operation_id;
}

async function pollUntilDone(operation_id, label, timeoutMs = 120_000) {
  const deadline = Date.now() + timeoutMs;
  let tick = 0;
  const spinner = '⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏';

  while (Date.now() < deadline) {
    const res = await fetch(`${BASE}/marble/v1/operations/${operation_id}`, {
      headers: { 'WLT-Api-Key': API_KEY },
    });
    if (!res.ok) throw new Error(`poll failed ${res.status}`);
    const op = await res.json();
    if (op.error) throw new Error(op.error.message || JSON.stringify(op.error));

    if (op.done) {
      process.stdout.write('\n');
      return {
        world_id: op.response.world_id,
        marble_url: op.response.world_marble_url || `https://marble.worldlabs.ai/world/${op.response.world_id}`,
        thumbnail_url: op.response.assets?.thumbnail_url || '',
      };
    }

    const pct = op.metadata?.progress != null ? `${Math.round(op.metadata.progress * 100)}%` : '...';
    process.stdout.write(`\r  ${spinner[tick++ % 10]} ${label.slice(0, 30).padEnd(30)} ${pct}   `);
    await new Promise(r => setTimeout(r, 5000));
  }
  process.stdout.write('\n');
  throw new Error('Timed out after 120s');
}

// ── Parse demo-data.ts into topic objects ─────────────────────────────────────
// Strategy: split on top-level topic blocks, then extract fields from each block.
function parseTopics(src) {
  const topics = [];

  // Split into per-topic blocks by finding each `{` that starts a topic entry
  // We find each occurrence of `  {\n    id: 'demo-`
  const blockRe = /\{\s*\n\s+id:\s*'(demo-\d+)'([\s\S]*?)(?=\n  \},|\n\];)/g;
  let match;

  while ((match = blockRe.exec(src)) !== null) {
    const id = match[1];
    const block = match[2];

    // Extract topic name
    const topicMatch = block.match(/\n\s+topic:\s*'([^']+)'/);
    // Extract world_prompt — handles escaped single quotes (e.g. Griffin\'s)
    const promptMatch = block.match(/world_prompt:\s*\n?\s*'((?:[^'\\]|\\.)+)',/);
    // Extract selected_image
    const imgMatch = block.match(/selected_image:\s*'([^']+)'/);

    if (!topicMatch || !promptMatch) {
      console.warn(`  Could not parse topic block for ${id}`);
      continue;
    }

    topics.push({
      id,
      topic: topicMatch[1],
      world_prompt: promptMatch[1],
      selected_image: imgMatch?.[1] || null,
    });
  }

  return topics;
}

// ── Patch demo-data.ts with real world IDs ────────────────────────────────────
function patchFile(src, id, { world_id, marble_url, thumbnail_url }) {
  // Find the block for this id and replace the empty string fields
  const idPos = src.indexOf(`  id: '${id}'`);
  if (idPos === -1) return src;

  // Find end of this block
  const blockEnd = src.indexOf('\n  },', idPos);
  const block = src.slice(idPos, blockEnd + 5);

  const patched = block
    .replace(/world_id:\s*''/, `world_id: '${world_id}'`)
    .replace(/marble_url:\s*''/, `marble_url: '${marble_url}'`)
    .replace(/thumbnail_url:\s*''/, `thumbnail_url: '${thumbnail_url}'`);

  return src.slice(0, idPos) + patched + src.slice(idPos + block.length);
}

// ── Main ──────────────────────────────────────────────────────────────────────
const dataFile = resolve(ROOT, 'lib/demo-data.ts');
const src = readFileSync(dataFile, 'utf8');
const topics = parseTopics(src);

if (topics.length === 0) {
  console.error('Could not parse any topics from demo-data.ts. Aborting.');
  process.exit(1);
}

// Skip topics that already have a world_id
const pending = topics.filter(t => {
  const worldIdMatch = src.match(new RegExp(`id: '${t.id}'[\\s\\S]*?world_id:\\s*'([^']*)'`));
  return !worldIdMatch || worldIdMatch[1] === '';
});

console.log(`Found ${topics.length} topics total, ${pending.length} need generation.\n`);
if (pending.length === 0) {
  console.log('All worlds already generated!');
  process.exit(0);
}

const BATCH = 3;
let currentSrc = src;

for (let i = 0; i < pending.length; i += BATCH) {
  const batch = pending.slice(i, i + BATCH);
  console.log(`\nBatch ${Math.floor(i / BATCH) + 1}: ${batch.map(t => t.topic).join(' | ')}`);

  // Start all generations in this batch
  const started = await Promise.allSettled(
    batch.map(async t => {
      const op_id = await generateWorld(t.topic, t.world_prompt, t.selected_image);
      console.log(`  [${t.id}] Generation started (op: ${op_id.slice(0, 16)}...)`);
      return { t, op_id };
    })
  );

  // Poll all in parallel
  await Promise.allSettled(
    started
      .filter(r => r.status === 'fulfilled')
      .map(async r => {
        const { t, op_id } = r.value;
        try {
          const world = await pollUntilDone(op_id, t.topic);
          console.log(`  ✅ ${t.id}: world_id = ${world.world_id}`);
          currentSrc = patchFile(currentSrc, t.id, world);
          // Write after each success so progress isn't lost if later ones fail
          writeFileSync(dataFile, currentSrc, 'utf8');
        } catch (err) {
          console.error(`  ❌ ${t.id}: ${err.message}`);
        }
      })
  );
}

console.log('\nAll done! lib/demo-data.ts has been updated.');
console.log('Run `npm run dev` and click "Try Demo ⚡" to verify.\n');
