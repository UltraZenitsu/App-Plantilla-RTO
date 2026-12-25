(()=>{const $=i=>document.getElementById(i),B=document.body,H=document.documentElement;
let E={peso:{},dos:{},cel:0,igual:false,vivo:true,sem:1,osc:null,fi:true,fd:true,di:true,dd:true,inv:false};
try{E={...E,...JSON.parse(localStorage.getItem('extra'))}}catch(x){}
const graba=()=>{try{localStorage.setItem('extra',JSON.stringify(E))}catch(x){}};
let tt;const aviso=t=>{let n=$('toast');if(!n){n=document.createElement('div');n.id='toast';n.setAttribute('role','status');B.append(n)}n.textContent=t;n.className='ve';clearTimeout(tt);tt=setTimeout(()=>n.className='',1600)};
window.extra=()=>E;
// tinta distinta en cada tarjeta, siempre dentro de los mismos límites
window.jit=()=>{if(!E.vivo)return{x:0,y:0,r:0,a:1,tx:0,ty:0};let q=(E.sem*7919)%2147483647||1;const n=()=>(q=(q*48271)%2147483647)/2147483647;n();n();
return{x:(n()-.5)*14,y:(n()-.5)*10,r:(n()-.5)*6,a:.72+n()*.28,tx:n()*200,ty:n()*200}};
const tinta=window.selloTinta;window.selloTinta=(g,cv,k)=>{const j=jit();tinta(g,cv,{...k,x:k.x+j.x/11,y:k.y+j.y/7,r:k.r+j.r,op:(k.op??100)*j.a})};
// grosor y doble línea de cada texto
const mov=window.mover;window.mover=(g,P,k,x,y,fn)=>mov(g,P,k,x,y,()=>{const w=E.peso[k],F=g.fillText,M=g.measureText;
const partes=t=>{let l=String(t).split(/\s*(?:\/\/|\n)\s*/);if(l.length<2&&E.dos[k]){const p=l[0].split(' ');if(p.length>1){const m=Math.ceil(p.length/2);l=[p.slice(0,m).join(' '),p.slice(m).join(' ')]}}return l};
const fuente=()=>{if(!w)return;const px=parseFloat(g.font.match(/([\d.]+)px/)[1]);g.font=w==='fina'?'300 '+px+'px sans-serif-light, Arial':(w==='normal'?'':'bold ')+px+'px Tarjeta, Arial, sans-serif';return px};
g.measureText=t=>{fuente();return partes(t).map(v=>M.call(g,v)).sort((a,b)=>b.width-a.width)[0]};
g.fillText=(t,a,b,max)=>{fuente();const px=parseFloat(g.font.match(/([\d.]+)px/)[1]),l=partes(t);l.forEach((v,i)=>{const yy=b+(i-(l.length-1)/2)*px*1.02,arg=max===undefined?[v,a,yy]:[v,a,yy,max];F.apply(g,arg);if(w==='extra'){g.strokeStyle=g.fillStyle;g.lineWidth=px*.045;g.lineJoin='round';g.strokeText(...arg)}})};
try{fn()}finally{delete g.fillText;delete g.measureText}});
// celeste más o menos intenso (funciona también sobre tus plantillas)
window.despues=cv=>{if(!E.cel)return;const x=cv.getContext('2d'),im=x.getImageData(0,0,cv.width,cv.height),a=im.data,f=Math.abs(E.cel)/100,m=E.cel>0?0:255;
for(let i=0;i<a.length;i+=4)if(a[i+2]-a[i]>90&&a[i+1]-a[i]>50){a[i]+=(m-a[i])*f;a[i+1]+=(m-a[i+1])*f;a[i+2]+=(m-a[i+2])*f}x.putImageData(im,0,0)};
const pin=window.pintar;window.pintar=()=>{pin();despues($('c'));if(E.igual)window.draw2?.()};
const todo=()=>{graba();pintar();draw2()};
// ---------- panel ----------
const caja=document.createElement('details');caja.id='estilo';$('extras').prepend(caja);
caja.innerHTML=`<summary>🎨 Estilo y extras</summary>
<label>Texto a cambiar<select id="sq"></select></label><div class="fila" id="pesos"><button data-w="fina">Fina</button><button data-w="normal">Normal</button><button data-w="bold">Negrita</button><button data-w="extra">Gruesa</button><button data-w="">Original</button></div>
<label><input type="checkbox" id="dos"> Partir en 2 líneas</label><p class="tip">También podés cortar donde quieras escribiendo // en el texto.</p>
<label>Celeste: menos ◀ ▶ más intenso<input type="range" id="cel" min="-50" max="50"></label>
<label><input type="checkbox" id="igual"> Título del dorso igual al del frente</label>
<label><input type="checkbox" id="vivo"> Sello distinto en cada tarjeta</label><button id="otro" class="sec">🎲 Probar otra estampada</button>
<label>Orden en la imagen “las 2 en una”<select id="inv"><option value="0">Frente a la izquierda, dorso a la derecha</option><option value="1">Dorso a la izquierda, frente a la derecha</option></select></label>
<p class="tip">Reborde en la imagen “las 2 en una”. Destildá un lado para quitarlo:</p>
<div class="fila"><label><input type="checkbox" id="fi"> Frente izq.</label><label><input type="checkbox" id="fd"> Frente der.</label><label><input type="checkbox" id="di"> Dorso izq.</label><label><input type="checkbox" id="dd"> Dorso der.</label></div>`;
const lista=()=>{const v2=d.v===2,o=v2?[...[1,2,5,6,7].map(n=>['v2t'+n,n===2?'Títulos 2-3-4':'Título '+n]),...Array.from({length:41},(_,i)=>['v2x'+(i+1),'Texto '+(i+1)])]:[...d.t.map((t,i)=>['t'+i,'Título '+(i+1)]),...d.c.map((c,i)=>['c'+i,'Casillero '+(i+1)]),['m','Casillero del medio'],['l0','Caja izquierda'],['l1','Caja derecha'],['f','Pie']];
return[...o.map(a=>[a[0],'Frente · '+a[1]]),...[['titulo','Título'],['subtitulo','Subtítulo'],['texto1','Fila chiquita'],['texto2','Texto 2'],['lat','Vertical'],['st','Sello título'],['sf','Sello fecha'],['sl','Sello local'],['num','Círculo'],['texto3','Abajo izquierda'],['texto4','Abajo derecha']].map(a=>[a[0],'Dorso · '+a[1]])]};
const marca=()=>{const k=$('sq').value;$('dos').checked=!!E.dos[k];$('pesos').querySelectorAll('button').forEach(b=>b.className=(E.peso[k]||'')===b.dataset.w?'':'sec')};
const llena=()=>{const s=$('sq'),v=s.value;s.length=0;lista().forEach(a=>s.add(new Option(a[1],a[0])));if([...s.options].some(o=>o.value===v))s.value=v;marca()};
$('sq').onchange=marca;caja.ontoggle=llena;llena();
$('pesos').onclick=v=>{const w=v.target.dataset.w;if(w===undefined)return;E.peso[$('sq').value]=w;marca();todo();aviso('Letra: '+v.target.textContent)};
$('dos').onchange=()=>{E.dos[$('sq').value]=$('dos').checked;todo()};
$('inv').value=E.inv?'1':'0';$('inv').onchange=()=>{E.inv=$('inv').value==='1';graba()};
$('cel').value=E.cel;$('cel').oninput=()=>{E.cel=+$('cel').value;todo()};
for(const k of['igual','vivo','fi','fd','di','dd']){$(k).checked=E[k];$(k).onchange=()=>{E[k]=$(k).checked;todo()}}
$('otro').onclick=()=>{E.sem++;todo();aviso(E.vivo?'Nueva estampada':'Activá “Sello distinto”')};
// ---------- vista: minimizar y modo oscuro ----------
document.querySelectorAll('.top').forEach(t=>{const b=document.createElement('button');b.className='sec ver';b.textContent='▲ Ocultar imagen';t.prepend(b);b.onclick=()=>{const m=B.classList.toggle('mini');document.querySelectorAll('.ver').forEach(v=>v.textContent=m?'▼ Ver imagen':'▲ Ocultar imagen')}});
const osc=document.createElement('button');osc.id='osc';osc.className='sec';$('extras').append(osc);
const tema=()=>{const o=E.osc??matchMedia('(prefers-color-scheme: dark)').matches;H.classList.toggle('oscuro',o);H.classList.toggle('claro',!o);osc.textContent=o?'☀️ Modo claro':'🌙 Modo oscuro'};tema();
osc.onclick=()=>{E.osc=!H.classList.contains('oscuro');graba();tema()};
// ---------- barra plegable ----------
const barra=document.querySelector('.barra'),asa=document.createElement('button');asa.id='asa';barra.prepend(asa);let fija=null;
const abre=o=>{B.classList.toggle('baja',!o);asa.textContent=o?'▾ achicar':'▴ guardar y más'};abre(false);
asa.onclick=()=>{fija=B.classList.contains('baja');abre(fija);if(!fija)setTimeout(()=>fija=null,600)};
let espera=0;addEventListener('scroll',()=>{if(espera)return;espera=requestAnimationFrame(()=>{espera=0;const falta=H.scrollHeight-innerHeight-scrollY;if(fija!==null){if(falta>160&&!fija)fija=null;return}if(falta<12)abre(true);else if(falta>160)abre(false)})},{passive:true});
// ---------- tarjeta lista ----------
window.nombre=l=>(l==='juntas'?'tarjeta-completa':l+'-tarjeta')+'-'+(($('cod').value||'sin-codigo').replace(/[^\w-]+/g,'-'))+'.png';
const listo=document.createElement('button');listo.id='listo';listo.textContent='✅ Tarjeta lista';barra.append(listo);
const hoja=document.createElement('div');hoja.id='hoja';hoja.hidden=true;B.append(hoja);
let hechas={};const sigue=()=>{hechas={};$('sig').click();$('sig').click();E.sem++;todo();setTimeout(()=>aviso('Tarjeta nueva: '+$('cod').value),200)};
const baja=(id)=>{$(id).click()};
[['📥 Las 2 separadas y siguiente',()=>{baja('save');setTimeout(()=>baja('save2'),900);setTimeout(sigue,3000)}],
['📄 Las 2 en una (doblar) y siguiente',()=>{baja('jt');setTimeout(sigue,3000)}],
['Solo frente',()=>{baja('save');hechas.f=1;if(hechas.d)setTimeout(sigue,2000)}],
['Solo dorso',()=>{baja('save2');hechas.d=1;if(hechas.f)setTimeout(sigue,2000)}],
['Siguiente sin descargar ➜',sigue],['Cancelar',()=>{}]].forEach(([t,f],i)=>{const b=document.createElement('button');b.textContent=t;if(i>1)b.className='sec';hoja.append(b);b.onclick=()=>{hoja.hidden=true;if(i<4)aviso('Descargando…');f()}});
listo.onclick=()=>hoja.hidden=!hoja.hidden;
// ---------- avisos ----------
document.addEventListener('click',v=>{const b=v.target.closest('button');if(b&&/^(🔒|🔓)/.test(b.textContent))aviso(b.textContent.startsWith('🔒')?'🔒 Bloqueo activado':'🔓 Bloqueo desactivado')});
document.addEventListener('change',v=>{const t=v.target;if(t.type==='checkbox')aviso(t.checked?'Activado ✓':'Desactivado');else if(t.matches('input,textarea,select')&&t.type!=='file')aviso('Cambio guardado ✓')});
pintar();draw2();
})();
