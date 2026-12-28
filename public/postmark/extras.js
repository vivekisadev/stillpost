(()=>{
const art=new Image();art.src=new URL('stationery.png',document.currentScript.src).href;
const crops=[[462,137,241,196],[713,136,239,197],[951,136,239,197],[460,332,245,181],[711,333,246,186],[958,336,250,182]];
function paint(ctx,i,x,y,w){
 const [a,b,c,d]=crops[i%6];
 const corners=[[[6,38],[218,11],[231,158],[21,178]],[[0,33],[212,10],[226,158],[22,184]],[[9,29],[226,20],[224,172],[7,177]],[[5,16],[219,0],[230,146],[16,165]],[[1,17],[211,1],[225,143],[14,163]],[[0,5],[209,9],[206,155],[0,151]]];
 ctx.save();ctx.translate(x,y);ctx.scale(w/c,w/c);ctx.beginPath();
 for(const point of corners[i%6])ctx.lineTo(...point);
 ctx.closePath();ctx.fillStyle='#fbf8f1';ctx.shadowColor='#4b2c1840';ctx.shadowBlur=w*.035;ctx.shadowOffsetY=w*.035;ctx.fill();ctx.clip();
 ctx.filter='brightness(1.07) saturate(1.08)';ctx.drawImage(art,a,b,c,d,0,0,c,d);ctx.filter='none';ctx.restore()
}
window.paintCover=async(canvas,i)=>{
 await art.decode();const ctx=canvas.getContext('2d');ctx.clearRect(0,0,canvas.width,canvas.height);paint(ctx,i,0,0,canvas.width);
};
const styles=`
:host{display:block;color:#54292a;font:14px/1.45 Arial,sans-serif;--wine:#771a28}
*{box-sizing:border-box}
button,input,select{font:inherit;color:inherit}
button{border:0;background:transparent;cursor:pointer;padding:7px 10px;border-radius:6px}
button:hover{background:#8112220b}
button:disabled{opacity:.5;cursor:default}
h2{font:italic 34px Georgia;margin:0;color:var(--wine)}
p{margin:10px 0}
small,.meta{color:#785e51;font-size:13px}
.row{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:22px 0}
.grid canvas{width:100%;animation:arrive .65s backwards;transition:transform .3s}
.grid canvas:hover{transform:rotate(-4deg) translateY(-4px)}
@keyframes arrive{from{transform:translateY(-28px) rotate(8deg);opacity:0}}
time{font-variant-numeric:tabular-nums;color:var(--wine)}
.prompt{border-block:1px dashed #b5a28e;padding:17px 0;margin-top:22px}
.prompt .row{flex-wrap:nowrap;align-items:center;gap:12px}
.quote{font:italic 19px/1.35 Georgia;flex:1;min-width:0;overflow-wrap:break-word}
.prompt button{font-size:22px;border:1px solid #bca48f;border-radius:50%;line-height:1;width:40px;height:40px;flex-shrink:0}
.primary,[aria-pressed=true]{background:var(--wine);color:white;padding:12px 18px}
.primary:hover,[aria-pressed=true]:hover{background:#55131b}
input,select{width:100%;border:1px solid #cbb8a4;background:#fffcf6;border-radius:6px;padding:12px;margin:6px 0 16px;font-size:16px}
label{display:block}
.invite{display:grid;grid-template-columns:minmax(220px,330px) minmax(260px,400px);align-items:center;justify-content:center;gap:7vw}
.invite canvas{width:100%;box-shadow:0 12px 30px #5e392a26;transform:rotate(-2deg)}
.list{max-height:380px;overflow:auto;margin:16px 0}
.item{display:flex;border-bottom:1px solid #d9c8b5;padding:9px 0;align-items:center}
.item button:first-child{text-align:left;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font:italic 19px Georgia}
.star{font-size:23px;color:#93332b}
.swatches{display:flex;align-items:center;gap:10px;margin:8px 0 18px}
.swatch{width:30px;height:30px;border-radius:50%;padding:0;border:1px solid #603b2533;background:var(--c)}
.swatch[aria-pressed=true]{outline:2px solid var(--wine);outline-offset:3px;background:var(--c)}
@media(max-width:700px){.invite{grid-template-columns:1fr}.invite canvas{width:60%;margin:auto}.grid{grid-template-columns:1fr 1fr}h2{font-size:28px}.quote{font-size:19px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;
class Part extends HTMLElement{
 constructor(){super();this.attachShadow({mode:'open'})}
 html(s){this.shadowRoot.innerHTML='<style>'+styles+'</style>'+s}
 q(s){return this.shadowRoot.querySelector(s)}
}
class Wall extends Part{
 connectedCallback(){
 this.html('<div class="row"><h2></h2><time></time></div><div class="grid"></div><small></small>');
 this.render();this.tick();this.timer=setInterval(()=>this.tick(),1000)
 }
 disconnectedCallback(){clearInterval(this.timer)}
 tick(){
 const left=Math.ceil((Date.parse(this.getAttribute('until'))-Date.now())/1000);
 this.q('time').textContent=!Number.isFinite(left)?'':left<=0?'Closed':'Closes in '+[Math.floor(left/3600),Math.floor(left/60)%60,left%60].map(n=>String(n).padStart(2,'0')).join(':')
 }
 set count(n){if(this.isConnected)this.tick();this.total=Math.max(0,Math.floor(Number(n)||0));if(this.isConnected)this.render()}
 set themes(arr){this._themes=Array.isArray(arr)?arr:null;if(this.isConnected)this.render()}
 render(){
 const n=this.total||0;
 const limit=this.hasAttribute('show-all')?n:12;
 this.q('h2').textContent=n?n+' sealed '+(n===1?'letter':'letters'):'Be the first to write';
 const grid=this.q('.grid');grid.replaceChildren();
 this.q('small').textContent=(this.hasAttribute('sample')?'Preview includes 6 sample envelopes. ':'')+(!this.hasAttribute('show-all')&&n>12?'Showing 12 covers. ':'')+'Only the recipient can open letters after closing.';
 for(let i=0;i<Math.min(n,limit);i++){
 const themeIdx=this._themes&&typeof this._themes[i]==='number'?this._themes[i]:i;
 const c=document.createElement('canvas');c.width=480;c.height=395;c.style.animationDelay=i*45+'ms';grid.append(c);
 art.decode().then(()=>paint(c.getContext('2d'),themeIdx,0,0,480))
 }
 }
}
class Ideas extends Part{
 connectedCallback(){
 const ideas=['What’s a tiny moment with me you still remember?','When did I make a hard day easier?','Which song reminds you of us, and why?','What was your first impression of me?','What should we do together again?','What’s something you’ve always wanted to tell me?'];
 this.html('<div class="prompt"><small>Need a starting point?</small><div class="row"><div class="quote" aria-live="polite"></div><button aria-label="Another prompt">↻</button></div></div>');
 let i=0;const next=()=>{this.q('.quote').textContent=ideas[i++%ideas.length]};next();this.q('button').onclick=next
 }
}
class Draft extends Part{
 connectedCallback(){
 this.html('<div class="row"><small role="status">Drafts stay in this tab</small><button>Clear draft</button></div>');
 const writer=document.getElementById(this.getAttribute('for')),id=this.getAttribute('link-id');
 if(!writer||!id)return;
 const key='postmark:draft:'+id,info=this.q('small');
 const clear=()=>{try{sessionStorage.removeItem(key)}catch{}};
 const attach=()=>{
 const paper=writer.paper;if(!paper)return;
 try{const old=JSON.parse(sessionStorage.getItem(key));if(old&&old.expires>Date.now()){
 paper.value=old.text;paper.oninput();if(typeof old.theme==='number')writer.theme(old.theme);info.textContent='Draft restored in this tab'
 }else clear()}catch{}
 const save=()=>{try{
 if(!paper.value){clear();info.textContent='Drafts stay in this tab';return}
 sessionStorage.setItem(key,JSON.stringify({text:paper.value,theme:writer.color,expires:Date.now()+86400000}));info.textContent='Draft saved in this tab'
 }catch{info.textContent='Draft storage unavailable'}};
 paper.addEventListener('input',save);
 writer.shadowRoot.querySelectorAll('.color').forEach(el=>el.addEventListener('click',save));
 this.q('button').onclick=()=>{if(writer.busy)return;paper.value='';paper.oninput();save();paper.focus()};
 };
 attach();writer.addEventListener('ready',()=>{this.hidden=false;attach()});
 writer.addEventListener('sent',()=>{clear();this.hidden=true})
 }
}
class Archive extends Part{
 connectedCallback(){
 this.html('<div class="row"><h2>Letter box</h2><button class="filter" aria-pressed="false">★ Favourites</button></div><p><input type="search" placeholder="Search your letters" aria-label="Search letters"></p><small></small><div class="list"></div>');
 this.q('input').oninput=()=>this.refresh();
 this.q('.filter').onclick=e=>{this.only=!this.only;e.currentTarget.setAttribute('aria-pressed',!!this.only);this.refresh()};
 this.refresh()
 }
 set notes(list){this.items=list;if(this.isConnected)this.refresh()}
 refresh(){
 const term=this.q('input').value.trim().toLowerCase(),list=this.q('.list');list.replaceChildren();
 const items=(this.items||[]).filter(n=>(!this.only||n.star)&&n.text.toLowerCase().includes(term));
 this.q('small').textContent=items.length?items.length+' letters · Select a line to read it':'No matching letters';
 for(const note of items){
 const row=document.createElement('div');row.className='item';
 const read=document.createElement('button');read.textContent=note.text;
 read.onclick=()=>this.dispatchEvent(new CustomEvent('select-note',{detail:note}));
 const star=document.createElement('button');star.className='star';star.textContent=note.star?'★':'☆';star.setAttribute('aria-label',note.star?'Remove favourite':'Add favourite');
 star.onclick=()=>{note.star=!note.star;this.refresh();this.dispatchEvent(new CustomEvent('favourite',{detail:note}))};
 row.append(read,star);list.append(row)
 }
 }
}
class Invite extends Part{
 static get observedAttributes(){return ['public-url','recipient','default-question']}
 attributeChangedCallback(name,_,val){
  if(!this.isConnected)return;
  if(name==='public-url'){const u=this.q('[type=url]');if(u)u.value=val||''}
  if(name==='default-question'){const q=this.q('.qinput');if(q&&val){q.value=val;if(this._draw)this._draw()}}
  if(name==='recipient'&&this._draw)this._draw();
 }
 connectedCallback(){
 this.html(`<div class="invite"><canvas width="1080" height="1920" aria-label="Story preview"></canvas><section><h2>Invite a letter</h2><p>Choose a question, save your Story and add the public link as a sticker.</p>
 <label>Question
  <select class="qpick" aria-label="Choose a preset question">
   <option value="">Choose a question (or write your own below)…</option>
   <option>What’s one memory of us you’d keep forever?</option>
   <option>Tell me one thing from our year</option>
   <option>When did I make a hard day easier?</option>
   <option>What’s something you’ve always wanted to tell me?</option>
   <option>One wish for my next year</option>
  </select>
  <input class="qinput" maxlength="68" value="What’s one memory of us you’d keep forever?">
 </label>
 <span class="meta">Stationery</span>
 <div class="swatches" role="group" aria-label="Choose stationery">
  <button type="button" class="swatch" data-i="0" title="Sky" aria-label="Sky" aria-pressed="true" style="--c:#aac4d7"></button>
  <button type="button" class="swatch" data-i="1" title="Butter" aria-label="Butter" aria-pressed="false" style="--c:#f3d9a2"></button>
  <button type="button" class="swatch" data-i="2" title="Rose" aria-label="Rose" aria-pressed="false" style="--c:#eebaaa"></button>
  <button type="button" class="swatch" data-i="3" title="Sage" aria-label="Sage" aria-pressed="false" style="--c:#bdc8ac"></button>
 </div>
 <label>Public link<input type="url" placeholder="https://your.site/your-link"></label>
 <p class="meta">Copy this link, then click Share to post the Story PNG to your socials and attach the link.</p>
 <div class="row"><button class="copy">Copy link</button><button class="primary" disabled>Share Story PNG</button></div><p role="status">1080 × 1920 · Shares the Story PNG image.</p></section></div>`);
 const canvas=this.q('canvas'),ctx=canvas.getContext('2d'),url=this.q('[type=url]'),status=this.q('[role=status]'),dq=this.getAttribute('default-question');
 if(dq)this.q('.qinput').value=dq;
 url.value=this.getAttribute('public-url')||'';
 const copyBtn=this.q('.copy');
 copyBtn.onclick=async()=>{
  const raw=(url.value||'').trim();
  if(!raw){status.textContent='Create your letterbox first to get your public link.';url.focus();return}
  let target=raw;
  if(raw.startsWith('/')){target=window.location.origin+raw;url.value=target}
  try{
   if(navigator.clipboard&&navigator.clipboard.writeText){
    await navigator.clipboard.writeText(target);
   }else{
    url.select();url.setSelectionRange(0,99999);document.execCommand('copy');
   }
   status.textContent='Public link copied!';
   const prev=copyBtn.textContent;copyBtn.textContent='Copied!';
   setTimeout(()=>{copyBtn.textContent=prev},1800);
  }catch{
   url.select();url.setSelectionRange(0,99999);
   try{document.execCommand('copy');status.textContent='Public link copied!'}
   catch{status.textContent='Link selected. Use Copy on your device.'}
  }
 };
 this.q('.primary').onclick=async()=>{
 try{
  const blob=await new Promise(res=>canvas.toBlob(res,'image/png'));
  if(blob&&navigator.share){
   const file=new File([blob],'Stillpost-Story.png',{type:'image/png'});
   if(navigator.canShare&&navigator.canShare({files:[file]})){
    await navigator.share({files:[file],title:'Stillpost'});
    status.textContent='Story PNG shared.';
    return;
   }
  }
  const a=document.createElement('a');a.href=canvas.toDataURL('image/png');a.download='Stillpost-Story.png';a.click();
  status.textContent='Story PNG downloaded.'
 }catch(e){
  if(e&&e.name==='AbortError')return;
  status.textContent='Could not share Story PNG. Try Copy link.'
 }
 };
 let selectedTheme=0;
 this.dataset.theme='0';
 const draw=()=>{
 const i=selectedTheme;
 ctx.fillStyle=['#e6edf0','#faf0d9','#f6e6de','#e8ecdf'][i];ctx.fillRect(0,0,1080,1920);
 ctx.strokeStyle='#9d8068';ctx.lineWidth=2;ctx.strokeRect(46,46,988,1828);
 ctx.textAlign='center';ctx.fillStyle='#741c2a';ctx.font='bold italic 65px Georgia';
 const who=(this.getAttribute('recipient')||'').trim();
 ctx.fillText('Stillpost',540,who?225:256);
 if(who){ctx.fillStyle='#54292a';ctx.font='italic 46px Georgia';ctx.fillText('For '+who,540,295)}
 ctx.fillStyle='#741c2a';ctx.font='italic 78px Georgia';
 const phrase=this.q('.qinput').value.trim()||'Leave me a letter';
 const lines=[];let line='';
 for(const word of phrase.split(/\s+/)){
 const next=(line+' '+word).trim();
 if(line&&ctx.measureText(next).width>860){lines.push(line);line=word}else line=next
 }
 lines.push(line);
 lines.forEach((l,j)=>ctx.fillText(l,540,558+(j-(lines.length-1)/2)*95,860));
 ctx.save();paint(ctx,i,166,790,748);ctx.restore();
 ctx.font='italic 52px Georgia';ctx.fillText('I’ll open it in 24 hours.',540,1500);
 ctx.font='30px Arial';ctx.fillText('ONLY I CAN READ YOUR LETTER',540,1578);
 this.q('.primary').disabled=false
 };
 this._draw=draw;
 this.shadowRoot.querySelectorAll('.swatch').forEach(btn=>btn.onclick=()=>{
  selectedTheme=Number(btn.dataset.i)||0;
  this.dataset.theme=String(selectedTheme);
  this.shadowRoot.querySelectorAll('.swatch').forEach(b=>b.setAttribute('aria-pressed',b===btn));
  draw();
 });
 art.decode().then(()=>{
  draw();
  const qin=this.q('.qinput'),qpick=this.q('.qpick');
  qin.oninput=draw;
  if(qpick)qpick.onchange=()=>{if(qpick.value){qin.value=qpick.value;draw()}};
 })
 }
}
for(const [name,part] of Object.entries({wall:Wall,ideas:Ideas,draft:Draft,archive:Archive,invite:Invite}))customElements.define('postmark-'+name,part);
})();
