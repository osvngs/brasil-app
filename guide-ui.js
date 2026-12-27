const guideTasks=[
 ['id','Revisar la vigencia y el estado de mis documentos'],
 ['copies','Guardar copias de documentos y reservas sin conexión'],
 ['assistance','Guardar el contacto de asistencia al viajero'],
 ['hotel','Anotar la dirección y el teléfono del alojamiento'],
 ['transport','Planear el traslado desde el aeropuerto'],
 ['money','Comprobar tarjetas, límites y comisiones'],
 ['data','Preparar roaming, SIM o eSIM'],
 ['plug','Preparar cargadores y adaptador de enchufe'],
 ['bag','Revisar el equipaje y las restricciones de la aerolínea'],
 ['offline','Probar la guía y las frases en modo avión']
];
const guideKey='floripa-preparativos-v1';
let packed=new Set();
try{packed=new Set(JSON.parse(localStorage.getItem(guideKey)||'[]'))}catch{}
const mapLink=(q,label)=>'<a class="localMap" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q+', Florianópolis, SC, Brasil')+'">'+label+' ↗</a>';
const consulate='https://www.chile.gob.cl/porto-alegre/sobre-el-consulado/donde-estamos/donde-estamos';
const guideCards=[
 ['Antes de viajar','Documentos y equipaje','M5 3h14v18H5zM9 8h6M9 12h6M9 16h3'],
 ['Transporte','Aeropuerto, bus y taxi','M4 5h16v13H4zM4 12h16M8 15h1m6 0h1M6 18v3m12-3v3'],
 ['Cómo pagar','Pix, tarjetas y efectivo','M2 5h20v14H2zM2 10h20M6 15h4'],
 ['Playas','Zonas y banderas',shapes.beaches],
 ['Gastronomía','Platos y precios','M4 3v6q3 5 6 0V3M7 3v18M18 21V3q-5 4-4 11h4'],
 ['Supermercados','Compras cerca de ti','M2 4h3l3 12h11l3-9H6M9 20h1m7 0h1'],
 ['Conectividad','Internet y mapas','M2 8q10-8 20 0M5 12q7-6 14 0M8 16q4-4 8 0M12 20h.1'],
 ['Salud','Farmacias y atención',shapes.sos],
 ['Seguridad','Precauciones al salir','M12 2l9 4v6q-1 7-9 10-8-3-9-10V6zM8 12l3 3 5-6'],
 ['Billetes','Colores y animales','M2 6h20v12H2zM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M5 12h.2M19 12h.2'],
 ['Consejos locales','Frases y costumbres',shapes.phrases],
 ['Panoramas','Paseos por Floripa',shapes.guide]
];
function tripProgress(){
 const n=guideTasks.filter(([id])=>packed.has(id)).length;
 document.querySelectorAll('.tripCount').forEach(e=>e.textContent=n+' de '+guideTasks.length);
 document.querySelectorAll('.tripBar').forEach(e=>e.style.width=n*100/guideTasks.length+'%');
}
function mountGuide(){
 const host=$('guide');
 const old=[...host.querySelectorAll('details ul')].map(x=>x.outerHTML);
 const tables=[...host.querySelectorAll('article')].map(x=>x.innerHTML);
 const local=(id,label)=>'<button class="jumpGuide" data-guidepage="'+id+'">'+label+' →</button>';
 const blocks=[
 old[0]+'<p>Confirma los requisitos de ingreso y las condiciones de tu viaje antes de salir.</p>'+local('check','Abrir lista de viaje'),
 old[1]+mapLink('Aeroporto Internacional Hercílio Luz','Aeropuerto de Floripa')+mapLink('Terminal de Integração do Centro TICEN','Terminal del centro'),
 '<h3>Pix</h3><p>Si tu aplicación admite Pix en Brasil, revisa el destinatario, el importe en reales y el costo total antes de confirmar el pago.</p><h3>Tarjeta o efectivo</h3><p>Pregunta por los medios de pago antes de consumir. Guarda el comprobante y registra cada compra una sola vez.</p>'+local('converter','Comparar tasas')+tables[0],
 old[2]+local('beaches','Consultar las playas'),
 '<p><b>Sequência de camarão</b> es una selección de preparaciones con camarones. Pregunta para cuántas personas alcanza.</p><p><b>Pastel</b> es una masa frita con relleno. Para un desayuno rápido, busca <b>pão de queijo</b>.</p>'+mapLink('restaurantes','Buscar restaurantes')+tables[1],
 '<p>Busca un mercado cerca del alojamiento y compara el precio por kilo o litro. En la caja, “sacola” significa bolsa.</p>'+mapLink('supermercado','Supermercados')+mapLink('padaria','Panaderías')+mapLink('feira livre','Ferias locales'),
 '<h3>Antes de salir</h3><p>Consulta el precio del roaming y revisa si tu teléfono admite eSIM. Guarda las indicaciones de activación y la dirección del alojamiento.</p><h3>Sin señal</h3><p>Descarga el mapa de la zona y guarda las frases que quieras usar. Las cámaras y las actualizaciones del clima requieren internet.</p>'+local('phrases','Consultar frases'),
 old[3]+mapLink('farmácia','Buscar farmacias')+mapLink('UPA pronto atendimento','Buscar centros de urgencia')+local('sos','Ver emergencias'),
 old[4]+local('sos','Ver emergencias'),
 tables[2],
 '<p>Para saludar por la mañana, di <b>Bom dia</b>. Para preguntar si aceptan tarjeta, <b>Aceita cartão?</b></p><p>Para pedir la cuenta, <b>A conta, por favor</b>. Revisa si ya incluye servicio antes de dejar propina.</p>'+local('phrases','Abrir todas las frases'),
 '<h3>Centro histórico</h3><p>Combina el Mercado Público con un paseo por Praça XV de Novembro.</p>'+mapLink('Mercado Público','Ver el mercado')+'<h3>Atardecer</h3><p>Recorre la costa de Santo Antônio de Lisboa.</p>'+mapLink('Santo Antônio de Lisboa','Ver el paseo')+'<h3>Lagoa da Conceição</h3><p>Explora la Avenida das Rendeiras junto a la laguna.</p>'+mapLink('Avenida das Rendeiras','Ver la avenida')
 ];
 host.innerHTML='<div class="line guideTop"><h2>Guía de Floripa</h2><button data-guidepage="sos">Emergencias</button></div><button class="packCard" data-guidepage="check"><small>PREPARATIVOS</small><strong>Mi lista de viaje</strong><span class="tripCount"></span><span class="tripTrack"><i class="tripBar"></i></span></button><div class="guideGrid">'+guideCards.map(([title,sub,path],i)=>'<button data-guidepage="'+i+'"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg><b>'+title+'</b><small>'+sub+'</small></button>').join('')+'</div>';
 let modal=$('guidePopup');
 if(!modal){modal=document.createElement('dialog');modal.id='guidePopup';modal.setAttribute('aria-labelledby','guideName');document.body.append(modal)}
 function open(id){
 const isCheck=id==='check',sos=id==='sos';
 let content=blocks[id];
 if(isCheck)content='<div class="tripCount"></div><span class="tripTrack"><i class="tripBar"></i></span>'+guideTasks.map(([k,t])=>'<label class="packItem"><input type="checkbox" value="'+k+'" '+(packed.has(k)?'checked':'')+'><span>'+t+'</span></label>').join('')+'<p id="packNote" role="status">El progreso se guarda en este dispositivo.</p>';
 if(sos)content='<p>Para emergencias en Brasil, toca el servicio para abrir el marcador.</p>'+[['190','Policía'],['192','Ambulancia · SAMU'],['193','Bomberos']].map(([n,name])=>'<a class="callGuide" href="tel:'+n+'">'+name+'<b>'+n+'</b></a>').join('')+'<h3>Consulado de Chile en Porto Alegre</h3><a class="callGuide" href="tel:+5551980352813">Emergencias graves <b>+55 51 98035 2813</b></a><p>Central del consulado · +55 51 3346 4189</p><a href="'+consulate+'" target="_blank" rel="noopener">Consultar datos oficiales ↗</a>';
 modal.innerHTML='<div class="line"><h2 id="guideName">'+(isCheck?'Mi lista de viaje':sos?'Emergencias':guideCards[id][0])+'</h2><button id="closeGuide" aria-label="Cerrar guía">×</button></div><div class="guideBody">'+content+'</div>';
 $('closeGuide').onclick=()=>modal.close();
 modal.onchange=e=>{if(!e.target.matches('.packItem input'))return;const box=e.target;box.checked?packed.add(box.value):packed.delete(box.value);try{localStorage.setItem(guideKey,JSON.stringify([...packed]))}catch{$('packNote').textContent='No se pudo guardar el progreso en este dispositivo.'}tripProgress()};
 if(!modal.open)modal.showModal();modal.scrollTop=0;tripProgress();
 }
 function action(e){const b=e.target.closest('[data-guidepage]');if(!b)return;const id=b.dataset.guidepage;if(Object.hasOwn(sections,id)){modal.close();page(id)}else open(id)}
 host.onclick=modal.onclick=action;window.openGuide=open;tripProgress()
}
