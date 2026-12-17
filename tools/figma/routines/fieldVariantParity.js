// Pick, for every local field component instance on a rebuilt screen, the variant whose visible text
// matches the legacy twin best (16 Dec 2026). Fixes "empty state became filled" after a rollout.
// Args: figma, ids (new frame ids), pairsKey (root plugin data with [[legacyId, newId], ...]), namePrefix (e.g. 'SCD/Field').
// Score = size of the visible-text multiset difference between the whole new frame and its legacy twin.
// A variant is only kept when it lowers the score; overrides survive because setProperties is used.
figma.skipInvisibleInstanceChildren = false;
const pairs = JSON.parse(figma.root.getPluginData(pairsKey)); const oldOf = {}; for (const [o, n] of pairs) oldOf[n] = o;
const texts = (f) => { const out = []; const w = (n) => { if (n.visible === false) return; if (n.type === 'TEXT') { const c = n.characters.trim().replace(/\s+/g, ' '); if (c) out.push(c); } if ('children' in n) for (const k of n.children) w(k); }; w(f); return out; };
const diff = (a, b) => { const m = {}; for (const v of a) m[v] = (m[v] || 0) + 1; for (const v of b) m[v] = (m[v] || 0) - 1; return Object.values(m).reduce((s, x) => s + Math.abs(x), 0); };
const parse = (name) => Object.fromEntries(name.split(', ').map(p => p.split('=')));
const report = [];
for (const id of ids) {
  const N = await figma.getNodeByIdAsync(id), L = await figma.getNodeByIdAsync(oldOf[id]); const legacy = texts(L);
  let score = diff(legacy, texts(N)); const start = score;
  for (const inst of N.findAll(x => x.type === 'INSTANCE' && x.name.startsWith(namePrefix) && x.visible)) {
    const main = await inst.getMainComponentAsync(); if (!main || main.parent.type !== 'COMPONENT_SET') continue;
    const current = parse(main.name);
    for (const v of main.parent.children) {
      if (v.name === main.name) continue;
      try { inst.setProperties(parse(v.name)); } catch (e) { continue; }
      const s = diff(legacy, texts(N));
      if (s < score) { score = s; Object.assign(current, parse(v.name)); } else inst.setProperties(current);
    }
  }
  report.push(id + ' ' + start + '→' + score);
}
return report;
