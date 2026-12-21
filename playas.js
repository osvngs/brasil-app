'use strict';
(()=>{
const $=id=>document.getElementById(id);
const cam='https://maaxcam.com.br/camera/';
// [nombre, latitud, longitud, descripción, cámara]
const playas=[
['Jurerê',-27.438,-48.497,'Norte · aguas tranquilas','jurere-internacional'],
['Canasvieiras',-27.426,-48.460,'Norte · familiar','https://www.youtube.com/results?search_query=Canasvieiras+ao+vivo&sp=EgJAAQ%3D%3D','Buscar transmisión en vivo','Sin cámara fija: la más cercana es Cachoeira do Bom Jesus.'],
['Cachoeira do Bom Jesus',-27.420,-48.428,'Norte · tranquila','cachoeira-do-bom-jesus'],
['Ingleses',-27.435,-48.392,'Norte · con servicios','praia-ingleses'],
['Barra da Lagoa',-27.573,-48.422,'Este · pueblo de pescadores','barra-da-lagoa'],
['Praia Mole',-27.602,-48.431,'Este · olas fuertes','praia-mole'],
['Joaquina',-27.629,-48.446,'Este · surf y dunas','https://www.deolhonomar.com.br/boletins/selecionar/1','Ver cámara y boletín de olas'],
['Campeche',-27.678,-48.478,'Sur · olas','campeche']];
const num=(v,d=0)=>Number.isFinite(v)?v.toLocaleString('es-CL',{maximumFractionDigits:d,minimumFractionDigits:d}):'—';
let data=null,at=0,loading=false,agua=null;
const claves=['jurere','canasvieiras','cachoeira do bom jesus','ingleses','barra da lagoa','praia mole','joaquina','campeche'];
const norm=s=>String(s||'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
const fecha=d=>d?new Date(d+'T12:00:00').toLocaleDateString('es-CL',{day:'numeric',month:'short'}):'';
function aptitud(i){
if(!agua)return '';
const ps=agua.filter(p=>norm(p.BALNEARIO).includes(claves[i]));
if(!ps.length)return '<div class="apt sin">❔ Sin punto de medición del IMA</div>';
const malos=ps.filter(p=>!/^PROPRIO/.test(norm(p.CONDICAO).toUpperCase().replace('PRÓ','PRO'))&&norm(p.CONDICAO)!=='proprio');
const ult=ps.map(p=>p.ULTIMA_COLETA).filter(Boolean).sort().pop();
const cls=!malos.length?'ok':malos.length===ps.length?'no':'parcial';
const txt=!malos.length?'✅ Apta para el baño':malos.length===ps.length?'⛔ No apta para el baño':'⚠️ Apta, salvo '+malos.length+' de '+ps.length+' puntos';
return '<div class="apt '+cls+'"><b>'+txt+'</b><small>'+ps.length+' punto'+(ps.length>1?'s':'')+' medido'+(ps.length>1?'s':'')+(ult?' · muestra del '+fecha(ult):'')+'</small>'+(malos.length&&malos.length<ps.length?'<small>Evita: '+malos.map(p=>esc(p.LOCALIZACAO||p.PONTO_NOME)).join('; ')+'</small>':'')+'</div>';
}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
async function cargarAgua(){
const intentos=[['https://balneabilidade.ima.sc.gov.br/relatorio/mapa',l=>l.filter(p=>norm(p.MUNICIPIO).includes('florian'))],['data/balneabilidade.json',j=>j.pontos]];
for(const [url,pick] of intentos){
try{const r=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(12000)});if(!r.ok)continue;const ps=pick(await r.json());if(Array.isArray(ps)&&ps.length){agua=ps;try{localStorage.setItem('brasil-agua',JSON.stringify(ps))}catch{}draw();return}}catch{}
}
try{agua=JSON.parse(localStorage.getItem('brasil-agua')||'null')}catch{}
$('aguaStatus').textContent=agua?'No se pudo actualizar la calidad del agua; ves la última consulta guardada.':'No se pudo consultar la calidad del agua. Usa el enlace del IMA.';
draw();
}
function draw(){
$('beachList').innerHTML=playas.map(([n,,,desc,c,label,note],i)=>{const d=data?.[i];return '<article class="beach"><h2>'+n+'</h2><small>'+desc+'</small>'+aptitud(i)+(d?'<div class="stats"><span>🌊 '+num(d.sea.wave_height,1)+' m<em>olas</em></span><span>💧 '+num(d.sea.sea_surface_temperature)+'°<em>agua</em></span><span>🌡️ '+num(d.air.temperature_2m)+'°<em>aire</em></span><span>💨 '+num(d.air.wind_speed_10m)+'<em>km/h</em></span><span>☀️ '+num(d.air.uv_index)+'<em>UV</em></span></div>':'')+'<a class="cam" href="'+(c.startsWith('http')?c:cam+c)+'" target="_blank" rel="noopener">📷 '+(label||'Ver cámara en vivo')+'</a>'+(note?'<p><small>'+note+'</small></p>':'')+'</article>'}).join('');
}
async function get(url){
const res=await fetch(url,{signal:AbortSignal.timeout(10000)});
const list=await res.json();
if(list?.reason&&/limit/i.test(list.reason))throw Error('limit');
if(!res.ok)throw Error();
if(!Array.isArray(list)||list.length!==playas.length||!list.every(x=>x.current))throw Error();
return list.map(x=>x.current);
}
async function load(force){
if(force||!agua)cargarAgua();
if(loading||(!force&&data&&Date.now()-at<1800000))return;
loading=true;$('beachStatus').textContent='Actualizando…';
const where='latitude='+playas.map(p=>p[1])+'&longitude='+playas.map(p=>p[2])+'&timezone=America%2FSao_Paulo&current=';
try{
const results=await Promise.allSettled([get('https://marine-api.open-meteo.com/v1/marine?'+where+'wave_height,sea_surface_temperature'),get('https://api.open-meteo.com/v1/forecast?'+where+'temperature_2m,wind_speed_10m,uv_index')]);
const [sea,air]=results.map(r=>r.status==='fulfilled'?r.value:null);
if(!sea&&!air)throw Error(results.some(r=>r.reason?.message==='limit')?'limit':'');
data=playas.map((p,i)=>({sea:sea?.[i]||{},air:air?.[i]||{}}));at=Date.now();
$('beachStatus').textContent='Consultado a las '+new Date(at).toLocaleTimeString('es-CL',{hour:'2-digit',minute:'2-digit'})+'.'+(!sea?' Faltan los datos del mar.':!air?' Faltan los datos del clima.':'');
}catch(e){
$('beachStatus').textContent=e.message==='limit'?'El servicio de datos llegó a su límite diario. Intenta más tarde; las cámaras siguen funcionando.':data?'No se pudo actualizar. Ves los últimos datos consultados a las '+new Date(at).toLocaleTimeString('es-CL',{hour:'2-digit',minute:'2-digit'})+'.':'No se pudieron cargar las condiciones. Revisa tu internet.';
}
loading=false;draw();
}
draw();
$('beachRefresh').onclick=()=>load(true);
window.loadBeaches=load;
})();
