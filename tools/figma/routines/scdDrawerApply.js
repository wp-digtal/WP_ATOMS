figma.skipInvisibleInstanceChildren = false;
for (const f of [{family:'SF Pro Text',style:'Regular'},{family:'SF Pro Text',style:'Semibold'},{family:'SF Pro',style:'Regular'},{family:'SF Pro',style:'Bold'},{family:'SF Pro',style:'Semibold'}]) await figma.loadFontAsync(f);
const upd = await figma.getNodeByIdAsync('12561:1478093'); await upd.loadAsync();
const P = await figma.getNodeByIdAsync('12560:1470671'); P.itemReverseZIndex = true;
const TAG = {'Active':'Success','Approved':'Success','Pending Information':'Default','Pending Approval':'Processing','Suspended':'Warning'};
const walk = (n, r, f) => { if (n.visible === false) return r; if (f(n)) { r.push(n); return r; } for (const k of n.children || []) walk(k, r, f); return r; };
const done = [], issues = []; let left = 0; const t0 = Date.now();
for (const sec of upd.children) { if (sec.type !== 'SECTION') continue; for (const sc of sec.children) {
  const d = sc.getPluginData('dscan'); if (!d || sc.getPluginData('dapplied')) continue;
  if (only && !only.includes(sc.id)) continue;
  if (Date.now() - t0 > limit) { left++; continue; }
  const made = [];
  try {
    for (const id of JSON.parse(d).all) {
      const n = await figma.getNodeByIdAsync(id); if (!n || n.type === 'TEXT') continue;
      const tags = walk(n, [], x => x.type === 'INSTANCE' && /^Tag \/ Status/.test(x.name)).map(t => walk(t, [], x => x.type === 'TEXT')[0].characters);
      const texts = walk(n, [], x => x.type === 'TEXT').map(t => t.characters);
      const menu = texts.includes('Deactivate') ? ['Approve', 'Reject', texts.includes('Unsuspend') ? 'Unsuspend' : 'Suspend', 'Deactivate'] : null;
      const i = P.createInstance(); const parent = n.parent; parent.insertChild(parent.children.indexOf(n), i); const m = {i:i, n:n, tags:tags, menu:menu}; made.push(m);
      if (parent.layoutMode && parent.layoutMode !== 'NONE') i.layoutPositioning = n.layoutPositioning;
      i.x = n.x; i.y = n.y; i.constraints = n.constraints;
      if (n.layoutSizingVertical === 'HUG') i.primaryAxisSizingMode = 'AUTO'; else i.resize(i.width, n.height);
      const nt = i.findAll(x => x.type === 'INSTANCE' && x.name === 'Tag / Status');
      if (nt.length !== tags.length) throw new Error('tag count ' + nt.length + '/' + tags.length);
      for (let k = 0; k < nt.length; k++) { const t = nt[k]; if (!TAG[tags[k]]) throw new Error('unknown tag ' + tags[k]); t.setProperties({Status: TAG[tags[k]]}); t.findAll(x => x.type === 'TEXT')[0].characters = tags[k]; }
      if (menu) {
        const ab = i.findAll(x => x.type === 'INSTANCE' && x.name === 'BusCom-Details Action Button 2.0')[0]; ab.setProperties({'Property 1': 'Active'});
        const dd = ab.findAll(x => x.name === 'Dropdown Menu')[0]; const rows = dd.children;
        const items = rows.filter(r => r.visible && /Menu Item/.test(r.name)); rows.filter(r => /Divi/.test(r.name)).forEach(r => r.visible = false);
        for (let k = 0; k < items.length; k++) { if (k >= menu.length) { items[k].visible = false; continue; } const t = items[k].findAll(x => x.type === 'TEXT')[0]; t.characters = menu[k]; try { items[k].layoutSizingHorizontal = 'FILL'; } catch (e) {} }
      }
    }
    const log = made.map(m => ({drawer:m.i.id, tags:m.tags, menu:m.menu}));
    for (const m of made) m.n.remove();
    sc.setPluginData('dapplied', JSON.stringify(log)); done.push([sc.id, log.length, log.filter(l => l.menu).length]);
  } catch (e) { for (const m of made) { try { if (!sc.getPluginData('dapplied')) m.i.remove(); } catch (x) {} } issues.push([sc.id, e.message.slice(0,140)]); }
} }
return {done:done.length, left:left, menus:done.filter(x => x[2]), issues:issues, ms:Date.now()-t0};
