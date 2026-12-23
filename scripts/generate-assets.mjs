import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Original profile artwork. Run `node scripts/generate-assets.mjs` to rebuild.
const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../assets');
const C = { bg: '#0b1220', panel: '#111c2d', edge: '#25354b', white: '#edf4ff', muted: '#a0b1ca', dim: '#6d819e', mint: '#7cf4c8', violet: '#c1acff', blue: '#81b7ff' };
const esc = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const text = (x,y,t,size=24,fill=C.white,attrs='') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${attrs}>${esc(t)}</text>`;
const line = (x1,y1,x2,y2,color=C.edge,attrs='') => `<path d="M${x1} ${y1}H${x2}" fill="none" stroke="${color}" ${y1 === y2 ? attrs : `d="M${x1} ${y1}L${x2} ${y2}" ${attrs}`}/>`;
const pill = (x,y,w,label,color=C.mint) => `<rect x="${x}" y="${y}" width="${w}" height="44" rx="22" fill="${color}" fill-opacity=".07" stroke="${color}" stroke-opacity=".28"/>${text(x+w/2,y+28,label,18,color,'text-anchor="middle" font-weight="600" letter-spacing="1"')}`;
const mono = 'font-family="Consolas, SFMono-Regular, monospace"';
const defs = `<defs>
  <linearGradient id="background" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#0b1422"/><stop offset="1" stop-color="#0d1121"/></linearGradient>
  <radialGradient id="mintGlow"><stop stop-color="#2ac99b" stop-opacity=".18"/><stop offset="1" stop-color="#2ac99b" stop-opacity="0"/></radialGradient>
  <radialGradient id="violetGlow"><stop stop-color="#8056e8" stop-opacity=".22"/><stop offset="1" stop-color="#8056e8" stop-opacity="0"/></radialGradient>
  <linearGradient id="spectrum"><stop stop-color="#7cf4c8"/><stop offset=".5" stop-color="#81b7ff"/><stop offset="1" stop-color="#c1acff"/></linearGradient>
  <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#5e7b9f" stroke-opacity=".075"/></pattern>
  <style>text{font-family:Inter,'Segoe UI','Microsoft YaHei',Arial,sans-serif}.orbit{transform-origin:1200px 265px;animation:orbit 70s linear infinite}.pulse{animation:pulse 5s ease-in-out infinite}@keyframes orbit{to{transform:rotate(360deg)}}@keyframes pulse{50%{opacity:.35}}@media(prefers-reduced-motion:reduce){.orbit,.pulse{animation:none}}</style>
</defs>`;
const svg = (w,h,title,body,description=title) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="title desc"><title id="title">${esc(title)}</title><desc id="desc">${esc(description)}</desc>${defs}${body}</svg>\n`;
const bg = (w,h,r=28) => `<rect x="1" y="1" width="${w-2}" height="${h-2}" rx="${r}" fill="url(#background)" stroke="${C.edge}"/>`;
const save = (name,data) => fs.writeFile(path.join(dir,name),data,'utf8');

function sphere(cx,cy,r) {
  const p = (lat,lon) => {
    let x = Math.cos(lat)*Math.cos(lon), y = Math.sin(lat), z = Math.cos(lat)*Math.sin(lon);
    const yy = y*Math.cos(.36)-z*Math.sin(.36), zz = y*Math.sin(.36)+z*Math.cos(.36);
    const xx = x*Math.cos(-.44)+zz*Math.sin(-.44);
    return [(cx+r*(xx*Math.cos(-.16)-yy*Math.sin(-.16))).toFixed(1),(cy+r*(xx*Math.sin(-.16)+yy*Math.cos(-.16))).toFixed(1)];
  };
  let out='';
  for (let a=-4;a<=4;a++) { let d=''; for(let k=0;k<=96;k++) {const [x,y]=p(a*Math.PI/12,k*Math.PI/48);d+=`${k?'L':'M'}${x} ${y}`;} out+=`<path d="${d}"/>`; }
  for (let a=0;a<12;a++) { let d=''; for(let k=0;k<=64;k++) {const [x,y]=p(-Math.PI/2+k*Math.PI/64,a*Math.PI/6);d+=`${k?'L':'M'}${x} ${y}`;} out+=`<path d="${d}"/>`; }
  return `<g fill="none" stroke="#7cf4c8" stroke-width="1.2" stroke-opacity=".14">${out}</g>`;
}

let hero = bg(1600,570);
hero += '<rect x="1" y="1" width="1598" height="568" rx="28" fill="url(#grid)"/><ellipse cx="1220" cy="260" rx="400" ry="290" fill="url(#mintGlow)"/><ellipse cx="1220" cy="450" rx="380" ry="220" fill="url(#violetGlow)"/>';
hero += text(64,55,'JSONW / PERSONAL LAB',18,C.muted,`${mono} letter-spacing="3.4"`);
hero += '<path d="M1490 45h20m-10-10v20" stroke="#6d819e" stroke-width="1.5"/>';
hero += text(60,231,'JsonW',156,C.white,'font-weight="750" letter-spacing="-7"');
hero += text(69,297,'Language. Algorithms. Vision.',41,C.white,'font-weight="550" letter-spacing="-.8"');
hero += text(71,340,'大模型 · 算法 · 计算机视觉',24,C.muted);
hero += pill(70,382,176,'LLMs + RAG',C.mint)+pill(260,382,180,'ALGORITHMS',C.violet)+pill(454,382,220,'COMPUTER VISION',C.blue);
hero += '<path d="M70 473H840" stroke="#25354b"/>';
hero += text(70,509,'RESEARCH × ENGINEERING',19,C.muted,`${mono} letter-spacing="2"`);
hero += text(70,540,'Ideas → experiments → useful code.',20,C.dim);
hero += sphere(1200,265,173);
hero += '<ellipse cx="1200" cy="265" rx="282" ry="96" fill="none" stroke="#7cf4c8" stroke-opacity=".47" transform="rotate(-26 1200 265)"/><ellipse cx="1200" cy="265" rx="252" ry="106" fill="none" stroke="#c1acff" stroke-opacity=".4" transform="rotate(29 1200 265)"/><circle cx="1200" cy="265" r="207" fill="none" stroke="#6d819e" stroke-opacity=".22" stroke-dasharray="3 12"/>';
hero += '<g class="orbit"><circle cx="1200" cy="58" r="6" fill="#7cf4c8"/><circle cx="1015" cy="356" r="4" fill="#c1acff"/><circle cx="1385" cy="356" r="4" fill="#81b7ff"/></g>';
hero += '<circle cx="1200" cy="265" r="71" fill="#0b1422" stroke="#7cf4c8" stroke-opacity=".55"/><circle class="pulse" cx="1200" cy="265" r="81" fill="none" stroke="#7cf4c8" stroke-opacity=".18"/>';
hero += text(1200,281,'AI',61,C.white,'text-anchor="middle" font-weight="600" letter-spacing="-3"');
hero += pill(955,95,106,'LLMs',C.mint)+pill(1330,173,112,'VISION',C.blue)+pill(1158,425,206,'ALGORITHMS',C.violet);
hero += text(1144,531,'LEARN / REASON / PERCEIVE',16,C.dim,`${mono} letter-spacing="1.4"`);
await save('profile-banner.svg',svg(1600,570,'JsonW — Language. Algorithms. Vision.',hero,'JsonW personal lab. Large language models and RAG, algorithms, and computer vision. Original animated orbital artwork.'));

let heroMobile=bg(760,650);
heroMobile+='<rect x="1" y="1" width="758" height="648" rx="28" fill="url(#grid)"/><ellipse cx="640" cy="130" rx="230" ry="230" fill="url(#mintGlow)"/><ellipse cx="620" cy="570" rx="250" ry="170" fill="url(#violetGlow)"/>';
heroMobile+=text(44,62,'JSONW / PERSONAL LAB',23,C.muted,`${mono} letter-spacing="3"`)+text(37,239,'JsonW',159,C.white,'font-weight="750" letter-spacing="-7"');
heroMobile+=text(45,321,'Language.',51,C.white,'font-weight="600"')+text(45,383,'Algorithms. Vision.',51,C.white,'font-weight="600"')+text(47,435,'大模型 · 算法 · 计算机视觉',28,C.muted);
heroMobile+=pill(46,476,186,'LLMs + RAG',C.mint)+pill(248,476,200,'ALGORITHMS',C.violet)+pill(464,476,188,'VISION',C.blue);
heroMobile+='<path d="M46 566H710" stroke="#25354b"/>'+text(46,612,'RESEARCH × ENGINEERING',24,C.muted,`${mono} letter-spacing="1.6"`);
heroMobile+='<circle cx="649" cy="164" r="55" fill="none" stroke="#7cf4c8" stroke-opacity=".4"/><ellipse cx="649" cy="164" rx="84" ry="27" fill="none" stroke="#c1acff" stroke-opacity=".55" transform="rotate(-32 649 164)"/><circle cx="649" cy="164" r="6" fill="#7cf4c8"/>';
await save('hero-mobile.svg',svg(760,650,'JsonW — Language. Algorithms. Vision.',heroMobile));

const topics=[
  {n:'01',title:'LLMs + RAG',cn:'大模型与检索增强',a:'Embeddings · Retrieval',b:'Context · Generation',status:'EXPLORING',c:C.mint,icon:'<rect x="0" y="0" width="62" height="43" rx="12"/><path d="M16 43v15l16-15M15 15h32M15 28h20"/>'},
  {n:'02',title:'Algorithms',cn:'算法与深度学习',a:'Learning · Optimization',b:'Experiments · Evaluation',status:'CORE INTEREST',c:C.violet,icon:'<path d="M4 48 22 17 42 33 62 3M4 48h58"/><circle cx="22" cy="17" r="4"/><circle cx="42" cy="33" r="4"/>'},
  {n:'03',title:'Computer Vision',cn:'计算机视觉与感知',a:'Detection · Segmentation',b:'Keypoints · Perception',status:'RESEARCH + CODE',c:C.blue,icon:'<path d="M3 18V3h15M46 3h15v15M3 45v15h15M46 60h15V45"/><circle cx="32" cy="32" r="13"/><circle cx="32" cy="32" r="3"/>'},
];
const topicCard=(t,x,y,w,h,mobile=false)=>`<g transform="translate(${x} ${y})"><rect x="1" y="1" width="${w-2}" height="${h-2}" rx="24" fill="${C.bg}" stroke="${C.edge}"/><path d="M34 1h68" stroke="${t.c}" stroke-width="3"/>${text(34,55,t.n,20,t.c,mono)}<g transform="translate(${w-98} 35)" fill="none" stroke="${t.c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${t.icon}</g>${text(34,mobile?142:145,t.title,mobile?43:38,C.white,'font-weight="600" letter-spacing="-.6"')}${text(34,mobile?191:190,t.cn,mobile?27:24,C.muted)}${text(34,mobile?249:247,t.a,mobile?26:23,C.muted)}${text(34,mobile?289:284,t.b,mobile?26:23,C.muted)}${text(34,h-30,t.status,mobile?19:17,t.c,`${mono} letter-spacing="1.7"`)}</g>`;
await save('focus.svg',svg(1600,370,'Focus — LLMs and RAG, algorithms, computer vision.',topics.map((t,i)=>topicCard(t,i*544,0,512,370)).join('')));
await save('focus-mobile.svg',svg(760,1174,'Focus — three connected interests.',topics.map((t,i)=>topicCard(t,0,i*398,760,378,true)).join('')));

function flower(cx,cy,mode) {
  let f='';
  for(let i=0;i<5;i++) f+=`<ellipse cx="${cx}" cy="${cy-27}" rx="17" ry="30" fill="#c1acff" fill-opacity=".08" stroke="#7b739c" stroke-width="1.5" transform="rotate(${i*72} ${cx} ${cy})"/>`;
  f+=`<circle cx="${cx}" cy="${cy}" r="11" fill="#af9d70" fill-opacity=".6"/>`;
  if(mode===0) f+=`<rect x="${cx-59}" y="${cy-61}" width="118" height="118" rx="4" fill="none" stroke="${C.mint}" stroke-width="3"/>`;
  if(mode===1) f+=`<path d="M${cx-15} ${cy-5}l12-14 19 10 4 16-19 12-19-9Z" fill="${C.violet}" fill-opacity=".68" stroke="${C.violet}" stroke-width="2"/>`;
  if(mode===2) f+=`<circle cx="${cx}" cy="${cy}" r="23" fill="none" stroke="${C.blue}" stroke-width="2"/><path d="M${cx-36} ${cy}h72M${cx} ${cy-36}v72" stroke="${C.blue}"/><circle cx="${cx}" cy="${cy}" r="4" fill="${C.white}"/>`;
  return f;
}
function taskTile(x,y,i,w=184,h=220) {
  const colors=[C.mint,C.violet,C.blue], labels=['DETECT','SEGMENT','LOCALIZE'];
  return `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="18" fill="${C.panel}" stroke="${C.edge}"/>${flower(w/2,85,i)}<path d="M20 162H${w-20}" stroke="${C.edge}"/>${text(w/2,198,labels[i],18,colors[i],`${mono} text-anchor="middle" letter-spacing="1"`)}</g>`;
}
let project=bg(1600,486);
project+='<ellipse cx="1490" cy="440" rx="320" ry="270" fill="url(#violetGlow)"/>';
project+=text(60,58,'SELECTED RESEARCH / 01',18,C.muted,`${mono} letter-spacing="2.2"`)+pill(1345,30,192,'ICDM 2026',C.violet);
project+=text(57,181,'PPoll',96,C.white,'font-weight="700" letter-spacing="-3"')+text(62,235,'Precision pollination perception',32,C.white,'font-weight="500"')+text(62,278,'A hierarchical multi-crop benchmark',25,C.muted)+text(62,318,'面向精准授粉感知的层级基准',24,C.muted);
project+='<path d="M62 354H775" stroke="#25354b"/>';
project+=text(62,402,'03',34,C.mint,mono)+text(122,401,'TASKS',17,C.muted,mono)+text(287,402,'02',34,C.violet,mono)+text(347,401,'PROTOCOLS',17,C.muted,mono)+text(570,402,'CODE + SAMPLES',20,C.blue,mono);
project+=text(62,451,'Benchmark · Baselines · Evaluation',19,C.dim,mono);
project+=text(910,117,'THE PERCEPTION PIPELINE',17,C.dim,`${mono} letter-spacing="2"`);
project+=taskTile(910,155,0)+taskTile(1120,155,1)+taskTile(1330,155,2);
project+=text(1212,433,'Explore the repository ↗',22,C.muted,'text-anchor="middle"');
await save('ppoll.svg',svg(1600,486,'PPoll — ICDM 2026. Three perception tasks, two evaluation protocols.',project,'Project diagram: flower detection, visible stigma segmentation, pollination point localization. Schematic artwork, not experimental predictions.'));
let pm=bg(760,788);
pm+=text(40,58,'SELECTED RESEARCH / 01',21,C.muted,mono)+pill(40,91,204,'ICDM 2026',C.violet)+text(36,252,'PPoll',108,C.white,'font-weight="700" letter-spacing="-4"')+text(42,310,'Precision pollination perception',30,C.white)+text(42,353,'A hierarchical multi-crop benchmark',27,C.muted)+text(42,398,'面向精准授粉感知的层级基准',27,C.muted);
pm+=taskTile(42,442,0,208)+taskTile(276,442,1,208)+taskTile(510,442,2,208);
pm+=text(42,731,'3 TASKS / 2 PROTOCOLS / CODE + SAMPLES',25,C.muted,mono);
await save('ppoll-mobile.svg',svg(760,788,'PPoll — research benchmark and public code.',pm));

const steps=[['01','CHUNK','Documents → passages','文档切分'],['02','EMBED','Text → vectors','语义表征'],['03','RETRIEVE','Query → evidence','向量检索'],['04','AUGMENT','Evidence → context','上下文构建'],['05','GENERATE','Context → answers','生成与评估']];
let road=bg(1600,365);
road+=text(48,57,'LLM + RAG / LEARNING ROADMAP',20,C.mint,`${mono} letter-spacing="2"`)+text(1550,57,'EXPLORING',17,C.dim,`${mono} text-anchor="end" letter-spacing="2"`);
for(let i=0;i<5;i++) {
  const x=48+i*305;
  if(i<4) road+=`<path d="M${x+254} 182h35m-8-7 8 7-8 7" stroke="${C.dim}" stroke-width="1.5" fill="none"/>`;
  road+=`<rect x="${x}" y="103" width="254" height="175" rx="18" fill="${C.panel}" stroke="${C.edge}"/>`+text(x+23,140,steps[i][0],17,C.dim,mono)+text(x+23,181,steps[i][1],26,i===4?C.violet:C.white,`${mono} font-weight="600"`)+text(x+23,216,steps[i][2],18,C.muted)+text(x+23,252,steps[i][3],21,C.muted);
}
road+=text(48,331,'A study path for connecting language models with useful context.',22,C.muted);
await save('learning.svg',svg(1600,365,'LLM and RAG learning roadmap: chunk, embed, retrieve, augment, generate.',road));
let rm=bg(760,777);
rm+=text(38,58,'LLM + RAG / LEARNING ROADMAP',24,C.mint,mono);
for(let i=0;i<5;i++) {
  const y=96+i*125;
  rm+=`<rect x="38" y="${y}" width="684" height="102" rx="16" fill="${C.panel}" stroke="${C.edge}"/>`+text(62,y+40,steps[i][0],22,C.dim,mono)+text(115,y+42,steps[i][1],29,i===4?C.violet:C.white,`${mono} font-weight="600"`)+text(115,y+78,steps[i][2],24,C.muted)+text(686,y+61,steps[i][3],27,C.muted,'text-anchor="end"');
}
rm+=text(38,755,'CURRENT EXPLORATION / 持续学习中',23,C.muted,mono);
await save('learning-mobile.svg',svg(760,777,'Large language models and RAG — current exploration.',rm));

const techs=[['python','Python','#8ec5ff'],['pytorch','PyTorch','#ff957b'],['huggingface','Transformers','#ffda80'],['numpy','NumPy','#85d6ec'],['opencv','OpenCV','#b8adff'],['ultralytics','Ultralytics','#9ee5b6']];
for(const [id,label,color] of techs) {
  const source=await fs.readFile(path.join(dir,'icons',id+'.svg'),'utf8');
  const paths=[...source.matchAll(/<path\b[^>]*\bd="([^"]+)"[^>]*\/?\s*>/g)].map(m=>`<path d="${m[1]}"/>`).join('');
  if(!paths) throw Error('Missing icon path: '+id);
  const body=`<rect x="1" y="1" width="262" height="94" rx="16" fill="${C.bg}" stroke="${C.edge}"/><path d="M22 1h42" stroke="${color}" stroke-width="3"/><g transform="translate(22 28) scale(1.55)" fill="${color}">${paths}</g>${text(77,57,label,25,C.white,'font-weight="500"')}`;
  await save('stack-'+id+'.svg',svg(264,96,label,body));
}

let ending=bg(1600,180);
ending+='<path d="M49 43v94" stroke="url(#spectrum)" stroke-width="4"/>'+text(80,84,'Stay curious. Build with intent.',41,C.white,'font-weight="550" letter-spacing="-.6"')+text(82,125,'让想法经过实验，让代码回应问题。',23,C.muted)+text(1518,96,'jrwu-lab ↗',26,C.mint,`${mono} text-anchor="end"`);
await save('closing.svg',svg(1600,180,'Stay curious. Build with intent. — JsonW',ending));

let avatar='<rect width="1024" height="1024" fill="#0b1220"/><circle cx="520" cy="468" r="445" fill="url(#mintGlow)"/><circle cx="625" cy="777" r="420" fill="url(#violetGlow)"/><circle cx="512" cy="512" r="426" fill="none" stroke="#25354b" stroke-width="2"/><circle cx="512" cy="512" r="365" fill="none" stroke="#7cf4c8" stroke-opacity=".18" stroke-width="2" stroke-dasharray="3 17"/>';
avatar+='<path d="M257 324h142v249c0 67-32 103-92 103-31 0-62-11-82-29" fill="none" stroke="#edf4ff" stroke-width="56" stroke-linecap="square" stroke-linejoin="round"/><path d="m455 350 64 300 93-202 92 202 65-300" fill="none" stroke="url(#spectrum)" stroke-width="49" stroke-linecap="square" stroke-linejoin="round"/>';
avatar+=text(512,794,'J S O N W',30,C.muted,'text-anchor="middle" font-weight="600" letter-spacing="8"');
await save('avatar.svg',svg(1024,1024,'JsonW — JW monogram',avatar));

await fs.writeFile(path.join(dir,'icons','README.md'),'Technology marks are from [Simple Icons](https://simpleicons.org/), distributed under CC0. Brand names and trademarks belong to their respective owners.\n\nSource SVGs: https://github.com/simple-icons/simple-icons/tree/develop/icons\n','utf8');
console.log('Generated hero, mobile variants, focus cards, project artwork, roadmap, toolkit, footer, and avatar.');
