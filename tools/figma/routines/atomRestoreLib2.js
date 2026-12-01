// Exported 2026-12-01 from Figma root plugin data "atomRestoreLib2". Function body; see MIGRATION_PLAYBOOK.md for arguments.

const out={}; const fonts=new Set(); 
const textsOf=(n)=>n.findAllWithCriteria({types:['TEXT']});
const todo=[];
for(const [oid,nid] of pairs){ const O=await figma.getNodeByIdAsync(oid), N=await figma.getNodeByIdAsync(nid);
  const ol=O.children.filter(c=>c.type==='INSTANCE'||'children' in c), nl=N.children;
  // pair top-level nodes by index (clone preserves order), then walk instances within
  const collect=(a,b)=>{ if(a.type==='INSTANCE'&&b.type==='INSTANCE'){ todo.push([a,b]); return; } if('children' in a&&'children' in b&&a.children.length===b.children.length){ for(let i=0;i<a.children.length;i++) collect(a.children[i],b.children[i]); } };
  collect(O,N); }
let set=0,mism=0,same=0,fillsCopied=0;
for(const [a,b] of todo){ const ta=textsOf(a),tb=textsOf(b); if(ta.length!==tb.length){mism++;continue;} for(const t of ta){ if(t.fontName!==figma.mixed) fonts.add(JSON.stringify(t.fontName)); } }
for(const f of fonts){ try{ await figma.loadFontAsync(JSON.parse(f)); }catch(e){} }
for(const [a,b] of todo){ const ta=textsOf(a),tb=textsOf(b); if(ta.length!==tb.length) continue; for(let i=0;i<ta.length;i++){ if(ta[i].characters!==tb[i].characters){ try{ if(tb[i].fontName===figma.mixed||ta[i].fontName===figma.mixed) continue; await figma.loadFontAsync(tb[i].fontName); tb[i].characters=ta[i].characters; set++; }catch(e){} } else same++; if(JSON.stringify(ta[i].fills)!==JSON.stringify(tb[i].fills)&&ta[i].fills!==figma.mixed&&tb[i].fills!==figma.mixed){ try{ tb[i].fills=JSON.parse(JSON.stringify(ta[i].fills)); fillsCopied++; }catch(e){} } if(ta[i].visible!==tb[i].visible) { try{tb[i].visible=ta[i].visible;}catch(e){} } } }
return {instances:todo.length,set,same,mism,fillsCopied};
