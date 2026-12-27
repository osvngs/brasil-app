'use strict';
(()=>{
const $=id=>document.getElementById(id);
let toPt=true,request=0;
function setup(){
request++;
$('translate').textContent=toPt?'Traducir al portugués':'Traducir al español';
$('source').placeholder=toPt?'¿Cuánto cuesta?':'Quanto custa?';
$('outLang').textContent=toPt?'Português · Brasil':'Español';
$('lengthNote').textContent='0 / 200';
$('direction').textContent=toPt?'Español → Portugués ⇄':'Portugués → Español ⇄';
$('sourceLabel').textContent=toPt?'Escribe en español':'Escribe en portugués';
$('source').value='';$('result').hidden=true;$('translateStatus').textContent='';$('translate').disabled=false;
}
function speak(text){
const u=new SpeechSynthesisUtterance(text);u.lang='pt-BR';u.rate=.85;
const voice=speechSynthesis.getVoices().find(v=>v.lang.replace('_','-')==='pt-BR');if(voice)u.voice=voice;
speechSynthesis.cancel();speechSynthesis.speak(u);
}
async function translate(){
const text=$('source').value.trim(),id=++request;
$('result').hidden=true;
if(!text){$('translateStatus').textContent='Escribe algo para traducir.';return}
const local=frases.flatMap(group=>group[2]).find(row=>row[toPt?0:1].trim().toLowerCase()===text.toLowerCase());
if(!local&&!navigator.onLine){$('translateStatus').textContent='Sin internet. Consulta las frases guardadas en Frases.';return}
$('translateStatus').textContent='Traduciendo…';$('translate').disabled=true;
try{
let out;
if(local){out=local[toPt?1:0]}else{
const res=await fetch('https://api.mymemory.translated.net/get?q='+encodeURIComponent(text)+'&langpair='+(toPt?'es|pt-BR':'pt-BR|es'),{signal:AbortSignal.timeout(10000)});
const data=await res.json();
if(id!==request)return;
if(data.quotaFinished||res.status===429)throw Error('quota');
if(!res.ok||Number(data.responseStatus)!==200||!data.responseData?.translatedText)throw Error();
out=new DOMParser().parseFromString(data.responseData.translatedText,'text/html').body.textContent;
}
$('translated').textContent=out;$('translated').lang=toPt?'pt-BR':'es';
$('say').textContent=toPt?(local?.[2]||pronunciar(out)):'';
$('speakResult').hidden=!(toPt&&'speechSynthesis' in window);
$('result').hidden=false;
const pt=toPt?out:text,es=toPt?text:out;
try{const k='brasil-mis-frases',list=JSON.parse(localStorage.getItem(k)||'[]').filter(x=>x.pt.toLowerCase()!==pt.toLowerCase());list.unshift({es,pt,say:local?.[2]||pronunciar(pt),at:Date.now()});localStorage.setItem(k,JSON.stringify(list.slice(0,300)));$('translateStatus').textContent='Guardada en Mis frases';window.renderPhrases?.()}catch{$('translateStatus').textContent='No se pudo guardar la frase en este dispositivo.'}
}catch(e){
if(id!==request)return;
$('translateStatus').textContent=e.message==='quota'?'Se acabó el cupo gratuito de hoy. Usa la pestaña Frases.':'No se pudo traducir. Revisa tu internet o usa la pestaña Frases.';
}finally{if(id===request)$('translate').disabled=false}
}
$('direction').onclick=()=>{toPt=!toPt;setup()};
$('source').oninput=()=>{request++;$('translate').disabled=false;$('result').hidden=true;$('translateStatus').textContent='';$('lengthNote').textContent=$('source').value.length+' / 200'};
$('eraseText').onclick=()=>{setup();$('source').focus()};
$('translate').onclick=translate;
$('speakResult').onclick=()=>speak($('translated').textContent);
setup();
})();
