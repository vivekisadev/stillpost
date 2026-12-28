(()=>{
const url=document.currentScript.src;
const asset=name=>new URL(name,url).href;
const font=new FontFace('PostPen','url('+asset('Caveat_400Regular.ttf')+')');
document.fonts.add(font);font.load();
const themes=[
 ['Sky','#b1cad9','20.9% 74%'],['Butter','#f4dba3','48.2% 74%'],
 ['Rose','#e9b8a9','74.8% 74%'],['Sage','#bfcaac','59% 16%']
];
const noise='<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180"><filter id="p"><feTurbulence type="fractalNoise" baseFrequency=".64" numOctaves="4" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(#p)" opacity=".18"/></svg>';
async function motion(el,frames,ms){
 const a=el.animate(frames,{duration:matchMedia('(prefers-reduced-motion: reduce)').matches?1:ms,easing:'cubic-bezier(0.22, 1, 0.36, 1)',fill:'forwards'});
 await a.finished;
 Object.assign(el.style,frames.at(-1));a.cancel();
}
const move=(el,ms,...values)=>motion(el,values.map(transform=>({transform})),ms);
const insert='translateY(44%) scale(.92,.45)';
const center='translateY(-20%)';
const open='rotateX(180deg)';
const flat='rotateX(0deg)';
class PostmarkBase extends HTMLElement{
 constructor(){super();this.attachShadow({mode:'open'});this.index=0}
 get reader(){return this.localName==='postmark-reader'}
 $(s){return this.shadowRoot.querySelector(s)}
 connectedCallback(){this.render()}
 set notes(items){this.items=items;this.index=0;if(this.isConnected)this.render()}
 render(){
 const reading=this.reader;
 const note=this.items?.[this.index];
 this.shadowRoot.innerHTML='<link rel="stylesheet" href="'+asset('postmark.css')+'">';
 if(reading&&!note){this.shadowRoot.innerHTML+='<p class="status">No letters to open yet.</p>';return}
 this.shadowRoot.innerHTML+=`
 <div class="stage">
 <div class="scene ${reading?'closed':''}">
 <div class="env"><div class="back"></div><div class="flap"><div class="stamp"></div><svg class="cancel" viewBox="0 0 100 55" fill="none" stroke="#604632"><circle cx="28" cy="27" r="24"/><circle cx="28" cy="27" r="20"/><path d="M18 28l18 -7 -9 13 -2 -6z" fill="#604632"/><path d="M45 20q12 -6 26 0t28 0M45 25q12 -6 26 0t28 0M45 30q12 -6 26 0t28 0M45 35q12 -6 26 0t28 0"/></svg></div>
 <div class="sheet">
 <div class="sprig"></div><div class="stamp"></div>
 <svg class="cancel" viewBox="0 0 100 55" fill="none" stroke="#604632"><circle cx="28" cy="27" r="24"/><circle cx="28" cy="27" r="20"/><path d="M18 28l18 -7 -9 13 -2 -6z" fill="#604632"/><path d="M45 20q12 -6 26 0t28 0M45 25q12 -6 26 0t28 0M45 30q12 -6 26 0t28 0M45 35q12 -6 26 0t28 0"/></svg>
 <div class="to"></div>
 <textarea class="words" aria-label="Letter" maxlength="600" placeholder="Write your heart out…" ${reading?'readonly':''}></textarea>
 <span class="count"></span></div>
 <div class="front"><div class="wing"></div><div class="fold"><div class="lip"></div></div>${reading?'':'<div class="sig-wrap"><span>From</span><input class="sig" type="text" maxlength="40" placeholder="Your name (required)" aria-label="Your name" required></div>'}</div>
 <div class="wax"><span><svg width="56%" height="56%" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.9 1.6a1.4 1.4 0 0 0-1.5-.25L1.9 9.55a1.4 1.4 0 0 0 .06 2.6l5.4 2.05 9.8-8.1c.35-.28.82.18.54.54l-7.95 9.95 4.4 5.95a1.4 1.4 0 0 0 2.42-.3l6.58-19.2a1.4 1.4 0 0 0-.25-1.44Z"/><path d="M7.6 15.8v4.6a1.1 1.1 0 0 0 1.95.7l2.2-2.65-4.15-2.65Z"/></svg></span></div></div></div>
 <div class="controls ${reading?'read':''}"></div><div class="status" role="status"></div></div>`;
 const stage=this.$('.stage'),link=this.shadowRoot.querySelector('link');
 if(link)link.addEventListener('load',()=>this.fitSheet());
 this.shadowRoot.querySelectorAll('.sprig,.stamp').forEach(el=>el.style.setProperty('background-image','url("'+asset('stationery.png')+'")'));
 stage.style.setProperty('--grain','url("data:image/svg+xml,'+encodeURIComponent(noise)+'")');
 const name=this.getAttribute('recipient')||'Vivek';
 this.$('.to').textContent='Dear '+name+',';
 this.$('.wax span').setAttribute('aria-hidden','true');
 this.paper=this.$('.words');this.sig=this.$('.sig');this.controls=this.$('.controls');this.status=this.$('.status');
 this.env=this.$('.env');this.flap=this.$('.flap');this.sheet=this.$('.sheet');this.wax=this.$('.wax');
 if(reading){
 this.theme(note.theme);this.paper.value=note.text;this.paper.scrollTop=0;
 this.controls.innerHTML='<button class="primary">Open letter</button>';
 this.$('button').onclick=()=>this.reveal();
 this.status.textContent='Only you can read these letters.';
 requestAnimationFrame(()=>this.fitSheet());
 }else{
 this.controls.innerHTML='<div class="colors" role="group" aria-label="Envelope colour">'+themes.map(([n,c])=>'<button class="color" title="'+n+'" aria-label="'+n+'" style="--stock:'+c+'"></button>').join('')+'</div><button class="primary">Seal &amp; sign ↗</button>';
 this.shadowRoot.querySelectorAll('.color').forEach((b,i)=>b.onclick=()=>this.theme(i));
 const initTheme=Number(this.getAttribute('theme'));
 this.theme(Number.isFinite(initTheme)?initTheme:0);
 this.paper.oninput=()=>{this.$('.count').textContent=this.paper.value.length+' / 600';this.$('.primary').disabled=!this.paper.value.trim();this.fitSheet()};
 this.paper.oninput();this.$('.primary').onclick=()=>this.sealAndSign();
 this.status.textContent='Only '+name+' can read this when the 24-hour window closes.';
 }
 }
 fitSheet(){
 if(!this.paper||!this.sheet)return;
 const stage=this.$('.stage'),to=this.$('.to'),count=this.$('.count');
 this.sheet.style.top='';this.paper.style.top='';this.paper.style.height='';
 if(to)to.style.top='';if(count)count.style.top='';if(stage)stage.style.paddingTop='';
 const baseWordsTop=this.paper.offsetTop,baseToTop=to?to.offsetTop:0,baseH=this.paper.clientHeight;
 const extra=Math.min(280,Math.max(0,this.paper.scrollHeight-baseH));
 if(extra>0){
  this.sheet.style.top=`calc(2% - ${extra}px)`;
  if(to)to.style.top=baseToTop+'px';
  this.paper.style.top=baseWordsTop+'px';
  this.paper.style.height=(baseH+extra)+'px';
  if(count)count.style.top=(baseWordsTop+baseH+extra+4)+'px';
  if(stage)stage.style.paddingTop=extra+'px';
 }
 }
 theme(i=0){
 this.color=themes[i]?Number(i):0;
 const [,stock,pos]=themes[this.color];
 this.$('.scene').style.setProperty('--stock',stock);
 this.shadowRoot.querySelectorAll('.stamp').forEach(el=>el.style.setProperty('--pos',pos));
 this.shadowRoot.querySelectorAll('.color').forEach((b,j)=>b.setAttribute('aria-pressed',j===this.color));
 }
 async closeLetter(){
 const stage=this.$('.stage'),to=this.$('.to'),count=this.$('.count');
 const curTop=this.sheet.style.top||'2%';
 this.sheet.style.top='2%';this.sheet.style.overflow='hidden';
 this.paper.style.top='';this.paper.style.height='';
 if(to)to.style.top='';if(count)count.style.top='';if(stage)stage.style.paddingTop='';
 await motion(this.sheet,[
  {top:curTop,transform:'rotate(-1deg)',opacity:1},
  {top:'2%',transform:'translateY(-5%) rotate(1deg)',opacity:1},
  {top:'2%',transform:insert,opacity:0}
 ],640);
 this.sheet.style.visibility='hidden';this.sheet.style.overflow='';this.sheet.style.opacity='';
 await move(this.flap,260,open,'rotateX(90deg)');
 this.flap.style.zIndex=5;
 await Promise.all([move(this.flap,380,'rotateX(90deg)',flat),move(this.env,440,'none',center)]);
 this.$('.scene').classList.add('closed');
 await motion(this.wax,[{opacity:0,transform:'scale(1.8)'},{opacity:1,transform:'scale(.88)'},{opacity:1,transform:'scale(1)'}],350);
 }
 async sealAndSign(){
 if(!this.paper.value.trim()||this.busy)return;
 this.busy=true;this.controls.inert=true;this.paper.readOnly=true;
 this.status.textContent='Sealing your letter…';
 await this.closeLetter();
 this.$('.scene').classList.add('sealed');
 this.status.textContent='Sign your name on the envelope to send.';
 this.controls.innerHTML='<button class="primary" disabled>Send letter ↗</button>';
 const btn=this.$('.primary');
 this.sig.oninput=()=>{btn.disabled=!this.sig.value.trim()};
 btn.disabled=!this.sig.value.trim();
 btn.onclick=()=>this.send();
 this.controls.inert=false;this.busy=false;
 this.sig.focus();
 }
 async send(){
 if(!this.paper.value.trim()||!this.sig?.value.trim()||this.busy)return;
 this.busy=true;this.controls.inert=true;this.sig.readOnly=true;
 this.status.textContent='Sending your letter…';
 try{
 if(!this.onSend)throw Error('Missing submit handler');
 await this.onSend({text:this.paper.value,signature:this.sig.value.trim(),theme:this.color});
 await move(this.env,600,center,'translate(-5%,-16%) rotate(-4deg)','translate(115%,-65%) rotate(14deg) scale(.52)');
 this.env.style.visibility='hidden';
 const scene=this.$('.scene');
 const h=scene.offsetHeight;
 scene.style.overflow='hidden';
 await motion(scene,[{height:h+'px',opacity:1},{height:'0px',opacity:0}],420);
 scene.style.display='none';
 this.status.textContent='Your letter is sealed.';
 this.controls.classList.add('read');
 this.controls.innerHTML='<button class="primary">Write another</button>';
 this.$('button').onclick=()=>this.render();
 this.dispatchEvent(new CustomEvent('sent',{bubbles:true}));
 }catch(e){
 this.$('.scene').classList.remove('sealed');
 await this.openLetter();this.paper.readOnly=false;if(this.sig)this.sig.readOnly=false;
 this.status.textContent='Could not confirm delivery. Your draft is still here.';
 }finally{this.busy=false;this.controls.inert=false}
 }
 async openLetter(){
 await motion(this.wax,[{opacity:1,transform:'scale(1)'},{opacity:0,transform:'translateY(-30%) rotate(-20deg) scale(1.35)'}],270);
 await move(this.flap,280,flat,'rotateX(90deg)');
 this.flap.style.zIndex=1;
 await Promise.all([move(this.flap,340,'rotateX(90deg)',open),move(this.env,400,center,'none')]);
 this.sheet.style.visibility='visible';
 this.fitSheet();
 await move(this.sheet,660,insert,'translateY(-3%) rotate(-2deg)','rotate(-1deg)');
 }
 async reveal(){
 this.controls.inert=true;await this.openLetter();this.nav();
 this.dispatchEvent(new CustomEvent('opened',{detail:{index:this.index},bubbles:true}));
 }
 nav(){
 this.controls.innerHTML='<button aria-label="Previous letter">←</button><span aria-live="polite">'+(this.index+1)+' / '+this.items.length+'</span><button aria-label="Next letter">→</button>';
 this.controls.inert=false;
 this.controls.querySelectorAll('button').forEach((b,i)=>{b.disabled=this.items.length===1;b.onclick=()=>this.turn(i?1:-1)});
 }
 async turn(d){
 this.controls.inert=true;
 await move(this.sheet,380,'rotate(-1deg)',insert);
 this.sheet.style.visibility='hidden';
 await motion(this.env,[{opacity:1,transform:'none'},{opacity:0,transform:'translateX('+(-d*65)+'%) rotate('+(-d*8)+'deg)'}],310);
 this.index=(this.index+d+this.items.length)%this.items.length;
 const item=this.items[this.index];this.theme(item.theme);this.paper.value=item.text;this.paper.scrollTop=0;this.fitSheet();
 await motion(this.env,[{opacity:0,transform:'translateX('+(d*65)+'%) rotate('+(d*8)+'deg)'},{opacity:1,transform:'none'}],340);
 this.sheet.style.visibility='visible';await move(this.sheet,460,insert,'rotate(-1deg)');this.nav();
 this.dispatchEvent(new CustomEvent('turn',{detail:{index:this.index},bubbles:true}));
 }
}
customElements.define('postmark-writer',class extends PostmarkBase{});
customElements.define('postmark-reader',class extends PostmarkBase{});
})();
