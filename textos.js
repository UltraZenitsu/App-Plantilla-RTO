// ACÁ CAMBIÁS LOS TEXTOS. Escribí solo entre las comillas.
// No borres comillas ni comas. Un apóstrofo se escribe así: \'
// En los subtítulos: ['lo que va en negrita', 'la información']

// =========================================================================
// TEXTOS POR DEFECTO - FRENTE
// Formato de subtítulos: ['SUBTÍTULO EN NEGRITA', 'INFORMACIÓN']
// =========================================================================

const TEXTOS_FRENTE = {
  // Título superior
  tituloPrincipal: 'REVISIÓN TÉCNICA VEHICULAR',

  // Sección 1: Datos del Titular
  titulo1: 'DATOS DEL TITULAR',
  sub1: ['NOMBRE / RAZÓN SOCIAL', 'INFORMACIÓN'],
  sub2: ['DNI / CUIT', 'INFORMACIÓN'],
  sub3: ['LOCALIDAD', 'INFORMACIÓN'],
  sub4: ['PROVINCIA', 'INFORMACIÓN'],

  // Sección 2: Datos del Vehículo
  titulo2: 'DATOS DEL VEHÍCULO',
  sub5: ['DOMINIO / PATENTE', 'INFORMACIÓN'],
  sub6: ['MARCA', 'INFORMACIÓN'],
  sub7: ['AÑO', 'INFORMACIÓN'],
  sub8: ['MODELO', 'INFORMACIÓN'],

  // Sección 3: Motor
  titulo3: 'MOTOR',
  sub9: ['MARCA MOTOR', 'INFORMACIÓN'],
  sub10: ['N° MOTOR', 'INFORMACIÓN'],
  sub11: ['COMBUSTIBLE', 'INFORMACIÓN'],

  // Sección 4: Chasis
  titulo4: 'CHASIS / CUADRO',
  sub12: ['MARCA CHASIS', 'INFORMACIÓN'],
  sub13: ['N° CHASIS', 'INFORMACIÓN'],
  sub14: ['TIPO DE VEHÍCULO', 'INFORMACIÓN'],

  // Parte inferior: Resultado y Vigencia
  sub15: ['TRT', 'INFORMACIÓN'],
  sub16: ['REGISTRO', 'INFORMACIÓN'],
  sub17: ['RESULTADO', 'INFORMACIÓN'],
  sub19: ['OBSERVACIONES', 'INFORMACIÓN'],

  // Cajas grandes inferiores
  sub18: ['EMISIÓN: DD/MM/AAAA'],
  sub20: ['VENCE: DD/MM/AAAA'],

  // Pie de página
  sub21: ['CNI-QR'],

  // Sellos
  selloFondo: 'APTO',
  tinta1: 'TEXTO PRINCIPAL',
  tinta2: 'TEXTO SECUNDARIO',
  tinta3: 'TEXTO TERCERO'
};

// =========================================================================
// TEXTOS POR DEFECTO - DORSO
// =========================================================================

const TEXTOS_DORSO = {
  // Parte superior
  titulo: 'TÍTULO DEL DORSO',
  subtitulo: 'SUBTÍTULO',
  texto1: 'TEXTO 1',
  texto2: 'TEXTO 2',

  // Texto vertical a la izquierda
  textoVertical: 'CÓDIGO QR',

  // Sello
  selloTitulo: 'TÍTULO DEL SELLO',
  selloFecha: 'FECHA DEL SELLO',
  selloLocal: 'LOCAL DEL SELLO',
  marcaDeAgua: 'XYZ',

  // Parte inferior
  letrasCirculo: 'ABC',
  textoIzquierdo: 'TEXTO IZQUIERDO',
  logo: 'LOGO',
  textoDerecho: 'TEXTO DERECHO',

  // Enlace del código QR (dejar vacío si va en blanco)
  linkQR: ''
};