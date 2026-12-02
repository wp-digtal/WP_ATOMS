// Exported 2026-12-01 from Figma root plugin data "atomSwapLib". Function body; see MIGRATION_PLAYBOOK.md for arguments.

const MAP={
 'dd0f6b08':['2adf2a9d96cbbbb51aa297fe15298cbc5557d083','C'],
 '733d5311':['0c33a938795e16c46d2f4bae6db9ee5123e0aeee','S'],
 'cddf046a':['e5d7b4a1ebe642555caddac4c895b4b8c746d301','S'],
 'cda5ef02':['545741c7c73f64611bccd24ed4c73c8698dbda9a','S'],
 'c5c9463d':['937b501f5c3b93c7f7874b3c60fd991311d792a4','S'],
 'da2f6b04':['300259f94c637d8c315c53041f8c9ed8d0ba57a3','S'],
 'a483e772':['66e4bb8dcff930cf1916fcfd7b5a7ddb29ae4e2a','S'],
 'f3f4d98b':['20e2672c5ae34ffb3fee91caa969c9958c2058df','S'],
 '8ae652dc':['d47ce5c812a323783e13b759ec27c1467a934295','S'],
 'b057b076':['09d8cc94e6578ce69be63d51dbe7479e27987fff','S'],
 '22054ecd':['e8aede0c90f0a2cc24614413e8f61c0a070a65ef','C'],
 '243ab6b3':['caeae4e1bae55dd59fd7a9d57343130fa5bbc5b2','C'],
 '2d7c3bd5':['9788a5b1b18796903d0af622158f90757644a687','C'],
 '8a25a580':['6bde7c23635dd5ac08a1b779ec93bfa93ebf86c6','C'],
 '0c2201aa':['0f787965bca1484c268e6e631fdf932a9bdf4d92','C'],
 'a4d1a253':['4b6b7b759d8c4958640d676c145538a393353440','C'],
 'd004c9f2':['7e1c2b7f861a88bedba0a7ba6cba1b8d8b0691c4','C'],
 '91fddb1e':['ebf42c32b3e00414185ac37d60220847138a5f2a','S'],
 'fd69e048':['ec9e7391967f639fd1d3e04eb7d6263d8d1f2b1e','C']};
const STATUS={Active:'Success',Suspended:'Warning','Pending Approval':'Processing','Pending Information':'Default',Deactivated:'Error'};

const cache={}; const log=[]; const skipped=[];
const idx={};
const reg=async(id)=>{try{const n=await figma.getNodeByIdAsync(id); if(n&&n.key) idx[n.key]=n;}catch(e){}};
for(const k of ['compassSets','compassIcons','compassExtra']){const o=JSON.parse(figma.root.getPluginData(k)||'{}'); for(const id of Object.values(o)) await reg(id);}
const withTimeout=(p,ms)=>Promise.race([p,new Promise((_,rj)=>setTimeout(()=>rj(new Error('import timeout')),ms))]);
const getTarget=async(key,kind)=>{ if(idx[key]) return idx[key]; const n=kind==='C'?await withTimeout(figma.importComponentByKeyAsync(key),90000):await withTimeout(figma.importComponentSetByKeyAsync(key),90000); idx[key]=n; const ex=JSON.parse(figma.root.getPluginData('compassExtra')||'{}'); ex[n.name]=n.id; figma.root.setPluginData('compassExtra',JSON.stringify(ex)); return n; };
for(const i of root.findAllWithCriteria({types:['INSTANCE']})){
  if(i.id.startsWith('I')) continue;
  const m=await i.getMainComponentAsync(); if(!m) continue;
  const s=(m.parent&&m.parent.type==='COMPONENT_SET')?m.parent:m; const p=s.key.slice(0,8);
  const t=MAP[p]; if(!t){ if(s.remote||!/Library=/.test(m.name)) skipped.push(i.name+'|'+s.name+'|'+p); continue; }
  try{
    const node=await getTarget(t[0],t[1]); let target;
    if(t[1]==='C') target=node; else { const vp=Object.assign({},m.variantProperties||{}); if(p==='f3f4d98b'&&vp.Status&&STATUS[vp.Status]) vp.Status=STATUS[vp.Status];
      let best=node.defaultVariant,bs=-1; for(const c of node.children){const cp=c.variantProperties||{}; let sc=0; for(const k in vp) if(cp[k]===vp[k]) sc++; if(sc>bs){bs=sc;best=c;}} target=best; }
    i.swapComponent(target); log.push(i.name+': '+s.name+' -> '+(target.parent&&target.parent.type==='COMPONENT_SET'?target.parent.name+'/':'')+target.name);
  }catch(e){ log.push('ERR '+i.name+': '+e.message); }
}
return {log,skipped};
