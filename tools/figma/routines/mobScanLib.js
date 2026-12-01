// Mobile Apps Design: find repeated sub-structures across screens (1 Dec 2026).
// Run in figma_execute with fileKey IICHGFDHLhKCvE5vMzFokS. Stored in root plugin data 'mobScanLib'.
// Args: figma, ROOT (section or page id), OFF, LIM (screen slice), MINC (min screens with the signature), TOP (rows).
// Signature = frame name | size | child count | first four child names. Clones share names, so equal signatures = copies.
// Skips instances (ids starting with 'I'), status bar parts and frames narrower than 80 px.
const t0=Date.now(); const root=await figma.getNodeByIdAsync(ROOT); const screens=root.children.filter(c=>(c.type==='FRAME'||c.type==='COMPONENT')&&c.width>=380&&c.width<=400&&c.height>=500);
const SKIP=/^(Top Bar Iphone|Left Area|Right Area|Notch Area|Status Area|Time|NavigationBar|Home Indicator|Frame 1833|iPhone)/;
const sigs={}; let n=0;
for(const s of screens.slice(OFF,OFF+LIM)){ n++; const seen=new Set();
  for(const f of s.findAllWithCriteria({types:['FRAME']})){ if(f.id.startsWith('I')) continue; if(f===s) continue; if(f.children.length<2||f.width<80||f.height<28||f.width>392) continue; if(SKIP.test(f.name)) continue;
    const kids=f.children.slice(0,4).map(c=>c.name.slice(0,14)).join(',');
    const sig=f.name.slice(0,30)+'|'+Math.round(f.width)+'x'+Math.round(f.height)+'|'+f.children.length+'|'+kids;
    if(seen.has(sig)) continue; seen.add(sig); const o=sigs[sig]||(sigs[sig]={c:0,ex:f.id,screens:[]}); o.c++; if(o.screens.length<2) o.screens.push(s.id); } }
const top=Object.entries(sigs).filter(([k,v])=>v.c>=MINC).sort((a,b)=>b[1].c-a[1].c).slice(0,TOP).map(([k,v])=>v.c+'× '+k+' ex='+v.ex);
return {screens:screens.length,scanned:n,ms:Date.now()-t0,top};
