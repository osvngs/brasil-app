'use strict';
// Consejos para la primera visita. Revisados en diciembre de 2026.
const guiaFloripa=(()=>{
const temas=[
['🛂 Antes de viajar',['Los chilenos entran como turistas con cédula o pasaporte vigente y en buen estado, hasta 90 días.','Contrata un seguro de asistencia en viaje y guarda una copia de tus documentos.','En enero, Florianópolis tiene la misma hora que Chile continental.','La electricidad es de 220 V. Lleva un adaptador para enchufe brasileño (tipo N).','Avisa a tu banco que usarás las tarjetas en Brasil y revisa el costo del roaming o compra un chip.']],
['🚌 Moverse',['Bus urbano (referencia 2026): R$ 7,70 en efectivo o R$ 7,20 con Cartão Turista, que se pide en las boleterías de los terminales. La tarifa puede cambiar en enero.','Desde el aeropuerto hay bus, bus ejecutivo (cerca de R$ 15), taxi y aplicaciones como Uber y 99.','Verifica la patente antes de subirte a un auto de aplicación.','La isla es grande y en verano hay tacos: sal con tiempo, sobre todo hacia el aeropuerto.']],
['🏖️ Playas',['Familias y aguas tranquilas (norte): Canasvieiras, Daniela y Jurerê.','Olas y surf: Joaquina, Mole, Campeche, Santinho y Brava.','Bandera verde: riesgo bajo. Amarilla: medio. Roja: alto, no te bañes.','Bandera lila: hay medusas. Bandera negra: sin guardavidas.','Báñate cerca de un puesto de guardavidas. Si te pica una medusa, avísale y no laves con agua dulce.','La app municipal Floripa+ informa avisos de medusas y vendedores autorizados.']],
['🩺 Salud',['En verano suelen aumentar las diarreas: toma agua embotellada, lávate las manos y cuida qué comes en la playa.','Evita bañarte en el mar al menos 48 horas después de lluvias fuertes y revisa si la playa está apta.','Usa repelente por el dengue y bloqueador solar.','Las urgencias públicas se llaman UPA. Ambulancia (SAMU): 192.']],
['🔒 Seguridad y dinero',['No dejes el celular ni la mochila solos en la arena.','Paga en reales y mira el monto en la máquina antes de acercar la tarjeta.','No pierdas de vista tu tarjeta.','Pregunta precios antes. El 10 % de servicio es opcional y el consumo mínimo no se puede exigir.']],
['📞 Emergencias',['Policía 190 · SAMU 192 · Bomberos 193.','Consulado de Chile en Porto Alegre (atiende Santa Catarina): +55 51 3346 4189.','Emergencias graves para chilenos: +55 51 98035 2813.']]
];
return '<h2>Primera vez en Florianópolis</h2>'+temas.map(([t,l])=>'<details><summary>'+t+'</summary><ul>'+l.map(x=>'<li>'+x+'</li>').join('')+'</ul></details>').join('');
})();
