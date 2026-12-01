// Exported 2026-12-01 from Figma root plugin data "scdBuild". Function body; see MIGRATION_PLAYBOOK.md for arguments.

const flows=JSON.parse(figma.root.getPluginData('scdFlows')), plan=JSON.parse(figma.root.getPluginData('scdPlan'));
const page=figma.root.children.find(p=>p.name==='🗂️ SCD — All Flows (Consolidated)'); await page.loadAsync();
for(const s of ['Regular','Semi Bold','Bold']) await figma.loadFontAsync({family:'Inter',style:s});
const solid=(r,g,b)=>[{type:'SOLID',color:{r,g,b}}];
const txt=(chars,style,size,color)=>{const t=figma.createText(); t.fontName={family:'Inter',style}; t.fontSize=size; t.characters=chars; t.fills=color||solid(0.06,0.09,0.16); return t;};
const t0=Date.now(); const out=[];
for(const [code,title,tickets,ids,bullets] of plan){
 let sec=page.children.find(n=>n.type==='SECTION'&&n.getPluginData('code')===code);
 if(sec&&sec.getPluginData('done')==='1') continue;
 if(!sec){ sec=figma.createSection(); sec.name=code+' · '+title+' — '+tickets; page.appendChild(sec); sec.setPluginData('code',code); sec.x=0;
  const h=figma.createFrame(); h.name='Recap — '+code; h.layoutMode='VERTICAL'; h.itemSpacing=24; h.paddingTop=h.paddingBottom=h.paddingLeft=h.paddingRight=64; h.resize(3040,100); h.counterAxisSizingMode='FIXED'; h.primaryAxisSizingMode='AUTO'; h.fills=solid(1,1,1); h.cornerRadius=16; sec.appendChild(h); h.x=200; h.y=200;
  const add=t=>{h.appendChild(t); t.layoutSizingHorizontal='FILL'; t.textAutoResize='HEIGHT';};
  add(txt(code+' · '+title,'Bold',96)); add(txt('Jira: '+tickets,'Semi Bold',40,solid(0.09,0.47,1))); for(const b of bullets) add(txt('• '+b,'Regular',36));
 }
 const head=sec.children.find(n=>n.name==='Recap — '+code);
 let y=head.y+head.height+240; let maxX=3440;
 for(const i of ids){ const f=flows.find(f=>f.i===i); if(!f||!f.keep) continue;
  let label=sec.children.find(n=>n.getPluginData('flow')===String(i));
  if(!label){ label=txt(f.label.replace(/👮🏻 > /,'Rule: ').split(' > ').join('  ›  '),'Semi Bold',72); label.setPluginData('flow',String(i)); sec.appendChild(label); }
  label.x=200; label.y=y; let x=200; const sy=y+160; let rowBottom=sy;
  for(const s of f.keep){ if(Date.now()-t0>200000) return {partial:code,out};
   let c=sec.children.find(n=>n.getPluginData('src')===i+'/'+s.id);
   if(!c){ const src=await figma.getNodeByIdAsync(s.id); c=src.clone(); sec.appendChild(c); c.setPluginData('src',i+'/'+s.id); }
   c.x=x; c.y=sy; const rb=c.absoluteRenderBounds, bb=c.absoluteBoundingBox; const rh=rb&&bb?Math.max(c.height,rb.y+rb.height-bb.y):c.height; let ny=sy+rh+48;
   for(const nid of s.notes){ let n=sec.children.find(n=>n.getPluginData('src')===i+'/'+nid); if(!n){ const src=await figma.getNodeByIdAsync(nid); n=src.clone(); sec.appendChild(n); n.setPluginData('src',i+'/'+nid);} n.x=x; n.y=ny; ny+=n.height+24; }
   rowBottom=Math.max(rowBottom,ny); x+=c.width+160; maxX=Math.max(maxX,x); }
  y=rowBottom+240; }
 sec.resizeWithoutConstraints(maxX+40,y+0); sec.setPluginData('done','1'); out.push([code,sec.id,Math.round(sec.width),Math.round(sec.height)]);
 if(Date.now()-t0>100000) break; }
return {out,remaining:plan.filter(([c])=>!page.children.some(n=>n.type==='SECTION'&&n.getPluginData('code')===c&&n.getPluginData('done')==='1')).map(p=>p[0])};
