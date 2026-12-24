// ============ TEXTOS DEL DORSO ============
// Cambiá solo lo que está entre comillas en "texto". No borres comas ni llaves.
//   ver: true lo muestra, false lo quita
//   x:   mueve a los costados (+ derecha, - izquierda)
//   y:   mueve en vertical   (+ abajo,   - arriba)
//   tam: tamaño en % (100 = normal)
const DORSO_TEXTOS = {
  // ----- ARRIBA -----
  titulo:         { texto: 'CERTIFICADO DE REVISION TECNICA PARA VEHÍCULO', ver: true, x: 0, y: 0, tam: 100 },
  subtitulo:      { texto: 'CERTIFICADO DE REVISION TECNICA PARA VEHICULOS DE JURISDICCION LOCAL', ver: true, x: 0, y: 0, tam: 100 },
  texto1:         { texto: 'ARGENTINA',         ver: true, x: 0, y: 0, tam: 100 }, // fila chiquita repetida
  texto2:         { texto: 'REVISION TECNICA OBLIGATORIA (LEY 24449 - 26363)', ver: true, x: 0, y: 0, tam: 100 },

  // ----- IZQUIERDA (vertical) -----
  textoVertical:  { texto: 'CNI-QR 236139',     ver: true, x: 0, y: 0, tam: 100 },

  // ----- SELLO (el recuadro del medio) -----
  selloTitulo:    { texto: 'VENCIMIENTO',       ver: true, x: 0, y: 0, tam: 100 },
  selloFecha:     { texto: '14/12/2027',        ver: true, x: 0, y: 0, tam: 100 },
  selloLocal:     { texto: 'TECNITRANS SANJUAN SRL', ver: true, x: 0, y: 0, tam: 100 },
  marcaDeAgua:    { texto: 'RTO',               ver: true, x: 0, y: 0, tam: 100 },

  // ----- ABAJO -----
  letrasCirculo:  { texto: 'CNRT',              ver: true, x: 0, y: 0, tam: 100 },
  textoIzquierdo: { texto: 'SEGURIDAD VIAL',    ver: true, x: 0, y: 0, tam: 100 },
  textoDerecho:   { texto: 'Ministerio de Transporte Argentina', ver: true, x: 0, y: 0, tam: 100 },

  // ----- SIN TEXTO PROPIO -----
  logo:           { texto: '', ver: true, x: 0, y: 0, tam: 100 }, // la imagen es logo.png
  codigoQR:       { texto: '', ver: true, x: 0, y: 0, tam: 100 }, // acá podés dejar tu link
};
