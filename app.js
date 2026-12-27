'use strict';
const $=id=>document.getElementById(id);
const defaults={budget:300000,expenses:[],source:'auto',theme:'system'};
const key='brasil-trip-v1';
let state={...defaults,...JSON.parse(localStorage.getItem(key)||'{}')},editing=null;
const categories=['Alimentación','Transporte','Supermercado','Playa','Entretenimiento','Compras','Otros'];
const quick=[5,10,20,50,100,200];
const sections={home:['Inicio','🏠'],beaches:['Playas','🏖️'],converter:['Dinero','💱'],expenses:['Gastos','🧾'],guide:['Guía','🧭'],phrases:['Frases','💬'],translator:['Traducir','🌐']};
const fmt=(v,n=0)=>v.toLocaleString('es-CL',{minimumFractionDigits:n,maximumFractionDigits:n});
const clp=v=>'$'+fmt(v)+' CLP',brl=v=>'R$ '+fmt(v,2);
const rate=()=>state.source==='prex'?state.prex:state.market;
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo'}).format(new Date());
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{alert('No se pudo guardar en este dispositivo. Revisa el espacio disponible.');throw Error('Almacenamiento no disponible')}}
function table(rows,left,right){return '<table><thead><tr><th>'+left+'</th><th>'+right+'</th></tr></thead><tbody>'+rows.map(([a,b])=>'<tr><td>'+a+'</td><td>'+b+'</td></tr>').join('')+'</tbody></table>'}
function page(id){document.body.dataset.view=id;if(window.speechSynthesis)speechSynthesis.cancel();if(typeof stopAll==='function'&&window.speechSynthesis)speechSynthesis.cancel();for(const view in sections){$(view).hidden=view!==id;document.querySelector('[data-page="'+view+'"]').setAttribute('aria-current',view===id?'page':'false')}$('heading').textContent=sections[id][0];window.scrollTo(0,0);if(id==='converter')converted();if(id==='beaches')loadBeaches();if(id==='phrases')window.refreshTopics?.()}
for(const [id,[label,icon]] of Object.entries(sections)){let b=document.createElement('button');b.dataset.page=id;b.innerHTML='<span aria-hidden="true">'+ico(id)+'</span>'+label;b.onclick=()=>page(id);document.querySelector('nav').append(b)}
function render(){
const total=state.expenses.reduce((sum,e)=>sum+e.clp,0),balance=state.budget-total;
const days=Math.max(0,Math.min(11,1+(Date.parse('2027-01-28')-Date.parse(today()))/86400000)),pct=100*total/state.budget;
$('home').innerHTML=dashboard(balance,pct,days);wire();
$('home').onclick=e=>{const t=e.target.closest('[data-go]');if(!t)return;if(t.dataset.beach){page('beaches');showBeach(t.dataset.beach);return}if(t.dataset.go==='sos'){page('guide');window.openGuide('sos')}else page(t.dataset.go)};
$('budgetForm').onsubmit=e=>{e.preventDefault();if(state.changes?.length&&$('budget').valueAsNumber<state.budget-pockets().pesos){alert('El presupuesto debe cubrir los cambios y los gastos en pesos.');return}state.budget=$('budget').valueAsNumber;save();render()};
const stamp=state.source==='prex'?state.prexAt:state.marketAt;
$('rateInfo').textContent=rate()?(state.source==='prex'?'Prex manual':'Mercado')+' · R$1 = '+fmt(rate(),2)+' CLP · '+new Date(stamp).toLocaleString('es-CL'):'Esperando la primera tasa. También puedes ingresar la de Prex.';
converted();
spendRender();
$('guide').innerHTML=guiaFloripa+'<article><h2>Equivalencias rápidas</h2>'+table(quick.map(n=>[brl(n),rate()?clp(n*rate()):'—']),'Reales','Pesos chilenos')+'</article><article><h2>Precios en Florianópolis</h2>'+table([['Agua · 330 ml','R$ 4,50–8'],['Comida en restaurante sencillo','R$ 30–60'],['Cerveza local · 500 ml','R$ 7–20'],['Cena para dos · tres platos','R$ 160–350']],'Consumo','Rango')+'<p><small>Referencias de diciembre de 2026. Los precios pueden variar en enero.</small></p><a href="https://es.numbeo.com/coste-de-vida/ciudad/Florianopolis">Fuente · Numbeo</a></article><article><h2>Reconoce los billetes</h2><p>Color y animal del reverso · segunda familia</p>'+[[2,'🐢 Tortuga','#83c6ec'],[5,' Garza','#cea5db'],[10,'🦜 Guacamayo','#ed9a8b'],[20,'🐒 Tití león dorado','#f5cb66'],[50,'🐆 Jaguar','#cfac8b'],[100,'🐟 Mero','#84cec6'],[200,'🐺 Lobo de crin','#b8b6a2']].map(([n,a,c])=>'<div class="note" style="--t:'+c+'"><b>R$ '+n+'</b>'+a+'</div>').join('')+'<p><a href="https://www.bcb.gov.br/dinheirobrasileiro/es/segunda-familia-cedulas.html">Ver billetes oficiales · Banco Central do Brasil</a></p></article>';
mountGuide();
}
let breakdown=false;
const palette=['#eda749','#58abeb','#64c7a7','#4ccbd9','#ad95ef','#ed8597','#94a8ac'];
const paint=k=>palette[categories.indexOf(k)]||palette[6];
const spendDate=d=>new Date(d+'T12:00:00').toLocaleDateString('es-CL',{day:'numeric',month:'short',year:'numeric'});
function spendRender(){
 const rows=[...state.expenses].reverse().sort((a,b)=>b.date.localeCompare(a.date));
 const total=rows.reduce((sum,e)=>sum+e.clp,0),left=state.budget-total;
 const pct=total*100/state.budget;
 $('spendSummary').innerHTML='<div class="line"><div><small>Saldo disponible '+plusFunds()+'</small><strong>'+clp(left)+'</strong><b>'+(rate()?'≈ '+brl(left/rate()):'Sin tasa en BRL')+'</b></div><div class="ring" style="--pct:'+Math.min(100,pct)+'%"><div>'+fmt(pct,pct<10&&pct>0?1:0)+'%<small>usado</small></div></div></div>'+balances()+'<div class="spendTotals"><div><small>Gastado</small><b>'+clp(total)+'</b></div><div><small>Presupuesto</small><b>'+clp(state.budget)+'</b></div></div>';
 const previous=$('spendDay').value;
 const days=[...new Set(rows.map(e=>e.date))];
 $('spendDay').replaceChildren(new Option('Todos los días',''),...days.map(d=>new Option(spendDate(d),d)));
 if(days.includes(previous))$('spendDay').value=previous;
 $('spendCategory').hidden=breakdown;
 $('moves').setAttribute('aria-pressed',String(!breakdown));
 $('breakdown').setAttribute('aria-pressed',String(breakdown));
 const items=rows.filter(e=>(!$('spendDay').value||e.date===$('spendDay').value)&&(breakdown||!$('spendCategory').value||e.category===$('spendCategory').value));
 const sum=items.reduce((t,e)=>t+e.clp,0);
 if(!items.length){
  $('history').innerHTML='<article class="noSpend">'+ico('expenses')+'<h3>'+(rows.length?'Sin resultados':'Aún no tienes gastos')+'</h3><p>'+(rows.length?'Cambia el día o la categoría.':'Registra una compra en reales o pesos para ver cómo se distribuye tu presupuesto.')+'</p><button data-start="1">'+(rows.length?'Limpiar filtros':'Registrar primer gasto')+'</button></article>';return;
 }
 const group=new Map();
 for(const e of items){const key=breakdown?e.category:e.date;if(!group.has(key))group.set(key,[]);group.get(key).push(e)}
 const subtotal=list=>list.reduce((t,e)=>t+e.clp,0);
 if(breakdown){
  $('history').innerHTML='<article class="distribution"><small>Gasto del período</small><h2>'+clp(sum)+'</h2>'+[...group].sort((a,b)=>subtotal(b[1])-subtotal(a[1])).map(([name,list])=>{
   const value=subtotal(list),part=sum?100*value/sum:0;
   return '<button data-filter="'+esc(name)+'"><span class="line"><b>'+esc(name)+' · '+fmt(part,1)+'%</b>'+clp(value)+'</span><span class="bar"><i style="width:'+part+'%;background:'+paint(name)+'"></i></span></button>'
  }).join('')+'<small>Toca una categoría para ver sus movimientos.</small></article>';return
 }
 $('history').innerHTML=[...group].map(([d,list])=>'<div class="line daySpend"><b>'+spendDate(d)+'</b>'+clp(subtotal(list))+'</div><article>'+list.map(e=>'<button class="movement" data-edit="'+esc(e.id)+'"><i style="background:'+paint(e.category)+'"></i><span><b>'+esc(e.memo||e.category)+'</b><small>'+esc(e.memo?e.category:'Editar gasto')+'</small></span><span><b>'+clp(e.clp)+'</b><small>'+(e.currency==='BRL'?brl(e.amount):'Pago en CLP')+'</small></span>›</button>').join('')+'</article>').join('');
}
function resetForm(){editing=null;$('expenseForm').reset();$('date').value=today();$('formTitle').textContent='Nuevo gasto';$('removeSpend').hidden=true}
function estimate(){
 walletSetup();
 const e=state.expenses.find(x=>x.id===editing),r=walletPayment()?walletRate():e?.currency==='BRL'&&!e.wallet?e.rate:rate(),v=$('cost').valueAsNumber;
 $('spendEstimate').textContent=$('currency').value==='CLP'?'Ingresa pesos enteros':!r?'Configura el cambio en Dinero.':(v>0?clp(Math.round(v*r))+' · ':'')+(walletPayment()?'Tasa promedio':e?.currency==='BRL'&&!e.wallet?'Tasa original':'R$ 1')+' = '+fmt(r,2)+' CLP'
}
function openSpend(){$('walletPay').checked=editing?!!state.expenses.find(e=>e.id===editing)?.wallet:pockets().cents>0;estimate();$('spendDialog').showModal();$('cost').focus()}
$('spendDialog').onclose=resetForm;
$('cancel').onclick=()=>$('spendDialog').close();
$('newSpend').onclick=()=>{resetForm();openSpend()};
$('cost').oninput=$('currency').onchange=estimate;
$('category').replaceChildren(...categories.map(n=>new Option(n,n)));
$('spendCategory').replaceChildren(new Option('Todas las categorías',''),...categories.map(n=>new Option(n,n)));
$('spendDay').onchange=$('spendCategory').onchange=spendRender;
$('moves').onclick=()=>{breakdown=false;spendRender()};
$('breakdown').onclick=()=>{breakdown=true;spendRender()};
$('history').onclick=ev=>{
 const b=ev.target.closest('button');if(!b)return;
 if(b.dataset.start){if(!state.expenses.length)$('newSpend').click();else{$('spendCategory').value=$('spendDay').value='';spendRender()}return}
 if(b.dataset.filter){$('spendCategory').value=b.dataset.filter;breakdown=false;spendRender();return}
 const row=state.expenses.find(e=>e.id===b.dataset.edit);if(!row)return;
 editing=row.id;$('cost').value=row.amount;$('memo').value=row.memo||'';$('currency').value=row.currency;$('category').value=row.category;$('date').value=row.date;$('removeSpend').hidden=false;$('formTitle').textContent='Editar gasto';openSpend()
};
$('removeSpend').onclick=()=>{if(editing&&confirm('¿Eliminar este gasto?')){state.expenses=state.expenses.filter(e=>e.id!==editing);save();$('spendDialog').close();render()}};
$('expenseForm').onsubmit=ev=>{ev.preventDefault();const old=state.expenses.find(e=>e.id===editing),currency=$('currency').value,amount=$('cost').valueAsNumber,wallet=walletPayment(),r=wallet?walletRate():old?.currency===currency&&!old.wallet?old.rate:rate();if(currency==='BRL'&&!r){alert('Ingresa primero la tasa en el conversor.');return}if(currency==='CLP'&&!Number.isInteger(amount)){alert('Ingresa pesos enteros.');return}const row={wallet,memo:$('memo').value.trim(),id:editing||crypto.randomUUID(),date:$('date').value,category:$('category').value,currency,amount,rate:r,clp:currency==='BRL'?Math.round(amount*r):amount};if(wallet&&old?.wallet&&old.amount===amount){row.clp=old.clp;row.rate=old.rate}if(!wallet&&state.changes?.length&&row.clp>pockets(editing).pesos){alert('Saldo en pesos insuficiente. Agrega pesos o utiliza tus reales.');return}if(old)Object.assign(old,row);else state.expenses.push(row);save();$('spendDialog').close();breakdown=false;$('spendCategory').value=$('spendDay').value='';render()};
let baseMoney='BRL';
function parseMoney(raw,pesos=false){
 let v=raw.trim();
 if(!v)return NaN;
 if(/^\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(v))v=v.replaceAll('.','');
 const valid=pesos?/^\d+$/:/^\d+([.,]\d{0,2})?$/;
 return valid.test(v)?Number(v.replace(',','.')):NaN;
}
function converted(){
 const rev=baseMoney==='CLP',source=rev?$('peso'):$('amount'),target=rev?$('amount'):$('peso');
 const value=parseMoney(source.value,rev),r=rate(),ok=Number.isFinite(value)&&Number.isSafeInteger(Math.round(value*100));
 const real=rev?value/r:value,cost=rev?value:Math.round(value*r);
 target.value=ok&&r?fmt(rev?real:cost,rev?2:0):'';
 const pre=state.source==='prex';
 $('compactQuote').textContent=(pre?'Prex':'Mercado')+(r?' · '+fmt(r,2)+' CLP':'');
 $('walletRate').textContent=!ok&&source.value?'Revisa el monto ingresado':r?'':'Configura una tasa en Tipo de cambio';
 $('quote').textContent=ok&&Number.isFinite(real)?'Costo estimado de '+brl(real):'Elige la tasa que quieres usar';
 for(const [key,id] of [['market','auto'],['prex','prexRow']]){
  const val=state[key];
  $(id).setAttribute('aria-pressed',String(!!val&&(key==='prex')===pre));
  $(key+'Label').textContent=val?fmt(val,2)+' CLP por real':key==='prex'?'Ingresa tu cotización':'Sin cotización';
  $(key+'Cost').textContent=val&&ok&&Number.isFinite(real)?clp(Math.round(real*val)):'—';
 }
 const diff=Math.round(real*state.prex)-Math.round(real*state.market);
 $('difference').textContent=ok&&Number.isFinite(diff)?diff===0?'Mismo costo estimado':'Prex cuesta '+clp(Math.abs(diff))+(diff>0?' más':' menos'):'';
 $('editPrex').textContent=$('rates').hidden?(state.prex?'Editar tasa Prex':'Ingresar tasa Prex'):'Cancelar';
 const balance=state.budget-state.expenses.reduce((sum,e)=>sum+e.clp,0);
 const remaining=balance-cost;
 const validBalance=ok&&Number.isFinite(remaining);
 $('leftOver').innerHTML='<span>'+(validBalance&&r?brl(remaining/r):'R$ —')+'</span><span>'+(validBalance?clp(remaining):'— CLP')+'</span>';
 $('leftOver').classList.toggle('over',cost>balance);
 $('toExpense').disabled=!ok||!value||(!rev&&!r)||editing!==null;
 $('expenseHint').textContent=editing!==null?'Termina de editar el gasto actual en Gastos.':'Podrás revisar el monto antes de guardarlo.';
 for(const button of $('quick').children)button.setAttribute('aria-pressed',String(!rev&&value===Number(button.dataset.value)));
}
function togglePrex(open){
 $('rates').hidden=!open;$('editPrex').setAttribute('aria-expanded',String(open));
 $('manual').value=state.prex?String(state.prex).replace('.',','):'';
 $('manual').setCustomValidity('');converted();if(open)$('manual').focus();
}
$('editPrex').onclick=()=>togglePrex($('rates').hidden);
$('manual').oninput=()=>$('manual').setCustomValidity('');
$('rates').onsubmit=e=>{
 e.preventDefault();
 const raw=$('manual').value.trim(),v=Number(raw.replace(',','.'));
 if(!/^\d+([.,]\d{1,4})?$/.test(raw)||!Number.isFinite(v)||v<=0){$('manual').setCustomValidity('Escribe una tasa positiva con hasta cuatro decimales.');$('manual').reportValidity();return}
 state.prex=v;state.prexAt=Date.now();state.source='prex';save();togglePrex(false);render()
};
$('prexRow').onclick=()=>{if(!state.prex)return togglePrex(true);state.source='prex';save();render()};

$('fetchRate').onclick=async()=>{const b=$('fetchRate');b.disabled=true;b.textContent='…';try{await refresh()}finally{b.disabled=false;b.textContent='↻'}};
for(const [id,code] of [['amount','BRL'],['peso','CLP']]){
 $(id).oninput=()=>{baseMoney=code;converted()};
 $(id).onfocus=()=>$(id).select();
}
for(const n of [10,20,50,100,200]){
 const b=document.createElement('button');b.dataset.value=n;b.textContent='R$ '+n;
 b.onclick=()=>{baseMoney='BRL';$('amount').value=n;converted()};$('quick').append(b);
}
$('toExpense').onclick=()=>{
 if(editing!==null)return;
 resetForm();$('currency').value=baseMoney;
 $('cost').value=parseMoney($(baseMoney==='CLP'?'peso':'amount').value,baseMoney==='CLP');
 page('expenses');openSpend();
};

async function refresh(){try{const res=await fetch('https://open.er-api.com/v6/latest/BRL',{cache:'no-store'});if(!res.ok)throw Error();const data=await res.json();if(!(data.rates?.CLP>0&&data.time_last_update_unix>0))throw Error();state.market=data.rates.CLP;state.marketAt=data.time_last_update_unix*1000;save();$('network').textContent='';render()}catch{$('network').textContent='Sin actualización de mercado. Puedes usar la última tasa guardada o ingresar Prex.'}}
$('auto').onclick=async()=>{if(!state.market)await refresh();if(state.market){state.source='auto';save();render();refresh()}};
const plain=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
const canSpeak='speechSynthesis' in window;
const mine=()=>{try{return JSON.parse(localStorage.getItem('brasil-mis-frases')||'[]')}catch{return[]}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const favKey='brasil-favoritos';
function favs(){try{const l=JSON.parse(localStorage.getItem(favKey));return Array.isArray(l)?l:[]}catch{return[]}}
function star(es,pt,say){const on=favs().some(f=>f.pt===pt);return '<button type="button" class="star'+(on?' on':'')+'" data-fes="'+esc(es)+'" data-fpt="'+esc(pt)+'" data-fsay="'+esc(say)+'" aria-pressed="'+on+'" aria-label="'+(on?'Quitar de favoritas':'Agregar a favoritas')+'">'+(on?'★':'☆')+'</button>'}
function phrases(keep){
const open=keep===true?[...document.querySelectorAll('#list details')].map(d=>d.open):null;
const q=plain($('search').value.trim());
const saved=mine(),own=saved.map((x,i)=>[x,i]).filter(([x])=>!q||plain(x.es+' '+x.pt).includes(q));
const mineHtml='<details class="group mine"'+(q||own.length?' open':'')+'><summary>Mis frases <span class="count">'+saved.length+'</span></summary>'+(own.length?own.map(([x,i])=>'<div class="phrase"><div><small>'+esc(x.es)+'</small><b lang="pt-BR">'+esc(x.pt)+'</b><i>'+esc(x.say)+'</i></div>'+star(x.es,x.pt,x.say)+(canSpeak?'<button type="button" data-say="'+esc(x.pt)+'" aria-label="Escuchar en portugués">▶</button>':'')+'<button type="button" class="del" data-del="'+i+'" aria-label="Borrar frase">🗑</button></div>').join(''):'<p class="empty">'+(q?'Ninguna de tus frases coincide.':'Lo que traduzcas en <b>Traductor</b> se guarda aquí automáticamente, con pronunciación y sonido.')+'</p>')+'</details>';
const fl=favs().filter(f=>!q||plain(f.es+' '+f.pt).includes(q));
const favHtml='<details class="group favs"'+(q||fl.length?' open':'')+'><summary>Favoritas <span class="count">'+favs().length+'</span></summary>'+(fl.length?fl.map(f=>'<div class="phrase"><div><small>'+esc(f.es)+'</small><b lang="pt-BR">'+esc(f.pt)+'</b><i>'+esc(f.say)+'</i></div>'+star(f.es,f.pt,f.say)+(canSpeak?'<button type="button" data-say="'+esc(f.pt)+'" aria-label="Escuchar en portugués">▶</button>':'')+'</div>').join(''):'<p class="empty">'+(q?'Ninguna favorita coincide.':'Toca la ☆ junto a cualquier frase para tenerla aquí, a mano.')+'</p>')+'</details>';
const html=favHtml+mineHtml+frases.map(([title,icon,rows],group)=>{const found=rows.filter(([es,pt])=>!q||plain([es,pt,...(title.startsWith('Te dirán:')?respuestas[pt]||[]:[])].join(' ')).includes(q));return found.length?'<details data-group="'+group+'" class="group"'+(q?' open':'')+'><summary>'+title+' <span class="count">'+found.length+'</span></summary>'+found.map(([es,pt,say])=>{const r=title.startsWith('Te dirán:')&&respuestas[pt];return '<div class="phrase"><div><small>'+es+'</small><b lang="pt-BR">'+pt+'</b><i>'+say+'</i></div>'+star(es,pt,say)+(canSpeak?'<button type="button" data-say="'+pt+'" aria-label="Escuchar en portugués">▶</button>':'')+'</div>'+(r?'<div class="reply"><div><em>Puedes responder</em><small>'+r[0]+'</small><b lang="pt-BR">'+r[1]+'</b><i>'+pronunciar(r[1])+'</i></div>'+star(r[0],r[1],pronunciar(r[1]))+(canSpeak?'<button type="button" data-say="'+r[1]+'" aria-label="Escuchar respuesta en portugués">▶</button>':'')+'</div>':'')}).join('')+'</details>':''}).join('');
const y=scrollY;$('list').innerHTML=html;window.refreshTopics?.();if(open){document.querySelectorAll('#list details').forEach((d,i)=>{if(open[i]!==undefined)d.open=open[i]});scrollTo(0,y)}
}
$('search').oninput=phrases;
$('list').onclick=ev=>{const s=ev.target.closest('[data-fpt]');if(s){const l=favs(),i=l.findIndex(f=>f.pt===s.dataset.fpt);if(i>=0)l.splice(i,1);else l.unshift({es:s.dataset.fes,pt:s.dataset.fpt,say:s.dataset.fsay});try{localStorage.setItem(favKey,JSON.stringify(l))}catch{}phrases(true);return}const d=ev.target.closest('[data-del]');if(d){if(confirm('¿Borrar esta frase de Mis frases?')){const l=mine();l.splice(+d.dataset.del,1);try{localStorage.setItem('brasil-mis-frases',JSON.stringify(l))}catch{}phrases()}return}const b=ev.target.closest('[data-say]');if(!b)return;const u=new SpeechSynthesisUtterance(b.dataset.say.replaceAll('/',',').replaceAll('…',''));u.lang='pt-BR';u.rate=.85;const voice=speechSynthesis.getVoices().find(v=>v.lang.replace('_','-')==='pt-BR');if(voice)u.voice=voice;u.onerror=()=>{$('voiceNote').hidden=false;$('voiceNote').textContent='No se pudo reproducir el audio en este dispositivo.'};speechSynthesis.cancel();speechSynthesis.speak(u)};
window.renderPhrases=phrases;phrases();
const scheme=matchMedia('(prefers-color-scheme: dark)');
function theme(){document.documentElement.dataset.theme=state.theme==='system'?(scheme.matches?'dark':'light'):state.theme;$('theme').innerHTML=ico('moon');$('theme').title={system:'Sistema',dark:'Oscuro',light:'Claro'}[state.theme]}
$('theme').onclick=()=>{state.theme={system:'dark',dark:'light',light:'system'}[state.theme];save();theme()};scheme.onchange=theme;
{const d=Math.ceil((Date.parse('2027-01-18T00:00:00-03:00')-Date.now())/86400000);$('countdown').textContent=d>1?'· en '+d+' días':d===1?'· ¡mañana!':''}
function pockets(exclude=null){
 const changes=state.changes||[];
 const paid=state.expenses.filter(e=>e.id!==exclude);
 const pesos=state.budget-changes.reduce((s,x)=>s+x.pesos,0)-paid.reduce((s,x)=>s+(x.wallet?0:x.clp),0);
 const cents=changes.reduce((s,x)=>s+x.cents,0)-paid.reduce((s,x)=>s+(x.wallet?Math.round(x.amount*100):0),0);
 const basis=changes.reduce((s,x)=>s+x.pesos,0)-paid.reduce((s,x)=>s+(x.wallet?x.clp:0),0);
 return {pesos,cents,basis};
}
function balances(){
 const {pesos,cents}=pockets();
 return '<div class="pockets"><span>Pesos disponibles<b>'+clp(pesos)+'</b></span><span>Reales disponibles<b>'+brl(cents/100)+'</b></span></div>';
}
function plusFunds(){
 return '<button class="addFunds" aria-label="Agregar dinero" title="Agregar dinero">'+ico('plus')+'</button>'
}
const funding=document.createElement('dialog');
funding.id='funding';funding.setAttribute('aria-labelledby','fundName');
funding.innerHTML='<div class="line"><h2 id="fundName">Agregar dinero</h2><button id="closeFunds" aria-label="Cerrar">×</button></div><div id="fundBalances"></div><div class="spendTabs"><button id="changeTab">Registrar cambio</button><button id="addTab">Agregar pesos</button></div><form id="fundForm"><label><span id="amountTitle"></span><input required inputmode="numeric" id="paidCLP" placeholder="Ej. 50.000"></label><label id="receivedLabel">Reales recibidos (BRL)<input id="gotBRL" inputmode="decimal" placeholder="Ej. 275,50"></label><p id="fundStatus" role="status"></p><button id="fundSubmit"></button></form><div id="fundHistory"></div>';
document.body.append(funding);
let exchangeMode=true;
function readFunds(){
 const pesos=parseMoney($('paidCLP').value,true),cents=Math.round(parseMoney($('gotBRL').value)*100);
 const available=pockets().pesos;
 let note=exchangeMode?'Ingresa los montos reales de la operación, incluidas las comisiones. El presupuesto total no cambia.':'Estos pesos se sumarán al presupuesto del viaje.';
 let valid=Number.isSafeInteger(pesos)&&pesos>0&&Number.isSafeInteger(state.budget+pesos);
 if(exchangeMode&&valid&&pesos>available){valid=false;note='El monto supera los pesos disponibles. Puedes agregar pesos primero.'}
 if(exchangeMode)valid=valid&&Number.isSafeInteger(cents)&&cents>0;
 if(valid)note=exchangeMode?'R$ 1 = '+fmt(100*pesos/cents,2)+' CLP · Te quedarán '+clp(available-pesos)+' y '+brl((pockets().cents+cents)/100):'Nuevo presupuesto · '+clp(state.budget+pesos);
 $('fundStatus').textContent=note;$('fundSubmit').disabled=!valid;
 return {pesos,cents,valid}
}
function fundingMode(change){
 exchangeMode=change;$('fundForm').reset();
 $('changeTab').setAttribute('aria-pressed',String(change));$('addTab').setAttribute('aria-pressed',String(!change));
 $('receivedLabel').hidden=!change;$('gotBRL').required=change;
 $('amountTitle').textContent=change?'Pesos que cambiaste (CLP)':'Pesos a agregar (CLP)';
 $('fundSubmit').textContent=change?'Guardar cambio':'Sumar al presupuesto';
 $('fundBalances').innerHTML=balances();
 const rows=state.changes||[];
 $('fundHistory').innerHTML=rows.length?'<h3>Cambios registrados</h3>'+rows.slice().reverse().map(x=>'<div class="line"><small>'+spendDate(x.date)+'</small><b>'+clp(x.pesos)+' → '+brl(x.cents/100)+'</b></div>').join('')+(!state.expenses.some(e=>e.wallet)?'<button id="undoChange" type="button">Deshacer último cambio</button>':''):'';
 if($('undoChange'))$('undoChange').onclick=()=>{if(confirm('¿Devolver los pesos del último cambio y retirar esos reales?')){state.changes.pop();save();render();fundingMode(true)}};
 readFunds()
}
document.addEventListener('click',e=>{if(e.target.closest('.addFunds')){fundingMode(true);funding.showModal()}});
$('closeFunds').onclick=()=>funding.close();
$('addTab').onclick=()=>fundingMode(false);$('changeTab').onclick=()=>fundingMode(true);
$('fundForm').oninput=readFunds;
$('fundForm').onsubmit=e=>{
 e.preventDefault();const {pesos,cents,valid}=readFunds();if(!valid)return;
 if(exchangeMode)(state.changes??=[]).push({date:today(),pesos,cents});
 else state.budget+=pesos;
 save();render();funding.close()
};
function walletRate(){
 const p=pockets(editing);return p.cents>0?p.basis*100/p.cents:0
}
function walletPayment(){return $('currency').value==='BRL'&&$('walletPay').checked}
function walletSetup(){
 const p=pockets(editing);
 $('walletLabel').hidden=$('currency').value!=='BRL'||p.cents===0;
 $('walletText').textContent='Usar mis reales · '+brl(p.cents/100)+' disponibles';
 $('cost').setCustomValidity(walletPayment()&&Math.round($('cost').valueAsNumber*100)>p.cents?'No tienes suficientes reales. Desmarca la opción para pagar con tarjeta.':'')
}
$('walletPay').onchange=estimate;

resetForm();theme();page('home');render();if(state.prex)$('manual').value=state.prex;refresh();window.addEventListener('online',refresh);setInterval(refresh,6*3600000);


loadBeaches(false);

async function checkOffline() {
  const status = $('offline');
  status.setAttribute('role','status');
  status.textContent = 'Preparando la app para usarla sin internet…';
  const pending = 'Descarga pendiente. Abre la app con internet para guardar los recursos.';
  const timer = setTimeout(() => { status.textContent = pending; }, 15000);
  try {
    await navigator.serviceWorker.register('./sw.js');
    const registration = await navigator.serviceWorker.ready;
    const channel = new MessageChannel();
    channel.port1.onmessage = ({data}) => {
      clearTimeout(timer);
      channel.port1.close();
      status.textContent = data === true
        ? 'Sin internet puedes consultar frases y la guía, registrar gastos y convertir con una tasa guardada. Traducir y actualizar datos requiere conexión.'
        : pending;
    };
    registration.active.postMessage('check-offline', [channel.port2]);
  } catch {
    clearTimeout(timer);
    status.textContent = pending;
  }
}
if ('serviceWorker' in navigator) checkOffline();
else $('offline').textContent = 'Este navegador no permite preparar la app sin conexión.';
