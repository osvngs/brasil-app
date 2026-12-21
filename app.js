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
function page(id){if(window.speechSynthesis)speechSynthesis.cancel();if(typeof stopAll==='function'&&window.speechSynthesis)speechSynthesis.cancel();for(const view in sections){$(view).hidden=view!==id;document.querySelector('[data-page="'+view+'"]').setAttribute('aria-current',view===id?'page':'false')}$('heading').textContent=sections[id][0];window.scrollTo(0,0);if(id==='beaches')loadBeaches()}
for(const [id,[label,icon]] of Object.entries(sections)){let b=document.createElement('button');b.dataset.page=id;b.innerHTML='<span aria-hidden="true">'+icon+'</span>'+label;b.onclick=()=>page(id);document.querySelector('nav').append(b)}
function converted(){const v=$('amount').valueAsNumber;$('converted').textContent=!rate()?'Ingresa la tasa en CLP':!Number.isFinite(v)||v<0?'—':$('from').value==='BRL'?clp(v*rate()):brl(v/rate())}
function render(){
const total=state.expenses.reduce((sum,e)=>sum+e.clp,0),balance=state.budget-total;
const days=Math.max(0,Math.min(11,1+(Date.parse('2027-01-28')-Date.parse(today()))/86400000)),pct=100*total/state.budget;
$('home').innerHTML='<div class="tiles">'+[['translator','🌐','Traducir','y guardar frases'],['phrases','💬','Frases','con pronunciación'],['beaches','🏖️','Playas','cámaras y mar'],['guide','🧭','Guía','tips y emergencias']].map(([p,i,t,s])=>'<button type="button" class="tile" data-go="'+p+'"><span>'+i+'</span><b>'+t+'</b><small>'+s+'</small></button>').join('')+'</div><article class="hero">Saldo disponible<output>'+clp(balance)+'</output><div>'+(rate()?brl(balance/rate()):'Configura la tasa para ver reales')+'</div><p>'+fmt(pct,1)+' % del presupuesto consumido</p><progress max="100" value="'+Math.min(100,pct)+'"></progress></article><article><h2>Presupuesto diario</h2><output>'+(days?clp(Math.max(0,balance)/days):'Viaje finalizado')+'</output><small>'+days+' días de viaje restantes · incluye el día de hoy durante el viaje</small></article><article><form id="budgetForm"><label>Presupuesto del viaje en CLP<input id="budget" type="number" min="1" step="1" required value="'+state.budget+'"></label><button>Guardar presupuesto</button></form></article>';
$('home').onclick=e=>{const t=e.target.closest('[data-go]');if(t)page(t.dataset.go)};
$('budgetForm').onsubmit=e=>{e.preventDefault();state.budget=$('budget').valueAsNumber;save();render()};
const stamp=state.source==='prex'?state.prexAt:state.marketAt;
$('rateInfo').textContent=rate()?(state.source==='prex'?'Prex manual':'Mercado')+' · R$1 = '+fmt(rate(),2)+' CLP · '+new Date(stamp).toLocaleString('es-CL'):'Esperando la primera tasa. También puedes ingresar la de Prex.';
converted();
const dates={},cats={};
for(const e of state.expenses){dates[e.date]=(dates[e.date]||0)+e.clp;cats[e.category]=(cats[e.category]||0)+e.clp}
const entries=[...state.expenses].sort((a,b)=>b.date.localeCompare(a.date));
$('history').innerHTML='<article><h2>Historial</h2>'+(entries.map(e=>'<p><strong>'+e.category+' · '+(e.currency==='BRL'?brl(e.amount):clp(e.amount))+'</strong><br><small>'+e.date+' · '+clp(e.clp)+'</small><br><button data-edit="'+e.id+'">Editar</button><button data-delete="'+e.id+'">Eliminar</button></p>').join('')||'Aún no tienes gastos registrados.')+'</article>'+(!entries.length?'':'<article><h2>Por día</h2>'+table(Object.entries(dates).sort().reverse().map(([d,n])=>[d,clp(n)]),'Fecha','Total')+'</article><article><h2>Por categoría</h2>'+table(Object.entries(cats).map(([d,n])=>[d,clp(n)]),'Categoría','Total')+'</article>');
$('guide').innerHTML=guiaFloripa+'<article><h2>Equivalencias rápidas</h2>'+table(quick.map(n=>[brl(n),rate()?clp(n*rate()):'—']),'Reales','Pesos chilenos')+'</article><article><h2>Precios en Florianópolis</h2>'+table([['Agua · 330 ml','R$ 4,50–8'],['Comida en restaurante sencillo','R$ 30–60'],['Cerveza local · 500 ml','R$ 7–20'],['Cena para dos · tres platos','R$ 160–350']],'Consumo','Rango')+'<p><small>Referencias de diciembre de 2026. Los precios pueden variar en enero.</small></p><a href="https://es.numbeo.com/coste-de-vida/ciudad/Florianopolis">Fuente · Numbeo</a></article><article><h2>Reconoce los billetes</h2><p>Color y animal del reverso · segunda familia</p>'+[[2,'🐢 Tortuga','#83c6ec'],[5,' Garza','#cea5db'],[10,'🦜 Guacamayo','#ed9a8b'],[20,'🐒 Tití león dorado','#f5cb66'],[50,'🐆 Jaguar','#cfac8b'],[100,'🐟 Mero','#84cec6'],[200,'🐺 Lobo de crin','#b8b6a2']].map(([n,a,c])=>'<div class="note" style="--t:'+c+'"><b>R$ '+n+'</b>'+a+'</div>').join('')+'<p><a href="https://www.bcb.gov.br/dinheirobrasileiro/es/segunda-familia-cedulas.html">Ver billetes oficiales · Banco Central do Brasil</a></p></article>';
}
function resetForm(){editing=null;$('expenseForm').reset();$('date').value=today();$('cancel').hidden=true;$('formTitle').textContent='Registrar gasto'}
$('cancel').onclick=resetForm;
$('category').replaceChildren(...categories.map(n=>new Option(n,n)));
$('history').onclick=ev=>{const b=ev.target.closest('button');if(!b)return;const row=state.expenses.find(e=>e.id===(b.dataset.edit||b.dataset.delete));if(!row)return;if(b.dataset.delete){if(confirm('¿Eliminar este gasto?')){state.expenses=state.expenses.filter(e=>e.id!==row.id);if(editing===row.id)resetForm();save();render()}return}editing=row.id;$('cost').value=row.amount;$('currency').value=row.currency;$('category').value=row.category;$('date').value=row.date;$('cancel').hidden=false;$('formTitle').textContent='Editar gasto';$('cost').focus()};
$('expenseForm').onsubmit=ev=>{ev.preventDefault();const old=state.expenses.find(e=>e.id===editing),currency=$('currency').value,amount=$('cost').valueAsNumber,r=old?.currency===currency?old.rate:rate();if(currency==='BRL'&&!r){alert('Ingresa primero la tasa en el conversor.');return}if(currency==='CLP'&&!Number.isInteger(amount)){alert('Ingresa pesos enteros.');return}const row={id:editing||crypto.randomUUID(),date:$('date').value,category:$('category').value,currency,amount,rate:r,clp:currency==='BRL'?Math.round(amount*r):amount};if(old)Object.assign(old,row);else state.expenses.push(row);save();resetForm();render()};
$('rates').onsubmit=e=>{e.preventDefault();state.prex=$('manual').valueAsNumber;state.prexAt=Date.now();state.source='prex';save();render()};
async function refresh(){try{const res=await fetch('https://open.er-api.com/v6/latest/BRL',{cache:'no-store'});if(!res.ok)throw Error();const data=await res.json();if(!(data.rates?.CLP>0&&data.time_last_update_unix>0))throw Error();state.market=data.rates.CLP;state.marketAt=data.time_last_update_unix*1000;save();$('network').textContent='';render()}catch{$('network').textContent='Sin actualización de mercado. Puedes usar la última tasa guardada o ingresar Prex.'}}
$('auto').onclick=async()=>{if(!state.market)await refresh();if(state.market){state.source='auto';save();render();refresh()}};
$('from').onchange=$('amount').oninput=converted;
for(const n of quick){let b=document.createElement('button');b.textContent='R$'+n;b.onclick=()=>{$('amount').value=n;$('from').value='BRL';converted()};$('quick').append(b)}
const plain=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
const canSpeak='speechSynthesis' in window;
const mine=()=>{try{return JSON.parse(localStorage.getItem('brasil-mis-frases')||'[]')}catch{return[]}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function phrases(){
const q=plain($('search').value.trim());
const saved=mine(),own=saved.map((x,i)=>[x,i]).filter(([x])=>!q||plain(x.es+' '+x.pt).includes(q));
const mineHtml='<details class="group mine"'+(q||own.length?' open':'')+'><summary>⭐ Mis frases <span class="count">'+saved.length+'</span></summary>'+(own.length?(canSpeak?'<button type="button" class="playall" data-playall>▶ Escuchar todas: portugués, significado y repetición</button>':'')+own.map(([x,i])=>'<div class="phrase"><div><small>'+esc(x.es)+'</small><b lang="pt-BR">'+esc(x.pt)+'</b><i>'+esc(x.say)+'</i></div>'+(canSpeak?'<button type="button" data-say="'+esc(x.pt)+'" aria-label="Escuchar en portugués">🔊</button>':'')+'<button type="button" class="del" data-del="'+i+'" aria-label="Borrar frase">🗑</button></div>').join(''):'<p class="empty">'+(q?'Ninguna de tus frases coincide.':'Lo que traduzcas en <b>Traductor</b> se guarda aquí automáticamente, con pronunciación y sonido.')+'</p>')+'</details>';
const html=mineHtml+frases.map(([title,icon,rows])=>{const found=rows.filter(([es,pt])=>!q||plain(es+' '+pt).includes(q));return found.length?'<details class="group"'+(q?' open':'')+'><summary>'+icon+' '+title+' <span class="count">'+found.length+'</span></summary>'+(canSpeak?'<button type="button" class="playall" data-playall>▶ Escuchar todas: portugués, significado y repetición</button>':'')+found.map(([es,pt,say])=>'<div class="phrase"><div><small>'+es+'</small><b lang="pt-BR">'+pt+'</b><i>'+say+'</i></div>'+(canSpeak?'<button type="button" data-say="'+pt+'" aria-label="Escuchar en portugués">🔊</button>':'')+'</div>').join('')+'</details>':''}).join('');
$('list').innerHTML=html;
}
$('search').oninput=phrases;
function voz(text,lang,rate){const u=new SpeechSynthesisUtterance(text.replaceAll('/',',').replaceAll('…','').replace(/[«»]/g,''));u.lang=lang;u.rate=rate;const v=speechSynthesis.getVoices().find(v=>v.lang.replace('_','-')===lang)||speechSynthesis.getVoices().find(v=>v.lang.startsWith(lang.slice(0,2)));if(v)u.voice=v;return u}
let playing=null;
function stopAll(){speechSynthesis.cancel();if(playing){playing.textContent=playing.dataset.label;playing.classList.remove('on')}document.querySelectorAll('.phrase.now').forEach(x=>x.classList.remove('now'));playing=null}
function playAll(btn){
if(playing===btn){stopAll();return}stopAll();
const rows=[...btn.closest('details').querySelectorAll('.phrase')];if(!rows.length)return;
btn.dataset.label=btn.textContent;btn.textContent='⏹ Detener';btn.classList.add('on');playing=btn;
rows.forEach((r,k)=>{const pt=r.querySelector('b').textContent,es=r.querySelector('small').textContent;
const a=voz(pt,'pt-BR',.8);a.onstart=()=>{rows.forEach(x=>x.classList.remove('now'));r.classList.add('now');r.scrollIntoView({block:'center',behavior:'smooth'})};
speechSynthesis.speak(a);speechSynthesis.speak(voz(es,'es-419',1));const c=voz(pt,'pt-BR',.8);if(k===rows.length-1)c.onend=()=>stopAll();speechSynthesis.speak(c)});
}
$('list').onclick=ev=>{const pa=ev.target.closest('[data-playall]');if(pa){ev.preventDefault();playAll(pa);return}const d=ev.target.closest('[data-del]');if(d){if(confirm('¿Borrar esta frase de Mis frases?')){const l=mine();l.splice(+d.dataset.del,1);try{localStorage.setItem('brasil-mis-frases',JSON.stringify(l))}catch{}phrases()}return}const b=ev.target.closest('[data-say]');if(!b)return;const u=new SpeechSynthesisUtterance(b.dataset.say.replaceAll('/',',').replaceAll('…',''));u.lang='pt-BR';u.rate=.85;const voice=speechSynthesis.getVoices().find(v=>v.lang.replace('_','-')==='pt-BR');if(voice)u.voice=voice;u.onerror=()=>{$('voiceNote').hidden=false;$('voiceNote').textContent='No se pudo reproducir el audio en este dispositivo.'};speechSynthesis.cancel();speechSynthesis.speak(u)};
window.renderPhrases=phrases;phrases();
const scheme=matchMedia('(prefers-color-scheme: dark)');
function theme(){document.documentElement.dataset.theme=state.theme==='system'?(scheme.matches?'dark':'light'):state.theme;$('theme').textContent={system:'Sistema',dark:'Oscuro',light:'Claro'}[state.theme]}
$('theme').onclick=()=>{state.theme={system:'dark',dark:'light',light:'system'}[state.theme];save();theme()};scheme.onchange=theme;
{const d=Math.ceil((Date.parse('2027-01-18T00:00:00-03:00')-Date.now())/86400000);$('countdown').textContent=d>1?'· en '+d+' días':d===1?'· ¡mañana!':''}
resetForm();theme();page('home');render();if(state.prex)$('manual').value=state.prex;refresh();window.addEventListener('online',refresh);setInterval(refresh,6*3600000);
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{$('offline').textContent='Disponible sin conexión en este dispositivo.'}).catch(()=>{$('offline').textContent='Descarga sin conexión pendiente. Vuelve a abrir la app con internet.'});
