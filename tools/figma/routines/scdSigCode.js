// Exported 2026-12-01 from Figma root plugin data "scdSigCode". Function body; see MIGRATION_PLAYBOOK.md for arguments.

const hash=s=>{let h=0;for(let i=0;i<s.length;i++){h=(h*31+s.charCodeAt(i))|0;}return h>>>0;};
const pg=await figma.getNodeByIdAsync(pid); await pg.loadAsync();
const list=[]; const walk=(n)=>{ for(const c of n.children){ if(c.type==='SECTION') walk(c); else if((c.type==='INSTANCE'||c.type==='FRAME')&&c.width>=1200&&c.height>=900&&!/Docs\//.test(c.name)) list.push(c); } }; walk(pg);
const t0=Date.now(); const done=JSON.parse(figma.root.getPluginData('scdSig')||'{}');
for(const s of list){ if(done[s.id]) continue; if(Date.now()-t0>90000) break;
 const nodes=s.findAll(n=>{ if(!n.visible) return false; return n.type==='TEXT'||n.type==='INSTANCE'; });
 const vis=n=>{let p=n;while(p&&p!==s){if(!p.visible)return false;p=p.parent;}return true;};
 let sig=[],flags={},over=[];
 for(const n of nodes){ if(!vis(n)) continue; if(n.type==='TEXT'){ sig.push(n.characters); const c=n.characters; if(/duplicate|same (mobile|driving)|already in use/i.test(c)) flags.dup=c.slice(0,200); if(/change history/i.test(c)) flags.hist=1; if(/upload (image|file)|no images/i.test(c)) flags.img=1; if(/^(Approve|Reject|Suspend|Suspension|Unsuspend|Deactivate|Unable to|Save) .{0,60}$/.test(c)&&c.length>12) over.push(c); if(/success|has been/i.test(c)&&c.length<160) over.push('toast:'+c); } else { let pv=''; try{ pv=Object.values(n.componentProperties||{}).map(v=>v.type==='INSTANCE_SWAP'?'':v.value).join(','); }catch(e){ pv='err'; } sig.push(n.name+':'+pv+':'+Math.round(n.width)+'x'+Math.round(n.height)); } }
 done[s.id]={p:pid,h:hash(sig.join('|')),n:sig.length,f:flags,o:[...new Set(over)].slice(0,6)}; figma.root.setPluginData('scdSig',JSON.stringify(done)); }
return {total:list.length,done:list.filter(s=>done[s.id]).length};
