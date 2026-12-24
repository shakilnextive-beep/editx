// The click-to-try EditX on the guide page. A look-alike for the browser: no plugin code, nothing is downloaded or uploaded.
{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches, plug=document.querySelector('.plug'), view=document.getElementById('xView');
const D='demo/';
const TEXTS=[["t01", "Shine Text"], ["t02", "শাইন টেক্সট"], ["t03", "Assalamu Alaikum"], ["t04", "Biswas Box Typer"], ["t05", "Masud"], ["t06", "Shonar Bangla"], ["t07", "Tomar Pochonder Text"], ["t08", "New Dhaka"], ["t09", "Glow On"], ["t10", "Tech Us"], ["t11", "Dream"], ["t12", "Line Sweep"], ["t13", "Light Wipe"], ["t14", "Jaws"], ["t15", "Bend It"]];
const SND={"ca-blur":[1.0,0.5,[1,2,4,6,9,11,13,22,21,24,28,32,45,44,41,51,58,80,61,81,78,73,99,64,74,46,57,48,42,27,34,22,33,21,17,16,13,11,9,5,3,1,1,0]],"ca-flash":[0.9,0.3886363636363636,[0,0,0,0,0,0,1,1,1,2,3,3,4,5,7,6,5,7,6,99,79,76,42,23,17,12,5,5,5,5,4,4,4,6,6,5,4,4,5,4,4,4,3,3]],"ca-glitch":[0.7,0.2954545454545454,[2,4,1,12,16,5,25,25,27,39,24,33,64,43,63,83,66,77,88,73,99,95,15,65,77,15,71,79,8,50,55,8,36,31,5,21,17,3,12,10,1,4,3,0]],"ca-light-leak":[1.6,0.8,[1,2,6,8,9,14,13,20,22,27,30,33,41,44,50,56,57,61,70,69,78,75,99,93,73,67,53,60,60,42,45,38,38,27,27,23,13,11,10,8,5,4,2,1]],"ca-shake":[0.8,0.10909090909090909,[0,0,0,1,2,4,99,95,87,82,75,72,69,67,65,57,54,56,50,47,44,40,35,35,35,32,30,29,27,26,24,23,21,20,20,18,17,16,15,14,14,13,12,11]],"ca-shape":[0.8,0.39204545454545453,[0,0,0,0,1,1,1,1,2,3,5,5,7,7,8,13,13,16,18,19,19,22,27,99,84,67,53,48,35,27,23,19,14,10,9,8,6,4,3,3,2,1,1,1]],"ca-slide":[0.7,0.35,[0,0,1,2,3,4,6,10,12,17,19,28,29,35,39,32,60,68,58,81,66,83,99,92,96,72,64,60,46,44,34,24,26,19,16,10,7,8,3,3,1,1,0,0]],"ca-spin":[0.8,0.36704545454545456,[0,1,1,1,5,10,8,5,6,29,27,18,14,13,56,49,33,22,33,99,79,66,18,71,57,61,26,18,33,28,26,10,9,17,12,6,2,5,6,3,1,0,0,0]],"ca-stretch":[0.8,0.375,[1,2,4,6,9,12,15,18,23,28,31,38,38,44,50,56,67,71,73,71,83,93,99,92,83,78,64,53,51,43,35,30,28,25,19,15,11,9,6,5,3,2,1,0]],"ca-whip-pan":[0.4,0.19090909090909092,[0,0,0,0,1,3,4,6,6,8,12,15,18,24,41,48,58,64,76,78,99,99,73,71,71,47,49,34,38,33,18,18,15,12,9,5,4,3,2,1,1,0,0,0]],"ca-zoom-in":[0.8,0.40909090909090906,[0,0,0,0,0,0,1,1,2,2,2,3,4,5,6,7,9,10,11,14,15,21,22,16,99,95,82,79,69,70,64,48,47,41,37,34,31,27,25,22,20,19,17,15]],"ca-zoom-out":[0.8,0.38181818181818183,[0,0,0,1,1,1,3,2,3,4,5,6,7,10,12,12,19,14,20,24,57,99,87,81,77,69,68,69,63,53,49,46,41,41,37,34,32,29,29,27,24,22,22,20]]};
const ABOUT={home:'Everyday buttons, all in one place.',smart:'Finds the mistakes and silences in a long video and cuts them.',text:'Pick a ready-made text and drag it to the timeline.',captions:'Listens to speech and writes captions, Bangla included.',transitions:'Drop one between two clips.',voice:'Cleans up voice recordings.',sound:'Find sound effects and music, then place them.',silence:'Cuts silences and closes the gaps.',graph:'Makes keyframe motion softer or stronger.',track:'Attaches text or pictures to moving objects.',animations:'One-click animation for any clip.',color:'Cinematic color in one click.',fx:'Hand-drawn, wave and tile effects.',library:'Save sequences you like and reuse them in other projects.',download:'Paste a link and the video lands in Premiere.'};

/* small helpers */
let off=[];                                   // what the open tool must stop when another opens
const every=(f,ms)=>{const i=setInterval(f,ms);off.push(()=>clearInterval(i));};
const later=(f,ms)=>{const i=setTimeout(f,ms);off.push(()=>clearTimeout(i));};
const frames=f=>{let r,on=true;const k=t=>{if(!on)return;f(t);r=requestAnimationFrame(k);};r=requestAnimationFrame(k);const stop=()=>{on=false;cancelAnimationFrame(r);};off.push(stop);return stop;};
const el=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;};
const add=(...e)=>{view.append(...e);return e[0];};
const press=(list,on)=>list.forEach(b=>b.setAttribute('aria-pressed',b===on));
const btn=(txt,fn,go)=>{const b=el('button','b'+(go?' go':''),txt);b.type='button';b.onclick=()=>fn(b);return b;};
const pro='<em>PRO</em>';
/* a row of choices; pick(i) is called at once for the first one */
function choice(names,pick,label,start=0){const r=el('div','seg',label?'<span>'+label+'</span>':'');const l=names.map((n,i)=>btn(n,b=>{press(l,b);pick(i);}));r.append(...l);press(l,l[start]);return r;}
function cards(list,make,pick){const g=el('div','grid'),l=list.map((a,i)=>{const c=el('button','card');c.type='button';make(c,a,i);c.addEventListener('click',()=>{press(l,c);pick(a,i);if(innerWidth<=1020){const s=view.querySelector('.stg,.wave');s&&s.scrollIntoView({block:'nearest',behavior:calm?'auto':'smooth'});}});g.append(c);return c;});press(l,l[0]);return g;}
function sliders(rows,change){const g=el('div','rng');const v={};rows.forEach(([k,name,min,max,val,unit,step])=>{v[k]=val;const l=el('label','','<span>'+name+'</span><input type="range" min="'+min+'" max="'+max+'" step="'+(step||1)+'" value="'+val+'"><output>'+val+unit+'</output>');l.querySelector('input').oninput=e=>{v[k]=+e.target.value;l.querySelector('output').textContent=v[k]+unit;change(v);};g.append(l);});g.v=v;return g;}
function canvas(cls,w,h){const c=el('canvas',cls);c.width=w;c.height=h;return c;}
const img=(src,alt='')=>{const i=new Image;i.src=D+src;i.alt=alt;return i;};
const vid=(src,poster)=>{const v=el('video');Object.assign(v,{src:D+src,poster:D+poster,muted:true,loop:true,playsInline:true});return v;};
const roll=v=>v.play().catch(()=>{});
let voice=null;const hush=()=>{if(voice){voice.pause();voice=null;}};
const sound=k=>{hush();voice=new Audio(D+'snd/'+k+'.mp3');voice.play().catch(()=>{});};
/* letters that must stay together (Bangla joined letters) */
function letters(s){
 const g=window.Intl&&Intl.Segmenter?[...new Intl.Segmenter('bn',{granularity:'grapheme'}).segment(s)].map(x=>x.segment):[...s], o=[];
 g.forEach(c=>o.length&&/\u09cd$/.test(o[o.length-1])?o[o.length-1]+=c:o.push(c)); return o;
}

const E=(a,b)=>[a,b||{transform:'none',opacity:1,filter:'none'}];
const BASIC=[['Slide Up (Words)','w',E({transform:'translateY(110%)',opacity:0})],['Slide Up (Characters)','c',E({transform:'translateY(110%)',opacity:0})],['Slide Down (Characters)','c',E({transform:'translateY(-110%)',opacity:0})],['Slide Left (Words)','w',E({transform:'translateX(60%)',opacity:0})],['Slide Right (Words)','w',E({transform:'translateX(-60%)',opacity:0})],['Smooth Fade','l',E({opacity:0})],['Blur Fade','l',E({filter:'blur(12px)',opacity:0})],['Scale (Characters)','c',E({transform:'scale(0)',opacity:0})],['Scale (Out)','l',E({transform:'scale(1.8)',opacity:0})],['Bouncy Reveal','w',E({transform:'scale(0)',opacity:0}),'cubic-bezier(.3,1.7,.5,1)'],['Flip Reveal','w',E({transform:'perspective(300px) rotateX(90deg)',opacity:0})],['Blur Reveal (Random)','r',E({filter:'blur(12px)',opacity:0})],['Flicker In','c',[{opacity:0},{opacity:1},{opacity:0},{opacity:1},{opacity:.2},{opacity:1}]],['Typewriter','t',[{opacity:0},{opacity:0,offset:.98},{opacity:1}]]];

const EDITOR='tr/cutcard-up.jpg', STAGEPIC='lut/00.jpg';

/* the 20 sites of EditX Downloader (config/browser-sites.json, logos as in edxbrowser.html) */
const CATS=[["video", "Video & Social", "#ff4d4d"], ["stock", "Stock Footage & Photos", "#35d39a"], ["icons", "Icons & Graphics", "#b07bff"], ["gif", "GIF", "#ffb347"], ["audio", "Music & SFX", "#ffc94a"]];
const SITES=[{"c": "video", "n": "YouTube", "w": "Video · audio · part", "h": "youtube.com", "b": "#FF0000", "l": "▶", "p": "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z", "i": ""}, {"c": "video", "n": "Facebook", "w": "Video · Reels", "h": "facebook.com", "b": "#0866FF", "l": "f", "p": "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z", "i": ""}, {"c": "video", "n": "Instagram", "w": "Reels · posts", "h": "instagram.com", "b": "linear-gradient(45deg,#f9b42d,#e1306c 50%,#8a3ab9)", "l": "◎", "p": "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077", "i": ""}, {"c": "video", "n": "TikTok", "w": "Video", "h": "tiktok.com", "b": "#000", "l": "♪", "p": "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z", "i": ""}, {"c": "video", "n": "Vimeo", "w": "Video", "h": "vimeo.com", "b": "#1AB7EA", "l": "v", "p": "M23.9765 6.4168c-.105 2.338-1.739 5.5429-4.894 9.6088-3.2679 4.247-6.0258 6.3699-8.2898 6.3699-1.409 0-2.578-1.294-3.553-3.881l-1.9179-7.1138c-.719-2.584-1.488-3.878-2.312-3.878-.179 0-.806.378-1.8809 1.132l-1.129-1.457a315.06 315.06 0 003.501-3.1279c1.579-1.368 2.765-2.085 3.5539-2.159 1.867-.18 3.016 1.1 3.447 3.838.465 2.953.789 4.789.971 5.5069.5389 2.45 1.1309 3.674 1.7759 3.674.502 0 1.256-.796 2.265-2.385 1.004-1.589 1.54-2.797 1.612-3.628.144-1.371-.395-2.061-1.614-2.061-.574 0-1.167.121-1.777.391 1.186-3.8679 3.434-5.7568 6.7619-5.6368 2.4729.06 3.6279 1.664 3.4929 4.7969z", "i": ""}, {"c": "video", "n": "X", "w": "Video", "h": "x.com", "b": "#000", "l": "X", "p": "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z", "i": ""}, {"c": "stock", "n": "Pixabay", "w": "Video · photos · music", "h": "pixabay.com", "b": "#00AB6C", "l": "P", "p": "M2 0a2 2 0 0 0-2 2v20a2 2 0 0 0 2 2h20a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2Zm10.193 5.5h2.499l1.967 2.872L18.854 5.5h2.482l-3.579 4.592 3.91 4.813h-2.638l-2.395-3.064-2.15 3.064h-2.579l3.579-4.813zm-5.045.004c1.32.033 2.42.49 3.3 1.371.879.881 1.335 1.986 1.37 3.317-.035 1.331-.491 2.441-1.37 3.328-.88.887-1.98 1.346-3.3 1.38H4.346v3.768H2.5v-8.476c.032-1.33.486-2.436 1.359-3.317.873-.88 1.97-1.338 3.29-1.37Zm0 1.864c-.797.02-1.46.294-1.985.823-.525.53-.797 1.196-.817 2v2.847h2.802c.808-.019 1.476-.294 2.003-.826.528-.532.8-1.206.82-2.02-.02-.805-.292-1.47-.82-2-.527-.53-1.195-.805-2.003-.824Z", "i": ""}, {"c": "stock", "n": "Pexels", "w": "Video · photos", "h": "pexels.com", "b": "#05A081", "l": "P", "p": "M1.5 0A1.5 1.5 0 000 1.5v21A1.5 1.5 0 001.5 24h21a1.5 1.5 0 001.5-1.5v-21A1.5 1.5 0 0022.5 0h-21zm6.75 6.75h5.2715a3.843 3.843 0 01.627 7.6348V17.25H8.25V6.75zm1.5 1.5v7.5h2.8984v-2.8145h.873a2.343 2.343 0 100-4.6855H9.75Z", "i": ""}, {"c": "stock", "n": "Unsplash", "w": "Photos", "h": "unsplash.com", "b": "#222", "l": "U", "p": "", "i": ""}, {"c": "stock", "n": "Mixkit", "w": "Video · music · SFX", "h": "mixkit.co", "b": "#7a3cff", "l": "M", "p": "", "i": "mixkit.png"}, {"c": "stock", "n": "Videvo", "w": "Video · motion", "h": "videvo.net", "b": "#e8552a", "l": "V", "p": "", "i": ""}, {"c": "icons", "n": "Flaticon", "w": "Icons · stickers", "h": "flaticon.com", "b": "#1c6ef2", "l": "F", "p": "", "i": ""}, {"c": "icons", "n": "Freepik", "w": "Vectors · photos · PSD", "h": "freepik.com", "b": "#1273eb", "l": "F", "p": "", "i": ""}, {"c": "icons", "n": "Iconscout", "w": "Icons · 3D · Lottie", "h": "iconscout.com", "b": "#3d5afe", "l": "I", "p": "", "i": ""}, {"c": "icons", "n": "LottieFiles", "w": "Animations (GIF / MP4)", "h": "lottiefiles.com", "b": "#00c1a2", "l": "L", "p": "", "i": ""}, {"c": "gif", "n": "Giphy", "w": "GIF · stickers → MP4", "h": "giphy.com", "b": "#121212", "l": "G", "p": "M2.666 0v24h18.668V8.666l-2.668 2.668v10H5.334V2.668H10L12.666 0zm10.668 0v8h8V5.334h-2.668V2.668H16V0", "i": ""}, {"c": "gif", "n": "Tenor", "w": "GIF → MP4", "h": "tenor.com", "b": "#2a7fff", "l": "T", "p": "", "i": ""}, {"c": "audio", "n": "Pixabay Music", "w": "Music · SFX", "h": "pixabay.com", "b": "#00AB6C", "l": "♫", "p": "M2 0a2 2 0 0 0-2 2v20a2 2 0 0 0 2 2h20a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2Zm10.193 5.5h2.499l1.967 2.872L18.854 5.5h2.482l-3.579 4.592 3.91 4.813h-2.638l-2.395-3.064-2.15 3.064h-2.579l3.579-4.813zm-5.045.004c1.32.033 2.42.49 3.3 1.371.879.881 1.335 1.986 1.37 3.317-.035 1.331-.491 2.441-1.37 3.328-.88.887-1.98 1.346-3.3 1.38H4.346v3.768H2.5v-8.476c.032-1.33.486-2.436 1.359-3.317.873-.88 1.97-1.338 3.29-1.37Zm0 1.864c-.797.02-1.46.294-1.985.823-.525.53-.797 1.196-.817 2v2.847h2.802c.808-.019 1.476-.294 2.003-.826.528-.532.8-1.206.82-2.02-.02-.805-.292-1.47-.82-2-.527-.53-1.195-.805-2.003-.824Z", "i": ""}, {"c": "audio", "n": "Mixkit Audio", "w": "Music · SFX", "h": "mixkit.co", "b": "#7a3cff", "l": "♫", "p": "", "i": "mixkit.png"}, {"c": "audio", "n": "YT Audio Library", "w": "Free music (sign in)", "h": "studio.youtube.com", "b": "#FF0000", "l": "♫", "p": "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z", "i": ""}];
const badge=s=>{const i=el('i','lg',s.i?'<img src="'+D+s.i+'" alt="">':s.p&&s.c!=='audio'?'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="'+s.p+'"/></svg>':s.l);i.style.background=s.b;return i;};
/* the 32 presets of the Graph tool (graph.html) */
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
const TOOLS={
home(){
 const s=el('div','stg'),f=el('div','fr'),o=img(STAGEPIC,'Sample clip');o.className='obj';f.style.aspectRatio='16/9';f.append(o);s.append(f);
 let fx=1,fy=1,big=0;const put=(x,y)=>{o.style.left=x+'%';o.style.top=y+'%';o.style.transform='translate('+-x+'%,'+-y+'%) scale('+fx+','+fy+')';};let px=50,py=50;put(50,50);
 const size=h=>{o.style.setProperty('height',h,'important');};
 add(choice(['16:9','9:16','4:5','1:1'],i=>f.style.aspectRatio=['16/9','9/16','4/5','1/1'][i],'New Sequence'),s);
 const a=el('div','seg','<span>Align</span>');[['Left',0,null],['Center',50,50],['Right',100,null],['Top',null,0],['Bottom',null,100]].forEach(([n,x,y])=>a.append(btn(n,()=>{if(x!=null)px=x;if(y!=null)py=y;put(px,py);})));
 const q=el('div','seg','<span>Quick</span>');q.append(btn('Fit',()=>{size('auto');o.style.setProperty('width','100%','important');}),btn('Small',()=>{size('46%');o.style.setProperty('width','auto','important');}),btn('Flip ↔',()=>{fx=-fx;put(px,py);}),btn('Flip ↕',()=>{fy=-fy;put(px,py);}),btn('Fade In',()=>o.animate([{opacity:0},{opacity:1}],900)),btn('Punch 120%',()=>{const k=Math.abs(fx)>1?1:1.2;fx=Math.sign(fx)*k;fy=Math.sign(fy)*k;put(px,py);}));
 const say=el('p','','Click a tool to see what it does.');
 const T=[['Adjustment Layer','Adds an adjustment layer over the In/Out range or the selected clip.'],['Color Matte','Makes a layer in any color.'],['Lumetri','Adds Lumetri Color to the selected clip.'],['Organizer','Sorts a messy Project panel into bins.'],['Paste Image','Brings a picture copied from Google straight into the project.'],['Snapshot','Saves the frame at the playhead as a picture.'],['Black Fade','A soft black fade at the bottom, so text is easy to read.'],['Layer Color','Changes a clip\'s label color.'],['Nest / Unnest','Nests clips, and opens them up again.'],['Duplicate Nest','Makes a separate copy of a nest.'],['Copy Effects','Copies effects from one clip to another.']];
 const t=el('div','seg','<span>Tools</span>'),l=T.map(([n,d])=>btn(n,b=>{press(l,b);say.textContent=n+': '+d;}));t.append(...l);add(a,q,t,say);
},
smart(){
 const L=[['আসসালামু আলাইকুম, কেমন আছেন সবাই?',3,''],['আজকে আমরা… আজকে আমরা…',2,'repeated'],['আজকে আমরা thumbnail বানানো শিখবো।',4,''],['উম্… মানে…',1.4,'filler'],['(silence)',2.6,'long silence'],['প্রথমে Photoshop খুলে নিন।',3,''],['এরপর নতুন… না দাঁড়ান,',1.8,'false start'],['এরপর নতুন একটা canvas নিন।',3.2,'']];
 const cut=L.map(a=>!!a[2]),s=el('div','seq'),say=el('p');let done=false;
 const bars=L.map((a,i)=>{const b=el('i');b.style.setProperty('--n',a[1]);s.append(b);return b;});
 const sum=f=>L.reduce((t,a,i)=>t+(f(i)?a[1]:0),0).toFixed(1);
 const go=btn('✂ Cut the red parts',()=>{done=!done;upd();},1);
 const upd=()=>{bars.forEach((b,i)=>b.className=cut[i]?'x':'');s.classList.toggle('cut',done);go.textContent=done?'↶ Undo':'✂ Cut the red parts';say.textContent='Before '+sum(()=>1)+' seconds, after the cut '+sum(i=>!cut[i])+' seconds.'+(done?' The gaps are closed too.':'');};
 add(s,go,say);const h=el('p','','Click a line to choose what gets cut and what stays.');h.style.marginBottom='10px';add(h);
 L.forEach((a,i)=>{const b=el('button','ln','<span>'+a[0]+'</span><small></small>');b.type='button';const k=()=>{b.setAttribute('aria-pressed',cut[i]);b.lastChild.textContent=cut[i]?'Cut'+(a[2]?': '+a[2]:''):'Keep';};b.onclick=()=>{cut[i]=!cut[i];k();upd();};k();add(b);});upd();
},
text(first){
 let word='Basic Text',cur=0,basic=first!=='premium',loop=0;const s=el('div','stg'),own=el('label','own','<span>Try your own words</span><input maxlength="18" value="Basic Text" autocomplete="off">'),hold=el('div');
 off.push(()=>clearInterval(loop));
 const put=(e,a)=>{e.textContent='';(a[1]==='l'?[word]:a[1]==='w'?word.split(/(\s+)/):letters(word)).forEach(p=>{const x=el('span');x.textContent=p;e.append(x);});};
 const play=(e,a)=>[...e.children].forEach((x,i)=>{x.getAnimations().forEach(q=>q.cancel());x.animate(a[2],{duration:a[1]==='t'?60:650,delay:a[1]==='r'?Math.random()*550:i*(a[1]==='t'?95:a[1]==='c'?48:110),fill:'backwards',easing:a[3]||'cubic-bezier(.2,.8,.2,1)'});});
 const fit=e=>{e.style.fontSize='';const m=e.parentNode.clientWidth*.9;if(e.scrollWidth>m)e.style.fontSize=parseFloat(getComputedStyle(e).fontSize)*m/e.scrollWidth+'px';};
 const show=()=>{clearInterval(loop);s.textContent='';if(basic){const t=el('div','t');s.append(t);put(t,BASIC[cur]);fit(t);play(t,BASIC[cur]);if(!calm)loop=setInterval(()=>play(t,BASIC[cur]),2600);}else{const v=vid('text/'+TEXTS[cur][0]+'.webm','text/'+TEXTS[cur][0]+'.png');s.append(v);roll(v);}};
 const list=()=>{own.style.display=basic?'':'none';hold.replaceChildren(cards(basic?BASIC:TEXTS,(c,a)=>{const p=el('span','pic'),n=el('small');n.textContent=basic?a[0]:a[1];c.append(p,n);if(basic){const t=el('span','t');p.append(t);put(t,a);later(()=>fit(t),0);c.onpointerenter=()=>play(t,a);}else{const im=img('text/'+a[0]+'.png');p.append(im);c.onpointerenter=e=>{if(e.pointerType!=='mouse')return;const v=vid('text/'+a[0]+'.webm','text/'+a[0]+'.png');p.replaceChildren(v);roll(v);};c.onpointerleave=()=>p.replaceChildren(im);}},(a,i)=>{cur=i;show();}));};
 add(choice(['Basic Text','Premium Text'+pro],i=>{basic=!i;cur=0;list();show();},'',basic?0:1),s,own,hold);
 own.querySelector('input').oninput=e=>{word=e.target.value.trim()||'Basic Text';cur=0;list();show();};list();show();
},
captions(){
 const W=['আজকে','আমরা','EditX','দিয়ে','ভিডিও','বানাবো'],s=el('div','stg'),c=el('div','cap');s.append(img(STAGEPIC),c);c.dataset.s='Colour';let i=0,lines=[W.slice(0,3),W.slice(3)];
 const step=()=>{const n=i%8,l=n<4?0:1,k=Math.min(n%4,2);if(n%4===0||!c.children.length){c.textContent='';lines[l].forEach(w=>{const x=el('span');x.textContent=w;c.append(x);});}[...c.children].forEach((x,j)=>x.className=j===k?'now':j>k?'next':'');i++;};
 step();every(step,480);add(s);
 const col=['#c7f23a','#ffd23a','#4fc3ff','#ff6b6b','#ffffff'],r=el('div','seg','<span>Color</span>'),d=col.map((q,j)=>{const b=el('button','dot');b.type='button';b.style.setProperty('--c',q);b.setAttribute('aria-label','Color '+(j+1));b.onclick=()=>{press(d,b);c.style.setProperty('--c',q);};return b;});r.append(...d);press(d,d[0]);add(r);
 add(choice(['Colour','Pop','Box','Underline','Glow','Outline','Dim rest','Word by word','Pop in'],j=>c.dataset.s=['Colour','Pop','Box','Underline','Glow','Outline','Dim rest','Word by word','Pop in'][j],'Highlight'));
 add(el('p','','In the real plugin, the words come from the speech on your timeline and are placed for you.'));
},
transitions(){
 const L=[['zoomin-center','Zoom In','ca-zoom-in'],['inside-center','Inside Zoom','ca-zoom-in'],['slide-left','Slide','ca-slide'],['whip-left','Whip Pan','ca-whip-pan'],['spin-cw','Spin','ca-spin'],['blur-strong','Blur','ca-blur'],['flash-white','Flash','ca-flash'],['shake-strong','Shake','ca-shake'],['glitch-digital','Glitch','ca-glitch'],['leak-warm','Light Leak','ca-light-leak'],['leak-blue','Light Leak Blue','ca-light-leak'],['shape-circle','Circle','ca-shape'],['shape-bars','Bars','ca-shape'],['cutin-pop','Subject Pop','ca-shape',1],['cutslide-left','Subject Slide','ca-slide',1],['cutcard-up','Card Reveal','ca-slide',1],['kpanels-four','Panels','ca-whip-pan'],['pecho-ghost','Echo','ca-blur']];
 const s=el('div','stg');let snd=false;const show=a=>{const v=vid('tr/'+a[0]+'.webm','tr/'+a[0]+'.jpg');s.replaceChildren(v);roll(v);hush();if(snd)later(()=>sound(a[2]),Math.max(0,950-SND[a[2]][1]*1000));};
 let last=L[0];add(s);const sb=btn('🔊 Play with sound',b=>{snd=!snd;b.setAttribute('aria-pressed',snd);snd?show(last):hush();});sb.setAttribute('aria-pressed','false');const r=el('div','seg');r.append(sb);add(r);
 add(cards(L,(c,a)=>{const p=el('span','pic');p.append(img('tr/'+a[0]+'.jpg'));const n=el('small','',a[1]+(a[3]?' <em>PRO</em>':''));c.append(p,n);},a=>{last=a;show(a);}));show(L[0]);
},
voice(){
 const c=canvas('wave',1200,300),x=c.getContext('2d');let clean=0,run=0;const speech=i=>{const p=(i%46)/46;return Math.floor(i/46)%4===3?0:Math.max(0,Math.sin(p*Math.PI))*(.45+.4*Math.abs(Math.sin(i*1.7)));},noise=i=>.12+.12*Math.abs(Math.sin(i*12.9898)*43758.5%1);
 const paint=()=>{x.clearRect(0,0,1200,300);for(let i=0;i<240;i++){const k=i/240<clean,v=sl.v,a=speech(i)*(k?.55+v.speech/110:.8),n=noise(i)*(k?(v.noise/100)*.9:1.1),h=Math.min(1,a+n)*138;x.fillStyle=k?'#59e0a3':'#ff9b5a';x.fillRect(i*5,150-h,3.4,h*2);}};
 const sl=sliders([['speech','Speech',0,100,50,'%'],['noise','Background',0,100,10,'%']],paint);const say=el('p','','Orange = recorded with room noise. Click Enhance.');
 const b=btn('✦ Enhance',()=>{if(clean===1){clean=0;b.textContent='✦ Enhance';say.textContent='Orange = recorded with room noise. Click Enhance.';paint();return;}b.disabled=true;let t0=0;const stop=frames(t=>{t0=t0||t;clean=Math.min(1,(t-t0)/2200);b.textContent=Math.round(clean*100)+'%';paint();if(clean===1){stop();b.disabled=false;b.textContent='↶ Show the original';say.textContent='Green = clean voice. The pauses are quiet now. Try moving Background.';}});},1);
 add(c,sl,b,say);paint();
},
sound(){
 const N={'ca-whip-pan':'Whip Whoosh','ca-slide':'Slide Whoosh','ca-zoom-in':'Zoom In','ca-zoom-out':'Zoom Out','ca-flash':'Flash','ca-glitch':'Glitch','ca-shake':'Impact Shake','ca-spin':'Spin','ca-stretch':'Stretch','ca-light-leak':'Light Leak','ca-blur':'Soft Blur','ca-shape':'Shape Pop'};
 const p=el('p','','Click a sound to hear it.');p.style.margin='0 0 12px';add(p);const g=cards(Object.keys(N),(c,k)=>{const w=SND[k][2];c.innerHTML='<svg viewBox="0 0 132 50" aria-hidden="true">'+w.map((h,i)=>'<rect x="'+(i*3+1)+'" y="'+(25-Math.max(1,h/4.6))+'" width="2" height="'+Math.max(2,h/2.3)+'" rx="1" fill="#aab6ff"/>').join('')+'</svg><small>▶ '+N[k]+' · '+SND[k][0]+'s</small>';},k=>sound(k));g.querySelector('[aria-pressed=true]').setAttribute('aria-pressed','false');add(g);add(el('p','','The real plugin has more than 300 sound effects to search and place on the timeline.'));
},
silence(){
 const c=canvas('wave',1200,300),x=c.getContext('2d'),N=240,SEC=24;const G=[[38,58,-46],[92,99,-42],[128,160,-50],[196,214,-38]];const db=[...Array(N)].map((_,i)=>{const g=G.find(q=>i>=q[0]&&i<q[1]);const r=Math.abs(Math.sin(i*12.9)*4375%1);return g?g[2]+r*5:-22+r*16;});let cut=0,goal=0;
 const reds=()=>{const o=Array(N).fill(false),need=sl.v.len/SEC*N;for(let i=0;i<N;){let j=i;while(j<N&&db[j]<sl.v.line)j++;if(j-i>=need)for(let k=i+1;k<j-1;k++)o[k]=true;i=Math.max(j,i+1);}return o;};
 const paint=()=>{const r=reds(),n=r.filter(Boolean).length,step=1200/N;x.clearRect(0,0,1200,300);let px=0;for(let i=0;i<N;i++){const w=r[i]?step*(1-cut):step,h=Math.max(3,(db[i]+60)/60*140);if(w>.3){if(r[i]){x.fillStyle='#d23b4e55';x.fillRect(px,0,w+.5,300);}x.fillStyle=r[i]?'#ff7a88':'#8fa0ff';x.fillRect(px,150-h,w*.7,h*2);}px+=w;}say.textContent='Before '+SEC+' seconds, after the cut '+(SEC*(1-n/N)).toFixed(1)+' seconds.';b.disabled=!n&&!goal;};
 const sl=sliders([['line','Quieter than',-60,-24,-36,' dB'],['len','At least this long',.2,3,.5,' s',.1]],()=>{cut=goal=0;b.textContent='✂ Cut the silences';paint();}),say=el('p');
 const b=btn('✂ Cut the silences',()=>{goal=goal?0:1;b.textContent=goal?'↶ Undo':'✂ Cut the silences';const stop=frames(()=>{cut+=(goal-cut)*.16;if(Math.abs(goal-cut)<.01){cut=goal;stop();}paint();});},1);
 add(c,sl,b,say);paint();
},
graph(){
 let cur=PRESETS.find(p=>p.n==='Back Out'),drag=-1;const wrap=el('div','gr'),run=el('div','run'),box=img('../img/editx-logo.svg');run.append(box);
 const X=v=>40+v*220,Y=v=>220-v*160,ns='http://www.w3.org/2000/svg',sv=document.createElementNS(ns,'svg');sv.setAttribute('viewBox','0 -42 300 364');sv.setAttribute('role','img');sv.setAttribute('aria-label','Speed graph with two draggable handles');wrap.append(sv,run);
 const curve=(p,x,y)=>p.c?'M'+x(0)+' '+y(0)+'C'+x(p.c[0])+' '+y(p.c[1])+' '+x(p.c[2])+' '+y(p.c[3])+' '+x(1)+' '+y(1):'M'+[...Array(61)].map((_,i)=>x(i/60).toFixed(1)+' '+y(p.f(i/60)).toFixed(1)).join('L');
 const ease=p=>p.c?'cubic-bezier('+p.c+')':'linear('+[...Array(61)].map((_,i)=>p.f(i/60).toFixed(3)).join(',')+')';
 let an=null;const go=()=>{an&&an.cancel();const w=run.clientWidth*.64-56,k=e=>[{transform:'none',easing:e},{transform:'translateX('+w+'px)',offset:.7},{transform:'translateX('+w+'px)'}],o={duration:2000,iterations:calm?1:Infinity};try{an=box.animate(k(ease(cur)),o);}catch(e){an=box.animate(k('ease-out'),o);}};off.push(()=>an&&an.cancel());
 const paint=()=>{const c=cur.c;if(drag<0){const lo=c?Math.min(c[1],c[3]):Math.min(...[...Array(61)].map((_,i)=>cur.f(i/60)));sv.setAttribute('viewBox','0 -42 300 '+(lo<-.05?364:286));}sv.innerHTML='<path d="M40 220H260M40 60H260M40 60V220M260 60V220" stroke="#2a3050" fill="none"/>'+(c?'<path d="M'+X(0)+' '+Y(0)+'L'+X(c[0])+' '+Y(c[1])+'M'+X(1)+' '+Y(1)+'L'+X(c[2])+' '+Y(c[3])+'" stroke="#8a93b8"/>':'')+'<path d="'+curve(cur,X,Y)+'" stroke="#59b8ff" stroke-width="3.5" fill="none" stroke-linejoin="round"/>'+(c?'<circle class="h" cx="'+X(c[0])+'" cy="'+Y(c[1])+'" r="9" fill="#59b8ff"/><circle class="h" cx="'+X(c[2])+'" cy="'+Y(c[3])+'" r="9" fill="#ff6b78"/>':'');};
 const at=e=>{const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(sv.getScreenCTM().inverse());return[(q.x-40)/220,(220-q.y)/160];};
 sv.onpointerdown=e=>{if(!cur.c)return;const[a,b]=at(e),c=cur.c;drag=Math.hypot(a-c[0],b-c[1])<Math.hypot(a-c[2],b-c[3])?0:2;cur={n:'',c:c.slice()};press([...list.children],null);sv.setPointerCapture(e.pointerId);sv.onpointermove(e);};
 sv.onpointermove=e=>{if(drag<0)return;const[a,b]=at(e);cur.c[drag]=+Math.max(0,Math.min(1,a)).toFixed(2);cur.c[drag+1]=+Math.max(-.6,Math.min(1.6,b)).toFixed(2);paint();};sv.onpointerup=()=>{if(drag<0)return;drag=-1;paint();go();};
 const list=el('div','pres'),G=['','in','out','inout'];
 const fill=g=>{list.replaceChildren(...PRESETS.filter(p=>!g||p.g===g).map(p=>{const b=el('button','','<svg viewBox="0 0 64 52" aria-hidden="true"><path d="'+curve(p,v=>8+v*48,v=>39-v*26)+'"/></svg><small>'+p.n+'</small>');b.type='button';b.setAttribute('aria-pressed',p===cur);b.onclick=()=>{cur=p;press([...list.children],b);paint();go();};return b;}));};
 add(wrap,choice(['All','In','Out','In-Out'],i=>fill(G[i]),'Presets'),list);const t=el('p','','Click a preset, or drag the blue and red dots to shape your own motion.');add(t);fill('');paint();later(go,30);
},
track(){
 const s=el('div','stg'),cv=canvas('',1280,720),x=cv.getContext('2d'),DUR=4200;s.style.height='330px';s.append(cv);const pr=el('div','prog','<i></i>'),pg=pr.firstChild,say=el('p');say.setAttribute('aria-live','polite');let st='idle',t0=0,pos=0,stop=()=>{};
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

 function draw(p){
 const c=scene(p);
 if(st!=='idle'&&st!=='attached'){x.fillStyle='#ffe14d';for(let q=0;q<=p;q+=.02){const k=car(q);x.beginPath();x.arc(k.x,k.y,4,0,7);x.fill();}}
 if(st!=='attached'){const w=250*c.s,h=132*c.s;x.strokeStyle='#54f0ff';x.lineWidth=4;x.setLineDash(st==='idle'?[14,10]:[]);x.strokeRect(c.x-w/2,c.y-78*c.s,w,h);x.setLineDash([]);x.fillStyle='#54f0ff';[[-1,0],[1,0],[-1,1],[1,1]].forEach(([a,b])=>x.fillRect(c.x+a*w/2-7,c.y-78*c.s+b*h-7,14,14));}
 else{const y=c.y-104*c.s,f=Math.round(52*c.s);x.font='700 '+f+'px "Anek Bangla",sans-serif';const tx='This car!',w=x.measureText(tx).width+f*.9,h=f*1.55;x.fillStyle='#ffc629';rr(c.x-w/2,y-h,w,h,f*.35);x.fill();x.beginPath();x.moveTo(c.x-f*.35,y-1);x.lineTo(c.x+f*.35,y-1);x.lineTo(c.x,y+f*.42);x.fill();x.fillStyle='#1c1500';x.textAlign='center';x.textBaseline='middle';x.fillText(tx,c.x,y-h/2+f*.06);}
 pg.style.transform='scaleX('+p+')';
}

 const SAY={idle:'The car already has a box around it. Click “Track whole clip”.',track:'Finding the car in every frame…',done:'Tracking done. Click “Attach” to join the text to the car.',attached:'Done! The text now follows the car and scales as it moves nearer or farther.'};
 const go=n=>{stop();st=n;t0=performance.now();say.textContent=SAY[n];A.disabled=n!=='idle';B.disabled=n!=='done';A.classList.toggle('go',n==='idle'||n==='track');B.classList.toggle('go',n==='done');C.hidden=n!=='attached'&&n!=='done';
  if(n==='idle'||n==='done'){draw(n==='done'?1:0);return;}stop=frames(t=>{if(st==='track'){pos=Math.min(1,Math.max(0,(t-t0)/DUR));draw(pos);if(pos===1)go('done');}else draw(Math.min(1,Math.max(0,((t-t0)%(DUR+700))/DUR)));});};
 const A=btn('Track whole clip',()=>go('track'),1),B=btn('Attach to selected clip',()=>go('attached')),C=btn('Start again',()=>go('idle')),r=el('div','seg');r.append(A,B,C);add(s,pr,r,say);go('idle');
 return()=>{go('track');later(()=>st==='done'&&go('attached'),DUR+500);};
},
animations(){
 const s=el('div','stg'),o=img(STAGEPIC,'Sample clip');o.style.cssText='height:62%;border-radius:6px';s.append(o);let an=null;off.push(()=>an&&an.cancel());
 const n={transform:'none',opacity:1,filter:'none',clipPath:'inset(0)'};
 const IN={Fade:[{opacity:0},n],'Fade Up':[{opacity:0,transform:'translateY(60px)'},n],Slide:[{transform:'translateX(-320px)'},n],Pop:[{transform:'scale(0)'},{transform:'scale(1.15)',offset:.7},n],Bounce:[{transform:'translateY(-240px)'},{transform:'none',offset:.4},{transform:'translateY(-50px)',offset:.6},{transform:'none',offset:.78},{transform:'translateY(-14px)',offset:.88},n],Elastic:[{transform:'scale(0)'},{transform:'scale(1.3)',offset:.35},{transform:'scale(.88)',offset:.55},{transform:'scale(1.07)',offset:.75},n],'Zoom Out':[{transform:'scale(2.4)',opacity:0},n],'Blur In':[{filter:'blur(24px)',opacity:0},n],Wipe:[{clipPath:'inset(0 100% 0 0)'},n],'Spin In':[{transform:'rotate(-200deg) scale(0)'},n]};
 const LO={Pulse:[n,{transform:'scale(1.12)'},n],Heartbeat:[n,{transform:'scale(1.16)',offset:.15},{transform:'none',offset:.3},{transform:'scale(1.12)',offset:.45},{transform:'none',offset:.6},n],Float:[n,{transform:'translateY(-22px)'},n],Swing:[{transform:'rotate(-7deg)'},{transform:'rotate(7deg)'},{transform:'rotate(-7deg)'}],Blink:[n,{opacity:.15},n]};
 const WI={Wiggle:[8,3],Wobble:[4,8],Handheld:[5,1],Jitter:[4,1.5],Shake:[18,4]};
 const play=(k,a)=>{an&&an.cancel();if(k===0)an=o.animate([...a.slice(0,-1),{...n,offset:null}],{duration:900,easing:a.length>2?'ease-out':'cubic-bezier(.2,.8,.2,1)',fill:'backwards'});else if(k===1)an=o.animate(a,{duration:1500,iterations:Infinity,easing:'ease-in-out'});else{const[m,r]=a,q=[...Array(16)].map((_,i)=>i%15?{transform:'translate('+(Math.sin(i*4.1)*m)+'px,'+(Math.cos(i*5.3)*m)+'px) rotate('+Math.sin(i*3.7)*r*.6+'deg)'}:{transform:'none'});an=o.animate(q,{duration:m>10||m===4&&r<2?900:3600,iterations:Infinity});}};
 let rep=0;const hold=el('div'),tab=k=>{const M=[IN,LO,WI][k],names=Object.keys(M),pick=i=>{clearInterval(rep);play(k,M[names[i]]);if(k===0&&!calm)rep=setInterval(()=>play(k,M[names[i]]),2300);};hold.replaceChildren(choice(names,pick));pick(0);};off.push(()=>clearInterval(rep));
 add(choice(['In / Out','Loop','Wiggle'],tab),s,hold,el('p','','Text, picture or video: select any clip and click once.'));tab(0);
},
color(){
 const L=['03','08','17','25','33','40','42','43','44','45','49','55'],s=el('div','stg'),c=el('div','cmp'),b=img('lut/40.jpg','After the color look');c.append(img('lut/00.jpg','Before'),b);s.append(c);s.style.height='270px';
 const mv=e=>{const r=c.getBoundingClientRect();c.style.setProperty('--x',Math.max(0,Math.min(100,(e.clientX-r.left)/r.width*100))+'%');};s.onpointermove=e=>{if(e.pointerType==='mouse'||e.buttons)mv(e);};s.onpointerdown=mv;
 add(s,sliders([['x','Before | After',0,100,50,'%']],v=>c.style.setProperty('--x',v.x+'%')));
 const order=['40',...L.filter(q=>q!=='40')];add(cards(order,(k,n)=>{const p=el('span','pic');p.append(img('lut/'+n+'.jpg'));k.append(p,el('small','','Cinematic '+n));},n=>{b.src=D+'lut/'+n+'.jpg';}),el('p','','There are 80 looks like these.'));
},
fx(){
 const s=el('div','stg'),W=640,H=360,c=canvas('',W,H),x=c.getContext('2d'),o=canvas('',W,H),q=o.getContext('2d');s.style.height='270px';s.append(c);
 q.fillStyle='#efe8d8';q.fillRect(0,0,W,H);q.lineWidth=8;q.strokeStyle='#16212f';q.fillStyle='#8accea';q.beginPath();q.arc(320,150,112,0,7);q.fill();q.stroke();for(const e of[280,360]){q.fillStyle='#fff';q.beginPath();q.arc(e,125,27,0,7);q.fill();q.stroke();q.fillStyle='#16212f';q.beginPath();q.arc(e,128,9,0,7);q.fill();}q.fillStyle='#b8433f';q.beginPath();q.arc(320,180,42,.1,3.04);q.closePath();q.fill();q.stroke();q.fillStyle='#2b2a86';q.font='700 50px Poppins,sans-serif';q.textAlign='center';q.fillText('EditX',320,330);
 let m=0,hold=el('div'),sl;const tmp=canvas('',W,H),y=tmp.getContext('2d');
 frames(t=>{if(calm)t=900;const v=sl.v;if(m===0){const k=Math.floor(t/160),a=v.a;y.clearRect(0,0,W,H);for(let i=0;i<H;i+=4)y.drawImage(o,0,i,W,4,Math.sin(i*.045+k*2.1)*a*.6+Math.sin(i*.13+k*5)*a*.25,i,W,4);x.fillStyle='#efe8d8';x.fillRect(0,0,W,H);for(let i=0;i<W;i+=4)x.drawImage(tmp,i,0,4,H,i,Math.sin(i*.04+k*3.3)*a*.6+Math.sin(i*.12+k*4)*a*.25,4,H);}
  else if(m===1){x.fillStyle='#efe8d8';x.fillRect(0,0,W,H);for(let i=0;i<H;i+=2)x.drawImage(o,0,i,W,2,Math.sin(i/v.b*6.28+t/260)*v.a,i,W,2);}
  else{const n=v.a,g=v.b,w=W/n,h=H/n,sh=(t/30)%w;x.fillStyle='#10121c';x.fillRect(0,0,W,H);for(let r=0;r<n;r++)for(let i=-2;i<=n;i++)x.drawImage(o,i*w+sh+(r%2)*w/2,r*h,w-g,h-g);}});
 const set=i=>{m=i;sl=sliders([[['a','Wobble',0,20,8,'']],[['a','Wave height',0,50,18,''],['b','Wave width',30,240,110,'']],[['a','Count',1,8,3,''],['b','Gap',0,24,6,'']]][i],()=>{});hold.replaceChildren(sl);};set(0);
 add(choice(['Hand Drawn','Wave Warp','RepeTile'],set),s,hold);
},
library(){
 const L=[['Logo intro','tr/cutcard-up.jpg','0:06'],['Lower third','text/t10.png','0:04'],['Outro','tr/leak-warm.jpg','0:08']],bin=el('div','box','<b>Project panel</b>'),p=el('p','','Empty for now. Click a sequence above.');bin.append(p);
 const h=el('p','','Sequences saved from earlier projects:');h.style.margin='0 0 10px';const g=cards(L,(c,a)=>{const q=el('span','pic');q.append(img(a[1]));c.append(q,el('small','',a[0]+' · '+a[2]));},a=>{p.remove();const r=el('div','ln','<span>▸ '+a[0]+'</span><small>added with its effects and keyframes</small>');r.style.margin='8px 0 0';bin.append(r);if(bin.querySelectorAll('.ln').length>5)bin.querySelector('.ln').remove();});g.querySelector('[aria-pressed=true]').setAttribute('aria-pressed','false');g.style.marginBottom='14px';add(h,g,bin);
},
download(){
 const own=el('label','own','<span>Link</span><input readonly>'),box=own.querySelector('input'),out=el('div'),url=s=>'https://'+s.h+'/…';let cur=SITES[0];box.value=url(cur);
 const Q={video:['1080p','720p','MP3 only'],stock:['4K','1080p','720p'],icons:['PNG'],gif:['MP4'],audio:['MP3','WAV']};
 const show=()=>{const b=el('div','box res'),r=el('div','','<b>'+cur.n+' sample</b><br><span style="color:#c9cef0">'+cur.w+'</span>');b.append(cur.c==='audio'||cur.c==='icons'?badge(cur):img(STAGEPIC),r);const c=choice(Q[cur.c],()=>{});c.style.margin='8px 0 0';r.append(c);
  const pr=el('div','prog','<i></i>'),say=el('p'),d=btn('⬇ Download to Premiere',()=>{d.disabled=true;let t0=0;say.textContent='Downloading…';const stop=frames(t=>{t0=t0||t;const k=Math.min(1,(t-t0)/2000);pr.firstChild.style.transform='scaleX('+k+')';if(k===1){stop();d.disabled=false;say.textContent='Done! The file is in the Project panel. (Demo only, nothing was really downloaded)';}});},1);out.replaceChildren(b,d,pr,say);};
 own.append(btn('Get video',show,1));add(own,out);const all=[];
 const h=el('p','','<b>Download from '+SITES.length+' sites.</b> Click any of them.');h.style.margin='14px 0 4px';add(h);
 CATS.forEach(([id,name,col])=>{const t=el('div','cat','<i style="background:'+col+'"></i>'+name),g=el('div','sites');SITES.filter(s=>s.c===id).forEach(s=>{const b=el('button');b.type='button';b.append(badge(s),el('span','','<b>'+s.n+'</b><small>'+s.w+'</small>'));b.onclick=()=>{cur=s;box.value=url(s);press(all,b);show();if(innerWidth<=1020)own.scrollIntoView({block:'center',behavior:calm?'auto':'smooth'});else view.scrollTo({top:0,behavior:calm?'auto':'smooth'});};all.push(b);g.append(b);});add(t,g);});
}};

/* open a tool */
const btns=[...plug.querySelectorAll('[data-tool]')];let auto=0;
function open(id,arg){
 const b=btns.find(x=>x.dataset.tool===id)||btns[0];id=b.dataset.tool;off.forEach(f=>f());off=[];hush();
 btns.forEach(x=>x.setAttribute('aria-current',x===b));
 document.getElementById('xName').textContent=b.querySelector('span').textContent;document.getElementById('xAbout').textContent=ABOUT[id];
 view.textContent='';view.scrollTop=0;const side=b.parentNode;side.scrollTo({left:b.offsetLeft-side.clientWidth/2+39,top:Math.max(0,b.offsetTop-side.clientHeight+60),behavior:calm?'auto':'smooth'});
 return TOOLS[id](arg);
}
const halt=()=>{clearTimeout(auto);auto=-1;};
btns.forEach(b=>b.onclick=()=>{halt();open(b.dataset.tool);});

/* the visitor takes over: stop the automatic tour */
const wide=matchMedia('(min-width:1021px)'),hero=plug.closest('.top'),box=plug.querySelector('.hold');
box.addEventListener('pointerenter',halt);box.addEventListener('focusin',halt);

/* until someone touches it, it shows the tools one after another (big screens only) */
const TOUR=[['text','premium'],['transitions'],['captions'],['track'],['color'],['animations'],['graph'],['fx'],['home']];let ti=0;
function next(){if(auto===-1)return;if(document.hidden||hero.getBoundingClientRect().bottom<150){auto=setTimeout(next,1500);return;}const[t,a]=TOUR[ti++%TOUR.length],r=open(t,a);if(typeof r==='function')r();auto=setTimeout(next,t==='track'?9500:5000);}
document.fonts.ready.then(()=>{open('home');if(wide.matches&&!calm)auto=setTimeout(next,3200);});
}
