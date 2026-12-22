// Icon Monks for Figma: the part that touches the document. ui.html loads the icons and sends their path data here.
// Plain JavaScript with no build step. Tests: tests/figma.test.mjs.

// Every inserted frame carries {"name":"house","weight":"regular"} as shared plugin data, so it can be swapped later.
const DATA = ['iconmonks', 'icon'];
const GAP = 8;
const PATH = /^[MLHVCSQTAZmlhvcsqtaz0-9eE\s.,+-]+$/;

// d is a path string, or [tint, line] for duotone (the tint can be empty).
function toSvg(d, width, height, color) {
  const parts = Array.isArray(d) ? d : ['', d];
  if (!parts[1] || !parts.every((p) => p === '' || PATH.test(p))) throw new Error('Unexpected icon data');
  const tint = parts[0] ? `<path d="${parts[0]}" opacity="0.2"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 256 256" fill="${color}">${tint}<path d="${parts[1]}"/></svg>`;
}

const vectors = (frame) => frame.findAll((n) => n.type === 'VECTOR');

function build(icon, width, height, color) {
  const frame = figma.createNodeFromSvg(toSvg(icon.d, width, height, color));
  frame.fills = [];
  frame.clipsContent = false;
  // Layer names match the Icon Monks Community library, so overrides survive a swap between the two.
  const v = vectors(frame);
  v.forEach((n, k) => {
    n.name = k === v.length - 1 ? 'Icon' : 'Tint';
    n.constraints = { horizontal: 'SCALE', vertical: 'SCALE' };
  });
  return frame;
}

function tag(node, icon) {
  node.name = icon.name;
  node.setSharedPluginData(DATA[0], DATA[1], JSON.stringify({ name: icon.name, weight: icon.weight }));
}

function readTag(node) {
  if (node.type !== 'FRAME') return null;
  try { return JSON.parse(node.getSharedPluginData(DATA[0], DATA[1])); } catch (e) { return null; }
}

// Layers inside an instance can't be added to or replaced.
function editable(node) {
  for (let n = node; n && n.type !== 'PAGE'; n = n.parent) if (n.type === 'INSTANCE' || n.locked) return false;
  return true;
}

// Clicking an icon on the canvas often selects the shape inside it, so step up to the icon itself.
const iconOf = (n) => (readTag(n) ? n : n.parent && n.parent.type === 'FRAME' && readTag(n.parent) ? n.parent : null);

const hasLayout = (n) => 'layoutMode' in n && n.layoutMode !== 'NONE';

// Next to a selected icon, inside a selected frame, otherwise in the middle of the view.
function place(node) {
  const sel = figma.currentPage.selection;
  const one = sel.length === 1 && editable(sel[0]) ? iconOf(sel[0]) || sel[0] : null;
  if (one && readTag(one)) {
    const parent = one.parent;
    parent.insertChild(parent.children.indexOf(one) + 1, node);
    if (!hasLayout(parent)) { node.x = one.x + one.width + GAP; node.y = one.y; }
    return;
  }
  if (one && ['FRAME', 'COMPONENT', 'SECTION'].includes(one.type)) {
    one.appendChild(node);
    if (!hasLayout(one)) { node.x = Math.round((one.width - node.width) / 2); node.y = Math.round((one.height - node.height) / 2); }
    return;
  }
  figma.currentPage.appendChild(node);
  node.x = Math.round(figma.viewport.center.x - node.width / 2);
  node.y = Math.round(figma.viewport.center.y - node.height / 2);
}

function insert(msg) {
  const node = build(msg.icon, msg.size, msg.size, msg.color);
  try { tag(node, msg.icon); place(node); } catch (e) { node.remove(); throw e; }
  figma.currentPage.selection = [node];
  figma.commitUndo();
}

// Redraws an inserted icon in place: the frame stays, so its position, size, constraints and effects stay too.
async function redraw(node, icon) {
  const old = vectors(node);
  const from = old.find((n) => n.name === 'Icon') || old[old.length - 1];
  const fresh = build(icon, node.width, node.height, '#000000');
  try {
    for (const n of vectors(fresh)) {
      if (from) {
        n.fills = from.fills;
        if (typeof from.fillStyleId === 'string' && from.fillStyleId) await n.setFillStyleIdAsync(from.fillStyleId);
      }
    }
    const added = fresh.children.slice();
    const removed = node.children.slice();
    added.forEach((n) => node.appendChild(n));
    removed.forEach((n) => n.remove());
  } finally {
    fresh.remove();
  }
  tag(node, icon);
}

const selected = () => [...new Set(figma.currentPage.selection.map(iconOf))].filter((n) => n && editable(n));

async function swap(msg) {
  const nodes = selected();
  for (const item of msg.items) {
    const node = nodes.find((n) => n.id === item.id);
    if (node) await redraw(node, item.icon);
  }
  if (nodes.length) { figma.currentPage.selection = nodes; figma.commitUndo(); }
  sendSelection();
}

// restyle: the weight to redraw the selection in, when the window asked for the current selection to do that.
function sendSelection(restyle) {
  figma.ui.postMessage({ type: 'selection', restyle, items: selected().map((n) => Object.assign({ id: n.id }, readTag(n))) });
}

figma.showUI(__html__, { width: 380, height: 620, themeColors: true, title: 'Icon Monks' });

figma.ui.onmessage = async (msg) => {
  try {
    if (msg.type === 'ready') {
      // Saved settings are a nicety: the plugin still opens when Figma can't read them.
      let prefs = {};
      try { prefs = (await figma.clientStorage.getAsync('prefs')) || {}; } catch (e) { console.warn(e); }
      figma.ui.postMessage({ type: 'prefs', prefs });
      sendSelection();
    } else if (msg.type === 'prefs') {
      try { await figma.clientStorage.setAsync('prefs', msg.prefs); } catch (e) { console.warn(e); }
    } else if (msg.type === 'insert') insert(msg);
    else if (msg.type === 'swap') await swap(msg);
    else if (msg.type === 'restyle') sendSelection(msg.weight);
  } catch (e) {
    console.error(e);
    figma.notify('That icon could not be added here. Select another layer and try again.', { error: true });
  }
};

figma.on('drop', (event) => {
  const item = event.items.find((i) => i.type === 'application/x-icon-monks');
  if (!item) return true;
  try {
    const msg = JSON.parse(item.data);
    const node = build(msg.icon, msg.size, msg.size, msg.color);
    tag(node, msg.icon);
    const inside = event.node.type !== 'PAGE' && 'appendChild' in event.node && editable(event.node);
    (inside ? event.node : figma.currentPage).appendChild(node);
    if (!inside || !hasLayout(event.node)) {
      node.x = Math.round((inside ? event.x : event.absoluteX) - node.width / 2);
      node.y = Math.round((inside ? event.y : event.absoluteY) - node.height / 2);
    }
    figma.currentPage.selection = [node];
    figma.commitUndo();
  } catch (e) {
    console.error(e);
    figma.notify('That icon could not be dropped here.', { error: true });
  }
  return false;
});

figma.on('selectionchange', () => sendSelection());
figma.on('currentpagechange', () => sendSelection());
