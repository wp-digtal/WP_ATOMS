// Sub-con: scan every form field with all visible texts into screen plugin data "fscan2".
// Runs inside figma_execute: figma, limit (ms). Needs screen plugin data "fscan" ({w: wrapperId, fields:[{id,n,h,o}]}).
// Walk instance children by hand: findAll can miss text inside nested instances.
figma.skipInvisibleInstanceChildren = false;
const upd = await figma.getNodeByIdAsync('12561:1478093'); await upd.loadAsync();
const walk = (n, r) => { if (n.visible === false) return r; if (n.type === 'TEXT') { const x = n.characters.trim(); if (x) r.t.push(x); } if (/Input Show Count/.test(n.name)) r.c.push(n.children.map(c => c.characters || '').join('')); if (/Button Delete/.test(n.name)) r.del++; if (n.type === 'INSTANCE' && /CloseOutlined/.test(n.name) && n.parent && n.parent.name === 'Content') r.x++; for (const k of n.children || []) walk(k, r); return r; };
const t0 = Date.now(); let done = 0, left = 0; const fail = [];
for (const s of upd.children) for (const sc of s.children || []) { const d = sc.getPluginData('fscan'); if (!d || sc.getPluginData('fscan2')) continue; if (Date.now() - t0 > limit) { left++; continue; }
  const o = []; let ok = true; for (const f of JSON.parse(d).fields || []) { const n = await figma.getNodeByIdAsync(f.id); if (!n) { ok = false; fail.push([sc.id, f.n]); break; } const r = walk(n, {t:[], c:[], del:0, x:0}); o.push({id:f.id, n:f.n, h:f.h, o:f.o, t:r.t, c:r.c, del:r.del, x:r.x}); }
  if (ok) { sc.setPluginData('fscan2', JSON.stringify(o)); done++; } }
return {done, left, fail};
