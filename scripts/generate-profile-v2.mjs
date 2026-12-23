// Original JsonW research profile assets. Run: node scripts/generate-profile-v2.mjs
async function buildProfileV2(root) {
  const fs = await import('node:fs/promises');
  const path = await import('node:path');
  const {fileURLToPath} = await import('node:url');
  const base = typeof root === 'string' ? root : fileURLToPath(root);
  const dir = path.join(base,'assets');
  const c = {bg:'#0b1220',panel:'#111c2d',edge:'#29384e',fg:'#edf4ff',muted:'#a8b8cf',dim:'#7285a1',mint:'#7cf4c8',blue:'#81b7ff',violet:'#c1acff',gold:'#f4d18c'};
  const esc = x => String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const txt = (x,y,s,size=24,color=c.fg,extra='') => '<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+color+'" '+extra+'>'+esc(s)+'</text>';
  const rect = (x,y,w,h,fill=c.panel,rx=20,extra='') => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'" '+extra+'/>';
  const pill = (x,y,w,label,color=c.mint) => rect(x,y,w,40,color,20,'fill-opacity=".08" stroke="'+color+'" stroke-opacity=".4"')+txt(x+w/2,y+26,label,17,color,'text-anchor="middle" font-weight="600"');
  const line = (x,y,x2,y2,color=c.edge,extra='') => '<path d="M'+x+' '+y+'L'+x2+' '+y2+'" fill="none" stroke="'+color+'" '+extra+'/>';
  const dot = (x,y,color=c.mint) => '<circle cx="'+x+'" cy="'+y+'" r="6" fill="'+color+'" class="pulse"/><circle cx="'+x+'" cy="'+y+'" r="16" fill="none" stroke="'+color+'" stroke-opacity=".3" class="halo"/>';
  const motion = (d,color=c.mint,dur=6,delay=0) => '<circle r="4" fill="'+color+'" class="moving"><animateMotion dur="'+dur+'s" begin="-'+delay+'s" repeatCount="indefinite" path="'+d+'"/></circle>';
  const head = (w,k,title) => txt(40,50,k,18,c.mint,'letter-spacing="2"')+txt(40,106,title,w<900?34:38,c.fg,'font-weight="650" letter-spacing="-.5"');
  const defs = '<defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#0b1422"/><stop offset="1" stop-color="#101326"/></linearGradient><radialGradient id="glow"><stop stop-color="#477d83" stop-opacity=".2"/><stop offset="1" stop-color="#477d83" stop-opacity="0"/></radialGradient><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#718aa7" stroke-opacity=".06"/></pattern><style>text{font-family:Inter,Segoe UI,Microsoft YaHei,Arial,sans-serif}.mono{font-family:Consolas,SFMono-Regular,monospace}.pulse{animation:pulse 3s ease-in-out infinite}.halo{animation:halo 3s ease-out infinite}.dash{stroke-dasharray:6 14;animation:dash 9s linear infinite}.ticker{animation:ticker 16s steps(1,end) infinite}.lag{animation-delay:-8s}.scan{animation:scan 6s ease-in-out infinite}.phase{animation:phase 6s ease-in-out infinite}.p1{animation-delay:-2s}.p2{animation-delay:-4s}@keyframes pulse{50%{opacity:.35}}@keyframes halo{0%{r:9;opacity:.6}100%{r:24;opacity:0}}@keyframes dash{to{stroke-dashoffset:-240}}@keyframes ticker{0%,44%,100%{opacity:1}50%,94%{opacity:.12}}@keyframes scan{0%,100%{transform:translateX(0)}50%{transform:translateX(40px)}}@keyframes phase{50%{stroke-opacity:1}0%,100%{stroke-opacity:.2}}@media(prefers-reduced-motion:reduce){*{animation:none!important}.moving{display:none}}</style></defs>';
  const svg = (w,h,title,body) => '<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" role="img" aria-labelledby="title desc"><title id="title">'+esc(title)+'</title><desc id="desc">Original JsonW profile artwork. Animation illustrates architecture and workflow; it does not represent measured performance.</desc>'+defs+rect(1,1,w-2,h-2,'url(#bg)',28,'stroke="'+c.edge+'"')+rect(1,1,w-2,h-2,'url(#grid)',28)+body+'</svg>\n';
  const save = (name,w,h,title,body) => fs.writeFile(path.join(dir,name),svg(w,h,title,body),'utf8');
  const files = [];
  for(const mobile of [false,true]){
    const w=mobile?760:1600, suffix=mobile?'-mobile':'';
    let a=head(w,'JSONW / RESEARCH DOSSIER','Language. Algorithms. Vision.');
    const cards=[['02','Research works','1 published · 1 in preparation','论文研究'],['03','Focus areas','LLMs / Algorithms / Vision','研究主线'],['04','Scholarship years','Consecutive first-class awards','连续四年一等奖学金']];
    const cw=mobile?680:488, ch=mobile?155:176, y0=145, gap=mobile?177:0;
    cards.forEach((d,i)=>{const x=mobile?40:40+i*516,y=y0+i*gap;a+=rect(x,y,cw,ch,c.panel,18,'stroke="'+c.edge+'"')+txt(x+24,y+66,d[0],55,[c.mint,c.violet,c.blue][i],'font-weight="650"')+txt(x+120,y+47,d[1],mobile?27:25)+txt(x+120,y+83,d[3],22,c.muted)+txt(x+24,y+ch-25,d[2],mobile?22:20,c.muted);});
    const hh=mobile?710:370;a+=dot(w-48,48)+txt(40,hh-28,'RESEARCH × ENGINEERING / 实验与代码，构成成长的证据',mobile?19:20,c.dim);
    files.push(save('dossier'+suffix+'.svg',w,hh,'JsonW research dossier: two research works, three focus areas, four scholarship years.',a));
    let t=txt(34,42,'JSONW / WORKBENCH',18,c.muted,'class="mono" letter-spacing="2"')+dot(w-44,35);
    if(mobile){t+=txt(34,103,'$ build --with-evidence',31,c.mint,'class="mono"')+txt(34,160,'Retrieve context.',31,c.fg,'class="ticker"')+txt(34,211,'Reason with algorithms.',31,c.fg,'class="ticker lag"')+txt(34,262,'Evaluate what matters.',31,c.fg,'class="ticker"');}
    else{t+=txt(34,102,'$ jsonw.build',34,c.mint,'class="mono"')+txt(365,102,'retrieve context → reason carefully → evaluate',32,c.fg,'class="ticker"')+txt(34,154,'LLMs + RAG  /  Algorithms  /  Computer Vision',21,c.muted,'class="mono"');}
    const ty=mobile?307:180;t+=line(34,ty,w-34,ty,c.edge,'stroke-width="2"')+line(34,ty,w-34,ty,c.mint,'class="dash" stroke-width="2"')+motion('M34 '+ty+'H'+(w-34),c.mint,8);
    files.push(save('workbench'+suffix+'.svg',w,mobile?344:216,'Animated JsonW workbench: retrieve, reason, evaluate.',t));
    let r=head(w,'BUILD 01 / RETRIEVAL-AUGMENTED GENERATION',mobile?'History, grounded in evidence.':'History RAG · 历史领域知识问答助手');
    const steps=[['CHUNK','Semantic passages','语义分块'],['EMBED','Vector representations','向量表征'],['RETRIEVE','Cosine similarity','余弦召回'],['RERANK','Cross-Encoder','交叉编码器重排'],['GENERATE','Context + prompt','证据融合生成']];
    if(mobile){
      steps.forEach((d,i)=>{const y=152+i*144;r+=rect(40,y,680,116,c.panel,18,'stroke="'+c.edge+'"')+txt(65,y+45,'0'+(i+1),23,c.mint,'class="mono"')+txt(122,y+46,d[0],29,c.fg,'class="mono" font-weight="600"')+txt(122,y+86,d[1],23,c.muted)+txt(694,y+66,d[2],24,c.muted,'text-anchor="end"');if(i<4){r+=line(380,y+116,380,y+144,c.mint,'class="dash"')+motion('M380 '+(y+116)+'V'+(y+144),c.mint,2,i*.4);}});
      r+=txt(40,916,'INDEPENDENT PROJECT / 独立开发',22,c.muted);
    }else{
      steps.forEach((d,i)=>{const x=40+i*307;r+=rect(x,160,277,185,c.panel,18,'stroke="'+c.edge+'" class="phase '+['','p1','p2'][i%3]+'"')+txt(x+23,197,'0'+(i+1),19,c.mint,'class="mono"')+txt(x+23,242,d[0],28,c.fg,'class="mono" font-weight="600"')+txt(x+23,282,d[1],20,c.muted)+txt(x+23,318,d[2],22,c.muted);if(i<4){r+=line(x+277,253,x+307,253,c.mint,'class="dash"')+motion('M'+(x+277)+' 253H'+(x+307),c.mint,2,i*.4);}});
      r+=txt(40,404,'Historical documents → semantic retrieval → reranking → context-grounded answers',24,c.muted)+pill(1190,376,367,'INDEPENDENT PROJECT',c.mint);
    }
    files.push(save('rag-system'+suffix+'.svg',w,mobile?957:450,'History RAG: semantic chunking, embedding, cosine retrieval, Cross-Encoder reranking, prompt fusion and answer generation.',r));
    let f=head(w,'BUILD 02 / MACHINE LEARNING SYSTEM','LightGBM × CNN');
    f+=txt(40,148,mobile?'Housing prediction + rental matching':'房价预测与租赁推荐 / Beijing · Shanghai · Guangzhou · Shenzhen',mobile?25:25,c.muted);
    const y=mobile?218:211, bw=mobile?202:276;
    const labels=mobile?[['DATA','特征工程'],['LightGBM','结构化学习'],['CNN','非线性特征']]:[['FEATURES','数据清洗 · 交叉特征'],['LightGBM','Structured representation'],['CNN','Nonlinear features'],['PREDICT','Price estimation']];
    labels.forEach((d,i)=>{const x=40+i*(mobile?239:394);f+=rect(x,y,bw,142,c.panel,18,'stroke="'+[c.blue,c.violet,c.mint,c.blue][i]+'" stroke-opacity=".45"')+txt(x+20,y+53,d[0],mobile?27:31,c.fg,'font-weight="600"')+txt(x+20,y+98,d[1],mobile?22:23,c.muted);if(i<labels.length-1){const end=x+(mobile?239:394);f+=line(x+bw,y+71,end,y+71,c.violet,'class="dash"')+motion('M'+(x+bw)+' '+(y+71)+'H'+end,c.violet,3,i);}});
    if(mobile){f+=txt(40,416,'→ Price estimation · 房价预测',28,c.mint)+line(40,449,720,449);f+=txt(40,503,'USER PROFILE → WEIGHTED RANKING',25,c.blue,'class="mono"')+txt(40,547,'用户画像 · 加权评分 · 个性化房源匹配',26,c.muted)+txt(40,610,'Bayesian tuning / 基线对比与贝叶斯调参',23,c.muted);}
    else{f+=line(40,396,1560,396)+txt(40,449,'USER PROFILE',23,c.blue,'class="mono"')+txt(350,449,'→  Weighted ranking  →  Rental matching',27,c.muted)+pill(1140,417,419,'BASELINES + BAYESIAN TUNING',c.violet);}
    files.push(save('fusion-system'+suffix+'.svg',w,mobile?653:499,'Housing prediction and rental recommendation: feature engineering, LightGBM-CNN, Bayesian optimization, user profiles and weighted ranking.',f));
    let research=head(w,'RESEARCH / PUBLICATION + MANUSCRIPT','Benchmarks → models → evaluation');
    const paperCard=(x,y,cw,manuscript)=>{
      const accent=manuscript?c.violet:c.blue;
      let p=rect(x,y,cw,mobile?467:456,c.panel,20,'stroke="'+accent+'" stroke-opacity=".3"');
      p+=pill(x+24,y+24,manuscript?248:189,manuscript?'IN PREPARATION':'ICDM 2026',accent);
      p+=txt(x+24,y+118,manuscript?'Geometry-guided':'PPoll',mobile?40:44,c.fg,'font-weight="650"');
      p+=txt(x+24,y+164,manuscript?'cascaded perception':'Hierarchical benchmark',mobile?29:31,c.fg);
      p+=txt(x+24,y+207,manuscript?'Co-first author · 共同第一作者':'Second author · 第二作者',25,c.muted);
      p+=line(x+24,y+242,x+cw-24,y+242);
      const labs=manuscript?['DETECT','SEGMENT','POINT']:['FLOWER','STIGMA','POINT'];
      labs.forEach((lab,i)=>{const nx=x+26+i*(cw-45)/3;p+=rect(nx,y+271,(cw-78)/3,78,c.bg,12,'stroke="'+accent+'" stroke-opacity=".35"')+txt(nx+(cw-78)/6,y+319,lab,mobile?21:21,accent,'text-anchor="middle" class="mono"');if(i<2)p+=motion('M'+(nx+(cw-78)/3)+' '+(y+310)+'H'+(nx+(cw-45)/3),accent,2,i*.8);});
      p+=txt(x+24,y+392,manuscript?'Box-conditioned masks · Morphology-guided points':'EIoU · AbsDist · StriPCK',mobile?21:24,c.muted);
      p+=txt(x+24,y+430,manuscript?'PPoll-v2 · degradation · transfer evaluation':'Standard + Challenging protocols',mobile?21:22,c.muted);
      return p;
    };
    research+=paperCard(40,155,mobile?680:746,false)+paperCard(mobile?40:814,mobile?645:155,mobile?680:746,true);
    files.push(save('research-ledger'+suffix+'.svg',w,mobile?1156:656,'Research ledger: published ICDM 2026 PPoll benchmark as second author; geometry-guided cascaded perception manuscript in preparation as co-first author.',research));
    let miles=head(w,'MILESTONES / 学术与算法积累','A trail of steady work.');
    const events=[['2024','Mathematics competition','大学生数学竞赛 · 省级二等奖'],['2024','Innovation project','大学生创新创业项目 · 省级立项'],['2025','Lanqiao Cup','程序设计大赛 · 省级二等奖'],['2025','Postgraduate recommendation','获得推免资格'],['2026','Outstanding graduate','优秀毕业生']];
    if(mobile){miles+=line(70,184,70,922,c.edge,'stroke-width="2"')+line(70,184,70,922,c.mint,'class="dash" stroke-width="2"');events.forEach((d,i)=>{const yy=190+i*165;miles+=dot(70,yy)+txt(113,yy+8,d[0],26,c.mint,'class="mono"')+txt(113,yy+52,d[1],26,c.fg)+txt(113,yy+94,d[2],25,c.muted);});miles+=pill(40,1036,680,'4 CONSECUTIVE YEARS · FIRST-CLASS SCHOLARSHIP',c.gold);}
    else{miles+=line(74,199,1523,199,c.edge,'stroke-width="2"')+line(74,199,1523,199,c.mint,'class="dash" stroke-width="2"')+motion('M74 199H1523',c.mint,12);events.forEach((d,i)=>{const x=74+i*301;miles+=dot(x,199)+txt(x,169,d[0],24,c.mint,'class="mono"')+txt(x,248,d[1],i===3?17:20,c.fg)+txt(x,285,d[2],18,c.muted);});miles+=pill(40,338,1520,'FOUR CONSECUTIVE YEARS · FIRST-CLASS SCHOLARSHIP / 连续四年校级一等奖学金',c.gold);}
    files.push(save('milestones'+suffix+'.svg',w,mobile?1120:417,'Milestones: provincial mathematics competition second prize, provincial innovation project approval, Lanqiao Cup provincial second prize, postgraduate recommendation eligibility, outstanding graduate, four years of first-class scholarships.',miles));
  }
  let cap=head(1600,'CAPABILITIES / 从问题到系统','Data → models → experiments → useful tools');
  const rows=[['LANGUAGES','Python · C / C++','Programming & algorithm implementation'],['LLMs + RAG','Embeddings · Vector retrieval · Cross-Encoder','Evidence retrieval & prompt fusion'],['LEARNING','LightGBM · CNN · PyTorch · Transformers','Representation learning & model fusion'],['VISION','Detection · Segmentation · Architecture design','Fine-grained perception & model optimization'],['RESEARCH','AnyLabeling · Data cleaning · Training · Evaluation','Annotation, protocols & technical reporting'],['WORKFLOW','VS Code · Codex · English technical reading','Implementation & research iteration']];
  rows.forEach((d,i)=>{const y=145+i*85;cap+=rect(40,y,1520,70,c.panel,12)+txt(63,y+43,d[0],20,[c.mint,c.violet,c.blue][i%3],'class="mono"')+txt(296,y+43,d[1],24,c.fg)+txt(1080,y+43,d[2],20,c.muted);});
  files.push(save('capabilities.svg',1600,697,'Capability map: programming, RAG, machine learning, computer vision, data preparation, model training and evaluation.',cap));
  let cpm=head(760,'CAPABILITIES / 技术能力','From data to useful systems.');
  rows.forEach((d,i)=>{const y=145+i*137;cpm+=rect(40,y,680,116,c.panel,15)+txt(62,y+37,d[0],23,[c.mint,c.violet,c.blue][i%3],'class="mono"');let parts=d[1].split(' · ');cpm+=txt(62,y+73,parts.slice(0,2).join(' · '),25,c.fg)+txt(62,y+104,parts.slice(2).join(' · ')||d[2],22,c.muted);});
  files.push(save('capabilities-mobile.svg',760,1000,'JsonW capability map: languages, RAG, learning, vision, research, workflow.',cpm));
  await Promise.all(files);
  return {generated:files.length};
}
await buildProfileV2(new URL("../",import.meta.url));
