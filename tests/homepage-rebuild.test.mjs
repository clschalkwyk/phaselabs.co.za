import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFile } from 'node:fs/promises';

const read = path => readFile(new URL('../dist/' + path, import.meta.url), 'utf8');

test('the Studio homepage leads to the work in one step and keeps its public bookmarks', async () => {
  const home = await read('index.html');
  const nav = home.match(/<nav[^>]+aria-label="Primary"[^>]*>(.*?)<\/nav>/s)?.[1] || '';
  for (const id of ['what-is-coming', 'from-the-lab', 'mini-hacks']) {
    assert.match(nav, new RegExp('href="#' + id + '"'));
  }
  for (const id of ['what-is-coming', 'from-the-lab', 'mini-hacks', 'cardbuddy', 'cardbuddy-documentation']) {
    assert.equal([...home.matchAll(new RegExp('id="' + id + '"', 'g'))].length, 1, id);
  }
  assert.match(home, /data-design-system="phaselabs-ui@1.0.0"/);
  assert.doesNotMatch(home, /Request tester access|signal-field/);
});

test('CardBuddy onboarding has a canonical page and retains the guide, privacy and closed-test links', async () => {
  const html = await read('assets/cardbuddy.html');
  assert.match(html, /rel="canonical" href="https:\/\/phaselabs\.co\.za\/assets\/cardbuddy\.html"/);
  assert.match(html, /Request tester access/);
  assert.match(html, /href="https:\/\/play\.google\.com\/apps\/testing\/co\.za\.phaselabs\.cardbuddy"/);
  assert.match(html, /href="\/assets\/cardbuddy-guide\.html"/);
  assert.match(html, /href="\/assets\/cardbuddy-privacy\.html"/);
});

test('TruckTime and DemoArena are featured above the ordered portfolio index', async () => {
  const home = await read('index.html');
  assert.match(home, /<article[^>]+class="[^"]*studio-feature[^"]*"[^>]+aria-labelledby="lab-trucktime-title"/);
  assert.match(home, /Vendor waitlist open/);
  assert.match(home, /<article[^>]+class="[^"]*studio-feature[^"]*"[^>]+aria-labelledby="lab-demoarena-title"/);
  const demoarena = home.match(/<article[^>]+aria-labelledby="lab-demoarena-title"[^>]*>(.*?)<\/article>/s)?.[1] || '';
  assert.match(demoarena, /<h3 id="lab-demoarena-title">DemoArena<\/h3>/);
  assert.match(demoarena, /Latest build \/ Hackathons/);
  assert.match(demoarena, /Public demo/);
  assert.match(demoarena, /No sign-in needed\./);
  assert.match(demoarena, /href="https:\/\/demoarena\.tech\/demo">Try the interactive demo/);
  const index = home.match(/<div class="studio-project-index">([\s\S]*?)<\/section>/)?.[1] || '';
  assert.deepEqual([...index.matchAll(/id="lab-([^"]+)-title"/g)].map(([, name]) => name), ['cardbuddy', 'sambane', 'communityboard']);
});
