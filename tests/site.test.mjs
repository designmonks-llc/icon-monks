import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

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

const SKIP_DIRS = new Set(['.git', 'node_modules', 'packages', 'build']);
function walkBuilt(dir, acc = []) {
  for (const ent of readdirSync(dir, { withFileTypes: true })) {
    if (ent.name.startsWith('.') || SKIP_DIRS.has(ent.name)) continue;
    const p = join(dir, ent.name);
    if (ent.isDirectory()) walkBuilt(p, acc);
    else if (ent.name === 'index.html' || ent.name === 'index.md') acc.push(p);
  }
  return acc;
}

test('built pages do not link to crawlable ?icon= URLs', () => {
  const files = walkBuilt(fileURLToPath(root));
  assert.ok(files.length > 100);
  for (const file of files) {
    const text = readFileSync(file, 'utf8');
    assert.doesNotMatch(text, /href="[^"]*\?icon=/, file);
    assert.doesNotMatch(text, /\]\([^)]*\?icon=/, file);
    assert.doesNotMatch(text, /\/\?icon=/, file);
  }
});

test('sample icon pages open the browser with #icon=', () => {
  for (const slug of ['member-of', 'house', 'github-logo']) {
    const html = read(`icon/${slug}/index.html`);
    const hits = html.split(`#icon=${slug}`).length - 1;
    assert.equal(hits, 2, `icon/${slug}/index.html`);
    assert.match(html, new RegExp(`href="\\.\\./\\.\\./#icon=${slug}"`));
  }
});

test('static homepage keeps its canonical and robots tags', () => {
  const html = read('index.html');
  assert.match(html, /<link rel="canonical" href="https:\/\/www\.iconmonks\.co\/">/);
  assert.match(html, /<meta name="robots" content="index, follow/);
});

test('homepage handles #icon= fragments and noindexes ?icon= views', () => {
  const html = read('index.html');
  assert.match(html, /#icon=/);
  assert.match(html, /hashchange/);
  assert.match(html, /iconFromHash/);
  assert.match(html, /params\.has\('icon'\)/);
  assert.match(html, /noindex, follow/);
  assert.match(html, /link\[rel="canonical"\]/);
  assert.match(html, /\.remove\(\)/);
  assert.doesNotMatch(html, /canon\.href = new URL\(`icon\/\$\{state\.selected\}\/`/);
});

test('robots.txt and sitemap.xml stay valid and in scope', () => {
  const robots = read('robots.txt');
  assert.equal(robots, 'User-agent: *\nContent-Signal: search=yes, ai-input=yes, ai-train=yes\nAllow: /\n\nSitemap: https://www.iconmonks.co/sitemap.xml\n');
  const sitemap = read('sitemap.xml');
  assert.match(sitemap, /^<\?xml version="1.0" encoding="UTF-8"\?>\n<urlset /);
  assert.match(sitemap, /<\/urlset>\n?$/);
  assert.doesNotMatch(sitemap, /\?icon=/);
  assert.doesNotMatch(sitemap, /#icon=/);
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.ok(locs.length > 100);
  assert.equal(locs[0], SITE);
  for (const loc of locs) {
    assert.ok(loc.startsWith(SITE), loc);
    assert.doesNotMatch(loc, /[?#]/, loc);
  }
});
