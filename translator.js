'use strict';
(()=>{
const $=id=>document.getElementById(id);
let toPt=true,request=0;
function setup(){
request++;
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
if(!navigator.onLine){$('translateStatus').textContent='Sin internet. Consulta las frases guardadas en Frases.';return}
$('translateStatus').textContent='Traduciendo…';$('translate').disabled=true;
try{
const res=await fetch('https://api.mymemory.translated.net/get?q='+encodeURIComponent(text)+'&langpair='+(toPt?'es|pt-BR':'pt-BR|es'),{signal:AbortSignal.timeout(10000)});
const data=await res.json();
if(id!==request)return;
if(data.quotaFinished||res.status===429)throw Error('quota');
if(!res.ok||Number(data.responseStatus)!==200||!data.responseData?.translatedText)throw Error();
const out=new DOMParser().parseFromString(data.responseData.translatedText,'text/html').body.textContent;
$('translated').textContent=out;$('translated').lang=toPt?'pt-BR':'es';
$('say').textContent=toPt?pronunciar(out):'';
$('speakResult').hidden=!(toPt&&'speechSynthesis' in window);
$('result').hidden=false;
const pt=toPt?out:text,es=toPt?text:out;
try{const k='brasil-mis-frases',list=JSON.parse(localStorage.getItem(k)||'[]').filter(x=>x.pt.toLowerCase()!==pt.toLowerCase());list.unshift({es,pt,say:pronunciar(pt),at:Date.now()});localStorage.setItem(k,JSON.stringify(list.slice(0,300)));$('translateStatus').textContent='📝 Guardada en Frases › Mis frases';window.renderPhrases?.()}catch{$('translateStatus').textContent='No se pudo guardar la frase en este dispositivo.'}
}catch(e){
if(id!==request)return;
$('translateStatus').textContent=e.message==='quota'?'Se acabó el cupo gratuito de hoy. Usa la pestaña Frases.':'No se pudo traducir. Revisa tu internet o usa la pestaña Frases.';
}finally{if(id===request)$('translate').disabled=false}
}
$('direction').onclick=()=>{toPt=!toPt;setup()};
$('translate').onclick=translate;
$('speakResult').onclick=()=>speak($('translated').textContent);
setup();
})();
