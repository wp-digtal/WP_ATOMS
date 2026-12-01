// Mobile Apps Design pattern components builder (1 Dec 2026). Kept in the file's root plugin data 'mobBuildLib'.
// Run in figma_execute (fileKey IICHGFDHLhKCvE5vMzFokS):
//   (new Function('figma','SPEC','return (async()=>{'+code+'})()'))(figma,SPEC)
// SPEC = {name:'9 · Auth & Account', x:11600, sets:[{name:'Auth/Footer', variants:[['Role=Passenger','1755:29530'],['Role=Driver','2396:24105']]}]}
// One variant with name '' = a single component named after the set. A set whose name already exists is skipped.
// Variants are named AFTER combineAsVariants (a "=" in a frame name before combining breaks the variant parse).
// Never preload fonts here: clones do not need them, and guessed font names hung the plugin once.
const pg=await figma.getNodeByIdAsync('9428:23322'); await figma.setCurrentPageAsync(pg);
const log=[];
let sec=pg.children.find(n=>n.type==='SECTION'&&n.name===SPEC.name); if(!sec){ sec=figma.createSection(); sec.name=SPEC.name; sec.x=SPEC.x; sec.y=0; sec.resizeWithoutConstraints(1600,1000); sec.fills=[{type:'SOLID',color:{r:0.96,g:0.97,b:0.98}}]; }
let y=120, maxR=0;
for(const set of SPEC.sets){
  if(sec.children.some(c=>c.name===set.name)){ log.push('skip '+set.name); y=Math.max(y,sec.children.reduce((m,c)=>Math.max(m,c.y+c.height),0)+120); continue; }
  let x=40,rowH=0; const comps=[];
  for(const [vn,id] of set.variants){ const src=await figma.getNodeByIdAsync(id); if(!src){ log.push('missing '+id); continue; } const c=src.clone(); sec.appendChild(c); c.x=x; c.y=y; x+=c.width+60; rowH=Math.max(rowH,c.height); comps.push([vn,figma.createComponentFromNode(c)]); }
  if(!comps.length) continue;
  let node; if(comps.length===1){ node=comps[0][1]; node.name=set.name; } else { node=figma.combineAsVariants(comps.map(c=>c[1]),sec); node.name=set.name; for(const [vn,c] of comps) c.name=vn; }
  maxR=Math.max(maxR,node.x+node.width); log.push(set.name+' '+node.id+' '+Math.round(node.width)+'x'+Math.round(node.height)); y+=rowH+120; }
sec.resizeWithoutConstraints(Math.max(1600,maxR+80,sec.width),Math.max(y+40,sec.height));
return log;
