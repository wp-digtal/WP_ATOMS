// Legacy-parity audit (16 Dec 2026). Proves a rebuilt screen still matches its legacy twin.
// Args: figma, pairs = [[legacyId, newId, label], ...], key (plugin-data name), budgetMs (default 20000)
// Resumable: results accumulate in figma.root plugin data `parity:<key>`; rerun until done === total.
// Per pair it records:
//   lost / added : visible-text multiset diff (text inside hidden ancestors ignored)
//   stateDiff    : control states (disabled / error / active) that differ, keyed by the control's text
//   clip         : rendered height differs by more than 120 px (content cut off, or shown where legacy cuts it)
//   size         : width / height differ
// Done = every pair has lost=[], added=[], clip=false, size=false, or the difference is a marked ticket change (🎫).
figma.skipInvisibleInstanceChildren = true;
const store = 'parity:' + key;
const res = JSON.parse(figma.root.getPluginData(store) || '{}');
const t0 = Date.now(), budget = budgetMs || 20000;
// Only text a viewer can see: visible, and inside every clipping ancestor (frames with clipsContent).
// A text cut off by a fixed-height form frame counts as missing, exactly as it looks on the canvas.
const inter = (a, b) => a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
const texts = (f) => {
  const out = [];
  const w = (n, clips) => {
    if (n.visible === false) return;
    if (n.type === 'TEXT') {
      const c = n.characters.trim().replace(/\s+/g, ' '); const bb = n.absoluteBoundingBox;
      if (c && bb && clips.every(k => inter(bb, k))) out.push(c);
    }
    if ('children' in n) { const next = n.clipsContent && n.absoluteBoundingBox ? clips.concat([n.absoluteBoundingBox]) : clips; for (const k of n.children) w(k, next); }
  };
  w(f, []); return out;
};
// State of the control that owns each visible text: D disabled, X error, A active/focused/open/selected, N normal.
// Catches what a text diff cannot see: a button turned disabled, a field turned active, an error state lost.
const states = (f) => {
  const out = [];
  for (const t of f.findAllWithCriteria({ types: ['TEXT'] })) {
    let p = t, ok = true; while (p && p !== f) { if (p.visible === false) { ok = false; break; } p = p.parent; }
    if (!ok) continue;
    let b = t.parent, s = null;
    while (b && b !== f && !s) {
      if (b.type === 'INSTANCE' && !/Tag|Badge|Menu Item|Navbar|Pagination|Header Item/i.test(b.name)) { // status colours, nav and menu highlights are not control states
        let cp = {}; try { cp = b.componentProperties; } catch (e) {} // broken legacy sets throw
        for (const k of ['State', 'Disabled', 'Status', 'Active']) {
          if (cp[k] && cp[k].type === 'VARIANT') { s = String(cp[k].value); break; }
        }
      }
      b = b.parent;
    }
    if (s === null) continue;
    const c = /disabl|^true$/i.test(s) ? 'D' : /error/i.test(s) ? 'X' : /activ|focus|open|select|typing|^yes$/i.test(s) ? 'A' : 'N';
    out.push(t.characters.trim().replace(/\s+/g, ' ').replace(/^\+ ?/, '') + ' [' + c + ']');
  }
  return out;
};
const count = (arr) => { const m = {}; for (const v of arr) m[v] = (m[v] || 0) + 1; return m; };
for (const [oldId, newId, label] of pairs) {
  if (res[newId]) continue;
  if (Date.now() - t0 > budget) break;
  const o = await figma.getNodeByIdAsync(oldId), n = await figma.getNodeByIdAsync(newId);
  if (!o || !n) { res[newId] = { label, error: 'missing ' + (!o ? oldId : newId) }; continue; }
  const co = count(texts(o)), cn = count(texts(n)); const lost = [], added = [];
  for (const k in co) { const d = co[k] - (cn[k] || 0); if (d > 0) lost.push(k + (d > 1 ? ' x' + d : '')); }
  for (const k in cn) { const d = cn[k] - (co[k] || 0); if (d > 0) added.push(k + (d > 1 ? ' x' + d : '')); }
  // Compare only disabled (D) and error (X): legacy libraries encode 'active' inconsistently.
  const so = count(states(o).filter(s => / \[(D|X)\]$/.test(s))), sn = count(states(n).filter(s => / \[(D|X)\]$/.test(s)));
  const stateDiff = [];
  for (const k of new Set([...Object.keys(so), ...Object.keys(sn)])) if ((so[k] || 0) !== (sn[k] || 0)) stateDiff.push(k + ' legacy ' + (so[k] || 0) + ' new ' + (sn[k] || 0));
  const ob = o.absoluteRenderBounds ? o.absoluteRenderBounds.height : o.height, nbr = n.absoluteRenderBounds ? n.absoluteRenderBounds.height : n.height;
  res[newId] = { label, old: oldId, lost, added, stateDiff,
    renderH: [Math.round(ob), Math.round(nbr)],
    clip: Math.abs(ob - nbr) > 120, // rendered height: content cut off or shown where legacy cuts it (small gaps are DS density)
    size: Math.round(o.width) !== Math.round(n.width) || Math.round(o.height) !== Math.round(n.height),
    ticket: /🎫/.test(n.name) };
}
figma.root.setPluginData(store, JSON.stringify(res));
const v = Object.values(res);
return { done: v.length, total: pairs.length,
  clean: v.filter(r => !r.error && !r.lost.length && !r.added.length && !r.stateDiff.length && !r.clip && !r.size).length,
  clip: v.filter(r => r.clip).length, textDiff: v.filter(r => r.lost && (r.lost.length || r.added.length)).length,
  stateDiff: v.filter(r => r.stateDiff && r.stateDiff.length).length };
