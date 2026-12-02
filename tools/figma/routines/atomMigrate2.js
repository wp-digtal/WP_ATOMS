// Exported 2026-12-01 from Figma root plugin data "atomMigrate2". Function body; see MIGRATION_PLAYBOOK.md for arguments.

const M={'733d5311':'234:13348','910d6343':'493:100198','aa11c007':'493:100390','5ee57331':'227:11600','da2f6b04':'225:6126','2ea8fa92':'227:13155','243ab6b3':'225:5965','2d7c3bd5':'225:6019','50e8b84c':'240:11401','1789f6ea':'493:100775','26c41637':'493:100777','a04688f1':'493:100780','241f0aad':'240:13812','c1b98c9e':'227:16399','78d39215':'227:16355','6fd7598b':'493:100828','9d23d94f':'493:100861','57695fc0':'227:11528','f3f4d98b':'240:10366','cddf046a':'448:74203','fdd2d607':'240:13730','4a6572f4':'227:13231'};
const STATUS={Active:'Success',Suspended:'Warning','Pending Approval':'Processing','Pending Information':'Default',Deactivated:'Error'};
const log={swap:{},local:0,detach:0,keep:{},mism:[],err:[]};
const texts=i=>i.findAll(n=>n.type==='TEXT'&&n.visible);
const snap=i=>texts(i).map(t=>({c:t.characters,f:t.fontName,p:t.fills}));
const restore=async(i,s,label)=>{const now=texts(i); if(now.length!==s.length){log.mism.push([label,i.id,s.length,now.length,s.slice(0,4).map(x=>x.c),now.slice(0,4).map(x=>x.characters)]);return;} for(let j=0;j<s.length;j++){const t=now[j],o=s[j]; try{ if(t.characters!==o.c){await figma.loadFontAsync(t.fontName);t.characters=o.c;} if(o.p!==figma.mixed&&JSON.stringify(o.p)!==JSON.stringify(t.fills))t.fills=o.p; }catch(e){log.err.push(e.message.slice(0,60));}}};
const list=root.findAllWithCriteria({types:['INSTANCE']}).filter(i=>!i.id.startsWith('I'));
for(const i of list){ if(i.removed)continue; try{
 const m=await i.getMainComponentAsync(); const s=m.parent&&m.parent.type==='COMPONENT_SET'?m.parent:m; const p=s.key.slice(0,8);
 const w=i.width,h=i.height; const props={}; for(const [k,v] of Object.entries(i.componentProperties)) props[k.split('#')[0]]=v.value;
 if(!m.remote){ if(s.type==='COMPONENT_SET'&&s.componentPropertyDefinitions.Library){ if(props.Library!=='COMPASS'){ const sn=snap(i); i.setProperties({Library:'COMPASS'}); await restore(i,sn,s.name); log.local++; } } else log.keep['local '+s.name+' '+s.id]=(log.keep['local '+s.name+' '+s.id]||0)+1; continue; }
 if(p==='a0729167'||p==='f8d9a832'){ i.detachInstance(); log.detach++; continue; }
 if(p==='dfec759a'){ const f=i.detachInstance(); f.name='Table Filter Group Header (hand-built)'; log.detach++; continue; }
 const tid=(p==='4a6572f4'&&props.Active==='Yes')?null:M[p]; if(!tid){ log.keep[s.name+' '+p]=(log.keep[s.name+' '+p]||0)+1; continue; }
 const node=await figma.getNodeByIdAsync(tid); let target=node;
 if(node.type==='COMPONENT_SET'){ const want=Object.assign({},props); if(p==='f3f4d98b'&&STATUS[want.Status])want.Status=STATUS[want.Status]; if(p==='4a6572f4'){want.Range='True';want.Status='Default';want.State='Default';}
   let best=node.defaultVariant,bs=-1; for(const c of node.children){let sc=0; for(const [k,v] of Object.entries(c.variantProperties)){ const dv=node.defaultVariant.variantProperties[k]; if(want[k]===v)sc+=10; else if(v===dv)sc+=1; } if(sc>bs){bs=sc;best=c;}} target=best; }
 const sn=snap(i); i.swapComponent(target);
 const set={}; for(const [k,v] of Object.entries(i.componentProperties)){ const b=k.split('#')[0]; if(v.type==='TEXT'){ const val=props[b]!==undefined?props[b]:(b==='Button Text'?undefined:undefined); if(val!==undefined&&val!==v.value)set[k]=val; } else if(v.type==='BOOLEAN'&&props[b]!==undefined&&props[b]!==v.value) set[k]=props[b]; }
 if(Object.keys(set).length) i.setProperties(set);
 if(i.layoutSizingHorizontal!=='HUG'&&Math.abs(i.width-w)>1){ try{ i.resize(w,i.height);}catch(e){} }
 await restore(i,sn,s.name); log.swap[s.name]=(log.swap[s.name]||0)+1;
 }catch(e){ log.err.push(i.name+': '+String(e.message).slice(0,80)); } }
return log;
