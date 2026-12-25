// Los edificios propios de cada ciudad: uno por baldosa, fijos en todas las partidas. Los dibuja v3d/hitos.js; en «el terreno» cada uno tiene una acción (toque/reglas.js).
// INV: map.js saca estas baldosas de la ciudad y del campo: ninguna empresa, casa ni obra las toma. Tienen que ser construibles (lo mira tools/toque.prueba.js).
// da: a qué sirve cuando se invierte en él: 'parque' o 'colegio' (como si hubiera uno cerca), 'negocios' (los de toda la región venden por fuera) o 'selva' (cuida el monte de alrededor).
export const HITOS = [
  { id: 'murallas', i: 13, j: 4, da: 'parque', nombre: 'Ciudad amurallada', texto: 'Murallas de piedra coralina, balcones y una catedral amarilla.' },
  { id: 'puerto', i: 18, j: 3, da: 'negocios', nombre: 'Puerto del Caribe', texto: 'Grúas, contenedores y barcos. Por aquí sale lo que se vende por fuera.' },
  { id: 'estadio', i: 15, j: 5, da: 'parque', nombre: 'Estadio del Caribe', texto: 'Aquí juega la selección. El resto de la semana está cerrado.' },
  { id: 'esculturas', i: 11, j: 12, da: 'parque', nombre: 'Plaza de las Esculturas', texto: 'Figuras gordas de bronce, un palacio de cultura y fotógrafos.' },
  { id: 'biblioteca', i: 10, j: 13, da: 'colegio', nombre: 'Biblioteca de la ladera', texto: 'Tres cubos de piedra negra arriba del barrio.' },
  { id: 'estadio', i: 14, j: 10, da: 'parque', nombre: 'Unidad deportiva', texto: 'Estadio, piscinas y canchas en una sola manzana.' },
  { id: 'capitolio', i: 20, j: 16, da: 'parque', nombre: 'Plaza Mayor', texto: 'La catedral, el Capitolio y las palomas. Aquí llegan todas las marchas.' },
  { id: 'universidad', i: 22, j: 14, da: 'colegio', nombre: 'Universidad pública', texto: 'Un campus blanco con prados. Cada semestre se presentan muchos más de los que caben.' },
  { id: 'aeropuerto', i: 19, j: 18, da: 'negocios', nombre: 'Aeropuerto de la capital', texto: 'De aquí salen las flores, los viajeros y la carga liviana.' },
  { id: 'estadio', i: 23, j: 18, da: 'parque', nombre: 'Estadio de la capital', texto: 'Fútbol dos veces por semana y conciertos.' },
  { id: 'teleferico', i: 18, j: 9, da: 'parque', nombre: 'Teleférico del cañón', texto: 'Cabinas que cruzan el cañón del río de lado a lado.' },
  { id: 'universidad', i: 21, j: 10, da: 'colegio', nombre: 'Universidad industrial', texto: 'De aquí salen los ingenieros de la región.' },
  { id: 'iglesia', i: 19, j: 11, da: 'parque', nombre: 'Pueblo patrimonio', texto: 'Calles de piedra, casas blancas y una iglesia de dos torres.' },
  { id: 'puerto', i: 2, j: 19, da: 'negocios', nombre: 'Puerto del Pacífico', texto: 'La mitad de la carga del país pasa por este muelle. La plata casi no se queda.' },
  { id: 'iglesia', i: 10, j: 19, da: 'parque', nombre: 'Iglesia de la Ribera', texto: 'Una torre gótica blanca y azul al lado del río.' },
  { id: 'teatro', i: 9, j: 21, da: 'parque', nombre: 'Teatro de la salsa', texto: 'Escuelas de baile de día y función de noche.' },
  { id: 'coleo', i: 30, j: 14, da: 'parque', nombre: 'Manga de coleo', texto: 'Una pista larga donde los llaneros tumban al toro por la cola.' },
  { id: 'aeropuerto', i: 27, j: 16, da: 'negocios', nombre: 'Pista del Llano', texto: 'Por aquí entran la comida y las medicinas a los pueblos sin carretera.' },
  { id: 'malecon', i: 29, j: 16, da: 'parque', nombre: 'Malecón del Meta', texto: 'Un paseo a la orilla del río, con asaderos y música llanera.' },
  { id: 'maloca', i: 21, j: 29, da: 'selva', nombre: 'Maloca mayor', texto: 'La casa grande del resguardo. Desde aquí se cuida la selva.' },
];
