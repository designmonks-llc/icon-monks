// Runs packages/figma/code.js against a small stand-in for the Figma API, and checks the data files it relies on.
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';

const read = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const json = (f) => JSON.parse(read(f));
const WEIGHTS = ['thin', 'light', 'regular', 'bold', 'fill', 'duotone'];
const code = read('packages/figma/code.js');

class Node {
  constructor(type, props = {}) { Object.assign(this, { type, name: '', x: 0, y: 0, width: 24, height: 24, children: [], parent: null, data: {}, locked: false }, props); }
  appendChild(n) { this.insertChild(this.children.length, n); }
  insertChild(at, n) { if (n.parent) n.parent.children.splice(n.parent.children.indexOf(n), 1); this.children.splice(at, 0, n); n.parent = this; }
  remove() { if (this.parent) this.parent.children.splice(this.parent.children.indexOf(this), 1); this.parent = null; }
  findAll(f) { return this.children.flatMap((c) => [...(f(c) ? [c] : []), ...c.findAll(f)]); }
  setSharedPluginData(ns, k, v) { this.data[ns + k] = v; }
  getSharedPluginData(ns, k) { return this.data[ns + k] || ''; }
  async setFillStyleIdAsync(id) { this.fillStyleId = id; }
}

function plugin() {
  const page = new Node('PAGE', { selection: [] });
  const on = {}, sent = [], notes = [];
  let id = 0;
  const figma = {
    currentPage: page, viewport: { center: { x: 500.4, y: 300 } }, on: (t, f) => { on[t] = f; }, showUI() {}, commitUndo() {},
    notify: (t) => notes.push(t), clientStorage: { getAsync: async () => undefined, setAsync: async () => {} },
    ui: { postMessage: (m) => sent.push(m) },
    createNodeFromSvg(svg) {
      const [, w, h] = svg.match(/width="([\d.]+)" height="([\d.]+)"/);
      const f = new Node('FRAME', { id: 'n' + id++, width: +w, height: +h, svg, layoutMode: 'NONE' });
      page.appendChild(f);
      for (const p of svg.matchAll(/<path d="[^"]+"( opacity="0.2")?/g)) f.appendChild(new Node('VECTOR', { fills: [svg.match(/fill="([^"]+)"/)[1]], fillStyleId: '', opacity: p[1] ? 0.2 : 1 }));
      return f;
    },
  };
  vm.runInNewContext(code, { figma, __html__: '', console: { error() {}, warn() {} } });
  return { figma, page, on, sent, notes, say: (m) => figma.ui.onmessage(m) };
}
const LINE = { name: 'house', weight: 'regular', d: 'M0 0H10Z' };
const DUO = { name: 'bell', weight: 'duotone', d: ['M0 0H9Z', 'M0 0H10Z'] };
const insert = (icon, size = 24) => ({ type: 'insert', icon, size, color: '#ff0000' });

test('inserts at the view center, then beside the selected icon', async () => {
  const p = plugin();
  await p.say(insert(LINE));
  await p.say(insert(DUO));
  const [a, b] = p.page.children;
  assert.deepEqual([a.name, a.x, a.y], ['house', 488, 288]);
  assert.deepEqual([b.name, b.x, b.y], ['bell', 520, 288]);
  assert.deepEqual(b.children.map((n) => [n.name, n.opacity]), [['Tint', 0.2], ['Icon', 1]]);
  assert.equal(p.page.selection[0], b);
});

test('inserts into a selected frame, but not into an instance or a locked frame', async () => {
  for (const [type, locked, inside] of [['FRAME', false, true], ['INSTANCE', false, false], ['FRAME', true, false]]) {
    const p = plugin();
    const box = new Node(type, { width: 100, height: 60, layoutMode: 'NONE', locked });
    p.page.appendChild(box); p.page.selection = [box];
    await p.say(insert(LINE));
    assert.equal(box.children.length, inside ? 1 : 0, `${type} locked=${locked}`);
    if (inside) assert.deepEqual([box.children[0].x, box.children[0].y], [38, 18]);
    else assert.equal(p.page.children.length, 2);
  }
});

test('a swap keeps the frame, its size, place and color', async () => {
  const p = plugin();
  await p.say(insert(LINE, 32));
  const node = p.page.children[0];
  node.x = 7; node.children[0].fills = ['brand']; node.children[0].fillStyleId = 'S:1';
  p.page.selection = [node.children[0]];
  await p.say({ type: 'swap', items: [{ id: node.id, icon: DUO }] });
  assert.deepEqual([...p.page.selection], [node]);
  assert.deepEqual(p.page.children, [node]);
  assert.deepEqual([node.name, node.x, node.width], ['bell', 7, 32]);
  assert.deepEqual(node.children.map((n) => [n.name, n.fills[0], n.fillStyleId]), [['Tint', 'brand', 'S:1'], ['Icon', 'brand', 'S:1']]);
  assert.deepEqual({ ...p.sent.at(-1).items[0] }, { id: node.id, name: 'bell', weight: 'duotone' });
});

test('a selected inner shape counts as its icon, and a restyle reads the icon as it is now', async () => {
  const p = plugin();
  await p.say(insert(DUO));
  const node = p.page.children[0];
  p.page.selection = [...node.children];
  p.on.selectionchange();
  assert.deepEqual([...p.sent.at(-1).items.map((i) => i.id)], [node.id]);
  node.setSharedPluginData('iconmonks', 'icon', JSON.stringify({ name: 'house', weight: 'thin' }));
  await p.say({ type: 'restyle', weight: 'bold' });
  assert.deepEqual([p.sent.at(-1).restyle, p.sent.at(-1).items[0].name], ['bold', 'house']);
  p.page.selection = [node.children[0]];
  await p.say(insert(LINE));
  assert.deepEqual([p.page.children.length, p.page.children[1].name], [2, 'house']);
});

test('drops where the pointer is and leaves other drops to Figma', () => {
  const p = plugin();
  const item = { type: 'application/x-icon-monks', data: JSON.stringify({ icon: LINE, size: 24, color: '#000000' }) };
  assert.equal(p.on.drop({ node: p.page, x: 100, y: 50, absoluteX: 100, absoluteY: 50, items: [item] }), false);
  assert.deepEqual([p.page.children[0].x, p.page.children[0].y], [88, 38]);
  assert.equal(p.on.drop({ node: p.page, items: [{ type: 'text/plain', data: 'hi' }] }), true);
});

test('opens with default settings when saved ones cannot be read', async () => {
  const p = plugin();
  p.figma.clientStorage.getAsync = async () => { throw new Error('no plugin id'); };
  await p.say({ type: 'ready' });
  assert.deepEqual(p.sent.map((m) => m.type), ['prefs', 'selection']);
  assert.equal(p.notes.length, 0);
});

test('refuses path data that is not a path', async () => {
  const p = plugin();
  await p.say(insert({ ...LINE, d: 'M0 0"/><image href="x' }));
  assert.equal(p.page.children.length, 0);
  assert.equal(p.notes.length, 1);
});

test('every weight has valid path data for every icon, in the order the plugin expects', () => {
  const meta = json('data/meta.json');
  assert.ok(meta.every((m, i) => m.i === i && /^[a-z0-9-]+$/.test(m.name) && m.category && Array.isArray(m.tags)));
  const PATH = new RegExp(code.match(/const PATH = \/(.+)\/;/)[1]);
  const files = 1 + Math.ceil((meta.length - 240) / 1000);
  for (const w of WEIGHTS) {
    const all = Array.from({ length: files }, (_, k) => json(`data/${w}/${k}.json`)).flat();
    assert.equal(all.length, meta.length, w);
    const bad = all.findIndex((d) => { const [t, l] = w === 'duotone' ? d : ['', d]; return !PATH.test(l) || (t && !PATH.test(t)); });
    assert.equal(bad, -1, `${w}: ${meta[bad]?.name}`);
  }
});
