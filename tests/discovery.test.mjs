import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFile, access } from 'node:fs/promises';
import { pagePaths, sitemapPaths, siteOrigin } from '../src/pages.js';

const read = path => readFile(new URL('../dist/' + path, import.meta.url), 'utf8');

test('the root sitemap includes the homepage and all current canonical asset URLs', async () => {
  const root = await read('sitemap.xml');
  const assets = await read('assets/sitemap.xml');
  const urls = xml => [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
  assert.deepEqual(urls(root), ['/', ...sitemapPaths].map(path => siteOrigin + path));
  assert.deepEqual(urls(assets), sitemapPaths.map(path => siteOrigin + path));
  for (const href of urls(root)) {
    const path = new URL(href).pathname.slice(1) || 'index.html';
    assert.ok((await read(path)).includes('rel="canonical" href="' + href + '"'), href);
  }
});

test('robots discovers the root sitemap without changing access policy', async () => {
  assert.equal(await read('robots.txt'), 'Sitemap: ' + siteOrigin + '/sitemap.xml\n');
});

test('the short agent guide links only to public on-site destinations', async () => {
  const guide = await read('llms.txt');
  assert.equal(await read('assets/llms.txt'), guide);
  assert.match(guide, /^# PhaseLabs\n\n> /);
  assert.match(guide, /PhaseBrain[^\n]*in development/i);
  assert.match(guide, /Work with PhaseLabs/);
  assert.doesNotMatch(guide, /stat-60|prismacademic|staging|localhost/i);
  assert.ok(guide.length < 2800);
  const targets = [...guide.matchAll(/^[-] \[[^\]]+\]\(([^)]+)\)/gm)].map(m => new URL(m[1], siteOrigin));
  assert.ok(targets.some(url => url.pathname === pagePaths.services));
  for (const url of targets) {
    assert.equal(url.origin, siteOrigin);
    assert.equal(url.search, '');
    const path = url.pathname.slice(1) || 'index.html';
    await access(new URL('../dist/' + path, import.meta.url));
    if (url.hash) assert.ok((await read(path)).includes('id="' + url.hash.slice(1) + '"'), url.href);
  }
  assert.match(await read('index.html'), /rel="describedby" href="\/assets\/llms\.txt"/);
});
