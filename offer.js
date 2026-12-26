// Year End Offer teaser: a strip on top that counts down to 1 January 2027, 12:00 AM Bangladesh time, then goes away by itself.
// The corner card only says things that are true (real payments, accounts and downloads from the database, server/008-stats.sql).
// Never put invented buyers or purchases in it.
if(!/[?&]pdf=/.test(location.search)){ // not in the printed guide
 const START=Date.parse('2027-01-01T00:00:00+06:00');
 const add=(html,where)=>{const t=document.createElement('template');t.innerHTML=html.trim();const e=t.content.firstChild;where(e);return e;};
 if(Date.now()<START){
  const o=add('<aside class="offer" aria-label="Year End Offer"><div class="in"><strong>Year End Offer</strong><em>Coming Soon</em><div class="cd" role="timer" aria-live="off"><span><b></b>days</span><span><b></b>hours</span><span><b></b>min</span><span><b></b>sec</span></div></div></aside>',e=>document.body.prepend(e));
  const b=o.querySelectorAll('.cd b'),two=n=>String(n).padStart(2,'0');
  const tick=()=>{const s=Math.floor((START-Date.now())/1000);if(s<0){o.remove();clearInterval(t);return;}
   [Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60].forEach((v,i)=>b[i].textContent=i?two(v):v);};
  const t=setInterval(tick,1000);tick();
 }
 // The corner card comes by itself, stays 6 s, goes, and comes again after 12-25 s. × closes the one that is showing.
 const API='https://qwdsiymhugcndehebsur.supabase.co/rest/v1/rpc/',KEY='sb_publishable_vK_-pciJai7QaUvL80atEw_FStJ_yyI'; // public key: the database's own rules decide what it may do
 const rpc=(n,a,k)=>fetch(API+n,{method:'POST',keepalive:!!k,headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(a||{})});
 const ago=t=>{const m=Math.max(1,Math.round((Date.now()-new Date(t))/6e4)),u=(n,w)=>n+' '+w+(n>1?'s':'')+' ago';return m<60?u(m,'minute'):m<1440?u(Math.round(m/60),'hour'):u(Math.round(m/1440),'day');};
 const PLAN={basic:'Purchased EditX Basic',pro:'Purchased EditX Pro',upgrade:'Upgraded to EditX Pro'};
 const facts=[['Year End Offer',()=>'Opens 1 January at 12:00 AM',START],['15 tools in one panel',()=>'Click any tool on this page'],['Windows and Mac',()=>'Installer and guide in one Zip']];
 // a card = [line 1, line 2, shown until, line 3]: name / what was bought / how long ago
 let real=[];
 const phone=matchMedia('(max-width:760px)'); // no card on a phone (user, 2026-12-26)
 const refresh=()=>phone.matches||rpc('recent_buys').then(r=>r.ok?r.json():null).then(d=>{if(!d)return;

  real=[...(d.buys||[]).filter(b=>PLAN[b.plan]).map(b=>[b.at,b.name,PLAN[b.plan]]),...(d.joins||[]).map(j=>[j.at,j.name,'Joined EditX']),
   ...(d.downloads||[]).map(w=>[w.at,'New download','EditX for '+w.os])].sort((a,b)=>new Date(b[0])-new Date(a[0])).map(([at,a,b])=>[a,()=>b,0,()=>ago(at)]);}).catch(()=>{});
 refresh();setInterval(refresh,18e4);
 const n=add('<div class="news"><img src="img/editx-logo.svg" alt=""><div><b></b><span></span><small></small></div><button type="button" aria-label="Close">×</button></div>',e=>document.body.append(e));
 let i=0,f=0,timer;
 const next=()=>{const l=facts.filter(x=>!x[2]||Date.now()<x[2]),x=real.length&&i%4!==3?real[(i-Math.floor(i/4))%real.length]:l[f++%l.length];i++;
  n.querySelector('b').textContent=x[0];n.querySelector('span').textContent=x[1]();n.querySelector('small').textContent=x[3]?x[3]():'';n.classList.add('on');timer=setTimeout(hide,6000);};
 const hide=()=>{clearTimeout(timer);n.classList.remove('on');timer=setTimeout(next,12000+Math.random()*13000);};
 n.querySelector('button').onclick=hide;
 timer=setTimeout(next,4000);

 const hp=document.querySelector('.help .w>div');if(hp)hp.append(Object.assign(document.createElement('a'),{href:'https://shakilnextive-beep.github.io/creative-assistant-admin/privacy.html',textContent:'Privacy',style:'color:inherit;font-size:15px;display:inline-block;margin-top:14px'}));

 // Counting for the owner's dashboard: a random number per browser, no name, no e-mail. Only on the real page.
 if(/\.github\.io$/.test(location.hostname)||window.__countTest){
  let id;try{id=localStorage.getItem('editx-visitor');if(!id)localStorage.setItem('editx-visitor',id=crypto.randomUUID());}catch(e){id=crypto.randomUUID();}
  const r=document.referrer,q=location.search,src=/fbclid/.test(q)||/facebook|fb\.|messenger/.test(r)?'facebook':/instagram/.test(r)?'instagram':/youtu/.test(r)?'youtube':/whatsapp|wa\.me/.test(r)?'whatsapp':/google|bing/.test(r)?'search':r&&!r.includes(location.host)?'other':'direct';
  const TZ={Dhaka:'Bangladesh',Kolkata:'India',Calcutta:'India',Karachi:'Pakistan',Kathmandu:'Nepal',Katmandu:'Nepal',Colombo:'Sri Lanka',Dubai:'UAE',Riyadh:'Saudi Arabia',Qatar:'Qatar',Kuala_Lumpur:'Malaysia',Singapore:'Singapore',London:'UK'};
  let tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone.split('/').pop();}catch(e){}
  const u=navigator.userAgent,os=/Android/.test(u)?'Android':/iPhone|iPad/.test(u)?'iPhone':/Windows/.test(u)?'Windows':/Mac/.test(u)?'Mac':'other';
  const sent={},hit=e=>{if(sent[e])return;sent[e]=1;rpc('page_hit',{p_visitor:id,p_event:e,p_os:e==='download'?(document.body.dataset.os==='mac'?'Mac':'Windows'):os,p_source:src,p_country:TZ[tz]||null},1).catch(()=>{});};
  hit('visit');
  document.getElementById('dl1').addEventListener('click',()=>hit('download'));
  // the plugin is put on the page a moment later (screen.js), and its page changes with the screen size
  const watch=fr=>{try{fr.contentDocument.addEventListener('pointerdown',()=>hit('try'));}catch(e){}};
  const w=setInterval(()=>{const fr=document.querySelector('.plug iframe');if(!fr)return;clearInterval(w);fr.addEventListener('load',()=>watch(fr));watch(fr);},300);
 }
}
