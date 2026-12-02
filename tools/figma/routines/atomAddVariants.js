// Exported 2026-12-01 from Figma root plugin data "atomAddVariants". Function body; see MIGRATION_PLAYBOOK.md for arguments.

const n=await figma.getNodeByIdAsync(id);
if(n.type==='COMPONENT_SET'){
  if(n.children.some(c=>/Library=/.test(c.name))) return {id:n.id,skip:true,neu:n.children.filter(c=>/COMPASS/.test(c.name)).map(c=>[c.id,c.name])};
  const old=[...n.children]; const h=n.height, w=n.width;
  for(const c of old) c.name=c.name+', Library=Old';
  const neu=[]; for(const c of old){ const k=c.clone(); k.name=c.name.replace('Library=Old','Library=COMPASS'); n.appendChild(k); k.x=c.x; k.y=c.y+h+40; neu.push([c.id,k.id,k.name]); }
  n.resizeWithoutConstraints(w,h*2+40); return {id:n.id,pairs:neu};
}
const par=n.parent, name=n.name, x=n.x, y=n.y, desc=n.description;
n.name='Library=Old'; const k=n.clone(); par.appendChild(k); k.name='Library=COMPASS'; k.x=x; k.y=y+n.height+80;
const set=figma.combineAsVariants([n,k],par); set.name=name; if(desc) set.description=desc;
n.x=20; n.y=20; k.x=20; k.y=n.height+60; set.x=x; set.y=y; set.resizeWithoutConstraints(n.width+40,n.height*2+80);
set.strokes=[{type:'SOLID',color:{r:0.59,g:0.28,b:1}}]; set.dashPattern=[10,5]; set.cornerRadius=5;
return {id:set.id,pairs:[[n.id,k.id,k.name]]};
