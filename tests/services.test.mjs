import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { pagePaths } from '../src/pages.js';

const dist = name => readFile(new URL('../dist/' + name, import.meta.url), 'utf8');

test('the homepage offers a secondary path to services without replacing the project CTA', async () => {
  const html = await dist('index.html');
  assert.match(html, /class="studio-cta" href="#from-the-lab">Explore the projects/);
  assert.match(html, /class="studio-services-link" href="\/assets\/work-with-us\.html">Work with us/);
  assert.match(html, /class="phase-critter"/);
});

test('the public offer and correct email are usable before JavaScript', async () => {
  assert.equal(pagePaths.services, '/assets/work-with-us.html');
  const html = await dist('assets/work-with-us.html');
  assert.match(html, /<h1[^>]*>Fix one broken <span>integration\.<\/span><\/h1>/);
  assert.match(html, /href="mailto:build@phaselabs\.co\.za\?subject=PhaseLabs%20integration%20enquiry&amp;body=/);
  assert.match(html, />build@phaselabs\.co\.za<\//);
  assert.match(html, /Do not include passwords/);
  assert.doesNotMatch(html, /<form(?:\s|>)/);
});
