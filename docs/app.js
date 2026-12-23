'use strict';
const colors=['#087f72','#7057c9','#246aaf'];
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
let motion=!reduced.matches;
const body=document.body;
const motionButton=document.getElementById('motion-toggle');
const motionLabel=document.getElementById('motion-label');
const field=document.getElementById('field');
const ctx=field.getContext('2d');
let selectedTopic=0,time=0,lastTime=0,raf=0,width=0,height=0;
const pointer={x:0,y:0,inside:false};
const captions=[['From historical documents to evidence-grounded answers.','从历史文献到有据可循的回答。'],['Learn structure. Combine representations. Test carefully.','学习结构、融合表征、认真评测。'],['From flower context to precise perception targets.','从花朵上下文到精细感知目标。']];
const positions=Array.from({length:72},(_,i)=>({phi:(i*2.399963229728653),theta:Math.acos(1-2*(i+.5)/72),group:i%3}));
function resize(){const rect=field.getBoundingClientRect();width=rect.width;height=rect.height;const dpr=Math.min(window.devicePixelRatio||1,2);field.width=Math.round(width*dpr);field.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);paint();}
function project(x,y,z){const a=time*.09;const xp=x*Math.cos(a)-z*Math.sin(a),zp=x*Math.sin(a)+z*Math.cos(a);const tilt=.25;const yp=y*Math.cos(tilt)-zp*Math.sin(tilt),zz=y*Math.sin(tilt)+zp*Math.cos(tilt);const focal=Math.max(width,height)*2;const persp=focal/(focal-zz);return {x:width/2+xp*persp,y:height/2+yp*persp,z:zz,p:persp};}
function paint(){
if(!width||!height)return;
ctx.clearRect(0,0,width,height);
const cx=width/2,cy=height/2,rad=Math.min(width*.31,height*.37);
const glow=ctx.createRadialGradient(cx,cy,0,cx,cy,rad*1.7);glow.addColorStop(0,colors[selectedTopic]+'0b');glow.addColorStop(1,colors[selectedTopic]+'00');ctx.fillStyle=glow;ctx.fillRect(0,0,width,height);
ctx.strokeStyle='#527a8540';ctx.lineWidth=.6;
for(let lat=-2;lat<=2;lat++){ctx.beginPath();for(let k=0;k<=84;k++){const l=lat*Math.PI/7,lon=k*Math.PI/42;const p=project(rad*Math.cos(l)*Math.cos(lon),rad*Math.sin(l),rad*Math.cos(l)*Math.sin(lon));if(k===0)ctx.moveTo(p.x,p.y);else ctx.lineTo(p.x,p.y);}ctx.stroke();}
for(let i=0;i<3;i++){ctx.save();ctx.translate(cx,cy);ctx.rotate(i*.9+time*(i%2?-.035:.035));ctx.strokeStyle=colors[i]+(i===selectedTopic?'87':'35');ctx.lineWidth=i===selectedTopic?1:.6;ctx.beginPath();ctx.ellipse(0,0,rad*1.34,rad*.43,0,0,Math.PI*2);ctx.stroke();const aa=time*.24+i*2.094;const dx=Math.cos(aa)*rad*1.34,dy=Math.sin(aa)*rad*.43;ctx.beginPath();ctx.arc(dx,dy,i===selectedTopic?4:2.5,0,Math.PI*2);ctx.fillStyle=colors[i];ctx.shadowColor=colors[i];ctx.shadowBlur=14;ctx.fill();ctx.restore();}
const pts=positions.map((n,i)=>{const r=rad*(i%9===0?1.05:.96);const p=project(r*Math.sin(n.theta)*Math.cos(n.phi),r*Math.cos(n.theta),r*Math.sin(n.theta)*Math.sin(n.phi));return {...p,group:n.group};});
pts.forEach((p,i)=>{for(let j=i+1;j<pts.length;j++){const q=pts[j];const d=Math.hypot(p.x-q.x,p.y-q.y);if(d<rad*.45&&p.group===selectedTopic&&q.group===selectedTopic){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle=colors[selectedTopic]+Math.round((1-d/(rad*.45))*45).toString(16).padStart(2,'0');ctx.lineWidth=.7;ctx.stroke();}}if(pointer.inside&&Math.hypot(pointer.x-p.x,pointer.y-p.y)<90){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(pointer.x,pointer.y);ctx.strokeStyle=colors[p.group]+'40';ctx.stroke();}ctx.beginPath();ctx.arc(p.x,p.y,p.group===selectedTopic?1.9:1,0,Math.PI*2);ctx.fillStyle=colors[p.group]+(p.group===selectedTopic?'b0':'40');ctx.fill();});
ctx.beginPath();ctx.arc(cx,cy,36,0,Math.PI*2);ctx.fillStyle='#f9fdf8';ctx.fill();ctx.strokeStyle=colors[selectedTopic]+'75';ctx.lineWidth=1;ctx.stroke();
ctx.font='500 24px Segoe UI, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#17364b';ctx.fillText('JW',cx,cy);
ctx.font='9px Consolas, monospace';ctx.fillStyle='#506f80';ctx.fillText(['LANGUAGE / RETRIEVAL','LEARNING / OPTIMIZATION','VISION / PERCEPTION'][selectedTopic],cx,height-14);
}
function frame(now){if(!motion||document.hidden){raf=0;lastTime=0;paint();return;}const dt=lastTime?Math.min((now-lastTime)/1000,.04):0;lastTime=now;time+=dt;paint();raf=requestAnimationFrame(frame);}
function syncMotion(){body.classList.toggle('is-paused',!motion);motionButton.setAttribute('aria-pressed',String(motion));motionLabel.textContent=motion?'Motion on':'Motion off';if(motion&&!raf&&!document.hidden)raf=requestAnimationFrame(frame);if(!motion&&raf){cancelAnimationFrame(raf);raf=0;lastTime=0;paint();}syncPipeline();}
field.addEventListener('pointermove',e=>{const r=field.getBoundingClientRect();pointer.x=e.clientX-r.left;pointer.y=e.clientY-r.top;pointer.inside=true;if(!motion)paint();});
field.addEventListener('pointerleave',()=>{pointer.inside=false;if(!motion)paint();});
document.querySelectorAll('[data-topic]').forEach(b=>b.addEventListener('click',()=>{selectedTopic=Number(b.dataset.topic);document.querySelectorAll('[data-topic]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const p=document.getElementById('field-caption');p.replaceChildren(document.createTextNode(captions[selectedTopic][0]));const span=document.createElement('span');span.textContent=captions[selectedTopic][1];p.appendChild(span);paint();}));
const stages=[
['Keep the context intact.','Collect and clean historical documents, then split them into semantically coherent passages.','收集并清洗历史文献，以语义连贯的文本片段作为检索单元。'],
['Give meaning a searchable shape.','Encode passages with an embedding model. Store vectors alongside the source text in a vector database.','使用 Embedding 模型生成文本向量，将向量与原始片段共同存入向量数据库。'],
['Retrieve the useful evidence.','Encode the question and use cosine similarity to recall relevant historical passages.','将用户问题向量化，通过余弦相似度召回相关史料，完成初步筛选。'],
['Read the candidates again.','Apply a Cross-Encoder to question–passage pairs and reorder the retrieved candidates.','引入 Cross-Encoder 对问题与候选片段进行联合建模，对召回结果再次排序。'],
['Ground the answer in context.','Fuse selected evidence into the prompt and generate a response with the language model.','将重排后的证据片段融入 Prompt，为大模型生成回答提供有针对性的上下文。']];
let currentStep=0,pipelinePlay=!reduced.matches,pipelineTimer=null;
const pipelineToggle=document.getElementById('pipeline-toggle');
function setStep(i){currentStep=i;document.querySelectorAll('[data-step]').forEach(b=>{const yes=Number(b.dataset.step)===i;b.classList.toggle('active',yes);b.setAttribute('aria-pressed',String(yes));});document.getElementById('stage-count').textContent='STAGE '+String(i+1).padStart(2,'0')+' / 05';document.getElementById('stage-title').textContent=stages[i][0];document.getElementById('stage-description').textContent=stages[i][1];document.getElementById('stage-cn').textContent=stages[i][2];}
function syncPipeline(){if(pipelineTimer){clearInterval(pipelineTimer);pipelineTimer=null;}const active=pipelinePlay&&motion&&!document.hidden;pipelineToggle.textContent=pipelinePlay?'Pause ⏸':'Play ▶';pipelineToggle.setAttribute('aria-pressed',String(pipelinePlay));if(active)pipelineTimer=setInterval(()=>setStep((currentStep+1)%5),4800);}
document.querySelectorAll('[data-step]').forEach(b=>b.addEventListener('click',()=>{setStep(Number(b.dataset.step));pipelinePlay=false;syncPipeline();}));
pipelineToggle.addEventListener('click',()=>{pipelinePlay=!pipelinePlay;if(pipelinePlay&&!motion){motion=true;syncMotion();}syncPipeline();});
motionButton.addEventListener('click',()=>{motion=!motion;syncMotion();});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&raf){cancelAnimationFrame(raf);raf=0;lastTime=0;}else if(motion&&!raf)raf=requestAnimationFrame(frame);syncPipeline();});
reduced.addEventListener('change',e=>{motion=!e.matches;pipelinePlay=!e.matches;syncMotion();});
const skills=[['Python','eng ml cv llm'],['C / C++','eng ml'],['PyTorch','ml cv'],['Transformers','llm'],['Embeddings','llm'],['Vector search','llm'],['Cosine similarity','llm ml'],['Cross-Encoder','llm'],['Prompt fusion','llm'],['LightGBM','ml'],['CNN / MLP','ml cv'],['Bayesian tuning','ml'],['OpenCV','cv'],['Ultralytics / YOLO','cv'],['Detection','cv'],['Segmentation','cv'],['Architecture design','cv ml'],['NumPy','ml eng'],['AnyLabeling','cv eng'],['Training & evaluation','ml cv eng'],['VS Code','eng'],['Codex','eng'],['English technical reading','eng']];
const cloud=document.getElementById('skill-cloud');
skills.forEach(([name,groups])=>{const span=document.createElement('span');span.className='skill';span.dataset.group=groups;span.textContent=name;cloud.appendChild(span);});
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));cloud.querySelectorAll('.skill').forEach((s,i)=>{s.hidden=b.dataset.filter!=='all'&&!s.dataset.group.split(' ').includes(b.dataset.filter);s.style.animationDelay=(i%6)*25+'ms';});}));
const matrix=document.querySelector('.feature-matrix');for(let i=0;i<20;i++){const el=document.createElement('i');el.style.opacity=String(.35+((i*7)%11)/16);matrix.appendChild(el);}
new ResizeObserver(resize).observe(field);
syncMotion();

const copyButton=document.querySelector("[data-copy]");
copyButton.addEventListener("click",async()=>{const value=copyButton.dataset.copy;const status=document.getElementById("copy-status");try{await navigator.clipboard.writeText(value);status.textContent="已复制 · WeChat ID copied";}catch{status.textContent="请手动复制上方微信号";const selection=window.getSelection();const range=document.createRange();range.selectNodeContents(copyButton.querySelector("span"));selection.removeAllRanges();selection.addRange(range);}});
