{
/* ---------- Base de alimentos (valores medios por 100 g) ----------
   id|nombre|grupo|kcal|prot|hidr|grasa|etiquetas|extras
   etiquetas: m carne, ce cerdo, pe pescado, ma marisco, h huevo, an lácteo animal, l lactosa, gl gluten
   extras: uG:singular:plural (peso por unidad), pG (ración), rN (factor cocido/crudo), ml, bowl */
const RAW=`
pollo|Pechuga de pollo|prot|165|31|0|3.6|m|
contramuslo|Contramuslo de pollo sin piel|prot|177|24|0|9|m|
pavo|Pechuga de pavo|prot|135|29|0|1.5|m|
ternera|Filete de ternera magra|prot|170|26|0|7|m|
picada|Carne picada de ternera 5%|prot|137|21|0|5|m|
solomillo|Solomillo de cerdo|prot|143|26|0|4|m ce|
lomo|Lomo de cerdo|prot|155|27|0|5|m ce|
conejo|Conejo|prot|136|21|0|5.5|m|
cordero|Pierna de cordero magra|prot|190|24|0|10|m|
salmon|Salmón|prot|208|20|0|13|pe|
merluza|Merluza|prot|90|18|0|1.3|pe|
bacalao|Bacalao fresco|prot|82|18|0|0.7|pe|
lubina|Lubina|prot|97|18|0|2.5|pe|
dorada|Dorada|prot|100|20|0|2|pe|
sardinas|Sardinas|prot|208|25|0|11|pe|
caballa|Caballa|prot|205|19|0|14|pe|
atunf|Atún fresco|prot|144|23|0|5|pe|
emperador|Emperador|prot|121|20|0|4|pe|
atun|Atún al natural (lata)|prot|116|26|0|1|pe|
calamar|Calamar o sepia|prot|82|16|1|1.4|ma|
pulpo|Pulpo|prot|82|15|2|1|ma|
gambas|Gambas o langostinos|prot|99|24|0|0.3|ma|
mejillones|Mejillones|prot|86|12|4|2.2|ma|
huevos|Huevos|prot|143|13|1|10|h|u60:huevo:huevos
claras|Claras de huevo|prot|52|11|0.7|0.2|h|
tofu|Tofu firme|prot|144|15|3|8||
tempeh|Tempeh|prot|192|20|8|11||
seitan|Seitán|prot|120|21|4|2|gl|
sojat|Soja texturizada (hidratada)|prot|130|20|12|0.4||
arroz|Arroz blanco (cocido)|carb|130|2.7|28|0.3||r2.5
arrozi|Arroz integral (cocido)|carb|123|2.7|26|1||r2.5
pasta|Pasta (cocida)|carb|158|5.8|31|0.9|gl|r2.3
pastai|Pasta integral (cocida)|carb|150|6|30|1|gl|r2.3
pastasg|Pasta sin gluten (cocida)|carb|150|3|32|1||r2.3
cuscus|Cuscús (cocido)|carb|112|3.8|23|0.2|gl|r2.5
bulgur|Bulgur (cocido)|carb|83|3|19|0.2|gl|r2.5
quinoa|Quinoa (cocida)|carb|120|4.4|21|1.9||r2.7
sarraceno|Trigo sarraceno (cocido)|carb|92|3.4|20|0.6||r2.5
fideosarroz|Fideos de arroz (cocidos)|carb|108|1.8|24|0.2||r2.5
patata|Patata|carb|87|1.9|20|0.1||
boniato|Boniato|carb|90|2|21|0.1||
lentejas|Lentejas (cocidas)|carb|116|9|20|0.4||r2.5
garbanzos|Garbanzos (cocidos)|carb|164|9|27|2.6||r2.3
alubias|Alubias (cocidas)|carb|127|8.7|22|0.5||r2.5
guisantes|Guisantes|carb|81|5.4|14|0.4||
maiz|Maíz dulce|carb|86|3.3|19|1.4||
wrap|Tortilla integral de trigo (wrap)|carb|300|9|48|7|gl|u40:tortilla:tortillas
avena|Copos de avena|des|389|17|66|7|gl|bowl
muesli|Muesli sin azúcar|des|360|10|62|6|gl|bowl
pan|Pan integral|des|247|13|41|3.4|gl|u30:rebanada:rebanadas
centeno|Pan de centeno|des|259|8.5|48|3.3|gl|u30:rebanada:rebanadas
pansg|Pan sin gluten|des|250|4|45|5||u30:rebanada:rebanadas
tortitas|Tortitas de arroz|des|387|8|81|3||u8:tortita:tortitas
pavol|Pavo en lonchas|top|105|21|1.5|1.5|m|
jamon|Jamón serrano sin grasa visible|top|200|31|0|8|m ce|
salmonah|Salmón ahumado|top|117|18|0|4.3|pe|
burgos|Queso fresco tipo Burgos 0%|top|70|11|4|0.5|an l|
aguacate|Aguacate|top|160|2|9|15||
hummus|Hummus|top|166|8|14|10||
brocoli|Brócoli|veg|34|2.8|7|0.4||
espinacas|Espinacas|veg|23|2.9|3.6|0.4||
calabacin|Calabacín|veg|17|1.2|3.1|0.3||
berenjena|Berenjena|veg|25|1|6|0.2||
tomate|Tomate|veg|18|0.9|3.9|0.2||
pimientor|Pimiento rojo|veg|31|1|6|0.3||
pimientov|Pimiento verde|veg|20|0.9|4.6|0.2||
cebolla|Cebolla|veg|40|1.1|9|0.1||
zanahoria|Zanahoria|veg|41|0.9|10|0.2||
judias|Judías verdes|veg|31|1.8|7|0.2||
champi|Champiñones|veg|22|3.1|3.3|0.3||
setas|Setas variadas|veg|33|3.3|6|0.4||
coliflor|Coliflor|veg|25|1.9|5|0.3||
alcachofa|Alcachofas|veg|47|3.3|5.9|0.2||
esparragos|Espárragos verdes|veg|20|2.2|3.9|0.1||
lechuga|Lechuga|veg|15|1.4|2.9|0.2||
rucula|Rúcula|veg|25|2.6|3.7|0.7||
pepino|Pepino|veg|15|0.7|3.6|0.1||
repollo|Col o repollo|veg|25|1.3|6|0.1||
kale|Kale|veg|49|4.3|6|0.9||
puerro|Puerro|veg|61|1.5|14|0.3||
calabaza|Calabaza|veg|26|1|6.5|0.1||
coles|Coles de Bruselas|veg|43|3.4|5.5|0.3||
remolacha|Remolacha|veg|43|1.6|10|0.2||
acelgas|Acelgas|veg|19|1.8|3.7|0.2||
platano|Plátano|fru|89|1.1|23|0.3||u120:plátano:plátanos
manzana|Manzana|fru|52|0.3|14|0.2||u180:manzana:manzanas
pera|Pera|fru|57|0.4|15|0.1||u170:pera:peras
naranja|Naranja|fru|47|0.9|12|0.1||u180:naranja:naranjas
mandarina|Mandarina|fru|53|0.8|13|0.3||u80:mandarina:mandarinas p160
kiwi|Kiwi|fru|61|1.1|15|0.5||u80:kiwi:kiwis p160
melocoton|Melocotón|fru|39|0.9|10|0.3||u150:melocotón:melocotones
ciruelas|Ciruelas|fru|46|0.7|11|0.3||u60:ciruela:ciruelas p120
higos|Higos|fru|74|0.8|19|0.3||u50:higo:higos p100
fresas|Fresas|fru|32|0.7|8|0.3||p200
arandanos|Arándanos|fru|57|0.7|14|0.3||p100
frambuesas|Frambuesas|fru|52|1.2|12|0.7||p125
pina|Piña|fru|50|0.5|13|0.1||p150
mango|Mango|fru|60|0.8|15|0.4||p150
melon|Melón|fru|34|0.8|8|0.2||p250
sandia|Sandía|fru|30|0.6|8|0.2||p300
uvas|Uvas|fru|69|0.7|18|0.2||p120
cerezas|Cerezas|fru|63|1.1|16|0.2||p120
granada|Granada|fru|83|1.7|19|1.2||p100
papaya|Papaya|fru|43|0.5|11|0.3||p150
yogur|Yogur natural|lac|61|3.5|4.7|3.3|an l|
griego|Yogur griego natural|lac|97|9|4|5|an l|
skyr|Skyr natural|lac|63|11|4|0.2|an l|
batido|Queso fresco batido 0%|lac|46|8|4|0.2|an l|
requeson|Requesón|lac|98|11|3.4|4.3|an l|
kefir|Kéfir natural|lac|60|3.5|4.5|3|an l|
yogsl|Yogur natural sin lactosa|lac|60|4|5|2.5|an|
leche|Leche semidesnatada|lac|46|3.3|4.8|1.6|an l|ml
lechesl|Leche semidesnatada sin lactosa|lac|46|3.3|4.8|1.6|an|ml
soja|Bebida de soja sin azúcar|lac|33|3|0.5|1.8||ml
bavena|Bebida de avena sin azúcar|lac|45|0.5|7|1.5|gl|ml
yogsoja|Yogur de soja natural|lac|50|4|2|2.5||
nueces|Nueces|nut|654|15|14|65||
almendras|Almendras|nut|579|21|22|50||
avellanas|Avellanas|nut|628|15|17|61||
anacardos|Anacardos|nut|553|18|30|44||
pistachos|Pistachos|nut|560|20|28|45||
cacahuete|Crema de cacahuete 100%|nut|588|25|20|50||
chia|Semillas de chía|nut|486|17|42|31||
chocolate|Chocolate negro 85%|nut|580|12|20|46||
aceite|Aceite de oliva virgen extra|oil|884|0|0|100||ml`;
const F={};
RAW.trim().split('\n').forEach(l=>{const [id,n,c,k,p,h,g,t,x]=l.split('|');const o={n,c,k:+k,p:+p,h:+h,g:+g,t:t?t.split(' ').filter(Boolean):[]};
 (x||'').split(' ').filter(Boolean).forEach(e=>{if(e[0]==='u'){const[a,b,cc]=e.slice(1).split(':');o.u=+a;o.s=b;o.pl=cc}else if(e[0]==='p')o.por=+e.slice(1);else if(e[0]==='r')o.r=+e.slice(1);else if(e==='ml')o.ml=1;else if(e==='bowl')o.bowl=1});F[id]=o});
const CATS=[['prot','Carnes, pescados y proteínas'],['carb','Hidratos para comidas y cenas'],['des','Cereales y panes de desayuno'],['top','Para las tostadas'],['veg','Verduras y hortalizas'],['fru','Frutas'],['lac','Lácteos y bebidas vegetales'],['nut','Frutos secos y extras']];
const DIETS=[['vegetariano','Vegetariano',['m','pe','ma']],['vegano','Vegano',['m','pe','ma','h','an']],['singluten','Sin gluten',['gl']],['sinlactosa','Sin lactosa',['l']],['sinpescado','Sin pescado ni marisco',['pe','ma']],['sincerdo','Sin cerdo',['ce']]];
const TOPG={huevos:120,pavol:60,jamon:40,salmonah:60,burgos:80,aguacate:60,hummus:50};
const DAYS=['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'];
const PLANS={0:[['Desayuno','08:00',.25,'b'],['Comida','14:00',.35,'m'],['Merienda','17:30',.1,'s'],['Cena','21:00',.3,'m']],
12:[['Desayuno','08:00',.25,'b'],['Comida','13:30',.35,'m'],['Merienda','17:00',.1,'s'],['Cena','19:45',.3,'m']],
14:[['Desayuno','10:00',.3,'b'],['Comida','14:00',.4,'m'],['Cena','19:30',.3,'m']],
16:[['Comida (rompe ayuno)','12:00',.42,'m'],['Merienda','16:00',.15,'s'],['Cena','19:30',.43,'m']],
18:[['Comida (rompe ayuno)','13:00',.5,'m'],['Cena','18:30',.5,'m']]};

const hasDOM=typeof document!=='undefined'&&document.getElementById('perfil');
const $=id=>document.getElementById(id);
const IDS=['peso','altura','edad','sexo','act','def','ayuno','nivel'];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));const r10=x=>Math.round(x/10)*10;const r5=x=>Math.round(x/5)*5;
const kc=(id,g)=>F[id].k*g/100;
const fmt=n=>Math.round(n).toLocaleString('es-ES');

let st={pref:{},diet:[],seed:1,day:0,dias:3,tab:'menu',swaps:{},log:[],goal:'',done:[],premium:false,personas:1,pareja:{sexo:'m',edad:40,peso:65,altura:165,act:1.375,dieta:1},favs:[],retos:{},tema:'sol',avisos:{ayuno:false,peso:false,entreno:false,hora:'19:00'}};
let inp={peso:82,altura:176,edad:42,sexo:'h',act:1.375,def:.2,ayuno:16,nivel:0};
let calc={},week=[],warns=[];

/* ---------- Reglas de gustos y dietas ---------- */
const blocked=()=>new Set(st.diet.flatMap(d=>(DIETS.find(x=>x[0]===d)||[0,0,[]])[2]));
const fitsDiet=(k,b=blocked())=>!F[k].t.some(t=>b.has(t));
/* Ingredientes poco habituales: se pueden elegir, pero solo entran en el menú si los marcas como favoritos o si tu dieta los necesita */
const RARO=new Set('tofu tempeh seitan sojat quinoa bulgur sarraceno fideosarroz kale papaya kefir chia yogsoja soja bavena pastasg pansg yogsl lechesl'.split(' '));
const NEED={vegetariano:'tofu tempeh seitan sojat',vegano:'tofu tempeh seitan sojat soja bavena yogsoja',singluten:'pastasg pansg',sinlactosa:'yogsl lechesl'};
const raroOk=k=>!RARO.has(k)||st.pref[k]==='fav'||st.diet.some(d=>(NEED[d]||'').split(' ').includes(k));
const allowed=(k,b=blocked())=>fitsDiet(k,b)&&st.pref[k]!=='no'&&raroOk(k);
function shuffle(arr,seed){const a=[...arr];let s=(seed*7919)%233280;for(let i=a.length-1;i>0;i--){s=(s*9301+49297)%233280;const j=Math.floor(s/233280*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function pool(cat,seed,b,filter=()=>true,label,fb=true){
 let l=Object.keys(F).filter(k=>F[k].c===cat&&filter(k)&&allowed(k,b));
 if(!l.length&&fb){const base=Object.keys(F).filter(k=>F[k].c===cat&&filter(k)&&fitsDiet(k,b)),nr=base.filter(k=>st.pref[k]!=='no');l=nr.length?nr:base;if(l.length&&label)warns.push(`Has quitado ${label}; usamos los que encajan con tu dieta.`)}
 const fav=l.filter(k=>st.pref[k]==='fav');return shuffle(l.concat(fav,fav),seed+cat.length*31);
}
const pick=(a,i)=>a[((i%a.length)+a.length)%a.length];
const por=k=>F[k].por||F[k].u||125;

/* ---------- Cálculo de calorías ---------- */
function compute(o){const I=o||inp;
 const num=v=>parseFloat(String(v).replace(',','.')),w=cl(num(I.peso)||70,30,300),h=cl(num(I.altura)||170,120,230),a=cl(num(I.edad)||30,10,100),m=I.sexo==='h',act=+I.act,pct=+I.def,hm=h/100,bmi=w/(hm*hm);
 const bmr=10*w+6.25*h-5*a+(m?5:-161),tdee=bmr*act;let t=r10(tdee*(1-pct));const warn=[],floor=m?1500:1200;
 if(a<18){t=r10(tdee);warn.push('Eres menor de 18: no aplicamos déficit ni recomendamos ayuno. Habla con tu médico antes de cambiar la dieta.')}
 else if(bmi<18.5){t=r10(tdee);warn.push('Tu IMC está por debajo de 18,5: no aplicamos déficit. El plan queda en mantenimiento.')}
 else if(t<floor){t=floor;warn.push(`Subido al mínimo seguro de ${floor} kcal. Por debajo cuesta cubrir nutrientes.`)}
 const ref=bmi>25?25*hm*hm:w,p=Math.round(1.8*ref),g=Math.round(t*.28/9),c=Math.max(50,Math.round((t-p*4-g*9)/4));
 const r={w,h,a,m,bmi,bmr,tdee,t,p,g,c,warn,loss:Math.max(0,(tdee-t)*7/7700)};if(!o)calc=r;return r;
}

/* ---------- Constructores de comidas ---------- */
function unitFill(k,rem,lo,hi){const u=F[k].u;return cl(Math.round(rem/kc(k,u)),lo,hi)*u}
const DHAVE=new Set('1-1 1-10 1-11 1-12 1-13 1-14 1-15 1-16 1-2 1-3 1-4 1-5 1-6 1-7 1-8 1-9 2-1 2-10 2-11 2-12 2-13 2-14 2-15 2-16 2-2 2-3 2-4 2-5 2-6 2-7 2-8 2-9 5-1-1 5-1-10 5-1-11 5-1-12 5-1-13 5-1-14 5-1-15 5-1-16 5-1-2 5-1-3 5-1-4 5-1-5 5-1-6 5-1-7 5-1-8 5-1-9 5-2-1 5-2-10 5-2-11 5-2-12 5-2-13 5-2-14 5-2-15 5-2-16 5-2-2 5-2-3 5-2-4 5-2-5 5-2-6 5-2-7 5-2-8 5-2-9 5-3-1 5-3-10 5-3-11 5-3-12 5-3-13 5-3-14 5-3-15 5-3-16 5-3-2 5-3-3 5-3-4 5-3-5 5-3-6 5-3-7 5-3-8 5-3-9'.split(' '));
/* ---------- Catálogo de platos con foto: cada foto sabe qué ingredientes tiene ---------- */
const DRAW=`1-1|m|0|pollo arroz brocoli
1-2|m|1|pollo patata pimientor
1-3|m|2|pollo fideosarroz pimientor calabacin zanahoria
1-4|m|0|ternera boniato lechuga tomate
1-5|m|1|ternera patata tomate
1-6|m|0|picada arroz tomate
1-7|m|1|picada alubias tomate pimientor
1-8|m|0|merluza patata judias
1-9|m|1|bacalao quinoa calabacin pimientor
1-10|m|0|salmon esparragos
1-11|m|1|sardinas tomate
1-12|m|0|atun garbanzos tomate pepino
1-13|m|0|gambas pasta
1-14|m|0|pulpo patata
1-15|m|0|mejillones
1-16|m|0|huevos calabacin pan
2-1|m|1|huevos champi tomate rucula pan
2-2|m|0|tofu arroz brocoli pimientor zanahoria
2-3|m|1|tofu boniato rucula tomate
2-4|m|0|sojat pasta tomate rucula
2-5|m|0|seitan cuscus pimientor pimientov lechuga
2-6|m|0|tempeh quinoa kale tomate
2-8|m|0|pollo wrap lechuga tomate
5-1-1|m|1|contramuslo patata
5-1-2|m|0|pavo arroz brocoli
5-1-3|m|0|solomillo boniato lechuga tomate
5-1-4|m|1|lomo patata tomate
5-1-5|m|0|conejo lechuga tomate
5-1-6|m|1|conejo tomate pimientor
5-1-7|m|0|cordero patata
5-1-8|m|1|cordero tomate
5-1-9|m|0|lubina judias
5-1-10|m|1|dorada calabacin
5-1-11|m|1|caballa tomate cebolla
5-1-12|m|0|caballa patata
5-1-13|m|1|atunf quinoa
5-1-14|m|0|atunf pimientor pimientov
5-1-15|m|1|emperador esparragos
5-1-16|m|0|emperador
5-2-1|m|0|calamar arroz
5-2-2|m|0|claras espinacas tomate
5-2-3|m|1|claras champi lechuga tomate
5-2-4|m|1|merluza patata brocoli
5-2-5|m|0|bacalao pimientor calabacin zanahoria
5-2-6|m|1|salmon brocoli
5-2-7|m|0|sardinas lechuga tomate rucula
5-2-8|m|1|tempeh boniato lechuga
5-2-9|m|1|seitan pimientor calabacin brocoli
5-2-10|m|1|lubina lechuga tomate
5-2-11|m|2|dorada patata
5-2-12|m|1|pavo calabacin pimientor berenjena brocoli
5-2-13|m|2|pavo arroz pimientor pimientov
5-2-14|m|0|contramuslo quinoa rucula tomate
5-2-15|m|2|contramuslo fideosarroz pimientor zanahoria
5-2-16|m|1|solomillo patata tomate
7-1-1|m|0|mejillones patata
7-1-2|m|0|mejillones arroz
7-1-3|m|0|mejillones pasta tomate
7-1-4|m|0|mejillones garbanzos pimientor
7-1-5|m|0|calamar patata lechuga tomate
7-1-6|m|0|calamar garbanzos espinacas
7-1-7|m|0|calamar quinoa pimientor
7-1-8|m|0|pulpo boniato
7-1-9|m|0|pulpo garbanzos
7-1-10|m|0|gambas arroz guisantes
7-1-11|m|0|gambas garbanzos espinacas
7-1-12|m|0|gambas fideosarroz pimientor calabacin
7-1-13|m|1|emperador patata tomate
7-1-14|m|1|dorada lechuga tomate
7-1-15|m|0|caballa pimientor
7-1-16|m|1|atunf arroz brocoli
7-2-1|m|1|cordero patata zanahoria
7-2-2|m|0|cordero lechuga tomate
7-2-3|m|0|lomo patata pimientor
7-2-4|m|0|lomo arroz brocoli
7-2-5|m|0|sojat arroz tomate
7-2-6|m|0|salmon patata brocoli
7-2-7|m|2|lubina patata
7-2-8|m|1|merluza arroz guisantes
7-2-9|m|0|ternera arroz pimientor
7-2-10|m|0|conejo patata
7-2-11|m|0|tempeh arroz brocoli
7-2-12|m|0|picada patata tomate
7-2-13|m|1|sardinas patata
7-2-14|m|1|bacalao garbanzos espinacas
7-2-15|m|0|pollo pasta tomate
7-2-16|m|0|huevos patata pimientor
2-9|b||avena griego fresas
2-10|b||muesli leche platano
2-11|b||pan tomate pavol
2-12|b||pan aguacate huevos
2-13|b||centeno salmonah
5-3-1|b||pan tomate burgos
5-3-2|b||pan hummus tomate
5-3-3|b||tortitas pavol
5-3-4|b||tortitas aguacate
5-3-5|b||pan tomate jamon
5-3-6|b||pan huevos
5-3-7|b||tortitas salmonah
5-3-8|b||tortitas burgos tomate
5-3-9|b||avena skyr kiwi
5-3-10|b||muesli batido frambuesas
5-3-11|b||avena soja platano
2-14|s||griego frambuesas arandanos fresas nueces
2-15|s||manzana almendras
5-3-12|s||kefir fresas frambuesas arandanos
5-3-13|s||yogsoja fresas kiwi mango
5-3-14|s||pera nueces
5-3-15|s||mandarina pistachos
5-3-16|s||yogur chocolate`;
const DISHES={};DRAW.split('\n').forEach(l=>{const[id,t,met,its]=l.split('|');if(typeof DHAVE!=='undefined'&&!DHAVE.has(id))return;const items=its.split(' ');
 DISHES[id]={id,t,met:met===''?null:+met,items,p:t==='m'?items[0]:null,c:items.find(k=>F[k].c==='carb')||null,v:items.filter(k=>F[k].c==='veg')}});
/* Equivalentes que en la foto se ven iguales (panes, yogures blancos, leches) */
const EQ={pan:'PAN',centeno:'PAN',pansg:'PAN',yogur:'YOG',griego:'YOG',skyr:'YOG',batido:'YOG',yogsl:'YOG',leche:'MILK',lechesl:'MILK',soja:'MILK',bavena:'MILK'};
const cano=k=>EQ[k]||k;
/* Foto de una comida: solo si coinciden al menos 2 ingredientes principales (en comidas: la proteína y otro) */
function photoFor(m){const ks=m.items.map(x=>x[0]).filter(k=>k!=='aceite'),C=new Set(ks.map(cano));let best=null,bs=0;
 for(const t of Object.values(DISHES)){if((m.ty==='m')!==(t.t==='m'))continue;
  let sc;if(t.t==='m'){if(!C.has(cano(t.p)))continue;const ov=t.items.slice(1).filter(k=>C.has(cano(k))).length;if(ov<1)continue;sc=1+ov}
  else{if(!C.has(cano(t.items[0])))continue;const ov=t.items.filter(k=>C.has(cano(k))).length;if(ov<2)continue;sc=ov}
  sc+=(t.id===m.dish?1.5:0)+(t.met!=null&&t.met===m.met?.5:0);if(sc>bs){bs=sc;best=t.id}}
 return best}
/* Resuelve los ingredientes de una foto según tus gustos (permite equivalentes que se ven iguales) */
function resolveT(t,prefer=[]){return t.items.map(k=>{if(EQ[k]){const pf=prefer.find(x=>x&&EQ[x]===EQ[k]&&allowed(x));if(pf)return pf}if(allowed(k))return k;if(!EQ[k])return null;
 const alts=Object.keys(F).filter(x=>EQ[x]===EQ[k]&&allowed(x));return alts.find(x=>prefer.includes(x))||alts[0]||null})}

function mainMeal(T,Pt,d,i,S,o,mu){
 const pid=mu.prot[i]||pick(S.P,d*2+i+o*3),pr=F[pid];let pg;
 if(pid==='huevos')pg=cl(Math.round(Pt/(pr.p/100)/60),2,4)*60;
 else if(pid==='claras')pg=cl(r10(Pt/(pr.p/100)),150,350);
 else pg=cl(r10(Pt/(pr.p/100)),100,260);
 const rc=mu.carb[i]||pick(S.C,d*2+i+o*5),mv=mu.veg.slice(i*2,i*2+2);
 const cands=Object.values(DISHES).filter(t=>t.t==='m'&&t.p===pid&&((t.c&&allowed(t.c))||t.v.some(k=>allowed(k))));
 let tpl=null;if(cands.length){const sc=t=>(t.c===rc?3:0)+t.v.filter(k=>mv.includes(k)).length*2+(t.c&&allowed(t.c)?1:0)+t.v.filter(k=>allowed(k)).length*.5;
  const mx=Math.max(...cands.map(sc)),top=cands.filter(t=>sc(t)===mx);tpl=top[(d+i+o)%top.length]}
 const cid=mu.carb[i]||(tpl&&tpl.c&&allowed(tpl.c)?tpl.c:rc);
 const vs=[];for(const k of mv)if(!vs.includes(k))vs.push(k);
 if(tpl)for(const k of tpl.v)if(allowed(k)&&!vs.includes(k))vs.push(k);
 for(let j=0;vs.length<2&&j<S.V.length;j++){const k=pick(S.V,(d*2+i)*2+o*2+j);if(!vs.includes(k))vs.push(k)}
 const v=vs.slice(0,2),it=[[pid,pg]];
 if(v.length>1)it.push([v[0],150],[v[1],100]);else if(v.length)it.push([v[0],250]);
 it.push(['aceite',T<450?5:10]);
 const used=it.reduce((s,[k,g])=>s+kc(k,g),0),rem=T-used;
 it.splice(1,0,[cid,F[cid].u?unitFill(cid,rem,1,3):cl(r10(rem/(F[cid].k/100)),50,480)]);
 return{items:it,dish:tpl?tpl.id:null,met:tpl?tpl.met:null};
}
const addMust=(it,k,g)=>{if(!k||it.some(x=>x[0]===k))return;const c=F[k].c,ix=it.findIndex(x=>F[x[0]].c===c&&c!=='des');if(ix>=0&&(c==='fru'||c==='lac'))it[ix]=[k,c==='fru'?por(k):it[ix][1]];else it.push([k,g])};
function breakfast(T,Pt,d,S,o,mu,j=0){
 const mDes=mu.des[0],mTop=mu.top[0],mFr=mu.fru[j],mLac=mu.lac[j],mNut=mu.nut[j],pref=[mDes,mTop,mFr,mLac,mNut].filter(Boolean);
 const cands=Object.values(DISHES).filter(t=>t.t==='b').map(t=>({t,r:resolveT(t,pref)})).filter(x=>x.r[0]&&x.r.filter(Boolean).length>=2&&(F[x.r[0]].bowl?true:true));
 let it=[],cb=null,dish=null;
 if(cands.length){const sc=x=>{const R=x.r.filter(Boolean);return(mDes&&R.includes(mDes)?10:0)+(mTop&&R.includes(mTop)?9:0)+(mTop&&!F[x.r[0]].bowl?5:0)+[mFr,mLac,mNut].filter(k=>k&&R.includes(k)).length*3};
  const mx=Math.max(...cands.map(sc)),top=cands.filter(x=>sc(x)===mx),ch=top[(d+o)%top.length];dish=ch.t.id;const bowl=!!F[ch.r[0]].bowl;
  for(const k of ch.r){if(!k||it.some(x=>x[0]===k))continue;const c=F[k].c;
   if(c==='des'){cb=k;it.push([k,0])}else if(c==='top'||k==='huevos')it.push([k,TOPG[k]||60]);else if(c==='veg')it.push([k,80]);
   else if(c==='lac')it.push([k,bowl?cl(r10(Pt*.7/Math.max(.03,F[k].p/100)),150,300):150]);else if(c==='fru')it.push([k,por(k)]);else if(c==='nut')it.push([k,k==='chia'?10:15])}}
 else{it=genBreakfast(T,Pt,d,S,o);cb=(it.find(x=>F[x[0]].c==='des')||[null])[0]}
 if(mDes&&!it.some(x=>x[0]===mDes)){if(cb){const ci=it.findIndex(x=>x[0]===cb);it[ci]=[mDes,0]}else it.unshift([mDes,0]);cb=mDes}
 if(mTop&&!it.some(x=>x[0]===mTop)&&cb&&!F[cb].bowl)it.push([mTop,TOPG[mTop]||60]);
 addMust(it,mFr,por(mFr||'manzana'));addMust(it,mLac,150);addMust(it,mNut,mNut==='chia'?10:15);
 if(cb){const used=it.reduce((s,[k,g])=>s+kc(k,g),0),ci=it.findIndex(x=>x[0]===cb),rem=T-used;
  it[ci][1]=F[cb].u?unitFill(cb,rem,F[cb].u<=10?2:1,F[cb].u<=10?8:4):cl(r10(rem/(F[cb].k/100)),30,100)}
 return{items:it,dish};
}
function snack(T,d,S,o,mu,j,mini){
 if(mini&&(mu.des[0]||mu.top[0]))return breakfast(T,8,d,S,o,mu,j);
 const mFr=mu.fru[j],mLac=mu.lac[j],mNut=mu.nut[j],pref=[mFr,mLac,mNut].filter(Boolean);
 const cands=Object.values(DISHES).filter(t=>t.t==='s').map(t=>({t,r:resolveT(t,pref)})).filter(x=>x.r[0]&&x.r.filter(Boolean).length>=2);
 let it=[],dish=null;
 if(cands.length){const sc=x=>[mFr,mLac,mNut].filter(k=>k&&x.r.includes(k)).length*3;const mx=Math.max(...cands.map(sc)),top=cands.filter(x=>sc(x)===mx),ch=top[(d+o)%top.length];dish=ch.t.id;
  const R=[...new Set(ch.r.filter(Boolean))],fr=R.filter(k=>F[k].c==='fru').slice(0,2);
  fr.forEach(k=>it.push([k,fr.length>1?Math.max(50,r10(por(k)/2)):por(k)]));
  const rem=()=>T-it.reduce((s,[k,g])=>s+kc(k,g),0);
  for(const k of R){if(F[k].c==='lac')it.push([k,cl(r10(Math.max(0,rem()-60)/(F[k].k/100)),100,250)])}
  for(const k of R){if(F[k].c==='nut')it.push([k,k==='chocolate'?cl(r5(rem()/(F[k].k/100)),10,20):cl(r5(rem()/(F[k].k/100)),10,30)])}}
 else it=genSnack(T,d,S,o);
 addMust(it,mFr,por(mFr||'manzana'));addMust(it,mLac,150);addMust(it,mNut,10);
 return{items:it,dish};
}
/* Generadores libres (si ninguna foto encaja con tus gustos) */
function genBreakfast(T,Pt,d0,S,o=0){const d=d0+o*3;
 const canBowl=S.D.length&&S.BC.length,canToast=S.TC.length&&S.TOP.length;
 const mode=d%2===0?(canBowl?'bowl':canToast?'toast':'x'):(canToast?'toast':canBowl?'bowl':'x');
 const fr=pick(S.Fr,d*2),it=[];
 if(mode==='bowl'){const dl=pick(S.D,d*2);it.push([dl,cl(r10(Pt*.7/Math.max(.03,F[dl].p/100)),150,300)],[pick(S.BC,d),0],[fr,por(fr)])}
 else if(mode==='toast'){const tp=pick(S.TOP,d);it.push([pick(S.TC,d),0],[tp,TOPG[tp]||60]);if(allowed('tomate'))it.push(['tomate',80]);it.push([fr,por(fr)])}
 else{it.push([fr,por(fr)]);if(S.D.length)it.push([pick(S.D,d),200]);else if(S.NS.length)it.push([pick(S.NS,d),20])}
 return it}
function genSnack(T,d0,S,o=0){const d=d0+o*3;
 const fr=pick(S.Fr,d*2+1),fg=por(fr),useD=S.D.length&&(d%2===0||!S.NS.length);
 if(useD){const dl=pick(S.D,d*2+1);return[[dl,cl(r10((T-kc(fr,fg))/(F[dl].k/100)),100,250)],[fr,fg]]}
 if(S.NS.length){const n=pick(S.NS,d);return[[fr,fg],[n,cl(r5((T-kc(fr,fg))/(F[n].k/100)),10,30)]]}
 return[[fr,fg]]}
/* Ajuste fino: corrige el total del día moviendo las raciones de hidratos y, si hace falta, proteína o extras */
const tot=items=>items.reduce((a,[k,g])=>{const f=F[k];a.k+=f.k*g/100;a.p+=f.p*g/100;a.c+=f.h*g/100;a.g+=f.g*g/100;return a},{k:0,p:0,c:0,g:0});
function balance(meals,T,S){
 const flat=()=>meals.flatMap(m=>m.items);
 for(let it=0;it<4;it++){
  const diff=T-tot(flat()).k;if(Math.abs(diff)<=T*.03)break;
  const adj=meals.flatMap(m=>m.items.filter(x=>F[x[0]].c==='carb'||F[x[0]].c==='des'));if(!adj.length)break;
  const share=diff/adj.length;
  adj.forEach(x=>{const f=F[x[0]];if(f.u){const lo=f.u<=10?2:1,hi=f.u<=10?8:(f.c==='carb'?3:4);x[1]=cl(Math.round((x[1]+share/(f.k/100))/f.u),lo,hi)*f.u}
   else{const lo=f.c==='des'?30:50,hi=f.c==='des'?100:480;x[1]=cl(r10(x[1]+share/(f.k/100)),lo,hi)}});
 }
 let diff=()=>T-tot(flat()).k;
 if(diff()<-T*.04){meals.forEach(m=>m.items.forEach(x=>{const f=F[x[0]];if(f.c==='prot'&&!f.u){x[1]=Math.max(100,r10(x[1]+diff()/2/(f.k/100)))}}))}
 if(diff()<-T*.04){meals.forEach(m=>m.items.forEach(x=>{if(F[x[0]].c==='nut')x[1]=10}))}
 const mains=meals.filter(m=>m.ty==='m'),last=mains[mains.length-1]||meals[meals.length-1],first=meals[0];
 const add=(m,k,g)=>{const e=m.items.find(x=>x[0]===k);if(e)e[1]+=g;else m.items.push([k,g])};
 const steps=[
  ()=>mains.forEach(m=>m.items.forEach(x=>{if(x[0]==='aceite')x[1]=15})),
  ()=>{const n=S.NS[0];if(n)add(last,n,cl(r5(diff()/(F[n].k/100)),10,40))},
  ()=>{const fr=S.Fr.find(k=>!first.items.some(x=>x[0]===k))||S.Fr[0];add(first,fr,por(fr))},
  ()=>{const p=S.TC[0];if(p&&mains[0])add(mains[0],p,cl(Math.round(diff()/kc(p,F[p].u)),1,3)*F[p].u)},
  ()=>{const dl=S.D[0];if(dl)add(last,dl,cl(r10(diff()/(F[dl].k/100)),125,250))},
  ()=>mains.forEach(m=>m.items.forEach(x=>{const f=F[x[0]];if(f.c==='carb'&&!f.u)x[1]=cl(r10(x[1]+diff()/mains.length/(f.k/100)),50,600)})),
  ()=>{const fr=S.Fr[1]||S.Fr[0];add(last,fr,por(fr))},
  ()=>mains.forEach(m=>m.items.forEach(x=>{const f=F[x[0]];if(f.c==='prot'&&!f.u&&x[0]!=='claras')x[1]=cl(r10(x[1]+diff()/mains.length/(f.k/100)),100,320)}))];
  steps.splice(5,0,()=>mains.forEach(m=>m.items.forEach(x=>{const f=F[x[0]];if(f.c==='carb'&&f.u)x[1]=Math.min(4,Math.round(x[1]/f.u)+1)*f.u})));
 const snap=()=>JSON.stringify(meals.map(m=>m.items)),restore=j=>JSON.parse(j).forEach((it,i)=>{meals[i].items=it});
 const tryStep=(fn,bad)=>{const j=snap();fn();if(bad())restore(j)};
 const under=()=>{for(let r=0;r<2;r++)for(const st of steps){if(diff()<=T*.04)return;tryStep(st,()=>diff()<-T*.04)}
  const frs=[...new Set(S.Fr)].sort((a,b)=>kc(b,por(b))-kc(a,por(a)));
  for(let i=0;i<12&&diff()>T*.04;i++){const m=meals[i%meals.length],fr=frs.find(k=>!m.items.some(x=>x[0]===k)&&kc(k,por(k))<=diff()+T*.04)||frs.slice().reverse().find(k=>!m.items.some(x=>x[0]===k));if(fr)m.items.push([fr,por(fr)]);else{const x=m.items.find(y=>F[y[0]].c==='fru');if(x)x[1]+=por(x[0])}}};
 const each=fn=>meals.forEach(m=>m.items.forEach(x=>fn(x,F[x[0]],m)));
 const over=[
  ()=>each(x=>{if(x[0]==='aceite')x[1]=5}),
  ()=>meals.forEach(m=>{m.items=m.items.filter(x=>F[x[0]].c!=='nut'||st.pref[x[0]]==='fav');m.items.forEach(x=>{if(F[x[0]].c==='nut')x[1]=10})}),
  ()=>{const cs=[];each((x,f)=>{if((f.c==='carb'||f.c==='des')&&!f.u)cs.push(x)});cs.forEach(x=>{const f=F[x[0]];x[1]=cl(r10(x[1]+diff()/cs.length/(f.k/100)),f.c==='des'?20:30,600)})},
  ()=>each((x,f)=>{if((f.c==='carb'||f.c==='des')&&f.u)x[1]=Math.max(f.u<=10?2:1,Math.round(x[1]/f.u)-1)*f.u}),
  ()=>each((x,f)=>{if(f.c==='lac'&&x[1]>100)x[1]=100}),
  ()=>each((x,f,m)=>{if(f.c==='prot'){if(f.u)x[1]=Math.max(m.ty==='b'?1:2,Math.round(x[1]/f.u)-1)*f.u;else x[1]=Math.max(x[0]==='claras'?120:80,r10(x[1]+diff()/2/(f.k/100)))}}),
  ()=>each((x,f)=>{if(f.c==='fru'){x[1]=f.u?f.u:r10(por(x[0])*.6)}}),
  ()=>each((x,f)=>{if(f.c==='top'&&!f.u&&x[1]>40)x[1]=r10(x[1]*.7)})];
 const overFn=()=>{for(const st of over){if(diff()>=-T*.04)return;tryStep(st,()=>diff()>T*.04)}
  for(let i=0;i<6&&diff()<-T*.04;i++){const m=meals.slice().reverse().find(mm=>mm.items.filter(x=>F[x[0]].c==='fru').length>(mm.ty==='s'?1:0));if(!m)break;const idx=m.items.map(x=>F[x[0]].c).lastIndexOf('fru');const j=snap();m.items.splice(idx,1);if(diff()>T*.04){restore(j);break}}};
 for(let i=0;i<4;i++){if(diff()>T*.04)under();else if(diff()<-T*.04)overFn();else break}
}
/* Favoritos garantizados: se reparten por los días de la semana (cada uno sale al menos una vez, y dos si cabe) */
function mustPlan(slots,b){const M=DAYS.map(()=>({prot:[],carb:[],veg:[],fru:[],lac:[],nut:[],des:[],top:[]})),miss=[];
 for(const cat of Object.keys(slots)){const favs=shuffle(Object.keys(F).filter(k=>F[k].c===cat&&st.pref[k]==='fav'&&allowed(k,b)),st.seed+cat.length);
  const cap=7*slots[cat];if(!favs.length)continue;if(!cap){miss.push(...favs);continue}
  const seq=favs.concat(favs).slice(0,Math.max(Math.min(cap,favs.length*2),Math.min(cap,favs.length)));
  favs.slice(cap).forEach(k=>miss.push(k));seq.forEach((k,n)=>M[(n+(cat==='top'?3:0))%7][cat].push(k))}
 return{M,miss}}
function buildWeek(){
 warns=[];const s=st.seed,b=blocked();
 const S={P:pool('prot',s,b,()=>true,'todos los alimentos proteicos'),C:pool('carb',s,b,()=>true,'todos los hidratos'),V:pool('veg',s,b,()=>true,'todas las verduras'),Fr:pool('fru',s,b,()=>true,'todas las frutas'),
  D:pool('lac',s,b,()=>true,0,false),N:pool('nut',s,b,()=>true,0,false),BC:pool('des',s,b,k=>F[k].bowl,0,false),TC:pool('des',s,b,k=>!F[k].bowl,0,false),TOP:pool('top',s,b,()=>true,0,false)};
 if(allowed('huevos',b)){S.TOP.push('huevos');S.TOP=shuffle(S.TOP,s+3)}
 S.NS=S.N.filter(k=>k!=='chia');
 if(S.P.includes('huevos')&&S.P.length>2)S.P=S.P.filter(k=>k!=='huevos').concat('huevos');
 const plan=PLANS[inp.ayuno],sumS=plan.filter(x=>x[3]!=='s').reduce((a,x)=>a+x[2],0);
 const hasB=plan.some(x=>x[3]==='b'),hasS=plan.some(x=>x[3]==='s'),nbs=(hasB?1:0)+(hasS?1:0),canToast=S.TC.length>0,canDes=S.TC.length+S.BC.length>0;
 const slots={prot:2,carb:2,veg:4,fru:nbs,lac:nbs,nut:nbs,des:(hasB||hasS)&&canDes?1:0,top:(hasB||hasS)&&canToast?1:0};
 const {M,miss}=mustPlan(slots,b);
 week=DAYS.map((_,d)=>{let mi=0,bs=0;const mu=M[d];const meals=plan.map(([n,h,f,ty],j)=>{const T=calc.t*f,Pt=ty==='s'?0:calc.p*.92*f/sumS,o=(st.swaps||{})[d+'-'+j]||0;
  const r=ty==='b'?breakfast(T,Pt,d,S,o,mu,bs++):ty==='s'?snack(T,d,S,o,mu,bs++,!hasB):mainMeal(T,Pt,d,mi++,S,o,mu);
  return{n,h,ty,items:r.items,dish:r.dish||null,met:r.met==null?null:r.met}});
  meals.forEach(m=>{const seen={};m.items=m.items.filter(x=>{if(seen[x[0]]){seen[x[0]][1]+=x[1];return false}seen[x[0]]=x;return true})});
  balance(meals,calc.t,S);return meals});
 if(miss.length)warns.push(`Con ${String(inp.ayuno)==='0'?'este plan':'ayuno '+inp.ayuno+':'+(24-inp.ayuno)} no hay desayuno ni merienda, así que estos favoritos no pueden salir: ${miss.map(k=>F[k].n.toLowerCase()).join(', ')}.`);
 warns=[...new Set(warns)];return week;
}
/* Lista de la compra: tu pareja come según sus propias calorías (mismo menú, raciones a su medida) */
function parejaKcal(){const P=st.pareja||{};return compute({peso:P.peso,altura:P.altura,edad:P.edad,sexo:P.sexo,act:P.act,def:P.dieta?inp.def:0}).t}
function parejaRatio(){const me=calc.t||compute().t;return Math.round(parejaKcal()/me*100)/100}
function shopMult(){const n=Math.min(+st.personas||1,st.premium?4:2);return n===1?1:1+parejaRatio()+(n-2)}
function shopList(){
 const mult=shopMult();const sum={};week.flat().forEach(m=>m.items.forEach(([k,g])=>{sum[k]=(sum[k]||0)+g*mult}));
 const clean=n=>n.replace(/ \((cocido|cocida|cocidos|cocidas|hidratada)\)/,'');
 return CATS.concat([['oil','Para cocinar']]).map(([c,n])=>[n,Object.keys(sum).filter(k=>F[k].c===c).map(k=>{const f=F[k],g=sum[k];let q;
  if(f.u&&(k==='huevos'||f.c==='des'||f.c==='carb'))q=`${Math.ceil(g/f.u)} ${Math.ceil(g/f.u)===1?f.s:f.pl}`;
  else if(f.u)q=`${Math.ceil(g/f.u)} ud. (${(g/1000).toFixed(1).replace('.',',')} kg)`;
  else if(f.r)q=`${Math.ceil(g/f.r/50)*50} g en crudo`;
  else if(k==='aceite')q=`${Math.ceil(g/5)*5} ml`;
  else q=g>=1000?`${(Math.ceil(g/100)/10).toFixed(1).replace('.',',')} ${f.ml?'l':'kg'}`:`${Math.ceil(g/50)*50} ${f.ml?'ml':'g'}`;
  return[clean(f.n),q,k,g]})]).filter(x=>x[1].length);
}
const qty=(k,g)=>{const f=F[k];if(k==='aceite')return`${g} ml (${g>=10?'1 cucharada':'½ cucharada'})`;
 if(f.u){const n=Math.round(g/f.u*2)/2,w=n===1?f.s:f.pl,ns=String(n).replace('.',',');return f.c==='fru'?`${ns} ${w} (${g} g)`:`${ns} ${w}`}
 return`${g} ${f.ml?'ml':'g'}`};


/* ---------- Recetas ---------- */
const GRP={pollo:'ave',contramuslo:'ave',pavo:'ave',ternera:'roja',solomillo:'roja',lomo:'roja',conejo:'roja',cordero:'roja',picada:'picada',
 merluza:'blanco',bacalao:'blanco',lubina:'blanco',dorada:'blanco',emperador:'blanco',salmon:'azul',sardinas:'azul',caballa:'azul',atunf:'azul',atun:'lata',
 calamar:'marisco',pulpo:'pulpo',gambas:'marisco',mejillones:'mejillon',huevos:'huevo',claras:'huevo',tofu:'veg',tempeh:'veg',seitan:'veg',sojat:'soja'};
const ARTP={pollo:'la',contramuslo:'el',pavo:'la',ternera:'el',picada:'la',solomillo:'el',lomo:'el',conejo:'el',cordero:'la',salmon:'el',merluza:'la',bacalao:'el',lubina:'la',dorada:'la',sardinas:'las',caballa:'la',atunf:'el',emperador:'el',atun:'el',calamar:'el',pulpo:'el',gambas:'las',mejillones:'los',huevos:'los',claras:'las',tofu:'el',tempeh:'el',seitan:'el',sojat:'la',
 arroz:'el',arrozi:'el',pasta:'la',pastai:'la',pastasg:'la',cuscus:'el',bulgur:'el',quinoa:'la',sarraceno:'el',fideosarroz:'los',patata:'la',boniato:'el',lentejas:'las',garbanzos:'los',alubias:'las',guisantes:'los',maiz:'el',wrap:'la',
 brocoli:'el',espinacas:'las',calabacin:'el',berenjena:'la',tomate:'el',pimientor:'el',pimientov:'el',cebolla:'la',zanahoria:'la',judias:'las',champi:'los',setas:'las',coliflor:'la',alcachofa:'las',esparragos:'los',lechuga:'la',rucula:'la',pepino:'el',repollo:'la',kale:'el',puerro:'el',calabaza:'la',coles:'las',remolacha:'la',acelgas:'las'};
const nm=k=>F[k].n.replace(/ \(.*\)/,'').replace(/^Col o repollo$/,'col').toLowerCase();
const an=k=>`${ARTP[k]||'el'} ${nm(k)}`;
const list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' y '+a[a.length-1];
const MET={
 ave:[['a la plancha con limón y orégano',15,'Cocina {P} a la plancha con el aceite, 5–6 minutos por cada lado a fuego medio, hasta que por dentro no quede rosa. Al final, añade zumo de medio limón y orégano.'],
      ['al horno con pimentón y ajo',30,'Unta {P} con el aceite, ajo en polvo y pimentón. Hornea a 200 °C durante 20–25 minutos.'],
      ['salteado al wok con jengibre',15,'Corta {P} en tiras y saltea con el aceite a fuego fuerte 6–8 minutos, con jengibre y un chorrito de salsa de soja baja en sal.']],
 roja:[['a la plancha con romero',12,'Cocina {P} a la plancha con el aceite y romero, 3–4 minutos por cada lado (más si te gusta muy hecho). Deja reposar 2 minutos antes de cortar.'],
       ['guisado rápido con tomate',30,'Trocea {P} y dora con el aceite. Añade tomate triturado sin azúcar, ajo y especias, tapa y cuece 20 minutos a fuego suave.']],
 picada:[['en albóndigas al horno',30,'Mezcla {P} con ajo, perejil y sal. Forma bolitas, pincela con el aceite y hornea a 200 °C durante 15–18 minutos.'],
         ['salteada estilo chili',20,'Saltea {P} con el aceite hasta que se dore. Añade comino, pimentón y tomate triturado y cuece 10 minutos.']],
 blanco:[['al horno en papillote',20,'Coloca {P} sobre papel de horno con el aceite, limón y ajo. Cierra el paquete y hornea a 200 °C durante 12–15 minutos.'],
         ['a la plancha con ajo y perejil',10,'Cocina {P} a la plancha 3–4 minutos por cada lado. Por encima, el aceite con ajo picado y perejil.'],
         ['al horno con limón',25,'Hornea {P} a 200 °C durante 15–20 minutos con el aceite, sal y rodajas de limón.']],
 azul:[['al horno con limón',20,'Hornea {P} a 200 °C durante 12–15 minutos con el aceite, sal y rodajas de limón.'],
       ['a la plancha',10,'Cocina {P} a la plancha 3–4 minutos por cada lado con el aceite.']],
 lata:[['en ensalada templada',10,'Escurre bien {P} y mezcla con el resto de ingredientes. Aliña con el aceite, vinagre y sal.']],
 marisco:[['al ajillo con guindilla',10,'Saltea {P} con el aceite, ajo laminado y una guindilla durante 3–4 minutos, hasta que cambie de color.']],
 pulpo:[['a la gallega ligero',10,'Usa pulpo ya cocido. Corta en rodajas, calienta 2 minutos y aliña con el aceite y pimentón.']],
 mejillon:[['al vapor con limón',10,'Pon {P} en una olla tapada con un dedo de agua y limón, 4–5 minutos, hasta que se abran. Descarta los que no se abran.']],
 huevo:[['en tortilla',10,'Bate {P} con una pizca de sal y cuaja en una sartén antiadherente con el aceite, a fuego medio.'],
        ['revueltos',8,'Bate {P} y remueve en la sartén con el aceite a fuego bajo hasta que cuajen jugosos.']],
 veg:[['salteado con soja',15,'Corta {P} en dados, seca con papel de cocina y saltea con el aceite hasta que se dore. Añade un chorrito de salsa de soja baja en sal.'],
      ['al horno marinado',25,'Corta {P} en dados, marina con pimentón, ajo y un poco de salsa de soja, y hornea a 200 °C durante 20 minutos con el aceite.']],
 soja:[['en boloñesa vegetal',20,'Hidrata {P} 10 minutos en agua caliente, escurre y saltea con el aceite, tomate triturado y orégano durante 8 minutos.']]};
const RAWV=new Set(['lechuga','rucula','pepino','tomate']);
function carbStep(k){
 if(['patata','boniato'].includes(k))return`Trocea ${an(k)} y ásalo en el horno 35–40 minutos a 200 °C, o cuece 20 minutos en agua con sal (en el microondas, 8–10 minutos).`.replace('ásalo','asa');
 if(['lentejas','garbanzos','alubias'].includes(k)){const m=k==='garbanzos';return`Usa ${nm(k).replace(/ cocid.s/,'')} cocid${m?'os':'as'} de bote: enjuágal${m?'os':'as'} bien y calienta 2–3 minutos (o tómal${m?'os':'as'} templad${m?'os':'as'}).`}
 if(['guisantes','maiz'].includes(k))return`Saltea ${an(k)} 3–4 minutos (vale congelado).`;
 if(k==='wrap')return'Calienta la tortilla 30 segundos por cada lado en la sartén y rellena con el resto de ingredientes al final.';
 return`Cuece ${an(k)} en agua con sal el tiempo que indique el paquete y escurre. El peso del menú es ya cocido.`}
function recipe(m,d=0){
 const ks=m.items.map(x=>x[0]),get=c=>ks.filter(k=>F[k].c===c);
 const ph=photoFor(m);
 if(m.ty==='m'){const p=get('prot')[0];if(!p)return null;const opts=MET[GRP[p]]||MET.ave,pm=ph&&DISHES[ph].met!=null?DISHES[ph].met:m.met,mi=pm!=null?Math.min(pm,opts.length-1):(d+ks.length)%opts.length,mt=opts[mi];
  const c=get('carb')[0],v=get('veg');
  const steps=[];if(c)steps.push(carbStep(c));
  steps.push(mt[2].replace('{P}',an(p))+' Usa solo el aceite indicado en el menú.');
  if(v.length){const raw=v.filter(k=>RAWV.has(k)),cook=v.filter(k=>!RAWV.has(k));
   if(cook.length)steps.push(`Cocina ${list(cook.map(an))} al vapor o a la plancha, 6–8 minutos (o en el microondas, tapado, 4–5 minutos).`);
   if(raw.length)steps.push(`Lava y corta ${list(raw.map(an))} para tomar en crudo.`)}
  const ex=ks.filter(k=>['fru','nut','des','lac'].includes(F[k].c));
  steps.push('Sirve todo en el plato con las cantidades indicadas. Puedes añadir sal con moderación, especias, limón o vinagre: no suman calorías.'+(ex.length?` Para acompañar o de postre: ${list(ex.map(nm))}.`:''));
  return{img:ph,t:`${F[p].n.replace(/ \(.*\)/,'')} ${mt[0]}${c?(mt[0].includes(' con ')?' y ':' con ')+nm(c):''}`,min:mt[1]+(['patata','boniato'].includes(c)?20:c&&F[c].r?10:0),steps}}
 if(m.ty==='b'){const des=get('des')[0],lac=get('lac'),top=ks.filter(k=>F[k].c==='top'||k==='huevos'),fr=get('fru'),nut=get('nut'),steps=[];
  if(des&&F[des].bowl)steps.push(`Pon en un bol ${list(lac.map(nm))||'la bebida'} con ${nm(des)}.${des==='avena'?' Si te gusta caliente, 1–2 minutos en el microondas.':''}`);
  else if(des){steps.push(`Tuesta ${nm(des)}${F[des].u&&des!=='tortitas'?' (las rebanadas del menú)':''}.`);if(ks.includes('tomate'))steps.push('Ralla el tomate por encima con una pizca de sal.');
   if(top.includes('huevos'))steps.push('Haz los huevos a la plancha o revueltos en sartén antiadherente, sin aceite extra.');
   top.filter(k=>k!=='huevos').forEach(k=>steps.push(`Pon ${nm(k)} encima.`));if(lac.length)steps.push(`Acompaña con ${list(lac.map(nm))}.`)}
  else if(lac.length)steps.push(`Sirve ${list(lac.map(nm))}.`);
  if(fr.length)steps.push(`Añade la fruta (${list(fr.map(nm))}) troceada por encima o tómala de postre.`);
  if(nut.length)steps.push(`Termina con ${list(nut.map(nm))} por encima.`);
  return{img:ph,t:des&&F[des].bowl?'Bol de desayuno':des?'Tostadas':'Desayuno rápido',min:des&&!F[des].bowl?10:5,steps}}
 return{img:ph,t:'Tentempié',min:2,steps:[`Toma ${list(ks.map(nm))}. No necesita preparación.`]}}

/* ---------- Fotos ---------- */
const IALIAS={yogsl:'yogur',lechesl:'leche'};
const imgIng=k=>`img/i/${IALIAS[k]||k}.jpg`;
const imgEx=(k,l)=>`img/e/${k}-${l}.jpg`;
/* ---------- Ejercicio (datos y plan de sesión) ---------- */
const EX={push:[['Flexiones en pared','Flexiones','Flexiones diamante'],'Empuje: pecho, hombros y brazos.'],
 squat:[['Sentadilla a una silla','Sentadilla libre','Sentadilla búlgara (pie trasero en una silla)'],'Piernas y glúteos.'],
 pull:[['Remo con toalla en una puerta','Remo invertido bajo una mesa','Dominadas'],'Tirón: espalda y bíceps.'],
 core:[['Plancha en antebrazos','Plancha en antebrazos','Plancha con una pierna elevada'],'Abdomen y zona media.'],
 dip:[['Fondos en silla con rodillas dobladas','Fondos en silla con piernas estiradas','Fondos en paralelas'],'Tríceps y pecho.'],
 lunge:[['Zancada estática apoyado en la pared','Zancada hacia atrás','Zancada caminando'],'Piernas, glúteos y equilibrio.'],
 hinge:[['Puente de glúteo','Puente de glúteo a una pierna','Peso muerto a una pierna sin peso'],'Glúteos y parte de atrás de las piernas.'],
 core2:[['Dead bug (bicho muerto)','Posición de barca (hollow hold)','Elevación de piernas tumbado'],'Abdomen profundo.'],
 cardio:[['Marcha con rodillas altas','Mountain climbers (escalador)','Burpees con salto'],'Final para subir pulsaciones.']};
/* Cómo se hace cada ejercicio, por nivel: [pasos..., error a evitar] */
const HOW={
 push:[['De pie, a un brazo de distancia de la pared, manos a la altura del pecho.','Dobla los codos y acerca el pecho a la pared con el cuerpo recto; empuja para volver.','Evita: sacar el culo hacia atrás o encoger los hombros.'],
  ['Manos en el suelo algo más abiertas que los hombros, cuerpo recto de cabeza a talones.','Baja el pecho hasta casi tocar el suelo con los codos a unos 45° del cuerpo y sube empujando. Si no puedes, apoya las rodillas.','Evita: que la cadera se hunda o que los codos se abran en cruz.'],
  ['Como la flexión normal, pero con las manos juntas bajo el pecho formando un rombo con pulgares e índices.','Baja despacio rozando los codos contra el cuerpo y sube.','Evita: que la cadera se hunda; si duelen las muñecas, vuelve a la flexión normal.']],
 squat:[['De pie delante de una silla, pies a la anchura de la cadera, brazos al frente.','Echa el culo atrás y baja hasta rozar la silla sin sentarte; sube empujando con los talones.','Evita: que las rodillas se vayan hacia dentro o que los talones se levanten.'],
  ['Pies a la anchura de los hombros, puntas un poco abiertas, brazos al frente.','Baja como si te sentaras hasta que los muslos queden paralelos al suelo, con la espalda recta; sube empujando con los talones.','Evita: arquear la espalda o levantar los talones.'],
  ['De espaldas a una silla, apoya el empeine del pie de atrás en el asiento; el pie de delante, un paso largo por delante.','Baja doblando la rodilla de delante hasta 90° y sube empujando con ese talón. Haz todas las repeticiones con una pierna y luego cambia.','Evita: que la rodilla de delante se vaya hacia dentro.']],
 pull:[['Ata una toalla al pomo de una puerta bien cerrada y agárrala con las dos manos.','Inclínate hacia atrás con el cuerpo recto y tira, juntando los omóplatos, hasta acercar el pecho a la puerta.','Evita: tirar solo con los brazos; tira con la espalda.'],
  ['Túmbate bajo una mesa muy firme y agárrate al borde con las manos a la anchura de los hombros.','Con el cuerpo recto y los talones en el suelo, tira hasta acercar el pecho a la mesa y baja despacio.','Evita: usar una mesa que se mueva o que la cadera se hunda.'],
  ['Cuélgate de una barra con las palmas hacia delante, brazos estirados.','Tira hasta que la barbilla pase la barra y baja despacio. Si no puedes: salta arriba y baja muy lento (5 segundos).','Evita: balancearte o hacer medias repeticiones.']],
 core:[['Apoya antebrazos y puntas de los pies, codos debajo de los hombros.','Cuerpo recto de cabeza a talones: aprieta abdomen y glúteos y respira normal.','Evita: que la cadera se hunda o subir el culo.'],
  ['Apoya antebrazos y puntas de los pies, codos debajo de los hombros.','Cuerpo recto de cabeza a talones: aprieta abdomen y glúteos y respira normal.','Evita: que la cadera se hunda o subir el culo.'],
  ['En plancha de antebrazos, levanta una pierna estirada unos centímetros.','Aguanta la mitad del tiempo con cada pierna sin girar la cadera.','Evita: torcer la cadera al levantar la pierna.']],
 dip:[['Siéntate en el borde de una silla estable, manos en el asiento junto a la cadera; adelanta el culo fuera de la silla con las rodillas dobladas.','Dobla los codos hacia atrás hasta unos 90° y sube empujando.','Evita: bajar demasiado o encoger los hombros hacia las orejas.'],
  ['Igual que en la silla, pero con las piernas estiradas y los talones en el suelo.','Baja hasta 90° de codo y sube empujando con los brazos.','Evita: que la silla se pueda mover: apóyala contra la pared.'],
  ['Agárrate a dos barras paralelas con los brazos estirados.','Baja doblando los codos hasta 90°, con el pecho un poco inclinado, y sube.','Evita: bajar más de 90° si te molesta el hombro.']],
 lunge:[['De lado a una pared y con una mano apoyada, da un paso largo hacia delante.','Baja la rodilla de atrás hasta casi tocar el suelo y sube. Haz todas con una pierna y cambia.','Evita: que la rodilla de delante pase mucho por delante del pie.'],
  ['De pie, manos en la cintura. Da un paso largo hacia atrás.','Baja hasta que la rodilla de atrás casi toque el suelo y vuelve al inicio. Alterna las piernas.','Evita: inclinar el tronco hacia delante.'],
  ['Da un paso largo hacia delante y baja hasta casi tocar el suelo con la rodilla de atrás.','Sube y da el siguiente paso con la otra pierna, avanzando. Baja en 3 segundos.','Evita: pasos cortos o perder el equilibrio: si pasa, para un momento.']],
 hinge:[['Túmbate boca arriba con las rodillas dobladas y los pies en el suelo.','Empuja con los talones y sube la cadera hasta formar una línea de rodillas a hombros; aprieta el glúteo 1 segundo y baja.','Evita: arquear la zona lumbar al subir.'],
  ['Como el puente, pero con una pierna estirada en el aire.','Sube la cadera empujando con el talón de la pierna apoyada. Haz todas y cambia.','Evita: que la cadera se tuerza hacia un lado.'],
  ['De pie sobre una pierna, rodilla un poco doblada.','Inclina el tronco hacia delante mientras la otra pierna se estira hacia atrás, hasta que tronco y pierna queden casi paralelos al suelo; vuelve despacio.','Evita: redondear la espalda. Si te desequilibras, apoya una mano en la pared.']],
 core2:[['Túmbate boca arriba, brazos hacia el techo y rodillas dobladas a 90° en el aire.','Estira a la vez un brazo hacia atrás y la pierna contraria hacia delante, casi hasta el suelo, y vuelve. Alterna.','Evita: que la zona lumbar se despegue del suelo.'],
  ['Boca arriba, pega la zona lumbar al suelo.','Levanta unos centímetros hombros y piernas estiradas, con los brazos por encima de la cabeza, como una barca, y aguanta.','Evita: arquear la espalda; si pasa, dobla un poco las rodillas.'],
  ['Boca arriba, manos junto al cuerpo y piernas juntas y estiradas.','Sube las piernas hasta apuntar al techo y bájalas despacio sin tocar el suelo.','Evita: despegar la zona lumbar al bajar las piernas; si pasa, no bajes tanto.']],
 cardio:[['De pie, marcha en el sitio.','Sube cada rodilla a la altura de la cadera y mueve los brazos, a buen ritmo.','Evita: encorvarte; mantén el tronco erguido.'],
  ['En posición de flexión con los brazos estirados.','Lleva una rodilla al pecho y cambia de pierna rápido, como si corrieras.','Evita: subir mucho el culo.'],
  ['De pie, agáchate y apoya las manos; salta con los pies atrás a posición de flexión.','Vuelve a recoger los pies y salta hacia arriba con los brazos estirados.','Evita: caer con las piernas rígidas; amortigua al aterrizar.']]};
const SES={A:['push','squat','pull','core','cardio'],B:['dip','lunge','hinge','core2','cardio']};
const REST=[90,75,60];
function dose(k,l){const sets=[2,3,4][l];if(k==='core')return`${sets} × ${['20–30 s','30–45 s','45–60 s'][l]}`;if(k==='core2')return`${sets} × ${['8 por lado','20–30 s','10–12'][l]}`;
 if(k==='cardio')return['3 × 30 s','4 × 30 s','5 × 40 s'][l];if(k==='pull'&&l===2)return`${sets} × 4–8`;return`${sets} × ${['8–12','10–15','8–12'][l]}`}
/* Plan de una sesión para el temporizador: cada serie es trabajo (repeticiones o segundos) + descanso */
function sessionPlan(s,l){const out=[];SES[s].forEach((k,ei)=>{
 const sets=k==='cardio'?[3,4,5][l]:[2,3,4][l];
 const secs=k==='core'?[25,40,50][l]:k==='cardio'?[30,30,40][l]:(k==='core2'&&l===1)?25:0;
 const reps=secs?'':(k==='core2'?['8 por lado','','10–12'][l]:k==='pull'&&l===2?'4–8':['8–12','10–15','8–12'][l]);
 for(let i=1;i<=sets;i++){const last=ei===SES[s].length-1&&i===sets;out.push({k,name:EX[k][0][l],set:i,sets,secs,reps,rest:last?0:(k==='cardio'?30:REST[l])})}});return out}

/* ---------- Premium: retos de 30 días y temas ---------- */
const RETOS=[
 {id:'sentadillas',n:'30 días de sentadillas',u:'sentadillas',ini:10,inc:2,img:'img/e/squat-1.jpg',txt:'Empieza con 10 y suma 2 cada día. Puedes hacerlas en 2 o 3 tandas.'},
 {id:'plancha',n:'30 días de plancha',u:'segundos',ini:20,inc:5,img:'img/e/core-1.jpg',txt:'Empieza con 20 segundos y suma 5 cada día. Si no llegas, divídelo en 2 tandas.'},
 {id:'flexiones',n:'30 días de flexiones',u:'flexiones',ini:5,inc:1,img:'img/e/push-1.jpg',txt:'Empieza con 5 y suma 1 cada día. Apoya las rodillas si lo necesitas.'},
 {id:'pasos',n:'30 días caminando',u:'pasos',ini:6000,inc:150,img:'img/w/caminar.jpg',txt:'Empieza con 6.000 pasos y suma 150 cada día, hasta casi 10.400.'}];
const retoMeta=(r,dia)=>r.ini+r.inc*(dia-1);
const TEMAS={sol:['Sol','#ffd23f','#d9461f'],menta:['Menta','#8fe3c4','#1f8a5b'],coral:['Coral','#ffb4a2','#c2412d'],cielo:['Cielo','#a8d8ff','#1f5fa8'],lavanda:['Lavanda','#d9c8ff','#6b3fb8']};

/* ---------- Progreso de peso ---------- */
function progress(log,goal,rate){
 const L=(log||[]).filter(e=>e&&/^\d{4}-\d\d-\d\d$/.test(e.d)&&+e.w>0).map(e=>({d:e.d,w:+e.w})).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);
 if(!L.length)return{L,n:0};
 const first=L[0],last=L[L.length-1],days=(Date.parse(last.d)-Date.parse(first.d))/864e5,lost=first.w-last.w;
 const weekly=days>=7?lost/days*7:null,g=+goal>0?+goal:null,left=g?last.w-g:null;
 const r=weekly&&weekly>0.05?weekly:rate;let eta=null;
 if(left!==null&&left>0&&r>0){eta=new Date(Date.parse(last.d)+Math.ceil(left/r*7)*864e5).toISOString().slice(0,10)}
 return{L,n:L.length,first,last,lost,weekly,goal:g,left,eta,reached:left!==null&&left<=0,rateUsed:r}}

/* ---------- Interfaz ---------- */
if(hasDOM){
 const ART=window.ART||{};
 try{const s=JSON.parse(localStorage.getItem('enforma2')||'null');if(s){st={...st,...s.st};Object.assign(inp,s.inp||{})}}catch(e){}
 IDS.forEach(i=>{$(i).value=inp[i]});
 const save=()=>{try{localStorage.setItem('enforma2',JSON.stringify({st,inp}))}catch(e){}};
 const read=()=>IDS.forEach(i=>{inp[i]=$(i).value});
 function renderRes(){const c=calc;$('kcal').innerHTML=`${fmt(c.t)}<small> kcal</small>`;
  const pT=c.t/c.tdee*100;$('barT').style.width=Math.min(100,pT)+'%';$('barD').style.width=Math.max(0,100-pT)+'%';
  $('barTxt').textContent=`Mantenimiento ${fmt(c.tdee)} kcal · déficit ${Math.max(0,Math.round(c.tdee-c.t))} kcal/día`;
  $('kv').innerHTML=[[c.bmi.toFixed(1).replace('.',','),'IMC'],[fmt(c.bmr),'Metabolismo basal'],[c.loss>0?'≈ '+c.loss.toFixed(2).replace('.',',')+' kg':'0 kg','Pérdida por semana']].map(([b,s])=>`<div><b>${b}</b><span>${s}</span></div>`).join('');
  $('mac').innerHTML=[['Proteína',c.p,4,'var(--tom)'],['Hidratos',c.c,4,'var(--sun)'],['Grasas',c.g,9,'#6b6b66']].map(([n,v,k,col])=>`<div class="row"><span>${n}</span><div class="bar"><i style="width:${Math.round(v*k/c.t*100)}%;background:${col}"></i></div><b>${v} g</b></div>`).join('');
  $('warn').innerHTML=c.warn.map(x=>`<div class="note">${esc(x)}</div>`).join('')}
 function renderMenu(){
  const ay=String(inp.ayuno);$('menuTit').textContent=ay==='0'?'Menú semanal sin ayuno':`Menú semanal en ayuno ${ay}:${24-ay}`;
  $('days').innerHTML=DAYS.map((d,i)=>`<button data-day="${i}" aria-pressed="${i===st.day}">${d}</button>`).join('');
  const day=week[st.day],all=tot(day.flatMap(m=>m.items));
  $('daysum').innerHTML=`<span><b>${fmt(all.k)}</b> kcal</span><span><b>${fmt(all.p)} g</b> proteína</span><span><b>${fmt(all.c)} g</b> hidratos</span><span><b>${fmt(all.g)} g</b> grasas</span><span class="small" style="align-self:center">Objetivo ${fmt(calc.t)} kcal · ${calc.p} g proteína</span>`;
  $('menuWarn').innerHTML=warns.map(x=>`<div class="note">${esc(x)}</div>`).join('');
  $('meals').innerHTML=day.map((m,j)=>{const t=tot(m.items),r=recipe(m,st.day);return`<article class="meal"><div class="t">${m.h}<span>${esc(m.n)}</span></div><div class="mb">${r.img?`<img class="dish" src="img/d/${r.img}.jpg" alt="${esc(r.t)}" loading="lazy">`:`<div class="dish mosaic" aria-hidden="true">${m.items.filter(x=>x[0]!=='aceite').slice(0,4).map(([k])=>`<img src="${imgIng(k)}" alt="" loading="lazy">`).join('')}</div>`}<div><div class="mh"><b>${esc(r.t)}</b><button class="mini" data-swap="${j}">Cambiar esta comida</button></div><ul>${m.items.map(([k,g])=>`<li><span class="fi"><img class="th" src="${imgIng(k)}" alt="" loading="lazy">${esc(F[k].n)}</span><em>${qty(k,g)}</em></li>`).join('')}</ul><div class="tot"><span><b>${fmt(t.k)}</b> kcal</span><span>P ${fmt(t.p)} g</span><span>H ${fmt(t.c)} g</span><span>G ${fmt(t.g)} g</span></div><details class="rec"><summary>Cómo se prepara · ${r.min} min</summary><ol>${r.steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></details></div></div></article>`}).join('');
  $('ayunoBox').hidden=String(inp.ayuno)==='0';
  if(String(inp.ayuno)!=='0'){const pl=PLANS[inp.ayuno],first=pl[0][1],last=pl[pl.length-1][1];$('ayunoTxt').innerHTML=`Comes de <b>${first}</b> a <b>${last}</b> (más o menos ${24-inp.ayuno} horas). El resto del día estás en ayuno: puedes tomar <b>agua, café solo, infusiones y agua con limón</b>, sin azúcar ni leche. Si un día lo necesitas, mueve el horario: lo importante es mantener las horas de ayuno.`}}
 const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
 function renderCats(){
  const b=blocked(),q=norm($('buscar').value||'');
  $('dietas').innerHTML=DIETS.map(([id,n])=>`<button data-diet="${id}" aria-pressed="${st.diet.includes(id)}">${n}</button>`).join('');
  const ids=Object.keys(F).filter(k=>F[k].c!=='oil'),usable=ids.filter(k=>allowed(k,b)).length,favs=ids.filter(k=>st.pref[k]==='fav'&&fitsDiet(k,b)).length;
  $('gustoSum').innerHTML=`<b>${usable}</b> de ${ids.length} ingredientes en tu menú · <b>${favs}</b> favoritos`;
  $('cats').innerHTML=CATS.map(([c,n])=>{const ks=ids.filter(k=>F[k].c===c&&(!q||norm(F[k].n).includes(q)));if(!ks.length)return'';
   const on=ks.filter(k=>allowed(k,b)).length;
   return`<div class="cat"><div class="cath">${ART.cat?ART.cat(c):''}<div><h3>${n}</h3><span class="small">${on} de ${ks.length} en el menú</span></div><div class="catb"><button class="mini" data-all="${c}">Me gusta todo</button><button class="mini" data-none="${c}">Nada</button></div></div><div class="chips">${ks.map(k=>{const ok=fitsDiet(k,b);return`<button class="chip" data-f="${k}" data-s="${ok?(st.pref[k]||''):''}" ${ok?'':'disabled title="No encaja con la dieta elegida"'}><img src="${imgIng(k)}" alt="" loading="lazy">${esc(F[k].n)}${ok&&!raroOk(k)?'<small class="rb">solo si lo marcas</small>':''}</button>`}).join('')}</div></div>`}).join('')||'<p>No hay ingredientes con ese nombre.</p>'}
 function renderShop(){$('shop').innerHTML=shopList().map(([n,l])=>`<section><h3>${n}</h3><ul>${l.map(([a,b])=>`<li><span>${esc(a)}</span><em>${b}</em></li>`).join('')}</ul></section>`).join('')}
 function renderEj(){const l=+inp.nivel,d=st.dias;document.querySelectorAll('#diasEj button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.d===d));
  const map={3:['A','','B','','A','',''],4:['A','B','','A','B','',''],5:['A','B','M','A','B','','']}[d];
  $('sched').innerHTML=DAYS.map((n,i)=>{const v=map[i];return`<div class="${v?'on':''}"><b>${n}</b>${v==='A'?'Sesión A':v==='B'?'Sesión B':v==='M'?'Movilidad + paseo 45′':'Pasos'}</div>`}).join('');
  const rest=['90 s','60–90 s','60 s'][l];
  $('sess').innerHTML=Object.entries(SES).map(([s,ks])=>`<div><h3>Sesión ${s} · ${s==='A'?'empuje, piernas, tirón':'tríceps, piernas, glúteo'}</h3><p class="small">Descanso entre series: ${rest}.${d===3?' La semana siguiente invierte el orden (B-A-B).':''}</p>${ks.map(k=>`<div class="ex"><div class="exi"><img src="${imgEx(k,l)}" alt="${esc(EX[k][0][l])}" loading="lazy"></div><div><div class="h"><span>${EX[k][0][l]}</span><em>${dose(k,l)}</em></div><p>${EX[k][1]}</p><ol class="how">${HOW[k][l].map(x=>`<li${x.startsWith('Evita')?' class="no"':''}>${esc(x)}</li>`).join('')}</ol></div></div>`).join('')}</div>`).join('')}
 /* ---- Progreso ---- */
 const today=()=>{const d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)};
 const fdate=d=>{const[y,m,dd]=d.split('-');return`${+dd}/${+m}/${y.slice(2)}`};
 const n1=x=>x.toFixed(1).replace('.',',');
 function renderProg(){const P=progress(st.log,st.goal,calc.loss);$('pGoal').value=st.goal||'';
  const wk=(st.done||[]).filter(d=>Date.parse(today())-Date.parse(d)<7*864e5).length;
  const cards=[];
  if(P.n){cards.push([n1(P.first.w)+' kg','Peso inicial ('+fdate(P.first.d)+')'],[n1(P.last.w)+' kg','Peso actual ('+fdate(P.last.d)+')'],
   [n1(Math.abs(P.lost))+' kg',P.lost>=0?'Has perdido':'Has ganado']);
   if(P.weekly!==null)cards.push([n1(Math.abs(P.weekly))+' kg',P.weekly>=0?'Pierdes de media por semana':'Ganas de media por semana']);
   if(P.goal){cards.push(P.reached?['¡Conseguido!','Objetivo de '+n1(P.goal)+' kg']:[n1(P.left)+' kg','Te faltan para '+n1(P.goal)+' kg']);
    if(P.eta)cards.push([fdate(P.eta),'Fecha estimada al ritmo '+(P.weekly&&P.weekly>0.05?'actual':'del plan')])}}
  cards.push([String(wk),'Entrenos en los últimos 7 días']);
  $('pStats').innerHTML=cards.map(([b,t])=>`<div><b>${esc(b)}</b><span>${esc(t)}</span></div>`).join('');
  $('pTable').innerHTML=P.n?`<thead><tr><th>Fecha</th><th>Peso</th><th>Cambio</th><th></th></tr></thead><tbody>${P.L.slice().reverse().map((e,i,a)=>{const prev=a[i+1];const dlt=prev?e.w-prev.w:null;
   return`<tr><td>${fdate(e.d)}</td><td class="n">${n1(e.w)} kg</td><td class="n">${dlt===null?'—':(dlt>0?'+':dlt<0?'−':'')+n1(Math.abs(dlt))+' kg'}</td><td class="n"><button class="mini" data-del="${e.d}">Borrar</button></td></tr>`}).join('')}</tbody>`:'';
  drawChart()}
 let ro=null;
 function drawChart(){const svg=$('pChart'),fig=$('pFig'),P=progress(st.log,st.goal,calc.loss);if(!svg||$('s-prog').hidden)return;
  fig.querySelector('.empty')?.remove();
  if(P.n<2){svg.innerHTML='';const e=document.createElement('div');e.className='empty';e.textContent=P.n?'Guarda otro peso la semana que viene y aquí verás la gráfica.':'Guarda tu primer peso para empezar la gráfica.';fig.appendChild(e);return}
  svg.setAttribute('viewBox',`0 0 ${fig.clientWidth} ${fig.clientHeight}`);const W=fig.clientWidth,H=fig.clientHeight,pl=44,pr=16,pt=16,pb=30,ws=P.L.map(e=>e.w).concat(P.goal?[P.goal]:[]);
  let lo=Math.floor(Math.min(...ws)-1),hi=Math.ceil(Math.max(...ws)+1);const t0=Date.parse(P.first.d),t1=Math.max(Date.parse(P.last.d),t0+864e5);
  const X=d=>pl+(Date.parse(d)-t0)/(t1-t0)*(W-pl-pr),Y=w=>pt+(hi-w)/(hi-lo)*(H-pt-pb);
  const ticks=[];const step=Math.max(1,Math.round((hi-lo)/4));for(let v=lo;v<=hi;v+=step)ticks.push(v);
  const path=P.L.map((e,i)=>(i?'L':'M')+X(e.d).toFixed(1)+' '+Y(e.w).toFixed(1)).join(' ');
  svg.innerHTML=ticks.map(v=>`<line x1="${pl}" x2="${W-pr}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${pl-8}" y="${Y(v)+4}" text-anchor="end" font-size="12" fill="var(--mut)">${v}</text>`).join('')+
   (P.goal?`<line x1="${pl}" x2="${W-pr}" y1="${Y(P.goal)}" y2="${Y(P.goal)}" stroke="var(--tom)" stroke-dasharray="6 5" stroke-width="2"/><text x="${W-pr}" y="${Y(P.goal)-6}" text-anchor="end" font-size="12" font-weight="700" fill="var(--tom)">Objetivo ${n1(P.goal)} kg</text>`:'')+
   `<path d="${path}" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`+
   P.L.map(e=>`<circle cx="${X(e.d)}" cy="${Y(e.w)}" r="4.5" fill="var(--sun)" stroke="var(--ink)" stroke-width="2"/>`).join('')+
   `<text x="${pl}" y="${H-8}" font-size="12" fill="var(--mut)">${fdate(P.first.d)}</text><text x="${W-pr}" y="${H-8}" text-anchor="end" font-size="12" fill="var(--mut)">${fdate(P.last.d)}</text>`}
 function addWeight(){const d=$('pFecha').value,w=parseFloat(String($('pPeso').value).replace(',','.'));
  if(!/^\d{4}-\d\d-\d\d$/.test(d)||!(w>=35&&w<=250)){$('pMsg').textContent='Escribe una fecha y un peso entre 35 y 250 kg.';return}
  st.log=(st.log||[]).filter(e=>e.d!==d).concat({d,w:Math.round(w*10)/10});
  const P=progress(st.log,st.goal,calc.loss);
  if(P.last.d===d){$('peso').value=String(P.last.w).replace('.',',');$('pMsg').textContent=`Guardado. Tu plan se ha recalculado con ${n1(P.last.w)} kg.`}else $('pMsg').textContent='Guardado.';
  $('pPeso').value='';all()}
 /* ---- Temporizador de entreno ---- */
 let tr=null,actx=null;
 function beep(n=1){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();for(let i=0;i<n;i++){const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=880;g.gain.value=.15;o.connect(g);g.connect(actx.destination);const t=actx.currentTime+i*.25;o.start(t);o.stop(t+.15)}}catch(e){}}
 function stopTick(){if(tr&&tr.tm){clearInterval(tr.tm);tr.tm=null}}
 function tick(onEnd){stopTick();tr.tm=setInterval(()=>{tr.left--;if(tr.left<=0){stopTick();beep(2);onEnd()}else{if(tr.left<=3)beep();renderTrainer()}},1000)}
 function startTrain(s){beep(0);tr={s,l:+inp.nivel,plan:sessionPlan(s,+inp.nivel),i:0,phase:'work',left:0,run:false,tm:null};$('trainer').hidden=false;renderTrainer();$('trainer').scrollIntoView({behavior:'smooth',block:'start'})}
 function nextStep(){stopTick();const it=tr.plan[tr.i];if(tr.phase==='work'&&it.rest>0){tr.phase='rest';tr.left=it.rest;tick(advance);renderTrainer();return}advance()}
 function advance(){stopTick();tr.i++;tr.run=false;if(tr.i>=tr.plan.length){tr.phase='done';st.done=(st.done||[]).concat(today()).slice(-60);save();renderProg();if(window.__NF){renderStatsAdv();if(st.done.length===3&&NATIVE&&PL.InAppReview){setTimeout(()=>{try{PL.InAppReview.requestReview()}catch(x){}},1500)}}}else tr.phase='work';renderTrainer()}
 function renderTrainer(){const el=$('trainer');if(!tr){el.hidden=true;el.innerHTML='';return}
  if(tr.phase==='done'){el.innerHTML=`<h2>¡Sesión ${tr.s} completada!</h2><p>Buen trabajo. Estira 5 minutos y bebe agua. Lo tienes apuntado en Progreso.</p><div class="actions"><button class="btn" data-tr="close">Cerrar</button></div>`;return}
  const it=tr.plan[tr.i],exN=SES[tr.s].indexOf(it.k)+1,next=tr.plan[tr.i+1];
  const head=`<div class="small" style="color:inherit;opacity:.8">Sesión ${tr.s} · ejercicio ${exN} de ${SES[tr.s].length} · serie ${it.set} de ${it.sets}</div>`;
  if(tr.phase==='rest'){el.innerHTML=`${head}<h3>Descansa</h3><div class="clock">${tr.left}</div><p>Siguiente: <b>${esc(next?next.name:'')}</b>${next&&next.set>1?' (serie '+next.set+')':''}</p><div class="actions"><button class="btn" data-tr="skip">Saltar descanso</button><button class="btn ghost" data-tr="close">Salir</button></div>`;return}
  const work=it.secs?(tr.run?`<div class="clock">${tr.left}</div><p>¡Aguanta! Faltan ${tr.left} segundos.</p>`:`<div class="clock">${it.secs} s</div><p>Pulsa <b>Empezar</b> cuando estés en posición.</p>`):`<div class="clock">${esc(it.reps)}</div><p>repeticiones. Hazlas con calma y buena técnica; cuando acabes, pulsa <b>Serie hecha</b>.</p>`;
  const btns=it.secs?(tr.run?`<button class="btn" data-tr="done">Terminar ya</button>`:`<button class="btn" data-tr="go">Empezar</button>`):`<button class="btn" data-tr="done">Serie hecha</button>`;
  el.innerHTML=`${head}<div class="exi"><img src="${imgEx(it.k,tr.l)}" alt="${esc(it.name)}"></div><h3>${esc(it.name)}</h3><ol class="how" style="color:inherit;opacity:.9;text-align:left;max-width:520px">${HOW[it.k][tr.l].map(x=>`<li>${esc(x)}</li>`).join('')}</ol>${work}<div class="actions">${btns}<button class="btn ghost" data-tr="close">Salir</button></div>`}
 function all(rebuild=true){read();compute();renderRes();if(rebuild)buildWeek();renderMenu();renderShop();renderEj();renderCats();renderProg();if(window.__NF){renderFavs();renderPersonas();renderRetos();renderStatsAdv();renderAjustes();scheduleAll()}save()}
 function showTab(t){st.tab=t;document.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===t));try{const sb=document.querySelector(`.tabs button[data-t="${t}"]`);sb&&sb.scrollIntoView({block:'nearest',inline:'nearest'})}catch(e){}['menu','gustos','ejer','compra','prog','ajustes'].forEach(x=>$('s-'+x).hidden=x!==t);if(t==='prog')drawChart();save()}
 IDS.forEach(i=>$(i).addEventListener('input',()=>all(i!=='nivel')));
 document.querySelector('.tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)showTab(b.dataset.t)});
 $('days').addEventListener('click',e=>{const b=e.target.closest('button');if(b){st.day=+b.dataset.day;renderMenu();save()}});
 $('regen').addEventListener('click',()=>{st.seed=(st.seed%9973)+1+Math.floor(Math.random()*97);st.swaps={};all()});
 $('meals').addEventListener('click',e=>{const b=e.target.closest('[data-swap]');if(!b)return;const key=st.day+'-'+b.dataset.swap;st.swaps=st.swaps||{};st.swaps[key]=(st.swaps[key]||0)+1;buildWeek();renderMenu();renderShop();save()});
 $('buscar').addEventListener('input',renderCats);
 $('dietas').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset.diet;st.diet=st.diet.includes(d)?st.diet.filter(x=>x!==d):st.diet.concat(d);all()});
 $('cats').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;
  if(b.dataset.f){const k=b.dataset.f,cur=st.pref[k]||'',nx=cur===''?'fav':cur==='fav'?'no':'';if(nx)st.pref[k]=nx;else delete st.pref[k]}
  else if(b.dataset.all){Object.keys(F).forEach(k=>{if(F[k].c===b.dataset.all&&st.pref[k]==='no')delete st.pref[k]})}
  else if(b.dataset.none){Object.keys(F).forEach(k=>{if(F[k].c===b.dataset.none)st.pref[k]='no'})}
  all()});
 $('reset').addEventListener('click',()=>{st.pref={};st.diet=[];all()});
 $('diasEj').addEventListener('click',e=>{const b=e.target.closest('button');if(b){st.dias=+b.dataset.d;renderEj();save()}});
 $('copy').addEventListener('click',async()=>{const txt=shopList().map(([n,l])=>n.toUpperCase()+'\n'+l.map(([a,b])=>`- ${a}: ${b}`).join('\n')).join('\n\n');
  try{await navigator.clipboard.writeText(txt);$('copyMsg').textContent='Lista copiada. Pégala en WhatsApp o en tus notas.'}catch(e){$('copyMsg').textContent='No se pudo copiar automáticamente; selecciona el texto y cópialo a mano.'}});
 $('pFecha').value=today();
 $('pAdd').addEventListener('click',addWeight);
 $('pPeso').addEventListener('keydown',e=>{if(e.key==='Enter')addWeight()});
 $('pGoal').addEventListener('change',()=>{const g=parseFloat(String($('pGoal').value).replace(',','.'));st.goal=g>=35&&g<=250?g:'';renderProg();save()});
 $('pTable').addEventListener('click',e=>{const b=e.target.closest('[data-del]');if(!b)return;st.log=st.log.filter(x=>x.d!==b.dataset.del);renderProg();save()});
 try{new ResizeObserver(()=>drawChart()).observe($('pFig'))}catch(e){window.addEventListener('resize',()=>drawChart())}
 document.querySelectorAll('[data-train]').forEach(b=>b.addEventListener('click',()=>startTrain(b.dataset.train)));
 $('trainer').addEventListener('click',e=>{const b=e.target.closest('[data-tr]');if(!b||!tr)return;const a=b.dataset.tr;
  if(a==='close'){stopTick();tr=null;renderTrainer()}else if(a==='go'){tr.run=true;tr.left=tr.plan[tr.i].secs;tick(nextStep);renderTrainer()}
  else if(a==='done')nextStep();else if(a==='skip')advance()});

 /* ================= Android, avisos y Premium ================= */
 const NATIVE=!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());
 const PL=NATIVE?window.Capacitor.Plugins:{};
 const PREMIUM_ID='premium_vida',PRECIO='2,99 €';
 const isP=()=>!!st.premium;
 const lockHTML=t=>`<div class="lock"><span class="lk">Premium</span><p>${t}</p><button class="btn alt" data-prem>Ver Premium · ${PRECIO}</button></div>`;
 const toast=t=>{const e=$('toast');e.textContent=t;e.hidden=false;clearTimeout(e._t);e._t=setTimeout(()=>{e.hidden=true},2600)};
 /* --- Temas --- */
 function applyTheme(){const t=TEMAS[isP()?st.tema:'sol']||TEMAS.sol,r=document.documentElement.style;
  if((isP()?st.tema:'sol')==='sol'){r.removeProperty('--sun');r.removeProperty('--tom')}else{r.setProperty('--sun',t[1]);r.setProperty('--tom',t[2])}
  if(NATIVE&&PL.StatusBar){try{PL.StatusBar.setBackgroundColor({color:t[1]});PL.StatusBar.setStyle({style:'LIGHT'})}catch(e){}}}
 /* --- Menús favoritos --- */
 function renderFavs(){const el=$('favs');if(!isP()){el.innerHTML=lockHTML('Guarda los menús que más te gusten y vuelve a ellos cuando quieras.');return}
  const L=st.favs||[];el.innerHTML=`<div class="card"><h3>Mis menús favoritos</h3><div class="tool"><input id="favName" type="text" maxlength="40" placeholder="Nombre, por ejemplo: Semana con pescado" aria-label="Nombre del menú"><button class="btn" id="favSave">Guardar este menú</button></div>${L.length?`<ul class="favl">${L.map((f,i)=>`<li><span><b>${esc(f.n)}</b><small>${esc(f.d)}</small></span><span><button class="mini" data-fload="${i}">Usar</button><button class="mini" data-fdel="${i}">Borrar</button></span></li>`).join('')}</ul>`:'<p class="small">Aún no has guardado ninguno. Cuando un menú te guste, ponle nombre y pulsa Guardar.</p>'}</div>`}
 /* --- Personas en la lista de la compra --- */
 function parejaTxt(){const cur=Math.min(+st.personas||1,isP()?4:2);if(cur===1)return'Cantidades para tu menú de la semana.';
  const r=parejaRatio(),pk=parejaKcal(),pct=Math.round(r*100);
  return`Tu pareja necesita unas <b>${fmt(pk)} kcal al día</b> (tú, ${fmt(calc.t)}). Coméis el mismo menú, pero sus raciones son <b>un ${pct} % de las tuyas</b>${pct<97?' (algo más pequeñas)':pct>103?' (algo más grandes)':''}. La lista ya lo suma.${cur>2?` Las otras ${cur-2} ${cur-2===1?'persona cuenta':'personas cuentan'} con raciones como las tuyas.`:''}`}
 function renderPersonas(){const cur=Math.min(+st.personas||1,isP()?4:2),P=st.pareja;
  const opt=(v,l,x)=>`<option value="${v}"${String(x)===String(v)?' selected':''}>${l}</option>`;
  $('personas').innerHTML=[1,2,3,4].map(n=>`<button data-pers="${n}" aria-pressed="${cur===n}">${['Solo yo','En pareja','3 personas','4 personas'][n-1]}${n>2&&!isP()?' 🔒':''}</button>`).join('')+
  (cur>1?`<div class="pareja"><h4>Datos de tu pareja</h4><div class="grid2">
   <label class="f">Sexo<select data-pz="sexo">${opt('h','Hombre',P.sexo)}${opt('m','Mujer',P.sexo)}</select></label>
   <label class="f">Edad<input data-pz="edad" type="number" min="14" max="90" value="${esc(String(P.edad))}"></label>
   <label class="f">Peso (kg)<input data-pz="peso" type="text" inputmode="decimal" autocomplete="off" value="${esc(String(P.peso))}"></label>
   <label class="f">Altura (cm)<input data-pz="altura" type="number" min="130" max="220" value="${esc(String(P.altura))}"></label>
   <label class="f">Actividad diaria<select data-pz="act">${opt('1.2','Sedentaria',P.act)}${opt('1.375','Ligera',P.act)}${opt('1.55','Moderada',P.act)}${opt('1.725','Alta',P.act)}</select></label>
   <label class="f">¿También quiere perder peso?<select data-pz="dieta">${opt('1','Sí, con déficit',P.dieta?1:0)}${opt('0','No, mantener peso',P.dieta?1:0)}</select></label></div></div>`:'')+
  `<p class="small" id="parejaTxt" style="flex-basis:100%;margin:4px 0 0">${parejaTxt()}</p>`}
 document.addEventListener('input',e=>{const k=e.target&&e.target.dataset&&e.target.dataset.pz;if(!k)return;let v=e.target.value;if(k==='dieta')v=+v;st.pareja={...st.pareja,[k]:v};save();renderShop();const t=$('parejaTxt');if(t)t.innerHTML=parejaTxt()});
 /* --- Retos de 30 días --- */
 function renderRetos(){const el=$('retos'),hoy=today();
  el.innerHTML=`<h2 style="margin-top:28px">Retos de 30 días</h2><p class="help">Un pequeño reto diario que sube poco a poco. Marca cada día cuando lo hagas: si un día fallas, sigues por donde ibas.</p>`+(isP()?'':lockHTML('Elige un reto de 30 días y sigue tu avance día a día.'))+
  `<div class="retos">${RETOS.map(r=>{const s=(st.retos||{})[r.id]||{days:[]},n=s.days.length,dia=Math.min(30,n+1),hecho=s.days.includes(hoy);
   return`<article class="reto${isP()?'':' locked'}"><img src="${r.img}" alt="" loading="lazy"><div><h3>${r.n}</h3><p class="small">${r.txt}</p>
   ${n>=30?`<p><b>¡Reto completado!</b> 30 de 30 días.</p>`:`<p>Día <b>${dia}</b> de 30 · meta de hoy: <b>${fmt(retoMeta(r,dia))} ${r.u}</b></p>`}
   <div class="dots">${Array.from({length:30},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</div>
   ${isP()?`<div class="actions">${n<30?`<button class="btn" data-reto="${r.id}" ${hecho?'disabled':''}>${hecho?'Hecho hoy ✓':'He hecho el de hoy'}</button>`:''}${n?`<button class="mini" data-retoreset="${r.id}">Empezar de nuevo</button>`:''}</div>`:''}</div></article>`}).join('')}</div>`}
 /* --- Estadísticas avanzadas --- */
 function renderStatsAdv(){const el=$('statsAdv');if(!isP()){el.innerHTML=lockHTML('Estadísticas avanzadas: IMC, porcentaje perdido, kilos por mes y entrenos por semana.');return}
  const P=progress(st.log,st.goal,calc.loss),hm=calc.h/100,wk=[3,2,1,0].map(k=>{const end=Date.parse(today())-k*7*864e5;return(st.done||[]).filter(d=>{const t=Date.parse(d);return t>end-7*864e5&&t<=end}).length});
  if(P.n<2){el.innerHTML=`<div class="card"><h3>Estadísticas avanzadas</h3><p class="small">Guarda al menos dos pesos (con una semana de diferencia) para ver tus estadísticas.</p></div>`;return}
  const days=Math.max(1,(Date.parse(P.last.d)-Date.parse(P.first.d))/864e5),pct=P.lost/P.first.w*100,mes=P.lost/days*30,mx=Math.max(1,...wk);
  el.innerHTML=`<div class="card"><h3>Estadísticas avanzadas</h3><div class="pstats">
   <div><b>${n1(P.first.w/(hm*hm))} → ${n1(P.last.w/(hm*hm))}</b><span>IMC al empezar → ahora</span></div>
   <div><b>${n1(Math.abs(pct))} %</b><span>${pct>=0?'Del peso inicial perdido':'Del peso inicial ganado'}</span></div>
   <div><b>${n1(Math.abs(mes))} kg</b><span>${mes>=0?'Pierdes de media al mes':'Ganas de media al mes'}</span></div></div>
   <p class="small" style="margin:4px 0 8px">Entrenos por semana (últimas 4 semanas)</p>
   <div class="wkb">${wk.map((v,i)=>`<div><i style="height:${Math.round(v/mx*100)}%"></i><b>${v}</b><span>${i===3?'Esta':['Hace 3','Hace 2','Pasada'][i]}</span></div>`).join('')}</div></div>`}
 /* --- Avisos (notificaciones locales) --- */
 const AV_IDS=[101,102,201,301,302,303,304,305,306,307];
 async function scheduleAll(){if(!NATIVE||!PL.LocalNotifications)return;const LN=PL.LocalNotifications,a=st.avisos||{};
  try{await LN.cancel({notifications:AV_IDS.map(id=>({id}))})}catch(e){}
  const n=[],hm=t=>{const[h,m]=t.split(':').map(Number);return{hour:h,minute:m}};
  if(a.ayuno&&String(inp.ayuno)!=='0'){const pl=PLANS[inp.ayuno];
   n.push({id:101,title:'Se abre tu ventana de comida',body:`Ya puedes comer: ${pl[0][0].toLowerCase()} a las ${pl[0][1]}. Mira tu menú de hoy.`,schedule:{on:hm(pl[0][1])}});
   n.push({id:102,title:'Última comida del día',body:`A las ${pl[pl.length-1][1]} cenas y empieza tu ayuno. Solo agua, café o infusiones.`,schedule:{on:hm(pl[pl.length-1][1])}})}
  if(a.peso)n.push({id:201,title:'Toca pesarse',body:'Pésate en ayunas y guárdalo en Progreso: tu plan se ajusta solo.',schedule:{on:{weekday:2,hour:8,minute:30}}});
  if(a.entreno){const map={3:['A','','B','','A','',''],4:['A','B','','A','B','',''],5:['A','B','M','A','B','','']}[st.dias],t=hm(a.hora||'19:00');
   map.forEach((v,i)=>{if(v&&v!=='M')n.push({id:301+i,title:`Hoy toca la sesión ${v}`,body:'Unos 25 minutos. Abre NutriAyuno y pulsa Empezar sesión.',schedule:{on:{weekday:(i+1)%7+1,hour:t.hour,minute:t.minute}}})})}
  if(n.length){try{await LN.schedule({notifications:n})}catch(e){toast('No se pudieron programar los avisos')}}}
 async function askNotif(){if(!NATIVE||!PL.LocalNotifications)return true;try{const r=await PL.LocalNotifications.requestPermissions();return r.display==='granted'}catch(e){return false}}
 /* --- Ajustes --- */
 function renderAjustes(){const a=st.avisos||{};
  $('avisos').innerHTML=`<div class="card"><h3>Avisos</h3><p class="help">Notificaciones en tu móvil para no olvidarte. Puedes quitarlas cuando quieras.</p>${NATIVE?'':'<p class="note">Los avisos funcionan en la app de Android. Aquí puedes ver cómo son.</p>'}
   ${[['ayuno','Ayuno','Cuando se abre tu ventana de comida y en la última comida del día.'+(String(inp.ayuno)==='0'?' (Ahora no tienes ayuno elegido.)':'')],['peso','Pesarme','Los lunes a las 8:30, para guardar tu peso en Progreso.'],['entreno','Entrenar','Los días que te toca sesión de ejercicio.']].map(([k,t,d])=>`<label class="sw"><input type="checkbox" data-av="${k}" ${a[k]?'checked':''}><span><b>${t}</b><small>${d}</small></span></label>`).join('')}
   <label class="f" style="max-width:220px;margin-top:8px">Hora del aviso de entreno<input id="avHora" type="time" value="${esc(a.hora||'19:00')}"></label></div>`;
  $('premCard').innerHTML=`<div class="card prem"><h3>NutriAyuno Premium ${isP()?'<span class="ok">Activado ✓</span>':''}</h3><p class="help">Todo lo básico es gratis y lo seguirá siendo. Premium añade extras por un único pago de <b>${PRECIO}</b>, sin suscripción.</p>${premList()}
   <div class="actions">${isP()?'<p><b>¡Gracias por apoyar NutriAyuno!</b></p>':NATIVE?`<button class="btn" id="buyBtn">Desbloquear por ${PRECIO}</button><button class="mini" id="restoreBtn">Ya lo compré: restaurar</button>`:`<button class="btn" id="demoBtn">Probar Premium (demo)</button>`}${!NATIVE&&isP()?'<button class="mini" id="demoOff">Quitar la demo</button>':''}</div></div>`;
  $('temas').innerHTML=`<div class="card"><h3>Colores de la app ${isP()?'':'<span class="lk">Premium</span>'}</h3><div class="seg">${Object.entries(TEMAS).map(([k,t])=>`<button data-tema="${k}" aria-pressed="${(isP()?st.tema:'sol')===k}"><i class="sw2" style="background:${t[1]};border-color:${t[2]}"></i>${t[0]}</button>`).join('')}</div></div>`}
 const premList=()=>`<ul class="plist"><li><b>Lista de la compra para 3 o 4 personas</b>: para toda la familia (en pareja es gratis).</li><li><b>Menús favoritos</b>: guarda tus semanas preferidas y repítelas.</li><li><b>Retos de 30 días</b>: sentadillas, plancha, flexiones y pasos.</li><li><b>Estadísticas avanzadas</b>: IMC, porcentaje perdido, kilos al mes y entrenos por semana.</li><li><b>5 colores</b> para la app.</li></ul>`;
 function openPrem(){$('premSheet').hidden=false;$('premSheetBody').innerHTML=`<h2>NutriAyuno Premium</h2><p>Un único pago de <b>${PRECIO}</b>. Sin suscripción y sin anuncios.</p>${premList()}<div class="actions">${NATIVE?`<button class="btn" id="buyBtn2">Desbloquear por ${PRECIO}</button>`:`<button class="btn" id="demoBtn2">Probar Premium (demo)</button>`}<button class="mini" data-closeprem>Ahora no</button></div>`}
 function setPremium(v,msg){st.premium=!!v;save();applyTheme();renderAll2();if(msg)toast(msg)}
 function renderAll2(){renderFavs();renderPersonas();renderRetos();renderStatsAdv();renderAjustes();renderShop()}
 /* --- Compra con Google Play (cordova-plugin-purchase) --- */
 let store=null;
 function initStore(){if(!NATIVE||!window.CdvPurchase)return;try{const C=window.CdvPurchase;store=C.store;
  store.register([{id:PREMIUM_ID,type:C.ProductType.NON_CONSUMABLE,platform:C.Platform.GOOGLE_PLAY}]);
  store.when().approved(t=>t.verify()).verified(r=>r.finish()).finished(()=>{setPremium(true,'Premium activado. ¡Gracias!')});
  store.when().productUpdated(p=>{if(p.id===PREMIUM_ID&&p.owned&&!st.premium)setPremium(true)});
  store.initialize([C.Platform.GOOGLE_PLAY]).then(()=>{setTimeout(()=>{try{if(store.owned(PREMIUM_ID)&&!st.premium)setPremium(true)}catch(e){}},4000)})}catch(e){store=null}}
 async function buy(){if(!store){toast('La tienda no está disponible. Comprueba tu conexión.');return}
  const p=store.get(PREMIUM_ID),o=p&&p.getOffer();if(!o){toast('Cargando la tienda… vuelve a intentarlo en unos segundos.');return}
  const err=await o.order();if(err&&err.code!==window.CdvPurchase.ErrorCode.PAYMENT_CANCELLED)toast('No se pudo completar la compra.')}
 async function restore(){if(!store){toast('La tienda no está disponible.');return}try{await store.restorePurchases()}catch(e){}setTimeout(()=>{if(store.owned(PREMIUM_ID))setPremium(true,'Compra restaurada');else toast('No encontramos la compra en esta cuenta de Google.')},2500)}
 /* --- Eventos --- */
 document.addEventListener('click',async e=>{const b=e.target.closest('button,[data-closeprem]');if(!b)return;
  if(b.hasAttribute('data-prem')){openPrem();return}
  if(b.hasAttribute('data-closeprem')){$('premSheet').hidden=true;return}
  if(b.id==='buyBtn'||b.id==='buyBtn2'){buy();return}
  if(b.id==='restoreBtn'){restore();return}
  if(b.id==='demoBtn'||b.id==='demoBtn2'){$('premSheet').hidden=true;setPremium(true,'Premium de prueba activado');return}
  if(b.id==='demoOff'){setPremium(false,'Demo de Premium quitada');return}
  if(b.id==='favSave'){const n=($('favName').value||'').trim()||('Menú del '+fdate(today()));st.favs=(st.favs||[]).concat({n,d:fdate(today()),seed:st.seed,swaps:{...(st.swaps||{})}}).slice(-20);save();renderFavs();toast('Menú guardado');return}
  if(b.dataset.fload){const f=st.favs[+b.dataset.fload];st.seed=f.seed;st.swaps={...f.swaps};all();toast('Menú «'+f.n+'» cargado');return}
  if(b.dataset.fdel){st.favs.splice(+b.dataset.fdel,1);save();renderFavs();return}
  if(b.dataset.pers){const n=+b.dataset.pers;if(n>2&&!isP()){openPrem();return}st.personas=n;save();renderPersonas();renderShop();return}
  if(b.dataset.reto){const id=b.dataset.reto,s=st.retos[id]||(st.retos[id]={days:[]});if(!s.days.includes(today())&&s.days.length<30){s.days.push(today());save();renderRetos();toast(s.days.length===30?'¡Reto completado!':'Día '+s.days.length+' hecho')}return}
  if(b.dataset.retoreset){if(b.dataset.sure){delete st.retos[b.dataset.retoreset];save();renderRetos()}else{b.dataset.sure=1;b.textContent='Pulsa otra vez para confirmar'}return}
  if(b.dataset.tema){if(!isP()){openPrem();return}st.tema=b.dataset.tema;save();applyTheme();renderAjustes();return}
  if(b.id==='wipe'){if(b.dataset.sure){try{localStorage.removeItem('enforma2')}catch(x){}location.reload()}else{b.dataset.sure=1;b.textContent='¿Seguro? Pulsa otra vez para borrarlo todo'}return}
 });
 document.addEventListener('change',async e=>{const t=e.target;
  if(t.dataset&&t.dataset.av){const k=t.dataset.av;if(t.checked&&!(await askNotif())){t.checked=false;toast('Activa las notificaciones de NutriAyuno en los ajustes del móvil.');return}
   st.avisos[k]=t.checked;save();scheduleAll();toast(t.checked?'Aviso activado':'Aviso quitado')}
  if(t.id==='avHora'){st.avisos.hora=t.value||'19:00';save();scheduleAll()}});
 /* --- Botón atrás de Android, barra de estado, pantalla de inicio --- */
 if(NATIVE){try{PL.App.addListener('backButton',()=>{if(!$('premSheet').hidden){$('premSheet').hidden=true;return}if(tr){stopTick();tr=null;renderTrainer();return}if(st.tab!=='menu'){showTab('menu');window.scrollTo(0,0);return}PL.App.exitApp()})}catch(e){}
  try{PL.App.addListener('appStateChange',s=>{if(s.isActive){renderProg();renderRetos()}})}catch(e){}
  try{PL.SplashScreen.hide()}catch(e){}}
 const shareBtn=$('copy');if(NATIVE&&PL.Share){shareBtn.textContent='Compartir lista';shareBtn.addEventListener('click',async ev=>{ev.stopImmediatePropagation();const txt=shopList().map(([n,l])=>n.toUpperCase()+'\n'+l.map(([a,b])=>`- ${a}: ${b}`).join('\n')).join('\n\n');try{await PL.Share.share({title:'Lista de la compra',text:txt})}catch(x){}},true)}
 window.__NF={setPremium,openPrem,scheduleAll,isNative:()=>NATIVE};
 window.__TR=()=>tr;
 document.addEventListener('error',e=>{const t=e.target;if(!t||t.tagName!=='IMG')return;if(t.dataset.fb&&!t.dataset.tried){t.dataset.tried=1;t.src=t.dataset.fb}else t.classList.add('noimg')},true);
 /* Flechas en los menús que se deslizan en horizontal */
 function hArrows(el){if(!el||el.dataset.har)return;el.dataset.har=1;const box=document.createElement('div');box.className='hsc';el.parentNode.insertBefore(box,el);box.appendChild(el);
  const mk=(c,t,d)=>{const b=document.createElement('button');b.type='button';b.className='har '+c;b.setAttribute('aria-label',t);b.innerHTML=d<0?'‹':'›';b.addEventListener('click',()=>el.scrollBy({left:d*el.clientWidth*.7,behavior:'smooth'}));box.appendChild(b);return b};
  const L=mk('l','Ver anteriores',-1),Rr=mk('r','Ver más',1);
  const up=()=>{const m=el.scrollWidth-el.clientWidth;L.hidden=el.scrollLeft<4;Rr.hidden=m<=4||el.scrollLeft>=m-4};
  el.addEventListener('scroll',up,{passive:true});addEventListener('resize',up);new MutationObserver(up).observe(el,{childList:true,subtree:true});requestAnimationFrame(up);setTimeout(up,400);el.__har=up}
 hArrows(document.querySelector('.tabs .wrap'));hArrows($('days'));
 applyTheme();initStore();all();showTab(st.tab||'menu');
}
/* Acceso para las pruebas automáticas */
if(typeof window!=='undefined')window.__EF={parejaKcal,parejaRatio,shopMult,RARO,NEED,raroOk,F,DIETS,PLANS,CATS,st,inp,compute,buildWeek,recipe,DISHES,photoFor,cano,RETOS,retoMeta,TEMAS,HOW,imgIng,imgEx,sessionPlan,progress,EX,SES,shopList,tot,blocked,fitsDiet,allowed,get week(){return week},get calc(){return calc},get warns(){return warns},setSt:o=>Object.assign(st,o),setInp:o=>Object.assign(inp,o)};
}
