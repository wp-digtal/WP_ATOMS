// Copy the legacy table data into SCD/Listing Table, column by column (16 Dec 2026).
// Why: the first table rollout reused one default dataset, so tables behind drawers lost the row the
// legacy designer had put on top (Jasmine Tan) and showed other statuses. Legacy columns are separate
// "SCD-Table Columns" instances, so values are read per column, in order, exactly as legacy shows them.
// Args: figma, ids (Updated frame ids), limit (frames per call). Pairs come from root plugin data `scdPairs`.
figma.skipInvisibleInstanceChildren = false;
const pairs = JSON.parse(figma.root.getPluginData('scdPairs'));
const oldOf = {}; for (const [o, n] of pairs) oldOf[n] = o;
const vis = (n, r) => { let p = n; while (p && p !== r) { if (!p.visible) return false; p = p.parent; } return true; };
const statusMap = { 'Active': 'Success', 'Approved': 'Success', 'Suspended': 'Warning', 'Pending Information': 'Default',
  'Pending Verification': 'Default', 'Pending Approval': 'Processing', 'Rejected': 'Error', 'Deactivated': 'Error' };
const headerAlias = { 'Last Updated On': 'Last Updated', 'Sub-contractor Driver Status': 'Driver Status' };
const loaded = new Set();
const load = async (t) => { const f = t.fontName; if (f === figma.mixed) return; const k = f.family + '|' + f.style; if (loaded.has(k)) return;
  await Promise.race([figma.loadFontAsync({ family: f.family, style: f.style }), new Promise(r => setTimeout(r, 4000))]); loaded.add(k); };
const out = []; let n = 0;
for (const id of ids) {
  if (n >= (limit || 3)) break; n++;
  const N = await figma.getNodeByIdAsync(id), L = await figma.getNodeByIdAsync(oldOf[id]);
  const legacy = {};
  for (const col of L.findAll(x => x.type === 'INSTANCE' && x.name === 'SCD-Table Columns' && vis(x, L))) {
    const head = col.children[0] && col.children[0].findAll(t => t.type === 'TEXT' && vis(t, col)).map(t => t.characters)[0];
    const wrap = col.children.find(k => k.type === 'FRAME');
    if (!head || !wrap) continue;
    legacy[head] = wrap.children.filter(k => k.visible).map(k => k.findAll(t => t.type === 'TEXT' && vis(t, k)).map(t => t.characters));
  }
  const tbl = N.findOne(x => x.type === 'INSTANCE' && x.name.startsWith('SCD/Listing Table'));
  if (!tbl) { out.push(id + ' no table'); continue; }
  const heads = tbl.findOne(x => x.name === 'Header Row').children.map(h => h.name.replace('Header · ', ''));
  const rows = tbl.findOne(x => x.name === 'Body').children;
  const nRows = Math.max(0, ...Object.values(legacy).map(c => { let k = 0; c.forEach((v, i) => { if (v.length) k = i + 1; }); return k; }));
  let edits = 0;
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i]; const want = i < nRows; if (row.visible !== want) { row.visible = want; edits++; }
    if (!want) continue;
    const cells = row.children;
    for (let j = 0; j < cells.length; j++) {
      const cell = cells[j]; const h = heads[j]; const src = legacy[h] || legacy[headerAlias[h]];
      const v = src && src[i]; if (!v || !v.length) continue;
      const tag = cell.findAll(x => x.type === 'INSTANCE' && x.name === 'Tag / Status' && x.visible)[0];
      if (tag) {
        const st = statusMap[v[0]] || 'Default';
        if (tag.componentProperties.Status.value !== st) { tag.setProperties({ Status: st }); edits++; }
        const t = tag.findOne(x => x.type === 'TEXT');
        if (t && t.characters !== v[0]) { await load(t); t.characters = v[0]; edits++; }
      } else {
        const p = cell.componentProperties; const set = {};
        const k1 = Object.keys(p).find(k => k.startsWith('Text Content')), k2 = Object.keys(p).find(k => k.startsWith('Text 2 Content'));
        if (k1 && p[k1].value !== v[0]) set[k1] = v[0];
        if (k2 && v[1] !== undefined && p[k2].value !== v[1]) set[k2] = v[1];
        if (Object.keys(set).length) { cell.setProperties(set); edits++; }
      }
    }
  }
  out.push(id + ' rows=' + nRows + ' edits=' + edits);
}
return out;
