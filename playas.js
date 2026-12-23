'use strict';
(()=>{
const $=id=>document.getElementById(id);
// Cámaras públicas verificadas (diciembre 2026). Algunas pueden estar fuera de línea.
const cams={
jurere:['https://maaxcam.com.br/camera/jurere-internacional','Jurerê Internacional'],
cachoeira:['https://maaxcam.com.br/camera/cachoeira-do-bom-jesus','Cachoeira do Bom Jesus'],
lagoinha:['https://maaxcam.com.br/camera/lagoinha-do-norte','Lagoinha do Norte'],
ingleses:['https://maaxcam.com.br/camera/praia-ingleses','Ingleses'],
santinho:['https://maaxcam.com.br/camera/praia-do-santinho','Santinho (a veces fuera de línea)'],
barra:['https://maaxcam.com.br/camera/barra-da-lagoa','Barra da Lagoa'],
mole:['https://maaxcam.com.br/camera/praia-mole','Praia Mole'],
joaquina:['https://www.deolhonomar.com.br/boletins/selecionar/1','Joaquina (cámara y boletín de olas)'],
lagoa:['https://maaxcam.com.br/camera/rendeiras---lagoa-da-conceicao','Lagoa da Conceição (Rendeiras)'],
campeche:['https://maaxcam.com.br/camera/campeche','Campeche'],
santoantonio:['https://maaxcam.com.br/camera/santo-antonio-de-lisboa','Santo Antônio de Lisboa (a veces fuera de línea)'],
beiramar:['https://maaxcam.com.br/camera/trapiche-beira-mar-norte','Beira-Mar Norte (trapiche)']};
const zonas=['🌅 Norte','🌊 Este','🏝️ Sur','⛵ Bahía norte','🏙️ Centro y continente'];
// [nombre, lat, lon, zona, descripción, nombre(s) IMA, cámara propia o más cercana, ¿es propia?]
const playas=[
['Daniela',-27.452,-48.535,0,'Muy calmada, ideal con niños','daniela','jurere',0],
['Praia do Forte',-27.437,-48.521,0,'Tranquila, junto al fuerte histórico','forte','jurere',0],
['Jurerê Internacional',-27.436,-48.498,0,'Exclusiva, beach clubs','jurere internacional','jurere',1],
['Jurerê',-27.441,-48.487,0,'Tradicional y familiar','jurere','jurere',0],
['Canajurê',-27.431,-48.473,0,'Pequeña y tranquila','canajure','jurere',0],
['Canasvieiras',-27.428,-48.462,0,'Familiar, muchos servicios','canasvieiras','cachoeira',0],
['Cachoeira do Bom Jesus',-27.421,-48.430,0,'Tranquila','cachoeira do bom jesus','cachoeira',1],
['Ponta das Canas',-27.398,-48.430,0,'Calmada, con barcos','ponta das canas','lagoinha',0],
['Lagoinha do Norte',-27.389,-48.421,0,'Pequeña y cristalina','lagoinha do norte','lagoinha',1],
['Praia Brava',-27.398,-48.413,0,'Olas fuertes, gente joven','brava','lagoinha',0],
['Ingleses',-27.434,-48.393,0,'Grande y con servicios','ingleses','ingleses',1],
['Santinho',-27.461,-48.377,0,'Olas, surf y petroglifos','santinho','santinho',1],
['Moçambique',-27.510,-48.405,1,'Larga y salvaje, olas fuertes','mocambique','barra',0],
['Barra da Lagoa',-27.574,-48.423,1,'Pueblo de pescadores','barra da lagoa','barra',1],
['Galheta',-27.594,-48.428,1,'Naturista, acceso por sendero','galheta','mole',0],
['Praia Mole',-27.602,-48.432,1,'Olas fuertes, ambiente joven','mole','mole',1],
['Joaquina',-27.629,-48.447,1,'Surf y dunas','joaquina','joaquina',1],
['Lagoa da Conceição',-27.597,-48.470,1,'Laguna, deportes de agua','lagoa da conceicao','lagoa',1],
['Campeche',-27.680,-48.478,2,'Olas, vista a la isla','campeche','campeche',1],
['Morro das Pedras',-27.716,-48.505,2,'Olas fuertes, poco baño','morro das pedras','campeche',0],
['Armação',-27.747,-48.505,2,'Pescadores, barcos a Ilha do Campeche','armacao do pantano do sul','campeche',0],
['Matadeiro',-27.755,-48.497,2,'Pequeña, se llega caminando','matadouro','campeche',0],
['Lagoinha do Leste',-27.775,-48.487,2,'Paradisíaca, solo por sendero','lagoinha do leste','campeche',0],
['Pântano do Sul',-27.780,-48.508,2,'Pescadores y mariscos','pantano do sul','campeche',0],
['Solidão',-27.796,-48.530,2,'Tranquila y aislada','solidao','campeche',0],
['Lagoa do Peri',-27.728,-48.520,2,'Laguna de agua dulce','lagoa do peri','campeche',0],
['Ribeirão da Ilha',-27.712,-48.565,2,'Colonial, ostras','ribeirao da ilha','campeche',0],
['Tapera',-27.680,-48.560,2,'De barrio, aguas calmas','tapera','campeche',0],
['Base Aérea',-27.668,-48.553,2,'Junto a la base aérea','base aerea','campeche',0],
['Caiacangaçu',-27.735,-48.565,2,'Pequeña, en el sur de la bahía','caiacangacu','campeche',0],
['Santo Antônio de Lisboa',-27.508,-48.520,3,'Atardecer y ostras','santo antonio de lisboa','santoantonio',1],
['Sambaqui',-27.494,-48.530,3,'Tranquila, atardeceres','sambaqui','santoantonio',0],
['Cacupé',-27.540,-48.522,3,'Pequeña, aguas calmas','cacupe','santoantonio',0],
['Beira-Mar Norte',-27.584,-48.545,4,'Costanera del centro','beira-mar norte','beiramar',1],
['José Mendes',-27.610,-48.552,4,'Urbana, al sur del centro','jose mendes','beiramar',0],
['Itaguaçu',-27.613,-48.590,4,'Continente, piedras y atardecer','itaguacu','beiramar',0],
['Bom Abrigo',-27.605,-48.584,4,'Continente, urbana','bom abrigo','beiramar',0],
['Praia do Meio',-27.600,-48.582,4,'Continente, Coqueiros','meio','beiramar',0],
['Saudade',-27.598,-48.580,4,'Continente, Coqueiros','saudade','beiramar',0],
['Balneário',-27.595,-48.578,4,'Continente, Estreito','balneario','beiramar',0],
['Jardim Atlântico',-27.590,-48.590,4,'Continente','jardim atlantico','beiramar',0],
['Palmeiras',-27.603,-48.586,4,'Continente, Coqueiros','palmeiras','beiramar',0]];
const num=(v,d=0)=>Number.isFinite(v)?v.toLocaleString('es-CL',{maximumFractionDigits:d,minimumFractionDigits:d}):'—';
let data=null,at=0,loading=false,agua=null;
const norm=s=>String(s||'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/\s+/g,' ').trim();
const lugar=s=>norm(s).replace(/^praia (d[aeo]s? )?/,'');
const fecha=d=>d?new Date(d+'T12:00:00').toLocaleDateString('es-CL',{day:'numeric',month:'short'}):'';
function aptitud(i){
if(!agua)return '';
const ps=agua.filter(p=>lugar(p.BALNEARIO)===playas[i][5]&&/^(im)?proprio$/.test(norm(p.CONDICAO)));
if(!ps.length)return '<div class="apt sin">❔ El IMA no mide esta playa</div>';
const malos=ps.filter(p=>norm(p.CONDICAO)==='improprio');
const ult=ps.map(p=>p.ULTIMA_COLETA).filter(Boolean).sort().pop();
const cls=!malos.length?'ok':malos.length===ps.length?'no':'parcial';
const txt=!malos.length?'✅ Apta para el baño':malos.length===ps.length?'⛔ No apta para el baño':'⚠️ Apta, salvo '+malos.length+' de '+ps.length+' puntos';
return '<div class="apt '+cls+'"><b>'+txt+'</b><small>'+ps.length+' punto'+(ps.length>1?'s':'')+' medido'+(ps.length>1?'s':'')+(ult?' · muestra del '+fecha(ult):'')+'</small>'+(malos.length&&malos.length<ps.length?'<small>Evita: '+malos.map(p=>esc(p.LOCALIZACAO||p.PONTO_NOME)).join('; ')+'</small>':'')+'</div>';
}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
async function cargarAgua(){
const intentos=[['data/balneabilidade.json',j=>j.pontos],['https://balneabilidade.ima.sc.gov.br/relatorio/mapa',l=>l.filter(p=>norm(p.MUNICIPIO).includes('florian'))]];
for(const [url,pick] of intentos){
try{const r=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(12000)});if(!r.ok)continue;const ps=pick(await r.json());if(Array.isArray(ps)&&ps.length){agua=ps;try{localStorage.setItem('brasil-agua',JSON.stringify(ps))}catch{}draw();return}}catch{}
}
try{agua=JSON.parse(localStorage.getItem('brasil-agua')||'null')}catch{}
$('aguaStatus').textContent=agua?'No se pudo actualizar la calidad del agua; ves la última consulta guardada.':'No se pudo consultar la calidad del agua. Usa el enlace del IMA.';
draw();
}
function tarjeta(i){
const [n,,,,desc,,c,propia]=playas[i],d=data?.[i],[url,camNombre]=cams[c];
return '<article class="beach"><h2>'+n+'</h2><small>'+desc+'</small>'+aptitud(i)+(d?'<div class="stats"><span>🌊 '+num(d.sea.wave_height,1)+' m<em>olas</em></span><span>💧 '+num(d.sea.sea_surface_temperature)+'°<em>agua</em></span><span>🌡️ '+num(d.air.temperature_2m)+'°<em>aire</em></span><span>💨 '+num(d.air.wind_speed_10m)+'<em>km/h</em></span><span>☀️ '+num(d.air.uv_index)+'<em>UV</em></span></div>':'')+'<a class="cam'+(propia?'':' near')+'" href="'+url+'" target="_blank" rel="noopener">📷 '+(propia?'Ver cámara en vivo':'Cámara más cercana: '+camNombre)+'</a></article>';
}
let userMoved=false; for(const type of ['wheel','touchmove','keydown'])window.addEventListener(type,()=>{userMoved=true},{passive:true}); function showBeach(name){userMoved=false;
 const card=[...$('beachList').querySelectorAll('.beach')].find(c=>c.querySelector('h2').textContent===name);
 if(!card)return;
 card.closest('details').open=true;
 card.tabIndex=-1;
 card.focus({preventScroll:true});
 card.scrollIntoView({block:'center'});
}
window.showBeach=showBeach;
function draw(){
const current=document.querySelector('#beachList .beach:focus');
const keep=current && !document.getElementById('beaches').hidden && !userMoved;
const abiertas=[...document.querySelectorAll('#beachList details[open]')].map(x=>x.dataset.z);
$('beachList').innerHTML=zonas.map((z,zi)=>{const idx=playas.map((p,i)=>p[3]===zi?i:-1).filter(i=>i>=0);
const ok=agua?idx.filter(i=>/class="apt ok/.test(aptitud(i))).length:null;
return '<details class="zona" data-z="'+zi+'"'+(abiertas.includes(String(zi))||(!abiertas.length&&zi<2)?' open':'')+'><summary>'+z+' <span class="count">'+idx.length+'</span>'+(ok!==null?'<small class="zok">✅ '+ok+(ok===1?' apta':' aptas')+'</small>':'')+'</summary>'+idx.map(tarjeta).join('')+'</details>'}).join('');
if(keep)showBeach(current.querySelector('h2').textContent);
}
async function get(url){
const res=await fetch(url,{signal:AbortSignal.timeout(10000)});
const list=await res.json();
if(list?.reason&&/limit/i.test(list.reason))throw Error('limit');
if(!res.ok)throw Error();
if(!Array.isArray(list)||list.length!==playas.length||!list.every(x=>x.current))throw Error();
return list.map(x=>x.current);
}
function updateCoast(){
 const label=$('weather'),button=document.querySelector('#home .spot');
 if(!label||!button)return;
 const fresh=Date.now()-at<1800000;
 const air=fresh&&data?.[playas.findIndex(p=>p[0]==='Beira-Mar Norte')]?.air;
 const sky=c=>!Number.isFinite(c)?'':c===0?'Despejado':c<3?'Parcialmente nublado':c===3?'Nublado':c<=48?'Niebla':c<60?'Llovizna':c<70?'Lluvia':c<80?'Nieve':c<85?'Chubascos':c<95?'Nieve':'Tormenta';
 const waiting=loading?'Consultando el tiempo…':'Clima no disponible';
 label.textContent=Number.isFinite(air?.temperature_2m)?[num(air.temperature_2m)+' °C',sky(air.weather_code),air.time?.slice(11,16)].filter(Boolean).join(' · '):waiting;
 const candidates=[];
 if(fresh)data?.forEach(({air:a},i)=>{
   if(playas[i][3]===4||![a.precipitation,a.wind_speed_10m,a.weather_code].every(Number.isFinite))return;
   if(a.precipitation!==0||a.weather_code>3)return;
   candidates.push({name:playas[i][0],wind:a.wind_speed_10m,code:a.weather_code});
 });
 candidates.sort((a,b)=>a.wind-b.wind||a.code-b.code);
 const best=candidates[0];
 if(best){
   button.dataset.beach=best.name;
   button.querySelector('span').textContent='PLAYA DESTACADA · AHORA';
   button.querySelector('strong').textContent=best.name+' ↗';
   $('reason').textContent='Sin lluvia · '+num(best.wind)+' km/h de viento';
 }else{
   delete button.dataset.beach;
   button.querySelector('span').textContent='COSTA DE FLORIANÓPOLIS';
   button.querySelector('strong').textContent='Explorar playas ↗';
   $('reason').textContent=loading?'Comparando condiciones…':Number.isFinite(air?.precipitation)?'Sin destacada por ahora':'Sin datos recientes para comparar';
 }
}
window.updateCoast=updateCoast;

async function load(force){
if(force||!agua)cargarAgua();
if(loading||(!force&&data&&Date.now()-at<1800000))return;
loading=true;updateCoast();$('beachStatus').textContent='Actualizando…';
const where='latitude='+playas.map(p=>p[1])+'&longitude='+playas.map(p=>p[2])+'&timezone=America%2FSao_Paulo&current=';
try{
const results=await Promise.allSettled([get('https://marine-api.open-meteo.com/v1/marine?'+where+'wave_height,sea_surface_temperature'),get('https://api.open-meteo.com/v1/forecast?'+where+'temperature_2m,wind_speed_10m,uv_index,weather_code,precipitation')]);
const [sea,air]=results.map(r=>r.status==='fulfilled'?r.value:null);
if(!sea&&!air)throw Error(results.some(r=>r.reason?.message==='limit')?'limit':'');
data=playas.map((p,i)=>({sea:sea?.[i]||{},air:air?.[i]||{}}));at=Date.now();
$('beachStatus').textContent='Consultado a las '+new Date(at).toLocaleTimeString('es-CL',{hour:'2-digit',minute:'2-digit'})+'.'+(!sea?' Faltan los datos del mar.':!air?' Faltan los datos del clima.':'');
}catch(e){
$('beachStatus').textContent=e.message==='limit'?'El servicio de datos llegó a su límite diario. Intenta más tarde; las cámaras siguen funcionando.':data?'No se pudo actualizar. Ves los últimos datos consultados a las '+new Date(at).toLocaleTimeString('es-CL',{hour:'2-digit',minute:'2-digit'})+'.':'No se pudieron cargar las condiciones. Revisa tu internet.';
}
loading=false;draw();updateCoast();
}
draw();
$('beachRefresh').onclick=()=>load(true);
window.loadBeaches=load;
const resume=()=>{if(!document.hidden)load(false)};
window.addEventListener('online',resume);
document.addEventListener('visibilitychange',resume);
setInterval(resume,60000);
})();
