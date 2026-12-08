import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFile } from 'node:fs/promises';

const dist = path => readFile(new URL('../dist/' + path, import.meta.url), 'utf8');

test('the PhaseBrain mascot prerenders as a decorative still on the homepage only', async () => {
  const home = await dist('index.html');
  const panel = home.match(/<aside[^>]+id="what-is-coming"[^>]*>(.*?)<\/aside>/s)?.[1] || '';
  assert.match(panel, /class="phase-critter" aria-hidden="true"/);
  assert.match(panel, /<svg[^>]+class="phase-critter-still"/);
  assert.doesNotMatch(await dist('assets/trucktime.html'), /class="phase-critter"/);
});

test('the homepage does not eagerly load the critter WebGL scene', async () => {
  const manifest = JSON.parse(await dist('.vite/manifest.json'));
  const home = manifest['src/App.jsx'];
  const scene = 'src/createPhaseCritterScene.js';
  assert.ok(manifest[scene]?.isDynamicEntry);
  assert.ok(home.dynamicImports?.includes(scene), 'scene is loaded by the homepage on demand');
  const seen = new Set();
  function visit(key) {
    if (seen.has(key)) return;
    seen.add(key);
    for (const item of manifest[key]?.imports ?? []) visit(item);
  }
  visit('index.html');
  visit('src/App.jsx');
  for (const key of seen) assert.doesNotMatch(key, /three|PhaseCritterScene/i);
});
