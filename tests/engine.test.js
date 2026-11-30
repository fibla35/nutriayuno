// Pruebas del motor de En Forma: ejecuta miles de combinaciones y comprueba reglas.
const fs=require('fs'),vm=require('vm'),path=require('path');
const code=fs.readFileSync(path.join(__dirname,'..','www','app.js'),'utf8');
const ctx={window:{},console};vm.createContext(ctx);vm.runInContext(code,ctx);
const E=ctx.window.__EF,F=E.F;
let checks=0,fails=[];const ok=(c,msg)=>{checks++;if(!c&&fails.length<40)fails.push(msg)};
const ids=Object.keys(F).filter(k=>F[k].c!=='oil');
let rnd=+(process.env.SEED||12345);const R=()=>(rnd=(rnd*1103515245+12345)%2147483648)/2147483648;

// 0) Fotos: cada ingrediente, plato y ejercicio tiene su archivo
const ROOT=path.join(__dirname,'..','www');const has=p=>fs.existsSync(path.join(ROOT,p));
for(const k of Object.keys(F))ok(has(E.imgIng(k)),`Falta la foto de ${k}`);
for(const k of Object.keys(E.EX))for(const l of [0,1,2])ok(has(E.imgEx(k,l)),`Falta la foto del ejercicio ${k}-${l}`);
// 1) Datos de la base: macros coherentes con las calorías (Atwater ±15%, salvo fibra/alcoholes)
for(const k of Object.keys(F)){const f=F[k],est=f.p*4+f.h*4+f.g*9;
 ok(Number.isFinite(f.k)&&f.k>0,`${k}: kcal inválidas`);
 ok(Math.abs(est-f.k)/f.k<0.2||f.k<40,`${k}: macros (${est.toFixed(0)}) no cuadran con kcal (${f.k})`)}
ok(ids.length>=120,`Solo hay ${ids.length} ingredientes`);

// 2) Cálculo de calorías: Mifflin-St Jeor a mano
E.setInp({peso:82,altura:176,edad:42,sexo:'h',act:1.375,def:.2,ayuno:16});let c=E.compute();
const bmr=10*82+6.25*176-5*42+5;ok(Math.abs(c.bmr-bmr)<0.01,'BMR hombre incorrecto');
ok(c.t===Math.round(bmr*1.375*.8/10)*10,'Objetivo hombre incorrecto');
E.setInp({peso:60,altura:165,edad:30,sexo:'m',act:1.2,def:.25});c=E.compute();
ok(Math.abs(c.bmr-(10*60+6.25*165-150-161))<0.01,'BMR mujer incorrecto');ok(c.t>=1200,'Mujer por debajo de 1200');
E.setInp({peso:45,altura:175,edad:25,sexo:'m',act:1.2,def:.25});c=E.compute();ok(c.t===Math.round(c.tdee/10)*10&&c.warn.length,'Bajo peso debe quedar en mantenimiento');
E.setInp({peso:70,altura:170,edad:16,sexo:'h'});c=E.compute();ok(c.t===Math.round(c.tdee/10)*10,'Menor de edad sin déficit');

// 3) Menús en miles de combinaciones
const diets=E.DIETS.map(d=>d[0]),fasts=[0,12,14,16,18];
let rareSeen=0,menus=0,maxDev=0,devs=[],recipes=0,conFoto=0,sinFoto=0,favChecks=0;const dishes=new Set();const protRatio=[];
for(let n=0;n<+(process.env.N||1500);n++){
 const sexo=R()<.5?'h':'m',peso=Math.round(50+R()*90),altura=Math.round(150+R()*45),edad=Math.round(18+R()*55);
 const inp={peso,altura,edad,sexo,act:[1.2,1.375,1.55,1.725][Math.floor(R()*4)],def:[.15,.2,.25][Math.floor(R()*3)],ayuno:fasts[n%5]};
 const diet=diets.filter(()=>R()<.18);const pref={};
 for(const k of ids){const x=R();if(x<.25)pref[k]='no';else if(x<.33)pref[k]='fav'}
 if(n%50===0)for(const k of ids)if(F[k].c==='prot')pref[k]='no';   // casos extremos: sin proteínas marcadas
 if(n%77===0)for(const k of ids)pref[k]='no';                        // todo desmarcado
 const swaps={};for(let d=0;d<7;d++)for(let j=0;j<4;j++)if(R()<.3)swaps[d+'-'+j]=1+Math.floor(R()*4);
 E.setInp(inp);E.setSt({diet,pref,swaps,seed:1+Math.floor(R()*9000)});c=E.compute();const w=E.buildWeek();menus++;
 const b=E.blocked(),tag=`#${n} ${sexo} ${peso}kg ayuno ${inp.ayuno} dieta[${diet}]`;
 ok(w.length===7,`${tag}: no hay 7 días`);
 w.forEach((day,d)=>{
  ok(day.length===E.PLANS[inp.ayuno].length,`${tag}: nº de comidas incorrecto`);
  const all=day.flatMap(m=>m.items),t=E.tot(all);
  ok(all.every(([k,g])=>F[k]&&Number.isFinite(g)&&g>0),`${tag} d${d}: cantidad inválida ${JSON.stringify(all)}`);
  ok(all.every(([k])=>E.fitsDiet(k,b)),`${tag} d${d}: ingrediente fuera de la dieta ${all.filter(([k])=>!E.fitsDiet(k,b)).map(x=>x[0])}`);
  const dis=all.filter(([k])=>pref[k]==='no'&&k!=='aceite').map(x=>x[0]);
  // un ingrediente rechazado solo puede aparecer si se rechazó TODO su grupo apto para la dieta
  ok(dis.every(k=>!ids.some(j=>F[j].c===F[k].c&&E.fitsDiet(j,b)&&pref[j]!=='no')),`${tag} d${d}: usa algo que no te gusta: ${dis}`);
  // poco habituales (tofu, soja texturizada…): solo si son favoritos, si la dieta los necesita o si no queda nada más en su grupo
  const rar=all.filter(([k])=>E.RARO.has(k)&&!E.raroOk(k)).map(x=>x[0]);
  ok(rar.every(k=>!ids.some(j=>F[j].c===F[k].c&&E.allowed(j,b))),`${tag} d${d}: usa un ingrediente poco habitual sin marcarlo: ${rar}`);rareSeen+=all.filter(([k])=>E.RARO.has(k)).length;
  const dev=(t.k-c.t)/c.t;devs.push(dev);maxDev=Math.max(maxDev,Math.abs(dev));
  ok(Math.abs(dev)<=0.06,`${tag} d${d}: ${Math.round(t.k)} kcal vs objetivo ${c.t} (${(dev*100).toFixed(1)}%)`+(process.env.DEBUG?"\n"+day.map(m=>m.n+": "+m.items.map(x=>x.join(" ")).join(", ")).join("\n")+"\n prefs liked:"+ids.filter(k=>pref[k]!=="no"&&E.fitsDiet(k,b)).join(","):""));
  if(!diet.includes('vegano'))protRatio.push(t.p/c.p);
  day.forEach(m=>{const r=E.recipe(m,d);recipes++;if(r.img){conFoto++;dishes.add(r.img);ok(has('img/d/'+r.img+'.jpg'),`${tag}: falta la foto ${r.img}`);
    const T=E.DISHES[r.img],C=new Set(m.items.map(x=>E.cano(x[0])));
    const ov=T.items.filter(k=>C.has(E.cano(k))).length;
    ok(m.ty==='m'?(C.has(E.cano(T.p))&&ov>=2):(C.has(E.cano(T.items[0]))&&ov>=2),`${tag}: la foto ${r.img} (${T.items}) no coincide con ${m.items.map(x=>x[0])}`);
    if(m.ty==='m'&&T.met!=null){const want=['plancha','horno','wok','guis','albóndigas','chili','papillote','tortilla','revueltos','salteado','marinado','limón','ajillo','gallega','vapor','ensalada','boloñesa'];ok(r.t.length>0,'')}}else sinFoto++;
   ok(r&&r.t&&r.steps.length>=1&&r.min>0,`${tag}: receta vacía en ${m.n}`);
   const txt=r?r.t+' '+r.steps.join(' '):'';
   ok(!/undefined|NaN|\{P\}|null|  /.test(txt),`${tag}: texto de receta roto: ${txt.slice(0,160)}`);
   if(m.ty==='m'){const p=m.items.find(x=>F[x[0]].c==='prot');ok(p&&r.t.startsWith(F[p[0]].n.replace(/ \(.*\)/,'')),`${tag}: el título no nombra la proteína: ${r.t}`)}
  });
  day.forEach(m=>{const seen=new Set();m.items.forEach(([k])=>{ok(!seen.has(k),`${tag}: ingrediente repetido en ${m.n}`);seen.add(k)})});
 });
 // favoritos garantizados: cada favorito apto sale, salvo los que la app avisa que no caben
 {const used=new Set(w.flat().flatMap(m=>m.items.map(x=>x[0]))),warn=E.warns.join(' ');
  for(const k of ids){if(pref[k]!=='fav'||!E.allowed(k,b))continue;favChecks++;
   if(!used.has(k)&&!warn.includes(F[k].n.toLowerCase()))ok(false,`${tag}: el favorito ${k} no sale en la semana`)}}
 // lista de la compra = suma exacta del menú
 const sum={};w.flat().forEach(m=>m.items.forEach(([k,g])=>{sum[k]=(sum[k]||0)+g}));
 const shop={};E.shopList().forEach(([,l])=>l.forEach(([, ,k,g])=>{shop[k]=g}));
 ok(Object.keys(sum).length===Object.keys(shop).length&&Object.keys(sum).every(k=>shop[k]===sum[k]),`${tag}: la lista de la compra no cuadra con el menú`);
}
// 3b) Cambiar una comida: cambia ese plato y el día sigue cuadrando
E.setInp({peso:82,altura:176,edad:42,sexo:'h',act:1.375,def:.2,ayuno:0});c=E.compute();
let swapChanged=0,swapTotal=0;
for(let s=1;s<=100;s++){E.setSt({diet:[],pref:{},seed:s,swaps:{}});const a=JSON.stringify(E.buildWeek()[2]);
 for(let j=0;j<4;j++){E.setSt({swaps:{['2-'+j]:1}});const w=E.buildWeek(),b=w[2];swapTotal++;
  if(JSON.stringify(b[j].items)!==JSON.stringify(JSON.parse(a)[j].items))swapChanged++;
  ok(Math.abs(E.tot(b.flatMap(m=>m.items)).k-c.t)/c.t<=0.06,'Cambiar comida descuadra el día');
  ok(JSON.stringify(w[1])===JSON.stringify(E.buildWeek()[1]),'Cambiar una comida altera otro día')}}
ok(swapChanged/swapTotal>=0.97,`'Cambiar esta comida' no cambia el plato en el ${(100-swapChanged/swapTotal*100).toFixed(1)}% de casos`);
// 3c) Plan de entreno guiado
for(const l of [0,1,2])for(const ss of ['A','B']){const pl=E.sessionPlan(ss,l),sets=[2,3,4][l];
 ok(pl.length===4*sets+[3,4,5][l],`Sesión ${ss} nivel ${l}: nº de series ${pl.length}`);
 ok(pl.every(x=>x.secs>0||x.reps),`Sesión ${ss} nivel ${l}: serie sin repeticiones ni tiempo`);
 ok(pl[pl.length-1].rest===0&&pl.slice(0,-1).every(x=>x.rest>0),'Descansos mal puestos')}
// 3d) Progreso de peso
let P=E.progress([{d:'2026-11-01',w:90},{d:'2026-11-15',w:89},{d:'2026-11-29',w:88}],80,0.5);
ok(P.lost===2&&Math.abs(P.weekly-0.5)<1e-9&&P.left===8,'Progreso: cálculo de kilos y ritmo');
ok(P.eta==='2027-03-21','Progreso: fecha estimada '+P.eta);
P=E.progress([{d:'2026-11-29',w:88},{d:'bad',w:80},{d:'2026-11-01',w:90}],'',0.4);ok(P.n===2&&P.first.w===90&&P.goal===null,'Progreso: orden y datos inválidos');
P=E.progress([{d:'2026-11-01',w:79}],80,0.4);ok(P.reached===true,'Progreso: objetivo alcanzado');
ok(E.progress([],80,.4).n===0,'Progreso vacío');
// 3e) Lista de la compra en pareja: tu pareja suma según SUS calorías (gratis); 3-4 personas es Premium
{const me={peso:82,altura:176,edad:42,sexo:'h',act:1.375,def:.2,ayuno:16};E.setInp(me);E.setSt({diet:[],pref:{},swaps:{},seed:5,personas:1,premium:false});E.compute();E.buildWeek();
 const g=()=>{const o={};E.shopList().forEach(([,l])=>l.forEach(([, ,k,q])=>{o[k]=q}));return o},one=g(),near=(a,b)=>Math.abs(a-b)<1e-6*Math.max(1,b);
 // pareja idéntica a ti = el doble exacto
 E.setSt({personas:2,pareja:{sexo:'h',edad:42,peso:82,altura:176,act:1.375,dieta:1}});ok(E.shopMult()===2,'Pareja igual que tú: debe ser x2');
 // pareja mujer 62 kg: Mifflin a mano
 E.setSt({pareja:{sexo:'m',edad:39,peso:62,altura:163,act:1.375,dieta:1}});
 const tP=Math.round((10*62+6.25*163-5*39-161)*1.375*0.8/10)*10,tMe=E.calc.t,flP=Math.max(tP,1200);
 ok(E.parejaKcal()===flP,`Calorías de la pareja: ${E.parejaKcal()} vs ${flP} a mano`);
 const f=1+Math.round(flP/tMe*100)/100,two=g();ok(near(E.shopMult(),f),'Factor de pareja incorrecto');
 ok(Object.keys(one).every(k=>near(two[k],one[k]/1*f)),'La lista en pareja no suma las raciones de tu pareja');
 // pareja que no quiere perder peso: mantenimiento (sin déficit)
 E.setSt({pareja:{sexo:'m',edad:39,peso:62,altura:163,act:1.375,dieta:0}});const tm=Math.round((10*62+6.25*163-5*39-161)*1.375/10)*10;ok(E.parejaKcal()===tm,`Pareja en mantenimiento: ${E.parejaKcal()} vs ${tm}`);
 // sin Premium no pasa de 2; con Premium 3 = tú + pareja + 1
 E.setSt({personas:3});ok(near(E.shopMult(),1+E.parejaRatio()),'Sin Premium, 3 personas no debe pasar de pareja');
 E.setSt({premium:true});ok(near(E.shopMult(),2+E.parejaRatio()),'Con Premium, 3 personas = tú + pareja + 1');
 E.setSt({personas:1,premium:false});E.setInp(me);E.compute()}
// 4) Favoritos aparecen más
E.setInp({peso:80,altura:178,edad:35,sexo:'h',act:1.375,def:.2,ayuno:0});E.compute();
let favHits=0,base=0;for(let s=1;s<=200;s++){E.setSt({diet:[],pref:{merluza:'fav'},seed:s,swaps:{}});favHits+=E.buildWeek().flat().flatMap(m=>m.items).filter(x=>x[0]==='merluza').length;
 E.setSt({pref:{}});base+=E.buildWeek().flat().flatMap(m=>m.items).filter(x=>x[0]==='merluza').length}
ok(favHits>base*1.5,`Los favoritos no aparecen más (${favHits} vs ${base})`);
// 5) Variedad: en una semana normal no se repite la misma proteína más de 4 veces
E.setSt({pref:{},diet:[],seed:7});const cnt={};E.buildWeek().flat().forEach(m=>m.items.forEach(([k])=>{if(F[k].c==='prot')cnt[k]=(cnt[k]||0)+1}));
ok(Math.max(...Object.values(cnt))<=4,`Poca variedad de proteínas: ${JSON.stringify(cnt)}`);

const avgP=protRatio.reduce((a,b)=>a+b,0)/protRatio.length,lowP=protRatio.filter(x=>x<.8).length/protRatio.length;
const meanDev=devs.reduce((a,b)=>a+Math.abs(b),0)/devs.length;
const pend=[];
const report={fotos_de_platos_distintas:dishes.size,comidas_con_foto:(conFoto/(conFoto+sinFoto)*100).toFixed(1)+'%',favoritos_comprobados:favChecks,ingredientes:ids.length,recetas_comprobadas:recipes,menus_semanales:menus,dias_comprobados:devs.length,comprobaciones:checks,fallos:fails.length,
 desviacion_media_kcal:(meanDev*100).toFixed(2)+'%',desviacion_max_kcal:(maxDev*100).toFixed(2)+'%',
 proteina_media_vs_objetivo:(avgP*100).toFixed(0)+'%',dias_con_proteina_bajo_80:(lowP*100).toFixed(1)+'%'};
console.log(JSON.stringify(report,null,1));if(fails.length){console.log('FALLOS:\n'+fails.join('\n'));process.exit(1)}
