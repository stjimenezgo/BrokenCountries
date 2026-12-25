// El campo: qué se siembra, se cría o se saca en las baldosas que no son ciudad (map.campo; la letra de cada una está en SIEMBRA, map.js).
// Lo leen las reglas de «en el terreno» (toque/campo.js) y las dos vistas. Aquí no hay reglas: solo qué es cada cosa y dónde está.
import { enAmazonia, hash } from './map.js';

// letra: la de SIEMBRA. familia: agro, ganado, mina, minailegal, coca o monte; de ella salen las acciones y lo que vale cada baldosa.
// INV (lo mira tools/toque.prueba.js): cada uso, menos el monte, tiene su dibujo y su suelo en v3d/campo.js y su color en iso.js.
export const USOS = {
  cafe: { letra: 'k', familia: 'agro', nombre: 'Cafetal', texto: 'Matas de café a la sombra, en la ladera. Se coge grano a grano.' },
  banano: { letra: 'b', familia: 'agro', nombre: 'Bananera', texto: 'Racimos para exportar: salen en barco cada semana.' },
  cana: { letra: 'z', familia: 'agro', nombre: 'Cañaduzal', texto: 'Caña para el ingenio: azúcar, panela y alcohol.' },
  papa: { letra: 't', familia: 'agro', nombre: 'Papal', texto: 'Papa de tierra fría, en surcos.' },
  flores: { letra: 'f', familia: 'agro', nombre: 'Cultivo de flores', texto: 'Invernaderos de rosas y claveles. La mayoría de quienes trabajan aquí son mujeres.' },
  arroz: { letra: 'r', familia: 'agro', nombre: 'Arrozal', texto: 'Lotes inundados. Con sequía o con importación barata, se pierde la cosecha.' },
  palma: { letra: 'q', familia: 'agro', nombre: 'Palma de aceite', texto: 'Palmas en filas. El fruto va el mismo día a la planta.' },
  cacao: { letra: 'u', familia: 'agro', nombre: 'Cacaotal', texto: 'Cacao bajo árboles grandes. Es de lo que mejor reemplaza a la coca.' },
  pina: { letra: 'i', familia: 'agro', nombre: 'Piñal', texto: 'Piña en tierra seca, para el país y para jugos.' },
  maiz: { letra: 'm', familia: 'agro', nombre: 'Maíz y yuca', texto: 'Comida para la casa y para la plaza del pueblo.' },
  ganado: { letra: 'g', familia: 'ganado', nombre: 'Ganado de carne', texto: 'Cebú en potreros grandes. Sin vacuna, un brote de aftosa cierra la venta.' },
  leche: { letra: 'h', familia: 'ganado', nombre: 'Lechería', texto: 'Vacas de ordeño en pasto de tierra fría.' },
  cabras: { letra: 'y', familia: 'ganado', nombre: 'Cabras', texto: 'Aguantan la sequía donde no crece pasto para una vaca.' },
  petroleo: { letra: 'P', familia: 'mina', nombre: 'Campo petrolero', texto: 'Bombas que sacan crudo día y noche. Paga regalías.' },
  carbon: { letra: 'C', familia: 'mina', nombre: 'Mina de carbón', texto: 'Un tajo abierto y un tren hasta el puerto. Paga regalías.' },
  oro: { letra: 'O', familia: 'mina', nombre: 'Mina de oro', texto: 'Trabaja con permiso y sin mercurio. Paga regalías.' },
  esmeraldas: { letra: 'E', familia: 'mina', nombre: 'Mina de esmeraldas', texto: 'Túneles en la montaña. Paga regalías.' },
  sal: { letra: 'S', familia: 'mina', nombre: 'Salinas', texto: 'Agua de mar que el sol seca en charcas. Paga regalías.' },
  minailegal: { letra: 'X', familia: 'minailegal', nombre: 'Minería ilegal', texto: 'Dragas y retroexcavadoras sin permiso. El mercurio baja por el río y la plata paga hombres armados.' },
  coca: { letra: 'x', familia: 'coca', nombre: 'Cultivo de coca', texto: 'Siembran porque es lo único que alguien les compra en la puerta. La cocina está escondida al lado.' },
  monte: { letra: '.', familia: 'monte', nombre: 'Monte' },
};
export const FAMILIAS = { agro: 'Agricultura', ganado: 'Ganadería', mina: 'Minería legal', minailegal: 'Economía ilegal', coca: 'Economía ilegal', monte: 'Sin uso' };
const DE_LETRA = Object.fromEntries(Object.entries(USOS).map(([k, u]) => [u.letra, k]));

// Con qué arranca el campo: Map idx → { tile, uso }. INV: el mismo en todas las partidas.
export const sembrar = (map) => new Map(map.campo.map((tile) => [tile.idx, { tile, uso: DE_LETRA[tile.siembra] }]));

export const esSelva = (t) => t.region === 'pacifico' || enAmazonia(t);
export function nombreDeUso(c) {
  if (c.uso !== 'monte') return USOS[c.uso].nombre;
  return esSelva(c.tile) ? 'Selva' : c.tile.region === 'llanos' ? 'Sabana' : 'Monte';
}
export const textoDeUso = (c) => (c.uso !== 'monte' ? USOS[c.uso].texto : esSelva(c.tile) ? 'Selva en pie: guarda el agua y los animales. Hacia aquí avanzan la coca y la minería ilegal.' : 'Tierra sin uso. Sirve para una finca.');
// Lo que se da en cada parte: qué queda donde había coca y qué se siembra al abrir una finca.
const REEMPLAZO = { caribe: ['cacao'], antioquia: ['cacao', 'cafe'], andina: ['cafe'], santanderes: ['cacao'], pacifico: ['cacao', 'cacao', 'palma'], llanos: ['cacao', 'pina'] };
const FINCA = { caribe: ['ganado', 'maiz', 'palma'], antioquia: ['banano', 'cacao'], andina: ['papa', 'cafe'], santanderes: ['cacao', 'pina', 'cabras'], pacifico: ['cacao'], llanos: ['arroz', 'ganado', 'palma'] };
const uno = (l, t, n) => l[Math.floor(hash(t.i, t.j, n) * l.length)];
export const reemplazoDe = (t) => uno(REEMPLAZO[t.region], t, 421);
export const fincaDe = (t) => uno(FINCA[t.region], t, 422);

// ------------------------------------------------------------ cordilleras y ríos

export const RIOS = {
  magdalena: ['Río Magdalena', 'Nace en el Macizo y llega al mar por Barranquilla. Es el río de carga del país.'],
  cauca: ['Río Cauca', 'Baja entre las cordilleras Occidental y Central y le entrega al Magdalena.'],
  atrato: ['Río Atrato', 'Por aquí se mueven la gente, la comida y la madera del Chocó.'],
  meta: ['Río Meta', 'Sale de la cordillera y cruza los Llanos hasta el Orinoco.'],
  guaviare: ['Río Guaviare', 'Parte la sabana y la selva.'],
  orinoco: ['Río Orinoco', 'La frontera con Venezuela en los Llanos. Recibe al Meta y al Guaviare.'],
  caqueta: ['Río Caquetá', 'Corre por la selva hasta el Amazonas.'],
  putumayo: ['Río Putumayo', 'La frontera con Ecuador y Perú en la selva. También llega al Amazonas.'],
};
// Hasta qué columna llega la cordillera Occidental en cada tramo de filas [última fila, columna]. INV: va con la MASK de map.js.
const OCCIDENTAL = [[22, 14], [25, 13], [29, 12], [31, 11], [32, 10], [99, 9]];
export function sierraDe(t) {
  if (t.region === 'caribe') return t.i < 29 ? ['Sierra Nevada de Santa Marta', 'La montaña más alta del país, a la orilla del mar.'] : ['Serranía del Perijá', 'La frontera, en el filo.'];
  if (t.i <= OCCIDENTAL.find(([f]) => t.j <= f)[1]) return ['Cordillera Occidental', 'Separa el valle del Cauca de la selva del Pacífico.'];
  if (t.j > 30 && t.i <= 17) return ['Macizo Colombiano', 'Aquí se abren las cordilleras. Nacen el Magdalena, el Cauca y el Caquetá.'];
  if (t.i <= 18) return ['Cordillera Central', 'Volcanes nevados y laderas de café.'];
  return ['Cordillera Oriental', 'De un lado, el altiplano; del otro, los Llanos.'];
}
