// ACÁ CAMBIÁS LOS EJEMPLOS EN GRIS. Escribí solo entre las comillas.
// La página le agrega sola "Ejemplo: " adelante. No salen en la tarjeta.
const EJEMPLOS = {
  // ===== FRENTE (las secciones se llaman igual que en la página) =====
  // Sección 2 (Datos del titular y localidad)
  sub1: 'VELAZQUEZ JOSE MAXIMILIANO',      // arriba izquierda (Nombre)
  sub2: 'DNI 30.805.065',                  // arriba derecha (Documento)
  sub3: 'CAPITAL',                         // abajo izquierda (Localidad)
  sub4: 'SAN JUAN',                        // abajo en el medio (Provincia)
  // Sección 3 (Vehículo)
  sub5: 'NTQ301',                          // arriba izquierda (Dominio)
  sub6: 'RENAULT',                         // arriba derecha (Marca)
  sub7: '2014',                            // abajo izquierda (Año)
  sub8: 'NUEVO LOGAN AUTHENTIQUE 1.6',     // abajo derecha (Modelo)
  // Sección 4 (Motor)
  sub9: 'RENAULT',                         // izquierda (Marca motor)
  sub10: 'K7MA812UA25530',                 // en el medio (N° motor)
  sub11: 'NAFTA - GNC',                    // derecha (Combustible)
  // Sección 5 (Carrocería / Chasis)
  sub12: 'RENAULT',                        // izquierda (Marca chasis)
  sub13: '93Y4SRBE4EJ948190',              // en el medio (N° chasis)
  sub14: 'SEDAN 4 PTAS',                   // derecha (Tipo vehículo)
  // Sección 6 (parte de abajo)
  sub15: '80',                             // arriba a la derecha (N° registro)
  sub16: 'APTO',                           // debajo, a la izquierda (Resultado)
  sub17: '14/12/2026',                     // caja izquierda, renglón de arriba (Fecha emisión)
  sub18: 'M1- HASTA 8 PLAZAS MAS CONDUCTOR Y C-PARTICULAR', // texto de la caja grande izquierda (Clasificación)
  sub19: '14/12/2027',                     // caja derecha, renglón de arriba (Vencimiento)
  sub20: 'FRANCISCO FERNANDEZ - ING. MECANICO M.P 4701', // texto de la caja grande derecha (Sello/Director)
  sub21: 'FIRMA Y SELLO DIRECTOR TECNICO', // abajo de todo, a la derecha (Pie)

  // ===== DORSO =====
  lat: '80',                               // texto vertical de la izquierda (número de registro)
  num: 'RTO',                              // letras del círculo
  st: 'APTO',                              // título del sello
  sf: '14/12/2026',                        // fecha del sello
  sl: 'TECNITRANS SAN JUAN SRL',           // nombre del local
  w: 'TECNITRANS',                         // marca de agua
};