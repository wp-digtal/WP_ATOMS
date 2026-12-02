// Exported 2026-12-01 from Figma root plugin data "scdInvCode". Function body; see MIGRATION_PLAYBOOK.md for arguments.

const types=JSON.parse(figma.root.getPluginData('scdTypes'));
const inv=JSON.parse(figma.root.getPluginData('scdInv')||'{"done":{},"sets":{}}');
const COMPOSITE=/^(S[CD][CD][- ]|Header Wrapper|Form |Details |Drawer|Table |Highlights|Footer|FL |Buttons$|Table Modal|Toaster|Detail Header)/;
const t0=Date.now();
for(const id of Object.keys(types)){ if(inv.done[id])continue; if(Date.now()-t0>90000)break; const r=await figma.getNodeByIdAsync(id);
 const walk=async(n,d)=>{ for(const c of n.children||[]){ if(!c.visible)continue; if(c.type==='INSTANCE'){ const m=await c.getMainComponentAsync(); if(!m)continue; const s=m.parent&&m.parent.type==='COMPONENT_SET'?m.parent:m; const nm=s.name.trim(); if(COMPOSITE.test(nm)){ const k=nm+'|'+s.key.slice(0,8); const e=inv.sets[k]=inv.sets[k]||{depth:d,v:{}}; const vn=m.name===s.name?'-':m.name; const x=e.v[vn]=e.v[vn]||{n:0,eg:c.id}; x.n++; if(d<5) await walk(c,d+1); } } else if(c.children) await walk(c,d); } };
 await walk(r,0); inv.done[id]=1; figma.root.setPluginData('scdInv',JSON.stringify(inv)); }
return {done:Object.keys(inv.done).length,total:Object.keys(types).length};
