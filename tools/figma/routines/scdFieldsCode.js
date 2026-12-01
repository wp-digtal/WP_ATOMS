// Exported 2026-12-01 from Figma root plugin data "scdFieldsCode". Function body; see MIGRATION_PLAYBOOK.md for arguments.

await figma.loadFontAsync({family:'SF Pro Text',style:'Regular'}); await figma.loadFontAsync({family:'SF Pro Text',style:'Semibold'});
const page=await figma.getNodeByIdAsync('12546:1325923'); const sec=page.children.find(n=>n.type==='SECTION'&&n.getPluginData('patterns')==='1');
const L={t:'12558:132304',s:'12558:132331',d:'12558:132357',p:'12558:132383',a:'12558:132432',bd:'12558:132486'};
const base={}; for(const k in L) base[k]=await figma.getNodeByIdAsync(L[k]);
const prop=(inst,prefix,val)=>{ if(!inst) return 'noinst '+prefix; const k=Object.keys(inst.componentProperties).find(k=>k===prefix||k.startsWith(prefix+'#')); if(k) inst.setProperties({[k]:val}); else return 'noprop '+prefix; };
const nest=(root,re)=>root.findAllWithCriteria({types:['INSTANCE']}).find(i=>re.test(i.name));
const issues=[];
const field=(parent,kind,label,ph,opts={})=>{ const i=base[kind].clone(); parent.appendChild(i); i.layoutSizingHorizontal='FILL'; const lb=nest(i,/Form Label/); issues.push(prop(lb,'Text',label)); prop(lb,'Tooltip','False'); prop(lb,'Mark','None');
 if(kind==='t'){ const inp=nest(i,/^Input$/); issues.push(prop(inp,'Text',ph)); if(opts.disabled) issues.push(prop(inp,'State','Disabled')); }
 if(kind==='s'){ issues.push(prop(nest(i,/Select Input/),'Text',ph)); }
 if(kind==='d'){ issues.push(prop(nest(i,/DatePicker Input/),'Date',ph)); }
 if(kind==='a'){ issues.push(prop(nest(i,/Textarea/),'Text',ph)); }
 if(kind==='p'){ issues.push(prop(nest(i,/^Input \/ Pre Post Tab$/),'Post Tab','No')); const tab=nest(i,/Input Pre Post Tab/); issues.push(prop(tab,'Type','Basic')); issues.push(prop(tab,'Pre Tab Text','🇸🇬 +65')); issues.push(prop(nest(i,/^Input$/),'Text',ph)); }
 return i; };
const comp=(name,y)=>{ const c=figma.createComponent(); c.name=name; c.layoutMode='VERTICAL'; c.itemSpacing=8; c.resize(1156,100); c.counterAxisSizingMode='FIXED'; c.primaryAxisSizingMode='AUTO'; c.fills=[]; sec.appendChild(c); c.x=100; c.y=y; return c; };
const row=(p)=>{ const r=figma.createFrame(); r.name='Row'; r.layoutMode='HORIZONTAL'; r.itemSpacing=24; r.fills=[]; p.appendChild(r); r.layoutSizingHorizontal='FILL'; r.counterAxisSizingMode='AUTO'; return r; };
const label=(p,c)=>{ const t=figma.createText(); t.fontName={family:'SF Pro Text',style:'Regular'}; t.fontSize=14; t.lineHeight={unit:'PIXELS',value:22}; t.characters=c; t.fills=[{type:'SOLID',color:{r:0,g:0,b:0},opacity:0.88}]; p.appendChild(t); return t; };
const card=(p)=>{ const f=figma.createFrame(); f.name='Card'; f.layoutMode='VERTICAL'; f.itemSpacing=12; f.paddingTop=f.paddingBottom=f.paddingLeft=f.paddingRight=16; f.fills=[{type:'SOLID',color:{r:1,g:1,b:1}}]; f.cornerRadius=8; p.appendChild(f); f.layoutSizingHorizontal='FILL'; f.primaryAxisSizingMode='AUTO'; return f; };
const button=(p,text)=>{ const b=base.bd.clone(); p.appendChild(b); issues.push(prop(b,'Button Text',text)); try{ issues.push(prop(b,'State','Disabled')); }catch(e){ issues.push('disabled '+e.message.slice(0,60)); } return b; };
const specs={
'SCD/Field · Full Name':c=>{const r=row(c); field(r,'t','Given Name','e.g. Michael'); field(r,'t','Family Name','e.g. Jackson');},
'SCD/Field · Mobile Number':c=>field(c,'p','Mobile Number','e.g. 9### ####'),
'SCD/Field · Date of Birth':c=>field(c,'d','Date of Birth','Select date of birth'),
'SCD/Field · Driving Licence':c=>{const r=row(c); field(r,'s','Driving Licence Class','Select licence class'); field(r,'t','Driving Licence Number','Please select a licence class first',{disabled:true});},
'SCD/Field · Vocational Licence':c=>{label(c,'Vocational Licence'); const r=row(card(c)); field(r,'s','Vocational Licence Type','Select licence type'); field(r,'d','Vocational Licence Expiry Date','Select date'); button(c,'+ Add Additional Vocational Licence');},
'SCD/Field · Traffic Offence':c=>{label(c,'Traffic Offence Record'); const r=row(card(c)); field(r,'t','Offence type','e.g. Speeding'); field(r,'d','Offence date','Select offence date'); field(r,'t','Demerit Points','e.g. 20'); button(c,'+ Add Offence Record');},
'SCD/Field · Phone Details':c=>{const r=row(c); field(r,'t','Phone model','e.g. Iphone 15 Pro'); field(r,'t','Network provider','e.g. Singtel');},
'SCD/Field · Driver Permit':c=>{label(c,'Driver Permit'); const r=row(card(c)); field(r,'s','Driver Permit Type','Select permit type'); field(r,'d','Drivers Permit Expiry Date','Select date'); button(c,'+ Add Additional Permit');},
'SCD/Field · Remarks':c=>field(c,'a','Remarks','e.g. Do not call after 2pm')};
const t0=Date.now(); const done=[];
for(const [name,fn] of Object.entries(specs)){ if(sec.children.some(c=>c.name===name&&c.getPluginData('done')==='1')) continue; if(Date.now()-t0>90000) break; for(const old of sec.children.filter(c=>c.name===name)) old.remove(); const c=comp(name,0); fn(c); c.setPluginData('done','1'); done.push([name,c.id,c.height,Date.now()-t0]); }
const f1=sec.children.find(c=>c.name==='SCD/Field · Fleet Owner'); if(f1&&f1.getPluginData('done')!=='1'){ issues.push(prop(nest(f1,/Select Input/),'Text','Type and select a fleet owner')); f1.setPluginData('done','1'); }
const order=['SCD/Field · Fleet Owner',...Object.keys(specs)]; let y=200; for(const n of order){ const c=sec.children.find(c=>c.name===n); if(c){ c.x=100; c.y=y; y+=c.height+80; } }
sec.resizeWithoutConstraints(1400,y+100);
return {done,remaining:order.filter(n=>!sec.children.some(c=>c.name===n&&c.getPluginData('done')==='1')),issues:[...new Set(issues.filter(Boolean))]};
