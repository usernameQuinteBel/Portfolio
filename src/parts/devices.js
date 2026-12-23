/* Scherm met macOS-bureaublad (easter egg). Virtueel scherm 1280×800, geschaald naar de echte schermbreedte.
   Eigen ontwerp naar de stijl van macOS (Sequoia-achtergrond, widgets, glazen dock, Tahoe-vensters); geen Apple-logo of -iconen. */
const VW=1280,VH=800,MB=28;
/* ---------- iconen (squircle, verloop, glans en lichte rand) ---------- */
const SQP='M28 0H72C90 0 100 10 100 28V72C100 90 90 100 72 100H28C10 100 0 90 0 72V28C0 10 10 0 28 0Z';
const SQ=(id,bg,glyph)=>`<svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="g${id}" x1="0" y1="0" x2="0" y2="1">${bg}</linearGradient><filter id="s${id}" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="1.5" stdDeviation="1.6" flood-color="#000" flood-opacity=".18"/></filter><clipPath id="c${id}"><path d="${SQP}"/></clipPath></defs><g transform="translate(6 6) scale(.88)"><g clip-path="url(#c${id})"><rect width="100" height="100" fill="url(#g${id})"/><g filter="url(#s${id})">${glyph}</g></g><path d="${SQP}" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="1.2"/><path d="${SQP}" fill="none" stroke="#000" stroke-opacity=".1" stroke-width=".6"/></g></svg>`;
const IC={
  files:u=>SQ('fi'+u,'<stop offset="0" stop-color="#5AC8FA"/><stop offset="1" stop-color="#0A7AFF"/>',`<path d="M19 34a6 6 0 0 1 6-6h15l6 6h29a6 6 0 0 1 6 6v28a6 6 0 0 1-6 6H25a6 6 0 0 1-6-6z" fill="#fff"/><path d="M19 42h62" stroke="#0A7AFF" stroke-opacity=".18" stroke-width="2.5"/>`),
  aute:u=>SQ('a'+u,'<stop offset="0" stop-color="#FFB35C"/><stop offset="1" stop-color="#E8701A"/>',`<path d="M50 20 80 44H71V78H29V44H20z" fill="#fff"/><rect x="43" y="56" width="14" height="22" rx="2" fill="#E8701A"/><rect x="34" y="47" width="10" height="9" rx="1.5" fill="#E8701A" opacity=".55"/><rect x="56" y="47" width="10" height="9" rx="1.5" fill="#E8701A" opacity=".55"/>`),
  radio:u=>SQ('r'+u,'<stop offset="0" stop-color="#C77DFF"/><stop offset="1" stop-color="#7B2FF7"/>',`<g fill="none" stroke="#fff" stroke-width="5.5" stroke-linecap="round"><path d="M34 33a22 22 0 0 0 0 31M66 33a22 22 0 0 1 0 31"/><path d="M25 24a34 34 0 0 0 0 49M75 24a34 34 0 0 1 0 49" opacity=".75"/></g><circle cx="50" cy="48.5" r="9" fill="#fff"/><path d="M50 58v20" stroke="#fff" stroke-width="5.5" stroke-linecap="round"/>`),
  gym:u=>SQ('gy'+u,'<stop offset="0" stop-color="#5B6290"/><stop offset="1" stop-color="#262B45"/>',`<g fill="#fff"><rect x="20" y="36" width="9" height="28" rx="3"/><rect x="71" y="36" width="9" height="28" rx="3"/><rect x="31" y="30" width="8" height="40" rx="3"/><rect x="61" y="30" width="8" height="40" rx="3"/><rect x="39" y="46" width="22" height="8" rx="2"/></g>`),
  fridge:u=>SQ('f'+u,'<stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E6E8EF"/>',`<rect x="30" y="15" width="40" height="70" rx="9" fill="#14B88A"/><path d="M30 40h40" stroke="#fff" stroke-width="3"/><rect x="37" y="23" width="4.5" height="10" rx="2.25" fill="#fff"/><rect x="37" y="47" width="4.5" height="17" rx="2.25" fill="#fff"/>`),
  bridge:u=>SQ('b'+u,'<stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E6E8EF"/>',`<rect x="25" y="22" width="13" height="58" rx="2" fill="#3A63D8"/><rect x="62" y="22" width="13" height="58" rx="2" fill="#3A63D8"/><path d="M25 18h13l-6.5-7zM62 18h13l-6.5-7z" fill="#3A63D8"/><path d="M14 58h72" stroke="#3A63D8" stroke-width="6" stroke-linecap="round"/><path d="M38 34h24" stroke="#3A63D8" stroke-width="4"/><path d="M14 80h72" stroke="#9DB4F0" stroke-width="4" stroke-linecap="round"/>`),
  world:u=>SQ('w'+u,'<stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E6E8EF"/>',`<path d="M50 20 78 35 50 50 22 35z" fill="#6CCB4C"/><path d="M22 35 50 50v32L22 67z" fill="#A77A4C"/><path d="M78 35 50 50v32l28-15z" fill="#87603A"/><path d="M22 35 50 50 78 35v6L50 56 22 41z" fill="#56B239"/>`),
  cv:u=>SQ('c'+u,'<stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E4E7EE"/>',`<path d="M31 16h26l13 13v53a3 3 0 0 1-3 3H31a3 3 0 0 1-3-3V19a3 3 0 0 1 3-3z" fill="#fff" stroke="#C9CED8" stroke-width="1.5"/><path d="M57 16v10a3 3 0 0 0 3 3h10" fill="#EEF0F4" stroke="#C9CED8" stroke-width="1.5"/><circle cx="42" cy="40" r="6" fill="#33395C"/><path d="M52 37h12M52 43h8M36 56h28M36 64h28M36 72h17" stroke="#33395C" stroke-opacity=".75" stroke-width="3" stroke-linecap="round"/>`),
  mail:u=>SQ('m'+u,'<stop offset="0" stop-color="#5AB0FF"/><stop offset="1" stop-color="#1E6BF0"/>',`<rect x="19" y="29" width="62" height="44" rx="6" fill="#fff"/><path d="M21 32l29 22 29-22" fill="none" stroke="#1E6BF0" stroke-width="4" stroke-linejoin="round"/>`),
  chess:u=>SQ('ch'+u,'<stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E6E8EF"/>',`<g transform="translate(14 11) scale(1.55)"><rect x="11.5" y="37" width="24" height="4.6" rx="2.3" fill="#4F46E5"/><path d="M14 37h19c0-6-1-11.5-3.4-15.5 2.4-1.4 4-4.3 3.4-8.3-.9-4.4-5.3-7-9.6-6.9L22 3.8 20.2 7c-3.4 1.6-6.6 5.4-8.2 10.4-.6 2 .7 3.4 2.3 2.9l3.4-1.2c.9 2.3 3.3 2.8 5 1.6C19.5 24.5 14 29.5 14 37z" fill="#4F46E5"/><circle cx="19.6" cy="12.6" r="1.5" fill="#fff"/></g>`),
  term:u=>SQ('t'+u,'<stop offset="0" stop-color="#3A3A3E"/><stop offset="1" stop-color="#121214"/>',`<rect x="14" y="14" width="72" height="72" rx="10" fill="#1C1C1E" stroke="#4A4A4F" stroke-width="1.5"/><path d="M27 38l11 9-11 9" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M44 60h18" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`),
  safari:u=>SQ('sa'+u,'<stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E6E9EF"/>',`<circle cx="50" cy="50" r="33" fill="#1E8BFF"/><circle cx="50" cy="50" r="33" fill="none" stroke="#0B5FD0" stroke-width="2"/><g stroke="#fff" stroke-width="1.6" opacity=".8">${[0,30,60,90,120,150].map(a=>`<path transform="rotate(${a} 50 50)" d="M50 19v5M50 76v5"/>`).join('')}</g><path d="M50 50 66 34 54 54z" fill="#FF3B30"/><path d="M50 50 34 66 46 46z" fill="#fff"/>`),
  chat:u=>SQ('ai'+u,'<stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E9E9EC"/>',`<path d="M24 28a8 8 0 0 1 8-8h36a8 8 0 0 1 8 8v26a8 8 0 0 1-8 8H44l-14 11V62h0a6 6 0 0 1-6-6z" fill="#18181B"/><path d="M50 30c1 8.6 4.6 12.2 13.2 13.2-8.6 1-12.2 4.6-13.2 13.2-1-8.6-4.6-12.2-13.2-13.2C45.4 42.2 49 38.6 50 30z" fill="#fff" transform="translate(0 -2)"/>`),
  cal:u=>{const d=new Date();return SQ('cl'+u,'<stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E6E8EF"/>',`<rect x="0" y="0" width="100" height="30" fill="#FF3B30"/><text x="50" y="22" text-anchor="middle" font-family="Inter,sans-serif" font-size="14" font-weight="700" fill="#fff">${['ZO','MA','DI','WO','DO','VR','ZA'][d.getDay()]}</text><text x="50" y="80" text-anchor="middle" font-family="Inter,sans-serif" font-size="44" font-weight="300" fill="#1C1C1E">${d.getDate()}</text>`)},
  clock:u=>SQ('ck'+u,'<stop offset="0" stop-color="#2C2C2E"/><stop offset="1" stop-color="#0E0E10"/>',`<circle cx="50" cy="50" r="34" fill="#fff"/>${Array.from({length:12},(_,i)=>`<rect x="49" y="18" width="2" height="${i%3?4:7}" rx="1" fill="#1C1C1E" transform="rotate(${i*30} 50 50)"/>`).join('')}<path d="M50 50V31" stroke="#1C1C1E" stroke-width="3.4" stroke-linecap="round" transform="rotate(-50 50 50)"/><path d="M50 50V24" stroke="#1C1C1E" stroke-width="2.4" stroke-linecap="round" transform="rotate(60 50 50)"/><path d="M50 56V22" stroke="#FF9500" stroke-width="1.4" stroke-linecap="round" transform="rotate(160 50 50)"/><circle cx="50" cy="50" r="3" fill="#FF9500"/>`),
  notes:u=>SQ('no'+u,'<stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#F1F1F3"/>',`<rect x="0" y="0" width="100" height="30" fill="#FFD52E"/><rect x="0" y="27" width="100" height="3" fill="#E9B800"/><g stroke="#D1D1D6" stroke-width="2"><path d="M18 46h64M18 60h64M18 74h44"/></g><g fill="#B9B9BE"><circle cx="22" cy="15" r="2"/><circle cx="32" cy="15" r="2"/><circle cx="42" cy="15" r="2"/></g>`),
  calc:u=>SQ('ca'+u,'<stop offset="0" stop-color="#4A4A4F"/><stop offset="1" stop-color="#1C1C1E"/>',`<rect x="22" y="18" width="56" height="18" rx="5" fill="#9DA3A8"/><g fill="#5C5C61"><circle cx="30" cy="50" r="6"/><circle cx="50" cy="50" r="6"/><circle cx="30" cy="68" r="6"/><circle cx="50" cy="68" r="6"/></g><g fill="#FF9F0A"><circle cx="70" cy="50" r="6"/><circle cx="70" cy="68" r="6"/></g><rect x="24" y="78" width="32" height="4" rx="2" fill="#5C5C61"/>`),
  settings:u=>SQ('se'+u,'<stop offset="0" stop-color="#B8BCC4"/><stop offset="1" stop-color="#7C818B"/>',`<g transform="translate(50 50)"><circle r="27" fill="#3A3D44"/>${Array.from({length:12},(_,i)=>`<rect x="-4" y="-33" width="8" height="12" rx="2" fill="#3A3D44" transform="rotate(${i*30})"/>`).join('')}<circle r="20" fill="#D9DCE2"/><circle r="9" fill="#3A3D44"/><g stroke="#8A8F98" stroke-width="2">${Array.from({length:6},(_,i)=>`<path d="M0-11v-7" transform="rotate(${i*60})"/>`).join('')}</g></g>`),
  preview:u=>SQ('pv'+u,'<stop offset="0" stop-color="#F4F6FA"/><stop offset="1" stop-color="#D7DCE5"/>',`<rect x="22" y="20" width="56" height="60" rx="5" fill="#fff" stroke="#B9C0CC" stroke-width="2"/><path d="M28 66 42 48l10 12 7-8 13 14z" fill="#34C759"/><circle cx="62" cy="36" r="6" fill="#FFCC00"/>`),
  text:u=>SQ('tx'+u,'<stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E4E7EE"/>',`<rect x="24" y="16" width="52" height="68" rx="4" fill="#fff" stroke="#C7CCD6" stroke-width="2"/><g stroke="#AEB4C0" stroke-width="3" stroke-linecap="round"><path d="M33 32h34M33 42h34M33 52h24"/></g><path d="M58 74 76 52l6 5-18 22-8 2z" fill="#F08A24"/>`),
  about:u=>`<svg viewBox="0 0 100 100" aria-hidden="true">${MAC.LOGO.replace(/<svg[^>]*>|<\/svg>/g,'').replace('viewBox','').replace(/id="mlg"/,'id="mlg'+u+'"').replace(/url\(#mlg\)/g,'url(#mlg'+u+')')}</svg>`,
  trash:u=>`<svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="tb${u}" x1="0" x2="1"><stop offset="0" stop-color="#E9EDF2" stop-opacity=".95"/><stop offset=".5" stop-color="#FFFFFF" stop-opacity=".8"/><stop offset="1" stop-color="#CBD2DB" stop-opacity=".95"/></linearGradient></defs><path d="M26 26h48l-4.5 57a6 6 0 0 1-6 5.5H36.5a6 6 0 0 1-6-5.5z" fill="url(#tb${u})" stroke="#8D96A3" stroke-width="1.5"/><path d="M39 38l1.6 42M50 38v42M61 38l-1.6 42" stroke="#9AA3AF" stroke-width="2" stroke-linecap="round" opacity=".7"/><ellipse cx="50" cy="26" rx="25" ry="4.6" fill="#F7F9FB" stroke="#8D96A3" stroke-width="1.5"/></svg>`
};
const APPS=()=>[{id:'files',name:'Finder',kind:'files'},{id:'safari',name:'Safari',kind:'safari'},...P.map(p=>({id:p.id,name:p.name,kind:'site',p,c:p.c})),{id:'world',name:'Blokwereld',kind:'world'},{id:'chess',name:'Paardensprong',kind:'chess'},{id:'chat',name:'Chat',kind:'chat'},{id:'cal',name:'Agenda',kind:'cal'},{id:'clock',name:'Klok',kind:'clock'},{id:'notes',name:'Notities',kind:'notes'},{id:'calc',name:'Rekenmachine',kind:'calc'},{id:'settings',name:'Systeeminstellingen',kind:'settings'},{id:'term',name:'Terminal',kind:'term'},{id:'cv',name:'CV',kind:'link',href:'#cv'},{id:'mail',name:'Contact',kind:'link',href:'#contact'},{id:'preview',name:'Voorvertoning',kind:'preview',hide:true},{id:'text',name:'Teksteditor',kind:'text',hide:true},{id:'about',name:'Over deze Mac',kind:'about',hide:true}];
let icn=0;
const appIcon=a=>`<i class="ai">${IC[a.id]?IC[a.id](++icn):''}</i>`;
const phoneTime=()=>new Intl.DateTimeFormat('nl-BE',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/Brussels'}).format(new Date());
const nowStr=()=>new Intl.DateTimeFormat('nl-BE',{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',timeZone:'Europe/Brussels'}).format(new Date()).replace(/\./g,'');
const bxl=()=>new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Brussels'}));
const FS=`<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`;
const SV={
 logo:'<svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1 14 4.5v7L8 15 2 11.5v-7z" fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/><path d="M2 4.5 8 8l6-3.5M8 8v7" fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>',
 search:'<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="none" stroke="#fff" stroke-width="1.7"/><path d="m11 11 4 4" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/></svg>',
 cc:'<svg width="16" height="14" viewBox="0 0 18 16" aria-hidden="true"><rect x="1" y="1.5" width="16" height="5.5" rx="2.75" fill="none" stroke="#fff" stroke-width="1.5"/><circle cx="13.6" cy="4.25" r="1.6" fill="#fff"/><rect x="1" y="9" width="16" height="5.5" rx="2.75" fill="none" stroke="#fff" stroke-width="1.5"/><circle cx="4.4" cy="11.75" r="1.6" fill="#fff"/></svg>',
 wifi:'<svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true"><path d="M1 4.5a10 10 0 0 1 14 0M3.5 7a6.5 6.5 0 0 1 9 0M6 9.4a3 3 0 0 1 4 0" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>',
 bat:'<svg width="25" height="12" viewBox="0 0 25 12" aria-hidden="true"><rect x=".75" y=".75" width="20.5" height="10.5" rx="3" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.2"/><rect x="2.5" y="2.5" width="14" height="7" rx="1.6" fill="#fff"/><path d="M22.6 4.2v3.6" stroke="#fff" stroke-opacity=".6" stroke-width="1.4" stroke-linecap="round"/></svg>',
 lock:'<svg width="10" height="12" viewBox="0 0 10 12" aria-hidden="true"><rect x="1" y="5" width="8" height="6.5" rx="1.5" fill="currentColor"/><path d="M3 5V3.5a2 2 0 0 1 4 0V5" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>',
 back:'<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="m11 4-5 5 5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 fwd:'<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="m7 4 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 side:'<svg width="18" height="16" viewBox="0 0 18 16" aria-hidden="true"><rect x="1" y="1.5" width="16" height="13" rx="3" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M6.5 2v12" stroke="currentColor" stroke-width="1.5"/></svg>',
 share:'<svg width="16" height="18" viewBox="0 0 16 18" aria-hidden="true"><path d="M8 11V1.5M4.5 5 8 1.5 11.5 5M5 8H3a1.5 1.5 0 0 0-1.5 1.5v6A1.5 1.5 0 0 0 3 17h10a1.5 1.5 0 0 0 1.5-1.5v-6A1.5 1.5 0 0 0 13 8h-2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 plus:'<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v12M2 8h12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
 grid:'<svg width="18" height="16" viewBox="0 0 18 16" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.4"><rect x="1.5" y="1.5" width="6" height="5.5" rx="1.3"/><rect x="10.5" y="1.5" width="6" height="5.5" rx="1.3"/><rect x="1.5" y="9" width="6" height="5.5" rx="1.3"/><rect x="10.5" y="9" width="6" height="5.5" rx="1.3"/></g></svg>',
 apps:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5 14 13H2z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M5 9h6" stroke="currentColor" stroke-width="1.5"/></svg>',
 desk:'<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1.5" y="2.5" width="13" height="9" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M5.5 14h5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
 doc:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 1.5h5l3.5 3.5v9.5H4z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M9 1.5V5h3.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
 dl:'<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 4.5v6M5.5 8.5 8 11l2.5-2.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 globe:'<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M1.5 8h13M8 1.5c2 2 2 11 0 13M8 1.5c-2 2-2 11 0 13" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>',
 pause:'<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="1.5" width="3" height="9" rx="1" fill="#fff"/><rect x="7" y="1.5" width="3" height="9" rx="1" fill="#fff"/></svg>',
 play:'<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.5v9l7.5-4.5z" fill="#fff"/></svg>',
 pin:'<svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true"><path d="M10.5 1.5 1.5 5.2l4 1.3 1.3 4z" fill="#fff"/></svg>'
};

/* ---------- achtergrond: waaier van zachte lichtbanen (Sequoia-stijl), als lagen die traag meebewegen ---------- */
const WALL=(()=>{
 const F=[600,-90],R=1250,rad=d=>d*Math.PI/180,f=v=>v.toFixed(1);
 const pt=(a,r)=>[F[0]+Math.sin(rad(a))*r,F[1]+Math.cos(rad(a))*r];
 const band=(a,w,c,id,stops,blur,op=1)=>{const L=a-w/2,Rr=a+w/2,p0=pt(L,R),p1=pt(Rr,R),cl1=pt(L+c,R*.35),cl2=pt(L-c*.6,R*.7),cr1=pt(Rr+c,R*.35),cr2=pt(Rr-c*.6,R*.7),e=pt(a,R);
  return {g:`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${F[0]}" y1="${F[1]}" x2="${f(e[0])}" y2="${f(e[1])}">${stops.map(([o,c2,o2])=>`<stop offset="${o}" stop-color="${c2}"${o2!==undefined?` stop-opacity="${o2}"`:''}/>`).join('')}</linearGradient>`,
   p:`<path d="M${F[0]} ${F[1]}C${cl1.map(f)} ${cl2.map(f)} ${p0.map(f)}L${p1.map(f)}C${cr2.map(f)} ${cr1.map(f)} ${F[0]} ${F[1]}Z" fill="url(#${id})" opacity="${op}"${blur?` filter="url(#b${blur})"`:''}/>`}};
 const ORA=[[0,'#FFF4DE'],[.18,'#FFD39A'],[.5,'#FF9B52'],[1,'#F46A35']],PEA=[[0,'#FFF0DC'],[.3,'#FFC99A'],[1,'#F79268']],BLU=[[0,'#B9D2FF'],[.35,'#5D92F2'],[1,'#1C47C2']],VIO=[[0,'#D9CCFF'],[.4,'#8E86F0'],[1,'#4436B8']],SH=[[0,'#0B2A8A',0],[.3,'#0B2A8A',.55],[1,'#081F6E',.8]],HI=[[0,'#FFFFFF',.9],[.4,'#FFF2DC',.5],[1,'#FFE2BC',0]];
 const layer=(bands,extra='')=>{const defs=[],paths=[];bands.forEach(b=>{const r=band(...b);defs.push(r.g);paths.push(r.p)});
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><defs>${[4,6,8,9,10,12,14,18,24,30].map(s=>`<filter id="b${s}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${s}"/></filter>`).join('')}${defs.join('')}<radialGradient id="glow"><stop offset="0" stop-color="#FFF6E6" stop-opacity=".95"/><stop offset=".5" stop-color="#FFD9AE" stop-opacity=".35"/><stop offset="1" stop-color="#FFD9AE" stop-opacity="0"/></radialGradient></defs>${paths.join('')}${extra}</svg>`};
 const L=[
  layer([[-58,40,18,'a1',VIO,30,.95],[-30,28,-16,'a2',BLU,18],[50,36,-20,'a3',BLU,24],[72,30,14,'a4',VIO,30,.9]]),
  layer([[-13,24,22,'b1',PEA,9,.95],[6,20,-18,'b2',ORA,4],[24,24,20,'b3',ORA,6],[40,16,-14,'b4',PEA,10,.92]]),
  layer([[-24,4,22,'c1',SH,10,.6],[-3,4,-18,'c2',SH,8,.55],[13,4,20,'c3',SH,8,.55],[33,4,-14,'c4',SH,10,.5]]),
  layer([[-13,9,22,'d1',HI,18,.8],[6,7,-18,'d2',HI,14,.7],[24,9,20,'d3',HI,18,.7]],'<ellipse cx="600" cy="-40" rx="420" ry="260" fill="url(#glow)"/>')
 ].map(s=>'data:image/svg+xml,'+encodeURIComponent(s));
 return ()=>`<div class="wall"><i class="wbase"></i>${L.map((s,i)=>`<img class="wl wl${i}" alt="" draggable="false" src="${s}">`).join('')}</div>`;
})();

/* ---------- QDR: speelt het live programma van radio.quintedev.be (zelfde planning, dus iedereen hoort hetzelfde) ---------- */
const QDR=(()=>{const U='https://zyuvocpjzreguhsivugx.supabase.co',K='sb_publishable__JURAPDLQjhRWQ69chXXMQ_oWXHwxP_';
 let audio=null,on=false,prog=[],skew=0,cur=null,busy=null,err='';const subs=new Set();
 const api=(p,o={})=>fetch(U+'/rest/v1/'+p,{...o,headers:{apikey:K,'content-type':'application/json',...(o.headers||{})}}).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()});
 const file=p=>`${U}/storage/v1/object/public/radio/${p.split('/').map(encodeURIComponent).join('/')}`;
 const emit=()=>subs.forEach(f=>f(state()));
 const state=()=>({on,cur:cur&&{titel:cur.u.nummer.titel,stijl:cur.u.nummer.stijl,soort:cur.soort},err});
 const refresh=async()=>{if(busy)return busy;busy=(async()=>{try{const t0=Date.now(),n=await api('rpc/radio_nu',{method:'POST',body:'{}'}),t1=Date.now();skew=new Date(n).getTime()-(t0+t1)/2;
   const vanaf=new Date(Date.now()+skew-30*60*1000).toISOString();
   prog=(await api(`radio_programma?select=id,met_intro,start,eind,nummer:radio_nummers(id,titel,stijl,bestand,duur,intro_bestand,intro_duur)&eind=gt.${encodeURIComponent(vanaf)}&order=start&limit=40`)).filter(r=>r.nummer).map(r=>({met_intro:r.met_intro,start:new Date(r.start).getTime(),eind:new Date(r.eind).getTime(),nummer:{...r.nummer,duur:+r.nummer.duur,intro_duur:+r.nummer.intro_duur}}));err=''}catch(e){err='offline'}finally{busy=null}})();return busy};
 const frag=now=>{const u=prog.find(x=>x.start<=now&&now<x.eind);if(!u)return null;const s=(now-u.start)/1000;
  if(u.met_intro&&u.nummer.intro_bestand&&s<u.nummer.intro_duur)return {u,soort:'intro',bestand:u.nummer.intro_bestand,pos:s};
  return {u,soort:'nummer',bestand:u.nummer.bestand,pos:s-(u.met_intro?u.nummer.intro_duur:0)}};
 const tune=()=>{if(!on)return;const now=Date.now()+skew,f=frag(now);
  if(!f){if(!prog.some(x=>x.eind>now))refresh().then(()=>{if(on&&frag(Date.now()+skew))tune();else{err='offline';emit();setTimeout(tune,15000)}});return}
  cur=f;const src=file(f.bestand);if(audio.dataset.src!==src){audio.dataset.src=src;audio.src=src;audio.addEventListener('loadedmetadata',()=>{try{audio.currentTime=Math.max(0,(frag(Date.now()+skew)||f).pos)}catch(e){}},{once:true})}
  const p=audio.play();if(p&&p.catch)p.catch(()=>{on=false;emit()});emit();if(!prog.some(x=>x.start>now+60000))refresh()};
 return {state,sub:f=>{subs.add(f);f(state());return()=>subs.delete(f)},prefetch:()=>{if(!prog.length)refresh().then(emit)},
  play(){if(!audio){audio=new Audio();audio.preload='auto';audio.volume=.85;audio.addEventListener('ended',()=>{audio.dataset.src='';tune()});audio.addEventListener('error',()=>{audio.dataset.src='';setTimeout(tune,2000)})}
   on=true;if(prog.length)tune();else refresh().then(tune);emit()},
  stop(){on=false;if(audio)audio.pause();emit()},toggle(){on?this.stop():this.play()}}})();

/* ---------- widgets ---------- */
const WX={0:['Helder','sun'],1:['Overwegend helder','sun'],2:['Half bewolkt','pc'],3:['Bewolkt','cloud'],45:['Mist','fog'],48:['Mist','fog'],51:['Motregen','rain'],53:['Motregen','rain'],55:['Motregen','rain'],56:['IJzel','rain'],57:['IJzel','rain'],61:['Lichte regen','rain'],63:['Regen','rain'],65:['Zware regen','rain'],66:['IJzel','rain'],67:['IJzel','rain'],71:['Lichte sneeuw','snow'],73:['Sneeuw','snow'],75:['Zware sneeuw','snow'],77:['Sneeuw','snow'],80:['Buien','rain'],81:['Buien','rain'],82:['Zware buien','rain'],85:['Sneeuwbuien','snow'],86:['Sneeuwbuien','snow'],95:['Onweer','storm'],96:['Onweer','storm'],99:['Onweer','storm']};
const wIcon=(t,s=20)=>{const cl='<path d="M7 17h11a4 4 0 0 0 .4-8 6 6 0 0 0-11.4 1.5A3.3 3.3 0 0 0 7 17z" fill="#fff"/>';
 const m={sun:'<circle cx="12" cy="12" r="5" fill="#FFD43B"/><g stroke="#FFD43B" stroke-width="2" stroke-linecap="round"><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></g>',
  pc:'<circle cx="9" cy="9" r="4.2" fill="#FFD43B"/><g stroke="#FFD43B" stroke-width="1.8" stroke-linecap="round"><path d="M9 1.8v1.6M1.8 9h1.6M3.9 3.9l1.1 1.1M14.1 3.9 13 5"/></g>'+cl,
  cloud:cl,fog:cl+'<path d="M5 20h14M7 23h10" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".8"/>',
  rain:cl.replace('#fff','#EAF2FF')+'<path d="M9 19l-1 3M13 19l-1 3M17 19l-1 3" stroke="#7FC4FF" stroke-width="1.8" stroke-linecap="round"/>',
  snow:cl+'<g fill="#fff"><circle cx="9" cy="21" r="1.2"/><circle cx="13" cy="22.5" r="1.2"/><circle cx="17" cy="21" r="1.2"/></g>',
  storm:cl.replace('#fff','#DDE3EE')+'<path d="M13 16l-3 5h3l-2 4" fill="none" stroke="#FFD43B" stroke-width="1.8" stroke-linejoin="round"/>'};
 return `<svg width="${s}" height="${s}" viewBox="0 0 24 26" aria-hidden="true">${m[t]||m.cloud}</svg>`};
let WEATHER=null,wxBusy=false;
const loadWeather=()=>{if(wxBusy||(WEATHER&&Date.now()-WEATHER.at<6e5))return;wxBusy=true;
 fetch('https://api.open-meteo.com/v1/forecast?latitude=51.162&longitude=4.99&current=temperature_2m,weather_code&hourly=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=Europe%2FBrussels&forecast_days=2')
  .then(r=>r.json()).then(j=>{const now=j.current.time.slice(0,13),i0=Math.max(0,j.hourly.time.findIndex(t=>t.slice(0,13)===now));
   WEATHER={at:Date.now(),t:Math.round(j.current.temperature_2m),c:j.current.weather_code,hi:Math.round(j.daily.temperature_2m_max[0]),lo:Math.round(j.daily.temperature_2m_min[0]),
    hrs:Array.from({length:6},(_,n)=>({h:j.hourly.time[i0+n].slice(11,13),t:Math.round(j.hourly.temperature_2m[i0+n]),c:j.hourly.weather_code[i0+n]}))};paintWeather()}).catch(()=>{}).finally(()=>wxBusy=false)};
const paintWeather=()=>{if(!WEATHER)return;const w=WEATHER,[lab,ic]=WX[w.c]||['—','cloud'];
 document.querySelectorAll('.wweather').forEach(el=>{el.querySelector('.t').textContent=w.t+'°';el.querySelector('.ci').innerHTML=wIcon(ic,22);el.querySelector('.cl').textContent=lab;el.querySelector('.hl').textContent=`H:${w.hi}° L:${w.lo}°`;
  el.querySelector('.hrs').innerHTML=w.hrs.map((h,n)=>`<div><span>${n?h.h:'Nu'}</span>${wIcon((WX[h.c]||[,'cloud'])[1],20)}<b>${h.t}°</b></div>`).join('')})};
const calHTML=()=>{const d=bxl(),y=d.getFullYear(),mo=d.getMonth(),td=d.getDate(),first=(new Date(y,mo,1).getDay()+6)%7,days=new Date(y,mo+1,0).getDate(),prev=new Date(y,mo,0).getDate();
 const wd=new Intl.DateTimeFormat('nl-BE',{weekday:'long'}).format(d),mn=new Intl.DateTimeFormat('nl-BE',{month:'long'}).format(d);const cells=[];
 for(let i=0;i<first;i++)cells.push(`<span class="o">${prev-first+1+i}</span>`);for(let i=1;i<=days;i++)cells.push(`<span${i===td?' class="t"':''}>${i}</span>`);let n=1;while(cells.length%7)cells.push(`<span class="o">${n++}</span>`);
 return `<div class="l"><span class="wd">${esc(wd)}</span><b class="dn">${td}</b><span class="ev">Geen afspraken vandaag</span></div><div class="r"><span class="mn">${esc(mn)}</span><div class="g">${['M','D','W','D','V','Z','Z'].map(x=>`<i>${x}</i>`).join('')}${cells.join('')}</div></div>`};
const clockSVG=()=>`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" fill="#F5F5F7"/>${Array.from({length:60},(_,i)=>i%5?`<line x1="50" y1="5" x2="50" y2="8" stroke="#8E8E93" stroke-width=".7" transform="rotate(${i*6} 50 50)"/>`:'').join('')}${[12,1,2,3,4,5,6,7,8,9,10,11].map((n,i)=>{const a=i*30*Math.PI/180;return `<text x="${(50+Math.sin(a)*36).toFixed(1)}" y="${(50-Math.cos(a)*36+4.2).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1C1C1E" font-family="Inter,system-ui,sans-serif">${n}</text>`}).join('')}<text x="50" y="68" text-anchor="middle" font-size="7.5" font-weight="700" fill="#8E8E93" font-family="Inter,system-ui,sans-serif" letter-spacing=".05em">GEEL</text><line class="hh" x1="50" y1="50" x2="50" y2="29" stroke="#1C1C1E" stroke-width="4" stroke-linecap="round"/><line class="mh" x1="50" y1="50" x2="50" y2="15" stroke="#1C1C1E" stroke-width="3" stroke-linecap="round"/><line class="sh" x1="50" y1="58" x2="50" y2="11" stroke="#FF9F0A" stroke-width="1.4" stroke-linecap="round"/><circle cx="50" cy="50" r="2.8" fill="#FF9F0A"/><circle cx="50" cy="50" r="1.1" fill="#fff"/></svg>`;
const widgets=()=>{const apps=APPS(),proj=apps.filter(a=>a.kind==='site'||a.kind==='world');
 return `<div class="wg m wcal" data-open="cal">${calHTML()}</div>
 <div class="wg s wclock" data-open="clock">${clockSVG()}</div>
 <div class="wg s wradio" data-open="radio">${appIcon(apps.find(a=>a.id==='radio')||{id:'radio'})}<button class="pl" aria-label="Speel QDR af">${SV.play}</button><span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span><b class="rt1">QDR</b><span class="lv"><i></i><span class="rt2">24/7 AI-radio</span></span></div>
 <div class="wg m wweather"><div class="wtop"><div><span class="c">Geel ${SV.pin}</span><span class="t">—</span></div><div class="rt"><span class="ci">${wIcon('pc',22)}</span><span class="cl">Weer laden…</span><span class="hl"></span></div></div><div class="hrs"></div></div>`};

const PHONE=(p,m)=>` <div class="phone"><div class="pfr"><div class="pscr${m?' has':''}${p.embed?' web':''}"${p.hidebar?' data-hidebar="1"':''} style="--c:${p.c};${m?`background-image:url(${m})`:''}">
  <span class="island"></span>
  <div class="sbar"><time class="ptime">${esc(phoneTime())}</time><span class="sic"><svg viewBox="0 0 18 12" aria-hidden="true"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg><svg viewBox="0 0 16 12" aria-hidden="true"><path d="M8 11.5 1 4.6a10 10 0 0 1 14 0z"/></svg><svg viewBox="0 0 26 12" aria-hidden="true"><rect x=".5" y=".5" width="22" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".45"/><rect x="2.5" y="2.5" width="15" height="7" rx="2"/><rect x="23.5" y="4" width="2" height="4" rx="1" opacity=".45"/></svg></span></div>
  <div class="papp"><span class="purl">${esc(p.host)}</span><b>${esc(p.name)}</b><p>${esc(p.text)}</p>${p.url.startsWith('http')?`<a href="${esc(p.url)}" target="_blank" rel="noopener">Open site</a>`:''}</div>
  ${p.embed?`<div class="pweb"><iframe title="${esc(p.name)} op mobiel" data-src="${esc(p.url)}" referrerpolicy="no-referrer-when-downgrade" allow="autoplay; fullscreen"></iframe></div>`:''}
  <span class="hbar"></span>
 </div></div><span class="pb pb1"></span><span class="pb pb2"></span><span class="pb pb3"></span></div>
</div>`;
/* ---------- mobiel: geen scherm en telefoon, maar een kaart met een live voorbeeld ---------- */
const MPREV=p=>{const http=p.url.startsWith('http');return `<a class="mprev" style="--c:${p.c}" ${http?`href="${esc(p.url)}" target="_blank" rel="noopener"`:''} aria-label="Open ${esc(p.name)}">
 <span class="mpf"${img(p,'d')?` style="background:url(${img(p,'d')}) top center/cover"`:''}>${p.embed?`<iframe title="Voorbeeld van ${esc(p.name)}" data-src="${esc(p.url)}" tabindex="-1" aria-hidden="true" scrolling="no"></iframe>`:`<b>${esc(p.name)}</b>`}</span>
</a>`};
const bindMprev=root=>{const a=root.querySelector('.mprev'),fr=a&&a.querySelector('iframe');if(!fr)return;const box=fr.parentElement;
 const MW=430; /* de projectsite opent op gsm-breedte, zodat de tekst leesbaar blijft */
 const fit=()=>{const w=box.clientWidth;if(!w)return;const s=w/MW;Object.assign(fr.style,{width:MW+'px',height:(box.clientHeight/s)+'px',transform:`scale(${s})`})};
 new ResizeObserver(fit).observe(box);
 const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting&&box.clientWidth)){fr.addEventListener('load',()=>a.classList.add('ok'),{once:true});fr.src=fr.dataset.src;io.disconnect()}},{rootMargin:'300px'});io.observe(a)};

/* ---------- scherm ---------- */
const device=p=>{const m=img(p,'m');const apps=APPS().filter(a=>!a.hide);
 const dockItems=apps.map((a,i)=>(a.kind==='link'&&apps[i-1]&&apps[i-1].kind!=='link'?'<span class="sep"></span>':'')+`<button class="dki" data-app="${a.id}" aria-label="Open ${esc(a.name)}"><span class="tipd">${esc(a.name)}</span>${appIcon(a)}</button>`).join('')+`<span class="sep"></span><button class="dki trash" data-app="trash" aria-label="Prullenmand"><span class="tipd">Prullenmand</span>${appIcon({id:'trash'})}</button>`;
 return `<div class="devices">
 <div class="mbp"><p class="devhint">Bedien het scherm zelf</p><div class="lid"><div class="scr" data-lenis-prevent><div class="osv">
  ${WALL()}
  ${MAC.mbar()}
  <div class="desk">${widgets()}</div>
  <div class="wins"></div>
  <div class="hzt"></div><div class="hzb"></div>
  <div class="dock"><div class="dk">${dockItems}</div></div>
 </div></div></div></div>
`+PHONE(p,m)+MPREV(p)};

const TL=n=>`<span class="tl"><button class="r" aria-label="Sluit ${esc(n)}"></button><button class="y" aria-label="Minimaliseer ${esc(n)}"></button><button class="g" aria-label="Venster vergroten"></button></span>`;
const winHTML=a=>{
 if(MAC.WIN[a.kind])return MAC.WIN[a.kind](a);
 if(a.kind==='world')return `<div class="tb dark" data-drag>${TL(a.name)}<span class="tt">Blokwereld</span><button class="fsb in" aria-label="Volledig scherm">${FS}</button></div><div class="wworld"></div>`;
 if(a.kind==='chess')return `<div class="tb dark" data-drag>${TL(a.name)}<span class="tt">Paardensprong</span><button class="fsb in" aria-label="Volledig scherm">${FS}</button></div><div class="wchess"></div>`;
 if(a.kind==='term')return `<div class="tb term" data-drag>${TL('Terminal')}<span class="tt">quinte — -zsh — 80×24</span></div><div class="tcon"><div class="out"></div><label class="ln"><span class="ps">quinte@portfolio ~ %</span><input class="cmd" spellcheck="false" autocomplete="off" aria-label="Terminal-opdracht"></label></div>`;
 if(a.kind==='files'){const list=APPS().filter(x=>x.id!=='files');
  return `<div class="fwin"><aside class="fside" data-drag>${TL('Bestanden')}<p class="fh">Favorieten</p><button class="fi on"><span>${SV.apps}</span>Programma's</button><button class="fi"><span>${SV.desk}</span>Bureaublad</button><button class="fi"><span>${SV.doc}</span>Documenten</button><button class="fi"><span>${SV.dl}</span>Downloads</button><p class="fh">Locaties</p><button class="fi"><span>${SV.globe}</span>quintedev.be</button></aside>
  <section class="fmain"><div class="ftb" data-drag><span class="nav">${SV.back}${SV.fwd}</span><b>Programma's</b><span class="rt">${SV.grid}${SV.share}<span class="srch">${SV.search.replace(/#fff/g,'currentColor')}</span></span></div><div class="fgrid">${list.map(x=>`<button class="fa" data-app="${x.id}">${appIcon(x)}<span class="lb">${esc(x.name)}</span></button>`).join('')}</div></section></div>`}
 const p=a.p,d=img(p,'d'),http=p.url.startsWith('http');
 const bar=`<div class="tb" data-drag>${TL(p.name)}<button class="tbb rl" aria-label="Pagina opnieuw laden"><svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 8A5.5 5.5 0 1 1 11.9 4.1M13.5 2v3.6H9.9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>${http?`<a class="url lnk" href="${esc(p.url)}" target="_blank" rel="noopener" title="Open in een nieuw tabblad">${SV.lock}${esc(p.host)}</a>`:`<span class="url">${esc(p.host)}</span>`}<span class="tbr">${http?`<a class="tbb" href="${esc(p.url)}" target="_blank" rel="noopener" aria-label="Open ${esc(p.name)} in een nieuw tabblad">${SV.share}</a>`:''}<button class="fsb in" aria-label="Volledig scherm">${FS}</button></span></div>`;
 if(http&&p.embed)return bar+`<div class="webv"><iframe title="${esc(p.name)}" data-src="${esc(p.url)}" allow="autoplay; clipboard-write; fullscreen" referrerpolicy="strict-origin-when-cross-origin"></iframe><div class="wload"><span class="spin"></span></div></div>`;
 return bar+`<div class="noembed" style="--c:${p.c};${d?`background-image:url(${d})`:''}"><b>${esc(p.name)}</b><p>${esc(p.text)}</p>${http?`<a href="${esc(p.url)}" target="_blank" rel="noopener">Open ${esc(p.host)}</a>`:''}</div>`
};

/* telefoon: de echte site op 390 px breed, geschaald naar het scherm; laadt pas als de telefoon in beeld komt */
const bindPhone=root=>{const sc=root.querySelector('.pscr.web');if(!sc)return;const box=sc.querySelector('.pweb'),fr=box.querySelector('iframe');
 const sbw=(()=>{const d=document.createElement('div');d.style.cssText='position:absolute;top:-999px;width:100px;height:100px;overflow:scroll';document.body.appendChild(d);const v=d.offsetWidth-d.clientWidth;d.remove();return v})();
 const extra=()=>sc.dataset.hidebar?sbw:0; /* sites die zelf hun scrollbalk niet verbergen: balk net buiten beeld */
 const fit=()=>{const w=box.clientWidth,h=box.clientHeight;if(!w)return;const s=w/390;Object.assign(fr.style,{width:(390+extra())+'px',height:(h/s)+'px',transform:`scale(${s})`})};
 new ResizeObserver(fit).observe(box);fit();sc._fit=fit;
 const load=()=>{if(fr.src)return;fr.addEventListener('load',()=>sc.classList.add('ok'),{once:true});fr.src=fr.dataset.src};
 if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting&&getComputedStyle(root.querySelector('.phone')).opacity!=='0')){load();io.disconnect()}},{rootMargin:'200px'});io.observe(sc);
  root.querySelector('.phone').addEventListener('transitionend',()=>{const r=sc.getBoundingClientRect();if(r.width>40&&r.bottom>0&&r.top<innerHeight)load()})}else load()};
/* projectenpagina: gewone laptop + gsm zonder macOS. Alle sites laden één keer op de achtergrond,
   wisselen van project toont gewoon een ander (al geladen) frame. */
const plainMount=el=>{
 const web=P.filter(q=>q.embed&&q.url.startsWith('http'));
 el.innerHTML=`<div class="devices plain"><div class="mbp"><div class="lid"><div class="scr"><div class="osv"><div class="pv"><div class="tb">${TL('')}<a class="url lnk" target="_blank" rel="noopener" title="Open in een nieuw tabblad">${SV.lock}<span class="uh"></span></a></div><div class="pvs">${web.map(q=>`<div class="webv" data-id="${q.id}"><iframe title="${esc(q.name)}" data-src="${esc(q.url)}" tabindex="-1" allow="autoplay; clipboard-write; fullscreen" referrerpolicy="strict-origin-when-cross-origin"></iframe><div class="wload"><span class="spin"></span></div></div>`).join('')}</div></div></div></div></div></div>${PHONE(web[0]||P[0],'').replace(/<\/div>\s*$/,'')}</div><div class="mpw"></div>`;
 const scr=el.querySelector('.scr'),os=el.querySelector('.osv'),sc=el.querySelector('.pscr'),box=sc.querySelector('.pweb'),url=el.querySelector('.tb .url'),uh=url.querySelector('.uh'),mpw=el.querySelector('.mpw');
 box.innerHTML=web.map(q=>`<iframe title="${esc(q.name)} op mobiel" data-id="${q.id}" data-src="${esc(q.url)}"${q.hidebar?' data-hidebar="1"':''} tabindex="-1" referrerpolicy="no-referrer-when-downgrade" allow="autoplay; fullscreen"></iframe>`).join('');
 const sbw=(()=>{const d=document.createElement('div');d.style.cssText='position:absolute;top:-999px;width:100px;height:100px;overflow:scroll';document.body.appendChild(d);const v=d.offsetWidth-d.clientWidth;d.remove();return v})();
 const fit=()=>{const r=scr.getBoundingClientRect();if(r.width){const k=Math.min(r.width/VW,r.height/VH);os.style.transform=`translate(${(r.width-VW*k)/2}px,${(r.height-VH*k)/2}px) scale(${k})`}
  const w=box.clientWidth,h=box.clientHeight;if(w){const s=w/390;box.querySelectorAll('iframe').forEach(f=>Object.assign(f.style,{width:(390+(f.dataset.hidebar?sbw:0))+'px',height:(h/s)+'px',transform:`scale(${s})`}))}};
 new ResizeObserver(fit).observe(scr);new ResizeObserver(fit).observe(box);fit();
 let cur=null;
 const phoneOk=()=>{const f=box.querySelector('iframe.on');sc.classList.toggle('ok',!!(f&&f.dataset.ok))};
 el.querySelectorAll('iframe').forEach(f=>f.addEventListener('load',()=>{if(!f.src)return;f.dataset.ok='1';if(f.parentElement.classList.contains('webv'))f.parentElement.classList.add('ok');phoneOk()}));
 const load=(f)=>{if(f&&!f.src)f.src=f.dataset.src};
 const preload=()=>{if(!matchMedia('(min-width:701px)').matches)return;const cf=el.querySelector(`.webv[data-id="${cur}"] iframe`),pf=box.querySelector(`iframe[data-id="${cur}"]`);load(cf);load(pf);el.querySelectorAll('iframe[data-src]').forEach(load)};
 const show=id=>{const p=P.find(q=>q.id===id)||P[0];cur=p.id;
  el.querySelectorAll('.pvs .webv').forEach(v=>v.classList.toggle('on',v.dataset.id===cur));
  box.querySelectorAll('iframe').forEach(f=>f.classList.toggle('on',f.dataset.id===cur));
  url.href=p.url;uh.textContent=p.host;sc.style.setProperty('--c',p.c);phoneOk();
  mpw.innerHTML=MPREV(p);bindMprev(mpw);
  if(el.dataset.go)preload()};
 /* start pas met laden als de pagina zelf klaar is, of meteen als de projectenpagina open gaat */
 const go=()=>{if(el.dataset.go)return;el.dataset.go='1';preload()};
 if(document.readyState==='complete')setTimeout(go,1500);else addEventListener('load',()=>setTimeout(go,1500),{once:true});
 new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){go();preload()}},{rootMargin:'300px'}).observe(scr);
 return {show}};
const mount=(el,p)=>{el.innerHTML=device(p);bindMac(el.querySelector('.devices'),p);bindPhone(el);bindMprev(el)};

/* klok, datum en weer op alle schermen */
const tick=()=>{const d=bxl(),s=d.getSeconds(),m=d.getMinutes()+s/60,h=(d.getHours()%12)+m/60;
 document.querySelectorAll('.wclock').forEach(c=>{c.querySelector('.hh').setAttribute('transform',`rotate(${h*30} 50 50)`);c.querySelector('.mh').setAttribute('transform',`rotate(${m*6} 50 50)`);c.querySelector('.sh').setAttribute('transform',`rotate(${s*6} 50 50)`)});
 document.querySelectorAll('.clk').forEach(c=>c.textContent=nowStr());document.querySelectorAll('.ptime').forEach(c=>c.textContent=phoneTime())};
setInterval(tick,1000);

/* versleepbaar element in virtuele pixels; onEnd krijgt (verplaatst, event) */
const dragger=(handle,getPos,setPos,k,onTap,onEnd)=>{handle.addEventListener('pointerdown',e=>{if(e.button!==0||e.target.closest('button,a,input,textarea,select,label,.row,.fi,.fa'))return;const g=getPos();if(!g)return;handle.setPointerCapture(e.pointerId);const sx=e.clientX,sy=e.clientY,kk=k();let moved=false,raf=0,last=null;
 const box=handle.closest('.win')||handle;
 const flush=()=>{raf=0;if(last)setPos(g[0]+(last.clientX-sx)/kk,g[1]+(last.clientY-sy)/kk,last)};
 const mv=ev=>{if(!moved){if(Math.hypot(ev.clientX-sx,ev.clientY-sy)<3*kk)return;moved=true;box.classList.add('moving')}last=ev;if(!raf)raf=requestAnimationFrame(flush)};
 const up=ev=>{handle.removeEventListener('pointermove',mv);handle.removeEventListener('pointerup',up);handle.removeEventListener('pointercancel',up);if(raf){cancelAnimationFrame(raf);flush()}box.classList.remove('moving');if(!moved&&onTap)onTap();if(onEnd)onEnd(moved,ev)};
 handle.addEventListener('pointermove',mv);handle.addEventListener('pointerup',up);handle.addEventListener('pointercancel',up)})};

/* ---------- Terminal ---------- */
function terminal(el,openApp,quit){const out=el.querySelector('.out'),inp=el.querySelector('.cmd'),box=el.querySelector('.tcon');const hist=[];let hi=0;
 const line=(t,c)=>{const d=document.createElement('div');if(c)d.className=c;d.textContent=t;out.appendChild(d);box.scrollTop=box.scrollHeight};
 const apps=()=>APPS().filter(a=>a.id!=='term'&&!a.hide);
 const files=()=>apps().map(a=>a.kind==='link'?(a.id==='cv'?'CV.pdf':'Contact.vcf'):a.name.replace(/\s+/g,'')+'.app');
 const find=n=>{n=(n||'').toLowerCase().replace(/\.(app|pdf|vcf)$/,'');return apps().find(a=>a.id===n||a.name.toLowerCase().replace(/\s+/g,'')===n||a.name.toLowerCase()===n||(n==='contact'&&a.id==='mail'))};
 const C={
  help:()=>['Beschikbare opdrachten:','  ls              toon programma\'s en bestanden','  open <naam>     open een app (bv. open blokwereld)','  projects        al mijn projecten','  radio [play|stop]  QDR afspelen of stoppen','  weather         het weer in Geel','  whoami, about, neofetch, date, echo, history, clear, exit'],
  ls:()=>[files().join('    ')],
  whoami:()=>['quinte'],
  about:()=>['Quinte Belmans — student Applicatieontwikkeling in Geel.','Ik ontwerp en bouw websites, apps en games.'],
  projects:()=>APPS().filter(a=>a.kind==='site'||a.kind==='world').map(a=>`  ${a.name.padEnd(18)}${a.kind==='world'?'survival · multiplayer':a.p.host}`),
  open:a=>{const x=find(a[0]);if(!x)return [`open: ${a[0]||''}: niet gevonden. Probeer ls`];openApp(x.id);return [`${x.name} geopend`]},
  radio:a=>{if(a[0]==='play'||a[0]==='start'){QDR.play();return ['QDR speelt af…']}if(a[0]==='stop'||a[0]==='pause'){QDR.stop();return ['QDR gestopt']}const s=QDR.state();return s.on&&s.cur?[`Nu op QDR: ${s.cur.titel} (${s.cur.stijl})`]:['QDR staat uit. Typ: radio play']},
  weather:()=>{if(!WEATHER)return ['Weer nog aan het laden…'];const[l]=WX[WEATHER.c]||['?'];return [`Geel: ${WEATHER.t}° · ${l} · max ${WEATHER.hi}° min ${WEATHER.lo}°`]},
  date:()=>[new Intl.DateTimeFormat('nl-BE',{dateStyle:'full',timeStyle:'medium',timeZone:'Europe/Brussels'}).format(new Date())],
  echo:a=>[a.join(' ')],
  history:()=>hist.map((h,i)=>`  ${String(i+1).padStart(3)}  ${h}`),
  neofetch:()=>['        ▲         quinte@portfolio','      ▲▲▲▲▲       ----------------','    ▲▲▲▲▲▲▲▲▲     OS: QuinteOS (portfolio-editie)','  ◆◆◆◆◆▼▼▼▼▼▼     Shell: zsh','  ◆◆◆◆◆◆▼▼▼▼▼     Resolutie: 1280×800',`  ◆◆◆◆◆◆▼▼▼▼▼     Apps: ${apps().length}`,'    ◆◆◆◆▼▼▼       Wereld: three.js + Firebase','      ◆◆▼         Radio: QDR (Supabase)'],
  clear:()=>{out.innerHTML='';return []},
  exit:()=>{quit();return []},
  sudo:()=>['Leuk geprobeerd. Hier ben jij geen beheerder.'],
  cd:a=>[a[0]&&a[0]!=='~'?`cd: ${a[0]}: geen andere mappen hier`:''],
  pwd:()=>['/Users/quinte']};
 const run=raw=>{const t=raw.trim();line('quinte@portfolio ~ % '+raw,'echo');if(!t)return;hist.push(t);hi=hist.length;const [c,...a]=t.split(/\s+/),f=C[c.toLowerCase()];
  (f?f(a):[`zsh: command not found: ${c}`]).forEach(s=>s!==''&&line(s))};
 line('Last login: '+new Intl.DateTimeFormat('nl-BE',{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',timeZone:'Europe/Brussels'}).format(new Date())+' on ttys000','dim');line('Typ help voor alle opdrachten.','dim');
 inp.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'){run(inp.value);inp.value=''}else if(e.key==='ArrowUp'){if(hi>0){hi--;inp.value=hist[hi]}e.preventDefault()}else if(e.key==='ArrowDown'){if(hi<hist.length){hi++;inp.value=hist[hi]||''}e.preventDefault()}
  else if(e.key==='Tab'){e.preventDefault();const v=inp.value,parts=v.split(' ');if(parts.length===1){const m=Object.keys(C).filter(k=>k.startsWith(v));if(m.length===1)inp.value=m[0]+' ';else if(m.length)line(m.join('  '))}else{const last=parts.pop().toLowerCase(),m=files().filter(f=>f.toLowerCase().startsWith(last));if(m.length===1)inp.value=[...parts,m[0]].join(' ')}}
  else if(e.key==='l'&&e.ctrlKey){e.preventDefault();out.innerHTML=''}});
 box.addEventListener('pointerup',()=>{if(!getSelection().toString())inp.focus({preventScroll:true})});
 return {}}

const DESK_KEY='qb-desk-v2';
const deskLoad=()=>{try{return JSON.parse(localStorage.getItem(DESK_KEY)||'{}')}catch(e){return{}}};
const deskSave=o=>{try{localStorage.setItem(DESK_KEY,JSON.stringify(o))}catch(e){}};

let game=null;
function bindMac(w,p){
 const scr=w.querySelector('.scr'),os=w.querySelector('.osv'),wl=os.querySelector('.wins'),dk=os.querySelector('.dk'),appn=os.querySelector('.appn'),desk=os.querySelector('.desk');
 let k=1,z=10,pendingJoin=null,egg=null,demoOn=false,cur=p.id,touched=false; /* touched: de bezoeker klikte of typte zelf in het scherm; alleen dan mag de laptop groot worden */const W={};
 const fit=()=>{const r=scr.getBoundingClientRect();if(!r.width)return;wl.querySelectorAll('.win:not(.closed) .webv iframe:not([src])').forEach(f=>f.src=f.dataset.src);k=Math.min(r.width/VW,r.height/VH);os.style.transform=`translate(${(r.width-VW*k)/2}px,${(r.height-VH*k)/2}px) scale(${k})`;os.style.setProperty('--osk',k)};
 new ResizeObserver(fit).observe(scr);fit();
 const K=()=>k;
 const vpt=ev=>{const r=os.getBoundingClientRect();return [(ev.clientX-r.left)/k,(ev.clientY-r.top)/k]};
 const overDock=ev=>{const r=dk.getBoundingClientRect(),m=10*k;return ev.clientX>r.left-m&&ev.clientX<r.right+m&&ev.clientY>r.top-m&&ev.clientY<r.bottom+m};
 const place=x=>Object.assign(x.el.style,{left:x.x+'px',top:x.y+'px',width:x.w+'px',height:x.h+'px'});
 /* mac geopend (easter egg): laptop netjes in het midden van het venster zetten */
 const centerMac=()=>{const m=w.querySelector('.mbp');if(!m)return;const r=m.getBoundingClientRect();const hh=(document.getElementById('top')||{}).offsetHeight||0;const y=Math.max(0,scrollY+r.top+r.height/2-(innerHeight+hh)/2);try{if(typeof lenis!=='undefined'&&lenis){lenis.resize&&lenis.resize();lenis.scrollTo(y,{force:true,duration:.8});return}}catch(e){}scrollTo({top:y,behavior:'smooth'})};
 const sync=()=>{const m=W[cur];if(egg===false&&touched&&!demoOn&&!(m&&m.open&&!m.min&&m.full))egg=true;const big=!!egg&&!demoOn; /* tijdens de demo blijft de laptop gewoon; klikt de bezoeker zelf op rood, dan vergroot hij en verdwijnt de gsm */const wasBig=w.classList.contains('big');if(big&&!wasBig&&matchMedia('(min-width:701px)').matches)setTimeout(centerMac,550);setTimeout(centerMac,1000);if(egg===true)try{localStorage.setItem('qb-egg','1')}catch(e){}let seen=false;try{seen=!!localStorage.getItem('qb-egg')}catch(e){}w.classList.toggle('tlhint',egg===false&&!seen);w.classList.toggle('big',big);const s=w.closest('.stage');if(s)s.classList.toggle('big',big);
  dk.querySelectorAll('.dki').forEach(d=>{const x=W[d.dataset.app];d.classList.toggle('run',!!(x&&x.open))});
  const top=Object.values(W).filter(x=>x.open&&!x.min).sort((a,b)=>b.z-a.z)[0];appn.textContent=top?(top.app.kind==='site'?'Safari':top.app.name):'Finder';
  Object.values(W).forEach(x=>x.el.classList.toggle('front',x===top))};
 const focus=x=>{x.z=++z;x.el.style.zIndex=100+x.z;sync()};
 const setMax=(x,v)=>{x.max=v;x.el.classList.toggle('max',v);x.el.style.zIndex=100+x.z;if(!v)setFull(x,false)};
 /* volledig scherm: alleen de site, menubalk en dock verschijnen bij de rand */
 const setFull=(x,v)=>{x.full=v;x.el.classList.toggle('full',v);if(v){x.max=true;x.el.classList.add('max')}os.classList.toggle('osfull',Object.values(W).some(q=>q.full&&q.open&&!q.min))};
 const close=x=>{x.open=false;x.el.classList.add('closed');if(x.inst&&x.inst.destroy){x.inst.destroy();x.inst=null;x.el.remove();delete W[x.app.id]}if(x.full)setFull(x,false);if(x.game){x.game.destroy();x.game=null}if(x.chess){x.chess.destroy();x.chess=null}sync()};
 const mini=x=>{x.min=true;x.el.classList.add('mini');if(x.full)setFull(x,false);sync()};
 const SIZE={world:[1000,640,140,52],files:[780,470,250,120],term:[760,470,260,130],chess:[1120,640,80,40]};
 const open=(id,max,arg)=>{const a=APPS().find(q=>q.id===id);if(!a)return;if(egg&&max===true)max=undefined;if(a.kind==='link'){window.QB_GO?QB_GO(a.href.replace('#','')):location.hash=a.href;return}
  let x=W[id];
  if(!x){const el=document.createElement('div');el.className='win closed k-'+a.kind+(a.kind==='files'?' finder':'');el.dataset.w=id;el.innerHTML=winHTML(a);wl.appendChild(el);const n=Object.keys(W).length,s=SIZE[a.kind]||MAC.SIZES[a.kind]||[860,540,190+n*40,64+n*30];
   x=W[id]={el,app:a,open:false,min:false,max:false,z:0,x:s[2],y:s[3],w:s[0],h:s[1]};place(x);
   el.querySelectorAll('[data-drag]').forEach(h=>{dragger(h,()=>x.max?null:[x.x,x.y],(nx,ny)=>{x.x=Math.min(VW-120,Math.max(120-x.w,nx));x.y=Math.min(VH-80,Math.max(MB,ny));place(x)},K);
    h.addEventListener('dblclick',e=>{if(!e.target.closest('button')){if(x.full){setFull(x,false);setMax(x,false)}else setMax(x,!x.max);focus(x)}})});
   el.addEventListener('pointerdown',()=>{if(x.el.classList.contains('front'))return;focus(x)});
   el.querySelectorAll('[data-drag]').forEach(h=>{h.addEventListener('pointerdown',()=>os.classList.add('dragging'));h.addEventListener('pointerup',()=>os.classList.remove('dragging'));h.addEventListener('pointercancel',()=>os.classList.remove('dragging'))});
   el.querySelector('.r').onclick=()=>close(x);el.querySelector('.y').onclick=()=>mini(x);el.querySelector('.g').onclick=()=>{if(x.full){setFull(x,false);setMax(x,false)}else setMax(x,!x.max);focus(x)};
   const f=el.querySelector('.fsb.in');if(f)f.onclick=toggleFs;
   const fr=el.querySelector('.webv iframe');if(fr){fr.addEventListener('load',()=>fr.parentElement.classList.add('ok'));const rl=el.querySelector('.rl');if(rl)rl.onclick=()=>{fr.parentElement.classList.remove('ok');fr.src=fr.dataset.src}}
   else{const rl=el.querySelector('.rl');if(rl)rl.onclick=()=>{const n=el.querySelector('.noembed');if(n){n.style.opacity=.4;setTimeout(()=>n.style.opacity='',250)}}}
   if(MAC.BIND[a.kind])x.inst=MAC.BIND[a.kind](el,Object.assign(Object.create(C),{title:t=>{x.title=t}}))}

  if(a.kind==='world'&&!x.game&&window.Blokwereld)x.game=Blokwereld.mount(x.el.querySelector('.wworld'));
  if(a.kind==='chess'&&!x.chess&&window.Schaak)x.chess=Schaak.mount(x.el.querySelector('.wchess'),{join:pendingJoin});
  else if(a.kind==='chess'&&x.chess&&pendingJoin)x.chess.join(pendingJoin);
  if(a.kind==='chess')pendingJoin=null;
  if(a.kind==='term'&&!x.term)x.term=terminal(x.el,cmdOpen=>open(cmdOpen,cmdOpen===p.id),()=>close(x));
  if(a.kind==='term')setTimeout(()=>x.el.querySelector('.cmd').focus({preventScroll:true}),50);
  if(a.kind==='term'&&!x.termFocus){x.termFocus=1;x.el.addEventListener('pointerup',e=>{if(e.target.closest('.tl button,a'))return;setTimeout(()=>{if(!getSelection().toString())x.el.querySelector('.cmd').focus({preventScroll:true})},0)})}
  const fr=x.el.querySelector('.webv iframe');if(fr&&!fr.src&&scr.offsetWidth)fr.src=fr.dataset.src;
  if(arg!==undefined&&x.inst&&x.inst.go)x.inst.go(arg);
  x.open=true;x.min=false;x.el.classList.remove('closed','mini');if(max!==undefined)setMax(x,max);if(!x.full)Object.values(W).forEach(q=>{if(q.full&&q!==x)setFull(q,false)});focus(x);};

 /* koppeling met de macOS-laag (menu's, Spotlight, apps) */
 const notify=(t,b)=>{const n=document.createElement('div');n.className='mnote';n.innerHTML=`<i>${appIcon({id:'about'})}</i><span><b>${esc(t)}</b><small>${esc(b||'')}</small></span>`;os.appendChild(n);setTimeout(()=>n.classList.add('out'),3600);setTimeout(()=>n.remove(),4100)};
 const frontW=()=>Object.values(W).filter(x=>x.open&&!x.min).sort((a,b)=>b.z-a.z)[0]||null;
 const fileOpen=it=>{if(it.t==='url')open('safari',undefined,it.url);else if(it.t==='cv')open('preview',undefined,{t:'cv',name:it.name});else if(it.t==='img')open('preview',undefined,{t:'img',name:it.name,src:it.src});else if(it.t==='txt')open('text',undefined,{name:it.name,key:it.key,text:it.text})};
 const C={os,scr,home:p.id,apps:APPS,icon:id=>appIcon({id}),desk:()=>DS,
  toDesk:id=>{const taken=Object.values(DS);let x=VW-120,y=MB+20;while(taken.some(([a,b])=>Math.abs(a-x)<40&&Math.abs(b-y)<40)){y+=104;if(y>VH-220){y=MB+20;x-=104}}DS[id]=[x,y];deskSave(DS);deskIcon(id,x,y,true)},
  iconDrag:(b,id)=>iconDrag(b,id),menu:(e,items)=>ctxMenu(e,items),notify,open,front:frontW,closeX:x=>close(x),mini:x=>mini(x),zoom:x=>{setMax(x,!x.max);focus(x)},
  show:x=>{x.min=false;x.el.classList.remove('mini');focus(x)},all:()=>Object.values(W).filter(x=>x.open),fs:()=>toggleFs(),
  closeAll:()=>Object.values(W).forEach(x=>{if(x.open)close(x)}),finderOpen:fileOpen,removeDesk:id=>removeDesk(id),
  dock:()=>{dk.querySelectorAll('.dki').forEach(it=>it.style.setProperty('--s','1'))}};

 /* bureaublad: standaard alleen widgets; apps kun je uit het dock (of Bestanden) slepen */
 const DS=deskLoad();
 const clearSel=()=>os.querySelectorAll('.ditem.sel').forEach(d=>d.classList.remove('sel'));
 const deskIcon=(id,x,y,fresh)=>{const a=APPS().find(q=>q.id===id);if(!a)return;let el=desk.querySelector(`.ditem[data-app="${id}"]`);
  if(!el){el=document.createElement('button');el.className='ditem'+(fresh?' new':'');el.dataset.app=id;el.innerHTML=`<span class="ii">${appIcon(a)}</span><span class="lb">${esc(a.name)}</span>`;desk.appendChild(el);
   dragger(el,()=>[parseFloat(el.style.left),parseFloat(el.style.top)],(nx,ny,ev)=>{el.style.left=Math.min(VW-92,Math.max(0,nx))+'px';el.style.top=Math.min(VH-70,Math.max(MB+6,ny))+'px';const o=overDock(ev);el.classList.toggle('bye',o);dk.classList.toggle('drop',o);el.style.zIndex=1200},K,
    ()=>{clearSel();el.classList.add('sel');el.focus({preventScroll:true})},
    (moved,ev)=>{dk.classList.remove('drop');el.style.zIndex='';if(!moved)return;if(overDock(ev)){removeDesk(id);return}DS[id]=[parseFloat(el.style.left),parseFloat(el.style.top)];deskSave(DS)});
   el.addEventListener('contextmenu',e=>{e.preventDefault();clearSel();el.classList.add('sel');ctxMenu(e,[['Open',()=>open(id,id===p.id)],['Verwijder van bureaublad',()=>removeDesk(id)]])});
   el.addEventListener('keydown',e=>{if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();removeDesk(id)}});
   el.addEventListener('dblclick',()=>open(id,id===p.id));el.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();open(id,id===p.id)}})}
  el.style.left=Math.min(VW-92,Math.max(0,x))+'px';el.style.top=Math.min(VH-110,Math.max(MB+6,y))+'px'};
 function removeDesk(id){const el=desk.querySelector(`.ditem[data-app="${id}"]`);if(!el)return;el.classList.add('gone');setTimeout(()=>el.remove(),260);delete DS[id];deskSave(DS);const t=dk.querySelector('.dki.trash');if(t){t.classList.remove('gulp');void t.offsetWidth;t.classList.add('gulp')}}
 let menuEl=null;const closeMenu=()=>{if(menuEl){menuEl.remove();menuEl=null}};
 function ctxMenu(e,items){closeMenu();const [vx,vy]=vpt(e);menuEl=document.createElement('div');menuEl.className='ctx';menuEl.setAttribute('role','menu');
  menuEl.innerHTML=items.map(([t],n)=>`<button role="menuitem" data-n="${n}">${esc(t)}</button>`).join('');menuEl.style.left=Math.min(VW-220,vx)+'px';menuEl.style.top=Math.min(VH-100,vy)+'px';os.appendChild(menuEl);
  menuEl.addEventListener('pointerdown',ev=>ev.stopPropagation());menuEl.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;const f=items[+b.dataset.n][1];closeMenu();f()});menuEl.querySelector('button').focus({preventScroll:true})}
 os.addEventListener('pointerdown',closeMenu);os.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
 Object.entries(DS).forEach(([id,[x,y]])=>deskIcon(id,x,y));
 let justDragged=false;
 function iconDrag(src,id){src.addEventListener('pointerdown',e=>{if(e.button!==0||id==='trash')return;const sx=e.clientX,sy=e.clientY;let ghost=null;src.setPointerCapture(e.pointerId);
  const a=APPS().find(q=>q.id===id);
  const mv=ev=>{if(!ghost){if(Math.hypot(ev.clientX-sx,ev.clientY-sy)<6)return;ghost=document.createElement('div');ghost.className='dghost';ghost.innerHTML=appIcon(a);os.appendChild(ghost);src.classList.add('lift');justDragged=true;dk.dispatchEvent(new Event('pointerleave'))}
   const [vx,vy]=vpt(ev);ghost.style.left=vx-32+'px';ghost.style.top=vy-32+'px';ghost.classList.toggle('back',overDock(ev))};
  const up=ev=>{src.removeEventListener('pointermove',mv);src.removeEventListener('pointerup',up);src.removeEventListener('pointercancel',up);if(!ghost)return;
   const [vx,vy]=vpt(ev);ghost.remove();src.classList.remove('lift');if(!overDock(ev)&&ev.type==='pointerup'){deskIcon(id,vx-46,vy-38,true);DS[id]=[Math.min(VW-92,Math.max(0,vx-46)),Math.min(VH-110,Math.max(MB+6,vy-38))];deskSave(DS);clearSel();desk.querySelector(`.ditem[data-app="${id}"]`).classList.add('sel')}
   setTimeout(()=>justDragged=false,0)};
  src.addEventListener('pointermove',mv);src.addEventListener('pointerup',up);src.addEventListener('pointercancel',up)})}
 dk.querySelectorAll('.dki').forEach(b=>iconDrag(b,b.dataset.app));

 /* widgets verslepen; klikken op radio/projecten opent de app */
 desk.querySelectorAll('.wg').forEach(el=>dragger(el,()=>[el.offsetLeft,el.offsetTop],(nx,ny)=>{el.style.left=Math.min(VW-el.offsetWidth-8,Math.max(8,nx))+'px';el.style.top=Math.min(VH-el.offsetHeight-96,Math.max(MB+8,ny))+'px'},K,
  ()=>{if(el.dataset.open)open(el.dataset.open,el.dataset.open===p.id)}));
 const rw=desk.querySelector('.wradio');if(rw){const pl=rw.querySelector('.pl');pl.addEventListener('pointerdown',e=>e.stopPropagation());pl.addEventListener('click',e=>{e.stopPropagation();QDR.toggle()});
  const un=QDR.sub(s=>{if(!rw.isConnected){un();return}rw.classList.toggle('on',s.on);pl.innerHTML=s.on?SV.pause:SV.play;pl.setAttribute('aria-label',s.on?'Pauzeer QDR':'Speel QDR af');
   rw.querySelector('.rt1').textContent=s.on&&s.cur?(s.cur.soort==='intro'?'DJ':s.cur.titel):'QDR';rw.querySelector('.rt2').textContent=s.on?(s.err&&!s.cur?'Even offline':s.cur?(s.cur.soort==='intro'?'kondigt aan…':s.cur.stijl):'verbinden…'):'24/7 AI-radio'});QDR.prefetch()}
 os.querySelector('.wall').addEventListener('pointerdown',clearSel);
 loadWeather();paintWeather();

 /* dock: vergroting zoals macOS, klik opent of haalt terug */
 const items=[...dk.querySelectorAll('.dki')],S=items.map(()=>1),T=items.map(()=>1);let base=null,raf=0;
 const anim=()=>{let moving=false;items.forEach((it,n)=>{const v=S[n]+(T[n]-S[n])*.22;S[n]=Math.abs(T[n]-v)<.002?T[n]:v;if(S[n]!==T[n])moving=true;it.style.setProperty('--s',S[n].toFixed(4))});raf=moving?requestAnimationFrame(anim):0};
 const kick=()=>{if(!raf)raf=requestAnimationFrame(anim)};
 dk.addEventListener('pointerenter',()=>{if(S.every(v=>v===1)){const r0=dk.getBoundingClientRect();base=items.map(it=>{const r=it.getBoundingClientRect();return (r.left+r.width/2-r0.left)/k})}});
 dk.addEventListener('pointermove',e=>{if(justDragged||!base)return;const x=(e.clientX-dk.getBoundingClientRect().left)/k,B=MAC.S.dock||56;if(!MAC.S.mag){T.fill(1);kick();return}
  items.forEach((it,n)=>{const dist=Math.abs(x-base[n])/B;T[n]=1+.62*Math.max(0,Math.cos(Math.min(dist/2.4,1)*Math.PI/2))});kick()});
 dk.addEventListener('pointerleave',()=>{T.fill(1);kick();base=null});
 dk.addEventListener('click',e=>{const b=e.target.closest('.dki');if(!b||justDragged)return;const id=b.dataset.app;if(id==='trash'){open('files',undefined,'trash');return}const x=W[id];if(!x||!x.open){b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop')}open(id,x?undefined:id===p.id)});
 /* volledig scherm (echte fullscreen waar het mag, anders schermvullende laag) */
 function toggleFs(){if(scr.classList.contains('fs')){exitFs();return}scr.classList.add('fs');document.documentElement.classList.add('osfs');try{const r=scr.requestFullscreen&&scr.requestFullscreen();if(r&&r.catch)r.catch(()=>{})}catch(e){}requestAnimationFrame(fit)}
 os.querySelector('.mbar .fsb').onclick=toggleFs;
 MAC.init(C);
 /* rechtsklik op het bureaublad */
 desk.addEventListener('contextmenu',e=>{if(e.target.closest('.ditem,.wg'))return;e.preventDefault();clearSel();ctxMenu(e,[['Nieuwe notitie',()=>open('notes')],['Open Finder',()=>open('files')],['-'],['Wijzig bureaubladachtergrond…',()=>open('settings',undefined,'desk')],['Over deze Mac',()=>open('about')]].filter(x=>x[0]!=='-'))});
 /* klik in een ingesloten site: dat venster naar voren halen */
 const onBlur=()=>setTimeout(()=>{if(!w.isConnected){window.removeEventListener('blur',onBlur);return}const a=document.activeElement;if(a&&a.tagName==='IFRAME'){const x=Object.values(W).find(q=>q.el.contains(a));if(x&&!x.el.classList.contains('front'))focus(x)}},0);
 window.addEventListener('blur',onBlur);
 open(p.id,true);setFull(W[p.id],true);egg=false;sync();
 /* buiten het scherm klikken: terug naar de standaardweergave (site schermvullend + telefoon) */
 /* na het sluiten van de Mac: terug naar de sectie zodat de titel (Uitgelicht) weer in beeld staat */
 const showSection=()=>{const s=w.closest('.sec');if(!s)return;const h=(document.getElementById('top')||{}).offsetHeight||0;const y=Math.max(0,s.getBoundingClientRect().top+scrollY-h-16);try{if(typeof lenis!=='undefined'&&lenis){lenis.resize&&lenis.resize();lenis.scrollTo(y,{force:true,duration:.8});return}}catch(e){}scrollTo({top:y,behavior:'smooth'})};
 const reset=()=>{const wasBig=w.classList.contains('big');if(wasBig)setTimeout(showSection,450);egg=null;touched=false;cur=p.id;Object.values(W).forEach(x=>{if(x!==W[p.id]&&x.open)close(x)});open(p.id,true);setFull(W[p.id],true);egg=false;sync();showProj(p.id);startDemo()};
 /* demo op de startpagina: het project sluit zoals in macOS, je ziet even het bureaublad, dan opent het volgende project.
    Stopt zodra de bezoeker het scherm zelf gebruikt; draait niet bij 'minder beweging' of als de laptop niet in beeld is. */
 const ORDER=P.filter(q=>q.embed&&q.url.startsWith('http')).map(q=>q.id);
 let demoT=null,inView=false;
 new IntersectionObserver(es=>{inView=es.some(e=>e.isIntersecting)},{threshold:.4}).observe(scr);
 const showProj=id=>{const q=P.find(r=>r.id===id);if(!q)return;const hi=document.getElementById('homeInfo');if(hi&&w.closest('#homeDev')){hi.classList.remove('swap');void hi.offsetWidth;hi.innerHTML=infoHTML(q);hi.classList.add('swap')}
  const sc=w.querySelector('.pscr.web'),fr=sc&&sc.querySelector('.pweb iframe');if(!fr)return;sc.style.setProperty('--c',q.c);if(q.hidebar)sc.dataset.hidebar='1';else delete sc.dataset.hidebar;sc._fit&&sc._fit();
  if(fr.src){sc.classList.remove('ok');fr.addEventListener('load',()=>sc.classList.add('ok'),{once:true});fr.src=q.url}else fr.dataset.src=q.url};
 let closeT=null,paused=false,resumeT=null,over=false,stepAt=0,rem=7500;
 const later=ms=>{clearTimeout(demoT);stepAt=Date.now()+ms;demoT=setTimeout(step,ms)};
 const nextId=()=>ORDER[(ORDER.indexOf(cur)+1)%ORDER.length];
 const openProj=(id,anim)=>{cur=id;if(W[cur]){W[cur].el.style.animation='';if(anim)W[cur].el.classList.add('opening')}open(cur,true);setFull(W[cur],true);const ne=W[cur].el;
  if(anim){ne.classList.add('opening');setTimeout(()=>{ne.style.animation='none';ne.classList.remove('opening')},650)}else ne.style.animation='none';sync();showProj(cur)};
 const closeAnim=(x,cb)=>{x.el.style.animation='';x.el.classList.add('closing');closeT=setTimeout(()=>{closeT=null;x.el.classList.remove('closing');close(x);cb()},420)};
 const step=()=>{if(!demoOn)return;if(document.hidden||!inView||egg!==false){later(1500);return}
  const x=W[cur];if(!x||!x.open){later(1500);return}
  closeAnim(x,()=>{stepAt=0;demoT=setTimeout(()=>{if(!demoOn)return;openProj(nextId(),true);later(7500)},1500)})};
 const startDemo=()=>{if(ORDER.length<2||matchMedia('(prefers-reduced-motion: reduce)').matches||!matchMedia('(min-width:701px)').matches)return;paused=false;clearTimeout(resumeT);demoOn=true;later(7500)};
 /* pauze: de bezoeker gebruikt het scherm (muis erop, klikken, scrollen in de site, Tab).
    Het huidige project blijft open; was het net aan het wisselen, dan staat het volgende meteen klaar. */
 const pauseDemo=()=>{clearTimeout(resumeT);if(!demoOn)return;demoOn=false;paused=true;rem=stepAt?Math.max(1500,stepAt-Date.now()):7500;clearTimeout(demoT);
  if(closeT){clearTimeout(closeT);closeT=null;const x=W[cur];if(x){x.el.classList.remove('closing');x.el.style.animation='none'}}
  else if(!(W[cur]&&W[cur].open&&W[cur].full))openProj(nextId(),false);
  sync()};
 /* verder 5 s nadat de muis het scherm verliet, of meteen als de bezoeker de pagina zelf verder scrolt */
 const resumeDemo=()=>{clearTimeout(resumeT);if(!paused||over||egg!==false||inPc)return;const m=W[cur];if(!(m&&m.open&&!m.min&&m.full)){paused=false;return}
  paused=false;demoOn=true;later(rem)};
 const resumeLater=()=>{clearTimeout(resumeT);if(paused)resumeT=setTimeout(resumeDemo,5000)};
 const stopDemo=pauseDemo;
 let lastTab=0;document.addEventListener('keydown',e=>{if(e.key==='Tab')lastTab=Date.now()},true);
 scr.addEventListener('pointerenter',()=>{over=true;pauseDemo()});
 scr.addEventListener('pointerleave',()=>{over=false;resumeLater()});
 scr.addEventListener('pointerdown',()=>{touched=true;pauseDemo();if(!over)resumeLater()},true);scr.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')touched=true},true);
 scr.addEventListener('focusin',()=>{if(Date.now()-lastTab<1000){pauseDemo();resumeLater()}});
 let lastY=scrollY;addEventListener('scroll',()=>{if(paused&&!over&&Math.abs(scrollY-lastY)>40){setPc(false);resumeDemo()}lastY=scrollY},{passive:true});
 if(w.closest('#homeDev'))startDemo();
 const onOut=e=>{if(!w.isConnected){document.removeEventListener('pointerdown',onOut,true);return}if(!egg||scr.classList.contains('fs')||scr.contains(e.target)||e.target.closest('.ctx'))return;if(!w.getBoundingClientRect().height)return;reset()};
 document.addEventListener('pointerdown',onOut,true);
 /* "in de pc": zolang je in het scherm werkt, scrolt de pagina niet en gaan browsersneltoetsen naar de Mac */
 let inPc=false;
 const setPc=v=>{if(v&&scr.matches(':hover'))pauseDemo();if(inPc===v)return;inPc=v;if(!v)resumeLater();scr.classList.toggle('inpc',v);document.documentElement.classList.toggle('pclock',v);try{if(typeof lenis!=='undefined'&&lenis){v?lenis.stop():lenis.start()}}catch(e){}};
 scr.addEventListener('pointerdown',()=>{if(matchMedia('(min-width:701px)').matches)setPc(true)});
 document.addEventListener('pointerdown',e=>{if(inPc&&!scr.contains(e.target))setPc(false)},true);
 window.addEventListener('blur',()=>setTimeout(()=>{const f=document.activeElement;if(f&&f.tagName==='IFRAME'&&scr.contains(f)&&matchMedia('(min-width:701px)').matches)setPc(true)},0));
 scr.addEventListener('wheel',e=>{if(!inPc)return;let el=e.target;while(el&&el!==scr){if(el.scrollHeight>el.clientHeight+1&&/(auto|scroll)/.test(getComputedStyle(el).overflowY)){if((e.deltaY<0&&el.scrollTop>0)||(e.deltaY>0&&el.scrollTop+el.clientHeight<el.scrollHeight-1))return}el=el.parentElement}e.preventDefault()},{passive:false});
 const PCK=new Set(['d','s','p','f','h','j','o','u','g','e','k','l','b','i','r','m','=','+','-','0',',',' ','y']);
 window.addEventListener('keydown',e=>{if(!inPc)return;if(!w.isConnected){setPc(false);return}const t=e.target,typing=t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable);
  if(['F1','F3','F5','F6','F7','F10','BrowserBack','BrowserForward'].includes(e.key)||(e.altKey&&(e.key==='ArrowLeft'||e.key==='ArrowRight'||e.key==='Home'))){e.preventDefault();return}
  if(!(e.ctrlKey||e.metaKey))return;const k=e.key.toLowerCase();
  if(typing&&['a','c','v','x','z','y'].includes(k))return;
  if(k==='a'&&!typing){e.preventDefault();return}
  if(!PCK.has(k))return;e.preventDefault();e.stopPropagation();
  const f=frontW();
  if(k==='f'||k===' ')C.spot&&C.spot();
  else if(k===',')open('settings');
  else if(k==='l'&&f&&f.inst&&f.inst.focusUrl)f.inst.focusUrl();
  else if(k==='m'&&f)mini(f);
  else if(k==='r'&&f){const fr=f.el.querySelector('.webv iframe');if(fr&&fr.src)fr.src=fr.src}
 },true);
 /* uitnodigingslink voor schaken (#schaak=ID): open Paardensprong schermvullend op de startpagina */
 /* schaken: online staan en uitdagingen ontvangen, ook als Paardensprong dicht is (alleen het grote scherm op de homepagina) */
 if(w.closest('#homeDev')&&window.Schaak&&Schaak.lobby&&matchMedia('(min-width:701px)').matches){
  setTimeout(()=>Schaak.lobby.start().catch(()=>{}),2500);
  Schaak.lobby.handle(inv=>{if(!w.isConnected)return;const n=document.createElement('div');n.className='mnote act';n.innerHTML=`<i>${appIcon({id:'chess'})}</i><span><b>${esc(inv.name)} daagt je uit</b><small>Schaken · ${inv.tc?Math.round(inv.tc[0]/60)+' min':'zonder klok'}</small></span><span class="na"><button data-no>Weiger</button><button data-yes>Speel</button></span>`;os.appendChild(n);
   const done=()=>{n.classList.add('out');setTimeout(()=>n.remove(),400)};const tm=setTimeout(()=>{done()},60000);
   n.querySelector('[data-no]').onclick=()=>{clearTimeout(tm);Schaak.lobby.answer(inv,false);done()};
   n.querySelector('[data-yes]').onclick=()=>{clearTimeout(tm);Schaak.lobby.answer(inv,true);done();pendingJoin=inv.gid;const sh=scr.classList.contains('fs');open('chess',true);if(!sh&&!scr.classList.contains('fs'))toggleFs()}});
 }
 const jm=location.hash.match(/schaak=([\w-]+)/);
 if(jm&&w.closest('#homeDev'))setTimeout(()=>{pendingJoin=jm[1];open('chess',true);history.replaceState(null,'',location.pathname+location.search);if(!scr.classList.contains('fs'))toggleFs()},400);
}
function exitFs(){document.querySelectorAll('.scr.fs').forEach(s=>s.classList.remove('fs'));document.documentElement.classList.remove('osfs');if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen().catch(()=>{})}
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)document.querySelectorAll('.scr.fs').forEach(s=>{s.classList.remove('fs');document.documentElement.classList.remove('osfs')})});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.querySelector('.scr.fs'))exitFs()});

function endGame(){}
