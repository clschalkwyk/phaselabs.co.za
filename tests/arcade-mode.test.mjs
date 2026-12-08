import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFile, readdir, stat } from 'node:fs/promises';

const dist = new URL('../dist/', import.meta.url);
test('only the PhaseBrain homepage offers opt-in arcade audio', async () => {
  const home = await readFile(new URL('index.html', dist), 'utf8');
  const card = home.match(/<aside[^>]+id="what-is-coming"[^>]*>(.*?)<\/aside>/s)?.[1] || '';
  assert.match(card, /<button[^>]+type="button"[^>]+aria-pressed="false"[^>]*>.*Arcade mode/s);
  assert.doesNotMatch(home, /<audio\b|<link[^>]+\.mp3/i);
  assert.doesNotMatch(await readFile(new URL('assets/work-with-us.html', dist), 'utf8'), /Arcade mode/);
  const names = await readdir(new URL('assets/', dist));
  const track = names.find(name => /^phase-arcade-.*\.mp3$/.test(name));
  assert.ok(track, 'production build emits the original track');
  const { size } = await stat(new URL('assets/' + track, dist));
  assert.ok(size > 4000 && size < 50000, 'the optional audio is under 50 KB');
});
