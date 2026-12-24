// ACÁ CAMBIÁS LOS TEXTOS. Escribí solo entre las comillas.
// No borres comillas ni comas. Un apóstrofo se escribe así: \'
// En los subtítulos: ['lo que va en negrita', 'la información']

// ==================== FRENTE ====================
const TEXTOS_FRENTE = {

  // ----- Título principal -----
  tituloPrincipal: 'CERTIFICADO DE REVISIÓN TÉCNICA',

  // ----- Sección del título 1 -----
  titulo1: 'DATOS DEL VEHÍCULO',
  sub1: ['DOMINIO:', 'AB 123 CD'],   // arriba izquierda
  sub2: ['AÑO:', '2022'],   // arriba derecha
  sub3: ['MARCA:', 'VOLKSWAGEN'],   // abajo izquierda
  sub4: ['MODELO:', 'GOL TREND'],   // abajo centro

  // ----- Sección del título 2 -----
  titulo2: 'IDENTIFICACIÓN',
  sub5: ['TIPO:', 'SEDÁN 5 PTAS'],
  sub6: ['USO:', 'PARTICULAR'],
  sub7: ['CHASIS:', '9BWAB45U1NP012345'],
  sub8: ['MOTOR:', 'CFZ 123456'],

  // ----- Sección del título 3 -----
  titulo3: 'DATOS DEL TITULAR',
  sub9: ['NOMBRE:', 'JUAN PÉREZ'],   // izquierda
  sub10: ['DNI:', '35.123.456'],   // centro
  sub11: ['LOCALIDAD:', 'SAN JUAN'],   // derecha

  // ----- Sección del título 4 -----
  titulo4: 'DATOS DEL INFORME',
  sub12: ['N° INFORME:', '0001-00456789'],   // izquierda
  sub13: ['FECHA:', '24/12/2026'],   // centro
  sub14: ['VENCIMIENTO:', '24/12/2027'],   // derecha

  // ----- Parte de abajo -----
  sub15: ['RESULTADO:', 'APTO'],
  sub16: ['TALLER:', 'TALLER NORTE S.A.'],
  sub17: ['CÓDIGO:', 'RT-9876'],
  sub18: ['OBSERVACIONES: SIN OBSERVACIONES'],   // caja grande izquierda
  sub19: ['PROVINCIA:', 'SAN JUAN'],
  sub20: ['VERIFICACIÓN: CONTROL COMPLETO OK'],   // caja grande derecha
  sub21: ['DOCUMENTO DE USO INFORMATIVO'],   // pie

  // ----- Sellos -----
  selloFondo: 'APTO',   // el grande de fondo
  tinta1: 'REVISIÓN APROBADA',   // sello de tinta
  tinta2: 'TALLER HABILITADO 042',
  tinta3: 'VENCE 12/2027',
};

// ==================== DORSO ====================
const TEXTOS_DORSO = {

  // ----- Arriba -----
  titulo: 'REVISIÓN TÉCNICA OBLIGATORIA',
  subtitulo: 'CONSTANCIA DE HABILITACIÓN',
  texto1: 'CNI-QR',   // la fila chiquita que se repite
  texto2: 'REGISTRO NACIONAL',

  // ----- Izquierda -----
  textoVertical: 'CÓDIGO QR',

  // ----- Sello -----
  selloTitulo: 'TALLER AUTORIZADO',
  selloFecha: '24/12/2026',
  selloLocal: 'SAN JUAN',
  marcaDeAgua: 'RTO',

  // ----- Abajo -----
  letrasCirculo: 'RTO',
  textoIzquierdo: 'TALLER NORTE',
  logo: 'LOGO',   // si no hay logo.png
  textoDerecho: 'SAN JUAN',

  // ----- Código QR -----
  linkQR: '',
};
