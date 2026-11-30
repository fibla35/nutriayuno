/* Ilustraciones propias de En Forma (SVG vectorial, sin derechos de terceros) */
window.ART=(()=>{
 const INK='var(--ink)',ACC='var(--tom)',MUT='var(--line)';
 const L=(a,b,c,w)=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
 const limb=(a,b,c,col,w=8)=>L(a,b,col,w)+L(b,c,col,w);
 // figura: hombro s, cadera hp, cabeza hd, brazo trasero/delantero, pierna trasera/delantera
 function fig(p){const back='color-mix(in srgb,var(--ink) 45%,transparent)';
  return limb(p.s,p.e2,p.w2,back)+limb(p.hp,p.k2,p.f2,back)+L(p.s,p.hp,INK,13)+
   limb(p.hp,p.k1,p.f1,p.acL?ACC:INK)+limb(p.s,p.e1,p.w1,p.acA?ACC:INK)+
   `<circle cx="${p.hd[0]}" cy="${p.hd[1]}" r="9" fill="${INK}"/>`}
 const floor=`<rect x="6" y="90" width="148" height="4" rx="2" fill="${MUT}"/>`;
 const chair=(x,y)=>`<g fill="none" stroke="${MUT}" stroke-width="5" stroke-linecap="round"><path d="M${x} ${y}h28M${x+4} ${y}v${90-y}M${x+24} ${y}v${90-y}M${x} ${y}v-30"/></g>`;
 const arrow=(x,y,up=true)=>`<path d="M${x} ${y}v${up?-16:16}m-6 ${up?6:-6}l6 ${up?-6:6}l6 ${up?6:-6}" fill="none" stroke="${ACC}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
 const P={
  push:floor+fig({hd:[30,54],s:[46,60],hp:[96,70],e1:[54,74],w1:[46,88],e2:[50,74],w2:[42,88],k1:[118,78],f1:[142,87],k2:[118,78],f2:[142,87],acA:1})+arrow(64,48),
  squat:floor+chair(28,62)+fig({hd:[86,18],s:[80,32],hp:[64,62],e1:[100,38],w1:[120,38],e2:[98,40],w2:[116,42],k1:[96,66],f1:[84,88],k2:[92,68],f2:[78,88],acL:1})+arrow(130,70),
  pull:floor+`<g stroke="${MUT}" stroke-width="5" stroke-linecap="round"><path d="M22 40h96M30 40v50M110 40v50"/></g>`+fig({hd:[46,60],s:[62,58],hp:[104,72],e1:[70,50],w1:[70,42],e2:[66,50],w2:[66,42],k1:[124,80],f1:[146,87],k2:[124,80],f2:[146,87],acA:1})+arrow(86,54),
  core:floor+fig({hd:[34,58],s:[50,64],hp:[96,70],e1:[50,86],w1:[72,87],e2:[46,86],w2:[66,87],k1:[120,78],f1:[144,87],k2:[120,78],f2:[144,87],acA:0,acL:0})+`<path d="M60 52q36-14 66 4" fill="none" stroke="${ACC}" stroke-width="3" stroke-dasharray="2 6" stroke-linecap="round"/>`,
  dip:floor+chair(26,62)+fig({hd:[70,26],s:[66,40],hp:[66,68],e1:[46,48],w1:[54,62],e2:[44,50],w2:[50,62],k1:[100,68],f1:[104,88],k2:[98,70],f2:[100,88],acA:1})+arrow(130,60,false),
  lunge:floor+fig({hd:[80,14],s:[80,28],hp:[80,58],e1:[88,44],w1:[86,56],e2:[74,44],w2:[76,56],k1:[106,64],f1:[106,88],k2:[58,84],f2:[36,88],acL:1})+arrow(130,74,false),
  hinge:floor+fig({hd:[24,82],s:[42,84],hp:[84,64],e1:[58,88],w1:[70,88],e2:[56,88],w2:[68,88],k1:[108,58],f1:[112,88],k2:[106,60],f2:[108,88],acL:1})+arrow(84,52),
  core2:floor+fig({hd:[34,80],s:[50,82],hp:[94,82],e1:[54,64],w1:[58,46],e2:[36,72],w2:[20,66],k1:[100,62],f1:[120,62],k2:[118,76],f2:[140,80],acA:1,acL:1}),
  cardio:floor+fig({hd:[32,50],s:[48,56],hp:[94,66],e1:[50,72],w1:[48,88],e2:[46,72],w2:[44,88],k1:[70,70],f1:[86,84],k2:[118,76],f2:[142,87],acL:1})+`<path d="M100 50h22M106 42h18M104 58h14" stroke="${ACC}" stroke-width="3" stroke-linecap="round"/>`
 };
 const ex=k=>`<svg viewBox="0 0 160 100" role="img" aria-label="Ilustración del ejercicio">${P[k]||''}</svg>`;
 const COL={prot:'#d9461f',carb:'#e9b90f',des:'#c98a3a',top:'#6f9a3b',veg:'#3f8f4e',fru:'#e0553d',lac:'#6aa6d6',nut:'#9a6a3f',oil:'#b9a23a'};
 const dot=c=>`<svg viewBox="0 0 10 10" aria-hidden="true"><circle cx="5" cy="5" r="5" fill="${COL[c]||'#999'}"/></svg>`;
 const ICON={
  prot:`<path d="M10 30c0-12 10-20 22-18 9 1 12 8 9 15-2 6-8 7-12 12-5 6-19 5-19-9z" fill="#d9461f"/><path d="M14 30c1-8 8-13 16-12" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".6"/><circle cx="34" cy="20" r="4" fill="#fff8f0"/>`,
  carb:`<ellipse cx="24" cy="22" rx="16" ry="6" fill="#fff8e6"/><g fill="#e9b90f"><ellipse cx="18" cy="20" rx="2.2" ry="1.2"/><ellipse cx="25" cy="19" rx="2.2" ry="1.2"/><ellipse cx="30" cy="22" rx="2.2" ry="1.2"/><ellipse cx="21" cy="24" rx="2.2" ry="1.2"/></g><path d="M6 24h36c0 10-8 17-18 17S6 34 6 24z" fill="#e9b90f"/><path d="M10 28c3 6 8 9 14 9" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".5"/>`,
  des:`<path d="M12 18c0-6 5-9 12-9s12 3 12 9c0 2-1 3-2 4v18H14V22c-1-1-2-2-2-4z" fill="#c98a3a"/><path d="M16 22v14h16V22c2-1 2-3 2-4 0-4-4-6-10-6s-10 2-10 6c0 1 0 3 2 4z" fill="#f2d6a2"/>`,
  top:`<path d="M24 6c8 0 14 10 14 20 0 9-6 15-14 15S10 35 10 26C10 16 16 6 24 6z" fill="#3f6b2a"/><path d="M24 10c6 0 11 9 11 16 0 7-5 12-11 12s-11-5-11-12c0-7 5-16 11-16z" fill="#c8dc7a"/><circle cx="24" cy="28" r="6" fill="#8a5a2b"/>`,
  veg:`<rect x="21" y="26" width="6" height="16" rx="3" fill="#7fb069"/><g fill="#3f8f4e"><circle cx="16" cy="22" r="8"/><circle cx="32" cy="22" r="8"/><circle cx="24" cy="14" r="9"/><circle cx="24" cy="24" r="7"/></g><circle cx="20" cy="12" r="2.5" fill="#fff" opacity=".35"/>`,
  fru:`<path d="M24 14c-4-3-14-3-15 8-1 10 6 20 15 20s16-10 15-20c-1-11-11-11-15-8z" fill="#e0553d"/><path d="M24 14c0-4 2-7 5-8" stroke="#6b4423" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M26 10c4-4 9-3 10-1-3 3-7 3-10 1z" fill="#3f8f4e"/><path d="M14 22c0 5 2 8 5 10" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".45"/>`,
  lac:`<path d="M14 10h20l-2 32H16z" fill="#e8f1f8"/><path d="M15 18h18l-1.5 24h-15z" fill="#6aa6d6"/><path d="M14 10h20" stroke="#6aa6d6" stroke-width="2.5" stroke-linecap="round"/><path d="M19 22v14" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".6"/>`,
  nut:`<g fill="#9a6a3f"><ellipse cx="17" cy="26" rx="7" ry="11" transform="rotate(-25 17 26)"/><ellipse cx="31" cy="24" rx="7" ry="11" transform="rotate(20 31 24)"/></g><g stroke="#f3dcc0" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".8"><path d="M14 20q2 6 1 12"/><path d="M32 18q-1 6 1 12"/></g>`
 };
 const cat=c=>`<svg class="ico" viewBox="0 0 48 48" aria-hidden="true">${ICON[c]||''}</svg>`;
 const hero=()=>`<svg viewBox="0 0 260 150" role="img" aria-label="Plato equilibrado y pesa rusa">
  <ellipse cx="118" cy="132" rx="96" ry="10" fill="#141414" opacity=".12"/>
  <circle cx="118" cy="76" r="62" fill="#fff"/><circle cx="118" cy="76" r="62" fill="none" stroke="#141414" stroke-width="3"/>
  <circle cx="118" cy="76" r="48" fill="#fbfaf6" stroke="#e3e1dc" stroke-width="2"/>
  <path d="M118 76V28a48 48 0 0 1 41.6 72z" fill="#3f8f4e"/>
  <g fill="#2f7a3e"><circle cx="134" cy="52" r="7"/><circle cx="146" cy="66" r="7"/><circle cx="140" cy="80" r="6"/></g>
  <path d="M118 76l41.6 24A48 48 0 0 1 82 108z" fill="#d9461f"/>
  <path d="M118 76L82 108A48 48 0 0 1 118 28z" fill="#ffd23f"/>
  <g fill="#fff8e1"><ellipse cx="96" cy="58" rx="4" ry="2.2"/><ellipse cx="104" cy="70" rx="4" ry="2.2"/><ellipse cx="92" cy="78" rx="4" ry="2.2"/><ellipse cx="106" cy="50" rx="4" ry="2.2"/></g>
  <rect x="28" y="30" width="6" height="92" rx="3" fill="#141414"/><path d="M24 30v-16M31 30v-16M38 30v-16" stroke="#141414" stroke-width="4" stroke-linecap="round"/>
  <path d="M196 70c0-14 8-22 20-22s20 8 20 22" fill="none" stroke="#141414" stroke-width="9" stroke-linecap="round"/>
  <circle cx="216" cy="102" r="30" fill="#141414"/><circle cx="206" cy="92" r="8" fill="#fff" opacity=".18"/>
  <text x="216" y="110" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="900" font-size="20" fill="#ffd23f">8kg</text></svg>`;
 return {ex,cat,dot,hero};
})();
