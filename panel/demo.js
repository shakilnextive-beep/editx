// What the buttons do on the web page's EditX (the look itself is made by build/guide/make-panel.js). Our own small demo: no plugin code.
{
const $=id=>document.getElementById(id),qa=(s,r=document)=>[...r.querySelectorAll(s)],tool=document.body.dataset.tool;
let S=null;try{let w=window;for(let i=0;i<4&&!S;i++){S=w.EDX;w=w.parent;}}catch(e){}
if(!S)S=new Proxy({fr:document.createElement('div'),demo:'../demo/',calm:true},{get:(o,k)=>k in o?o[k]:()=>document.createElement('div')});
const D='../demo/',say=t=>S.say(t),on=(l,x)=>l.forEach(e=>e.classList.toggle('on',e===x)),el=(t,c,h)=>S.el(t,c,h);
const PAGE={'Home':'home','Smart Editor':'smartcut','Text Presets':'text','Auto Captions':'subtitle','Transitions':'transition','Voice Enhancer':'voice','Music & SFX':'sound','Silence Cut':'silent','Graph':'graph','Motion Tracker':'track','Animations':'animate','Color Presets':'lut','Visual Effects':'fx','Sequence Library':'clips','EditX Downloader':'edxbrowser'};

/* the saved looks: every tab of a page is one of them */
const tpl={};qa('template').forEach(t=>{tpl[t.dataset.state]=t;t.remove();});qa('body>script').forEach(s=>s.remove());
let state=document.body.dataset.state;
const pics=()=>qa('canvas[data-pic]').forEach(c=>{const i=new Image;i.onload=()=>{if(!c.dataset.own)c.getContext('2d').drawImage(i,0,0,c.width,c.height);};i.src='media/'+c.dataset.pic;});
function go(n){const t=tpl[n];if(!t)return;state=n;const y=scrollY;document.body.replaceChildren(t.content.cloneNode(true));document.body.className=t.dataset.cls;document.body.dataset.state=n;scrollTo(0,y);pics();qa('input[type=range]').forEach(fill);T.init&&T.init();}

/* sliders: the number beside each one follows, like in the plugin */
const cap=s=>s[0].toUpperCase()+s.slice(1),UNIT={th:' dB',min:' s',pad:' s'};
const numOf=r=>r.dataset.k&&$('v_'+r.dataset.k)||r.id&&($(r.id+'V')||$('v'+cap(r.id))||$({th:'tv',min:'mv',pad:'pv'}[r.id]))||r.parentNode.querySelector('.val,.v,.num,.tc');
const fill=r=>{if(r.style.getPropertyValue('--v'))r.style.setProperty('--v',(r.value-r.min)/(r.max-r.min)*100+'%');};
addEventListener('input',e=>{const r=e.target;if(r.type==='range'){fill(r);const n=numOf(r);if(n){const u=UNIT[r.id]||(/[^\d.\-]*$/.exec(n.textContent)||[''])[0],d=(r.step.split('.')[1]||'').length;n.textContent=r.id==='ceBox'?(+r.value?r.value+'%':'Off'):(r.id==='pad'?(+r.value).toFixed(2):(+r.value).toFixed(d))+(r.id==='len'?' frame':r.id==='ceBox'?'%':u);}}T.input&&T.input(r);});
addEventListener('change',e=>T.change&&T.change(e.target));

/* choices, switches and cards */
const MULTI='.multi,#follow,#sKeep,#lLock',PICK='.seg>*,.mode>*,.kind>*,.tabs>*,.cats>*,.chips>*,.top>.chip,#src>*,.q>*,.sb-sz>*,.sb-fps>*,.sb-res>*,.steps>*,#colors>span,#tcolors>span,#ceTcol>div,#ceHcol>div,#cols>span,.bottom>.tab,.tiles>.tile[data-site]';
addEventListener('click',e=>{
 S.touch();const t=e.target;if(!(t instanceof Element))return;if(t.closest('a'))e.preventDefault();
 const p=t.closest(PICK);
 if(p&&!p.matches('input,.search')){const box=p.parentNode;if(box.matches(MULTI))p.classList.toggle('on');else on([...box.children].filter(x=>x.matches(PICK)&&!x.matches('input')||x===p),p);}
 const sw=t.closest('.li,.chk,.sw');if(sw&&!sw.matches('.lock')&&!t.closest('.sub')&&sw.matches('.li,.chk,span.sw')&&!sw.closest('#colors,#tcolors'))sw.classList.toggle('on');
 const st=t.closest('.fav,.star,.s-star');if(st&&/[☆★]/.test(st.textContent)&&st.textContent.trim().length===1){st.textContent=st.textContent.trim()==='☆'?'★':'☆';if(st.closest('.card,.pre,.s-row')){e.stopPropagation();return;}}
 T.click&&T.click(t,p,e);
});
addEventListener('submit',e=>{e.preventDefault();T.submit&&T.submit();});
addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('[data-key]')){e.target.click();}});

/* a bar that fills, then calls back */
function progress(ms,step,end){if(S.calm)ms=Math.min(ms,300);const t0=performance.now(),id=setInterval(()=>{const k=Math.min(1,(performance.now()-t0)/ms);step(k);if(k===1){clearInterval(id);end();}},40);return id;}
const wave=(c,f,col)=>{const g=c.getContext('2d'),W=c.width,H=c.height;g.clearRect(0,0,W,H);g.fillStyle=col;for(let x=0;x<W;x+=3){const h=Math.max(1,f(x/W)*H*.46);g.fillRect(x,H/2-h,2,h*2);}};
const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();

/* text animations, by the names on the cards */
const seg=(s,by)=>{if(by==='l')return[s];if(by==='w')return s.split(/( )/).filter(x=>x!=='');const g=window.Intl&&Intl.Segmenter?[...new Intl.Segmenter('bn',{granularity:'grapheme'}).segment(s)].map(x=>x.segment):[...s],o=[];g.forEach(c=>o.length&&/\u09cd$/.test(o[o.length-1])?o[o.length-1]+=c:o.push(c));return o;};
const put=(e,s,by)=>{e.replaceChildren(...seg(s,by).map(x=>{const i=e.ownerDocument.createElement('span');i.textContent=x===' '?'\u00a0':x;return i;}));};
const how=n=>{const by=/Character|Typewriter|Flicker|Random|Chaotic|Tracking/.test(n)?'c':/Word|Bouncy|Flip/.test(n)?'w':'l';let k={opacity:0},ease='cubic-bezier(.2,.8,.2,1)';
 if(/Up|Rising/.test(n))k.transform='translateY(110%)';else if(/Down|Dropping/.test(n))k.transform='translateY(-110%)';else if(/Left/.test(n))k.transform='translateX(70%)';else if(/Right/.test(n))k.transform='translateX(-70%)';
 else if(/Blur/.test(n))k.filter='blur(12px)';else if(/Scale \(Out/.test(n))k.transform='scale(1.8)';else if(/Scale/.test(n))k.transform='scale(0)';else if(/Bouncy/.test(n)){k.transform='scale(0)';ease='cubic-bezier(.3,1.7,.5,1)';}else if(/Flip/.test(n))k.transform='perspective(300px) rotateX(90deg)';else if(/Tracking/.test(n)){k.transform='scaleX(.2)';if(/Elastic/.test(n))ease='cubic-bezier(.3,1.7,.5,1)';}else if(/Smooth Reveal/.test(n))k.clipPath='inset(0 100% 0 0)';
 return{by,ease,k:/Flicker/.test(n)?[{opacity:0},{opacity:1},{opacity:0},{opacity:1},{opacity:.2},{opacity:1}]:/Typewriter/.test(n)?[{opacity:0},{opacity:0,offset:.98},{opacity:1}]:[k,{transform:'none',opacity:1,filter:'none',clipPath:k.clipPath?'inset(0)':'none'}],mix:/Random|Chaotic/.test(n),type:/Typewriter/.test(n)};};
function playText(e,s,n){const h=how(n);put(e,s,h.by);if(/No Animation/.test(n))return;[...e.children].forEach((x,i)=>x.animate(h.k,{duration:h.type?60:650,delay:h.mix?Math.random()*550:i*(h.type?95:h.by==='c'?48:110),fill:'backwards',easing:h.ease}));}

/* moves for a whole clip */
const N={transform:'none',opacity:1,filter:'none',clipPath:'inset(0)'};
const MOVE={Fade:[{opacity:0},N],'Fade Up':[{opacity:0,transform:'translateY(40%)'},N],Slide:[{transform:'translateX(-110%)'},N],Pop:[{transform:'scale(0)'},{transform:'scale(1.15)',offset:.7},N],Bounce:[{transform:'translateY(-110%)'},{transform:'none',offset:.4},{transform:'translateY(-22%)',offset:.6},{transform:'none',offset:.78},{transform:'translateY(-6%)',offset:.88},N],Elastic:[{transform:'scale(0)'},{transform:'scale(1.3)',offset:.35},{transform:'scale(.88)',offset:.55},{transform:'scale(1.07)',offset:.75},N],'Zoom Out':[{transform:'scale(2.4)',opacity:0},N],'Blur In':[{filter:'blur(24px)',opacity:0},N],Wipe:[{clipPath:'inset(0 100% 0 0)'},N],'Spin In':[{transform:'rotate(-200deg) scale(0)'},N],
 Pulse:[N,{transform:'scale(1.12)'},N],Heartbeat:[N,{transform:'scale(1.16)',offset:.15},{transform:'none',offset:.3},{transform:'scale(1.12)',offset:.45},{transform:'none',offset:.6},N],Float:[N,{transform:'translateY(-9%)'},N],Swing:[{transform:'rotate(-7deg)'},{transform:'rotate(7deg)'},{transform:'rotate(-7deg)'}],Orbit:[{transform:'translate(5%,0)'},{transform:'translate(0,8%)'},{transform:'translate(-5%,0)'},{transform:'translate(0,-8%)'},{transform:'translate(5%,0)'}],Spin:[{transform:'rotate(0)'},{transform:'rotate(360deg)'}],Blink:[N,{opacity:.15},N]};
const WIG={Wiggle:[3,3],Wobble:[1.5,8],Handheld:[2,1],Jitter:[1.5,1.5],Shake:[7,4]};
function move(e,n,o={}){e.getAnimations().forEach(a=>a.cancel());const s=o.speed||1;if(WIG[n]){const[m,r]=WIG[n],p=o.power||1;return e.animate([...Array(16)].map((_,i)=>i%15?{transform:'translate('+Math.sin(i*4.1)*m*p+'%,'+Math.cos(i*5.3)*m*p+'%) rotate('+Math.sin(i*3.7)*r*.6*p+'deg)'}:{transform:'none'}),{duration:(/Shake|Jitter/.test(n)?900:3600)/s,iterations:o.once?1:Infinity});}
 const k=MOVE[n];if(!k)return;const loop=['Pulse','Heartbeat','Float','Swing','Orbit','Spin','Blink'].includes(n);if(loop)return e.animate(k,{duration:1500/s,iterations:o.once?1:Infinity,easing:n==='Spin'||n==='Orbit'?'linear':'ease-in-out'});
 return e.animate(o.out?[...k].reverse().map(f=>f.offset==null?f:{...f,offset:1-f.offset}):k,{duration:900/s,easing:k.length>2?'ease-out':'cubic-bezier(.2,.8,.2,1)',fill:'both'});}

const SND={"ca-blur":[1.0,0.5,[1,2,4,6,9,11,13,22,21,24,28,32,45,44,41,51,58,80,61,81,78,73,99,64,74,46,57,48,42,27,34,22,33,21,17,16,13,11,9,5,3,1,1,0]],"ca-flash":[0.9,0.3886363636363636,[0,0,0,0,0,0,1,1,1,2,3,3,4,5,7,6,5,7,6,99,79,76,42,23,17,12,5,5,5,5,4,4,4,6,6,5,4,4,5,4,4,4,3,3]],"ca-glitch":[0.7,0.2954545454545454,[2,4,1,12,16,5,25,25,27,39,24,33,64,43,63,83,66,77,88,73,99,95,15,65,77,15,71,79,8,50,55,8,36,31,5,21,17,3,12,10,1,4,3,0]],"ca-light-leak":[1.6,0.8,[1,2,6,8,9,14,13,20,22,27,30,33,41,44,50,56,57,61,70,69,78,75,99,93,73,67,53,60,60,42,45,38,38,27,27,23,13,11,10,8,5,4,2,1]],"ca-shake":[0.8,0.10909090909090909,[0,0,0,1,2,4,99,95,87,82,75,72,69,67,65,57,54,56,50,47,44,40,35,35,35,32,30,29,27,26,24,23,21,20,20,18,17,16,15,14,14,13,12,11]],"ca-shape":[0.8,0.39204545454545453,[0,0,0,0,1,1,1,1,2,3,5,5,7,7,8,13,13,16,18,19,19,22,27,99,84,67,53,48,35,27,23,19,14,10,9,8,6,4,3,3,2,1,1,1]],"ca-slide":[0.7,0.35,[0,0,1,2,3,4,6,10,12,17,19,28,29,35,39,32,60,68,58,81,66,83,99,92,96,72,64,60,46,44,34,24,26,19,16,10,7,8,3,3,1,1,0,0]],"ca-spin":[0.8,0.36704545454545456,[0,1,1,1,5,10,8,5,6,29,27,18,14,13,56,49,33,22,33,99,79,66,18,71,57,61,26,18,33,28,26,10,9,17,12,6,2,5,6,3,1,0,0,0]],"ca-stretch":[0.8,0.375,[1,2,4,6,9,12,15,18,23,28,31,38,38,44,50,56,67,71,73,71,83,93,99,92,83,78,64,53,51,43,35,30,28,25,19,15,11,9,6,5,3,2,1,0]],"ca-whip-pan":[0.4,0.19090909090909092,[0,0,0,0,1,3,4,6,6,8,12,15,18,24,41,48,58,64,76,78,99,99,73,71,71,47,49,34,38,33,18,18,15,12,9,5,4,3,2,1,1,0,0,0]],"ca-zoom-in":[0.8,0.40909090909090906,[0,0,0,0,0,0,1,1,2,2,2,3,4,5,6,7,9,10,11,14,15,21,22,16,99,95,82,79,69,70,64,48,47,41,37,34,31,27,25,22,20,19,17,15]],"ca-zoom-out":[0.8,0.38181818181818183,[0,0,0,1,1,1,3,2,3,4,5,6,7,10,12,12,19,14,20,24,57,99,87,81,77,69,68,69,63,53,49,46,41,41,37,34,32,29,29,27,24,22,22,20]]};
const B=(n,g,c)=>({n,g,c}),F=(n,g,f)=>({n,g,f});
const elasticOut = p => p === 0 || p === 1 ? p : Math.pow(2, -10 * p) * Math.sin((p * 10 - .75) * (2 * Math.PI) / 3) + 1;
const bounceOut = p => { const n = 7.5625, d = 2.75;
  if (p < 1 / d) return n * p * p; if (p < 2 / d) return n * (p -= 1.5 / d) * p + .75;
  if (p < 2.5 / d) return n * (p -= 2.25 / d) * p + .9375; return n * (p -= 2.625 / d) * p + .984375; };
const elasticIn = p => 1 - elasticOut(1 - p), bounceIn = p => 1 - bounceOut(1 - p);
const PRESETS = [
  B('Linear', 'inout', [0, 0, 1, 1]),
  B('Ease In', 'in', [.42, 0, 1, 1]), B('Ease Out', 'out', [0, 0, .58, 1]), B('Ease In-Out', 'inout', [.42, 0, .58, 1]),
  B('Sine In', 'in', [.12, 0, .39, 0]), B('Sine Out', 'out', [.61, 1, .88, 1]), B('Sine In-Out', 'inout', [.37, 0, .63, 1]),
  B('Quad In', 'in', [.11, 0, .5, 0]), B('Quad Out', 'out', [.5, 1, .89, 1]), B('Quad In-Out', 'inout', [.45, 0, .55, 1]),
  B('Cubic In', 'in', [.32, 0, .67, 0]), B('Cubic Out', 'out', [.33, 1, .68, 1]), B('Cubic In-Out', 'inout', [.65, 0, .35, 1]),
  B('Quart In', 'in', [.5, 0, .75, 0]), B('Quart Out', 'out', [.25, 1, .5, 1]), B('Quart In-Out', 'inout', [.76, 0, .24, 1]),
  B('Quint In', 'in', [.64, 0, .78, 0]), B('Quint Out', 'out', [.22, 1, .36, 1]), B('Quint In-Out', 'inout', [.83, 0, .17, 1]),
  B('Expo In', 'in', [.7, 0, .84, 0]), B('Expo Out', 'out', [.16, 1, .3, 1]), B('Expo In-Out', 'inout', [.87, 0, .13, 1]),
  B('Circ In', 'in', [.55, 0, 1, .45]), B('Circ Out', 'out', [0, .55, .45, 1]), B('Circ In-Out', 'inout', [.85, 0, .15, 1]),
  B('Back In', 'in', [.36, 0, .66, -.56]), B('Back Out', 'out', [.34, 1.56, .64, 1]), B('Back In-Out', 'inout', [.68, -.6, .32, 1.6]),
  F('Elastic Out', 'out', elasticOut), F('Elastic In', 'in', elasticIn),
  F('Bounce Out', 'out', bounceOut), F('Bounce In', 'in', bounceIn),
];
const x0=document.createElement('canvas');let x=x0.getContext('2d');
 const car=p=>{const s=.62+.62*p;return{x:170+900*p,y:452+88*p+Math.sin(p*26)*3,s,r:Math.sin(p*26+1)*.012};};
function rr(a,b,w,h,r){x.beginPath();x.roundRect(a,b,w,h,r);}
function scene(p){
 let g=x.createLinearGradient(0,0,0,460);g.addColorStop(0,'#27306f');g.addColorStop(.6,'#d9796a');g.addColorStop(1,'#ffcf83');x.fillStyle=g;x.fillRect(0,0,1280,720);
 x.fillStyle='#fff0c2';x.beginPath();x.arc(930,300,46,0,7);x.fill();
 x.fillStyle='#3b3565';x.beginPath();x.moveTo(0,420);[[150,300],[320,390],[520,270],[720,400],[900,330],[1100,390],[1280,310],[1280,470],[0,470]].forEach(q=>x.lineTo(...q));x.fill();
 x.fillStyle='#2c4a43';x.fillRect(0,440,1280,280);
 x.fillStyle='#2b2d3d';x.beginPath();x.moveTo(0,462);x.lineTo(1280,545);x.lineTo(1280,720);x.lineTo(0,560);x.fill();
 x.strokeStyle='#e8e3c8';x.lineWidth=6;x.setLineDash([54,40]);x.beginPath();x.moveTo(0,511);x.lineTo(1280,632);x.stroke();x.setLineDash([]);
 const c=car(p);x.save();x.translate(c.x,c.y);x.rotate(.07+c.r);x.scale(c.s,c.s);
 x.fillStyle='#0006';x.beginPath();x.ellipse(0,44,118,13,0,0,7);x.fill();
 x.fillStyle='#e23a3a';x.beginPath();x.moveTo(-70,-22);x.quadraticCurveTo(-52,-68,-14,-70);x.lineTo(26,-70);x.quadraticCurveTo(54,-66,74,-22);x.fill();
 rr(-116,-26,232,58,20);x.fill();
 x.fillStyle='#cfe6ff';x.beginPath();x.moveTo(-56,-24);x.quadraticCurveTo(-42,-58,-14,-59);x.lineTo(0,-59);x.lineTo(0,-24);x.fill();x.beginPath();x.moveTo(8,-24);x.lineTo(8,-59);x.lineTo(24,-59);x.quadraticCurveTo(46,-55,60,-24);x.fill();
 x.fillStyle='#ffe9a0';rr(102,-14,14,14,5);x.fill();
 for(const w of[-66,68]){x.fillStyle='#15161f';x.beginPath();x.arc(w,32,24,0,7);x.fill();x.fillStyle='#b9bfd0';x.beginPath();x.arc(w,32,10,0,7);x.fill();}
 x.restore(); return c;
}
const TT={};let T={};

/* ---------------------------------------------------------------- the bar with the list */
TT.bar=TT['bar-s']={
 cur:'Home',
 init(){const m=$('qMore'),r=$('qRow');if(m&&r&&r.clientWidth){let h=0;const l=[...r.children];l.forEach(c=>c.classList.remove('over'));m.classList.add('show');l.forEach(c=>{if(c.offsetLeft-r.offsetLeft+c.offsetWidth>r.clientWidth){c.classList.add('over');h++;}});m.classList.toggle('show',h>0);$('qCount').textContent=h?'+'+h:'';}
  qa('.s-row,.tool').forEach(b=>{b.tabIndex=0;b.dataset.key=1;});this.mark();},
 mark(){qa('.s-row').forEach(r=>r.classList.toggle('on',r.querySelector('.s-name').textContent===this.cur));if($('hostName'))$('hostName').textContent=this.cur;const BTN={'Smart Editor':'smartcutBtn','Text Presets':'textBtn','Auto Captions':'subBtn','Transitions':'transBtn','Voice Enhancer':'voiceBtn','Music & SFX':'soundBtn','Silence Cut':'silentBtn','Graph':'graphBtn','Motion Tracker':'trackBtn','Animations':'animateBtn','Color Presets':'lutBtn','Visual Effects':'fxBtn','Sequence Library':'clipsBtn','EditX Downloader':'edxbBtn','Home':'homeBtn'};this.BTN=BTN;qa('.tool').forEach(b=>b.classList.toggle('open',b.id===BTN[this.cur]));const o=$(BTN[this.cur]);if(tool==='bar-s'&&o){const r=$('tools');r.contains(o)&&r.scrollTo({left:o.offsetLeft-r.clientWidth/2,behavior:'smooth'});}},
 open(n){if(!PAGE[n])return;this.cur=n;const want=n==='Home'?'home':'tool';if(tool==='bar'&&state!==want){const y=$('sList')?$('sList').scrollTop:0;go(want);if($('sList'))$('sList').scrollTop=y;}else this.mark();if(tool==='bar-s'){$('host').className='has-tool'+(n==='Home'?' is-props':'');}S.open();S.run=null;$('hostFrame').src=PAGE[n]+'.html';},
 click(t){const r=t.closest('.s-row');if(r)return this.open(r.querySelector('.s-name').textContent);
  const c=t.closest('.s-cat:not(.fav)');if(c){let n=c.nextElementSibling;const h=n&&!n.hidden;while(n&&n.matches('.s-row')){n.hidden=h;n.style.display=h?'none':'';n=n.nextElementSibling;}return;}
  if(t.closest('#hostClose'))return this.open('Home');if(t.closest('#qMore')){$('qPop').classList.toggle('open');$('qPop').classList.toggle('show');return;}
  const q=t.closest('.qchip');if(q)return oneClick(q.textContent.trim());
  const b=t.closest('.tool');if(b){const n=Object.keys(this.BTN).find(k=>this.BTN[k]===b.id);if(n)return this.open(n);if(b.matches('.quick'))return oneClick((b.dataset.title||'').split(/[(A-Z](?=[a-z]+ [a-z])/)[0]||b.textContent);}
  if(t.closest('#s_bellBtn,#bellBtn'))say('News about EditX shows up here.');if(t.closest('#s_setBtn,#setBtn'))say('Settings: theme, language and more.');},
 input(r){if(r.id==='sQ'){const q=r.value.toLowerCase();qa('.s-row').forEach(e=>{e.style.display=e.textContent.toLowerCase().includes(q)?'':'none';});}}
};
/* the one-click tools (Home and the strip below) */
function oneClick(n){
 const O={
 'Sequence':()=>{S.name('My Reel 2');S.ratio(9,16);say('A new 9:16 sequence is ready. Pick the size on Home.');},
 'Adjustment Layer':()=>{S.clip('V2',2,50,'Adjustment Layer','#c08be8','q1');say('Adjustment Layer placed above the clip.');},
 'Color Matte':()=>{S.show(S.pic(),mk('background:#2a5bff'));S.clip('V2',2,50,'Color Matte','#5b86ff','q1');say('A color layer. Pick any color you like.');},
 'Lumetri':()=>{const p=S.pic();p.style.filter='saturate(1.5) contrast(1.12)';S.show(p);S.clip('V2',2,50,'Lumetri Color','#c08be8','q1');say('Lumetri Color added, ready to adjust.');},
 'Organizer':()=>say('Loose files are sorted into Video, Audio, Images, Graphics and Sequences bins.'),
 'Paste Image':()=>{const p=S.pic('demo/lut/40.jpg','');p.style.cssText='width:46%;box-shadow:0 0 0 3px #fff';S.show(S.pic(),p);S.clip('V2',28,46,'Pasted image','#e6a5cf','q1');say('A copied picture went straight into Premiere.');},
 'Snapshot':()=>{const w=mk('background:#fff');S.show(S.pic(),w);w.animate([{opacity:.9},{opacity:0}],{duration:500,fill:'forwards'});say('This frame is saved as a picture in your project.');},
 'Black Fade':()=>{S.show(S.pic(),mk('background:linear-gradient(0deg,#000,#0000 45%)'));S.clip('V2',2,50,'Black Fade','#7c8596','q1');say('A soft black fade, so text is easy to read.');},
 'Layer Color':()=>{const c=S.clips('[data-id=v1]')[0],l=['#ff8d6b','#ffd257','#7bd88f','#5cc8e8','#c08be8'];this.k=(this.k||0)+1;if(c)c.style.background=l[this.k%5];say('The clip has a new label color.');},
 'Nest / Unnest':()=>{const c=S.clips('[data-id=v1]')[0];if(c){const n=c.textContent==='Nest 1';c.textContent=n?'Concert.mp4':'Nest 1';c.style.background=n?'#8fa6e8':'#7bd88f';say(n?'Unnest: the clip is back.':'The clip is now a nest. Click again to unnest it.');}},
 'Duplicate Nest':()=>{S.clip('V2',52,96,'Nest 1 copy','#7bd88f','q1');say('A separate copy: changing it leaves the original as it is.');},
 'Copy Effects':()=>{S.clips('.tk.v1 .c').forEach(c=>c.classList.add('on'));say('Copy position, scale, color and effects from one clip, then paste them on others.');}};
 const k=Object.keys(O).find(k=>n.startsWith(k))||Object.keys(O).find(k=>k.startsWith(n.split(' ')[0]));if(k){S.head(.3);O[k]();}
}
const mk=c=>{const d=el('div','clip');d.style.cssText=c+';width:100%;height:100%';return d;};

/* ---------------------------------------------------------------- Home */
TT.home={
 v:{},paint(){const v=this.v;this.o.style.transform='translate('+v.x+'%,'+v.y+'%) rotate('+v.r+'deg) scale('+v.s*v.fx+','+v.s*v.fy+')';this.o.style.transformOrigin=v.o;},
 init(){qa('.card.shut').forEach(c=>c.classList.remove('shut'));$('thumb').style.background='#000 url("'+D+'lut/00.jpg") center/cover';$('thumb').innerHTML='<span>0:12</span>';$('infoMeta').lastChild.querySelector('b').textContent='0:12';this.v={x:0,y:0,r:0,s:.62,fx:1,fy:1,o:'50% 50%'};const w=el('div','');w.style.cssText='position:relative;width:100%;height:100%;transition:transform .35s';w.append(S.pic(),el('div','sel'));this.o=w;S.show(w);this.paint();say('Click any tool to try it.');S.run=()=>{const b=qa('#fits .tb')[1];b&&this.click(b);};},
 click(t){const v=this.v,g=(1-v.s)/2*100,b=t.closest('.ib,.ac,.tb,.big,.reset,.tl,.mini,.sb-go');
  const c=t.closest('.ct');if(c&&!t.closest('.mini')){c.parentNode.classList.toggle('shut');return;}
  if(t.closest('.sb-sz>*')){const n=t.closest('.sb-sz>*').textContent.trim(),z=qa('.sb-cust')[0];if(z)z.hidden=n!=='Custom';this.sz=n;const s=$('seqSum');if(s)s.textContent=s.textContent.replace(/^[^·]*/,n+' ');say('Size '+n+' picked. Click “Create”.');return;}
  if(!b)return;const n=(b.title||b.textContent).trim(),x=b.textContent.trim();
  if(b.matches('.mini,.sb-go')){const on=qa('.sb-sz>.on')[0],m=/(\d+):(\d+)/.exec(on?on.textContent:'9:16')||[0,16,9];S.ratio(+m[1],+m[2]);S.name((qa('.sb-name')[0]||{}).value||'My Reel');S.clips().forEach(q=>q.remove());S.show(mk('background:#000'));say('The new sequence is ready and open.');return;}
  if(b.matches('.tl'))return oneClick(x);
  if(b.matches('.ac')){const p=/top|bottom|left|right|center/g,w=n.match(p)||[];const X=w.includes('left')?'0%':w.includes('right')?'100%':'50%',Y=w.includes('top')?'0%':w.includes('bottom')?'100%':'50%';this.o.style.transition='none';v.o='50% 50%';this.paint();const d=el('div');d.style.cssText='position:absolute;width:16px;height:16px;border-radius:50%;background:#ffd23a;box-shadow:0 0 0 3px #000;left:calc('+X+' - 8px);top:calc('+Y+' - 8px)';qa('.dot',this.o).forEach(e=>e.remove());d.className='dot';this.o.append(d);this.o.animate([{transformOrigin:X+' '+Y,transform:this.o.style.transform},{transformOrigin:X+' '+Y,transform:this.o.style.transform+' rotate(18deg)'},{transformOrigin:X+' '+Y,transform:this.o.style.transform}],{duration:1300,easing:'ease-in-out'});say('The clip now turns and scales from the yellow point.');return;}
  this.o.style.transition='transform .35s';
  if(b.matches('.ib')){if(/^Left/.test(n))v.x=-g;if(/^Center/.test(n))v.x=0;if(/^Right/.test(n))v.x=g;if(/^Top/.test(n))v.y=-g;if(/^Middle/.test(n))v.y=0;if(/^Bottom/.test(n))v.y=g;say('Aligned: '+n.split(' ')[0]+'.');}
  else if(b.id==='center'){v.x=v.y=0;say('The clip is exactly in the center.');}
  else if(b.id==='reset'){Object.assign(v,{x:0,y:0,r:0,s:1,fx:1,fy:1});say('Everything is back to normal.');}
  else if(x==='Fit'||x==='Width'||x==='Height'){v.x=v.y=0;v.s=1;say('The whole picture fits the frame.');}
  else if(x==='Fill'){v.x=v.y=0;v.s=1.12;say('The picture fills the frame.');}
  else if(x==='100%'){v.x=v.y=0;v.s=.62;say('Back to its own size.');}
  else if(/Flip ↔/.test(x)){v.fx*=-1;say('Mirrored left to right.');}else if(/Flip ↕/.test(x)){v.fy*=-1;say('Flipped top to bottom.');}
  else if(/Fade/.test(x)){const i=/In/.test(x);this.o.animate(i?[{opacity:0},{opacity:1}]:[{opacity:1},{opacity:0}],{duration:1200});say(i?'Fades in over the first half second.':'Fades out over the last half second.');}
  else if(/110/.test(x)){v.s*=1.1;say('A slight zoom: 110%.');}else if(/120/.test(x)){v.s*=1.2;say('Zoomed to 120%.');}
  else if(/Reveal/.test(x))say('Shows this file in the Project panel or its folder.');else if(/Replace/.test(x))say('Pick another file and it is replaced everywhere in the project.');
  this.paint();}
};

/* ---------------------------------------------------------------- Smart Editor */
TT.smartcut={
 L:[['Hello everyone, welcome back.',2],['Today I will show… today I…',5,'Retake','Said again, better, right after'],['Today I will show how I edit a full video.',9],['Umm… so…',14,'Um / uh / stumble','Filler words'],['First, put the clip on the timeline.',16],['Is the fan still on? Wait.',21,'Off-script talk','Not part of the video'],['Then cut the parts you do not need.',26],['Then you…',31,'False start','Sentence never finished'],['Add your text and music at the end.',34],['(silence)',38,'Long pause','Nobody speaks for 4 seconds'],['That is it. See you in the next one!',43]],
 init(){S.head(0);say(this.done?'Click “Cut”.':'A long video with mistakes. Click “Analyze”.');S.show(S.pic());S.clips().forEach(c=>c.remove());S.clip('V1',2,96,'Long talk.mp4','','v1');S.clip('A1',2,96,'Long talk.mp4','#6fc3a3','a1');S.run=()=>{this.click($('read'));setTimeout(()=>S.run&&this.click($('cut')),3300);};},
 end:i=>i<10?TT.smartcut.L[i+1][1]:48,cutOn(l,i){const k=qa('#kinds .li').find(e=>e.textContent.includes(l[2]));return l[2]&&!l[4]&&(!k||k.classList.contains('on'));},
 paint(){const Q=$('list');Q.innerHTML='';let cut=0,n=0;const c=$('strip'),g=c.getContext('2d');c.dataset.own=1;g.clearRect(0,0,c.width,c.height);const X=t=>(t-2)/46*c.width;
  this.L.forEach((l,i)=>{const e=this.end(i),k=this.cutOn(l,i),d=document.createElement('div');d.className='ln'+(l[2]?' cut'+(l[4]?' kept':'')+(k||l[4]?'':' offk'):'');d.innerHTML='<span class="ic">'+(l[2]?l[4]?'↺':'✂':'✓')+'</span><span class="tx">'+(l[2]?'<span class="tag">'+(l[4]?'Kept':l[2])+'</span><span class="w">'+l[0]+'</span><span class="why"><b>Why: </b>'+l[3]+'</span>':l[0])+'</span><span class="tm">0:'+String(l[1]).padStart(2,'0')+'</span>';d.dataset.i=i;Q.append(d);g.fillStyle=k?'rgba(255,90,90,.9)':'rgba(79,209,165,.75)';g.fillRect(X(l[1]),0,X(e)-X(l[1])-1,c.height);if(k){cut+=e-l[1];n++;}});
  qa('#kinds .li').forEach(e=>{const m=this.L.filter(l=>l[2]&&e.textContent.includes(l[2])).length;e.querySelector('.n').textContent=m||'';});
  $('before').textContent='0:46';$('after').textContent='0:'+(46-cut);$('count').textContent=n;$('cut').classList.toggle('off',!n);},
 click(t){
  if(t.closest('#read')){if(this.busy)return;this.busy=1;const b=$('bar');b.style.display='block';say('Listening to every word…');progress(2400,k=>{b.firstElementChild.style.width=k*100+'%';S.head(k*.95);},()=>{this.busy=0;b.style.display='';this.done=1;this.paint();$('play').classList.remove('off');say('Red lines are mistakes. Click a line to keep or cut it, then click “Cut”.');});return;}
  const l=t.closest('.ln');if(l&&this.done){const r=this.L[l.dataset.i];if(r[2])r[4]=!r[4];else{r[2]='Retake';r[3]='You marked it';}this.paint();return;}
  if(t.closest('#kinds')&&this.done)this.paint();
  if(t.closest('#cut')&&this.done&&!$('cut').matches('.off')){let p=2;S.clips().forEach(c=>c.remove());const P=[];this.L.forEach((l,i)=>{if(!this.cutOn(l,i))P.push([l[1],this.end(i)]);});P.forEach(([a,b],i)=>{const w=(b-a)*2;['V1','A1'].forEach(k=>{const c=S.clip(k,a*2-2,a*2-2+w,'',k==='A1'?'#6fc3a3':'','s'+k+i),q=p;S.later(()=>{c.style.left=q+'%';},500);});p+=w;});S.head(0);say('Done! The mistakes are gone and the gaps are closed.');return;}
  const s=t.closest('.st');if(s)say({Cut:'Step 1: cut the mistakes.',Voice:'Step 2: clean the voice in one click.',Text:'Step 3: add texts or captions.',Transition:'Step 4: transitions on every cut.',SFX:'Step 5: sound effects where they fit.',Music:'Step 6: background music, lower while someone speaks.'}[s.textContent.replace(/^[^A-Z]+(?=[A-Z][a-zA-Z]+$)/,'').replace(/^T(?=Text)/,'')]||'');}
};

/* ---------------------------------------------------------------- Text Presets */
TT.text={
 now:'Your Text',anim:'Slide Up (Words)',
 init(){const m={basic:'Click a card to put the text on the video.',premium:'Ready-made designs. Click one.',edit:'Change the words, color, size or animation of your text here.'}[state];say(m);
  if(state==='edit'){const a=qa('textarea')[0];a.value=this.now;this.place('Basic Text');}
  if(state==='premium')this.see();S.run=()=>{if(state==='basic')this.click(qa('#bgrid .card')[3]);S.later(()=>{const p=$('tabBrowse');this.click(p);S.later(()=>this.click(qa('#grid .card')[0]),700);},2100);};},
 see(){if(S.calm)return;const io=new IntersectionObserver(l=>l.forEach(e=>{const v=e.target;v.muted=true;if(e.isIntersecting)v.play().catch(()=>{});else v.pause();}));qa('.card video').forEach(v=>io.observe(v));},
 place(n){const d=el('div','ttl');this.t=d;S.show(S.pic('demo/lut/08.jpg'),d);playText(d,this.now,this.anim);S.clip('V2',8,40,n,'#e6a5cf','t');},
 click(t){
  if(t.closest('#tabBasic'))return go('basic');if(t.closest('#tabBrowse'))return go('premium');if(t.closest('#tabEdit'))return go('edit');
  const c=t.closest('.card');if(c&&state==='basic'){on(qa('.card'),null);this.anim=c.querySelector('.name').textContent;this.place('Basic Text');say('“'+this.anim+'” is on the video. In “Text Editor” you can change the words.');return;}
  if(c&&state==='premium'){const v=c.querySelector('video'),i=c.querySelector('img'),n=c.querySelector('.name').firstChild.textContent;const q=S.video('panel/'+v.getAttribute('src'),'panel/'+i.getAttribute('src'));q.style.objectFit='contain';if(t.closest('.snd')){v.muted=!v.muted;v.play().catch(()=>{});}S.clip('V2',8,44,n,'#e6a5cf','t');say('“'+n+'” is placed on the timeline.');return;}
  if(state==='edit'){if(t.closest('.mbtn'))say('Selects every text like this, so you change them all together.');const f=t.closest('.fsb');if(f){f.classList.toggle('on');const i=qa('.fsb').indexOf(f),y=f.matches('.on');if(i===0)this.t.style.fontWeight=y?800:600;if(i===1)this.t.style.fontStyle=y?'italic':'';if(i===2)this.t.style.textTransform=y?'uppercase':'';if(i===3)this.t.style.fontVariant=y?'small-caps':'';}
   if(t.closest('.cbtn')){const l=['#ffffff','#ffd43b','#4dabf7','#ff6b6b','#c7f23a'];this.k=((this.k||0)+1)%5;qa('.cdisc')[0].style.background=l[this.k];this.t.style.color=l[this.k];say('Click again for the next color. In the plugin you pick any color or a gradient.');}
   const r=t.closest('.e-row .lab');if(r){r.parentNode.classList.toggle('shut');}}},
 over(t){const c=t.closest('#bgrid .card');if(c&&c!==this.h){this.h=c;playText(c.querySelector('.bt'),'Basic Text',c.querySelector('.name').textContent);}else if(!c)this.h=null;},
 input(r){if(state!=='edit')return;if(r.matches('textarea')){this.now=r.value||' ';put(this.t,this.now,'l');return;}if(r.type==='range'){const l=(r.closest('.ctl')||r.closest('.trow')||r.parentNode).textContent;if(/Font Size/.test(l))this.t.style.fontSize=.13*r.value+'cqw';else if(/Spacing/.test(l))this.t.style.letterSpacing=r.value/400+'em';else{const e=r.closest('.e-slide'),p=e&&e.previousElementSibling;if(!p)return;const n=p.textContent,q=p.querySelector('.num');if(q)q.textContent=r.value;if(/Text Opacity/.test(n))this.t.style.opacity=r.value/100;if(/Shadow/.test(n))this.t.style.textShadow='0 .8cqw '+(1+r.value/20)+'cqw #000';if(/Gradient Amount/.test(n)){this.t.style.background='linear-gradient(#fff,#4dabf7)';this.t.style.backgroundClip='text';this.t.style.color='rgba(255,255,255,'+(1-r.value/100)+')';this.t.style.textShadow='none';}}}},
 change(r){if(r.matches('select')&&/Animation/.test(r.closest('.trow').textContent)){this.anim=r.options[r.selectedIndex].text;playText(this.t,this.now,this.anim);}}
};

/* ---------------------------------------------------------------- Auto Captions */
TT.subtitle={
 W:'আজকে আমরা EditX দিয়ে একটা ভিডিও বানিয়ে দেখবো চলুন শুরু করা যাক'.split(' '),made:false,
 init(){if(state==='edit')this.made=true;if($('srcName'))$('srcName').textContent='Concert.mp4';if(this.made)this.play();else say('EditX listens and writes the captions. Pick a style, then click “Make subtitles”.');S.run=()=>this.click($('make'));},
 g(a,b){return state==='edit'?$(b):$(a);},name(i){const c=qa('.card.on',i)[0];return c?c.querySelector('.nm').textContent:'None';},
 play(){clearInterval(this.iv);S.show(S.pic('demo/lut/25.jpg'));this.c=el('div','capt');S.fr.append(this.c);this.i=0;S.clips('[data-id^=k]').forEach(c=>c.remove());for(let i=0;i<4;i++)S.clip('V2',4+i*11.5,14+i*11.5,'আজকে আমরা','#c7f23a','k'+i);this.tick();this.iv=setInterval(()=>this.tick(),S.calm?1500:480);},
 opt(){const E=state==='edit',lk=qa((E?'#ceLook':'#look')+' .on').map(e=>e.dataset.v),col=q=>{const s=qa(q+' .on')[0];return s?getComputedStyle(s).backgroundColor:'#fff';},w=qa('#words .on')[0],lines=!E&&qa('#mode .on')[0].dataset.v==='lines';
  return{n:lines?6:E?3:+(w?w.textContent:3),size:+$(E?'ceSize':'size').value,lk,tc:col(E?'#ceTcol':'#tcolors'),hc:col(E?'#ceHcol':'#colors'),hs:this.name($(E?'ceHs':'hstyles')),an:this.name($(E?'ceAnims':'anims')),y:E?+$('ceY').value:{top:20,middle:50,bottom:78}[qa('#pos .on')[0].dataset.v],box:E?$('ceBox').value/100:$('box').matches('.on')?.7:0};},
 tick(){const o=this.opt(),i=this.i++%this.W.length,a=i-i%o.n,g=this.W.slice(a,a+o.n),k=i-a,c=this.c,same=c.dataset.a===a+':'+o.n&&k;c.dataset.a=a+':'+o.n;S.head(.02+i/this.W.length*.48);
  const box=el('span');box.style.cssText='background:rgba(0,0,0,'+o.box+');border-radius:.2em;padding:.05em .3em';
  g.forEach((w,j)=>{const b=el('b','');b.textContent=w;const s=b.style,now=j===k,h=o.hs;if(now){if(!/None|Box|Karaoke|Outline|Underline/.test(h))s.color=o.hc;if(h==='Glow'){s.color='';s.textShadow='0 0 .3em '+o.hc+',0 0 .6em '+o.hc;}if(h==='Pop')s.transform='scale(1.25)';if(h==='Box')s.cssText='background:'+o.hc+';color:#000;border-radius:.15em;padding:0 .15em;text-shadow:none';if(h==='Underline')s.boxShadow='0 .1em 0 '+o.hc;if(h==='Karaoke')s.cssText='background:linear-gradient(90deg,'+o.hc+' 55%,#fff 55%);-webkit-background-clip:text;color:transparent;text-shadow:none';if(h==='Outline')s.cssText='color:transparent;-webkit-text-stroke:.03em '+o.hc+';text-shadow:none';if(h==='Shake')b.animate([{transform:'rotate(-8deg)'},{transform:'rotate(7deg)'},{transform:'rotate(-4deg)'},{transform:'none'}],{duration:400});if(h==='Pop in')b.animate([{transform:'scale(0)'},{transform:'scale(1.12)'},{transform:'none'}],{duration:220});}if(j>k){if(h==='Dim rest')s.opacity=.35;if(/Word by word|Pop in/.test(h))s.visibility='hidden';}box.append(b);});
  c.replaceChildren(box);c.style.top=o.y+'%';c.style.color=o.tc;c.style.fontSize=7.4*o.size/100+'cqw';c.style.fontWeight=o.lk.includes('bold')?800:600;c.style.fontStyle=o.lk.includes('italic')?'italic':'';if(o.lk.includes('glow')&&!/Glow/.test(o.hs))c.style.filter='drop-shadow(0 0 .8cqw '+o.hc+')';else c.style.filter='';
  if(!same&&o.an!=='None'){const M={Pop:MOVE.Pop,Fade:MOVE.Fade,'Slide Up':MOVE['Fade Up'],Bounce:MOVE.Bounce,Zoom:MOVE['Zoom Out'],'Blur In':MOVE['Blur In']}[o.an];M?box.animate(M,{duration:260}):o.an==='Typewriter'&&box.animate(MOVE.Wipe,{duration:380,easing:'steps(6)'});}
  const p=$('ceCap');if(p&&state==='edit'){const b=box.cloneNode(true);p.replaceChildren(b);p.style.top=o.y+'%';p.style.color=o.tc;p.style.fontWeight=c.style.fontWeight;p.style.fontStyle=c.style.fontStyle;p.style.fontSize=28*o.size/100+'px';}},
 click(t){
  if(t.closest('#tabs>*')){const v=t.closest('#tabs>*').dataset.v;clearInterval(this.iv);return go(v==='edit'?'edit':'main');}
  const c=t.closest('.grid>.card');if(c){on(qa('.card',c.parentNode),c);if(!this.made)say('Style picked. Now click “Make subtitles”.');}
  if(t.closest('#mode')){const l=qa('#mode .on')[0].dataset.v==='lines';$('wordsRow').classList.toggle('hide',l);$('linesRow').classList.toggle('hide',!l);$('gapRow').classList.toggle('hide',!l);}
  if(t.closest('#cePos'))($('ceY').value=qa('#cePos .on')[0].dataset.v,$('ceYV').textContent=$('ceY').value+'%');
  if(t.closest('#gear'))$('keybox').classList.toggle('hide');if(t.closest('#keyCancel,#keySave'))$('keybox').classList.add('hide');
  if(t.closest('#make')&&!this.busy){this.busy=1;$('fill').style.display='block';say('Listening and writing the words…');progress(2200,k=>{$('fill').style.width=k*100+'%';$('makeLab').textContent=k<.6?'Listening… '+Math.round(k*100)+'%':'Checking spelling… '+Math.round(k*100)+'%';},()=>{this.busy=0;$('fill').style.width=0;$('makeLab').textContent='Make subtitles';this.made=true;this.play();say('Captions are on the timeline. Try another highlight, color or size.');});}}
};

/* ---------------------------------------------------------------- Transitions */
TT.transition={
 init(){S.head(.5);say(state==='premium'?'Premium: the person or the background moves on its own.':'Drop a transition on the cut. Click a card.');if(!S.calm){const io=new IntersectionObserver(l=>l.forEach(e=>{const v=e.target;v.muted=true;if(e.isIntersecting)v.play().catch(()=>{});else v.pause();}));qa('.card video').forEach(v=>io.observe(v));}S.run=()=>this.click(qa('.card')[5]||qa('.card')[0]);},
 snd(n){const k=[[/Zoom Out/,'zoom-out'],[/Zoom|Punch|Hit/,'zoom-in'],[/Whip/,'whip-pan'],[/Spin|Swing|Flip/,'spin'],[/Blur/,'blur'],[/Flash/,'flash'],[/Shake/,'shake'],[/Stretch|Squeeze/,'stretch'],[/Glitch|Jitter/,'glitch'],[/Leak|Warm|Red|Gold|Blue/,'light-leak'],[/Circle|Corner|Diagonal|Bars|Cinema|Pop/,'shape']].find(a=>a[0].test(n));return 'ca-'+(k?k[1]:'slide');},
 click(t){
  const b=t.closest('.tab');if(b)return go(b.dataset.t==='premium'?'premium':'camera');
  const c=t.closest('.cat');if(c){const n={Camera:'camera',Glitch:'glitch','Light Leaks':'leaks',Shapes:'shapes',Card:'card'}[c.textContent.trim()];if(n&&n!==state)go(n);return;}
  const k=t.closest('.card');if(k){const n=k.querySelector('.t').textContent.trim(),v=k.querySelector('video'),i=k.querySelector('img');if(t.closest('.s')){S.sound(this.snd(n));return;}const L=+$('len').value;if(v)S.video('panel/'+v.getAttribute('src'),'panel/'+i.getAttribute('src'));S.clip('V2',50-L/5,50+L/5,'TR: '+n,'#ff9ac1','t');const s=$('sfx').matches('.on');S.drop('ts');if(s){S.clip('A2',49-L/5,51+L/5,n+' sound','#ffc94a','ts');if(!(S.run&&!e0))S.sound(this.snd(n));}say('“'+n+'” is on the cut'+(s?', with its sound.':'.'));}},
 input(r){if(r.id==='len'){const c=S.clips('[data-id=t]')[0];if(c){c.style.left=50-r.value/5+'%';c.style.width=r.value/2.5+'%';}}}
};
let e0=false;addEventListener('pointerdown',()=>{e0=true;},true);

/* ---------------------------------------------------------------- Voice Enhancer */
TT.voice={
 init(){$('clipCount').textContent='1 clip';$('clipNames').textContent='· 0:12';$('clipTracks').textContent='A1';this.see(0);say('A noisy recording. Click “Enhance”.');S.run=()=>this.click($('go'));},
 see(k){const c=S.canvas(960,540),g=c.getContext('2d');S.show(c);const m=k?+$('music').value/100+ +$('background').value/100:1,sp=k?.6+$('speech').value/125:.7;g.fillStyle='#12151f';g.fillRect(0,0,960,540);for(let x=0;x<960;x+=6){const t=x/960,v=Math.max(0,Math.sin(t*19)*.7+Math.sin(t*43)*.35)*(.6+.4*Math.abs(Math.sin(x*1.7))),n=.17*m*(.5+.5*Math.abs(Math.sin(x*3.3)));const h=Math.max(3,(v*sp+n)*200);g.fillStyle=k?'#5fe3b0':v>.12?'#8fa6e8':'#ff8a80';g.fillRect(x,270-h,4,h*2);}this.k=k;S.fr.append(el('div','lbl',k?'After: clean voice':'Before: noise everywhere'));},
 click(t){if(t.closest('#go')&&!this.busy){this.busy=1;const b=$('go'),t0=Date.now();b.classList.add('run');say('Cleaning the voice…');progress(2800,k=>{const p=Math.round(k*100);$('fill').style.cssText='width:'+p+'%;background:'+(p<35?'#ff5a4d':p<70?'#ffd23a':'#2f7bff');$('pct').textContent=p+'%';$('time').textContent='0:0'+Math.floor((Date.now()-t0)/1000);},()=>{this.busy=0;b.classList.remove('run');$('fill').style.width=0;this.see(1);S.clips('[data-id=a1]').forEach(c=>c.style.opacity=.35);S.clip('A2',2,50,'Enhanced voice','#5fe3b0','e');say('Done! The clean voice is on its own track and the old one is switched off.');});}},
 input(){if(this.k)this.see(1);}
};

/* ---------------------------------------------------------------- Music & SFX */
TT.sound={
 NM:{'ca-whip-pan':'Whip','ca-slide':'Slide','ca-zoom-in':'Zoom In','ca-zoom-out':'Zoom Out','ca-spin':'Spin','ca-blur':'Soft Blur','ca-stretch':'Stretch','ca-shape':'Pop Shape','ca-shake':'Shake Hit','ca-flash':'Flash','ca-glitch':'Glitch','ca-light-leak':'Light Leak'},
 init(){if(!this.one)this.one=qa('#grid .card')[0];this.list(Object.keys(this.NM));say('Click a sound to hear it. 12 samples here, 303 in EditX.');},
 list(k){const g=$('grid');g.replaceChildren(...k.map(n=>{const c=this.one.cloneNode(true),d=SND[n];c.dataset.k=n;c.title='';c.querySelector('.name').textContent=this.NM[n];c.querySelector('.dur').textContent=d[0].toFixed(1)+'s';const v=c.querySelector('canvas'),x=v.getContext('2d'),w=v.width,h=v.height,q=(w-16)/d[2].length;x.fillStyle=css('--t-text')||'#ddd';d[2].forEach((p,i)=>{const b=Math.max(2,p/100*(h-14));x.fillRect(8+i*q+q*.2,(h-b)/2,q*.6,b);});return c;}));},
 pick(c,place){const n=c.dataset.k,a=S.sound(n),p=c.querySelector('.prog');qa('.prog').forEach(e=>{e.style.width=0;});p.getAnimations().forEach(q=>q.cancel());p.style.display='block';p.animate([{width:'0%'},{width:'100%'}],{duration:SND[n][0]*1000});if(place){S.clip('A2',28,42,this.NM[n],'#ffc94a','s');say('“'+this.NM[n]+'” is on the timeline.');}else say('Click the arrow on the card to place it on the timeline.');},
 click(t,p){const c=t.closest('#grid .card');if(c)return this.pick(c,!!t.closest('.ic:not(.fav)'));
  const s=t.closest('#src>*');if(s){document.body.classList.toggle('my',false);const v=s.dataset.s;say(v==='my'?'Your own sound folder shows here.':v==='online'?'Pro: searches free sounds online.':'12 samples here, 303 in EditX.');return;}
  const h=t.closest('#chips>*');if(h){const n=h.firstChild.textContent.trim(),M={Whoosh:['ca-whip-pan','ca-slide','ca-zoom-in','ca-zoom-out'],Swoosh:['ca-spin','ca-stretch','ca-blur'],Swipe:['ca-slide','ca-whip-pan'],Impact:['ca-shake','ca-flash','ca-zoom-in'],Pop:['ca-shape'],Riser:['ca-light-leak'],All:Object.keys(this.NM)}[n];this.list(M||['ca-glitch']);say(n==='All'?'12 samples here, 303 in EditX.':'A few '+n+' samples. EditX has many more.');}
  if(t.closest('#kind'))say(/Music/.test(t.textContent)?'Background music, ready to place.':'Sound effects for every cut.');},
 input(r){if(r.id==='q'){const q=r.value.toLowerCase();this.list(Object.keys(this.NM).filter(k=>this.NM[k].toLowerCase().includes(q)));}}
};

/* ---------------------------------------------------------------- Silence Cut */
TT.silent={
 P:[[0,.05],[.05,.2,1],[.2,.27],[.27,.44,1],[.44,.55],[.55,.7,1],[.7,.76],[.76,.94,1],[.94,1]],
 init(){if(!this.fresh){this.fresh=1;this.auto=1;}$('msg').textContent='';$('msg').className='msg';$('info').textContent='Concert.mp4';$('cut').classList.remove('off');$('play').classList.remove('off');const c=$('wave');c.width=c.clientWidth*2;c.height=c.clientHeight*2;c.dataset.own=1;this.th();this.paint();S.show(S.pic('demo/lut/17.jpg'));say('Red parts are silence. Click “Cut”.');S.run=()=>this.click($('cut'));},
 th(){if(this.auto){$('th').value=-36;$('tv').textContent='-36 dB';}},
 db(t){const p=this.P.find(p=>t>=p[0]&&t<=p[1])||[0,1];return p[2]?-14-8*Math.abs(Math.sin(t*90)*Math.sin(t*37)):-42-6*Math.abs(Math.sin(t*61));},
 cuts(){const th=+$('th').value,mn=+$('min').value,pd=+$('pad').value,o=[];if(this.gone)return o;let s=-1;for(let i=0;i<=400;i++){const q=i<400&&this.db(i/400)<th;if(q&&s<0)s=i;if(!q&&s>=0){const a=s/400*24,b=i/400*24;if(b-a>=mn&&b-a-2*pd>.05)o.push([(a+(s?pd:0))/24,(b-(i<400?pd:0))/24]);s=-1;}}return o;},
 paint(){const c=$('wave'),g=c.getContext('2d'),W=c.width,H=c.height,C=this.cuts(),ac=css('--t-accent')||'#7ea0ff';g.clearRect(0,0,W,H);g.fillStyle='rgba(229,72,77,.28)';C.forEach(r=>g.fillRect(r[0]*W,0,(r[1]-r[0])*W,H));for(let x=0;x<W;x+=2){const t=this.gone?this.keep(x/W):x/W,h=Math.max(1,(this.db(t)+52)/40*(H/2-4)*(.35+.4*Math.abs(Math.sin(t*151))+.25*Math.abs(Math.sin(x*1.3))));g.fillStyle=C.some(r=>t>=r[0]&&t<r[1])?'#ff8a8e':ac;g.fillRect(x,H/2-h,2,h*2);}
  const sec=C.reduce((a,r)=>a+(r[1]-r[0])*24,0),f=s=>'0:'+String(Math.round(s)).padStart(2,'0');$('cnt').textContent=C.length;$('len').textContent=this.gone?f(this.gone):f(24)+' → '+f(24-sec);$('save').textContent=sec?sec.toFixed(1)+' seconds shorter':'';$('ptime').textContent='0:00 / '+f(this.gone||24);$('cut').classList.toggle('off',!C.length);},
 keep(k){const v=this.P.filter(p=>p[2]),tot=v.reduce((a,p)=>a+p[1]-p[0],0);let x=k*tot;for(const p of v){if(x<=p[1]-p[0])return p[0]+x;x-=p[1]-p[0];}return .9;},
 input(r){if(r.id==='th'){this.auto=0;$('auto').classList.remove('on');}this.paint();},
 click(t){if(t.closest('#auto')){this.auto=1;$('auto').classList.add('on');this.th();this.paint();}
  if(t.closest('.lr')){const z=t.closest('.li').querySelector('.nm').firstChild.textContent;if(!t.closest('.lock'))say({'Jump Cut Zoom':'Every second piece gets a little bigger, so the jump is not noticed.','Smooth Cut':'Blends the sound softly at each cut.','J/L Cut':'Cuts sound and picture a few frames apart, like in films.'}[z]||'');}
  if(t.closest('#read')){this.gone=0;S.open();S.show(S.pic('demo/lut/17.jpg'));this.paint();say('Red parts are silence. Click “Cut”.');}
  if(t.closest('#cut')&&!$('cut').matches('.off')){const C=this.cuts(),sec=C.reduce((a,r)=>a+(r[1]-r[0])*24,0),z=$('o-zoom').matches('.on');S.clips().forEach(c=>c.remove());let a=0,p=2;const K=[...C.map(r=>{const o=[a,r[0]];a=r[1];return o;}),[a,1]].filter(r=>r[1]-r[0]>.01);K.forEach((r,i)=>{const w=(r[1]-r[0])*94;['V1','A1'].forEach(k=>{const c=S.clip(k,2+r[0]*94,2+r[0]*94+w,k==='V1'&&z&&i%2?'110%':'',k==='A1'?'#6fc3a3':'','s'+k+i),q=p;S.later(()=>{c.style.left=q+'%';},600);});p+=w;});this.gone=24-sec;this.paint();say('Done! '+C.length+' silent parts removed and the gaps are closed.');}}
};

/* ---------------------------------------------------------------- Graph */
TT.graph={
 cur:PRESETS.find(p=>p.n==='Expo Out'),mode:'value',
 X:v=>20+v*290,Y:v=>160-v*140,
 f(p,t){if(p.f)return p.f(t);const[a,b,c,d]=p.c;let l=0,h=1,u=t;for(let i=0;i<22;i++){u=(l+h)/2;const x=3*u*(1-u)*(1-u)*a+3*u*u*(1-u)*c+u*u*u;x<t?l=u:h=u;}return 3*u*(1-u)*(1-u)*b+3*u*u*(1-u)*d+u*u*u;},
 init(){this.paint();this.loop();say(state==='pre'?'Click a preset and watch the move change.':'Drag the two dots, or open Presets (the four squares).');S.run=()=>{const l=['Back Out','Bounce Out','Elastic Out'];S.later(()=>{this.cur=PRESETS.find(p=>p.n===l[0]);this.init2();},400);S.later(()=>{this.cur=PRESETS.find(p=>p.n===l[1]);this.init2();},2700);};},
 init2(){this.paint();this.loop();},
 paint(){const g=$('g'),p=this.cur,X=this.X,Y=this.Y,spd=this.mode==='speed';let m=1;const v=[...Array(121)].map((_,i)=>this.f(p,i/120)),d=v.map((q,i)=>i?(q-v[i-1])*120:0);if(spd)m=Math.max(1,...d)*1.05;const pts=(spd?d.map(q=>q/m):v).map((q,i)=>X(i/120).toFixed(1)+','+Y(q).toFixed(1));
  const c=qa('path',g)[0];c.setAttribute('d','M'+pts.join('L'));const di=qa('.diag',g)[0];if(di)di.style.display=spd?'none':'';const h=qa('.h',g),l=qa('.hl',g),q=!spd&&p.c;h.concat(l).forEach(e=>{e.style.display=q?'':'none';});if(q){h[0].setAttribute('cx',X(p.c[0]));h[0].setAttribute('cy',Y(p.c[1]));h[1].setAttribute('cx',X(p.c[2]));h[1].setAttribute('cy',Y(p.c[3]));l[0].setAttribute('x2',X(p.c[0]));l[0].setAttribute('y2',Y(p.c[1]));l[1].setAttribute('x2',X(p.c[2]));l[1].setAttribute('y2',Y(p.c[3]));}
  const hy=q?[p.c[1],p.c[3]]:[],lo=Math.min(...v,...hy),hi=Math.max(...v,...hy);g.setAttribute('viewBox','0 '+Math.min(0,Y(hi)-14)+' 330 '+(Math.max(180,Y(lo)+14)-Math.min(0,Y(hi)-14)));
  if(p.c)[0,1,2,3].forEach(i=>{$('n'+i).value=p.c[i].toFixed(2);});$('info').innerHTML='<b>'+(p.n||'Custom')+'</b>'+(p.c?' · Out '+Math.round(p.c[0]*100)+'% · In '+Math.round(100-p.c[2]*100)+'%':'');},
 loop(){const b=$('box'),gh=$('ghost');const w=el('div');w.style.cssText='width:100%;height:100%;background:#141826;position:relative';const o=S.pic('img/editx-logo.svg','');o.style.cssText='position:absolute;top:50%;left:0;width:18%;margin-top:-9%';w.append(o);S.show(w);let t0=0;S.frames(t=>{t0=t0||t;const k=S.calm?1:Math.min(1,((t-t0)%2000)/1200),v=this.f(this.cur,k);o.style.left=8+v*62+'%';if(b.isConnected){const W=b.parentNode.clientWidth-b.offsetWidth-24;b.style.left=8+v*W+'px';if(gh)gh.style.left=8+k*W+'px';}});},
 at(e){const s=$('g'),q=new DOMPoint(e.clientX,e.clientY).matrixTransform(s.getScreenCTM().inverse());return[Math.max(0,Math.min(1,(q.x-20)/290)),Math.max(-.6,Math.min(1.6,(160-q.y)/140))];},
 down(e){if(!e.target.closest||!e.target.closest('#g')||!this.cur.c||this.mode==='speed')return;const[a,b]=this.at(e),c=this.cur.c;this.d=Math.hypot(a-c[0],b-c[1])<Math.hypot(a-c[2],b-c[3])?0:2;this.cur={n:'',c:c.slice()};this.drag(e);},
 drag(e){if(this.d==null)return;const[a,b]=this.at(e);this.cur.c[this.d]=+a.toFixed(2);this.cur.c[this.d+1]=+b.toFixed(2);this.paint();},up(){if(this.d!=null){this.d=null;this.loop();say('Your own move. “Apply to clips” puts it on your keyframes.');}},
 input(r){if(/^n[0-3]$/.test(r.id)&&!isNaN(+r.value)){this.cur={n:'',c:[0,1,2,3].map(i=>+$('n'+i).value||0)};this.paint();}if(r.id==='q'){const q=r.value.toLowerCase();qa('.pre').forEach(e=>{e.style.display=e.textContent.toLowerCase().includes(q)?'':'none';});}},
 click(t){
  const p=t.closest('.pre');if(p){this.cur=PRESETS.find(x=>x.n===p.title)||this.cur;on(qa('.pre'),p);this.init2();say('“'+this.cur.n+'”. Click “Apply to clips” to use it.');return;}
  if(t.closest('#openPre'))return go(state==='pre'?'main':'pre');if(t.closest('#closePre'))return go('main');
  if(t.closest('#mode')){this.mode=qa('#mode .on')[0].dataset.m;this.paint();}
  const b=t.closest('#tabs>*');if(b){const g=b.dataset.t;qa('.pre').forEach(e=>{const x=PRESETS.find(q=>q.n===e.title);e.style.display=g==='all'||g===(x||{}).g||g==='fav'&&/Ease/.test(e.title)?'':'none';});}
  if(t.closest('#sml')){const s=qa('#sml .on')[0].dataset.s;$('pop').classList.toggle('S',s==='S');$('presets').style.setProperty('--cols',{S:6,M:4,L:3}[s]);}
  if(t.closest('#flip')&&this.cur.c){const c=this.cur.c;this.cur={n:'',c:[1-c[2],1-c[3],1-c[0],1-c[1]].map(v=>+v.toFixed(2))};this.init2();}
  if(t.closest('#lin')){this.cur=PRESETS[0];this.init2();}
  if(t.closest('#openAnc,#closeAnc,#ancCancel,#ancGo'))$('apop').classList.toggle('open');const a=t.closest('#agrid button');if(a){on(qa('#agrid button'),a);const[y,x]=[a.title.split(' ')[0],a.title.split(' ')[1]||'center'],O=({left:'0%',center:'50%',right:'100%'}[x]||'50%')+' '+({Top:'0%',Bottom:'100%'}[y]||'50%'),o=$('obj');o.style.transformOrigin=O;o.getAnimations().forEach(q=>q.cancel());o.animate([{transform:'none'},{transform:'rotate(40deg) scale(1.15)'},{transform:'none'}],{duration:2200,iterations:Infinity,easing:'ease-in-out'});}
  if(t.closest('#apply')){S.clip('V2',8,44,'Logo.png  ◆ '+(this.cur.n||'Custom')+' ◆','#e6a5cf','g');say('The move is on your keyframes: '+(this.cur.n||'your own curve')+'.');}}
};

/* ---------------------------------------------------------------- Motion Tracker */
TT.track={
 st:'none',
 init(){clearInterval(this.iv);this.c=$('cv');const v=$('view');this.c.width=1280;this.c.height=720;this.c.style.cssText='position:relative;width:100%;height:auto;aspect-ratio:16/9;display:block';v.style.height='auto';this.c.dataset.own=$('scrub').dataset.own=1;this.o=S.canvas(1280,720);S.show(this.o);
  if(state==='main'){this.st='none';this.draw(0);$('loading').style.display='none';$('loading').classList.add('hide');$('srcName').textContent='Car.mp4';this.set('idle');}
  else{$('loading').classList.add('hide');$('srcName').textContent='Shaky.mp4';this.st='shake';this.t0=performance.now();S.frames(t=>this.stab(t));say('A shaky video. Click “Analyze the shake”.');}
  S.run=()=>{state==='main'?(this.click($('tAll')),S.later(()=>this.click($('attach')),4400)):0;};},
 set(s){this.st=s;const A=$('tAll'),B=$('attach');A.classList.toggle('off',s==='run');B.classList.toggle('off',s!=='done');say({idle:'The car has a box around it. Click “Track whole clip”.',run:'Following the car in every frame…',done:'Tracked. Now click “Attach to selected clip”.',att:'Attached! On your timeline the text now follows the car.'}[s]);
  this.t0=performance.now();if(s==='idle')S.frames(()=>this.draw(0));if(s==='run')S.frames(t=>{const p=Math.min(1,(t-this.t0)/3400);this.draw(p);$('fill').style.width=p*100+'%';$('tAllLab').textContent='Tracking… '+Math.round(p*100)+'%';if(p>=1){$('fill').style.width=0;$('tAllLab').textContent='Track whole clip';this.set('done');}});if(s==='done')S.frames(()=>this.draw(1));if(s==='att')S.frames(t=>this.draw(Math.min(1,((t-this.t0)%4600)/3900)));},
 draw(p){x=this.c.getContext('2d');const c=scene(p),s=this.st;const o=this.o.getContext('2d');o.drawImage(this.c,0,0);
  if(s!=='att'){if(s!=='idle'){x.fillStyle='#ffe14d';for(let q=0;q<=p;q+=.02){const k=car(q);x.beginPath();x.arc(k.x,k.y,4,0,7);x.fill();}}}
  const w=250*c.s,h=132*c.s;x.strokeStyle='#8be9ff';x.lineWidth=4;x.fillStyle='rgba(139,233,255,.10)';x.fillRect(c.x-w/2,c.y-78*c.s,w,h);x.strokeRect(c.x-w/2,c.y-78*c.s,w,h);x.fillStyle='#fff';[[-1,0],[1,0],[-1,1],[1,1]].forEach(([a,b])=>x.fillRect(c.x+a*w/2-7,c.y-78*c.s+b*h-7,14,14));
  if(s==='att'){x=o;const y=c.y-104*c.s,f=Math.round(52*c.s);x.font='700 '+f+'px "Anek Bangla",sans-serif';const tx='This car!',W=x.measureText(tx).width+f*.9,H=f*1.55;x.fillStyle='#ffc629';rr(c.x-W/2,y-H,W,H,f*.35);x.fill();x.beginPath();x.moveTo(c.x-f*.35,y-1);x.lineTo(c.x+f*.35,y-1);x.lineTo(c.x,y+f*.42);x.fill();x.fillStyle='#1c1500';x.textAlign='center';x.textBaseline='middle';x.fillText(tx,c.x,y-H/2+f*.06);}
  const k=$('scrub'),g=k.getContext('2d');g.clearRect(0,0,k.width,k.height);g.fillStyle='#3a3f4c';g.fillRect(0,5,k.width,6);g.fillStyle='#8be9ff';g.fillRect(0,5,k.width*(s==='done'||s==='att'?1:p),6);g.fillStyle='#fff';g.fillRect(p*(k.width-3),0,3,k.height);$('tc').textContent='0:0'+Math.floor(p*5);S.head(.02+p*.48);},
 stab(t){const q=(t-this.t0)/1000,ok=this.st==='ok',pr=(qa('#sPreset .on')[0]||{}).dataset||{},soft={tripod:0,gimbal:.12,hand:.3,walk:.2}[pr.v]??.12,sx=(Math.sin(q*9)+Math.sin(q*14.3))*24,sy=(Math.cos(q*11)+Math.sin(q*17))*17,sr=Math.sin(q*7)*.02,dr=(x0,k)=>{x=this.b.getContext('2d');};
  if(!this.b){this.b=document.createElement('canvas');this.b.width=1280;this.b.height=720;x=this.b.getContext('2d');scene(.45);}
  const put=(g,k,a,b)=>{g.save();g.beginPath();g.rect(a,0,b-a,720);g.clip();g.translate(640+sx*k,360+sy*k);g.rotate(sr*k);const z=ok&&k<1?1.1:1.08;g.scale(z,z);g.drawImage(this.b,-640,-360);g.restore();};
  const a=this.c.getContext('2d'),o=this.o.getContext('2d');put(a,1,0,ok?640:1280);if(ok){put(a,soft,640,1280);a.fillStyle='#fff';a.fillRect(638,0,4,720);}put(o,ok?soft:1,0,1280);},
 click(t){
  if(t.closest('#tabs>*')){return go(t.closest('#tabs>*').dataset.m==='stab'?'stab':'main');}
  if(t.closest('#load')){this.init();return;}
  if(state==='main'){if(t.closest('#tAll,#tFwd,#tBack')&&this.st!=='run')return this.set('run');if(t.closest('#attach')&&this.st==='done'){S.clip('V2',2,50,'This car!','#ffc629','t');return this.set('att');}return;}
  if(t.closest('#sMethod')){const l=qa('#sMethod .on')[0].dataset.v==='lock';$('lockBox').classList.toggle('hide',!l);qa('.shk').forEach(e=>e.classList.toggle('hide',l));say(l?'Lock Object holds one face or thing still in the frame.':'Smooth Shake takes the camera shake out.');}
  if(t.closest('#sAnalyze')&&this.st!=='busy'){this.st='busy';say('Measuring how the camera moved…');progress(2000,k=>{$('sFill').style.width=k*100+'%';$('sAnalyzeLab').textContent='Analyzing… '+Math.round(k*100)+'%';},()=>{$('sFill').style.width=0;$('sAnalyzeLab').textContent='Analyze the shake';this.st='ok';$('bBefore').classList.remove('hide');$('bAfter').classList.remove('hide');say('Steady! In EditX the left half is before, the right half is after. Try another style.');});}}
};

/* ---------------------------------------------------------------- Animations */
TT.animate={
 init(){this.o=S.pic();this.o.style.cssText='width:66%;height:66%;object-fit:cover;border-radius:4px';S.show(this.o);say({inout:'Click any animation to put it on the clip.',loop:'These repeat for the whole clip.',wiggle:'Small natural shakes.',my:'Save an animation you made, and use it on every clip.'}[state]);S.run=()=>{const l=qa('.card');S.later(()=>this.click(l[4]||l[0]),100);S.later(()=>this.click(l[9]||l[1]),2300);};},
 opt(){const v=k=>{const e=qa('#'+k+' .on')[0];return e?e.dataset.v:'';};return{speed:{slow:.6,fast:1.7}[v('speed')]||1,power:{soft:.5,strong:2}[v('strength')]||1,out:v('mode')==='out'};},
 click(t){const b=t.closest('#tabs>*');if(b)return go(b.dataset.v);const c=t.closest('.card');if(c){on(qa('.card'),c);this.n=c.querySelector('.name').textContent.trim();}if(c||this.n&&t.closest('.seg')){const n=this.n;move(this.o,n,this.opt());S.clip('V1',2,50,'Concert.mp4  ◆ '+n,'','v1').classList.add('on');say('“'+n+'” is on the clip. Click “Clear” to take it off.');}
  if(t.closest('#clear')){on(qa('.card'),null);this.n='';this.o.getAnimations().forEach(a=>a.cancel());S.clip('V1',2,50,'Concert.mp4','','v1').classList.add('on');say('The clip is as it was.');}
  if(t.closest('#saveBtn'))say('Saved to “My”. It works on every clip.');},
 over(t){const c=t.closest('.card');if(c&&c!==this.h){this.h=c;const s=c.querySelector('.thumb span');s&&move(s,c.querySelector('.name').textContent.trim(),{once:1});}else if(!c)this.h=null;}
};

/* ---------------------------------------------------------------- Color Presets */
TT.lut={
 i:0,img(n){const i=new Image;i.src='media/look-'+n+'.webp';return i;},
 init(){this.b=new Image;this.b.src=D+'lut/00.jpg';this.b.onload=()=>this.paint();$('cv').dataset.own=1;say('Click a color look. 80 of them are here.');S.run=()=>{[2,16,39].forEach((k,j)=>S.later(()=>{this.click(qa('.card')[k]);this.click($('apply'));},j*1400));};},
 paint(o){const c=$('cv'),g=c.getContext('2d'),k=$('int').value/100;g.globalAlpha=1;g.drawImage(this.b,0,0,c.width,c.height);if(this.i&&!o&&this.p.complete){g.globalAlpha=k;g.drawImage(this.p,0,0,c.width,c.height);g.globalAlpha=1;}$('pvTag').style.display=this.i?'block':'none';$('pvTag').textContent=o?'Before':this.n;if(this.a)this.a.style.opacity=k;},
 click(t){const c=t.closest('.card');if(c){on(qa('.card'),c);this.i=+c.dataset.i+1;this.n=c.title;this.p=this.img(this.i);this.p.onload=()=>this.paint();$('apply').classList.remove('off');if(this.a)this.put();else say('“'+this.n+'”. Click “Apply LUT” to put it on the video.');}
  if(t.closest('#apply')&&this.i)this.put();if(t.closest('#favOnly')){const f=/★/.test($('favOnly').textContent);qa('.card').forEach(e=>{e.style.display=!f||/★/.test(e.textContent)?'':'none';});}},
 put(){const p=S.pic(),a=S.pic('panel/media/look-'+this.i+'.webp');a.style.opacity=$('int').value/100;this.a=a;S.show(p,a);S.clip('V2',2,96,'LUT: '+this.n,'#7bd88f','l');say('“'+this.n+'” is on the video. Move Intensity to make it softer.');},
 down(e){if(e.target.closest&&e.target.closest('#before'))this.paint(1);},up(){this.b&&this.paint();},
 input(r){if(r.id==='q'){const q=r.value.toLowerCase();qa('.card').forEach(e=>{e.style.display=e.title.toLowerCase().includes(q)?'':'none';});}else this.paint();}
};

/* ---------------------------------------------------------------- Visual Effects */
TT.fx={
 art(){const W=640,H=360,o=document.createElement('canvas');o.width=W;o.height=H;const q=o.getContext('2d');q.fillStyle='#efe8d8';q.fillRect(0,0,W,H);q.lineWidth=8;q.strokeStyle='#16212f';q.fillStyle='#8accea';q.beginPath();q.arc(320,150,112,0,7);q.fill();q.stroke();for(const e of[280,360]){q.fillStyle='#fff';q.beginPath();q.arc(e,125,27,0,7);q.fill();q.stroke();q.fillStyle='#16212f';q.beginPath();q.arc(e,128,9,0,7);q.fill();}q.fillStyle='#b8433f';q.beginPath();q.arc(320,180,42,.1,3.04);q.closePath();q.fill();q.stroke();q.fillStyle='#2b2a86';q.font='700 50px Poppins,sans-serif';q.textAlign='center';q.fillText('EditX',320,330);return o;},
 init(){this.o=this.o||this.art();this.t=document.createElement('canvas');this.t.width=640;this.t.height=360;this.m=+state.slice(2);const c=$('cv');c.dataset.own=1;c.width=640;c.height=360;this.pvc=c;qa('#grid canvas').forEach(k=>{k.dataset.own=1;});this.s=this.s||S.canvas(640,360);const s=this.s;if(!this.live)S.show(S.canvas(640,360)).getContext('2d').drawImage(this.o,0,0);let n=0;clearInterval(this.iv);this.iv=setInterval(()=>{const t=S.calm?900:performance.now();this.r(c.getContext('2d'),this.m,t,1);if(this.live)this.r(s.getContext('2d'),this.live-1,t,1);if(n++%3===0)qa('#grid .card:not(.soon) canvas').forEach((k,i)=>{this.r(this.th=this.th||S.canvas(640,360).getContext('2d'),i,t);k.getContext('2d').drawImage(this.th.canvas,0,0,k.width,k.height);});},40);if(!this.live)say('Pick an effect, then click “Apply to clip”.');S.run=()=>this.click($('go'));},
 v(k,d){const i=qa('#set input[data-k="'+k+'"]')[0];return i?+i.value:d;},
 r(x,m,t,own){const W=640,H=360,o=this.o,u=own&&m===this.m;if(this.hold&&u){x.drawImage(o,0,0);return;}
  if(m===0){const a=u?this.v('amount',8):8,z=60/(u?this.v('size',20)+8:28)*.045,f=u?+((qa('.seg[data-k=fps] .on')[0]||{dataset:{v:8}}).dataset.v):8,k=Math.floor(t/1000*f),y=this.t.getContext('2d');y.clearRect(0,0,W,H);for(let i=0;i<H;i+=4)y.drawImage(o,0,i,W,4,Math.sin(i*z+k*2.1)*a*.6+Math.sin(i*z*3+k*5)*a*.25,i,W,4);x.fillStyle='#efe8d8';x.fillRect(0,0,W,H);for(let i=0;i<W;i+=4)x.drawImage(this.t,i,0,4,H,i,Math.sin(i*z+k*3.3)*a*.6+Math.sin(i*z*3+k*4)*a*.25,4,H);}
  else if(m===1){const r=u?qa('#set input[type=range]').map(i=>+i.value):[18,110];const a=r[0]*.8||0,b=(r[1]||110);x.fillStyle='#efe8d8';x.fillRect(0,0,W,H);for(let i=0;i<H;i+=2)x.drawImage(o,0,i,W,2,Math.sin(i/b*6.28+t/260)*a,i,W,2);}
  else{const r=u?qa('#set input[type=range]').map(i=>+i.value):[3,6],n=Math.max(1,Math.min(10,Math.round(r[0]||3))),g=Math.min(24,r[1]||0),w=W/n,h=H/n,s=(t/30)%w;x.fillStyle='#10121c';x.fillRect(0,0,W,H);for(let q=0;q<n;q++)for(let i=-2;i<=n;i++)x.drawImage(o,i*w+s+(q%2)*w/2,q*h,Math.max(1,w-g),Math.max(1,h-g));}},
 click(t){const c=t.closest('.card');if(c){if(c.matches('.soon')){say('This one is coming soon.');return;}const i=qa('.card').indexOf(c);go('fx'+i);return;}
  const h=t.closest('.top>.chip');if(h){const G={Stylize:[0],Distort:[1],Tile:[2]}[h.dataset.c];qa('.card').forEach((e,i)=>{e.style.display=!G||G.includes(i)?'':'none';});}
  if(t.closest('#go')){this.live=this.m+1;S.show(this.s);const n=qa('#set h3')[0].textContent,L=/layer/i.test((qa('#tgt .on')[0]||{}).textContent||'');L?S.clip('V2',2,50,n,'#7bd88f','f'):S.clip('V1',2,50,'Concert.mp4  fx '+n,'','v1').classList.add('on');say('“'+n+'” is on the '+(L?'new layer.':'clip.')+' The sliders change it live.');}},
 down(e){this.hold=!!(e.target.closest&&e.target.closest('#before'));},up(){this.hold=false;}
};

/* ---------------------------------------------------------------- Sequence Library */
TT.clips={
 L:[['Logo intro','6s',D+'tr/cutcard-up.jpg'],['Lower third','4s',D+'text/t10.png'],['Outro','8s',D+'tr/leak-warm.jpg']],
 init(){$('empty').classList.add('hide');$('grid').replaceChildren(...this.L.map(l=>{const c=document.createElement('div');c.className='card';c.innerHTML='<div class="thumb"><span class="len">'+l[1]+'</span></div><div class="name"></div><div class="meta">1080×1920</div><div class="x" title="Delete">×</div>';c.querySelector('.name').textContent=l[0];c.querySelector('.thumb').style.backgroundImage='url("'+l[2]+'")';return c;}));$('count').textContent=this.L.length+' saved';$('path').textContent='…/Creative Assistant/Sequence Library';say('Parts you saved from other projects. Click one to use it again.');S.run=()=>this.click(qa('.card')[0]);},
 click(t){const c=t.closest('.card');if(c){const i=qa('.card').indexOf(c),l=this.L[i];if(t.closest('.x')){this.L.splice(i,1);return this.init();}S.show(S.pic(l[2].replace('../','')));S.clip('V2',56,80,l[0],'#7bd88f','c');say('“'+l[0]+'” is here again, with its effects and keyframes.');}
  if(t.closest('#saveBtn')){const n=$('cname').value.trim()||'My clip '+(this.L.length+1);this.L.unshift([n.slice(0,40),'5s',D+'lut/00.jpg']);$('cname').value='';this.init();say('“'+n.slice(0,40)+'” is saved. Use it in any project.');}},
 input(r){if(r.id==='search'){const q=r.value.toLowerCase();qa('.card').forEach(e=>{e.style.display=e.textContent.toLowerCase().includes(q)?'':'none';});}}
};

/* ---------------------------------------------------------------- EditX Downloader */
TT.edxbrowser={
 init(){if(state==='main'){$('q').value='https://www.youtube.com/…';say('Paste a link and the video lands in Premiere. Click “Get video”.');}else say('Pick a quality, then click “Download to Premiere”.');S.run=()=>{this.submit();S.later(()=>{const b=$('dGo');b&&this.click(b);},2300);};},
 submit(){if(this.b)return;this.b=1;const s=$('status');s.innerHTML='<div class="load"><div class="lt"><span><span class="spin"></span><b>Reading the video…</b></span></div><div class="bar"><i id="lBar"></i></div></div>';progress(1300,k=>{$('lBar').style.width=k*100+'%';},()=>{this.b=0;go('res');$('status').innerHTML='';});},
 click(t){
  if(t.closest('#go'))return this.submit();if(t.closest('#ttl'))return go('main');
  const q=t.closest('#qs>*');if(q){const v=q.textContent;$('dGo').innerHTML='⬇ Download to Premiere <small></small>';$('dGo').lastChild.textContent=/MP3|WAV|Thumb|Best/.test(v)?v:v+' H.264';}
  const s=t.closest('.tile[data-site]');if(s){const n=s.querySelector('.n').textContent;$('q').value='https://'+s.dataset.site.replace(/[^a-z]/g,'')+'.com/…';say(n+' works too. Click “Get video”.');}
  if(t.closest('#hBtn'))say('Everything you downloaded is listed here.');if(t.closest('#win,.tile.more'))say('Opens the EditX Browser with more sites.');
  if(t.closest('#dGo')&&!this.d){this.d=1;const b=$('dGo'),o=document.createElement('div');o.className='prun';o.innerHTML='<i class="fill"></i><span class="l">Downloading…</span><span class="r"></span>';b.style.position='relative';b.append(o);progress(2200,k=>{const p=Math.round(k*100);o.classList.toggle('dark',p>=35&&p<70);o.firstChild.style.cssText='width:'+p+'%;background:'+(p<35?'#ff5a4d':p<70?'#ffd23a':'#2f7bff');o.lastChild.textContent=p+'%';},()=>{this.d=0;o.className='prun done';o.querySelector('.l').textContent='Done';o.lastChild.textContent='';o.firstChild.style.width=0;setTimeout(()=>o.remove(),2200);S.show(S.pic());S.clip('V2',56,90,'Sample video.mp4','#5cc8e8','d');say('The video is in Premiere. (Only a demo: nothing was downloaded.)');});}}
};

T=TT[tool]||{};
if(tool.startsWith('bar')){S.nav=n=>T.open(n);}
addEventListener('pointerdown',e=>T.down&&T.down(e));addEventListener('pointermove',e=>T.drag&&T.drag(e));addEventListener('pointerup',e=>T.up&&T.up(e));addEventListener('pointerover',e=>T.over&&e.target instanceof Element&&T.over(e.target));
if(tool==='bar-s')$('host').className='has-tool is-props';if(tool.startsWith('bar'))$('hostFrame').src='home.html';
pics();qa('input[type=range]').forEach(fill);T.init&&T.init();
document.documentElement.dataset.ready=1;
}
