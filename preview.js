const shapes={
home:'M3 10L12 3l9 7v11h-6v-7H9v7H3Z',
beaches:'M2 18q3-3 6 0t6 0t7 0M3 11q7-15 18-4L3 11M12 9l2 7',
expenses:'M4 3h16v18l-4-2-4 2-4-2-4 2zM8 8h8M8 13h5',
guide:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16',
phrases:'M4 4h16v13H9l-5 4zM8 9h8M8 13h5',
translator:'M2 5h12M8 2v3M4 8q2 5 7 7M12 5q-2 9-10 12M12 21l5-13 5 13M14 17h6',
converter:'M3 8h18l-5-5M21 16H3l5 5',
sos:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',
moon:'M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z',
edit:'M4 16L17 3l4 4-13 13-5 1zM14 6l4 4',
plus:'M12 4v16M4 12h16'}
function ico(k){return '<svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+shapes[k]+'"/></svg>'}

// Lee montos escritos a mano: en reales acepta 29,90, 29.90 y 1.250,50; en pesos el punto separa miles.
function parseAmount(text,isBRL){
  let raw=text.trim();
  if(isBRL){
    raw=raw.includes(',')?raw.replaceAll('.','').replace(',','.'):raw.replace(/^([0-9]{1,3})([.][0-9]{3})+$/,s=>s.replaceAll('.',''));
  }else raw=raw.replaceAll('.','');
  return /^[0-9]+([.][0-9]{0,2})?$/.test(raw)?Number(raw):NaN;
}

function dashboard(balance,pct,days){
const shortcuts=[['translator','Traducir'],['phrases','Frases'],['beaches','Playas'],['sos','Emergencias']];
return '<div class="coast"><small>BRASIL  /  SANTA CATARINA</small><h2>Florianópolis</h2><b>18 – 28 ene 2027</b> <span id="when"></span><div id="weather" role="status"></div></div>'+
'<article class="cash"><div class="line">Saldo disponible<button aria-label="Editar presupuesto" id="editBudget">'+ico('edit')+'</button></div><div class="money">'+clp(balance)+'</div><div>'+(rate()?brl(balance/rate()):'Configura la tasa en Dinero')+'</div><progress max="100" value="'+Math.max(0,Math.min(100,pct))+'"></progress><div class="line"><span>'+fmt(pct,1)+' % usado</span><span>'+(days?clp(Math.max(0,balance)/days)+' por día':'Viaje finalizado')+'</span></div><form hidden id="budgetForm"><label>Presupuesto en CLP<input type="number" required min="1" id="budget" value="'+state.budget+'"></label><button>Guardar presupuesto</button></form></article>'+
'<div class="short">'+shortcuts.map(([id,label])=>'<button data-go="'+id+'"><span>'+ico(id)+'</span>'+label+'</button>').join('')+'</div>'+
'<article class="exchange"><div class="line"><h2>Conversor rápido</h2><button data-go="converter">Ver tasa</button></div><div class="line"><label><b id="unit">BRL</b><input aria-label="Reales brasileños" type="text" inputmode="decimal" id="cashIn" value="100"></label><label><b>CLP</b><input aria-label="Pesos chilenos" type="text" inputmode="numeric" id="cashOut"></label></div></article>'+
'<button class="spot" data-go="beaches"><span></span><strong></strong><div id="reason"></div></button><small class="credit">Comparamos el viento en playas sin lluvia ni niebla según <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a>. Clima de Beira-Mar Norte en hora local. La selección no evalúa la seguridad del baño.</small>'
}
function wire(){
updateCoast();
$('when').textContent=$('countdown').textContent;
$('editBudget').onclick=()=>{$('budgetForm').hidden=!$('budgetForm').hidden;if(!$('budgetForm').hidden)$('budget').focus()};
const reais=$('cashIn'),pesos=$('cashOut');
function update(source){
  const fromBRL=source===reais;
  const target=fromBRL?pesos:reais;
  const value=parseAmount(source.value,fromBRL);
  const valid=Number.isFinite(value);
  source.setAttribute('aria-invalid',String(!valid&&source.value.trim()!==''));
  target.setAttribute('aria-invalid','false');
  target.value=valid&&rate()?fmt(fromBRL?value*rate():value/rate(),fromBRL?0:2):'';
  target.placeholder=rate()?'0':'Sin tasa';
}
for(const field of [reais,pesos]){
 field.onfocus=()=>field.select();
 field.oninput=()=>update(field);
}
update(reais);
}
