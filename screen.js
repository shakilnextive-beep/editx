// EditX on the web page. The panel pages (panel/demo.js) call window.EDX; what a button did is told in the line under the plugin.
// The user wanted only the plugin (2026-12-24), so the small Premiere screen below is never put on the page. Our own demo: no plugin code, nothing is downloaded.
{
const plug=document.querySelector('.plug'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;};
const prm=el('div','prm','<div class="prm-h">Program: <b>My Reel</b></div><div class="prog"><div class="fr"></div></div><div class="prm-say" aria-live="polite"></div><div class="tl" aria-hidden="true"><div class="ruler"></div><div class="tk x" data-t="V3"></div><div class="tk" data-t="V2"></div><div class="tk v1" data-t="V1"></div><div class="tk" data-t="A1"></div><div class="tk" data-t="A2"></div><div class="ph"></div></div>');
const hint=document.querySelector('.plug+.hint'),q=s=>prm.querySelector(s),fr=q('.fr'),tk=t=>q('[data-t='+t+']');
let raf=0,au=null,mine=[];
const stop=()=>{cancelAnimationFrame(raf);raf=0;if(au){au.pause();au=null;}mine.forEach(clearTimeout);mine=[];};
const X=window.EDX={calm,fr,demo:'demo/',
 el,later(f,ms){mine.push(setTimeout(f,ms));},
 say(t){if(t&&hint)hint.textContent=t;},
 ratio(w,h){fr.style.aspectRatio=w+'/'+h;fr.style.height=h>=w?'300px':'';fr.style.width=h>=w?'auto':'';},
 name(n){q('.prm-h b').textContent=n;},
 show(...e){stop();fr.replaceChildren(...e);return e[0];},
 pic(src,c='full'){const i=new Image;i.className=c;i.src=src||'demo/lut/00.jpg';i.alt='';return i;},
 video(src,poster){const v=el('video','full');v.poster=poster;X.show(v);return v;},
 canvas(w,h){const c=el('canvas','full');c.width=w;c.height=h;return c;},
 frames(f){cancelAnimationFrame(raf);const k=t=>{f(t);raf=requestAnimationFrame(k);};raf=requestAnimationFrame(k);},
 still(){cancelAnimationFrame(raf);raf=0;},
 sound(k){if(au)au.pause();au=new Audio('demo/snd/'+k+'.mp3');au.play().catch(()=>{});return au;},
 hush(){if(au){au.pause();au=null;}},
 clip(t,a,b,name,color,id){const c=el('div','c new');c.textContent=name;c.style.cssText='left:'+a+'%;width:'+(b-a)+'%;background:'+(color||'#8fa6e8');if(id){prm.querySelectorAll('.c[data-id="'+id+'"]').forEach(o=>o.remove());c.dataset.id=id;}tk(t).append(c);return c;},
 clips(s='.c'){return[...prm.querySelectorAll(s)];},
 drop(id){prm.querySelectorAll('.c[data-id^="'+id+'"]').forEach(c=>c.remove());},
 head(p){q('.tl').style.setProperty('--p',p);},
 base(){prm.querySelectorAll('.c').forEach(c=>c.remove());X.clip('V1',2,50,'Concert.mp4','','v1').classList.add('on');X.clip('V1',50,96,'Interview.mp4','','v2');X.clip('A1',2,50,'Concert.mp4','#6fc3a3','a1');X.clip('A1',50,96,'Interview.mp4','#6fc3a3','a2');X.head(.3);},
 open(){X.show(X.pic());X.ratio(16,9);X.name('My Reel');X.base();},
 touch(){},
 nav:null,run:null};
const f=el('iframe');f.title='EditX';f.scrolling='no';
/* computer: always drawn 860 x 720 and scaled, so the whole plugin fits on the screen; phone: the narrow row version */
let small=null;const fit=()=>{const w=plug.parentNode.clientWidth,s=w<=620,h=innerHeight;if(s){plug.style.width='100%';plug.style.height=Math.max(440,Math.min(660,h-150))+'px';f.style.cssText='width:100%;height:100%';}
 else{const k=Math.max(.6,Math.min(1.15,(h-150)/720,w/860));plug.style.width=860*k+'px';plug.style.height=720*k+'px';f.style.cssText='width:860px;height:720px;transform:scale('+k+')';}
 if(s!==small){small=s;f.src='panel/'+(s?'bar-s':'bar')+'.html';}};
plug.replaceChildren(f);fit();X.open();X.say('Click any tool to try it.');addEventListener('resize',fit);
}
