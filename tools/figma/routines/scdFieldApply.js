figma.skipInvisibleInstanceChildren = false;
for (const f of [{family:'SF Pro Text',style:'Regular'},{family:'SF Pro Text',style:'Semibold'},{family:'SF Pro',style:'Semibold'}]) await figma.loadFontAsync(f);
const upd = await figma.getNodeByIdAsync('12561:1478093'); await upd.loadAsync();
const map = JSON.parse(figma.root.getPluginData('scdFieldMap2'));
const hashK = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h*31 + s.charCodeAt(i)) | 0; return 'k' + (h>>>0); };
const loaded = new Set();
const loadFonts = async n => { const texts = n.type === 'TEXT' ? [n] : n.findAll(x => x.type === 'TEXT'); for (const t of texts) { if (!t.characters.length) continue; for (const s of t.getStyledTextSegments(['fontName'])) { const k = s.fontName.family + '|' + s.fontName.style; if (!loaded.has(k)) { await figma.loadFontAsync(s.fontName); loaded.add(k); } } } };
const done = [], issues = []; let left = 0; const t0 = Date.now();
for (const sec of upd.children) for (const sc of sec.children) {
  const d = sc.getPluginData('fscan2'); if (!d || sc.getPluginData('fapplied')) continue;
  if (only && !only.includes(sc.id)) continue;
  if (Date.now() - t0 > limit) { left++; continue; }
  let form = null;
  try {
    const J = JSON.parse(sc.getPluginData('fscan')); const w = await figma.getNodeByIdAsync(J.w); if (!w) throw new Error('wrapper missing');
    const F = JSON.parse(d);
    const nodes = []; for (const f of F) { const n = await figma.getNodeByIdAsync(f.id); if (!n) throw new Error('field missing ' + f.n); nodes.push({f:f, n:n, y:n.absoluteBoundingBox.y}); }
    nodes.sort((a,b) => a.y - b.y);
    const title = w.findAll(n => n.type === 'TEXT' && n.characters === 'Basic Information')[0]; if (!title) throw new Error('title missing');
    const wb = w.absoluteBoundingBox, tb = title.absoluteBoundingBox; const parent = w.parent;
    form = figma.createFrame(); form.name = 'Form'; form.resize(w.width, w.height); form.fills = []; form.clipsContent = true;
    const content = figma.createFrame(); content.name = 'Basic Information'; content.layoutMode = 'VERTICAL'; content.itemSpacing = 4; content.fills = []; content.clipsContent = false;
    form.appendChild(content); content.x = Math.round(tb.x - wb.x); content.y = Math.round(tb.y - wb.y);
    content.resize(w.children[0].width, 100); content.counterAxisSizingMode = 'FIXED'; content.primaryAxisSizingMode = 'AUTO';
    const t = figma.createText(); t.fontName = {family:'SF Pro Text',style:'Semibold'}; t.fontSize = 20; t.lineHeight = {unit:'PIXELS',value:28}; t.characters = 'Basic Information'; t.fills = title.fills; content.appendChild(t); t.layoutSizingHorizontal = 'FILL';
    const list = figma.createFrame(); list.name = 'Fields'; list.layoutMode = 'VERTICAL'; list.itemSpacing = 16; list.fills = []; list.clipsContent = false; content.appendChild(list); list.layoutSizingHorizontal = 'FILL'; list.primaryAxisSizingMode = 'AUTO'; list.itemReverseZIndex = true;
    let v = 0; const legacy = [];
    for (const item of nodes) { const f = item.f, n = item.n;
      if (f.o > 8) {
        const path = []; let q = n; while (q.id !== w.id) { path.unshift(q.parent.children.indexOf(q)); q = q.parent; }
        const root = w.clone().detachInstance();
        try {
          let x = root; for (let i = 0; i < path.length; i++) { x = x.children[path[i]]; if (x.type === 'INSTANCE' && i < path.length - 1) x = x.detachInstance(); }
          await loadFonts(x); const width = x.width, height = x.height; list.appendChild(x); x.layoutSizingHorizontal = 'FILL'; x.name = 'Legacy field (open picker) — ' + f.n; legacy.push([f.n, x.id, Math.round(width), Math.round(height)]);
        } finally { root.remove(); }
      } else {
        const k = hashK(f.n+'|'+f.h+'|'+f.t.join('¦')+'|'+f.c.join(',')+'|'+f.del+'|'+f.x);
        const c = map[k] && await figma.getNodeByIdAsync(map[k]); if (!c) throw new Error('no variant ' + f.n + ' ' + k);
        const i = c.createInstance(); list.appendChild(i); i.layoutSizingHorizontal = 'FILL'; v++;
      }
    }
    const idx = parent.children.indexOf(w); parent.insertChild(idx, form);
    if (parent.layoutMode && parent.layoutMode !== 'NONE') { form.layoutPositioning = w.layoutPositioning; if (w.layoutPositioning === 'ABSOLUTE') { form.x = w.x; form.y = w.y; } else { form.layoutSizingHorizontal = w.layoutSizingHorizontal === 'HUG' ? 'FIXED' : w.layoutSizingHorizontal; form.layoutSizingVertical = w.layoutSizingVertical === 'HUG' ? 'FIXED' : w.layoutSizingVertical; } }
    else { form.x = w.x; form.y = w.y; }
    w.remove();
    sc.setPluginData('fapplied', JSON.stringify({form:form.id, n:F.length, v:v, legacy:legacy}));
    done.push([sc.id, F.length, v, legacy.length]);
  } catch (e) { if (form && !sc.getPluginData('fapplied')) { try { form.remove(); } catch (x) {} } issues.push([sc.id, e.message.slice(0,140)]); }
}
return {done:done.length, left:left, legacy:done.filter(x => x[3]), issues:issues, sample:done.slice(0,4), ms:Date.now()-t0};
