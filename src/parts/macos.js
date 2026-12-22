/* macOS-laag voor het scherm: menubalk met werkende menu's, Spotlight, Bedieningspaneel, Wi-Fi/batterij/klok,
   slaapstand/vergrendelen/herstarten, en de apps Finder, Safari, Systeeminstellingen, Notities, Rekenmachine,
   Voorvertoning, Teksteditor en Over deze Mac. Eigen ontwerp in de stijl van macOS, geen Apple-logo of -iconen. */
const MAC=(()=>{
 /* ---------- instellingen (bewaard per browser) ---------- */
 const LS='qb-mac';
 const load=()=>{try{return JSON.parse(localStorage.getItem(LS)||'{}')}catch(e){return{}}};
 const S=Object.assign({theme:'licht',accent:'#0A64E0',wall:0,dock:56,mag:true,hide:false,vol:.85,bright:1,night:false,wifi:true,bt:true,airdrop:true,focus:false,sounds:true,eco:false,events:{},notes:null,texts:{},gone:[],trash:[],files:[]},load());
 const save=()=>{try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}};
 const subs=new Set();
 const set=(k,v)=>{S[k]=v;save();subs.forEach(f=>f(k,v))};
 const h=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const ACC=[['Blauw','#0A64E0'],['Paars','#8E44EC'],['Roze','#E8458B'],['Rood','#E5483D'],['Oranje','#F08A24'],['Geel','#E9B800'],['Groen','#3BB54A'],['Grafiet','#8C8C91']];
 const WALLS=[
  ['Waaier',null],
  ['Indigo','radial-gradient(120% 90% at 20% 10%,#7C7CFF 0%,#4B3FD8 38%,#1E1A6B 100%)'],
  ['Zonsondergang','linear-gradient(160deg,#FFB36B 0%,#F0607A 45%,#5A3FA8 100%)'],
  ['Mint','radial-gradient(110% 90% at 80% 0%,#C8FFE9 0%,#4FD1A5 40%,#0F6E64 100%)'],
  ['Nacht','radial-gradient(120% 100% at 50% 0%,#3A3F5C 0%,#16182A 60%,#07080F 100%)'],
  ['Zand','linear-gradient(170deg,#F7EBDD 0%,#E9CBA8 50%,#B98A64 100%)']];
 const apply=os=>{
  const dark=S.theme==='donker'||(S.theme==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches);
  os.classList.toggle('dark',dark);
  os.style.setProperty('--mac-accent',S.accent);
  os.style.setProperty('--dsz',S.dock+'px');
  os.classList.toggle('dockhide',!!S.hide);os.classList.toggle('eco',!!S.eco);
  const wl=WALLS[S.wall]||WALLS[0];os.classList.toggle('altwall',!!wl[1]);os.style.setProperty('--wallbg',wl[1]||'none');
  const dim=os.querySelector('.mdim');if(dim){dim.style.opacity=String(Math.max(0,Math.min(.75,(1-S.bright)*.85)));dim.classList.toggle('night',!!S.night)}
  if(window.QDR&&QDR.vol)QDR.vol(S.vol);
 };

 /* ---------- kleine helpers ---------- */
 const ME=()=>{const p=document.getElementById('photo');const b=p&&p.style.backgroundImage;return b&&b!=='none'?b:''};
 const AV=(cls='')=>`<span class="sav ${cls}">QB</span>`;
 const tog=(on,act,lab)=>`<button class="mtog${on?' on':''}" data-act="${act}" role="switch" aria-checked="${on}" aria-label="${h(lab||act)}"><i></i></button>`;
 const clickSound=()=>{};
 const LOGO='<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="mlg" gradientUnits="userSpaceOnUse" x1="4" y1="28" x2="28" y2="4"><stop offset="0" stop-color="#3B2FD6"/><stop offset=".55" stop-color="#5B5BF0"/><stop offset="1" stop-color="#5FB4F5"/></linearGradient></defs><g stroke="url(#mlg)" stroke-width="5" stroke-linecap="round"><path d="M7.4 18.4L13.4 24.4M10 10L22 22M18.6 7.6L24.6 13.6"/></g><g fill="url(#mlg)"><circle cx="14.6" cy="3.6" r="2.5"/><circle cx="17.4" cy="28.4" r="2.5"/></g></svg>';
 const I={
  wifi:'<svg viewBox="0 0 16 12" aria-hidden="true"><path d="M1 4.5a10 10 0 0 1 14 0M3.4 7a6.5 6.5 0 0 1 9.2 0M5.8 9.4a3 3 0 0 1 4.4 0" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="8" cy="11" r="1" fill="currentColor"/></svg>',
  bt:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 5 7 6-3.5 3V2L11 5l-7 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  air:'<svg viewBox="0 0 16 16" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M3.5 11.5a6 6 0 1 1 9 0M5.6 9.8a3.2 3.2 0 1 1 4.8 0"/></g><circle cx="8" cy="8" r="1.2" fill="currentColor"/></svg>',
  moon:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13 9.6A5.5 5.5 0 0 1 6.4 3a5.5 5.5 0 1 0 6.6 6.6z" fill="currentColor"/></svg>',
  sun:'<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="3" fill="currentColor"/><g stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M8 1v1.6M8 13.4V15M1 8h1.6M13.4 8H15M3 3l1.1 1.1M11.9 11.9 13 13M3 13l1.1-1.1M11.9 4.1 13 3"/></g></svg>',
  vol:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6h2.5L8 3v10L4.5 10H2z" fill="currentColor"/><path d="M10.5 5.5a3.5 3.5 0 0 1 0 5M12.2 3.8a6 6 0 0 1 0 8.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
  half:'<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 1.8a6.2 6.2 0 0 1 0 12.4z" fill="currentColor"/></svg>',
  play:'<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.5v9l7.5-4.5z" fill="currentColor"/></svg>',
  pause:'<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="1.5" width="3" height="9" rx="1" fill="currentColor"/><rect x="7" y="1.5" width="3" height="9" rx="1" fill="currentColor"/></svg>',
  check:'<svg viewBox="0 0 12 12" aria-hidden="true"><path d="m2.5 6.3 2.4 2.4 4.6-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  lockS:'<svg viewBox="0 0 12 14" aria-hidden="true"><rect x="1.5" y="6" width="9" height="7" rx="1.6" fill="currentColor"/><path d="M3.5 6V4.3a2.5 2.5 0 0 1 5 0V6" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
  search:'<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.6" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m10.4 10.4 3.6 3.6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  folder:c=>`<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="fo${c}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7CC3FF"/><stop offset="1" stop-color="#3C95F0"/></linearGradient></defs><path d="M6 14a4 4 0 0 1 4-4h14l5 5h25a4 4 0 0 1 4 4v4H6z" fill="#3C8BE0"/><rect x="6" y="19" width="52" height="36" rx="5" fill="url(#fo${c})"/><rect x="6" y="19" width="52" height="3" fill="#fff" opacity=".35"/></svg>`,
  file:(ext,col)=>`<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M16 6h22l12 12v38a3 3 0 0 1-3 3H16a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3z" fill="#fff" stroke="rgba(0,0,0,.12)"/><path d="M38 6v9a3 3 0 0 0 3 3h9" fill="#E9EBF0" stroke="rgba(0,0,0,.12)"/><g fill="#D5D8E0"><rect x="19" y="24" width="20" height="2.4" rx="1.2"/><rect x="19" y="30" width="24" height="2.4" rx="1.2"/><rect x="19" y="36" width="16" height="2.4" rx="1.2"/></g><rect x="17" y="44" width="30" height="10" rx="3" fill="${col}"/><text x="32" y="51.6" text-anchor="middle" font-family="Inter,sans-serif" font-size="7.2" font-weight="700" fill="#fff">${h(ext)}</text></svg>`,
  link:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="10" y="10" width="44" height="44" rx="11" fill="#fff" stroke="rgba(0,0,0,.12)"/><circle cx="32" cy="32" r="13" fill="none" stroke="#0A84FF" stroke-width="2.6"/><path d="M19 32h26M32 19c-5 6-5 20 0 26M32 19c5 6 5 20 0 26" fill="none" stroke="#0A84FF" stroke-width="2.2"/></svg>'
 };

 /* ---------- menubalk ---------- */
 const MENUS=['Archief','Wijzig','Weergave','Ga','Venster','Help'];
 const mbar=()=>`<div class="mbar"><button class="mb lg" data-m="logo" aria-label="Systeemmenu">${LOGO}</button><button class="mb appn" data-m="app">Finder</button>${MENUS.map(m=>`<button class="mb" data-m="${m}">${m}</button>`).join('')}
  <span class="rt"><button class="mb fsb" aria-label="Volledig scherm"><svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
  <button class="mb st" data-m="bat" aria-label="Batterij"><span class="bpct"></span><svg width="25" height="12" viewBox="0 0 25 12" aria-hidden="true"><rect x=".75" y=".75" width="21" height="10.5" rx="3" fill="none" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2"/><rect class="blev" x="2.4" y="2.4" width="17.6" height="7.2" rx="1.6" fill="currentColor"/><path d="M23.3 4.2v3.6a1.8 1.8 0 0 0 0-3.6z" fill="currentColor" fill-opacity=".55"/></svg></button>
  <button class="mb st wf" data-m="wifi" aria-label="Wi-Fi">${I.wifi}</button>
  <button class="mb st" data-m="spot" aria-label="Spotlight">${I.search}</button>
  <button class="mb st" data-m="cc" aria-label="Bedieningspaneel"><svg width="16" height="14" viewBox="0 0 18 16" aria-hidden="true"><rect x="1" y="1.5" width="16" height="5.5" rx="2.75" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="13.8" cy="4.25" r="1.6" fill="currentColor"/><rect x="1" y="9" width="16" height="5.5" rx="2.75" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="4.2" cy="11.75" r="1.6" fill="currentColor"/></svg></button>
  <button class="mb clk" data-m="nc"></button></span></div>`;

 /* ---------- virtueel bestandssysteem ---------- */
 const aboutText=()=>{const l=document.querySelector('#over .lead,#over p');return (l?l.textContent.trim():'Student Applicatieontwikkeling aan Thomas More in Geel.')};
 const LEESMIJ=`Welkom op mijn nagemaakte Mac!

Dit scherm werkt echt. Een paar dingen om te proberen:

• Klik op het logo linksboven: slaapstand, herstarten, vergrendelen.
• Open Spotlight (vergrootglas rechtsboven) en typ "radio" of "schaak".
• Het Bedieningspaneel (de twee schuifjes) heeft donkere modus en helderheid.
• In Systeeminstellingen kies je een andere achtergrond, accentkleur of dockgrootte.
• Typ in de Terminal "help" of "neofetch".
• In Safari kun je mijn projecten bezoeken.
• Paardensprong is online schaken: daag iemand uit die nu ook op de site is.
• Blokwereld is een blokkenwereld met survival en multiplayer.
• Klik op de agenda- of klokwidget om die apps te openen.

Sleep apps uit het dock naar het bureaublad, en sleep ze naar de prullenmand om ze weer weg te halen.

Quinte`;
 const PGN=`[Event "Paardensprong"]
[Site "Portfolio van Quinte"]
[White "Quinte"]
[Black "Orion (bot, expert)"]
[Result "0-1"]

1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6
7. dxc6 bxc6 8. Be2 h6 9. Nf3 e4 10. Ne5 Bd6 11. d4 Qc7 12. Bd2 c5
13. Bxa5 Qxa5+ 14. c3 cxd4 15. Qxd4 O-O 16. O-O Bxe5 17. Qxe5 Ba6 0-1`;
 const live=(loc,arr)=>arr.concat((S.files||[]).filter(f=>f.loc===loc).map(f=>({t:'txt',name:f.name,key:f.key,text:f.text,own:1}))).filter(it=>!(S.gone||[]).includes(loc+'/'+it.name)).map(it=>Object.assign({loc},it));
 const FSYS=ctx=>{
  const apps=ctx.apps().filter(a=>!a.hide);
  return {
   trash:{name:'Prullenmand',icon:'trash',items:()=>(S.trash||[]).map((x,n)=>Object.assign({},x.it,{loc:'trash',from:x.loc,tn:n}))},
   apps:{name:"Programma's",icon:'apps',items:()=>apps.map(a=>({t:'app',id:a.id,name:a.name}))},
   desk:{name:'Bureaublad',icon:'desk',items:()=>Object.keys(ctx.desk()).map(id=>ctx.apps().find(a=>a.id===id)).filter(Boolean).map(a=>({t:'app',id:a.id,name:a.name,loc:'desk',deskApp:1})).concat(live('desk',[{t:'txt',name:'Leesmij.txt',key:'leesmij',text:LEESMIJ}]))},
   docs:{name:'Documenten',icon:'doc',items:()=>live('docs',[
    {t:'dir',name:'Projecten',to:'proj'},
    {t:'cv',name:'CV.pdf'},
    {t:'txt',name:'Over mij.txt',key:'over',text:aboutText()},
    {t:'txt',name:'Leesmij.txt',key:'leesmij',text:LEESMIJ}])},
   proj:{name:'Projecten',icon:'doc',parent:'docs',items:()=>live('proj',P.map(p=>({t:'url',name:p.name+'.webloc',url:p.url})))},
   dl:{name:'Downloads',icon:'dl',items:()=>live('dl',[
    {t:'img',name:'logo.svg',src:'data:image/svg+xml,'+encodeURIComponent(LOGO.replace('aria-hidden="true"','xmlns="http://www.w3.org/2000/svg" width="512" height="512"'))},
    {t:'txt',name:'partij-tegen-Orion.pgn',key:'pgn',text:PGN},
    {t:'txt',name:'boodschappen.txt',key:'boodschap',text:'- melk\n- brood\n- koffie (veel)\n- energiedrank voor de examens'}])},
   web:{name:'quintedev.be',icon:'globe',link:'https://quintedev.be'}
  }};

 /* ---------- prullenmand ---------- */
 const TR={
  put:(it,ctx)=>{if(it.deskApp){ctx.removeDesk(it.id);return}if(it.t==='app'||it.loc==='apps')return;S.gone=S.gone||[];S.trash=S.trash||[];const k=it.loc+'/'+it.name;if(!S.gone.includes(k))S.gone.push(k);const c=Object.assign({},it);delete c.loc;S.trash.push({loc:it.loc,it:c});save();subs.forEach(f=>f('trash'));if(S.sounds)TR.snd()},
  back:n=>{const x=(S.trash||[])[n];if(!x)return;S.trash.splice(n,1);S.gone=(S.gone||[]).filter(k=>k!==x.loc+'/'+x.it.name);save();subs.forEach(f=>f('trash'))},
  kill:n=>{const x=(S.trash||[])[n];if(!x)return;S.trash.splice(n,1);if(x.it.own)S.files=(S.files||[]).filter(f=>f.key!==x.it.key);save();subs.forEach(f=>f('trash'))},
  empty:()=>{(S.trash||[]).forEach(x=>{if(x.it.own)S.files=(S.files||[]).filter(f=>f.key!==x.it.key)});S.trash=[];save();subs.forEach(f=>f('trash'));if(S.sounds)TR.snd()},
  reset:()=>{S.gone=[];S.trash=[];save();subs.forEach(f=>f('trash'))},
  snd:()=>{try{const A=window.AudioContext||window.webkitAudioContext;const a=TR.ac||(TR.ac=new A());const t=a.currentTime,n=a.createBufferSource(),b=a.createBuffer(1,a.sampleRate*.25,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2);n.buffer=b;const f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=1800;const g=a.createGain();g.gain.value=.25*S.vol;n.connect(f).connect(g).connect(a.destination);n.start(t)}catch(e){}}
 };

 /* ---------- vensters per app ---------- */
 const TL=n=>`<span class="tl"><button class="r" aria-label="Sluit ${h(n)}"></button><button class="y" aria-label="Minimaliseer ${h(n)}"></button><button class="g" aria-label="Venster vergroten"></button></span>`;
 const SIDEI={trash:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 4h11M6 4V2.5h4V4M4 4l.7 9.5h6.6L12 4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',apps:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5 14 13H2z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M5 9.5h6" stroke="currentColor" stroke-width="1.4"/></svg>',desk:'<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1.5" y="2.5" width="13" height="9" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M5.5 14h5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',doc:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 1.5h5l3.5 3.5v9.5H4z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',dl:'<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8 4.5v6M5.5 8 8 10.5 10.5 8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',globe:'<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M1.5 8h13M8 1.5c-2.5 3-2.5 10 0 13M8 1.5c2.5 3 2.5 10 0 13" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>'};
 const NAV='<button class="nb bk" aria-label="Terug"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="m11 4-5 5 5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button class="nb fw" aria-label="Vooruit"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="m7 4 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>';

 const AIC={chat:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4.5h12a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5H9l-4 3v-3H4A1.5 1.5 0 0 1 2.5 13V6A1.5 1.5 0 0 1 4 4.5z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
  chats:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3.5 4h10A1.5 1.5 0 0 1 15 5.5v6a1.5 1.5 0 0 1-1.5 1.5H8l-3.5 2.5V13h-1A1.5 1.5 0 0 1 2 11.5v-6A1.5 1.5 0 0 1 3.5 4z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
  mark:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5.5 3h9v14l-4.5-3.2L5.5 17z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
  gear:'<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="2.6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M10 2.5v2M10 15.5v2M2.5 10h2M15.5 10h2M4.7 4.7l1.4 1.4M13.9 13.9l1.4 1.4M4.7 15.3l1.4-1.4M13.9 6.1l1.4-1.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  help:'<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M7.8 7.8a2.3 2.3 0 1 1 3.2 2.1c-.7.3-1 .8-1 1.5v.4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="10" cy="14.3" r=".9" fill="currentColor"/></svg>',
  user:'<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="7" r="3.2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3.5 17a6.5 6.5 0 0 1 13 0" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  star:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m10 2.8 2.2 4.6 5 .6-3.7 3.4 1 5-4.5-2.5-4.5 2.5 1-5L2.8 8l5-.6z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
  share:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 12.5V2.5M6.5 6 10 2.5 13.5 6M5 9H4v8.5h12V9h-1" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  more:'<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="4.5" cy="10" r="1.5" fill="currentColor"/><circle cx="10" cy="10" r="1.5" fill="currentColor"/><circle cx="15.5" cy="10" r="1.5" fill="currentColor"/></svg>',
  clip:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m15.5 9.5-5.8 5.8a3.6 3.6 0 0 1-5.1-5.1l6.4-6.4a2.4 2.4 0 0 1 3.4 3.4l-6.3 6.3a1.2 1.2 0 0 1-1.7-1.7l5.6-5.6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  send:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M17.5 2.5 9 11M17.5 2.5l-5 15-3.5-6.5-6.5-3.5z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  spark:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c.6 4.9 2.6 6.9 7.5 7.5-4.9.6-6.9 2.6-7.5 7.5-.6-4.9-2.6-6.9-7.5-7.5 4.9-.6 6.9-2.6 7.5-7.5z" fill="#fff" transform="translate(0 2)"/></svg>'};
 const WIN={
  files:a=>`<div class="fwin"><aside class="fside" data-drag>${TL('Finder')}<p class="fh">Favorieten</p>${['apps','desk','docs','dl'].map(k=>`<button class="fi" data-loc="${k}"><span>${SIDEI[{apps:'apps',desk:'desk',docs:'doc',dl:'dl'}[k]]}</span>${{apps:"Programma's",desk:'Bureaublad',docs:'Documenten',dl:'Downloads'}[k]}</button>`).join('')}<p class="fh">Locaties</p><button class="fi" data-loc="web"><span>${SIDEI.globe}</span>quintedev.be</button><button class="fi" data-loc="trash"><span>${SIDEI.trash}</span>Prullenmand</button><p class="fh">Tags</p><button class="fi tag" data-tag="proj"><span><i style="background:#FF9F0A"></i></span>Projecten</button><button class="fi tag" data-tag="school"><span><i style="background:#30D158"></i></span>School</button></aside>
   <section class="fmain"><div class="ftb" data-drag><span class="nav">${NAV}</span><b class="ftitle">Programma's</b><span class="rt"><button class="fempt" hidden>Leeg</button><button class="nb vw" aria-label="Wissel weergave"><svg width="18" height="16" viewBox="0 0 18 16" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.4"><rect x="1.5" y="1.5" width="6" height="5.5" rx="1.2"/><rect x="10.5" y="1.5" width="6" height="5.5" rx="1.2"/><rect x="1.5" y="9" width="6" height="5.5" rx="1.2"/><rect x="10.5" y="9" width="6" height="5.5" rx="1.2"/></g></svg></button><label class="fsrch"><span>${I.search}</span><input type="search" placeholder="Zoek" aria-label="Zoek in deze map" spellcheck="false"></label></span></div>
   <div class="fgrid" tabindex="0"></div><div class="fstat"></div></section></div>`,
  safari:a=>`<div class="tb sfb" data-drag>${TL('Safari')}<span class="nav">${NAV}</span><form class="surl"><span class="slk">${I.lockS}</span><input name="u" spellcheck="false" autocomplete="off" placeholder="Zoek of voer websitenaam in" aria-label="Adres"></form><span class="tbr"><button class="tbb srl" aria-label="Opnieuw laden"><svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 8A5.5 5.5 0 1 1 11.9 4.1M13.5 2v3.6H9.9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button class="tbb sext" aria-label="Open in een nieuw tabblad"><svg width="16" height="18" viewBox="0 0 16 18" aria-hidden="true"><path d="M8 11V1.5M4.5 5 8 1.5 11.5 5M3 8H2v8.5h12V8h-1" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button class="tbb shome" aria-label="Startpagina"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 7.5 8 2l6 5.5V14H2z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg></button></span><i class="sprog"></i></div><div class="sbody"></div>`,
  settings:a=>`<div class="setw"><aside class="sside" data-drag>${TL('Systeeminstellingen')}<label class="ssrch"><span>${I.search}</span><input type="search" placeholder="Zoek" aria-label="Zoek in instellingen" spellcheck="false"></label><button class="suser" data-pane="info">${AV()}<span class="sut"><b>Quinte Belmans</b><small>Account en info</small></span></button><nav class="snav"></nav></aside><section class="smain"><div class="stb" data-drag><span class="nav">${NAV}</span><b class="stitle"></b></div><div class="sbody2"></div></section></div>`,
  notes:a=>`<div class="ntw"><aside class="nside" data-drag>${TL('Notities')}<p class="fh">iCloud</p><button class="nfold on">Notities <span class="ncount"></span></button><button class="nfold" disabled>Recent verwijderd</button></aside><section class="nlist"><div class="ntb" data-drag><b>Notities</b><button class="nb nnew" aria-label="Nieuwe notitie"><svg width="17" height="17" viewBox="0 0 18 18" aria-hidden="true"><path d="M8 3H4.5A1.5 1.5 0 0 0 3 4.5v9A1.5 1.5 0 0 0 4.5 15h9a1.5 1.5 0 0 0 1.5-1.5V10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="m9 9.5 6-6M13 2.5l2.5 2.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></button><button class="nb ndel" aria-label="Verwijder notitie"><svg width="15" height="16" viewBox="0 0 15 16" aria-hidden="true"><path d="M2 4h11M5.5 4V2.5h4V4M3.5 4l.7 10h6.6l.7-10" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div><div class="nitems"></div></section><section class="nedit"><div class="ndate"></div><textarea class="ntext" spellcheck="false" aria-label="Notitie"></textarea></section></div>`,
  calc:a=>`<div class="cwin" data-drag>${TL('Rekenmachine')}<div class="cdisp" aria-live="polite">0</div><div class="ckeys">${[['AC','f'],['±','f'],['%','f'],['÷','o'],['7'],['8'],['9'],['×','o'],['4'],['5'],['6'],['−','o'],['1'],['2'],['3'],['+','o'],['0','w'],[','],['=','o']].map(([k,c])=>`<button class="ck ${c||''}" data-k="${k}">${k}</button>`).join('')}</div></div>`,
  preview:a=>`<div class="tb pvb" data-drag>${TL('Voorvertoning')}<span class="tt pvt">Voorvertoning</span><span class="tbr"><button class="tbb pzo" aria-label="Zoom uit">−</button><button class="tbb pzi" aria-label="Zoom in">+</button></span></div><div class="pvbody"></div>`,
  text:a=>`<div class="tb txb" data-drag>${TL('Teksteditor')}<span class="tt txt">Naamloos</span><span class="tbr"><span class="txs">Bewaard</span></span></div><textarea class="txa" spellcheck="false" aria-label="Tekst"></textarea>`,
  mc:a=>`<div class="tb dark mcb" data-drag>${TL('Minecraft Classic')}<span class="mctt">Minecraft Classic</span><form class="mcj"><input name="j" placeholder="Plak een uitnodigingslink om mee te spelen" aria-label="Uitnodigingslink" spellcheck="false" autocomplete="off"><button>Doe mee</button></form><span class="tbr"><button class="tbb mcn" aria-label="Nieuwe wereld"><svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 8A5.5 5.5 0 1 1 11.9 4.1M13.5 2v3.6H9.9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button class="tbb mcx" aria-label="Open in een nieuw tabblad"><svg width="16" height="18" viewBox="0 0 16 18" aria-hidden="true"><path d="M8 11V1.5M4.5 5 8 1.5 11.5 5M3 8H2v8.5h12V8h-1" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button></span></div><div class="webv mcv"><iframe title="Minecraft Classic" allow="fullscreen; autoplay; clipboard-read; clipboard-write; gamepad" referrerpolicy="strict-origin-when-cross-origin"></iframe><div class="wload"><span class="spin"></span></div></div><p class="mchint">Tip: in het spel krijg je onder <b>Invite</b> een link. Stuur die naar een vriend, die plakt hem hierboven.</p>`,
  chat:a=>`<div class="aiw"><nav class="airail" data-drag>${TL('Chat')}<button class="air new" data-a="new" aria-label="Nieuw gesprek"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4v12M4 10h12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button><button class="air on" data-a="chat" aria-label="Gesprek">${AIC.chat}</button><hr><button class="air" data-a="set" aria-label="Instellingen">${AIC.gear}</button><button class="air" data-a="help" aria-label="Hulp">${AIC.help}</button><button class="air" data-a="me" aria-label="Profiel">${AIC.user}</button></nav>
   <section class="aimain"><header class="aitop" data-drag><b class="aititle">Nieuw gesprek</b><span class="rt"><button class="nb" data-a="share" aria-label="Kopieer gesprek">${AIC.share}</button><button class="nb" data-a="more" aria-label="Meer">${AIC.more}</button></span></header>
   <div class="aimsgs" aria-live="polite"></div>
   <form class="aiin"><button type="button" class="aiclip" aria-label="Voeg bestand toe">${AIC.clip}</button><textarea rows="1" placeholder="Stel een vraag…" aria-label="Bericht" spellcheck="false"></textarea><button class="aisend" aria-label="Verstuur" disabled>${AIC.send}</button></form></section></div>`,
  cal:a=>`<div class="calw"><aside class="cals" data-drag>${TL('Agenda')}<div class="calmini"></div><p class="fh">Agenda's</p><label class="calk"><i style="background:#FF3B30"></i>Persoonlijk</label><label class="calk"><i style="background:#4F46E5"></i>School</label></aside><section class="calm"><div class="calt" data-drag><b class="calh"></b><span class="rt"><button class="nb cpv" aria-label="Vorige maand"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="m11 4-5 5 5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button class="sbt2 ctd">Vandaag</button><button class="nb cnx" aria-label="Volgende maand"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="m7 4 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button></span></div><div class="calwd">${['ma','di','wo','do','vr','za','zo'].map(d=>`<span>${d}</span>`).join('')}</div><div class="calg"></div></section></div>`,
  clock:a=>`<div class="tb ckb" data-drag>${TL('Klok')}<span class="cktabs" role="tablist"><button class="on" data-t="w" role="tab">Wereldklok</button><button data-t="s" role="tab">Stopwatch</button><button data-t="t" role="tab">Timer</button></span></div><div class="ckbody"></div>`,
  about:a=>`<div class="abw" data-drag>${TL('Over deze Mac')}<div class="abl">${LOGO}</div><h2>Portfolio Book Pro</h2><p class="abs">14 inch · 2026</p><dl><dt>Chip</dt><dd>Q1 Max</dd><dt>Geheugen</dt><dd>32 GB</dd><dt>Opstartschijf</dt><dd>Portfolio HD</dd><dt>Serienummer</dt><dd>QB2026GEEL</dd><dt>Systeem</dt><dd>Tahoe 26.2</dd></dl><button class="abm">Meer info…</button><p class="abc">Nagemaakt door Quinte Belmans</p></div>`
 };
 const SIZES={chat:[940,620,170,70],mc:[1040,660,120,48],cal:[860,560,200,90],clock:[640,440,320,140],files:[820,500,230,110],safari:[1000,620,140,60],settings:[760,560,260,90],notes:[860,520,210,120],calc:[232,336,700,180],preview:[560,660,360,64],text:[620,440,330,150],about:[300,400,490,150]};

 /* ---------- Finder ---------- */
 function finder(el,ctx){
  const grid=el.querySelector('.fgrid'),title=el.querySelector('.ftitle'),stat=el.querySelector('.fstat'),q=el.querySelector('.fsrch input');
  let hist=[],hi=-1,loc='apps',list=false,items=[],sel=-1;
  const icon=it=>it.t==='app'?ctx.icon(it.id):it.t==='dir'?I.folder(Math.random().toString(36).slice(2,6)):it.t==='url'?I.link:it.t==='cv'?I.file('PDF','#E5483D'):it.t==='img'?I.file('SVG','#F08A24'):I.file(it.name.split('.').pop().toUpperCase().slice(0,4),'#8C8C91');
  const kind=it=>({app:'Programma',dir:'Map',url:'Internetlocatie',cv:'PDF-document',img:'SVG-afbeelding',txt:'Tekstdocument'}[it.t]);
  const render=()=>{const F=FSYS(ctx),d=F[loc];title.textContent=d.name;const eb=el.querySelector('.fempt');eb.hidden=loc!=='trash';eb.disabled=!(S.trash||[]).length;const f=(q.value||'').toLowerCase();items=d.items().filter(it=>!f||it.name.toLowerCase().includes(f));sel=-1;
   el.querySelectorAll('.fi[data-loc]').forEach(b=>b.classList.toggle('on',b.dataset.loc===loc||(loc==='proj'&&b.dataset.loc==='docs')));
   grid.classList.toggle('list',list);
   grid.innerHTML=(list?'<div class="frow fhead"><span>Naam</span><span>Soort</span></div>':'')+items.map((it,n)=>`<button class="fa${list?' frow':''}" data-n="${n}"${it.t==='app'?` data-app="${it.id}"`:''}><i class="ai">${icon(it)}</i><span class="lb">${h(it.name)}</span>${list?`<span class="fk">${kind(it)}</span>`:''}</button>`).join('')+(items.length?'':'<p class="fempty">Geen onderdelen</p>');
   stat.textContent=items.length+(items.length===1?' onderdeel':' onderdelen');
   el.querySelector('.bk').disabled=hi<=0;el.querySelector('.fw').disabled=hi>=hist.length-1;
   grid.querySelectorAll('.fa').forEach(b=>{const it=items[+b.dataset.n];
    b.addEventListener('click',()=>{select(+b.dataset.n)});
    b.addEventListener('dblclick',()=>openIt(it));
    b.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();openIt(it)}});
    b.addEventListener('contextmenu',e=>{e.preventDefault();e.stopPropagation();select(+b.dataset.n);ctx.menu(e,loc==='trash'?[['Zet terug',()=>TR.back(it.tn)],['Verwijder direct',()=>TR.kill(it.tn)],['Leeg prullenmand',()=>TR.empty()]]:[['Open',()=>openIt(it)]].concat(it.t==='app'&&it.id!=='files'&&!it.deskApp?[['Zet op bureaublad',()=>ctx.toDesk(it.id)]]:[]).concat(canDel(it)?[[it.deskApp?'Verwijder van bureaublad':'Verplaats naar prullenmand',()=>del(it)]]:[]).concat([['Toon info',()=>ctx.notify(it.name,kind(it))]]))});
    if(it.t==='app')ctx.iconDrag(b,it.id)})};
  const canDel=it=>it&&(it.deskApp||(it.t!=='app'&&loc!=='apps'&&loc!=='trash'));
  const del=it=>{if(canDel(it))TR.put(it,ctx)};
  const select=n=>{sel=n;grid.querySelectorAll('.fa').forEach(b=>b.classList.toggle('sel',+b.dataset.n===n))};
  const go=(l,push=true)=>{const F=FSYS(ctx);if(!F[l])return;if(F[l].link){ctx.open('safari',undefined,F[l].link);return}loc=l;q.value='';if(push){hist=hist.slice(0,hi+1);hist.push(l);hi=hist.length-1}render()};
  const openIt=it=>{if(!it)return;if(loc==='trash'){TR.back(it.tn);return}if(it.t==='app')ctx.open(it.id,it.id===ctx.home?true:undefined);else if(it.t==='dir')go(it.to);else if(it.t==='url')ctx.open('safari',undefined,it.url);else if(it.t==='cv')ctx.open('preview',undefined,{t:'cv',name:it.name});else if(it.t==='img')ctx.open('preview',undefined,{t:'img',name:it.name,src:it.src});else if(it.t==='txt')ctx.open('text',undefined,{name:it.name,key:it.key,text:it.text})};
  el.querySelectorAll('.fi[data-loc]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.loc)));
  el.querySelectorAll('.fi.tag').forEach(b=>b.addEventListener('click',()=>go(b.dataset.tag==='proj'?'proj':'docs')));
  el.querySelector('.bk').onclick=()=>{if(hi>0){hi--;go(hist[hi],false)}};
  el.querySelector('.fw').onclick=()=>{if(hi<hist.length-1){hi++;go(hist[hi],false)}};
  el.querySelector('.vw').onclick=()=>{list=!list;render()};
  el.querySelector('.fempt').onclick=()=>TR.empty();
  const onT=k=>{if(k==='trash'&&el.isConnected)render()};subs.add(onT);
  const newDoc=()=>{const L=['docs','dl','desk'].includes(loc)?loc:'docs';S.files=S.files||[];let n=1;const names=FSYS(ctx)[L].items().map(x=>x.name);while(names.includes(`Naamloos${n>1?' '+n:''}.txt`))n++;const f={loc:L,name:`Naamloos${n>1?' '+n:''}.txt`,key:'u'+Date.now(),text:''};S.files.push(f);save();if(loc!==L)go(L);else render();ctx.open('text',undefined,{name:f.name,key:f.key,text:''})};
  q.addEventListener('input',render);
  grid.addEventListener('click',e=>{if(e.target===grid)select(-1)});
  grid.addEventListener('keydown',e=>{if(!items.length)return;const cols=list?1:Math.max(1,Math.floor((grid.clientWidth-36)/112));let n=sel;
   if(e.key==='ArrowRight')n=Math.min(items.length-1,sel+1);else if(e.key==='ArrowLeft')n=Math.max(0,sel-1);else if(e.key==='ArrowDown')n=Math.min(items.length-1,sel<0?0:sel+cols);else if(e.key==='ArrowUp')n=Math.max(0,sel-cols);else if(e.key==='Enter'&&sel>=0){openIt(items[sel]);return}else if((e.key==='Delete'||e.key==='Backspace')&&sel>=0){e.preventDefault();if(loc==='trash')TR.kill(items[sel].tn);else del(items[sel]);return}else return;e.preventDefault();select(n);const b=grid.querySelector(`.fa[data-n="${n}"]`);b&&b.focus({preventScroll:false})});
  go('apps');
  return {go:l=>{if(typeof l==='string')go(l)},refresh:render,destroy:()=>subs.delete(onT),
   menu:()=>[['Archief',[['Nieuw Finder-venster',()=>ctx.open('files'),'⌘N'],['Nieuw tekstdocument',newDoc,'⌥⌘N'],['-'],['Verplaats naar prullenmand',()=>{if(sel>=0)del(items[sel])},'⌘⌫'],['Leeg prullenmand…',()=>TR.empty(),'⇧⌘⌫']]],['Weergave',[[list?'Als symbolen':'Als lijst',()=>{list=!list;render()},'⌘1'],['-'],['Programma\'s',()=>go('apps'),'⇧⌘A'],['Documenten',()=>go('docs'),'⇧⌘O'],['Downloads',()=>go('dl'),'⌥⌘L']]]]}
 }

 /* ---------- Safari ---------- */
 const SITES=()=>{const s=[];P.forEach(p=>s.push({name:p.name,url:p.url,host:p.host,c:p.c,embed:!!p.embed}));
  const soc=[...document.querySelectorAll('a[href*="github.com"],a[href*="linkedin.com"]')].map(a=>a.href);
  const gh=soc.find(u=>u.includes('github.com'))||'https://github.com/usernameQuinteBel',li=soc.find(u=>u.includes('linkedin.com'));
  s.push({name:'GitHub',url:gh,host:'github.com',c:'#24292F'});if(li)s.push({name:'LinkedIn',url:li,host:'linkedin.com',c:'#0A66C2'});
  s.push({name:'quintedev.be',url:'https://quintedev.be',host:'quintedev.be',c:'#4F46E5'});
  s.push({name:'Google',url:'https://www.google.com',host:'google.com',c:'#4285F4'},{name:'Wikipedia',url:'https://nl.wikipedia.org/wiki/Geel',host:'wikipedia.org',c:'#636466'},{name:'Kaart van Geel',url:'https://www.openstreetmap.org/#map=14/51.162/4.99',host:'openstreetmap.org',c:'#7EBC6F'},{name:'YouTube',url:'https://www.youtube.com/watch?v=jfKfPfyJRdk',host:'youtube.com',c:'#FF0033'});return s};
 function safari(el,ctx){
  const body=el.querySelector('.sbody'),form=el.querySelector('.surl'),inp=form.querySelector('input'),prog=el.querySelector('.sprog');
  let hist=[],hi=-1,cur=null;
  const norm=raw=>{let t=(raw||'').trim();if(!t)return null;if(/\s/.test(t)||!/\.[a-z]{2,}/i.test(t))return {search:t};if(!/^https?:\/\//i.test(t))t='https://'+t;try{return {url:new URL(t).href}}catch(e){return {search:raw}}};
  /* welke sites laten zich insluiten? eigen projecten, Wikipedia, Google (igu), YouTube-video's, OpenStreetMap-kaarten */
  const BLOCK=/(^|\.)(github\.com|linkedin\.com|facebook\.com|instagram\.com|x\.com|twitter\.com|bing\.com|duckduckgo\.com|reddit\.com|tiktok\.com|netflix\.com|amazon\.[a-z.]+|chatgpt\.com|openai\.com|claude\.ai|anthropic\.com|apple\.com|microsoft\.com|developer\.mozilla\.org|stackoverflow\.com|bol\.com|spotify\.com|twitch\.tv)$/i;
  const frameUrl=u=>{let x;try{x=new URL(u)}catch(e){return null}const H=x.host.replace(/^www\./,'');
   if(P.some(p=>p.embed&&p.host===x.host))return {src:u,ok:true};
   if(/(^|\.)google\.[a-z.]+$/.test(H)){if(x.pathname.startsWith('/search')){x.searchParams.set('igu','1');return {src:x.href,ok:true}}return {src:'https://www.google.com/webhp?igu=1',ok:true}}
   if(H==='youtu.be')return {src:'https://www.youtube.com/embed/'+x.pathname.slice(1),ok:true};
   if(/(^|\.)youtube\.com$/.test(H)){const v=x.searchParams.get('v');if(v)return {src:'https://www.youtube.com/embed/'+v+'?autoplay=1',ok:true};if(x.pathname.startsWith('/embed/'))return {src:u,ok:true};return null}
   if(/(^|\.)openstreetmap\.org$/.test(H)){const m=(x.hash.match(/map=(\d+)\/([-\d.]+)\/([-\d.]+)/)||[]);const z=+m[1]||14,la=+m[2]||51.162,lo=+m[3]||4.99,d=180/Math.pow(2,z)*1.4;return {src:`https://www.openstreetmap.org/export/embed.html?bbox=${lo-d*1.6},${la-d*.7},${lo+d*1.6},${la+d*.7}&layer=mapnik&marker=${la},${lo}`,ok:true}}
   if(/(^|\.)wikipedia\.org$/.test(H)||H==='example.com')return {src:u,ok:true};
   if(BLOCK.test(H))return null;
   return {src:u,ok:false}};
  const start=()=>{const s=SITES();body.innerHTML=`<div class="sstart"><h3>Favorieten</h3><div class="sfav">${s.map((x,n)=>`<button class="sf" data-n="${n}"><i style="background:${x.c}">${h(x.name[0])}</i><span>${h(x.name)}</span></button>`).join('')}</div>
   <h3>Privacyrapport</h3><div class="spriv"><span class="sshield"><svg viewBox="0 0 20 22" aria-hidden="true"><path d="M10 1 2 4v6c0 5.5 3.4 9.4 8 11 4.6-1.6 8-5.5 8-11V4z" fill="currentColor"/></svg></span><p><b>0</b> trackers werden de afgelopen zeven dagen geblokkeerd. Deze Mac verzamelt niets: alles blijft in je browser.</p></div>
   <h3>Leeslijst</h3><div class="sread">${s.slice(0,3).map((x,n)=>`<button class="sr" data-n="${n}"><i style="background:${x.c}">${h(x.name[0])}</i><span><b>${h(x.name)}</b><small>${h(x.host)}</small></span></button>`).join('')}</div></div>`;
   body.querySelectorAll('[data-n]').forEach(b=>b.addEventListener('click',()=>nav(s[+b.dataset.n].url)))};
  const load=()=>{prog.classList.remove('go');void prog.offsetWidth;prog.classList.add('go');
   if(!cur){inp.value='';el.querySelector('.slk').hidden=true;start();ctx.title('Startpagina');return}
   el.querySelector('.slk').hidden=!cur.url;
   if(cur.search){inp.value=cur.search;ctx.title(cur.search);frame('https://www.google.com/search?igu=1&q='+encodeURIComponent(cur.search),true);return}
   const u=new URL(cur.url);inp.value=u.host+(u.pathname==='/'?'':u.pathname);ctx.title(u.host);
   const f=frameUrl(cur.url);
   if(f)frame(f.src,f.ok);
   else body.innerHTML=`<div class="sblock"><div class="sbi ltr">${h(u.host.replace(/^www\./,'')[0].toUpperCase())}</div><h3>${h(u.host)}</h3><p>Deze website staat niet toe dat hij in een ander venster getoond wordt. Open hem in een nieuw tabblad van je eigen browser.</p><a class="sbtn" href="${h(cur.url)}" target="_blank" rel="noopener">Open ${h(u.host)}</a></div>`;
   el.querySelector('.bk').disabled=hi<=0;el.querySelector('.fw').disabled=hi>=hist.length-1};
  const frame=(src,ok)=>{body.innerHTML=`<div class="webv"><iframe title="Webpagina" src="${h(src)}" allow="autoplay; clipboard-write; fullscreen; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin"></iframe><div class="wload"><span class="spin"></span></div></div>${ok?'':`<div class="shint"><span>Blijft de pagina leeg? Deze site laat zich misschien niet in een venster tonen.</span><a href="${h(cur.url)}" target="_blank" rel="noopener">Open in nieuw tabblad</a><button aria-label="Sluit melding">×</button></div>`}`;
   const fr=body.querySelector('iframe');fr.addEventListener('load',()=>fr.parentElement.classList.add('ok'));const sh=body.querySelector('.shint');if(sh){sh.querySelector('button').onclick=()=>sh.remove();setTimeout(()=>sh.classList.add('in'),1800)}};
  const nav=(raw,push=true)=>{const t=raw==null?null:(typeof raw==='object'?raw:norm(raw));if(raw!=null&&!t)return;hist=hist.slice(0,hi+1);if(push){hist.push(t);hi=hist.length-1}cur=t;load();el.querySelector('.bk').disabled=hi<=0;el.querySelector('.fw').disabled=hi>=hist.length-1};
  form.addEventListener('submit',e=>{e.preventDefault();nav(inp.value);inp.blur()});
  inp.addEventListener('focus',()=>setTimeout(()=>inp.select(),0));
  el.querySelector('.bk').onclick=()=>{if(hi>0){hi--;cur=hist[hi];load()}};
  el.querySelector('.fw').onclick=()=>{if(hi<hist.length-1){hi++;cur=hist[hi];load()}};
  el.querySelector('.srl').onclick=()=>load();
  el.querySelector('.shome').onclick=()=>nav(null);
  el.querySelector('.sext').onclick=()=>{const u=cur&&cur.url?cur.url:cur&&cur.search?'https://duckduckgo.com/?q='+encodeURIComponent(cur.search):null;if(u)window.open(u,'_blank','noopener')};
  hist=[null];hi=0;load();
  return {go:u=>{if(u)nav(u)},focusUrl:()=>{inp.focus()},
   menu:()=>[['Archief',[['Nieuw tabblad',()=>nav(null),'⌘T'],['Open locatie…',()=>inp.focus(),'⌘L'],['-'],['Open in eigen browser',()=>el.querySelector('.sext').click()]]],['Weergave',[['Laad pagina opnieuw',()=>load(),'⌘R'],['Startpagina',()=>nav(null),'⇧⌘H']]],['Bladwijzers',SITES().map(s=>[s.name,()=>nav(s.url)])]]}
 }

 /* ---------- Systeeminstellingen ---------- */
 const PANES=[['wifi','Wi-Fi','#0A84FF',I.wifi],['bt','Bluetooth','#0A84FF',I.bt],['info','Algemeen','#8E8E93','<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="2.4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M3.4 12.6l1.4-1.4M11.2 4.8l1.4-1.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>'],['look','Weergave','#1C1C1E',I.half],['desk','Bureaublad en dock','#30B0C7','<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1.5" y="2.5" width="13" height="9" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4.5 9.5h7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>'],['disp','Schermen','#0A84FF',I.sun],['sound','Geluid','#FF375F',I.vol],['bat','Batterij','#30D158','<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1" y="4.5" width="12" height="7" rx="2" fill="none" stroke="currentColor" stroke-width="1.4"/><rect x="2.8" y="6.3" width="7" height="3.4" rx=".8" fill="currentColor"/><path d="M14.4 6.8v2.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>'],['lock','Vergrendelscherm','#1C1C1E',I.lockS]];
 function settings(el,ctx){
  const nav=el.querySelector('.snav'),body=el.querySelector('.sbody2'),tt=el.querySelector('.stitle'),q=el.querySelector('.ssrch input');
  let pane='look',hist=['look'],hi=0;
  const row=(lab,ctl,sub)=>`<div class="srow"><span><b>${lab}</b>${sub?`<small>${sub}</small>`:''}</span>${ctl}</div>`;
  const grp=(rows,head)=>`${head?`<p class="sgh">${head}</p>`:''}<div class="sgrp">${rows.join('')}</div>`;
  const slider=(act,v,min,max,step,l,r)=>`<span class="ssl">${l||''}<input type="range" data-act="${act}" min="${min}" max="${max}" step="${step}" value="${v}" aria-label="${act}">${r||''}</span>`;
  const R={
   wifi:()=>grp([row('Wi-Fi',tog(S.wifi,'wifi','Wi-Fi'))])+(S.wifi?grp([row('Quinte-5G',`<span class="sok">${I.check} Verbonden</span>`,'Beveiligd · 5 GHz'),row('Thomas More','<button class="sbt2" data-act="join">Verbind</button>','Bedrijfsnetwerk'),row('eduroam','<button class="sbt2" data-act="join">Verbind</button>','WPA2-Enterprise'),row('Proximus-Fon','<button class="sbt2" data-act="join">Verbind</button>','Openbaar')],'Netwerken'):'<p class="snote">Wi-Fi staat uit.</p>'),
   bt:()=>grp([row('Bluetooth',tog(S.bt,'bt','Bluetooth'),S.bt?'Zichtbaar als “Portfolio Book Pro”':'')])+(S.bt?grp([row('Koptelefoon van Quinte','<span class="sok">Verbonden</span>','Batterij 72%'),row('Draadloze muis','<span class="smut">Niet verbonden</span>'),row('Toetsenbord','<span class="smut">Niet verbonden</span>')],'Mijn apparaten'):''),
   info:()=>`<div class="sinfo"><div class="sil">${LOGO}</div><h3>Portfolio Book Pro</h3><p>14 inch · 2026</p></div>`+grp([row('Naam','Quinte Belmans'),row('Chip','Q1 Max'),row('Geheugen','32 GB'),row('Serienummer','QB2026GEEL'),row('Systeem','Tahoe 26.2')])+grp([row('Software-update','<span class="sok">'+I.check+' Bijgewerkt</span>','Je systeem is up-to-date.'),row('Opslag','<span class="sstor"><i style="width:38%"></i></span>','190 GB van 512 GB gebruikt'),row('Standaardbestanden','<button class="sbt2" data-act="resetFiles">Zet terug</button>','Haalt verwijderde bestanden terug')]),
   look:()=>grp([`<div class="srow col"><b>Weergave</b><div class="sthemes">${[['licht','Licht'],['donker','Donker'],['auto','Automatisch']].map(([v,l])=>`<button class="sth${S.theme===v?' on':''}" data-act="theme" data-v="${v}"><i class="t-${v}"><span></span></i>${l}</button>`).join('')}</div></div>`,
     `<div class="srow"><b>Accentkleur</b><span class="saccs">${ACC.map(([l,c])=>`<button class="sacc${S.accent===c?' on':''}" data-act="accent" data-v="${c}" style="--c:${c}" aria-label="${l}" title="${l}"></button>`).join('')}</span></div>`]),
   desk:()=>grp([`<div class="srow col"><b>Achtergrond</b><div class="swalls">${WALLS.map(([l,bg],n)=>`<button class="swl${S.wall===n?' on':''}" data-act="wall" data-v="${n}"><i style="background:${bg||'linear-gradient(135deg,#2E5BE0,#9B6BF2 45%,#FF9B52 80%,#FFD39A)'}"></i>${l}</button>`).join('')}</div></div>`])+
     grp([row('Grootte',slider('dock',S.dock,40,72,1,'<small>Klein</small>','<small>Groot</small>')),row('Vergroting',tog(S.mag,'mag','Vergroting')),row('Dock automatisch verbergen',tog(S.hide,'hide','Dock automatisch verbergen'))],'Dock'),
   disp:()=>grp([row('Helderheid',slider('bright',S.bright,.3,1,.01,I.sun.replace('viewBox','class="sm" viewBox'),I.sun)),row('Night Shift',tog(S.night,'night','Night Shift'),'Warmere kleuren voor ’s avonds')]),
   sound:()=>grp([row('Volume',slider('vol',S.vol,0,1,.01,I.vol.replace('viewBox','class="sm" viewBox'),I.vol)),row('Speel geluidseffecten',tog(S.sounds,'sounds','Geluidseffecten'))])+grp([row('Uitvoer','Ingebouwde luidsprekers')]),
   bat:()=>`<div class="sbatbig"><b class="bpct2">—</b><span>Batterijniveau</span></div>`+grp([row('Energiebesparing',tog(S.eco,'eco','Energiebesparing'),'Minder animaties en doorschijnende effecten'),row('Batterijconditie','Normaal')]),
   lock:()=>grp([row('Vergrendel scherm nu','<button class="sbt2" data-act="lockNow">Vergrendel</button>'),row('Toon grote klok','Altijd')])
  };
  const draw=()=>{const f=(q.value||'').toLowerCase();nav.innerHTML=PANES.filter(([,l])=>!f||l.toLowerCase().includes(f)).map(([id,l,c,ic])=>`<button class="sni${pane===id?' on':''}" data-pane="${id}"><i style="background:${c}">${ic}</i>${l}</button>`).join('');
   const P0=PANES.find(x=>x[0]===pane);tt.textContent=P0?P0[1]:'';body.innerHTML=R[pane]();body.scrollTop=0;
   el.querySelector('.bk').disabled=hi<=0;el.querySelector('.fw').disabled=hi>=hist.length-1;
   const bp=body.querySelector('.bpct2');if(bp)ctx.battery(b=>bp.textContent=b+'%')};
  const go=(p,push=true)=>{if(!R[p])return;pane=p;if(push){hist=hist.slice(0,hi+1);hist.push(p);hi=hist.length-1}draw()};
  nav.addEventListener('click',e=>{const b=e.target.closest('[data-pane]');if(b)go(b.dataset.pane)});
  el.querySelector('.suser').onclick=()=>go('info');
  q.addEventListener('input',()=>{draw();const f=q.value.toLowerCase();const m=PANES.find(([,l])=>l.toLowerCase().includes(f));if(f&&m&&m[0]!==pane)go(m[0])});
  el.querySelector('.bk').onclick=()=>{if(hi>0){hi--;go(hist[hi],false)}};
  el.querySelector('.fw').onclick=()=>{if(hi<hist.length-1){hi++;go(hist[hi],false)}};
  body.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b||b.tagName==='INPUT')return;const a=b.dataset.act,v=b.dataset.v;
   if(b.classList.contains('mtog')){if(a!=='none')set(a,!S[a]);else b.classList.toggle('on');draw();return}
   if(a==='theme')set('theme',v);else if(a==='accent')set('accent',v);else if(a==='wall')set('wall',+v);else if(a==='lockNow')ctx.power('lock');else if(a==='resetFiles'){TR.reset();b.textContent='Teruggezet';b.disabled=true;return}else if(a==='join'){b.textContent='Wachtwoord nodig';b.disabled=true}
   draw()});
  body.addEventListener('input',e=>{const r=e.target.closest('input[type=range]');if(r)set(r.dataset.act,+r.value)});
  draw();
  const off=(k)=>{if(['wifi','bt'].includes(k)&&(pane==='wifi'||pane==='bt'))draw()};subs.add(off);
  return {go:p=>{if(p)go(p)},destroy:()=>subs.delete(off)}
 }

 /* ---------- Notities ---------- */
 const seedNotes=()=>[{id:1,t:Date.now(),text:'Welkom bij Notities\n\nAlles wat je hier schrijft, blijft bewaard in je browser.\n\nKlik op het potloodje om een nieuwe notitie te maken.'},{id:2,t:Date.now()-864e5,text:'Ideeën voor het portfolio\n\n- Blokwereld: meer biomen\n- Paardensprong: toernooimodus\n- Radio: verzoeknummers'}];
 function notes(el,ctx){
  if(!Array.isArray(S.notes))S.notes=seedNotes();
  const list=el.querySelector('.nitems'),ta=el.querySelector('.ntext'),dt=el.querySelector('.ndate'),cnt=el.querySelector('.ncount');let cur=S.notes[0]&&S.notes[0].id;
  const df=t=>new Intl.DateTimeFormat('nl-BE',{day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit'}).format(t);
  const sf=t=>{const d=new Date(t),n=new Date();return d.toDateString()===n.toDateString()?new Intl.DateTimeFormat('nl-BE',{hour:'2-digit',minute:'2-digit'}).format(d):new Intl.DateTimeFormat('nl-BE',{day:'numeric',month:'numeric',year:'2-digit'}).format(d)};
  const draw=()=>{S.notes.sort((a,b)=>b.t-a.t);cnt.textContent=S.notes.length;list.innerHTML=S.notes.map(n=>{const [t,...r]=(n.text||'').split('\n');const rest=r.join(' ').trim();return `<button class="ni${n.id===cur?' on':''}" data-id="${n.id}"><b>${h(t.trim()||'Nieuwe notitie')}</b><span><em>${sf(n.t)}</em> ${h(rest||'Geen extra tekst')}</span></button>`}).join('')||'<p class="fempty">Geen notities</p>';
   const n=S.notes.find(x=>x.id===cur);ta.disabled=!n;ta.value=n?n.text:'';dt.textContent=n?df(n.t):''};
  list.addEventListener('click',e=>{const b=e.target.closest('.ni');if(!b)return;cur=+b.dataset.id;draw()});
  ta.addEventListener('input',()=>{const n=S.notes.find(x=>x.id===cur);if(!n)return;n.text=ta.value;n.t=Date.now();save();const b=list.querySelector(`.ni[data-id="${cur}"]`);if(b){const [t,...r]=n.text.split('\n');b.querySelector('b').textContent=t.trim()||'Nieuwe notitie';b.querySelector('span').innerHTML=`<em>${sf(n.t)}</em> ${h(r.join(' ').trim()||'Geen extra tekst')}`}dt.textContent=df(n.t)});
  const add=()=>{const n={id:Date.now(),t:Date.now(),text:''};S.notes.unshift(n);cur=n.id;save();draw();ta.focus()};
  const del=()=>{const i=S.notes.findIndex(x=>x.id===cur);if(i<0)return;S.notes.splice(i,1);cur=S.notes[0]&&S.notes[0].id;save();draw()};
  el.querySelector('.nnew').onclick=add;el.querySelector('.ndel').onclick=del;
  draw();
  return {menu:()=>[['Archief',[['Nieuwe notitie',add,'⌘N'],['Verwijder notitie',del,'⌫']]]]}
 }

 /* ---------- Rekenmachine ---------- */
 function calc(el){
  const d=el.querySelector('.cdisp');let a=null,op=null,cur='0',fresh=true;
  const fmt=v=>{if(!isFinite(v))return 'Fout';let s=String(+v.toPrecision(10));if(s.length>11)s=v.toExponential(5);return s.replace('.',',')};
  const num=()=>parseFloat(cur.replace(',','.'));
  const calcu=(x,y,o)=>o==='+'?x+y:o==='−'?x-y:o==='×'?x*y:o==='÷'?x/y:y;
  const show=()=>{d.textContent=cur.length>9?fmt(num()):cur;d.style.fontSize=d.textContent.length>7?(46-(d.textContent.length-7)*4)+'px':'';el.querySelector('[data-k="AC"]').textContent=(cur!=='0'&&!fresh)||a!==null?'C':'AC';el.querySelectorAll('.ck.o').forEach(b=>b.classList.toggle('on',fresh&&b.dataset.k===op&&op!=='='))};
  const press=k=>{
   if(/^[0-9]$/.test(k)){cur=fresh||cur==='0'?k:(cur.replace(/[,\-]/g,'').length<9?cur+k:cur);fresh=false}
   else if(k===','){if(fresh){cur='0,';fresh=false}else if(!cur.includes(','))cur+=','}
   else if(k==='AC'){if(el.querySelector('[data-k="AC"]').textContent==='C'&&!fresh){cur='0';fresh=true}else{a=null;op=null;cur='0';fresh=true}}
   else if(k==='±'){if(cur!=='0')cur=cur.startsWith('-')?cur.slice(1):'-'+cur}
   else if(k==='%'){cur=fmt(num()/100)}
   else if(k==='='){if(op&&a!==null){cur=fmt(calcu(a,num(),op));a=null;op=null;fresh=true}}
   else{if(op&&a!==null&&!fresh){cur=fmt(calcu(a,num(),op))}a=num();op=k;fresh=true}
   show()};
  el.querySelector('.ckeys').addEventListener('click',e=>{const b=e.target.closest('.ck');if(b)press(b.dataset.k)});
  const keys={'*':'×','x':'×','/':'÷','-':'−','+':'+','Enter':'=','=':'=','.':',',',':',','%':'%','Escape':'AC','Backspace':'⌫'};
  return {key:e=>{let k=/^[0-9]$/.test(e.key)?e.key:keys[e.key];if(!k)return false;if(k==='⌫'){cur=cur.length>1&&!fresh?cur.slice(0,-1):'0';show();return true}press(k);const b=el.querySelector(`.ck[data-k="${k}"]`);if(b){b.classList.add('hit');setTimeout(()=>b.classList.remove('hit'),120)}return true}}
 }

 /* ---------- Voorvertoning en Teksteditor ---------- */
 function preview(el,ctx){
  const body=el.querySelector('.pvbody'),tt=el.querySelector('.pvt');let z=1;
  const zoom=()=>{const pg=body.firstElementChild;if(pg)pg.style.transform=`scale(${z})`};
  const show=f=>{if(!f)return;tt.textContent=f.name;ctx.title(f.name);z=1;
   if(f.t==='cv'){const a=document.querySelector('#sheet .a4');body.innerHTML=`<div class="pvpage">${a?a.innerHTML:'<h2>Quinte Belmans</h2>'}</div>`}
   else body.innerHTML=`<div class="pvimg"><img src="${h(f.src)}" alt="${h(f.name)}"></div>`;zoom()};
  el.querySelector('.pzi').onclick=()=>{z=Math.min(2,z+.15);zoom()};el.querySelector('.pzo').onclick=()=>{z=Math.max(.5,z-.15);zoom()};
  return {go:show}
 }
 function textedit(el,ctx){
  const ta=el.querySelector('.txa'),tt=el.querySelector('.txt'),st=el.querySelector('.txs');let f=null,tm=0;
  const show=x=>{if(!x)return;f=x;tt.textContent=x.name;ctx.title(x.name);ta.value=(S.texts&&S.texts[x.key]!=null)?S.texts[x.key]:x.text;st.textContent='Bewaard'};
  ta.addEventListener('input',()=>{if(!f)return;st.textContent='Bewerkt';clearTimeout(tm);tm=setTimeout(()=>{S.texts=S.texts||{};S.texts[f.key]=ta.value;const uf=(S.files||[]).find(x=>x.key===f.key);if(uf)uf.text=ta.value;save();st.textContent='Bewaard'},500)});
  return {go:show,menu:()=>[['Archief',[['Herstel origineel',()=>{if(f){delete S.texts[f.key];save();show(f)}}]]]]}
 }
 /* ---------- Minecraft Classic (officiële browserversie, multiplayer via uitnodigingslink) ---------- */
 function mc(el,ctx){
  const fr=el.querySelector('iframe'),v=el.querySelector('.mcv'),f=el.querySelector('.mcj'),inp=f.querySelector('input');let cur='https://classic.minecraft.net/';
  const load=u=>{cur=u;v.classList.remove('ok');fr.src=u};
  fr.addEventListener('load',()=>v.classList.add('ok'));
  f.addEventListener('submit',e=>{e.preventDefault();const t=inp.value.trim();const m=t.match(/join=([\w-]+)/)||t.match(/^([\w-]{4,})$/);if(!m){inp.select();return}load('https://classic.minecraft.net/?join='+m[1]);inp.value='';inp.blur()});
  el.querySelector('.mcn').onclick=()=>load('https://classic.minecraft.net/');
  el.querySelector('.mcx').onclick=()=>window.open(cur,'_blank','noopener');
  load(cur);
  return {go:u=>{if(typeof u==='string')load(u)}}
 }
 /* ---------- Agenda ---------- */
 function cal(el,ctx){
  const g=el.querySelector('.calg'),hd=el.querySelector('.calh'),mini=el.querySelector('.calmini');const t0=new Date();let y=t0.getFullYear(),m=t0.getMonth(),sel=null;
  const key=(Y,M,D)=>`${Y}-${String(M+1).padStart(2,'0')}-${String(D).padStart(2,'0')}`;
  const MN=['januari','februari','maart','april','mei','juni','juli','augustus','september','oktober','november','december'];
  const draw=()=>{hd.innerHTML=`${MN[m]} <span>${y}</span>`;const first=(new Date(y,m,1).getDay()+6)%7,days=new Date(y,m+1,0).getDate(),prev=new Date(y,m,0).getDate();let c='';
   for(let i=0;i<42;i++){const d=i-first+1;let Y=y,M=m,D=d,out=false;if(d<1){M=m-1;D=prev+d;out=true}else if(d>days){M=m+1;D=d-days;out=true}const dt=new Date(Y,M,D),k=key(dt.getFullYear(),dt.getMonth(),dt.getDate());const ev=(S.events||{})[k]||[];const today=dt.toDateString()===t0.toDateString();
    c+=`<div class="cald${out?' out':''}${today?' td':''}${sel===k?' sel':''}" data-k="${k}"><span class="cdn">${D}</span>${ev.map((e,n)=>`<span class="cev"><i></i>${h(e)}<button data-del="${n}" aria-label="Verwijder">×</button></span>`).join('')}${sel===k?'<input class="cadd" placeholder="Nieuwe afspraak" aria-label="Nieuwe afspraak">':''}</div>`}
   g.innerHTML=c;const ci=g.querySelector('.cadd');if(ci){ci.focus({preventScroll:true});ci.addEventListener('keydown',e=>{if(e.key==='Enter'&&ci.value.trim()){S.events=S.events||{};(S.events[sel]=S.events[sel]||[]).push(ci.value.trim());save();draw()}else if(e.key==='Escape'){sel=null;draw()}})}
   mini.innerHTML=`<b>${MN[t0.getMonth()]} ${t0.getFullYear()}</b><div>${['m','d','w','d','v','z','z'].map(x=>`<i>${x}</i>`).join('')}${Array.from({length:(new Date(t0.getFullYear(),t0.getMonth(),1).getDay()+6)%7},()=>'<span></span>').join('')}${Array.from({length:new Date(t0.getFullYear(),t0.getMonth()+1,0).getDate()},(_,i)=>`<span class="${i+1===t0.getDate()?'td':''}">${i+1}</span>`).join('')}</div>`};
  g.addEventListener('click',e=>{const x=e.target.closest('[data-del]');if(x){const k=x.closest('.cald').dataset.k;S.events[k].splice(+x.dataset.del,1);if(!S.events[k].length)delete S.events[k];save();draw();return}if(e.target.closest('.cadd'))return;const d=e.target.closest('.cald');if(!d)return;sel=sel===d.dataset.k?null:d.dataset.k;draw()});
  el.querySelector('.cpv').onclick=()=>{m--;if(m<0){m=11;y--}draw()};el.querySelector('.cnx').onclick=()=>{m++;if(m>11){m=0;y++}draw()};el.querySelector('.ctd').onclick=()=>{y=t0.getFullYear();m=t0.getMonth();draw()};
  draw();return {}
 }
 /* ---------- Klok: wereldklok, stopwatch, timer ---------- */
 function clock(el,ctx){
  const body=el.querySelector('.ckbody');let tab='w',iv=0,sw={on:false,t0:0,acc:0,laps:[]},tm={left:300,on:false,end:0,set:300};
  const CITIES=[['Geel','Europe/Brussels'],['New York','America/New_York'],['Tokio','Asia/Tokyo'],['Sydney','Australia/Sydney']];
  const face=(d,dark)=>{const H=d.getHours()%12,M=d.getMinutes(),Sx=d.getSeconds();return `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" fill="${dark?'#1C1C1E':'#fff'}"/>${Array.from({length:12},(_,i)=>`<rect x="49" y="6" width="2" height="${i%3?5:8}" rx="1" fill="${dark?'#fff':'#1C1C1E'}" transform="rotate(${i*30} 50 50)"/>`).join('')}<path d="M50 50V27" stroke="${dark?'#fff':'#1C1C1E'}" stroke-width="4" stroke-linecap="round" transform="rotate(${H*30+M/2} 50 50)"/><path d="M50 50V14" stroke="${dark?'#fff':'#1C1C1E'}" stroke-width="2.6" stroke-linecap="round" transform="rotate(${M*6} 50 50)"/><path d="M50 58V12" stroke="#FF9500" stroke-width="1.3" transform="rotate(${Sx*6} 50 50)"/><circle cx="50" cy="50" r="2.6" fill="#FF9500"/></svg>`};
  const inZone=z=>new Date(new Date().toLocaleString('en-US',{timeZone:z}));
  const fmt=ms=>{const t=Math.floor(ms/10),cs=t%100,s=Math.floor(t/100)%60,mn=Math.floor(t/6000);return `${String(mn).padStart(2,'0')}:${String(s).padStart(2,'0')},${String(cs).padStart(2,'0')}`};
  const fmtT=s=>`${String(Math.floor(s/60)).padStart(2,'0')}:${String(Math.floor(s%60)).padStart(2,'0')}`;
  const beep=()=>{try{const A=window.AudioContext||window.webkitAudioContext;const a=new A();[0,.35,.7].forEach(o=>{const x=a.createOscillator(),gg=a.createGain();x.frequency.value=880;gg.gain.setValueAtTime(.2*S.vol,a.currentTime+o);gg.gain.exponentialRampToValueAtTime(.001,a.currentTime+o+.3);x.connect(gg).connect(a.destination);x.start(a.currentTime+o);x.stop(a.currentTime+o+.3)})}catch(e){}};
  const render=()=>{
   if(tab==='w'){const here=new Date();body.innerHTML=`<div class="ckw">${CITIES.map(([n,z])=>{const d=inZone(z);const diff=Math.round((d-inZone('Europe/Brussels'))/36e5);const night=d.getHours()<7||d.getHours()>=19;return `<div class="ckc"><i>${face(d,night)}</i><b>${n}</b><small>${diff===0?'Vandaag, hier':(diff>0?'+':'')+diff+' u'}</small><span>${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}</span></div>`}).join('')}</div>`}
   else if(tab==='s'){const t=sw.acc+(sw.on?Date.now()-sw.t0:0);body.innerHTML=`<div class="cks"><p class="ckbig">${fmt(t)}</p><div class="ckbtns"><button class="ckb2 g" data-a="lap"${!sw.on&&!t?' disabled':''}>${sw.on||!t?'Ronde':'Reset'}</button><button class="ckb2 ${sw.on?'r':'gr'}" data-a="go">${sw.on?'Stop':'Start'}</button></div><ol class="cklaps">${sw.laps.map((l,i)=>`<li><span>Ronde ${sw.laps.length-i}</span><span>${fmt(l)}</span></li>`).join('')}</ol></div>`}
   else{const left=tm.on?Math.max(0,(tm.end-Date.now())/1000):tm.left;body.innerHTML=`<div class="cks"><div class="ckring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" fill="none" stroke="rgba(127,127,127,.2)" stroke-width="6"/><circle cx="60" cy="60" r="54" fill="none" stroke="#FF9500" stroke-width="6" stroke-linecap="round" stroke-dasharray="339.3" stroke-dashoffset="${339.3*(1-left/tm.set)}" transform="rotate(-90 60 60)"/></svg><p class="ckbig">${fmtT(Math.ceil(left))}</p></div><div class="ckpre">${[1,3,5,10,15,25].map(n=>`<button data-m="${n}"${tm.set===n*60&&!tm.on?' class="on"':''}>${n} min</button>`).join('')}</div><div class="ckbtns"><button class="ckb2 g" data-a="treset">Annuleer</button><button class="ckb2 ${tm.on?'o':'gr'}" data-a="tgo">${tm.on?'Pauze':'Start'}</button></div></div>`}};
  const loop=()=>{clearInterval(iv);iv=setInterval(()=>{if(!el.isConnected){clearInterval(iv);return}if(tm.on&&Date.now()>=tm.end){tm.on=false;tm.left=tm.set;beep();ctx.notify('Timer','De tijd is om.')}if(tab==='w'||(tab==='s'&&sw.on)||(tab==='t'&&tm.on))render()},tab==='s'?50:500)};
  el.querySelector('.cktabs').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;tab=b.dataset.t;el.querySelectorAll('.cktabs button').forEach(x=>x.classList.toggle('on',x===b));render();loop()});
  body.addEventListener('click',e=>{const b=e.target.closest('[data-a],[data-m]');if(!b)return;const a=b.dataset.a;
   if(b.dataset.m){tm.set=tm.left=+b.dataset.m*60;tm.on=false}
   else if(a==='go'){if(sw.on){sw.acc+=Date.now()-sw.t0;sw.on=false}else{sw.t0=Date.now();sw.on=true}}
   else if(a==='lap'){if(sw.on)sw.laps.unshift(sw.acc+Date.now()-sw.t0);else sw={on:false,t0:0,acc:0,laps:[]}}
   else if(a==='tgo'){if(tm.on){tm.left=Math.max(0,(tm.end-Date.now())/1000);tm.on=false}else{tm.end=Date.now()+tm.left*1000;tm.on=true}}
   else if(a==='treset'){tm.on=false;tm.left=tm.set}
   render()});
  render();loop();return {go:t=>{if(t&&'wst'.includes(t)){const b=el.querySelector(`.cktabs [data-t="${t}"]`);b&&b.click()}},destroy:()=>clearInterval(iv)}
 }
 /* ---------- Chat (Gemini) ---------- */
 const AIKEY='qb-ai';
 const aiLoad=()=>{try{return JSON.parse(localStorage.getItem(AIKEY)||'{"c":[],"cur":null}')}catch(e){return {c:[],cur:null}}};
 const aiSave=d=>{try{localStorage.setItem(AIKEY,JSON.stringify(d))}catch(e){}};
 const aiAbout=()=>{const g=q=>{const e=document.querySelector(q);return e?e.textContent.replace(/\s+/g,' ').trim().slice(0,1200):''};
  return `Je bent een slimme, behulpzame AI-assistent, zoals ChatGPT of Gemini, die draait in een nagemaakte computer op het portfolio van Quinte Belmans.
Je helpt met alles: algemene vragen, uitleg, schrijven, vertalen, wiskunde, ideeën, en code schrijven of debuggen in elke programmeertaal. Geef volledige, werkende code in codeblokken met de taal erbij (bv. \`\`\`python).
Antwoord in de taal van de gebruiker (meestal Nederlands), duidelijk en zonder overbodige inleiding. Gebruik markdown: kopjes, lijstjes, vet en codeblokken waar het helpt.
Alleen als iemand iets over Quinte vraagt, gebruik je deze informatie en verzin je niets extra:
- Quinte Belmans studeert Applicatieontwikkeling & AI aan Thomas More in Geel (België).
- Projecten: ${P.map(p=>p.name+' ('+p.text+')').join('; ')}.
- Over hem: ${g('#over .lead')}
- Contact: via de contactpagina van het portfolio.`};
 const md=t=>{let x=h(t);x=x.replace(/```(\w*)\n?([\s\S]*?)```/g,(m,l,c)=>`<pre><code>${c.replace(/\n$/,'')}</code></pre>`);x=x.replace(/`([^`\n]+)`/g,'<code>$1</code>');x=x.replace(/\*\*([^*\n]+)\*\*/g,'<b>$1</b>').replace(/(^|[^*])\*([^*\n]+)\*/g,'$1<i>$2</i>');
  x=x.replace(/^### (.*)$/gm,'<h4>$1</h4>').replace(/^## (.*)$/gm,'<h4>$1</h4>').replace(/^# (.*)$/gm,'<h4>$1</h4>');
  x=x.replace(/(?:^|\n)((?:[-*] .*(?:\n|$))+)/g,(m,l)=>'\n<ul>'+l.trim().split('\n').map(i=>'<li>'+i.replace(/^[-*] /,'')+'</li>').join('')+'</ul>\n');
  x=x.replace(/(?:^|\n)((?:\d+\. .*(?:\n|$))+)/g,(m,l)=>'\n<ol>'+l.trim().split('\n').map(i=>'<li>'+i.replace(/^\d+\. /,'')+'</li>').join('')+'</ol>\n');
  return x.split(/\n{2,}/).map(b=>/^\s*<(ul|ol|pre|h4)/.test(b)?b:'<p>'+b.replace(/\n/g,'<br>')+'</p>').join('')};
 function chat(el,ctx){
  const box=el.querySelector('.aimsgs'),f=el.querySelector('.aiin'),ta=f.querySelector('textarea'),send=f.querySelector('.aisend'),tt=el.querySelector('.aititle');
  const API='/api/chat.php';let busy=false,ctrl=null,M=[],title='';const R={n:[]};
  const SUG=['Wie is Quinte Belmans?','Leg uit wat een API is','Schrijf een kort gedicht over Geel','Geef 3 tips om beter te leren programmeren'];
  const render=()=>{tt.textContent=title||'Nieuw gesprek';
   if(!M.length){box.innerHTML=`<div class="aiempty"><span class="aiav big">${AIC.spark}</span><h3>Waarmee kan ik je helpen?</h3><div class="aisug">${SUG.map(q=>`<button data-q="${h(q)}">${h(q)}</button>`).join('')}</div>${location.protocol.startsWith('http')?'':'<p class="ainote">De chat werkt alleen op de echte website.</p>'}</div>`;return}
   box.innerHTML=M.map(m=>m.r==='u'?`<div class="aim u"><div class="aib">${h(m.t).replace(/\n/g,'<br>')}</div></div>`:`<div class="aim a"><span class="aiav">${AIC.spark}</span><div class="aib${m.err?' err':''}">${m.t?md(m.t):'<span class="aidots"><i></i><i></i><i></i></span>'}</div></div>`).join('');
   box.scrollTop=box.scrollHeight};
  const grow=()=>{ta.style.height='0px';const sh=ta.scrollHeight;ta.style.height=Math.max(36,Math.min(140,sh))+'px';ta.style.overflowY=sh>140?'auto':'hidden';send.disabled=!ta.value.trim()||busy};
  /* de sleutel staat op de server: api/chat.php stuurt de vraag door naar Gemini */
  const call=contents=>fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},signal:ctrl.signal,body:JSON.stringify({system:aiAbout(),contents})});
  const ask=async q=>{if(busy||!q.trim())return;if(!title)title=q.slice(0,48);
   M.push({r:'u',t:q});const a={r:'a',t:''};M.push(a);render();busy=true;grow();
   const done=()=>{busy=false;ctrl=null;render();grow()};
   if(!location.protocol.startsWith('http')){a.t='De chat werkt alleen op de echte website, niet in een lokaal bestand.';a.err=1;return done()}
   const t=Date.now();R.n=R.n.filter(x=>t-x<36e5);if(R.n.length>=30){a.t='Je hebt het maximum van 30 berichten per uur bereikt. Probeer het straks opnieuw.';a.err=1;return done()}R.n.push(t);
   const contents=M.slice(0,-1).slice(-16).map(m=>({role:m.r==='u'?'user':'model',parts:[{text:m.t}]}));
   ctrl=new AbortController();
   try{const r=await call(contents);
    if(!r.ok){let msg='';try{msg=(await r.json()).error.message||''}catch(e){}throw new Error(msg||(r.status===404?'De chat-server is niet bereikbaar.':'Er ging iets mis ('+r.status+').'))}
    const rd=r.body.getReader(),dec=new TextDecoder();let buf='';
    for(;;){const {done:d,value}=await rd.read();if(d)break;buf+=dec.decode(value,{stream:true});let i;while((i=buf.indexOf('\n'))>=0){const line=buf.slice(0,i).trim();buf=buf.slice(i+1);if(!line.startsWith('data:'))continue;try{const j=JSON.parse(line.slice(5));const ps=(((j.candidates||[])[0]||{}).content||{}).parts;if(ps)a.t+=ps.map(p=>p.text||'').join('');const el2=box.querySelector('.aim.a:last-child .aib');if(el2)el2.innerHTML=md(a.t);box.scrollTop=box.scrollHeight}catch(e){}}}
    if(!a.t)a.t='Ik kreeg geen antwoord. Probeer je vraag anders te stellen.';
   }catch(e){if(e.name!=='AbortError'){a.t=e.message||'Geen verbinding met de AI.';a.err=1}}
   done()};
  f.addEventListener('submit',e=>{e.preventDefault();const q=ta.value;ta.value='';grow();ask(q)});
  ta.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();f.requestSubmit()}});
  ta.addEventListener('input',grow);
  box.addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(b)ask(b.dataset.q)});
  f.querySelector('.aiclip').onclick=()=>ctx.notify('Bijlagen','Bestanden toevoegen kan nog niet in deze chat.');
  const reset=()=>{if(ctrl)ctrl.abort();M=[];title='';busy=false;render();grow();ta.focus()};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
   if(a==='new'||a==='chat'){if(a==='new')reset()}
   else if(a==='share'){if(M.length&&navigator.clipboard)navigator.clipboard.writeText(M.map(m=>(m.r==='u'?'Jij: ':'AI: ')+m.t).join('\n\n')).then(()=>ctx.notify('Gekopieerd','Het gesprek staat op je klembord.'),()=>{})}
   else if(a==='more')ctx.menu(e,[['Nieuw gesprek',reset],['Kopieer gesprek',()=>el.querySelector('[data-a=share]').click()]]);
   else if(a==='set')ctx.open('settings');else if(a==='help')ask('Wat kan ik allemaal aan je vragen?');else if(a==='me')ctx.open('about')});
  try{localStorage.removeItem('qb-ai')}catch(e){}
  render();setTimeout(()=>{grow();ta.focus({preventScroll:true})},120);
  return {destroy:()=>{if(ctrl)ctrl.abort()},go:()=>setTimeout(grow,50)}
 }
 function about(el,ctx){el.querySelector('.abm').onclick=()=>ctx.open('settings',undefined,'info');return {}}
 const BIND={chat,cal,clock,files:finder,safari,settings,notes,calc,preview,text:textedit,about};

 /* ---------- systeemlaag per scherm: menu's, Spotlight, Bedieningspaneel, energie ---------- */
 function init(ctx){
  const os=ctx.os,bar=os.querySelector('.mbar');
  os.insertAdjacentHTML('beforeend','<div class="mdim" aria-hidden="true"></div><div class="mlayer"></div>');
  const layer=os.querySelector('.mlayer');
  apply(os);const onSet=()=>{apply(os);ctx.dock()};subs.add(onSet);
  const fill=r=>r.style.setProperty('--p',((r.value-r.min)/(r.max-r.min)*100)+'%');
  os.addEventListener('input',e=>{if(e.target.type==='range')fill(e.target)});
  new MutationObserver(()=>os.querySelectorAll('input[type=range]:not([data-f])').forEach(r=>{r.dataset.f=1;fill(r)})).observe(os,{childList:true,subtree:true});

  /* batterij: echte waarde als de browser die geeft */
  let bat=null;const batCbs=new Set();
  const paintBat=()=>{const v=bat==null?100:bat;os.querySelectorAll('.blev').forEach(r=>r.setAttribute('width',(17.6*v/100).toFixed(1)));batCbs.forEach(f=>f(v))};
  if(navigator.getBattery)navigator.getBattery().then(b=>{const u=()=>{bat=Math.round(b.level*100);paintBat()};u();b.addEventListener('levelchange',u)}).catch(()=>{});
  ctx.battery=f=>{batCbs.add(f);f(bat==null?100:bat)};
  const wifiIcon=()=>bar.querySelector('.wf').classList.toggle('off',!S.wifi);wifiIcon();subs.add(wifiIcon);

  /* uitklapmenu's */
  let openM=null;
  const close=()=>{layer.innerHTML='';bar.querySelectorAll('.mb.on').forEach(b=>b.classList.remove('on'));openM=null};
  const front=()=>ctx.front();
  const fname=()=>{const f=front();return f?f.app.kind==='site'?'Safari':f.app.name:'Finder'};
  const fin=()=>front()&&front().inst;
  const edit=c=>{const a=document.activeElement;if(c==='selectAll'&&a&&(a.tagName==='TEXTAREA'||a.tagName==='INPUT')){a.select();return}try{document.execCommand(c)}catch(e){}};
  const extra=()=>{const i=fin();return i&&i.menu?i.menu():[]};
  const menuDef=m=>{
   const f=front();
   const X=Object.fromEntries(extra());
   if(m==='logo')return [['Over deze Mac',()=>ctx.open('about')],['-'],['Systeeminstellingen…',()=>ctx.open('settings')],['App Store…',null],['-'],['Recente onderdelen',null],['-'],['Forceer stoppen…',()=>{const f2=front();if(f2)ctx.closeX(f2)},'⌥⌘⎋'],['-'],['Slaapstand',()=>power('sleep')],['Herstart…',()=>power('restart')],['Zet uit…',()=>power('off')],['-'],['Vergrendel scherm',()=>power('lock'),'⌃⌘Q'],['Log Quinte Belmans uit…',()=>power('lock'),'⇧⌘Q']];
   if(m==='app'){const n=fname();return [[`Over ${n}`,()=>ctx.notify(n,'Onderdeel van het portfolio van Quinte Belmans')],['-'],['Instellingen…',()=>ctx.open('settings'),'⌘,'],['-'],[`Verberg ${n}`,f?()=>ctx.mini(f):null,'⌘H'],['Verberg andere',()=>ctx.all().forEach(x=>{if(x!==f)ctx.mini(x)}),'⌥⌘H'],['-'],[`Stop ${n}`,f?()=>ctx.closeX(f):null,'⌘Q']]}
   if(m==='Archief')return X['Archief']||[['Nieuw Finder-venster',()=>ctx.open('files'),'⌘N'],['Nieuw Safari-venster',()=>ctx.open('safari')],['Open…',()=>ctx.open('files',undefined,'docs'),'⌘O'],['-'],['Sluit venster',f?()=>ctx.closeX(f):null,'⌘W']];
   if(m==='Wijzig')return [['Herstel',()=>edit('undo'),'⌘Z'],['Opnieuw',()=>edit('redo'),'⇧⌘Z'],['-'],['Knip',()=>edit('cut'),'⌘X'],['Kopieer',()=>edit('copy'),'⌘C'],['Plak',()=>{const a=document.activeElement;if(navigator.clipboard&&a&&(a.tagName==='TEXTAREA'||a.tagName==='INPUT'))navigator.clipboard.readText().then(t=>{const s=a.selectionStart,e=a.selectionEnd;a.setRangeText(t,s,e,'end');a.dispatchEvent(new Event('input',{bubbles:true}))}).catch(()=>{})},'⌘V'],['Selecteer alles',()=>edit('selectAll'),'⌘A'],['-'],['Emoji en symbolen',null,'fn E']];
   if(m==='Weergave')return (X['Weergave']||[]).concat(X['Weergave']?[['-']]:[]).concat([['Volledig scherm',()=>ctx.fs(),'⌃⌘F'],['Zoom venster',f?()=>ctx.zoom(f):null]]);
   if(m==='Ga')return [['Terug',null,'⌘['],['-'],["Programma's",()=>ctx.open('files',undefined,'apps'),'⇧⌘A'],['Bureaublad',()=>ctx.open('files',undefined,'desk'),'⇧⌘D'],['Documenten',()=>ctx.open('files',undefined,'docs'),'⇧⌘O'],['Downloads',()=>ctx.open('files',undefined,'dl'),'⌥⌘L'],['-'],['Terminal',()=>ctx.open('term')],['quintedev.be',()=>ctx.open('safari',undefined,'https://quintedev.be')]];
   if(m==='Venster'){const ws=ctx.all();return [['Minimaliseer',f?()=>ctx.mini(f):null,'⌘M'],['Zoom',f?()=>ctx.zoom(f):null],['-'],['Zet alles op voorgrond',()=>ws.forEach(x=>ctx.show(x))]].concat(ws.length?[['-']]:[]).concat(ws.map(x=>[(x===f?'✓ ':'')+(x.title||x.app.name),()=>ctx.show(x)]))}
   if(m==='Help')return [['__search'],['-'],['Leesmij',()=>ctx.open('text',undefined,{name:'Leesmij.txt',key:'leesmij',text:LEESMIJ})],['Terminal-opdrachten',()=>ctx.open('term')],['Contact met Quinte',()=>{window.QB_GO?QB_GO('contact'):location.hash='#contact'}]];
   if(X[m])return X[m];
   return []};
  const dropdown=(b,items)=>{const r=b.getBoundingClientRect(),o=os.getBoundingClientRect(),k=o.width/1280;const d=document.createElement('div');d.className='mdrop';d.setAttribute('role','menu');
   d.innerHTML=items.map(([t,f,key],n)=>t==='-'?'<hr>':t==='__search'?'<label class="mhs"><span>'+I.search+'</span><input placeholder="Zoek" aria-label="Zoek in hulp"></label>':`<button role="menuitem" data-n="${n}"${f?'':' disabled'}><span>${h(t)}</span>${key?`<kbd>${h(key)}</kbd>`:''}</button>`).join('');
   d.style.left=Math.min(1280-250,(r.left-o.left)/k-6)+'px';layer.appendChild(d);
   d.addEventListener('click',e=>{const x=e.target.closest('button[data-n]');if(!x||x.disabled)return;const f=items[+x.dataset.n][1];close();f&&f()});
   const hs=d.querySelector('.mhs input');if(hs){hs.addEventListener('keydown',e=>{if(e.key==='Enter'){const v=hs.value;close();spot(v)}});setTimeout(()=>hs.focus({preventScroll:true}),0)}};
  const PANEL={wifi:wifiPanel,bat:batPanel,cc:ccPanel,nc:ncPanel};
  const openMenu=b=>{const m=b.dataset.m;if(!m)return;close();if(m==='spot'){spot();return}openM=m;b.classList.add('on');if(PANEL[m])PANEL[m](b);else dropdown(b,menuDef(m))};
  bar.addEventListener('pointerdown',e=>{const b=e.target.closest('.mb[data-m]');if(!b)return;e.stopPropagation();e.preventDefault();if(openM===b.dataset.m){close();return}openMenu(b)});
  bar.addEventListener('pointerover',e=>{const b=e.target.closest('.mb[data-m]');if(b&&openM&&openM!==b.dataset.m&&!PANEL[b.dataset.m]&&!PANEL[openM]&&b.dataset.m!=='spot')openMenu(b)});
  bar.addEventListener('keydown',e=>{const b=e.target.closest('.mb[data-m]');if(b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openMenu(b)}});
  os.addEventListener('pointerdown',e=>{if(!e.target.closest('.mlayer'))close()});
  os.addEventListener('keydown',e=>{if(e.key==='Escape'&&layer.firstChild){close();e.stopPropagation()}});
  layer.addEventListener('pointerdown',e=>e.stopPropagation());

  /* panelen */
  function panelAt(b,w,html){const r=b.getBoundingClientRect(),o=os.getBoundingClientRect(),k=o.width/1280;const d=document.createElement('div');d.className='mpanel';d.style.width=w+'px';d.style.left=Math.max(8,Math.min(1280-w-8,(r.right-o.left)/k-w+10))+'px';d.innerHTML=html;layer.appendChild(d);return d}
  function wifiPanel(b){const d=panelAt(b,290,`<div class="mph"><b>Wi-Fi</b>${tog(S.wifi,'wifi','Wi-Fi')}</div>${S.wifi?`<p class="mpl">Bekende netwerken</p><button class="mpr on"><i class="mpi">${I.wifi}</i>Quinte-5G<span>${I.lockS}</span></button><p class="mpl">Andere netwerken</p><button class="mpr"><i class="mpi g">${I.wifi}</i>Thomas More<span>${I.lockS}</span></button><button class="mpr"><i class="mpi g">${I.wifi}</i>eduroam<span>${I.lockS}</span></button>`:''}<hr><button class="mpr lnk" data-go="wifi">Wi-Fi-instellingen…</button>`);
   d.addEventListener('click',e=>{const t=e.target.closest('.mtog');if(t){set('wifi',!S.wifi);close();wifiPanel(b);openM='wifi';b.classList.add('on');return}if(e.target.closest('[data-go]')){close();ctx.open('settings',undefined,'wifi')}})}
  function batPanel(b){const d=panelAt(b,260,`<div class="mph"><b>Batterij</b><span class="mpv bv">—</span></div><p class="mpl">Stroombron: batterij</p><div class="mph" style="padding:4px 4px 6px"><span>Energiebesparing</span>${tog(S.eco,'eco','Energiebesparing')}</div><hr><button class="mpr lnk" data-go="bat">Batterij-instellingen…</button>`);ctx.battery(v=>{const x=d.querySelector('.bv');if(x)x.textContent=v+'%'});d.addEventListener('click',e=>{const t=e.target.closest('.mtog');if(t){set('eco',!S.eco);t.classList.toggle('on',S.eco);t.setAttribute('aria-checked',S.eco);return}if(e.target.closest('[data-go]')){close();ctx.open('settings',undefined,'bat')}})}
  function ncPanel(b){const d=panelAt(b,330,`<div class="ncw"><p class="ncd">${h(new Intl.DateTimeFormat('nl-BE',{weekday:'long',day:'numeric',month:'long'}).format(new Date()))}</p><div class="ncc"><b>Geen meldingen</b><span>Alles is rustig. Tijd voor een partijtje Paardensprong?</span><button class="mpr lnk" data-go="chess">Open Paardensprong</button></div></div>`);d.addEventListener('click',e=>{if(e.target.closest('[data-go]')){close();ctx.open('chess')}})}
  function ccPanel(b){
   const q=window.QDR&&QDR.state?QDR.state():{on:false};
   const d=panelAt(b,320,`<div class="ccg"><div class="cct big"><button class="ccb${S.wifi?' on':''}" data-t="wifi"><i>${I.wifi}</i><span><b>Wi-Fi</b><small>${S.wifi?'Quinte-5G':'Uit'}</small></span></button><button class="ccb${S.bt?' on':''}" data-t="bt"><i>${I.bt}</i><span><b>Bluetooth</b><small>${S.bt?'Aan':'Uit'}</small></span></button><button class="ccb${S.airdrop?' on':''}" data-t="airdrop"><i>${I.air}</i><span><b>AirDrop</b><small>${S.airdrop?'Alleen contacten':'Uit'}</small></span></button></div>
    <div class="cct"><button class="ccb sq${S.focus?' on':''}" data-t="focus"><i>${I.moon}</i><span><b>Focus</b><small>${S.focus?'Niet storen':'Uit'}</small></span></button><button class="ccb sq${(S.theme==='donker')?' on':''}" data-t="dark"><i>${I.half}</i><span><b>Donkere modus</b><small>${S.theme==='donker'?'Aan':'Uit'}</small></span></button></div></div>
    <div class="ccs"><b>Scherm</b><span class="ssl">${I.sun.replace('viewBox','class="sm" viewBox')}<input type="range" data-s="bright" min=".3" max="1" step=".01" value="${S.bright}" aria-label="Helderheid"></span></div>
    <div class="ccs"><b>Geluid</b><span class="ssl">${I.vol.replace('viewBox','class="sm" viewBox')}<input type="range" data-s="vol" min="0" max="1" step=".01" value="${S.vol}" aria-label="Volume"></span></div>
    <div class="ccs np"><i class="npi">${ctx.icon('radio')}</i><span><b class="npt">${q.on&&q.cur?h(q.cur.titel):'QuinteDev Radio'}</b><small>${q.on?'Speelt nu live':'Live AI-radio'}</small></span><button class="npb" aria-label="Afspelen of pauzeren">${q.on?I.pause:I.play}</button></div>`);
   d.addEventListener('click',e=>{const t=e.target.closest('[data-t]');if(t){const k=t.dataset.t;if(k==='dark')set('theme',S.theme==='donker'?'licht':'donker');else set(k,!S[k]);close();ccPanel(b);openM='cc';b.classList.add('on');return}
    if(e.target.closest('.npb')&&window.QDR){QDR.toggle();setTimeout(()=>{if(openM==='cc'){close();ccPanel(b);openM='cc';b.classList.add('on')}},400)}});
   d.addEventListener('input',e=>{const r=e.target.closest('[data-s]');if(r)set(r.dataset.s,+r.value)})}

  /* Spotlight */
  function spot(pre){close();const d=document.createElement('div');d.className='mspot';d.innerHTML=`<label class="msi"><span>${I.search}</span><input placeholder="Spotlight-zoekactie" aria-label="Spotlight" spellcheck="false" autocomplete="off"></label><div class="msr"></div>`;layer.appendChild(d);
   const inp=d.querySelector('input'),res=d.querySelector('.msr');let hits=[],sel=0;
   const all=()=>{const F=FSYS(ctx);const KW={chess:'schaak schaken chess',world:'minecraft blokken spel game',radio:'muziek qdr radio',term:'shell console terminal',settings:'instellingen voorkeuren',calc:'calculator rekenen',notes:'notities memo',safari:'browser internet web',files:'finder bestanden mappen',fridge:'koelkast fridgemate',aute:'schrijnwerkerij aute'};
    const r=ctx.apps().filter(a=>!a.hide).map(a=>({n:a.name,s:'Programma',k:KW[a.id]||'',ic:ctx.icon(a.id),f:()=>ctx.open(a.id,a.id===ctx.home?true:undefined)}));
    ['docs','dl','proj'].forEach(l=>F[l].items().forEach(it=>{if(it.t==='dir')return;r.push({n:it.name,s:F[l].name,ic:it.t==='url'?I.link:it.t==='cv'?I.file('PDF','#E5483D'):it.t==='img'?I.file('SVG','#F08A24'):I.file('TXT','#8C8C91'),f:()=>{const fd=ctx.finderOpen;fd(it)}})}));
    PANES.forEach(([id,l])=>r.push({n:l,s:'Systeeminstellingen',ic:`<i class="msp">${PANES.find(x=>x[0]===id)[3]}</i>`,f:()=>ctx.open('settings',undefined,id)}));
    ['Slaapstand','Vergrendel scherm','Herstart'].forEach((l,i)=>r.push({n:l,s:'Systeem',ic:`<i class="msp">${[I.moon,I.lockS,I.sun][i]}</i>`,f:()=>power(['sleep','lock','restart'][i])}));
    return r};
   const draw=()=>{const v=inp.value.trim().toLowerCase();d.classList.toggle('has',!!v);if(!v){res.innerHTML='';hits=[];return}
    hits=all().filter(x=>x.n.toLowerCase().includes(v)||x.s.toLowerCase().includes(v)||(x.k||'').includes(v)).sort((a,b)=>(b.n.toLowerCase().startsWith(v))-(a.n.toLowerCase().startsWith(v))).slice(0,8);
    hits.push({n:`Zoek “${inp.value.trim()}” op het web`,s:'Safari',ic:ctx.icon('safari'),f:()=>ctx.open('safari',undefined,inp.value.trim())});sel=0;
    res.innerHTML=hits.map((x,n)=>`<button class="msh${n===sel?' on':''}" data-n="${n}"><i class="msic">${x.ic}</i><span>${h(x.n)}</span><small>${h(x.s)}</small></button>`).join('')};
   const pick=n=>{const x=hits[n];if(!x)return;close();x.f()};
   inp.addEventListener('input',draw);
   inp.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();sel=(sel+(e.key==='ArrowDown'?1:-1)+hits.length)%Math.max(1,hits.length);res.querySelectorAll('.msh').forEach((b,n)=>b.classList.toggle('on',n===sel))}else if(e.key==='Enter'){e.preventDefault();pick(sel)}else if(e.key==='Escape')close()});
   res.addEventListener('click',e=>{const b=e.target.closest('.msh');if(b)pick(+b.dataset.n)});
   if(pre){inp.value=pre;draw()}setTimeout(()=>inp.focus({preventScroll:true}),0)}

  /* energie: slaapstand, vergrendelen, herstarten, uitzetten */
  function power(m){close();os.querySelectorAll('.mpow').forEach(x=>x.remove());const d=document.createElement('div');d.className='mpow '+m;os.appendChild(d);
   const lock=()=>{d.className='mpow lock';const t=()=>{const n=new Date();const tt=d.querySelector('.lt');if(!tt){clearInterval(iv);return}tt.textContent=new Intl.DateTimeFormat('nl-BE',{hour:'2-digit',minute:'2-digit'}).format(n);d.querySelector('.ld').textContent=new Intl.DateTimeFormat('nl-BE',{weekday:'long',day:'numeric',month:'long'}).format(n)};
    d.innerHTML=`<div class="lbg"></div><p class="ld"></p><p class="lt"></p><div class="lu">${AV()}<b>Quinte Belmans</b><button class="lbtn">Klik om te ontgrendelen</button></div>`;const iv=setInterval(t,1e4);t();
    d.addEventListener('click',()=>{d.classList.add('out');setTimeout(()=>d.remove(),450)},{once:true})};
   const boot=()=>{d.className='mpow boot';d.innerHTML=`<div class="bl">${LOGO}</div><div class="bp"><i></i></div>`;setTimeout(lock,2600)};
   if(m==='lock')lock();
   else if(m==='sleep'){d.innerHTML='<p class="zz">Slaapstand · klik om te wekken</p>';d.addEventListener('click',()=>{d.classList.add('out');setTimeout(()=>d.remove(),400)},{once:true})}
   else if(m==='restart'){d.className='mpow off';ctx.closeAll();setTimeout(boot,900)}
   else if(m==='off'){ctx.closeAll();d.innerHTML='<button class="pwrb" aria-label="Zet aan"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v8M6.3 6.8a8 8 0 1 0 11.4 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>';d.querySelector('.pwrb').addEventListener('click',e=>{e.stopPropagation();boot()},{once:true})}}
  ctx.power=power;ctx.spot=spot;

  /* toetsen: rekenmachine en een paar sneltoetsen als het scherm focus heeft */
  os.addEventListener('keydown',e=>{const f=front();if(!f)return;const t=e.target;const typing=t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable);
   if(f.app.kind==='calc'&&!typing&&f.inst&&f.inst.key&&!e.metaKey&&!e.ctrlKey){if(f.inst.key(e))e.preventDefault()}});
  return {destroy:()=>{subs.delete(onSet);subs.delete(wifiIcon)}}
 }
 return {S,set,apply,mbar,init,WIN,BIND,SIZES,LOGO,IC_FOLDER:I.folder,TR}
})();
