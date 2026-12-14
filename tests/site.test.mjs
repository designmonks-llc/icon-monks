import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');
const SITE = 'https://www.iconmonks.co/';
const paths = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].slice(SITE.length));

// Cloudflare rewrites any path ending in / to <path>index.md for Accept: text/markdown, so a missing file is a 404 for agents.
test('every sitemap page has a markdown version, linked from its head', () => {
  assert.ok(paths.length > 100);
  for (const p of paths) {
    assert.ok(p === '' || p.endsWith('/'), p);
    assert.ok(existsSync(new URL(`${p}index.md`, root)), `${p}index.md`);
    assert.ok(read(`${p}index.html`).includes(`<link rel="alternate" type="text/markdown" href="${SITE}${p}index.md">`), `${p}index.html`);
  }
});

test('markdown pages have front matter, absolute links and no images', () => {
  for (const p of paths) {
    const md = read(`${p}index.md`);
    assert.match(md, /^---\ntitle: ".+"\ndescription: ".+"\nurl: https:\/\/www\.iconmonks\.co\//, p);
    assert.doesNotMatch(md, /\]\((?!https?:|mailto:)/, `${p}: relative link`);
    assert.doesNotMatch(md, /!\[/, `${p}: image`);
  }
});

test('robots.txt carries the content signals', () => {
  assert.match(read('robots.txt'), /^User-agent: \*\nContent-Signal: search=yes, ai-input=yes, ai-train=yes\n/);
});
