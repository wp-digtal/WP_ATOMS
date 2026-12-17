// Migrate one legacy screen clone to the new DS by key (Sub-contractors pilot, 17 Dec 2026).
// Args: figma, rootId (a clone of the legacy screen, already placed in the NEW column),
//       swap  = { '<old set key prefix>': '<target component set id in this file>' },
//       keep  = [ '<key prefix>', ... ]  COMPASS / ATOM BC / local keys left as they are,
//       navId = id of a configured COMPASS Side Navbar instance to clone over the old one (or null).
// Sub-contractors swap map (root plugin data `scSwap`, 17 Dec 2026): old Breadcrumb, Title, Button, Date Selector,
// Table Filter with Buttons, Table cell, Pagination, Avatar, Badge, Input, Select Menu, Button Close, old icons, plus
// unknown-library Form Item / Header Item / Pre Post Tab / AutoComplete / Slider Icon → COMPASS or ATOM BC sets imported
// with the official Figma MCP (`importComponentSetByKeyAsync`, parked as `IMPORT · …` off-canvas).
// Walk: an instance whose key is in `swap` is swapped (same variant name if it exists, else default) and its
// visible texts are written back in order; a key in `keep` is left alone; anything else (legacy template
// wrappers) is detached and walked into. Old Side Navbar (97e5d782) is replaced by a clone of navId.
// Returns counts; run `parityAudit` afterwards. The screen must look the same: only the DS parts change.
figma.skipInvisibleInstanceChildren = false;
const keyOf = async (i) => { const m = await i.getMainComponentAsync(); if (!m) return '?'; return ((m.parent && m.parent.type === 'COMPONENT_SET') ? m.parent.key : m.key).slice(0, 8); };
const loaded = new Set();
const load = async (t) => { const f = t.fontName; if (f === figma.mixed) return false; const k = f.family + '|' + f.style; if (!loaded.has(k)) { await Promise.race([figma.loadFontAsync({ family: f.family, style: f.style }), new Promise(r => setTimeout(r, 4000))]); loaded.add(k); } return true; };
const visTexts = (n) => n.findAllWithCriteria({ types: ['TEXT'] }).filter(t => { let p = t; while (p && p !== n) { if (!p.visible) return false; p = p.parent; } return t.visible; });
const stats = { swapped: 0, detached: 0, kept: 0, nav: 0, textFixed: 0, unknown: {} };
const root = await figma.getNodeByIdAsync(rootId);
const walk = async (node) => {
  for (const c of [...(node.children || [])]) {
    if (c.type !== 'INSTANCE') { await walk(c); continue; }
    const k = await keyOf(c);
    if (k === '97e5d782' && navId) {
      const nav = (await figma.getNodeByIdAsync(navId)).clone(); const p = c.parent; p.insertChild(p.children.indexOf(c), nav);
      nav.x = c.x; nav.y = c.y; nav.resize(nav.width, c.height); nav.visible = c.visible; c.remove(); stats.nav++; continue;
    }
    if (swap[k]) {
      const set = await figma.getNodeByIdAsync(swap[k]); const m = await c.getMainComponentAsync();
      const before = visTexts(c).map(t => t.characters);
      const beforeAll = c.findAllWithCriteria({ types: ['TEXT'] }).map(t => { let p = t; while (p && p !== c) { if (!p.visible) return false; p = p.parent; } return t.visible; });
      // Pick the variant with the same property values (ATOM BC adds Library=…; prefer COMPASS), else the default.
      const want = m.name.split(', ');
      const pick = () => { if (set.type !== 'COMPONENT_SET') return set; const vs = set.children.filter(v => want.every(p => v.name.split(', ').includes(p)));
        return vs.find(v => /Library=COMPASS/.test(v.name)) || vs[0] || set.children.find(v => /Library=COMPASS/.test(v.name) && v.name.replace(/, ?Library=COMPASS/, '') === set.defaultVariant.name.replace(/, ?Library=Old/, '')) || set.defaultVariant; };
      const target = pick();
      c.swapComponent(target); stats.swapped++;
      // ATOM BC sets carry Library=Old|COMPASS and default to Old: always pick COMPASS.
      try { if (c.componentProperties.Library && c.componentProperties.Library.value !== 'COMPASS') c.setProperties({ Library: 'COMPASS' }); } catch (e) {}
      // ATOM BC Date Selector "Type=Last Updated" stacks its label (64 px); legacy is one line: use the one-line Type=Date variant.
      if (c.name === 'Date Selector' && c.height > 40) { try { c.setProperties({ Type: 'Date', Table: 'Activity', 'Sub-Module': 'NA', Module: 'Staff' }); } catch (e) {} }
      const after = visTexts(c);
      if (after.length === before.length) for (let i = 0; i < after.length; i++) if (after[i].characters !== before[i] && await load(after[i])) { after[i].characters = before[i]; stats.textFixed++; }
      // Text the legacy part hid must stay hidden (a COMPASS default can show notes the old cell kept off).
      if (after.length > before.length) { const allOld = beforeAll; const allNew = c.findAllWithCriteria({ types: ['TEXT'] }); if (allOld.length === allNew.length) allNew.forEach((t, i) => { if (t.visible !== allOld[i]) t.visible = allOld[i]; }); }
      continue;
    }
    if (keep.includes(k) || (!swap[k] && /^(Icon \/|_)/.test(c.name))) { stats.kept++; continue; } // icons and private parts stay; their parent swap decides
    const f = c.detachInstance(); stats.detached++; await walk(f);
  }
};
await walk(root);
return stats;
