// El clima de cada región y las casas que salen de él. Lo leen la vista 3D (casas.js, viviendas.js, interior.js, edificios.js), las fichas de «en el terreno» y sus reglas (toque/reglas.js).
// INV: el motor no lee esto. TRAMPA: `temp` y `hum` mueven el juego (cuánto vale cada cosa y cuántas casas se dañan). La misma casa da siempre el mismo tipo (sale de hash).
// temp (°C) y hum (% de humedad relativa): promedio del año, redondeado, de las estaciones del IDEAM en las ciudades de `de`.
import { hash } from './map.js';

export const CLIMA = {
  caribe: { temp: 29, hum: 81, de: 'Barranquilla', texto: 'Calor todo el año y brisa del mar. Se busca la sombra: corredores, terrazas y techos de palma.', pobres: ['palma', 'palma', 'tabla'], buenas: ['corredor', 'colonial', 'terraza'] },
  antioquia: { temp: 22, hum: 72, de: 'Medellín y Pereira', texto: 'Ni frío ni calor, con lluvias en la montaña. Aleros anchos, balcones y techos de teja.', pobres: ['ladera', 'ladera', 'guadua'], buenas: ['cafetera', 'pueblo', 'ladrillo'] },
  andina: { temp: 14, hum: 80, de: 'Bogotá', texto: 'Frío todo el año. Casas cerradas de ladrillo, chimeneas y edificios altos.', pobres: ['bloque', 'bloque', 'ladera'], buenas: ['chimenea', 'inglesa', 'edificio'] },
  santanderes: { temp: 25, hum: 77, de: 'Bucaramanga y Cúcuta', texto: 'Días calientes y noches frescas. Muros gruesos de tierra o de piedra, que guardan el fresco.', pobres: ['adobe', 'adobe', 'ladera'], buenas: ['tapia', 'piedra', 'balcones'] },
  pacifico: { temp: 26, hum: 88, de: 'Buenaventura y Quibdó', texto: 'Calor y lluvia casi todos los días. Casas en alto sobre pilotes y techos muy inclinados.', pobres: ['palafito', 'palafito', 'palafitoPalma'], buenas: ['pilotes', 'galeria'] },
  llanos: { temp: 26, hum: 82, de: 'Villavicencio y Leticia', texto: 'Calor húmedo. Techos grandes sobre corredores en el llano; malocas y casas en alto en la selva.', pobres: ['palma', 'tabla'], buenas: ['hato', 'llanera'] },
  // La mitad sur de la región: otra tierra y otras casas, el mismo clima en la ficha.
  amazonia: { pobres: ['palafitoPalma', 'palma'], buenas: ['maloca', 'tambo'] },
};
export const zonaDe = (t) => (t.region === 'llanos' && t.j > 16 ? 'amazonia' : t.region);

// Cómo se llama cada tipo en la ficha de la casa. INV: una entrada por cada tipo de CLIMA y un dibujo con el mismo nombre en v3d/casas.js.
export const CASAS = {
  palma: 'Rancho de barro y palma', tabla: 'Casa de madera y zinc', palafito: 'Palafito de madera y zinc', palafitoPalma: 'Palafito de madera y palma',
  ladera: 'Casa de ladrillo sin terminar', guadua: 'Casa de guadua y zinc', bloque: 'Casa de bloque y zinc', adobe: 'Casa de adobe',
  corredor: 'Casa de corredor', colonial: 'Casa de balcón', terraza: 'Casa de terraza', cafetera: 'Casa cafetera', pueblo: 'Casa de pueblo', ladrillo: 'Casa de tres pisos',
  chimenea: 'Casa con chimenea', inglesa: 'Casa de techo empinado', edificio: 'Apartamento en edificio de ladrillo', tapia: 'Casa de tapia pisada', piedra: 'Casa de piedra',
  balcones: 'Apartamento con balcón', pilotes: 'Casa sobre pilotes de concreto', galeria: 'Casa de dos pisos con galería', hato: 'Casa de hato', llanera: 'Casa llanera',
  maloca: 'Maloca', tambo: 'Casa de madera en alto',
};
// `c`: el lote de la casa dentro de su baldosa.
export function casaDe(tile, c, informal) {
  const l = CLIMA[zonaDe(tile)][informal ? 'pobres' : 'buenas'];
  return l[Math.floor(hash(tile.i, tile.j, 1200 + c) * l.length)];
}
