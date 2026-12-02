// Exported 2026-12-01 from Figma root plugin data "atomRestoreDeep". Function body; see MIGRATION_PLAYBOOK.md for arguments.

let copied=0,errs=0;
const walk=async(a,b,d)=>{ if(!a||!b||d>14)return;
 if(a.type==='INSTANCE'&&b.type==='INSTANCE'){ try{ const pa=a.componentProperties,pb=b.componentProperties; const set={}; for(const k in pa){ if(k==='Library'||!(k in pb)||pa[k].type==='INSTANCE_SWAP'||pa[k].value===pb[k].value)continue; set[k]=pa[k].value; } if(Object.keys(set).length){ b.setProperties(set); copied++; } }catch(e){errs++;} }
 if(d>0&&a.type===b.type&&a.visible!==b.visible){ try{b.visible=a.visible;copied++;}catch(e){errs++;} }
 if(a.type==='TEXT'&&b.type==='TEXT'&&a.characters!==b.characters){ try{ for(const f of b.getRangeAllFontNames(0,b.characters.length)) await figma.loadFontAsync(f); b.characters=a.characters; copied++; }catch(e){errs++;} }
 if('children' in a&&'children' in b&&a.children.length===b.children.length){ for(let i=0;i<a.children.length;i++) await walk(a.children[i],b.children[i],d+1); } };
for(const [o,n] of pairs) await walk(await figma.getNodeByIdAsync(o),await figma.getNodeByIdAsync(n),0);
return {copied,errs};
