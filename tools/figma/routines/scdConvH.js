// Exported 2026-12-01 from Figma root plugin data "scdConvH". Function body; see MIGRATION_PLAYBOOK.md for arguments.

for(const f of [{family:'SF Pro Text',style:'Regular'},{family:'SF Pro Text',style:'Semibold'},{family:'SF Pro',style:'Semibold'}]) await figma.loadFontAsync(f);
const p=await figma.getNodeByIdAsync('12561:1478093'); await p.loadAsync();
const hdrSrc=await figma.getNodeByIdAsync('12559:131678'), listComp=await figma.getNodeByIdAsync('12560:1455566'), fbSrc=await figma.getNodeByIdAsync('12560:1462300');
const vis=(n,r)=>{let q=n;while(q&&q!==r){if(!q.visible)return false;q=q.parent;}return true;};
const prop=(i,k0,v)=>{ if(!i) return; const k=Object.keys(i.componentProperties).find(k=>k===k0||k.startsWith(k0+'#')); if(k) i.setProperties({[k]:v}); };
const STATUS={Active:'Success',Suspended:'Warning','Pending Approval':'Processing','Pending Information':'Default',Rejected:'Error',Approved:'Success',Deactivated:'Error'};
const screens=[]; for(const s of [...p.children].sort((a,b)=>a.name.localeCompare(b.name))) for(const c of s.children) if(c.getPluginData('src')&&c.width>=1200&&(c.type==='INSTANCE'||c.type==='FRAME')) screens.push(c);
const t0=Date.now(); const done=[]; const issues=[];
for(let c of screens){ if(c.getPluginData('v2h')) continue; if(only&&!only.includes(c.id)) continue; if(Date.now()-t0>limit) break;
 try{ const src=c.getPluginData('src'); const flags=[];
  if(c.type==='INSTANCE'){ const n=c.name; c=c.detachInstance(); c.setPluginData('src',src); c.name=n; }
  let inter=c.children.find(k=>/Interaction/.test(k.name)); if(inter&&inter.type==='INSTANCE'){ inter=inter.detachInstance(); inter.name='Page content'; }
  inter=inter||c.children.find(k=>k.name==='Page content'); const host=inter||c;
  const hdr=host.children.find(k=>k.visible&&/^(Header Wrapper|Form Header|Breadcrumbs)$/.test(k.name));
  if(!hdr){ flags.push('no-header'); }
  else { const t=hdr.findAllWithCriteria({types:['TEXT']}).filter(x=>vis(x,hdr)).map(x=>x.characters.trim());
   if(host.children.some(k=>/Details Content Full page/.test(k.name))||host.children.filter(k=>k.name==='Form Header').length&&host.children.some(k=>k.name==='Breadcrumbs')) flags.push('header-kept-special');
   else if(t.includes('Without approval')) flags.push('header-kept-menu-open');
   else if(t.includes('Cancel')){ const idx=host.children.indexOf(hdr); const h=hdrSrc.clone(); host.insertChild(idx,h); try{h.layoutSizingHorizontal='FILL';}catch(e){h.resize(1204,h.height);} hdr.remove();
     const g=id=>figma.getNodeByIdAsync('I'+h.id+';'+id); const cur=t[3], title=t[4], tags=t.slice(5,t.indexOf('Cancel')), primary=t[t.length-1];
     prop(await g('484:40906;376:10808'),'Title',t[1]); prop(await g('484:40906;1233:48281'),'Title',cur);
     const ht=await g('484:40908'); if(!tags.length) prop(ht,'Show Status',false); else { prop(ht,'Show Status',true); prop(ht,'First Status',true); prop(ht,'Second Status',tags.length>1); const tg=ht.findAllWithCriteria({types:['INSTANCE']}).filter(i=>i.name==='Tag / Status'&&vis(i,ht)); for(let i=0;i<Math.min(tg.length,tags.length);i++){ prop(tg[i],'Status',STATUS[tags[i]]||'Default'); const x=tg[i].findAllWithCriteria({types:['TEXT']})[0]; if(x) x.characters=tags[i]; } }
     prop(ht.findAllWithCriteria({types:['INSTANCE']}).find(i=>i.name==='Title'),'Text',title);
     (await g('484:40911')).visible=false; prop(await g('484:40913'),'Button Text',primary); }
   else { const idx=host.children.indexOf(hdr); const h=listComp.createInstance(); host.insertChild(idx,h); try{h.layoutSizingHorizontal='FILL';}catch(e){h.resize(1204,h.height);} hdr.remove(); if(hdr.removed){} const ttl=host.children.find(k=>k.name==='Title'&&k!==h); if(ttl) ttl.remove(); }
  }
  const wrap=host.children.find(k=>k.name==='Content Wrapper');
  if(wrap&&!flags.includes('header-kept-special')){ if(wrap.type==='FRAME'){ const grid=wrap.children.find(k=>/Highlights/.test(k.name)); if(grid&&grid.visible&&host.children.some(k=>k.type==='INSTANCE'&&k.name==='SCD/Listing Header')) grid.visible=false; }
   const tm=wrap.children&&wrap.children.find(k=>/Table Module/.test(k.name)); const th=tm&&tm.children&&tm.children.find(k=>k.name==='Table Header');
   if(th&&th.visible&&wrap.type==='FRAME'){ const rb=th.absoluteRenderBounds; if(rb&&rb.height>110) flags.push('filter-row-kept-popup-open'); else { const tx=th.findAllWithCriteria({types:['TEXT']}).filter(x=>vis(x,th)).map(x=>x.characters); const act=th.findAllWithCriteria({types:['INSTANCE']}).some(i=>{ if(!/Table Filter with Buttons|Table Header Button/.test(i.name)) return false; try{ return Object.entries(i.componentProperties).some(([k,v])=>k==='Active'&&v.value==='True'); }catch(e){ return false; } });
      th.visible=false; const fb=fbSrc.clone(); wrap.insertChild(wrap.children.indexOf(tm),fb); try{ fb.layoutSizingHorizontal='FIXED'; fb.resize(1156,fb.height);}catch(e){} const tf=fb.children.find(k=>/Table Filter with Buttons/.test(k.name)); try{ tf.setProperties({Active:act?'True':'False'}); }catch(e){}
      const q=tx.find(x=>/Search/.test(x)===false&&false); const s=fb.children[1].findAllWithCriteria({types:['TEXT']}).find(t=>t.visible); const typed=tx.filter(x=>!/^(Last Updated|:|Start of time|Search for.*|Create Sub-contractor Driver|\d{1,2} \w+ \d{4})$/.test(x)); if(typed.length===1&&s){ s.characters=typed[0]; flags.push('search-text:'+typed[0]); } else if(typed.length>1){ flags.push('filter-row-texts:'+typed.slice(0,4).join('/')); }
      for(const d of tf?tf.findAll(x=>/Dropdown/.test(x.name)&&x.visible&&x.height>100):[]) d.visible=false; if(wrap.x>0){ wrap.paddingLeft=0; wrap.paddingRight=0; } else wrap.paddingLeft=24; wrap.itemSpacing=12; } } }
  const lh=host.children.find(k=>k.name==='SCD/Listing Header'); if(lh&&host.layoutMode==='VERTICAL'&&host.paddingLeft===24){ host.paddingLeft=0; host.paddingRight=0; host.paddingTop=0; host.itemSpacing=0; lh.layoutSizingHorizontal='FIXED'; lh.resize(1204,lh.height); const w=host.children.find(k=>k.name==='Content Wrapper'); if(w){ w.layoutSizingHorizontal='FIXED'; w.resize(1204,w.height); w.paddingLeft=24; w.paddingRight=24; w.itemSpacing=12; } }
  c.setPluginData('v2h','1'); c.setPluginData('flags',JSON.stringify(flags)); done.push([c.id,flags,Date.now()-t0]);
 }catch(e){ issues.push([c.id,String(e.message||e).slice(0,160)]); c.setPluginData&&!c.removed&&c.setPluginData('v2h','err'); }
}
return {done:done.length,list:done.slice(0,6),issues,left:screens.filter(s=>!s.removed&&!s.getPluginData('v2h')).length,total:screens.length,ms:Date.now()-t0};
