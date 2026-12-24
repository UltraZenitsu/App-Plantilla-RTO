// VERSIÓN 2.0: textos y ejemplos en gris. Formato: ['texto que ya viene escrito', 'ejemplo en gris']
const V2_TEXTOS = {
// VERSIÓN 2.0: textos y ejemplos en gris. Formato: ['texto que ya viene escrito', 'ejemplo en gris']
const V2_TEXTOS = {
  // ----- Títulos -----
  t1: ['VEHÍCULOS DE JURISDICCIÓN LOCAL', 'título 1'],   // arriba de todo
  t2: ['CESV', 'título 2'],   // segunda franja, izquierda
  t3: ['AGENCIA DE SEGURIDAD VIAL', 'título 3'],   // segunda franja, medio
  t4: ['MINISTERIO DE TRANSPORTE', 'título 4'],   // segunda franja, derecha
  t5: ['VEHÍCULO', 'título 5'],   // tercera franja
  t6: ['MOTOR', 'título 6'],   // cuarta franja
  t7: ['CARROCERÍA', 'título 7'],   // quinta franja

  // ----- Sección A, renglón 1 -----
  x1: ['NOMBRE', 'NOMBRE'],
  x2: ['INFORMACIÓN', 'Apellido y Nombre'],
  x3: ['INFORMACIÓN', 'DNI'],
  x4: ['INFORMACIÓN', 'TITULAR'],

  // ----- Sección A, renglón 2 -----
  x5: ['LOCALIDAD', 'LOCALIDAD'],
  x6: ['INFORMACIÓN', 'Localidad'],
  x7: ['INFORMACIÓN', 'Provincia'],

  // ----- Título 5, izquierda arriba -----
  x8: ['DOMINIO', 'DOMINIO'],
  x9: ['INFORMACIÓN', 'Patente'],

  // ----- Título 5, derecha arriba -----
  x10: ['MARCA', 'MARCA'],
  x11: ['INFORMACIÓN', 'Marca del vehículo'],

  // ----- Título 5, izquierda abajo -----
  x12: ['AÑO', 'AÑO'],
  x13: ['INFORMACIÓN', 'Año'],

  // ----- Título 5, derecha abajo -----
  x14: ['MODELO', 'MODELO'],
  x15: ['INFORMACIÓN', 'Modelo'],

  // ----- Título 6, izquierda y medio -----
  x16: ['MARCA', 'MARCA'],
  x17: ['INFORMACIÓN', 'Marca del motor'],
  x18: ['N°', 'N°'],
  x19: ['INFORMACIÓN', 'Número de motor'],

  // ----- Título 6, derecha -----
  x20: ['COMB.', 'COMB.'],
  x21: ['INFORMACIÓN', 'Combustible'],

  // ----- Título 7, izquierda y medio -----
  x22: ['MARCA', 'MARCA'],
  x23: ['INFORMACIÓN', 'Marca de carrocería'],
  x24: ['N°', 'N°'],
  x25: ['INFORMACIÓN', 'Número de chasis'],

  // ----- Título 7, derecha -----
  x26: ['TIPO', 'TIPO'],
  x27: ['INFORMACIÓN', 'Tipo de vehículo'],

  // ----- Abajo, renglón 1 -----
  x28: ['TRT:', 'TRT:'],
  x29: ['INFORMACIÓN', 'Taller'],
  x30: ['NÚMERO DE REGISTRO', 'REGISTRO'],
  x31: ['INFORMACIÓN', 'Número de registro'],

  // ----- Abajo, renglón 2 -----
  x32: ['RESULTADO DE LA INSPECCIÓN', 'RESULTADO'],
  x33: ['APTO', 'APTO / RECHAZADO'],

  // ----- Caja izquierda, renglón -----
  x34: ['FECHA DE EMISIÓN', 'EMISIÓN'],
  x35: ['INFORMACIÓN', 'DD/MM/AAAA'],

  // ----- Caja derecha, renglón -----
  x36: ['VENCE', 'VENCE'],
  x37: ['INFORMACIÓN', 'DD/MM/AAAA'],

  // ----- Caja grande izquierda -----
  x38: ['CLASIFICACIÓN:', 'CLASIFICACIÓN:'],
  x39: ['IDENTIFICACIÓN:', 'IDENTIFICACIÓN:'],
  x40: ['PRIVADO Y PARTICULAR', 'PRIVADO Y PARTICULAR'],

  // ----- Pie, abajo a la derecha -----
  x41: ['FIRMA Y SELLO DIRECTOR TÉCNICO', 'Pie'],
};

// ===== de acá para abajo es el dibujo, no hace falta tocarlo =====
const V2_FILAS = [[[1,67,434,40.2,1],[2,287,431,49.4,0],[3,1512,431,49.4,0],[4,1919,431,49.4,0],2171],[[5,58,507,40.2,1],[6,453,504,49.4,0],[7,701,504,49.4,0],2171],[[8,58,694,40.5,1],[9,253,691,49.4,0],640],[[10,680,683,49.4,1],[11,943,683,49.4,0],2171],[[12,58,764,49.4,1],[13,318,764,49.4,0],640],[[14,668,760,49.4,1],[15,930,760,49.4,0],2171],[[16,52,919,49.4,1],[17,326,919,49.4,0],[18,777,919,49.4,1],[19,1040,919,49.4,0],1482],[[20,1517,922,49.4,1],[21,1777,922,49.4,0],2171],[[22,53,1078,49.4,1],[23,327,1078,49.4,0],[24,777,1078,49.4,1],[25,1040,1078,49.4,0],1482],[[26,1511,1077,49.4,1],[27,1773,1077,49.4,0],2171],[[28,48,1188,49.4,1],[29,323,1188,49.4,0],[30,1213,1188,49.4,1],[31,1476,1188,49.4,1],2171],[[32,52,1276,32.5,1],[33,273,1274,49.4,1],2171],[[34,53,1345,46.5,1],[35,301,1344,49.4,0],1096],[[36,1179,1349,34.2,1],[37,1377,1344,49.4,0],2171],[[38,66,1405,34.6,1],1096],[[39,66,1453,41.7,1],1096],[[40,66,1505,41.7,1],1096],[[41,1645,1540,32.5,0],2171]];
const V2_FIJOS = [1, 5, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36];
const V2X = x => (x-39)*1140/2132, V2Y = y => (y-83)*697/1491;
function pintarV2(){
const az=d.az, v=d.v2;
const caja=(x0,y0,x1,y1,c)=>R(V2X(x0),V2Y(y0),V2X(x1)-V2X(x0),V2Y(y1)-V2Y(y0),c);
const escribe=(t,x,y,px,b,max,c,centro)=>{g.font=(b?'bold ':'')+px+'px Arial,Helvetica,sans-serif';g.textAlign=centro?'center':'left';g.textBaseline='middle';g.fillStyle=c;g.fillText(t,x,y,max);return Math.min(max,g.measureText(t).width)};
R(0,0,1140,697,'#fff');
const marca=()=>{g.save();g.translate(568,348);g.rotate(d.r*Math.PI/180);g.scale(d.s/100,d.s/100);F(330,1);g.textAlign='center';g.textBaseline='middle';g.globalAlpha=d.wm.op/100;g.fillStyle=tono('#467db4',d.wm.tono);g.fillText(MAY(d.w),0,0,960);g.restore()};
if(d.wm.pos==='atras')marca();
[[83,227],[264,373],[536,639],[793,874],[955,1032],[1111,1141]].forEach(f=>caja(39,f[0],2171,f[1],az));
[[39,462,2171,466],[39,719,2171,723],[647,639,651,793],[1490,874,1494,955],[1490,1032,1494,1111]].forEach(l=>caja(...l,az));
[[39,1227,2171,1230],[39,1313,2171,1316],[39,1372,2171,1375],[1105,1315,1108,1574]].forEach(l=>caja(...l,'#8a8a8a'));
g.save();g.translate(d.ox,d.oy);
const titulo=(k,t,y,px,b)=>mover(g,d.p,k,570,V2Y(y),()=>escribe(MAY(t),570,V2Y(y),px,b,1100,'#fff',1));
titulo('v2t1',v.t1[0],155,49,1);
titulo('v2t2',[v.t2[0],v.t3[0],v.t4[0]].filter(Boolean).join(' - '),321,32.5,1);
titulo('v2t5',v.t5[0],587,30,0);titulo('v2t6',v.t6[0],840,30,0);titulo('v2t7',v.t7[0],995,30,0);
for(const fila of V2_FILAS){const der=V2X(fila[fila.length-1]);let fin=0;
for(const[n,x,y,px,b]of fila.slice(0,-1)){let t=MAY(v['x'+n][0]);if((n===3||n===7)&&(d.u['par'+n]??true))t='('+t+')';
const centro=n===41,X=centro?V2X(x):Math.max(V2X(x),fin+8),size=px*1140/2132;
let w=0;mover(g,d.p,'v2x'+n,X,V2Y(y),()=>{w=escribe(t,X,V2Y(y),size,b,Math.max(30,(centro?500:der-X-6)),d.tx,centro)});if(t)fin=X+w;}}
g.restore();
if(d.wm.pos==='adelante')marca();
}
// ----- CARGA RÁPIDA: clave del texto pegado -> casilleros que llena -----
const V2_CLAVES = {
  'NOMBRE':['x2'], 'DNI':['x3'], 'TITULAR/TIPO':['x4'], 'TITULAR':['x4'], 'TIPO':['x4'],
  'LOCALIDAD':['x6'], 'PROVINCIA':['x7'], 'DOMINIO/PATENTE':['x9'], 'DOMINIO':['x9'], 'PATENTE':['x9'],
  'MARCA':['x11','x17','x23'], 'AÑO':['x13'], 'MODELO':['x15'], 'MOTOR':['x19'], 'COMBUSTIBLE':['x21'],
  'CHASIS':['x25'], 'TIPO VEHICULO':['x27'], 'TRT':['x29'], 'REGISTRO':['x31'], 'RESULTADO':['x33'],
  'EMISION':['x35'], 'VENCE':['x37']
};
// ignora mayúsculas, tildes y espacios de más
const v2Clave = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/\s+/g,' ').replace(/ ?\/ ?/g,'/').trim();

function cargaRapida(inputs){
const caja=el('details',form);caja.open=true;el('summary',caja,'⚡ Carga rápida');
const l=el('label',caja,'Pegá los datos, uno por renglón'),area=el('textarea',l);area.rows=8;area.placeholder='NOMBRE: ...\nDNI: ...\nMARCA: ...';
const boton=el('button',caja,'Transferir a tarjeta');boton.type='button';
// que la barra de abajo no reaparezca encima del botón justo al tocarlo
boton.onmousedown=e=>e.preventDefault();
const aviso=el('p',caja);aviso.className='tip';aviso.setAttribute('role','status');
const mapa={};for(const k in V2_CLAVES)mapa[v2Clave(k)]=V2_CLAVES[k];
boton.onclick=()=>{let puestos=0;const sobran=[];
for(const renglon of area.value.split('\n')){if(!renglon.trim())continue;
const corte=renglon.indexOf(':'),destinos=corte>0&&mapa[v2Clave(renglon.slice(0,corte))];let valor=renglon.slice(corte+1).trim();
if(!destinos){sobran.push(renglon.trim());continue}
if(!valor)continue;
for(const k of destinos){let t=valor;
if(k==='x3'||k==='x7'){t=t.replace(/^\(\s*|\s*\)$/g,'');if(!(d.u['par'+k.slice(1)]??true))t='('+t+')'}
d.v2[k][0]=MAY(t);inputs[k].value=d.v2[k][0]}
puestos++}
if(!puestos){aviso.textContent='No encontré datos. Usá el formato CLAVE: VALOR.';return}
changed();cuenta();
// si todo se reconoció, se limpia para el próximo; si no, queda para corregir
if(sobran.length)aviso.textContent='Datos transferidos a la tarjeta. No reconocí: '+sobran.join(' | ');
else{area.value='';aviso.textContent='Datos transferidos a la tarjeta'}};
}

// casilleros del formulario de la versión 2.0
function formularioV2(){
const inputs={};cargaRapida(inputs);
const uno=(k,nombre,fijo,rect)=>{const[i]=field(nombre,[[d.v2[k][0],t=>d.v2[k][0]=t,0,'',fijo?'nombre':'texto']]);i.placeholder='Ejemplo: '+d.v2[k][1];inputs[k]=i;if(rect)link(rect,[i]);
i.addEventListener('focus',()=>{if(i.value==='INFORMACIÓN')setTimeout(()=>i.select())});
if(k==='x3'||k==='x7'){const c='par'+k.slice(1),b=document.createElement('button');b.type='button';b.className='sec';const pinta=()=>b.textContent=(d.u[c]??true)?'🔒 Paréntesis fijos':'🔓 Paréntesis libres';pinta();cur.append(b);
b.onclick=()=>{const fijos=!(d.u[c]??true);d.u[c]=fijos;let t=d.v2[k][0];t=fijos?t.replace(/^\s*\(|\)\s*$/g,''):'('+t+')';d.v2[k][0]=i.value=t;pinta();changed()}}};
sec('Títulos (con candado)',0,1);for(let n=1;n<=7;n++)uno('t'+n,'Título '+n,1);
let n2=0;const grupos=[['Sección A (arriba)',1,7],['Título 5',8,15],['Título 6',16,21],['Título 7',22,27],['Parte de abajo',28,41]];
for(const[nombre,a,b]of grupos){sec(nombre,n2++===0,1);for(const fila of V2_FILAS)for(const[n,x,y]of fila.slice(0,-1))if(n>=a&&n<=b)uno('x'+n,'Texto '+n,V2_FIJOS.includes(n),[102+V2X(x)-(n===41?60:0),32+V2Y(y)-13,120,26])}
}
