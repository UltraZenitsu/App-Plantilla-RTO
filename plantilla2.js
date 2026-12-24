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
  x1: ['NOMBRE', 'texto 1'],
  x2: ['VELAZQUEZ JOSE MAXIMILIANO', 'texto 2'],
  x3: ['DNI 30.805.065', 'texto 3'],
  x4: ['TITULAR', 'texto 4'],
  // ----- Sección A, renglón 2 -----
  x5: ['LOCALIDAD', 'texto 5'],
  x6: ['CAPITAL', 'texto 6'],
  x7: ['SAN JUAN', 'texto 7'],
  // ----- Título 5, izquierda arriba -----
  x8: ['DOMINIO', 'texto 8'],
  x9: ['NTQ301', 'texto 9'],
  // ----- Título 5, derecha arriba -----
  x10: ['MARCA', 'texto 10'],
  x11: ['RENAULT', 'texto 11'],
  // ----- Título 5, izquierda abajo -----
  x12: ['AÑO', 'texto 12'],
  x13: ['2014', 'texto 13'],
  // ----- Título 5, derecha abajo -----
  x14: ['MODELO', 'texto 14'],
  x15: ['NUEVO LOGAN AUTHENTIQUE 1.6', 'texto 15'],
  // ----- Título 6, izquierda y medio -----
  x16: ['MARCA', 'texto 16'],
  x17: ['RENAULT', 'texto 17'],
  x18: ['N°', 'texto 18'],
  x19: ['K7MA812UA25530', 'texto 19'],
  // ----- Título 6, derecha -----
  x20: ['COMB.', 'texto 20'],
  x21: ['NAFTA - GNC', 'texto 21'],
  // ----- Título 7, izquierda y medio -----
  x22: ['MARCA', 'texto 22'],
  x23: ['RENAULT', 'texto 23'],
  x24: ['N°', 'texto 24'],
  x25: ['93Y4SRBE4EJ948190', 'texto 25'],
  // ----- Título 7, derecha -----
  x26: ['TIPO', 'texto 26'],
  x27: ['SEDAN 4 PTAS', 'texto 27'],
  // ----- Abajo, renglón 1 -----
  x28: ['TRT', 'texto 28'],
  x29: ['TECNITRANS SAN JUAN SRL', 'texto 29'],
  x30: ['NUMERO DE REGISTRO', 'texto 30'],
  x31: ['80', 'texto 31'],
  // ----- Abajo, renglón 2 -----
  x32: ['RESULTADO DE LA INSPECCION', 'texto 32'],
  x33: ['APTO', 'texto 33'],
  // ----- Caja izquierda, renglón -----
  x34: ['FECHA DE EMISION', 'texto 34'],
  x35: ['14/12/2026', 'texto 35'],
  // ----- Caja derecha, renglón -----
  x36: ['VENCE', 'texto 36'],
  x37: ['14/12/2027', 'texto 37'],
  // ----- Caja grande izquierda -----
  x38: ['CLASIFICACION', 'texto 38'],
  x39: ['M1- HASTA 8 PLAZAS MAS CONDUCTOR Y', 'texto 39'],
  x40: ['C-PARTICULAR', 'texto 40'],
  // ----- Pie, abajo a la derecha -----
  x41: ['FIRMA Y SELLO DIRECTOR TECNICO', 'texto 41'],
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
// casilleros del formulario de la versión 2.0
function formularioV2(){
const uno=(k,nombre,fijo,rect)=>{const[i]=field(nombre,[[d.v2[k][0],t=>d.v2[k][0]=t,0,'',fijo?'nombre':'texto']]);i.placeholder='Ejemplo: '+d.v2[k][1];if(rect)link(rect,[i]);
i.addEventListener('focus',()=>{if(i.value==='INFORMACIÓN')setTimeout(()=>i.select())});
if(k==='x3'||k==='x7'){const c='par'+k.slice(1),b=document.createElement('button');b.type='button';b.className='sec';const pinta=()=>b.textContent=(d.u[c]??true)?'🔒 Paréntesis fijos':'🔓 Paréntesis libres';pinta();cur.append(b);
b.onclick=()=>{const fijos=!(d.u[c]??true);d.u[c]=fijos;let t=d.v2[k][0];t=fijos?t.replace(/^\s*\(|\)\s*$/g,''):'('+t+')';d.v2[k][0]=i.value=t;pinta();changed()}}};
sec('Títulos (con candado)',0,1);for(let n=1;n<=7;n++)uno('t'+n,'Título '+n,1);
let n2=0;const grupos=[['Sección A (arriba)',1,7],['Título 5',8,15],['Título 6',16,21],['Título 7',22,27],['Parte de abajo',28,41]];
for(const[nombre,a,b]of grupos){sec(nombre,n2++===0,1);for(const fila of V2_FILAS)for(const[n,x,y]of fila.slice(0,-1))if(n>=a&&n<=b)uno('x'+n,'Texto '+n,V2_FIJOS.includes(n),[102+V2X(x)-(n===41?60:0),32+V2Y(y)-13,120,26])}
}
