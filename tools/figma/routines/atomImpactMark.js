// Badge every affected screen and add a list frame. Args: figma, tag, listPage (page id), pos ([x,y]). Run after atomImpactScan.
// Remove markers by deleting layers whose name starts with "⚠️ Check".
for (const s of ['Regular','Semibold']) await figma.loadFontAsync({family:'SF Pro Text',style:s});
const D = await figma.clientStorage.getAsync('atomCheck'); const R = await figma.clientStorage.getAsync('atomRes:' + tag);
const host = await figma.getNodeByIdAsync(listPage); await host.loadAsync();
if (host.children.some(c => c.name === '⚠️ Check ATOM — list')) return 'already';
await figma.saveVersionHistoryAsync('Before component check markers (1 Dec 2026)', 'Restore point before markers are added.');
const solid = c => [{type:'SOLID', color:c}]; const red = {r:0.96,g:0.13,b:0.18}, orange = {r:0.83,g:0.42,b:0.0};
const hit = (a,b) => a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;
const loaded = new Set(); const marked = [], skipped = [], risky = []; const bySet = {};
for (const [id, S] of Object.entries(R.screens)) {
  const s = await figma.getNodeByIdAsync(id); if (!s) { skipped.push(id); continue; }
  const nums = Object.keys(S.sets).map(Number).sort((a,b) => a - b); for (const n of nums) bySet[n] = (bySet[n] || 0) + 1;
  const checks = []; for (const n of nums) for (const c of S.sets[n].check) { const k = '#' + n + ' ' + c[0]; if (!checks.includes(k)) checks.push(k); }
  const parent = s.parent; if (parent.type !== 'PAGE' && parent.type !== 'SECTION') { skipped.push(id); continue; }
  if (parent.type === 'PAGE' && !loaded.has(parent.id)) { await parent.loadAsync(); loaded.add(parent.id); }
  const f = figma.createFrame(); f.name = '⚠️ Check ATOM — ' + s.name.slice(0,60); f.layoutMode = 'HORIZONTAL'; f.primaryAxisSizingMode = 'AUTO'; f.counterAxisSizingMode = 'AUTO'; f.paddingLeft = f.paddingRight = 12; f.paddingTop = f.paddingBottom = 4; f.cornerRadius = 6; f.fills = solid(checks.length ? red : orange);
  const t = figma.createText(); t.fontName = {family:'SF Pro Text', style:'Semibold'}; t.fontSize = 22; t.characters = '⚠️ ATOM ' + nums.map(n => '#' + n).join(' ') + (checks.length ? '  ·  may change after fix' : ''); t.fills = solid({r:1,g:1,b:1}); f.appendChild(t); parent.appendChild(f);
  const others = parent.children.filter(c => c !== f && c.visible);
  const w = f.width, h = f.height;
  const spots = [[s.x + s.width - w, s.y - h - 8], [s.x, s.y - h - 8], [s.x, s.y + s.height + 8], [s.x + s.width - w, s.y + s.height + 8], [s.x + s.width + 8, s.y], [s.x - w - 8, s.y]];
  const spot = spots.find(p => (parent.type === 'PAGE' || (p[0] >= 0 && p[1] >= 0)) && !others.some(o => hit({x:p[0], y:p[1], width:w, height:h}, o)));
  const use = spot || spots[0]; f.x = use[0]; f.y = use[1];
  marked.push({id:id, clean:!!spot}); if (checks.length) risky.push({id:id, name:s.name, checks:checks, badge:f.id});
}
const idx = figma.createFrame(); idx.name = '⚠️ Check ATOM — list'; idx.layoutMode = 'VERTICAL'; idx.itemSpacing = 14; idx.paddingTop = idx.paddingBottom = idx.paddingLeft = idx.paddingRight = 40; idx.fills = solid({r:1,g:0.945,b:0.94}); idx.strokes = solid(red); idx.strokeWeight = 3; idx.cornerRadius = 16; idx.resize(2800, 100); idx.counterAxisSizingMode = 'FIXED'; idx.primaryAxisSizingMode = 'AUTO'; host.appendChild(idx);
const box = host.children.filter(c => c !== idx && c.visible);
let ix = pos[0], iy = pos[1]; idx.x = ix; idx.y = iy;
const add = (str, size, bold) => { const t = figma.createText(); t.fontName = {family:'SF Pro Text', style:bold ? 'Semibold' : 'Regular'}; t.fontSize = size; t.lineHeight = {unit:'PIXELS', value:Math.round(size * 1.5)}; t.characters = str; t.fills = solid({r:0.1,g:0.1,b:0.1}); idx.appendChild(t); t.layoutSizingHorizontal = 'FILL'; t.textAutoResize = 'HEIGHT'; return t; };
add('⚠️ ATOM Business Component — screens affected in this file', 48, true);
add('Found 1 Dec 2026. Some Library = COMPASS variants have lost the link between the right panel and the layers, so changing a property there does nothing. ' + marked.length + ' screens or components in this file use one of them.', 24, false);
add('Orange badge: uses an affected component.  Red badge: the screen differs from the panel setting (adjusted by hand), so it may change when the component is fixed and published; compare these after the update.', 24, false);
const link = add('Component numbers (click to open the list in ATOM Business Component):', 28, true); link.setRangeHyperlink(0, link.characters.length, {type:'URL', value:'https://www.figma.com/design/ZpEYnJ4POb86CDMAM3BWCG/?node-id=505-110925'}); link.setRangeTextDecoration(0, link.characters.length, 'UNDERLINE');
add(Object.keys(bySet).map(Number).sort((a,b) => a - b).map(n => '#' + n + '  ' + D.names[n] + ' — ' + bySet[n] + ' screens').join('\n'), 24, false);
add('Screens that may change after the fix (' + risky.length + ')', 28, true);
if (!risky.length) add('None found.', 24, false);
const groups = {}; for (const r of risky) { const k = r.checks.join(', '); (groups[k] = groups[k] || []).push(r); }
for (const [k, list] of Object.entries(groups)) { add('Property: ' + k + '  (' + list.length + ')', 24, true); const lines = list.map((r,i) => (i + 1) + '. ' + r.name); const t = add(lines.join('\n'), 20, false); let at = 0; for (let i = 0; i < lines.length; i++) { t.setRangeHyperlink(at, at + lines[i].length, {type:'NODE', value:list[i].id}); at += lines[i].length + 1; } }
const clash = host.children.filter(c => c !== idx && c.visible && hit({x:idx.x, y:idx.y, width:idx.width, height:idx.height}, c)).map(c => c.name);
await figma.saveVersionHistoryAsync('Component check markers added (1 Dec 2026)', 'Badges and list for screens that use affected components.');
return {marked:marked.length, notFree:marked.filter(m => !m.clean).length, risky:risky.length, skipped:skipped.length, list:[idx.id, Math.round(idx.height)], clash:clash};
