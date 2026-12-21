'use strict';
// Aproximación para hispanohablantes del portugués de Brasil. La sílaba en MAYÚSCULAS lleva el acento.
const pronunciar=(()=>{
const V='aeiouáéíóúâêôãõàü';
const isV=c=>!!c&&V.includes(c);
const atonas=new Set(['o','os','do','dos','no','nos','de','que','me','te','se','e','lhe']);
const especiales={'é':'E','táxi':'TAC-si','wi-fi':'UAI-fai','muito':'MUIN-tu','muita':'MUIN-ta','check-in':'che-QUIN','shopping':'SHO-pin','pix':'PIKS'};
function nucleos(w){
const out=[];
for(let i=0;i<w.length;i++){
const c=w[i];if(!isV(c))continue;
if(c==='u'&&/[qg]/.test(w[i-1]||'')&&isV(w[i+1]))continue;
const last=out[out.length-1],rest=w.slice(i+1);
const glide=last&&last.end===i-1&&(((c==='i'||c==='u')&&!/^(nh|[lmnrz](?![aeiouáéíóúâêôãõ]))/.test(rest))||(w[i-1]==='ã'&&(c==='o'||c==='e'))||(w[i-1]==='õ'&&c==='e'));
if(glide)last.end=i;else out.push({start:i,end:i});
}
return out;
}
function acento(w,n){
const has=re=>n.findIndex(s=>re.test(w.slice(s.start,s.end+1)));
let k=has(/[áéíóúâêô]/);if(k<0)k=has(/[ãõ]/);if(k>=0)return k;
return /([aeo]s?|am|em|ens)$/.test(w)?Math.max(0,n.length-2):n.length-1;
}
function cortes(w,n){
const starts=[0];
for(let k=1;k<n.length;k++){
const from=n[k-1].end+1,to=n[k].start,cons=w.slice(from,to);
let cut=to;
if(cons.length){cut=/(ch|lh|nh|qu|gu|ss|rr|[pbtdcgfv][rl])$/.test(cons)?to-2:to-1}
starts.push(Math.max(from,cut));
}
return starts;
}
function palabra(w){
if(especiales[w])return especiales[w];
if(w.includes('-'))return w.split('-').map(palabra).join('-');
const n=nucleos(w);if(!n.length)return w;
const atona=atonas.has(w),st=atona?-1:acento(w,n),starts=cortes(w,n),syl=starts.map(()=>'');
const sylOf=i=>{let k=0;while(k+1<starts.length&&starts[k+1]<=i)k++;return k};
const finalE=i=>w[i]==='e'&&/^s?$/.test(w.slice(i+1))&&sylOf(i)!==st;
for(let i=0;i<w.length;i++){
const c=w[i],p=w[i-1]||'',x=w[i+1]||'',k=sylOf(i);let o=c,skip=0;
if(c+x==='ch'){o='sh';skip=1}
else if(c+x==='lh'){o='li';skip=1}
else if(c+x==='nh'){o='ñ';skip=1}
else if(c+x==='ss'){o='s';skip=1}
else if(c+x==='rr'){o='j';skip=1}
else if((c==='s'||c==='x')&&x==='c'&&/[eiéíê]/.test(w[i+2]||'')){o=''}
else if(c==='ç')o='s';
else if(c==='c')o=/[eiéíê]/.test(x)?'s':'c';
else if(c==='q'&&x==='u'){if(/[eiéíê]/.test(w[i+2]||''))o='qu';else o='cu';skip=1}
else if(c==='g'){if(/[eiéíê]/.test(x))o='zh';else if(x==='u'&&/[eiéíê]/.test(w[i+2]||'')){o='gu';skip=1}}
else if(c==='j')o='zh';
else if(c==='h')o='';
else if(c==='r')o=(!p||/[nls]/.test(p))?'j':'r';
else if(c==='s')o=isV(p)&&isV(x)?'z':'s';
else if(c==='z')o=x?'z':'s';
else if(c==='x')o=!p?'sh':(p==='e'&&i===1&&isV(x))?'z':isV(x)?'sh':'s';
else if(c==='l')o=isV(x)||p==='u'?'l':'u';
else if((c==='t'||c==='d')&&(/[ií]/.test(x)||finalE(i+1)))o=c==='t'?'ch':'y';
else if((c==='m'||c==='n')&&!isV(x)&&x!=='h'){
if(c==='m'&&!x&&p==='a')o='un';else if(c==='m'&&!x&&(p==='e'||p==='é'||p==='ê'))o='in';else o='n'}
else if(c==='ã')o=(x==='o'||x==='e')?'a':'an';
else if(c==='õ')o=x==='e'?'o':'on';
else if(c==='o'&&p==='ã')o='un';
else if(c==='e'&&(p==='ã'||p==='õ'))o='in';
else if(c==='e'&&(finalE(i)||atona))o='i';
else if(c==='o'&&/^s?$/.test(w.slice(i+1))&&(k!==st||atona)&&!isV(p))o='u';
else o=c.normalize('NFD').replace(/\p{M}/gu,'');
syl[k]+=o;i+=skip;
}
return syl.map((s,k)=>k===st&&syl.length>1?s.toUpperCase():s).join('-');
}
return texto=>texto.toLowerCase().normalize('NFC').replace(/[\p{L}]+(-[\p{L}]+)*/gu,palabra);
})();
if(typeof module!=='undefined')module.exports=pronunciar;
