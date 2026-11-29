import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const read = path => readFile(new URL(path, import.meta.url), 'utf8');

test('the static homepage links to VitalsBar from a dedicated Mini Hacks section', async () => {
  const home = await read('../dist/index.html');
  const section = home.match(/<section[^>]+id="mini-hacks"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  assert.ok(section, 'Mini Hacks is a separate homepage section');
  assert.match(section, /<h2[^>]*>Mini Hacks<\/h2>/);
  assert.match(section, /href="\/assets\/vitalsbar\.html"[^>]*>Read about VitalsBar/);
});

test('the pre-rendered VitalsBar write-up links to source and back to Mini Hacks', async () => {
  const page = await read('../dist/assets/vitalsbar.html');
  assert.match(page, /<h1[^>]*>VitalsBar<\/h1>/);
  for (const term of ['DiskPeek', 'NetPulse', 'Swift and AppKit', 'Illustrative readout']) assert.ok(page.includes(term), term);
  assert.match(page, /href="https:\/\/github\.com\/PhaseLabs-za\/vitalsbar"/);
  assert.match(page, /href="\/#mini-hacks"/);
  assert.doesNotMatch(page, /href="[^"]+\.(dmg|pkg)(?:[?#][^"]*)?"/);
  assert.match(await read('../dist/assets/sitemap.xml'), /<loc>https:\/\/phaselabs\.co\.za\/assets\/vitalsbar\.html<\/loc>/);
});
