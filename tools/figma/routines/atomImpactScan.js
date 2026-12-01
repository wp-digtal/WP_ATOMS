// Which screens use ATOM Business Component COMPASS variants with lost property links.
// Args: figma, tag (result key), pages (ids), limit (ms). Resumable. Reads figma.clientStorage 'atomCheck':
// {names:{n:set}, map:{variantKey:{n,v,l:[[propId,'characters'|'visible'|'slotContentId',layerNames,default,[layer paths]]]}}},
// built in the library file by comparing componentPropertyReferences of each COMPASS variant with its Old twin.
const D = await figma.clientStorage.getAsync('atomCheck'); const map = D.map;
const KEY = 'atomRes:' + tag; const R = (await figma.clientStorage.getAsync(KEY)) || {done:{}, screens:{}, errors:0, instances:0};
const t0 = Date.now(); let left = 0;
const screenOf = n => { let q = n, last = n; while (q && q.parent && q.type !== 'PAGE') { last = q; if (q.parent.type === 'PAGE' || q.parent.type === 'SECTION') return q; q = q.parent; } return last; };
const shown = (n, root) => { let q = n; while (q && q !== root) { if (q.visible === false) return false; q = q.parent; } return true; };
for (const pid of pages) {
  const page = await figma.getNodeByIdAsync(pid); await page.loadAsync();
  const units = []; const collect = n => { if (n.type === 'SECTION') { for (const c of n.children) collect(c); } else units.push(n); }; for (const c of page.children) collect(c);
  for (const u of units) {
    if (R.done[u.id]) continue; if (Date.now() - t0 > limit) { left++; continue; }
    figma.skipInvisibleInstanceChildren = true;
    let list = []; if (u.visible !== false) { if (u.type === 'INSTANCE') list.push(u); if (u.findAllWithCriteria) list = list.concat(u.findAllWithCriteria({types:['INSTANCE']})); }
    const hits = [];
    for (const i of list) { try { const cp = i.componentProperties; if (!cp || !cp.Library || cp.Library.value !== 'COMPASS') continue; const m = await i.getMainComponentAsync(); if (!m || !map[m.key] || !shown(i, u)) continue; hits.push({i:i, cp:cp, e:map[m.key]}); } catch (e) { R.errors++; } }
    figma.skipInvisibleInstanceChildren = false;
    for (const h of hits) {
      const s = screenOf(h.i); const S = R.screens[s.id] || (R.screens[s.id] = {name:s.name, type:s.type, page:page.name, sets:{}});
      const e = S.sets[h.e.n] || (S.sets[h.e.n] = {count:0, check:[], first:h.i.id}); e.count++; R.instances++;
      for (const [p, w, names, def, paths] of h.e.l) { const pr = h.cp[p]; if (!pr || w === 'slotContentId' || !paths || !paths.length) continue; const short = p.split('#')[0].trim();
        for (const path of paths) { let x = h.i; for (const [nm, k] of path) { const same = (x.children || []).filter(c => c.name === nm); x = same[k]; if (!x) break; } if (!x) continue;
          let bad = null;
          if (w === 'characters') { if (x.type === 'TEXT' && x.characters !== pr.value && shown(x, h.i)) bad = 'text'; }
          else if (w === 'visible') { const vis = shown(x, h.i); if (vis !== pr.value) bad = pr.value ? 'on-but-hidden' : 'off-but-shown'; }
          if (bad && !e.check.some(c => c[0] === short && c[2] === h.i.id)) { e.check.push([short, bad, h.i.id]); break; } }
      }
    }
    R.done[u.id] = hits.length || 1;
  }
}
await figma.clientStorage.setAsync(KEY, R);
const arr = Object.entries(R.screens); const bySet = {}; let chk = 0;
for (const [id, s] of arr) { for (const [n, e] of Object.entries(s.sets)) { bySet[n] = (bySet[n] || 0) + e.count; } if (Object.values(s.sets).some(e => e.check.length)) chk++; }
return {left:left, units:Object.keys(R.done).length, screens:arr.length, instances:R.instances, bySet:bySet, screensToCheck:chk, errors:R.errors, ms:Date.now() - t0};
