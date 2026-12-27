'use strict';
(()=>{
const el=id=>document.getElementById(id);
document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>page(b.dataset.lang));
const topics=[
 ['Conversación',[0,4,5,6],'M3 4h18v12H9l-6 5zM7 9h10M7 12h6'],
 ['Comer y beber',[2,11,12],'M5 3v6q3 5 6 0V3M8 3v18M18 21V3q-5 4-4 11h4'],
 ['Transporte',[3,7,8,9,17],'M3 15h18l-2-7H5zM3 15v4h18v-4M6 19v2m12-2v2M8 5h8M7 12h1m8 0h1'],
 ['Playa y paseos',[15,16],'M2 12q4-14 19-5L2 12M12 10l2 7M2 20q3-3 6 0t6 0t7 0'],
 ['Compras y pagos',[1,13,14,18],'M3 6h18v14H3zM3 10h18M7 16h4'],
 ['Hotel e internet',[10,20],'M3 4v17m18-2v2M3 17h18v-5H3M6 12V8h5v4'],
 ['Salud y ayuda',[19,21],'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z'],
 ['Jerga y expresiones',[22,23,24],'M3 5h18v14H3zM7 10h3l-2 4m6-4h3l-2 4']
];
const art=d=>'<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>';
const total=frases.flatMap(g=>g[2]).length;
let active='all';
const root=el('topics'),search=el('search');
root.innerHTML='<div class="bookNav"><button data-book="all">Todas</button><button data-book="favs">Favoritas <span></span></button><button data-book="mine">Mis frases <span></span></button></div><div id="categories"><h2>¿Qué necesitas decir?</h2><div class="situation">'+topics.map(([name,ids,path],i)=>'<button data-book="'+i+'"><span>'+art(path)+'</span><strong>'+name+'</strong><small>'+ids.reduce((n,k)=>n+frases[k][2].length,0)+' frases</small></button>').join('')+'</div></div><div id="bookTitle"></div>';
const pop=document.createElement('dialog');
pop.id='showPT';
pop.innerHTML='<button aria-label="Cerrar frase" id="closePT">×</button><small>PORTUGUÊS · BRASIL</small><strong lang="pt-BR"></strong><p></p><button id="copyPT">Copiar portugués</button>';
document.body.append(pop);
el('closePT').onclick=()=>pop.close();
el('copyPT').onclick=async()=>{try{await navigator.clipboard.writeText(pop.querySelector('strong').textContent);el('copyPT').textContent='Copiado'}catch{el('copyPT').textContent='Selecciona el texto para copiar'}};
el('list').addEventListener('click',e=>{
 const btn=e.target.closest('.showPhrase');if(!btn)return;
 const box=btn.parentElement;
 pop.querySelector('strong').textContent=box.querySelector('b').textContent;
 pop.querySelector('p').textContent=box.querySelector('small').textContent;
 el('copyPT').textContent='Copiar portugués';pop.showModal();
});
function update(){
 const q=search.value.trim(),topic=topics[active],browse=active==='all'&&!q;
 el('categories').hidden=!browse;
 root.querySelectorAll('.bookNav button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.book===active)));
 root.querySelector('[data-book=favs] span').textContent=favs().length;
 root.querySelector('[data-book=mine] span').textContent=mine().length;
 let count=0;
 el('list').querySelectorAll('details').forEach(d=>{
  const ok=active==='all'?(!d.matches('.mine,.favs')||!!q):topic?topic[1].includes(Number(d.dataset.group)):d.classList.contains(active);
  const n=d.querySelectorAll('.phrase').length;
  d.hidden=!ok||!!(q&&!n);
  if(d.hidden)return;
  count+=n;
  d.querySelector('.count').textContent=n;
  if(!browse)d.open=true;
  d.querySelectorAll('.phrase,.reply').forEach(row=>{
   if(row.querySelector('.showPhrase'))return;
   const btn=document.createElement('button');btn.className='showPhrase';btn.textContent='Mostrar';row.querySelector('.star').after(btn);
  });
 });
 const label=topic?topic[0]:active==='mine'?'Mis frases':active==='favs'?'Favoritas':q?'Resultados':'Todas las categorías';
 el('bookTitle').innerHTML='<h2>'+label+'</h2><small>'+(browse?total:count)+' '+(count===1?'frase':'frases')+'</small>';
 el('bookEmpty').hidden=!!count||!q;
}
window.refreshTopics=update;
function filter(key){
 active=key;search.value='';phrases();window.scrollTo(0,0)
}
root.onclick=e=>{const b=e.target.closest('[data-book]');if(b)filter(b.dataset.book)};
el('savedJump').onclick=()=>{filter('mine');page('phrases')};
el('copyText').onclick=async()=>{try{await navigator.clipboard.writeText(el('translated').textContent);el('copyText').textContent='Copiado';setTimeout(()=>el('copyText').textContent='Copiar',1600)}catch{el('translateStatus').textContent='Selecciona el texto para copiarlo.'}};
const options=[4,11,8,15].map(i=>frases[i][2][0]);
function instant(){
 const es=el('sourceLabel').textContent.includes('español');
 el('instant').innerHTML='<h2>Frases rápidas</h2><small>Disponibles sin internet</small>'+options.map((row,i)=>'<button data-pick="'+i+'"><span>'+esc(row[es?0:1])+'</span> ↗</button>').join('')
}
el('instant').onclick=e=>{let b=e.target.closest('[data-pick]');if(!b)return;let es=el('sourceLabel').textContent.includes('español');el('source').value=options[b.dataset.pick][es?0:1];el('source').dispatchEvent(new Event('input'));el('translate').click();el('result').scrollIntoView({block:'center'})};
el('direction').addEventListener('click',instant);
instant();update();
})();
