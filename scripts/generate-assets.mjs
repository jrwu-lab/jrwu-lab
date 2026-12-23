// Rebuild all active README artwork: node scripts/generate-assets.mjs
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import './generate-profile-v2.mjs';

const dir=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../assets');
const c={ink:'#17364b',muted:'#506779',teal:'#087f72',violet:'#7057c9',blue:'#246aaf',gold:'#99600c',edge:'#bfd7dd'};
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const t=(x,y,s,z=24,fill=c.ink,more='')=>'<text x="'+x+'" y="'+y+'" font-size="'+z+'" fill="'+fill+'" '+more+'>'+esc(s)+'</text>';
const r=(x,y,w,h,fill='#fff',radius=20,more='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+radius+'" fill="'+fill+'" '+more+'/>';
const pill=(x,y,w,s,col=c.teal)=>r(x,y,w,44,'#fff',22,'fill-opacity=".84" stroke="'+col+'" stroke-opacity=".25"')+t(x+w/2,y+29,s,18,col,'text-anchor="middle" font-weight="600"');
const moving=(d,col,dur=9,delay=0)=>'<circle class="traveler" r="5" fill="'+col+'"><animateMotion dur="'+dur+'s" begin="-'+delay+'s" repeatCount="indefinite" path="'+d+'"/></circle>';
const defs='<defs><linearGradient id="sky" x2=".9" y2="1"><stop stop-color="#e9f9f4"/><stop offset=".5" stop-color="#e6eeff"/><stop offset="1" stop-color="#ffdccc"/></linearGradient><linearGradient id="veil"><stop stop-color="#f9fefa"/><stop offset=".66" stop-color="#f9fefa" stop-opacity=".94"/><stop offset="1" stop-color="#f9fefa" stop-opacity="0"/></linearGradient><linearGradient id="ridge" x2="1" y2="1"><stop stop-color="#4b9f9c"/><stop offset="1" stop-color="#1f6b7b"/></linearGradient><linearGradient id="flow"><stop stop-color="#087f72"/><stop offset=".5" stop-color="#7057c9"/><stop offset="1" stop-color="#ce7551"/></linearGradient><radialGradient id="sun"><stop stop-color="#fff9d7"/><stop offset=".55" stop-color="#ffe3b5"/><stop offset="1" stop-color="#ffcea5" stop-opacity="0"/></radialGradient><pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#487781" stroke-opacity=".055"/></pattern><clipPath id="clip"><rect x="1" y="1" width="1598" height="588" rx="28"/></clipPath><style>text{font-family:Inter,Segoe UI,Microsoft YaHei,Arial,sans-serif}.mono{font-family:Consolas,SFMono-Regular,monospace}.drift{animation:drift 9s ease-in-out infinite}.drift2{animation:drift 11s ease-in-out -5s infinite}.pulse{animation:pulse 4s ease-in-out infinite}.trace{stroke-dasharray:6 14;animation:trace 16s linear infinite}@keyframes drift{50%{transform:translateY(-9px)}}@keyframes pulse{50%{opacity:.55}}@keyframes trace{to{stroke-dashoffset:-300}}@media(prefers-reduced-motion:reduce){*{animation:none!important}.traveler{display:none}}</style></defs>';
const svg=(w,h,title,body)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" role="img" aria-labelledby="title"><title id="title">'+esc(title)+'</title>'+defs+body+'</svg>\n';
const save=(n,w,h,title,body)=>fs.writeFile(path.join(dir,n),svg(w,h,title,body),'utf8');

function landscape(w,h){
 const sx=w/1600,sy=h/590;
 return '<g transform="scale('+sx+' '+sy+')"><rect x="1" y="1" width="1598" height="588" rx="28" fill="url(#sky)" stroke="'+c.edge+'"/><circle cx="1260" cy="200" r="240" fill="url(#sun)"/><circle cx="1260" cy="200" r="78" fill="#fff4d5" opacity=".95"/><path class="drift" d="M920 122q40-24 84-7t82 2m201-30q45-20 93-4" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".62"/><path d="M1 424 238 352 405 400 648 247 817 360 990 194 1118 315 1314 202 1599 356V562H1Z" fill="#b1b9d4" opacity=".65"/><path d="m648 247-54 107 62-39 54 34Zm342-53-55 105 58-37 66 34Zm324 8-57 93 62-38 65 30Z" fill="#f6f4ff" opacity=".82"/><path d="M1 493 293 418 440 457 683 351 902 465 1117 328 1340 450 1599 358V589H1Z" fill="#86bcb9"/><path d="M1 558Q313 457 584 520T1044 499Q1307 372 1599 474V589H1Z" fill="url(#ridge)"/><path d="M883 590C1000 546 1277 551 1203 500S1136 446 1260 428" fill="none" stroke="#c7eee0" stroke-width="12" opacity=".65"/><path class="trace" d="M883 590C1000 546 1277 551 1203 500S1136 446 1260 428" fill="none" stroke="#fcf9df" stroke-width="2"/>'+moving('M1260 428C1136 446 1129 450 1203 500S1000 546 883 590','#fff6bc',12)+'</g>';
}
function observatory(cx,cy,scale=1){
 let out='<g transform="translate('+cx+' '+cy+') scale('+scale+')"><circle r="132" fill="#fff" fill-opacity=".57" stroke="#fff" stroke-opacity=".8"/>';
 for(let k=-3;k<=3;k++)out+='<ellipse rx="'+(40+Math.abs(k)*25)+'" ry="122" fill="none" stroke="#327e85" stroke-opacity=".15" transform="rotate('+(k*12)+')"/>';
 out+='<ellipse rx="199" ry="63" transform="rotate(-27)" fill="none" stroke="'+c.teal+'" stroke-opacity=".6"/><ellipse rx="182" ry="70" transform="rotate(29)" fill="none" stroke="'+c.violet+'" stroke-opacity=".45"/>';
 out+=moving('M-177 80A199 63 -27 1 1 177 -80A199 63 -27 1 1 -177 80',c.teal,20);
 out+='<circle r="52" fill="#fff" stroke="#a2c8cc"/><circle class="pulse" r="63" fill="none" stroke="'+c.teal+'" stroke-opacity=".25"/>'+t(0,14,'JW',37,c.ink,'text-anchor="middle" font-weight="650"')+'</g>';
 return out;
}
let hero=landscape(1600,590)+r(1,1,1060,588,'url(#veil)',28);
hero+=t(64,58,'JSONW / THE OPEN HORIZON',19,c.teal,'class="mono" letter-spacing="3"')+t(56,219,'JsonW',148,c.ink,'font-weight="750" letter-spacing="-7"');
hero+=t(67,310,'Language. Algorithms. Vision.',39,c.ink,'font-weight="550" letter-spacing="-.8"')+t(70,348,'大模型 · 算法 · 计算机视觉',26,c.muted);
hero+=pill(69,391,184,'LLMs + RAG')+pill(267,391,196,'ALGORITHMS',c.violet)+pill(477,391,223,'COMPUTER VISION',c.blue);
hero+='<path d="M70 476H789" stroke="#b7cfd2"/>'+t(70,513,'RESEARCH × ENGINEERING',20,c.teal,'class="mono" letter-spacing="2"')+t(70,548,'A curious mind. A builder’s discipline.',22,c.muted);
hero+=observatory(1220,250);
hero+='<g class="drift">'+pill(974,87,131,'RETRIEVE')+'</g><g class="drift2">'+pill(1359,299,137,'PERCEIVE',c.blue)+'</g>'+pill(1075,422,182,'LEARN + REASON',c.violet);
hero+=t(1519,550,'KEEP EXPLORING ↗',16,'#edf9f1','text-anchor="end" class="mono" letter-spacing="1"');
await save('profile-banner.svg',1600,590,'JsonW — The Open Horizon. Language. Algorithms. Vision.',hero);

let hm=landscape(760,900)+r(1,1,758,510,'#f8fcfa',28,'fill-opacity=".83"');
hm+=t(40,55,'JSONW / THE OPEN HORIZON',23,c.teal,'class="mono" letter-spacing="2"')+t(32,215,'JsonW',146,c.ink,'font-weight="750" letter-spacing="-7"');
hm+=t(43,310,'Language. Algorithms.',44,c.ink,'font-weight="550"')+t(43,366,'Vision.',44,c.ink,'font-weight="550"')+t(44,410,'大模型 · 算法 · 计算机视觉',28,c.muted);
hm+=pill(42,453,198,'LLMs + RAG')+pill(253,453,208,'ALGORITHMS',c.violet)+pill(474,453,177,'VISION',c.blue);
hm+=observatory(388,687,1.05)+t(380,864,'RESEARCH × ENGINEERING',23,'#f7fff9','text-anchor="middle" class="mono" letter-spacing="2"');
await save('hero-mobile.svg',760,900,'JsonW — Language, algorithms, computer vision in an open landscape.',hm);

const techs=[['python','Python',c.blue],['pytorch','PyTorch','#b04c30'],['huggingface','Transformers',c.gold],['numpy','NumPy',c.teal],['opencv','OpenCV',c.violet],['ultralytics','Ultralytics',c.teal]];
for(const [id,label,color]of techs){
 const raw=await fs.readFile(path.join(dir,'icons',id+'.svg'),'utf8');
 const shapes=[...raw.matchAll(/<path\b[^>]*\bd="([^"]+)"[^>]*\/?\s*>/g)].map(m=>'<path d="'+m[1]+'"/>').join('');
 if(!shapes)throw Error('Missing icon '+id);
 await save('stack-'+id+'.svg',264,96,label,r(1,1,262,94,'#f5fbf9',16,'stroke="'+c.edge+'"')+'<path d="M22 1h42" stroke="'+color+'" stroke-width="3"/><g transform="translate(22 28) scale(1.55)" fill="'+color+'">'+shapes+'</g>'+t(77,57,label,25,c.ink,'font-weight="500"'));
}
for(const mobile of [false,true]){
 const w=mobile?760:1600,h=mobile?865:382;
 let out=r(1,1,w-2,h-2,'url(#sky)',26,'stroke="'+c.edge+'"')+r(1,1,w-2,h-2,'url(#grid)',26)+t(40,50,'NEXT HORIZON / 进阶路线',mobile?22:19,c.teal,'class="mono" letter-spacing="2"')+t(40,111,'Learn → prototype → evaluate.',mobile?35:43,c.ink,'font-weight="600"');
 const next=[['MODEL ADAPTATION','LoRA / QLoRA / SFT','大模型微调',c.teal],['AGENT SYSTEMS','Tool calling / Workflows','工具调用与任务编排',c.violet],['RAG EVALUATION','Retrieval / Faithfulness','召回质量与回答忠实度',c.blue],['SERVING','FastAPI / Docker / vLLM','API、容器与推理部署',c.gold]];
 next.forEach((d,i)=>{
  const x=mobile?40:40+i*386,y=mobile?151+i*152:159,cw=mobile?680:360;
  out+=r(x,y,cw,126,'#fff',18,'fill-opacity=".88" stroke="'+c.edge+'"')+t(x+22,y+32,d[0],mobile?22:18,d[3],'class="mono"')+t(x+22,y+70,d[1],mobile?28:23,c.ink,'font-weight="550"')+t(x+22,y+106,d[2],mobile?24:21,c.muted);
 });
 out+=t(40,h-36,'LEARNING ROADMAP · 持续学习与实践规划',mobile?23:21,c.muted,'class="mono"');
 await save('next-horizon'+(mobile?'-mobile':'')+'.svg',w,h,'Next horizon: learning roadmap for fine-tuning, agent systems, RAG evaluation and model deployment.',out);
}
let end=landscape(1600,208)+r(1,1,1130,206,'url(#veil)',28);
end+=t(57,88,'Stay curious. Build with intent.',45,c.ink,'font-weight="600"')+t(60,140,'让想法经过实验，让代码回应问题。',25,c.muted)+t(1518,172,'jrwu-lab ↗',27,'#f7fff9','class="mono" text-anchor="end"');
await save('closing.svg',1600,208,'Stay curious. Build with intent. — JsonW',end);
console.log('Generated scenic hero, toolkit, learning roadmap, footer and research artwork.');
