(()=>{

const art=new Image();art.src=new URL('stationery.png',document.currentScript.src).href;
const crops=[[462,137,241,196],[713,136,239,197],[951,136,239,197],[460,332,245,181],[711,333,246,186],[958,336,250,182]];
function paint(ctx,i,x,y,w){
 const [a,b,c,d]=crops[i%6];
 const corners=[[[6,38],[218,11],[231,158],[21,178]],[[0,33],[212,10],[226,158],[22,184]],[[9,29],[226,20],[224,172],[7,177]],[[5,16],[219,0],[230,146],[16,165]],[[1,17],[211,1],[225,143],[14,163]],[[0,5],[209,9],[206,155],[0,151]]];
 ctx.save();ctx.translate(x,y);ctx.scale(w/c,w/c);ctx.beginPath();
 for(const point of corners[i%6])ctx.lineTo(...point);
 ctx.closePath();ctx.fillStyle='#e1d2b9';ctx.shadowColor='#4b2c1860';ctx.shadowBlur=w*.018;ctx.shadowOffsetY=w*.015;ctx.fill();ctx.clip();
 ctx.drawImage(art,a,b,c,d,0,0,c,d);ctx.restore()
}
const src=name=>new URL(name,document.currentScript.src).href;
const css=":host{display:block;color:#441e1c;--wine:#741b28;--line:#d7c7b5;font:15px/1.4 Arial,sans-serif}\n*{box-sizing:border-box}\nbutton{color:inherit;background:none;cursor:pointer;border:0;padding:0;font:inherit;min-height:44px;touch-action:manipulation}\nbutton:focus-visible{outline:2px solid var(--wine);outline-offset:3px}\nbutton:disabled{opacity:.5;cursor:wait}\nheader,.bar,.filters,.actions,.nav,.privacy{display:flex;align-items:center}\nheader,.bar{justify-content:space-between}\nheader{padding:calc(16px + env(safe-area-inset-top)) max(5%,calc(50% - 550px)) 16px;border-bottom:1px solid var(--line);color:var(--wine)}\nb{display:flex;align-items:center;gap:6px;font:italic bold 30px Georgia;letter-spacing:-1px}\n.privacy{gap:7px;font-size:13px}\nmain{max-width:1160px;margin:auto;padding:48px 30px}\nh1{font:italic 54px/1.1 Georgia;letter-spacing:-2px;color:var(--wine);margin:0 0 8px}\n.stats{color:#796151;font-size:14px}\n.filters{gap:2px;border:1px solid var(--line);border-radius:40px;padding:3px}\n.filters button{border-radius:32px;padding:0 20px;font-size:14px}\n.filters [aria-pressed=true],.share{background:var(--wine);color:#fffaf0}\n.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px 30px;margin-top:32px}\n.tile{position:relative;width:100%;aspect-ratio:1.22;transition:transform .32s;animation:appear .55s backwards;border-radius:8px}\n.tile canvas{display:block;width:100%;filter:drop-shadow(1px 7px 5px #5a351621)}\n@keyframes appear{from{opacity:0;translate:0 10px}}\n@media(hover:hover){.tile:hover{transform:translateY(-7px) rotate(-2deg)}.share:hover{background:#59101e}}\n.tile:active{transform:scale(.96)}\n[hidden]{display:none!important}\nmain{padding-top:26px}\nh1{margin:0;font-size:43px}\n.bar{margin-bottom:19px}\n.viewer{scroll-margin-top:12px}\n.viewer:focus-visible{outline:1px solid var(--wine);outline-offset:5px}\n.stage{position:relative;display:flex;align-items:center;justify-content:center;background:#e6edf0;border-radius:18px;overflow:hidden;isolation:isolate;touch-action:pan-y pinch-zoom;transition:background-color .42s}\n.stage:before{content:\"\";position:absolute;inset:10px;border-radius:11px;border:1px solid #87604140;pointer-events:none}\n.preview{display:block;width:min(var(--width,480px),54%);height:auto;aspect-ratio:1080 / var(--height,960);object-fit:cover;object-position:center;clip-path:inset(0 4.7%);cursor:grab;touch-action:pan-y pinch-zoom}\n.preview:active{cursor:grabbing}\n.peek{position:absolute;width:25%;opacity:.63;transition:transform .35s,opacity .3s}\n.peek canvas{width:100%;display:block}\n.prev{left:-3%;transform:rotate(-11deg)}.next{right:-3%;transform:rotate(11deg)}\n@media(hover:hover){.peek:hover{transform:rotate(0);opacity:1}}\n.toolbar,.collection{display:flex;justify-content:space-between;align-items:center}\n.toolbar{margin:14px 0;gap:6px}\n.nav,.actions{gap:10px}\n.nav button,.save{width:46px;border-radius:50%;border:1px solid #cebba9;color:var(--wine)}\n.nav span{font-variant-numeric:tabular-nums;min-width:54px;text-align:center}\n.share{display:flex;align-items:center;gap:9px;border-radius:28px;padding:0 22px;height:46px}\nsvg{vertical-align:middle}\n.hint{font-size:13px;color:#735345;text-align:center}\n.hint:empty{display:none}\n.collection{border-top:1px dashed var(--line);padding-top:20px;margin-top:20px}\nh2{font:italic 30px Georgia;margin:0;color:var(--wine)}\n.grid{grid-template-columns:repeat(5,minmax(0,1fr));gap:14px;margin-top:18px}\n.tile[aria-current=true]{background:#f3e9da;box-shadow:0 0 0 1.5px #872838}\n.tile{padding:6px;transition:transform .3s,background .3s,box-shadow .3s}\n.filters button,.nav button,.actions button{transition:background-color .22s,transform .2s,color .22s}\nbutton:active{transform:scale(.95)}\n@media(max-width:850px){.grid{grid-template-columns:repeat(4,minmax(0,1fr))}}\n@media(max-width:680px){\n header{padding:calc(11px + env(safe-area-inset-top)) 5% 11px}b{font-size:24px}.privacy{font-size:12px}\n main{padding:18px 3.5% 36px}.bar{margin:0 1% 14px}h1{font-size:33px;letter-spacing:-1px}.stats{font-size:13px}\n .preview{width:min(108%,var(--width));flex:none}\n .peek{display:none}.stage:before{display:none}\n .nav,.actions{gap:5px}.nav span{min-width:45px;font-size:13px}\n .nav button,.save{width:44px}\n .share{font-size:14px;padding:0 14px;gap:6px}\n .grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:10px 6px;margin-top:14px}\n .tile{padding:2px}\n .filters button{padding:0 12px;font-size:13px}\n h2{font-size:24px}.collection{margin-top:13px;padding-top:14px}\n}\n@media(max-width:365px){.share{font-size:0;gap:0;padding:0 12px}.filters button{padding:0 8px}h2{font-size:21px}}\n@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n.stage:before{z-index:2}\n@media(min-width:681px){\n.preview{mask-image:linear-gradient(90deg,transparent 4.8%,black 7.4%,black 92.6%,transparent 95.2%)}\n.stage{background-image:var(--texture)}\n}\n@media(max-width:365px){.share{font-size:13px;gap:4px;padding:0 9px}.share svg{display:none}}\n\n:host([hide-header]) header{display:none}\n:host([hide-header]) main{padding:8px 0 24px}\n.filters{width:fit-content;padding:2px}\n.filters button{min-height:32px;padding:0 14px;font-size:12px}\n@media(max-width:680px){.collection{gap:10px}.filters{margin:0;width:fit-content}.filters button{flex:0 0 auto;min-height:30px;padding:0 11px;font-size:12px}}";
const pen=new FontFace('PostPen','url('+new URL('Caveat_400Regular.ttf',document.currentScript.src).href+')');
document.fonts.add(pen);
const ready=Promise.all([art.decode(),pen.load()]);
const themes=[
 ['#e6edf0','#aec8d8','#94aebf','#b9d2e1',306,707],
 ['#faf0d9','#efcf90','#caaf77','#f6db9f',707,707],
 ['#f6e6de','#e4afa1','#c39084','#efbfae',1114,165],
 ['#e8ecdf','#b4c2a5','#95a586','#c0cdb1',614,345]
];
const grain=document.createElement('canvas');grain.width=grain.height=180;
const g=grain.getContext('2d'),pixels=g.createImageData(180,180);
let seed=1;
for(let i=0;i<pixels.data.length;i+=4){
 seed=seed*16807%2147483647;
 pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=seed%2?255:0;pixels.data[i+3]=seed%12;
}
g.putImageData(pixels,0,0);
function shadow(c,d){c.shadowColor='#4a270b47';c.shadowBlur=d;c.shadowOffsetY=d*.46}
function poly(c,points,color,depth=0){
 c.save();c.beginPath();points.forEach(([x,y])=>c.lineTo(x,y));c.closePath();
 if(depth)shadow(c,depth);c.fillStyle=color;c.fill();c.restore()
}
function stamp(c,t,x,y){
 c.save();c.translate(x,y);c.rotate(.09);c.globalCompositeOperation='multiply';
 c.drawImage(art,t[4],t[5],t===themes[3]?47:t===themes[2]?50:65,t===themes[2]?60:69,-52,-60,104,120);c.restore();
 c.save();c.translate(x-125,y+18);c.strokeStyle='#695039ad';c.lineWidth=2;
 for(const r of [34,41]){c.beginPath();c.arc(0,0,r,0,7);c.stroke()}
 poly(c,[[-19,1],[17,-12],[2,11],[-2,3]],'#715d47ae');
 for(let i=-16;i<=16;i+=10){c.beginPath();c.moveTo(32,i);c.bezierCurveTo(75,i-18,90,i+16,132,i);c.stroke()}
 c.restore()
}
function seal(c,initial){
 c.save();c.translate(540,246);
 const wax=c.createRadialGradient(-28,-53,1,0,0,80);
 wax.addColorStop(0,'#d66b59');wax.addColorStop(.55,'#ab302b');wax.addColorStop(1,'#751622');
 shadow(c,13);c.fillStyle=wax;c.beginPath();c.ellipse(0,0,69,67,.17,0,7);c.fill();
 c.shadowColor='transparent';c.lineWidth=5;c.strokeStyle='#67121c';c.beginPath();c.arc(0,-1,53,0,7);c.stroke();
 c.strokeStyle='#ef98806b';c.lineWidth=2;c.stroke();c.font='italic bold 70px Georgia';c.textAlign='center';c.fillStyle='#e88b76';c.fillText(initial,0,25);c.fillStyle='#711720';c.fillText(initial,0,22);c.restore()
}
function wrap(c,text,width){
 const lines=[];
 for(const para of text.replace(/\r/g,'').replace(/\n{3,}/g,'\n\n').split('\n')){
 let line='';
 for(const word of para.trim().split(/\s+/)){
 const next=line?line+' '+word:word;
 if(c.measureText(next).width<=width){line=next;continue}
 if(line)lines.push(line);
 line='';
 for(const ch of word){if(c.measureText(line+ch).width>width){lines.push(line);line=''}line+=ch}
 }
 lines.push(line)
 }
 return lines
}
function layout(c,n){
 let size=49,lines;
 const text=n.text.trim();
 for(;size>=16;size--){
 c.font=size+'px PostPen, cursive';lines=wrap(c,text,704);
 if(lines.length*size*1.29<900)break
 }
 const step=Math.min(size*1.29,900/lines.length);
 return {lines,size,step,rise:Math.max(350,Math.round(280+step*lines.length))}
}
function paper(c,t,recipient,n,top,plan,peek){
 c.save();c.translate(540,top);c.rotate(-.012);c.translate(-540,0);
 shadow(c,18);c.fillStyle='#fff9eb';c.fillRect(127,0,826,1600);c.shadowColor='transparent';
 c.strokeStyle='#d6c5a7';c.lineWidth=1.6;c.strokeRect(147,18,786,1540);
 c.save();c.beginPath();c.moveTo(169,31);c.lineTo(303,29);c.lineTo(291,94);c.lineTo(239,105);c.lineTo(213,146);c.lineTo(170,146);c.closePath();c.clip();c.globalCompositeOperation='multiply';c.drawImage(art,59,714,83,69,159,25,145,120);c.restore();
 stamp(c,t,848,98);
 if(!peek){
 c.fillStyle='#781d2b';c.font='italic 54px Georgia';c.fillText('Dear '+recipient+',',197,181,663);
 const {lines,size,step}=plan;
 c.font=size+'px PostPen, cursive';c.fillStyle='#263b53';
 for(let i=0;i<lines.length+2;i++){
 const y=204+step*(i+1);
 c.strokeStyle='#b6a78880';c.beginPath();c.moveTo(193,y+11);c.lineTo(893,y+11);c.stroke();
 if(i<lines.length)c.fillText(lines[i],196,y,705)
 }
 c.font='46px PostPen, cursive';c.fillText('— '+(n.sender||'Anonymous'),204,204+step*lines.length+98,665)
 }
 c.restore()
}
// The preview and PNG use the same canvas. No inbox text or controls are copied.
function draw(canvas,n,name,story=false,progress=1,wasOpen=n.opened,plan=null,branded=false){
 const c=canvas.getContext('2d'),t=themes[n.theme]||themes[0];
 c.resetTransform();c.clearRect(0,0,canvas.width,canvas.height);
 if(story){
 c.fillStyle=t[0];c.fillRect(0,0,1080,1920);c.strokeStyle='#9d8068';c.lineWidth=2;c.strokeRect(46,46,988,1828)
 }
 c.save();const scale=canvas.width/1080;c.scale(scale,scale);
 const up=story?Math.min(1,Math.max(0,(progress-(wasOpen?0:.34))/(wasOpen?1:.66))):0;
 const rise=story?(wasOpen?150:0)*(1-up)+plan.rise*up:150;
 if(branded){
  c.textAlign='center';c.fillStyle='#741b28';c.font='bold italic 80px Georgia, serif';
  c.fillText('StillPost',540,192);
  c.fillStyle='#543133';c.font='italic 46px Georgia, serif';
  c.fillText('For '+name,540,262,888);
  c.textAlign='left';
 }
 const room=branded?Math.min(1,1490/(rise+480)):1;
 if(branded){c.translate(540,1055);c.scale(room,room);c.translate(-540,(rise-480)/2)}
 else c.translate(0,story?960+(rise-480)/2:246);
 if(!story&&!n.opened){
 paint(c,n.theme,27,-213,1026);seal(c,name[0]);c.restore();return
 }
 const flip=wasOpen?1:Math.min(1,progress/.34);
 poly(c,[[80,0],[1000,0],[1000,480],[80,480]],t[2],story?19:0);
 if(flip>.5)poly(c,[[80,0],[540,-(story?295:137)*(flip-.5)*2],[1000,0]],t[2]);
 c.save();c.beginPath();c.rect(80,-1250,920,1730);c.clip();
 if(!story||up>0)paper(c,t,name,n,-rise,plan,!story);
 poly(c,[[80,0],[548,294],[1000,0],[1000,480],[80,480]],t[1],11);
 poly(c,[[80,480],[530,228],[550,228],[1000,480]],t[3],12);
 if(flip<.5)poly(c,[[80,0],[540,272*(1-flip*2)],[1000,0]],t[3],14);
 if(flip<.15){c.save();c.globalAlpha=1-flip/.15;seal(c,name[0]);c.restore()}
 c.restore();c.restore();
 c.save();c.globalCompositeOperation='source-atop';c.fillStyle=c.createPattern(grain,'repeat');c.fillRect(0,0,canvas.width,canvas.height);c.restore()
}
const reduced=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function glide(el,frames,ms){
 if(reduced())return Promise.resolve();
 return el.animate(frames,{duration:ms,easing:'cubic-bezier(.23,.82,.25,1)'}).finished.catch(()=>{})
}
const svg=path=>'<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="'+path+'"/></svg>';
class PostmarkInbox extends HTMLElement{
 constructor(){
 super();this.attachShadow({mode:'open'});this.filter='all';this.data=[];this.generation=0;
 this.shadowRoot.innerHTML=`<style>${css}</style>
 <header><b>Postmark <svg width="30" viewBox="0 0 50 40" aria-hidden="true"><path fill="currentColor" d="M0 3L28 14 40 11 49 15 39 17 27 26 6 38 18 23 1 25 14 19Z"/></svg></b><span class="privacy">${svg('M5 10h14v11H5z M8 10V7a4 4 0 1 1 8 0v3 M12 14v3')}Only you</span></header>
 <main><div class="bar"><h1>My letters</h1><div class="stats"></div></div>
 <section class="viewer" aria-label="Letter preview" aria-roledescription="carousel" tabindex="0">
 <div class="stage">
 <button class="peek prev" aria-label="Previous letter"><canvas width="540" height="443"></canvas></button>
 <canvas class="preview" width="1080" height="1920" role="img"></canvas>
 <button class="peek next" aria-label="Next letter"><canvas width="540" height="443"></canvas></button>
 </div>
 <div class="toolbar"><div class="nav"><button aria-label="Previous letter">${svg('M15 5l-7 7 7 7')}</button><span aria-live="polite"></span><button aria-label="Next letter">${svg('M9 5l7 7-7 7')}</button></div>
 <div class="actions"><button class="share">${svg('M12 16V3m-5 5 5-5 5 5M5 11H3v10h18V11h-2')} Share letter</button><button class="save" aria-label="Save PNG" title="Save PNG">${svg('M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4')}</button></div>
 </div><p class="hint" role="status"></p></section>
 <div class="collection"><h2>All letters</h2>
 <div class="filters" role="group" aria-label="Filter envelope grid"><button data-filter="all">All</button><button data-filter="sealed">Sealed</button><button data-filter="opened">Opened</button></div></div>
 <div class="grid"></div><p class="empty"></p></main>`;
 const q=this.q=s=>this.shadowRoot.querySelector(s);
 q('.stage').style.setProperty('--texture','url('+grain.toDataURL()+')');this.canvas=q('.preview');this.viewer=q('.viewer');
 this.shadowRoot.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{this.filter=b.dataset.filter;this.render()});
 const step=d=>{if(this.data.length>1)this.show((this.current+d+this.data.length)%this.data.length,d)};
 this.shadowRoot.querySelectorAll('[aria-label="Previous letter"]').forEach(b=>b.onclick=()=>step(-1));
 this.shadowRoot.querySelectorAll('[aria-label="Next letter"]').forEach(b=>b.onclick=()=>step(1));
 this.shadowRoot.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}});
 const stage=q('.stage');
 let drag;
 stage.onpointerdown=e=>{
 if(e.target.closest('button')||!e.isPrimary||e.button!==0)return;
 drag={x:e.clientX,y:e.clientY};stage.setPointerCapture(e.pointerId)
 };
 stage.onpointermove=e=>{
 if(!drag||!e.isPrimary)return;
 const x=e.clientX-drag.x;
 if(!reduced()&&Math.abs(x)>Math.abs(e.clientY-drag.y))this.canvas.style.translate=Math.max(-90,Math.min(90,x*.55))+'px'
 };
 stage.onpointercancel=()=>{drag=null;this.canvas.style.translate=''};
 stage.onpointerup=e=>{
 if(!drag||!e.isPrimary)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 drag=null;const last=this.canvas.style.translate||'0px';this.canvas.style.translate='';
 if(Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy)*1.2&&this.data.length>1)step(dx<0?1:-1);
 else if(this.pending)this.show(this.current);
 else glide(this.canvas,[{translate:last},{translate:'0px'}],180)
 };
 q('.save').onclick=()=>this.download();
 q('.share').onclick=async()=>{
 const file=this.file;if(!file)return;
 try{
 if(navigator.canShare?.({files:[file]})&&navigator.share)await navigator.share({files:[file],title:'Stillpost'});
 else this.download()
 }catch(e){if(e.name!=='AbortError')q('.hint').textContent='Sharing unavailable. Use Save PNG.'}
 };
 }
 connectedCallback(){this.initialize()}
 set letters(data){this.data=data.map(n=>({...n}));this.initialize()}
 get recipient(){return this.getAttribute('recipient')||'Vivek'}
 set recipient(v){if(v==null)this.removeAttribute('recipient');else this.setAttribute('recipient',String(v))}
 async initialize(){
 const token=++this.generation;this.file=null;
 await ready;if(token!==this.generation)return;
 this.viewer.hidden=!this.data.length;
 const first=this.data.findIndex(n=>n.opened);
 this.current=Math.max(0,first);this.render();
 if(this.data.length)this.show(this.current,0,first<0)
 }
 render(animate=true){
 const grid=this.q('.grid'),total=this.data.length,unread=this.data.filter(n=>!n.opened).length;
 this.q('.stats').textContent=total+' '+(total===1?'letter':'letters')+'  ·  '+unread+' sealed';
 this.shadowRoot.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===this.filter));
 const items=this.data.filter(n=>this.filter==='all'||(this.filter==='opened')===!!n.opened);
 this.q('h2').textContent=({all:'All letters',sealed:'Sealed',opened:'Opened'})[this.filter];
 this.q('.empty').textContent=items.length?'':this.filter==='all'?'Your inbox is empty.':'No '+this.filter+' letters.';
 const old=new Map([...grid.children].map(b=>[b.letter,b]));
 [...grid.children].forEach(b=>{if(!items.includes(b.letter))b.remove()});
 items.forEach((n,i)=>{
 const index=this.data.indexOf(n);
 let b=old.get(n);
 if(!b){
 b=document.createElement('button');const c=document.createElement('canvas');b.className='tile';b.letter=n;
 if(!animate)b.style.animation='none';
 b.style.animationDelay=Math.min(i*26,220)+'ms';c.width=540;c.height=443;b.append(c);
 grid.insertBefore(b,grid.children[i]||null);
 b.onclick=()=>{
 if(index!==this.current||this.pending)this.show(index,Math.sign(index-this.current));
 if(this.viewer.getBoundingClientRect().top<0)this.viewer.scrollIntoView({block:'start',behavior:reduced()?'instant':'smooth'})
 };
 }
 if(b.state!==!!n.opened){
 b.state=!!n.opened;draw(b.firstChild,n,this.recipient);
 b.setAttribute('aria-label',n.opened?'Opened letter from '+(n.sender||'Anonymous'):'Sealed letter '+(index+1))
 }
 b.setAttribute('aria-current',index===this.current)
 })
 }
 async show(i,direction=0,waiting=false){
 const token=++this.generation,n=this.data[i],wasOpen=!!n.opened;
 this.pending=waiting;this.current=i;this.file=null;
 this.render(false);
 this.q('.nav span').textContent=(i+1)+' / '+this.data.length;
 this.shadowRoot.querySelectorAll('.nav button,.peek').forEach(b=>b.hidden=this.data.length<2);
 this.q('.share').disabled=this.q('.save').disabled=true;
 this.q('.hint').textContent='';this.canvas.setAttribute('aria-label','Opening letter');
 const plan=layout(this.canvas.getContext('2d'),n);
 if(direction){
 await glide(this.canvas,[{opacity:1,transform:'none'},{opacity:0,transform:'translateX('+(-direction*25)+'%) rotate('+(-direction*3)+'deg)'}],125);
 if(token!==this.generation)return;
 glide(this.canvas,[{opacity:0,transform:'translateX('+(direction*26)+'%) rotate('+(direction*3)+'deg)'},{opacity:1,transform:'none'}],330)
 }
 const height=Math.max(960,plan.rise+595);
 this.q('.stage').style.backgroundColor=themes[n.theme]?.[0]||themes[0][0];
 this.canvas.style.setProperty('--height',height);
 this.canvas.style.setProperty('--width',Math.min(540,465*1080/height)+'px');
 for(const d of [-1,1]){
 const el=this.q(d===1?'.next canvas':'.prev canvas');
 draw(el,this.data[(i+d+this.data.length)%this.data.length],this.recipient);
 if(direction)glide(el,[{opacity:.1,translate:direction*25+'px'},{opacity:1,translate:'0px'}],370)
 }
 if(waiting){
 draw(this.canvas,n,this.recipient,true,0,false,plan);this.canvas.setAttribute('aria-label','Sealed letter');
 this.q('.hint').textContent='Tap the envelope to open your first letter.';return
 }
 const start=performance.now(),duration=matchMedia('(prefers-reduced-motion: reduce)').matches?0:wasOpen?480:880;
 const frame=now=>{
 if(token!==this.generation)return;
 const p=duration?Math.min(1,Math.max(0,(now-start)/duration)):1;
 draw(this.canvas,n,this.recipient,true,p*p*(3-2*p),wasOpen,plan);
 if(p<1){requestAnimationFrame(frame);return}
 this.canvas.setAttribute('aria-label',n.text+' — '+(n.sender||'Anonymous'));
 if(!wasOpen){n.opened=true;this.render(false);this.dispatchEvent(new CustomEvent('letter-opened',{detail:{id:n.id},bubbles:true}))}
 const story=document.createElement('canvas');
 story.width=1080;story.height=1920;
 draw(story,n,this.recipient,true,1,true,plan,true);
 story.toBlob(blob=>{
 if(token!==this.generation)return;
 if(!blob){this.q('.hint').textContent='Could not prepare PNG.';return}
 this.file=new File([blob],'StillPost-letter-'+(i+1)+'.png',{type:'image/png'});
 this.q('.share').disabled=this.q('.save').disabled=false;
 this.q('.hint').textContent=''
 },'image/png')
 };
 frame(start)
 }
 download(){
 if(!this.file)return;
 const a=document.createElement('a');a.download=this.file.name;a.href=URL.createObjectURL(this.file);a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),30000);
 this.q('.hint').textContent='PNG prepared · 1080 × 1920'
 }
}
customElements.define('postmark-inbox',PostmarkInbox);
})();
