'use strict';
(()=>{
const $=id=>document.getElementById(id);
// Cámaras públicas verificadas (diciembre 2026). Algunas pueden estar fuera de línea.
// Suelen estar fuera de línea: no se ofrecen como cámara cercana de otra playa.
const flakyCams=['santinho','santoantonio'];
const cams={
jurere:['https://maaxcam.com.br/camera/jurere-internacional','Jurerê Internacional'],
cachoeira:['https://maaxcam.com.br/camera/cachoeira-do-bom-jesus','Cachoeira do Bom Jesus'],
lagoinha:['https://maaxcam.com.br/camera/lagoinha-do-norte','Lagoinha do Norte'],
ingleses:['https://maaxcam.com.br/camera/praia-ingleses','Ingleses'],
santinho:['https://maaxcam.com.br/camera/praia-do-santinho','Santinho (a veces fuera de línea)'],
barra:['https://maaxcam.com.br/camera/barra-da-lagoa','Barra da Lagoa'],
mole:['https://maaxcam.com.br/camera/praia-mole','Praia Mole'],
joaquina:['https://www.deolhonomar.com.br/boletins/fullscreen/1','Joaquina'],
lagoa:['https://maaxcam.com.br/camera/rendeiras---lagoa-da-conceicao','Rendeiras · Lagoa da Conceição'],
campeche:['https://maaxcam.com.br/camera/campeche','Campeche'],
santoantonio:['https://maaxcam.com.br/camera/santo-antonio-de-lisboa','Santo Antônio de Lisboa (a veces fuera de línea)'],
beiramar:['https://maaxcam.com.br/camera/trapiche-beira-mar-norte','Beira-Mar Norte (trapiche)']};
const zonas=['🌅 Norte','🌊 Este','🏝️ Sur','⛵ Bahía norte','🏙️ Centro y continente'];
// [nombre, lat, lon, zona, descripción, nombre(s) IMA, cámara local o null, acceso a cámara local]
const playas=[
['Daniela',-27.452,-48.535,0,'Muy calmada, ideal con niños','daniela',null,0],
['Praia do Forte',-27.437,-48.521,0,'Tranquila, junto al fuerte histórico','forte',null,0],
['Jurerê Internacional',-27.436,-48.498,0,'Exclusiva, beach clubs','jurere internacional','jurere',1],
['Jurerê',-27.441,-48.487,0,'Tradicional y familiar','jurere',null,0],
['Canajurê',-27.431,-48.473,0,'Pequeña y tranquila','canajure',null,0],
['Canasvieiras',-27.428,-48.462,0,'Familiar, muchos servicios','canasvieiras',null,0],
['Cachoeira do Bom Jesus',-27.421,-48.430,0,'Tranquila','cachoeira do bom jesus','cachoeira',1],
['Ponta das Canas',-27.398,-48.430,0,'Calmada, con barcos','ponta das canas',null,0],
['Lagoinha do Norte',-27.389,-48.421,0,'Pequeña y cristalina','lagoinha do norte','lagoinha',1],
['Praia Brava',-27.398,-48.413,0,'Olas fuertes, gente joven','brava','brava',0],
['Ingleses',-27.434,-48.393,0,'Grande y con servicios','ingleses','ingleses',1],
['Santinho',-27.461,-48.377,0,'Olas, surf y petroglifos','santinho','santinho',1],
['Moçambique',-27.510,-48.405,1,'Larga y salvaje, olas fuertes','mocambique',null,0],
['Barra da Lagoa',-27.574,-48.423,1,'Pueblo de pescadores','barra da lagoa','barra',1],
['Galheta',-27.594,-48.428,1,'Naturista, acceso por sendero','galheta',null,0],
['Praia Mole',-27.602,-48.432,1,'Olas fuertes, ambiente joven','mole','mole',1],
['Joaquina',-27.629,-48.447,1,'Surf y dunas','joaquina','joaquina',1],
['Lagoa da Conceição',-27.597,-48.470,1,'Laguna, deportes de agua','lagoa da conceicao','lagoa',1],
['Campeche',-27.680,-48.478,2,'Olas, vista a la isla','campeche','campeche',1],
['Morro das Pedras',-27.716,-48.505,2,'Olas fuertes, poco baño','morro das pedras','morro',0],
['Armação',-27.747,-48.505,2,'Pescadores, barcos a Ilha do Campeche','armacao do pantano do sul','armacao',0],
['Matadeiro',-27.755,-48.497,2,'Pequeña, se llega caminando','matadeiro',null,0],
['Lagoinha do Leste',-27.775,-48.487,2,'Paradisíaca, solo por sendero','lagoinha do leste',null,0],
['Pântano do Sul',-27.780,-48.508,2,'Pescadores y mariscos','pantano do sul',null,0],
['Solidão',-27.796,-48.530,2,'Tranquila y aislada','solidao',null,0],
['Lagoa do Peri',-27.728,-48.520,2,'Laguna de agua dulce','lagoa do peri',null,0],
['Ribeirão da Ilha',-27.712,-48.565,2,'Colonial, ostras','ribeirao da ilha',null,0],
['Tapera',-27.680,-48.560,2,'De barrio, aguas calmas','tapera',null,0],
['Base Aérea',-27.668,-48.553,2,'Junto a la base aérea','base aerea',null,0],
['Caiacangaçu',-27.735,-48.565,2,'Pequeña, en el sur de la bahía','caiacangacu',null,0],
['Santo Antônio de Lisboa',-27.508,-48.520,3,'Atardecer y ostras','santo antonio de lisboa','santoantonio',1],
['Sambaqui',-27.494,-48.530,3,'Tranquila, atardeceres','sambaqui',null,0],
['Cacupé',-27.540,-48.522,3,'Pequeña, aguas calmas','cacupe',null,0],
['Beira-Mar Norte',-27.584,-48.545,4,'Costanera del centro','beira-mar norte','beiramar',1],
['José Mendes',-27.610,-48.552,4,'Urbana, al sur del centro','jose mendes',null,0],
['Itaguaçu',-27.613,-48.590,4,'Continente, piedras y atardecer','itaguacu',null,0],
['Bom Abrigo',-27.605,-48.584,4,'Continente, urbana','bom abrigo',null,0],
['Praia do Meio',-27.600,-48.582,4,'Continente, Coqueiros','meio',null,0],
['Saudade',-27.598,-48.580,4,'Continente, Coqueiros','saudade',null,0],
['Balneário',-27.595,-48.578,4,'Continente, Estreito','balneario',null,0],
['Jardim Atlântico',-27.590,-48.590,4,'Continente','jardim atlantico',null,0],
['Palmeiras',-27.603,-48.586,4,'Continente, Coqueiros','palmeiras',null,0]];
const num=(v,d=0)=>Number.isFinite(v)?v.toLocaleString('es-CL',{maximumFractionDigits:d,minimumFractionDigits:d}):'—';
let data=null,at=0,loading=false,agua=null;
const norm=s=>String(s||'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/\s+/g,' ').trim();
const lugar=s=>norm(s).replace(/^praia (d[aeo]s? )?/,'');
const fecha=d=>d?new Date(d+'T12:00:00').toLocaleDateString('es-CL',{day:'numeric',month:'short'}):'';
// Resumen del IMA para una playa: ok, parcial (algún punto no apto), no o sin (sin medición vigente).
function estadoAgua(i){
const ps=(agua||[]).filter(p=>lugar(p.BALNEARIO)===playas[i][5]&&/^(im)?proprio$/.test(norm(p.CONDICAO)));
const malos=ps.filter(p=>norm(p.CONDICAO)==='improprio');
const cls=!ps.length?'sin':!malos.length?'ok':malos.length===ps.length?'no':'parcial';
const txt={sin:agua?'Sin mediciones del IMA':'Sin datos de calidad del agua',ok:'Agua apta según IMA',no:'Agua no apta según IMA',parcial:'Agua no apta en '+malos.length+' de '+ps.length+' puntos'}[cls];
return {cls,txt,ps,malos};
}
function aptitud(i){
const {cls,txt,ps,malos}=estadoAgua(i);
if(cls==='sin')return '<div class="apt sin">'+txt+'</div>';
const ult=ps.map(p=>p.ULTIMA_COLETA).filter(Boolean).sort().pop();
return '<div class="apt '+cls+'"><b>'+txt+'</b><small>'+ps.length+' punto'+(ps.length>1?'s':'')+' medido'+(ps.length>1?'s':'')+(ult?' · muestra del '+fecha(ult):'')+'</small>'+(cls==='parcial'?'<small>Evita: '+malos.map(p=>esc(p.LOCALIZACAO||p.PONTO_NOME)).join('; ')+'</small>':'')+'</div>';
}
const posicion=p=>{const c=[parseFloat(p.LATITUDE),parseFloat(p.LONGITUDE)];return c.every(Number.isFinite)?c:null};
// Ubicación en el mapa: el punto de muestreo más central; sin mediciones, la coordenada de la lista.
function ubicacion(i){
const cs=estadoAgua(i).ps.map(posicion).filter(Boolean);
if(!cs.length)return [playas[i][1],playas[i][2]];
const suma=c=>cs.reduce((t,o)=>t+Math.hypot(o[0]-c[0],o[1]-c[1]),0);
return cs.reduce((a,b)=>suma(b)<suma(a)?b:a);
}
const ruta=i=>'https://www.google.com/maps/dir/?api=1&amp;destination='+encodeURIComponent(playas[i][0]+', Florianópolis, Santa Catarina, Brasil');
let visibles=new Set();
window.coast={playas,zonas,esc,place:ubicacion,badge:aptitud,route:ruta,shown:()=>visibles,
water:i=>{const e=estadoAgua(i);return {cls:e.cls,txt:e.txt,puntos:e.ps.map(p=>({pos:posicion(p),malo:e.malos.includes(p),donde:p.LOCALIZACAO||p.PONTO_NOME}))}}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
async function cargarAgua(){
const intentos=[['data/balneabilidade.json',j=>j.pontos],['https://balneabilidade.ima.sc.gov.br/relatorio/mapa',l=>l.filter(p=>norm(p.MUNICIPIO).includes('florian'))]];
for(const [url,pick] of intentos){
try{const r=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(12000)});if(!r.ok)continue;const ps=pick(await r.json());if(Array.isArray(ps)&&ps.length){$('aguaStatus').textContent='';agua=ps;try{localStorage.setItem('brasil-agua',JSON.stringify(ps))}catch{}draw();return}}catch{}
}
try{agua=JSON.parse(localStorage.getItem('brasil-agua')||'null')}catch{}
$('aguaStatus').textContent=agua?'No se pudo actualizar la calidad del agua; ves la última consulta guardada.':'No se pudo consultar la calidad del agua. Usa el enlace del IMA.';
draw();
}
const paths={
 sync:'M20 10a8 8 0 1 0-2 8M20 4v6h-6',
 wave:'M2 8q3-3 6 0t6 0t7 0M2 13q3-3 6 0t6 0t7 0M2 18q3-3 6 0t6 0t7 0',
 drop:'M12 2Q5 11 5 15a7 7 0 0 0 14 0Q19 11 12 2ZM9 15q0 3 3 3',
 temp:'M9 13V5a3 3 0 0 1 6 0v8a5 5 0 1 1-6 0M12 9v9M18 6h3M18 10h2',
 wind:'M2 8h10a3 3 0 1 0-3-3M2 12h17a2 2 0 1 0-2-2M2 16h12a3 3 0 1 1-3 3',
 sun:'M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
 cam:'M2 6h13v12H2zM15 10l7-4v12l-7-4',
 route:'M3 11L21 3l-8 18-2-8z',
 heart:'M12 21L3 12C-2 4 8 0 12 7c4-7 14-3 9 5Z'
};
const icon=k=>'<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[k]+'"/></svg>';
$('beachRefresh').innerHTML=icon('sync');
const savedKey='floripa-playas-v1';
let saved=new Set(),onlySaved=false;
try{saved=new Set(JSON.parse(localStorage.getItem(savedKey)||'[]'))}catch{}
function countSaved(){
 $('savedOnly').textContent='Favoritas · '+saved.size;
 $('savedOnly').setAttribute('aria-pressed',String(onlySaved));
 $('allCoast').setAttribute('aria-pressed',String(!onlySaved));
}
const search=$('findCoast'),kind=$('kind');
function clearCoast(){search.value='';kind.value='';onlySaved=false;filterCoast()}
search.oninput=filterCoast;
kind.onchange=filterCoast;
$('clearCoast').onclick=clearCoast;
function filterCoast(){
 const q=norm(search.value),type=kind.value;
 let matches=0;
 visibles=new Set();
 $('clearCoast').hidden=!q&&!type&&!onlySaved;
 countSaved();
 document.querySelectorAll('#beachList .zona').forEach(zone=>{
  let total=0;
  zone.querySelectorAll('.beach').forEach(card=>{
   const idx=Number(card.querySelector('.saveBeach').dataset.idx);
   const [name,,,z,desc,,key,own]=playas[idx];
   const tags={surf:/surf|olas/i.test(desc),family:/familiar|niños/i.test(desc),walk:/sendero|caminando/i.test(desc),cam:!!own,lake:/laguna/i.test(desc)};
   card.hidden=(onlySaved&&!saved.has(name))||!norm(name+' '+zonas[z].split(' ').slice(1).join(' ')).includes(q)||(type&&!tags[type]);
   if(!card.hidden){total++;visibles.add(idx)}
  });
  zone.hidden=!total;
  zone.querySelector('.count').textContent=total;
  matches+=total;if((onlySaved||q||type)&&total)zone.open=true;
 });
 $('emptySaved').hidden=matches>0;
 $('emptySaved').textContent=onlySaved&&!saved.size?'Toca el corazón de una playa para guardarla aquí.':'No hay playas con esos filtros. Prueba con otra zona o pulsa Limpiar.';
 window.paintMap?.();
}
$('savedOnly').onclick=()=>{onlySaved=true;filterCoast()};
$('allCoast').onclick=()=>{onlySaved=false;filterCoast()};
$('beachList').addEventListener('click',e=>{
 const btn=e.target.closest('.saveBeach');if(!btn)return;
 const name=playas[btn.dataset.idx][0];
 if(saved.has(name))saved.delete(name);else saved.add(name);
 btn.setAttribute('aria-pressed',String(saved.has(name)));
 try{localStorage.setItem(savedKey,JSON.stringify([...saved]))}catch{$('aguaStatus').textContent='Las favoritas solo durarán durante esta sesión.'}
 filterCoast();
});
const viewer=document.createElement('dialog');
viewer.className='camViewer';
viewer.setAttribute('aria-label','Ver cámara');
document.body.append(viewer);
viewer.addEventListener('close',()=>viewer.replaceChildren());
$('beachList').addEventListener('click',e=>{
 const play=e.target.closest('button[data-watch]');
 if(!play)return;
 const [url,name]=cams[play.dataset.watch];
 const provider=play.dataset.watch==='joaquina'?'De Olho no Mar':'MaaxCam';
 viewer.innerHTML='<div><b>'+name+(play.dataset.near?' · No es la playa exacta':'')+'</b><button aria-label="Cerrar cámara">×</button></div><iframe title="Cámara de '+name+'" allowfullscreen allow="fullscreen; autoplay" src="'+url+'"></iframe><a href="'+url+'" target="_blank" rel="noopener">Abrir en '+provider+' ↗</a>';
 viewer.querySelector('button').onclick=()=>viewer.close();
 viewer.showModal();
});
const photos={"Daniela":["Guia Floripa","https://guiafloripa.com.br/turismo/praias/daniela","https://guiafloripa.com.br/wp-content/uploads/2019/11/praia-da-daniela-600x400.jpg"],"Praia do Forte":["Guia Floripa","https://guiafloripa.com.br/turismo/praias/praia-do-forte","https://guiafloripa.com.br/wp-content/uploads/2020/01/praia-do-forte3-600x400.jpg"],"Jurerê Internacional":["Guia Floripa","https://guiafloripa.com.br/turismo/praias/jurere-internacional","https://guiafloripa.com.br/wp-content/uploads/2020/12/jurere-internacional-600-7.jpg"],"Jurerê":["Guia Floripa","https://guiafloripa.com.br/turismo/praias/jurere-tradicional","https://guiafloripa.com.br/wp-content/uploads/2020/11/jurere-600.jpg"],"Canajurê":["Visite Floripa","https://visitefloripa.com.br/o-que-ver/praia-de-canajure/","https://cms.visitefloripa.com.br/wp-content/uploads/2024/04/Praia-de-Canajure-1.jpeg"],"Canasvieiras":["Guia Floripa","https://guiafloripa.com.br/turismo/praias/canasvieiras","https://guiafloripa.com.br/wp-content/uploads/2011/09/praia-de-canasvieiras-600x400.jpg"],"Cachoeira do Bom Jesus":["Guia Floripa","https://guiafloripa.com.br/turismo/praias/cachoeira-do-bom-jesus","https://guiafloripa.com.br/wp-content/uploads/2019/11/praia-da-cachoeira-do-bom-jesus-600x400.jpg"],"Ponta das Canas":["Guia Floripa","https://guiafloripa.com.br/turismo/praias/ponta-das-canas","https://guiafloripa.com.br/wp-content/uploads/2020/01/ponta-das-canas3-600x400.jpg"],"Lagoinha do Norte":["Guia Floripa","https://guiafloripa.com.br/turismo/praias/lagoinha","https://guiafloripa.com.br/wp-content/uploads/2019/11/praia-da-lagoinha-600x400.jpg"],"Praia Brava":["Guia Floripa","https://guiafloripa.com.br/turismo/praias/praia-brava","https://guiafloripa.com.br/wp-content/uploads/2020/01/praia-brava-floripa-600x400.jpg"],"Ingleses":["Guia Floripa","https://guiafloripa.com.br/turismo/praias/ingleses","https://guiafloripa.com.br/wp-content/uploads/2020/06/praia-dos-ingleses-dunas2-600x400.jpg"],"Santinho":["Guia Floripa","https://guiafloripa.com.br/turismo/praias/praia-do-santinho","https://guiafloripa.com.br/wp-content/uploads/2019/11/praia-do-santinho2-600x400.jpg"],"Moçambique":["Guia Floripa","https://guiafloripa.com.br/turismo/praias/praia-mocambique","https://guiafloripa.com.br/wp-content/uploads/2019/12/praia-do-mocambique-600x400.jpg"],"Barra da Lagoa":["Guia Floripa","https://guiafloripa.com.br/turismo/praias/barra-da-lagoa","https://guiafloripa.com.br/wp-content/uploads/2010/08/praia-da-barra-da-lagoa4-600x400.jpg"],"Galheta":["Guia Floripa","https://guiafloripa.com.br/turismo/praias/galheta","https://guiafloripa.com.br/wp-content/uploads/2019/11/praia-da-galheta-600x400.jpg"],"Praia Mole":["Guia Floripa","https://guiafloripa.com.br/turismo/praias/praia-mole","https://guiafloripa.com.br/wp-content/uploads/2020/01/praia-mole-600x400.jpg"],"Joaquina":["Guia Floripa","https://guiafloripa.com.br/turismo/praias/joaquina","https://guiafloripa.com.br/wp-content/uploads/2010/07/praia-da-joaquina-600x400.jpg"],"Lagoa da Conceição":["Guia Floripa","https://guiafloripa.com.br/turismo/praias/lagoa-da-conceicao","https://guiafloripa.com.br/wp-content/uploads/2019/12/lagoa-da-conceicao2-600x400.jpg"],"Campeche":["Guia Floripa","https://guiafloripa.com.br/turismo/praias/campeche","https://guiafloripa.com.br/wp-content/uploads/2020/02/dunas-do-campeche-600x400.jpg"],"Morro das Pedras":["Guia Floripa","https://guiafloripa.com.br/turismo/praias/morro-das-pedras","https://guiafloripa.com.br/wp-content/uploads/2013/09/praia-do-morro-das-pedras-600x400.jpg"],"Armação":["Guia Floripa","https://guiafloripa.com.br/turismo/praias/praia-da-armacao","https://guiafloripa.com.br/wp-content/uploads/2010/07/praia-da-armacao-drone2-600x400.jpg"],"Matadeiro":["Guia Floripa","https://guiafloripa.com.br/turismo/praias/praia-matadeiro","https://guiafloripa.com.br/wp-content/uploads/2010/08/praia-do-matadeiro2-600x400.jpg"],"Lagoinha do Leste":["Guia Floripa","https://guiafloripa.com.br/turismo/praias/lagoinha-do-leste","https://guiafloripa.com.br/wp-content/uploads/2019/12/lleste1g.jpeg"],"Pântano do Sul":["Guia Floripa","https://guiafloripa.com.br/turismo/praias/pantano-do-sul","https://guiafloripa.com.br/wp-content/uploads/2020/02/pantano-do-sul-aerea-600x400.jpg"],"Solidão":["Guia Floripa","https://guiafloripa.com.br/turismo/praias/praia-da-solidao","https://guiafloripa.com.br/wp-content/uploads/2020/05/praia-da-solidao-floripa2-600x400.jpg"],"Lagoa do Peri":["Guia Floripa","https://guiafloripa.com.br/turismo/praias/morro-das-pedras/pontos-turisticos/lagoa-do-peri","https://guiafloripa.com.br/wp-content/uploads/2011/08/lag.jpg"],"Ribeirão da Ilha":["Guia Floripa","https://guiafloripa.com.br/turismo/praias/ribeirao-da-ilha","https://guiafloripa.com.br/wp-content/uploads/2020/05/ribeirao-da-ilha-praia3-600x400.jpg"],"Tapera":["Guia Floripa","https://guiafloripa.com.br/turismo/praias/tapera","https://guiafloripa.com.br/wp-content/uploads/2020/05/praia-da-tapera-600x400.jpg"],"Base Aérea":["Localtour","https://localtour.com.br/caiacanga-mirim/","https://localtour.com.br/wp-content/uploads/2026/09/praia-caiacangamirim-1.webp"],"Caiacangaçu":["Carimbo de Viagem","https://carimbodeviagem.com.br/floripa/missao-todas-as-praias-de-floripa/ribeirao-da-ilha/","https://carimbodeviagem.com.br/wp-content/uploads/2026/06/Caiacangacu-2-1024x768.jpg"],"Santo Antônio de Lisboa":["Guia Floripa","https://guiafloripa.com.br/turismo/praias/santo-antonio-de-lisboa","https://guiafloripa.com.br/wp-content/uploads/2020/01/santo-antonio-de-lisboa2-600x400.jpg"],"Sambaqui":["Guia Floripa","https://guiafloripa.com.br/turismo/praias/sambaqui","https://guiafloripa.com.br/wp-content/uploads/2020/01/praia-do-sambaqui-600x400.jpg"],"Cacupé":["Guia Floripa","https://guiafloripa.com.br/turismo/praias/cacupe","https://guiafloripa.com.br/wp-content/uploads/2010/08/praia-do-cacupe-600x400.jpg"],"Beira-Mar Norte":["MaaxCam","https://maaxcam.com.br/camera/trapiche-beira-mar-norte","https://nmfatqfyzgyakrkwcpiz.supabase.co/storage/v1/object/public/camera-thumbs/trapiche-beira-mar-norte/1778439581559.webp"],"José Mendes":["IHGSC · Archivo","https://ihgsc.org/acervo-fotografico/paisagem-litoranea-do-bairro-jose-mendes/","https://ihgsc.org/wp-content/uploads/tainacan-items/1239/65643/IHG-FOT-0929-FRENTE-scaled.jpg"],"Itaguaçu":["Carimbo de Viagem","https://carimbodeviagem.com.br/floripa/missao-todas-as-praias-de-floripa/praias-do-continente/","https://carimbodeviagem.com.br/wp-content/uploads/2026/02/Itaguacu-2-1024x768.jpg"],"Bom Abrigo":["Carimbo de Viagem","https://carimbodeviagem.com.br/floripa/missao-todas-as-praias-de-floripa/praias-do-continente/","https://carimbodeviagem.com.br/wp-content/uploads/2026/02/Bom-Abrigo-2-1024x768.jpg"],"Praia do Meio":["Carimbo de Viagem","https://carimbodeviagem.com.br/floripa/missao-todas-as-praias-de-floripa/praias-do-continente/","https://carimbodeviagem.com.br/wp-content/uploads/2026/02/Praia-do-Meio-3-1024x768.jpg"],"Saudade":["Carimbo de Viagem","https://carimbodeviagem.com.br/floripa/missao-todas-as-praias-de-floripa/praias-do-continente/","https://carimbodeviagem.com.br/wp-content/uploads/2026/02/Praia-da-Saudade-2-1024x768.jpg"],"Balneário":["Carimbo de Viagem","https://carimbodeviagem.com.br/floripa/missao-todas-as-praias-de-floripa/praias-do-continente/","https://carimbodeviagem.com.br/wp-content/uploads/2026/02/Praia-Balneario-Estreito-2-1024x768.jpg"],"Jardim Atlântico":["Vista desde Brisamar","https://brisamarsuitehotel.com.br/","https://cdn-hweb.hsystem.com.br/5a5fa6cac19a3f2ef05dae36/463f7a772c5b4322830762127fe2fccb.jpg"],"Palmeiras":["Carimbo de Viagem","https://carimbodeviagem.com.br/floripa/missao-todas-as-praias-de-floripa/praias-do-continente/","https://carimbodeviagem.com.br/wp-content/uploads/2026/02/Praia-das-Palmeiras-2-1024x768.jpg"]};
function beachCover(i){
 const [n,,,zone,desc,,c,own]=playas[i];
 const [credit,page,photo]=photos[n];
 return '<div class="panorama"><img loading="lazy" referrerpolicy="no-referrer" src="'+photo+'" alt=""><a class="sourcePhoto" href="'+page+'" target="_blank" rel="noopener">Foto · '+credit+'</a>'+
 '<div class="caption"><span>'+zonas[zone].split(' ').slice(1).join(' ')+'  /  FLORIPA</span><h2>'+n+'</h2><small>'+desc+'</small></div>'+
 '<button class="saveBeach" data-idx="'+i+'" aria-label="Favorita, '+n+'" aria-pressed="'+saved.has(n)+'">'+icon('heart')+'</button></div>';
}
// Cámara gratis más cercana en línea recta: [clave, km].
function nearestCam(i){
 const [,lat,lon]=playas[i],rad=Math.PI/180;
 return playas.filter(p=>p[7]&&cams[p[6]]&&!flakyCams.includes(p[6]))
  .map(p=>[p[6],111.2*Math.hypot(p[1]-lat,(p[2]-lon)*Math.cos(lat*rad))])
  .sort((a,b)=>a[1]-b[1])[0];
}
function liveLink(i){
 const [,,,,,,c,own]=playas[i];
 if(!own||!cams[c]){
  const [near,km]=nearestCam(i);
  return '<button class="watchStrip" data-watch="'+near+'" data-near="1"><span class="mini"><i>▶</i></span><span><b>Cámara cercana</b><small>'+cams[near][1]+', a unos '+Math.max(1,Math.round(km))+' km. No es la exacta</small></span></button>';
 }
 const name=cams[c][1];
 return '<button class="watchStrip" data-watch="'+c+'"><span class="mini"><i>▶</i></span><span><b>Ver cámara</b><small>'+name+'</small></span></button>';
}
$('beachList').addEventListener('error',e=>{if(e.target.tagName==='IMG')e.target.remove()},true);

function tarjeta(i){
 const [n,,,,desc]=playas[i],d=data?.[i];
 const metric=(key,title,v,unit,dec=0)=>'<span>'+icon(key)+'<b>'+(Number.isFinite(v)?num(v,dec)+unit:'—')+'</b><em>'+title+'</em></span>';
 return '<article class="beach">'+beachCover(i)+
 aptitud(i)+
 '<div class="stats">'+metric('wave','Olas',d?.sea.wave_height,' m',1)+metric('drop','Agua',d?.sea.sea_surface_temperature,'°')+metric('temp','Aire',d?.air.temperature_2m,'°')+metric('wind','Viento',d?.air.wind_speed_10m,' km/h')+metric('sun','UV',d?.air.uv_index,'')+'</div>'+
 '<div class="beachLinks">'+liveLink(i)+'<a target="_blank" rel="noopener noreferrer" href="'+ruta(i)+'">'+icon('route')+'Cómo llegar</a></div>'+
 '</article>';
}

let userMoved=false; for(const type of ['wheel','touchmove','keydown'])window.addEventListener(type,()=>{userMoved=true},{passive:true}); function showBeach(name){userMoved=false;
 const card=[...$('beachList').querySelectorAll('.beach')].find(c=>c.querySelector('h2').textContent===name);
 if(!card)return;if(card.hidden)clearCoast()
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
return '<details class="zona" data-z="'+zi+'"'+(abiertas.includes(String(zi))||(!abiertas.length&&zi<2)?' open':'')+'><summary>'+z.slice(z.indexOf(' ')+1)+' <span class="count">'+idx.length+'</span>'+'</summary>'+idx.map(tarjeta).join('')+'</details>'}).join('');
filterCoast();if(keep)showBeach(current.querySelector('h2').textContent);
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
loading=true;$('beachRefresh').disabled=true;updateCoast();$('beachStatus').textContent='Actualizando…';
const where='latitude='+playas.map(p=>p[1])+'&longitude='+playas.map(p=>p[2])+'&timezone=America%2FSao_Paulo&current=';
try{
const results=await Promise.allSettled([get('https://marine-api.open-meteo.com/v1/marine?'+where+'wave_height,sea_surface_temperature'),get('https://api.open-meteo.com/v1/forecast?'+where+'temperature_2m,wind_speed_10m,uv_index,weather_code,precipitation')]);
const [sea,air]=results.map(r=>r.status==='fulfilled'?r.value:null);
if(!sea&&!air)throw Error(results.some(r=>r.reason?.message==='limit')?'limit':'');
data=playas.map((p,i)=>({sea:sea?.[i]||{},air:air?.[i]||{}}));at=Date.now();
$('beachStatus').textContent='Última consulta · '+new Date(at).toLocaleTimeString('es-CL',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'America/Sao_Paulo'})+(!sea?' Faltan los datos del mar.':!air?' Faltan los datos del clima.':'');
}catch(e){
$('beachStatus').textContent=e.message==='limit'?'El servicio de datos llegó a su límite diario. Intenta más tarde; las cámaras siguen funcionando.':data?'No se pudo actualizar. Ves los últimos datos consultados a las '+new Date(at).toLocaleTimeString('es-CL',{hour:'2-digit',minute:'2-digit'})+'.':'No se pudieron cargar las condiciones. Revisa tu internet.';
}
loading=false;$('beachRefresh').disabled=false;draw();updateCoast();
}
draw();
$('beachRefresh').onclick=()=>load(true);
window.loadBeaches=load;
const resume=()=>{if(!document.hidden)load(false)};
window.addEventListener('online',resume);
document.addEventListener('visibilitychange',resume);
setInterval(resume,60000);
})();

