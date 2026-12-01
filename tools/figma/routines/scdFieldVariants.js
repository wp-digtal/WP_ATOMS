figma.skipInvisibleInstanceChildren = false;
for (const f of [{family:'SF Pro Text',style:'Regular'},{family:'SF Pro Text',style:'Semibold'},{family:'SF Pro',style:'Semibold'}]) await figma.loadFontAsync(f);
const page = await figma.getNodeByIdAsync('12546:1325923'); await page.loadAsync();
const upd = await figma.getNodeByIdAsync('12561:1478093'); await upd.loadAsync();
const L = {t:'12558:132304', s:'12558:132331', d:'12558:132357', p:'12558:132383', a:'12558:132432', bd:'12558:132486', m:'12558:132454'};
const base = {}; for (const k in L) base[k] = await figma.getNodeByIdAsync(L[k]);
const drawer = await figma.getNodeByIdAsync('12560:1470671');
const tagSrc = drawer.findAll(n => n.type === 'INSTANCE' && n.name === 'Tag / Status')[0];
const closeMain = await figma.getNodeByIdAsync('12556:138114');
const delMain = await figma.getNodeByIdAsync('12572:133534');
if (!closeMain) throw new Error('close icon component missing');
const KIND = {'Fleet Owner':'s','Given Name':'t','Family Name':'t','Mobile Number':'p','Date of Birth':'d','Driving Licence Class':'s','Driving Licence Number':'t','Driving License Number':'t','Vocational Licence Type':'s','Vocational Licence Expiry Date':'d','Offence type':'t','Offence date':'d','Demerit Points':'t','Demerit point':'t','Phone model':'t','Network provider':'t','Driver Permit Type':'s','Drivers Permit Expiry Date':'d','Remarks':'a'};
const FIX = {'Driving License Number':'Driving Licence Number','Demerit point':'Demerit Points','Eg. Speeding':'e.g. Speeding','Select license type':'Select licence type'};
const isMsg = v => /already|can.t send|Please enter|Upon creation/.test(v);
const isPh = v => /^(Select|e\.g\.|Eg\.|Type and|Please select|-$)/.test(v);
const parse = (name, tokens) => {
  let t = tokens.filter((x,i,a) => !(x === '/' || a[i+1] === '/' || a[i-1] === '/'));
  if (/Phone/.test(name)) t = t.filter(x => !/^\d{1,2}$/.test(x));
  t = t.filter(x => x !== '🇸🇬' && x !== '+65');
  const rows = [{title:null, fields:[]}]; let button = null, cur = null;
  for (const x of t) {
    if (/^(Vocational Licence|Traffic Offence Record|Driver Permit)( \d)?$/.test(x) && !KIND[x]) { if (rows[rows.length-1].fields.length) rows.push({title:x, fields:[]}); else rows[rows.length-1].title = x; cur = null; continue; }
    if (/^Add /.test(x)) { button = x; cur = null; continue; }
    if (KIND[x]) { cur = {label:FIX[x]||x, kind:KIND[x], values:[], msg:null, tag:null, extra:[]}; rows[rows.length-1].fields.push(cur); continue; }
    if (!cur) continue;
    if (x === 'Valid' || x === 'Expired') { cur.tag = x; continue; }
    if (isMsg(x)) { cur.msg = x; continue; }
    if (cur.msg && /vehicle permit type/.test(cur.msg)) { cur.extra.push(x); continue; }
    cur.values.push(FIX[x]||x);
  }
  for (const r of rows) for (const f of r.fields) if (f.msg && /vehicle permit type/.test(f.msg)) { r.after = {msg:f.msg, extra:f.extra}; f.msg = null; f.extra = []; }
  if (name === 'Vocational Licence' && button && /Traffic Offence/.test(button)) button = 'Add Additional Vocational Licence';
  return {rows, button};
};
const issues = [];
const prop = (i,p,v) => { if (!i) { issues.push('noinst '+p); return; } const k = Object.keys(i.componentProperties).find(k => k === p || k.startsWith(p+'#')); if (k) i.setProperties({[k]:v}); else issues.push('noprop '+p+' '+i.name); };
const nest = (r,re) => r.findAll(n => n.type === 'INSTANCE' && re.test(n.name))[0];
const dark = [{type:'SOLID',color:{r:0,g:0,b:0},opacity:0.88}], grey = [{type:'SOLID',color:{r:0,g:0,b:0},opacity:0.25}], red = [{type:'SOLID',color:{r:1,g:0.302,b:0.31}}], orange = [{type:'SOLID',color:{r:0.98,g:0.55,b:0.09}}];
const text = (p,c,fill) => { const t = figma.createText(); t.fontName = {family:'SF Pro Text',style:'Regular'}; t.fontSize = 14; t.lineHeight = {unit:'PIXELS',value:22}; t.characters = c; t.fills = fill; p.appendChild(t); t.layoutSizingHorizontal = 'FILL'; t.textAutoResize = 'HEIGHT'; return t; };
const vbox = (p,name,gap) => { const f = figma.createFrame(); f.name = name; f.layoutMode = 'VERTICAL'; f.itemSpacing = gap; f.fills = []; f.clipsContent = false; p.appendChild(f); f.layoutSizingHorizontal = 'FILL'; f.primaryAxisSizingMode = 'AUTO'; return f; };
const field = (parent, f, st, counter) => {
  const i = base[f.kind].clone();
  const box = (f.tag || f.msg) ? vbox(parent,'Field',6) : null;
  (box || parent).appendChild(i); i.layoutSizingHorizontal = 'FILL';
  const lb = nest(i,/Form Label/); prop(lb,'Text',f.label); prop(lb,'Tooltip','False'); prop(lb,'Mark','None');
  const v = f.values.join(', ') || (f.label === 'Driving Licence Number' ? '-' : ''); const ph = !v || isPh(v); const error = !!f.msg && !/Upon creation/.test(f.msg);
  let inp = null; const disabled = /Please select a licence class|^-$/.test(v);
  if (f.kind === 't') { inp = nest(i,/^Input$/); prop(inp,'Text',v); prop(inp,'State',disabled?'Disabled':'Default'); }
  if (f.kind === 's' && f.values.length > 1) { const m = nest(i,/Select Input/); prop(m,'Type','Multiple'); prop(m,'State','Filled'); prop(m,'Additional Value 1',true); m.findAll(n => n.type === 'INSTANCE' && /Multiple Selection I/.test(n.name)).forEach((it,x) => { if (x < f.values.length) it.findOne(n => n.type === 'TEXT').characters = f.values[x]; else it.visible = false; }); }
  else if (f.kind === 's') { inp = nest(i,/Select Input/); prop(inp,'Text',v); }
  if (f.kind === 'd') { const d = nest(i,/^DatePicker$/); try { d.layoutSizingHorizontal = 'FILL'; } catch (e) {} inp = nest(i,/DatePicker Input/); try { inp.layoutSizingHorizontal = 'FILL'; } catch (e) {} }
  if (f.kind === 'a') { inp = nest(i,/Textarea/); prop(inp,'Text',v); }
  if (f.kind === 'p') { prop(nest(i,/^Input \/ Pre Post Tab$/),'Size','Default'); prop(nest(i,/^Input \/ Pre Post Tab$/),'Post Tab','No'); const tab = nest(i,/Input Pre Post Tab/); prop(tab,'Type','Basic'); prop(tab,'Pre Tab Text','🇸🇬 +65'); inp = nest(i,/^Input$/); prop(inp,'Text',v); }
  if (error && inp && f.kind !== 'd') { prop(inp,'Status','Error'); if (f.kind === 'p') inp = nest(i,/^Input$/); }
  if (f.kind === 't' && counter) prop(inp,'Show Count',true);
  if ((f.kind === 't' || f.kind === 'p') && st.x > 0 && !ph && !disabled && closeMain && v !== '|') { prop(inp,'Icon Right',true); prop(inp,'Icon Right Name',closeMain.id); }
  if (f.kind === 'p') inp = nest(i,/^Input$/);
  if (inp) { const tn = inp.findAll(n => n.type === 'TEXT' && n.visible)[0]; if (tn) { if (v && tn.characters !== v) tn.characters = v; tn.fills = ph ? grey : dark; } }
  if (f.kind === 't' && counter) { const sc = nest(inp,/Show Count/); const ts = sc ? sc.findAll(n => n.type === 'TEXT') : []; const ab = counter.split('/'); if (ts.length >= 3) { ts[0].characters = ab[0]; ts[ts.length-1].characters = ab[1]; } else issues.push('counter '+ts.length); }
  if (f.msg) text(box, f.msg, /Upon creation/.test(f.msg) ? orange : red);
  if (f.tag && tagSrc) { const g = tagSrc.clone(); box.appendChild(g); g.layoutPositioning = 'ABSOLUTE'; prop(g,'Status',f.tag === 'Valid' ? 'Success' : 'Error'); const tt = g.findAll(n => n.type === 'TEXT')[0]; tt.characters = f.tag; const lt = lb.findAll(n => n.type === 'TEXT' && n.visible)[0]; g.x = Math.round(lt.width) + 8; g.y = Math.max(0, Math.round((22 - g.height) / 2)); }
};
const fill = (c, st) => {
  for (const k of [...c.children]) k.remove();
  const spec = parse(st.n, st.t); const grouped = /Vocational|Traffic|Permit/.test(st.n); let ci = 0;
  for (const r of spec.rows) {
    if (!r.fields.length) continue;
    if (r.title) text(c, r.title, dark);
    let host = c;
    if (grouped) { host = vbox(c,'Card',12); host.paddingTop = host.paddingBottom = host.paddingLeft = host.paddingRight = 16; host.fills = [{type:'SOLID',color:{r:1,g:1,b:1}}]; host.cornerRadius = 8; host.strokes = [{type:'SOLID',color:{r:0.94,g:0.94,b:0.94}}]; }
    let rw = host;
    if (r.fields.length > 1) { rw = figma.createFrame(); rw.name = 'Row'; rw.layoutMode = 'HORIZONTAL'; rw.itemSpacing = 24; rw.fills = []; rw.clipsContent = false; host.appendChild(rw); rw.layoutSizingHorizontal = 'FILL'; rw.counterAxisSizingMode = 'AUTO'; }
    for (const f of r.fields) field(rw, f, st, st.c.length ? st.c[ci++] : null);
    if (/Traffic/.test(st.n) && rw.children.length === 3) for (const x of [rw.children[1], rw.children[2]]) { x.layoutSizingHorizontal = 'FIXED'; x.resize(262, x.height); }
    if (r.after) { text(host, r.after.msg, red); for (const x of r.after.extra) { const e = base.t.clone(); host.appendChild(e); e.layoutSizingHorizontal = 'FILL'; const l2 = nest(e,/Form Label/); if (l2) l2.visible = false; const n2 = nest(e,/^Input$/); prop(n2,'Text',x); const tn = n2.findAll(n => n.type === 'TEXT' && n.visible)[0]; if (tn) { tn.characters = x; tn.fills = dark; } } }
    if (grouped && st.del > 0 && closeMain) { const d = delMain.createInstance(); d.name = 'Delete'; host.appendChild(d); d.layoutPositioning = 'ABSOLUTE'; d.rescale(12 / d.width); d.x = host.width - 20; d.y = 8; d.constraints = {horizontal:'MAX', vertical:'MIN'}; }
  }
  if (spec.button) { const b = base.bd.clone(); c.appendChild(b); prop(b,'Button Text','+ '+spec.button); prop(b,'State','Disabled'); }
};
const hashK = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h*31 + s.charCodeAt(i)) | 0; return 'k' + (h>>>0); };
const states = {};
for (const s of upd.children) for (const sc of s.children) {
  const d = sc.getPluginData('fscan2'); if (!d) continue; const old = JSON.parse(sc.getPluginData('fscan')).fields;
  for (const f of JSON.parse(d)) { if (f.o > 8) continue; const k = hashK(f.n+'|'+f.h+'|'+f.t.join('¦')+'|'+f.c.join(',')+'|'+f.del+'|'+f.x); if (!states[k]) { const o = old.find(q => q.id === f.id); states[k] = Object.assign({}, f, {oldKey: hashK(o.n+'|'+o.h+'|'+o.t.join('¦'))}); } }
}
const oldMap = JSON.parse(figma.root.getPluginData('scdFieldMap'));
const map = JSON.parse(figma.root.getPluginData('scdFieldMap2') || '{}');
const built = new Set(Object.values(map));
const t0 = Date.now(); const made = [], shared = [];
for (const k in states) { const st = states[k];
  if (map[k]) continue; if (Date.now() - t0 > limit) break;
  const id = oldMap[st.oldKey]; const c = id && await figma.getNodeByIdAsync(id);
  if (!c) { issues.push('nocomp '+st.n+' '+k); continue; }
  if (built.has(id)) { shared.push([st.n, c.name, st.t.join('¦').slice(0,200), st.c.join(' '), st.del, st.x]); map[k] = id; }
  else { try { fill(c, st); map[k] = id; built.add(id); made.push([c.parent.name.replace('SCD/Field · ',''), c.name, Math.round(c.height), st.h]); } catch (e) { issues.push(st.n+' '+c.name+' '+e.message.slice(0,140)); continue; } }
  figma.root.setPluginData('scdFieldMap2', JSON.stringify(map));
}
return {states:Object.keys(states).length, mapped:Object.keys(map).length, made, shared, issues:[...new Set(issues)], ms:Date.now()-t0};
