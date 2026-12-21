'use strict';
(()=>{
const $=id=>document.getElementById(id);
const cam='https://maaxcam.com.br/camera/';
// [nombre, latitud, longitud, descripción, cámara]
const playas=[
['Jurerê',-27.438,-48.497,'Norte · aguas tranquilas','jurere-internacional'],
['Canasvieiras',-27.426,-48.460,'Norte · familiar',''],
['Cachoeira do Bom Jesus',-27.420,-48.428,'Norte · tranquila','cachoeira-do-bom-jesus'],
['Ingleses',-27.435,-48.392,'Norte · con servicios','praia-ingleses'],
['Barra da Lagoa',-27.573,-48.422,'Este · pueblo de pescadores','barra-da-lagoa'],
['Praia Mole',-27.602,-48.431,'Este · olas fuertes','praia-mole'],
['Joaquina',-27.629,-48.446,'Este · surf y dunas',''],
['Campeche',-27.678,-48.478,'Sur · olas','campeche']];
const num=(v,d=0)=>Number.isFinite(v)?v.toLocaleString('es-CL',{maximumFractionDigits:d,minimumFractionDigits:d}):'—';
let data=null,at=0,loading=false;
function draw(){
$('beachList').innerHTML=playas.map(([n,,,desc,c],i)=>{const d=data?.[i];return '<article><h2>'+n+'</h2><small>'+desc+'</small>'+(d?'<p>🌊 Olas '+num(d.sea.wave_height,1)+' m · 💧 Agua '+num(d.sea.sea_surface_temperature)+' °C<br>🌡️ Aire '+num(d.air.temperature_2m)+' °C · 💨 Viento '+num(d.air.wind_speed_10m)+' km/h · ☀️ UV '+num(d.air.uv_index)+'</p>':'')+(c?'<p><a href="'+cam+c+'" target="_blank" rel="noopener">📷 Ver cámara en vivo</a></p>':'<p><small>Sin cámara enlazada.</small></p>')+'</article>'}).join('');
}
async function get(url){
const res=await fetch(url,{signal:AbortSignal.timeout(10000)});
if(!res.ok)throw Error();
const list=await res.json();
if(!Array.isArray(list)||list.length!==playas.length||!list.every(x=>x.current))throw Error();
return list.map(x=>x.current);
}
async function load(force){
if(loading||(!force&&data&&Date.now()-at<1800000))return;
loading=true;$('beachStatus').textContent='Actualizando…';
const where='latitude='+playas.map(p=>p[1])+'&longitude='+playas.map(p=>p[2])+'&timezone=America%2FSao_Paulo&current=';
try{
const results=await Promise.allSettled([get('https://marine-api.open-meteo.com/v1/marine?'+where+'wave_height,sea_surface_temperature'),get('https://api.open-meteo.com/v1/forecast?'+where+'temperature_2m,wind_speed_10m,uv_index')]);
const [sea,air]=results.map(r=>r.status==='fulfilled'?r.value:null);
if(!sea&&!air)throw Error();
data=playas.map((p,i)=>({sea:sea?.[i]||{},air:air?.[i]||{}}));at=Date.now();
$('beachStatus').textContent='Consultado a las '+new Date(at).toLocaleTimeString('es-CL',{hour:'2-digit',minute:'2-digit'})+'.'+(!sea?' Faltan los datos del mar.':!air?' Faltan los datos del clima.':'');
}catch{
$('beachStatus').textContent=data?'No se pudo actualizar. Ves los últimos datos consultados a las '+new Date(at).toLocaleTimeString('es-CL',{hour:'2-digit',minute:'2-digit'})+'.':'No se pudieron cargar las condiciones. Revisa tu internet.';
}
loading=false;draw();
}
draw();
$('beachRefresh').onclick=()=>load(true);
window.loadBeaches=load;
})();
