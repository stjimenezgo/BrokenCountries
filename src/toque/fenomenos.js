// Fenómenos naturales de «en el terreno»: qué puede pasar en cada región y el sorteo de cada trimestre. El daño lo calcula reglas.js (golpear).
// INV: el sorteo gasta siempre los mismos números y no mira nada de lo que hizo quien juega: con la misma semilla (la suya, no la del motor) llega lo mismo, al mismo sitio
//      y con la misma fuerza. Lo único que cambia con lo invertido es el daño.

// fragil: [casa de madera y zinc, casa de material], de 0 a 1. muro: si lo frena el muro de contención. avisa: lo que se sabe un trimestre antes; un sismo no avisa.
export const FENOMENOS = {
  creciente:     { nombre: 'Creciente', regiones: ['caribe', 'pacifico', 'llanos'], fragil: [1, 0.7], muro: true, frena: 'el muro de contención', familia: 'La creciente les dañó la casa.', avisa: 'Lleva semanas lloviendo y los ríos vienen crecidos' },
  deslizamiento: { nombre: 'Deslizamiento', regiones: ['antioquia', 'andina', 'santanderes'], fragil: [1, 0.7], muro: true, frena: 'el muro de contención', familia: 'El deslizamiento les dañó la casa.', avisa: 'Lleva semanas lloviendo y la montaña está floja' },
  sismo:         { nombre: 'Sismo', regiones: ['antioquia', 'andina', 'santanderes', 'pacifico'], fragil: [1, 0.3], frena: 'las casas de material', familia: 'El sismo les dañó la casa.' },
  vendaval:      { nombre: 'Vendaval', regiones: ['caribe', 'llanos'], fragil: [1, 0.3], frena: 'las casas de material', familia: 'El vendaval les dañó la casa.', avisa: 'Empezó la temporada de vientos fuertes' },
};
// fuerza: probabilidad de daño de una casa de madera en el centro, sin ninguna protección. radio: en baldosas.
export const NIVELES = [{ nombre: 'leve', fuerza: 0.45, radio: 1.3, hasta: 0.45 }, { nombre: 'fuerte', fuerza: 0.7, radio: 1.8, hasta: 0.8 }, { nombre: 'muy fuerte', fuerza: 0.95, radio: 2.5, hasta: 1 }];
export const deRegion = (id) => Object.keys(FENOMENOS).filter((k) => FENOMENOS[k].regiones.includes(id));

// S = { rng, sitios, sin }: sitios son las baldosas con casas al empezar; sin, los trimestres seguidos sin que pase nada. Devuelve null o { k, tile, nivel }.
export function sortear(S, t) {
  const [a, b, c, d] = [0, 0, 0, 0].map(() => S.rng.next());
  // Cada trimestre tranquilo lo hace más probable: cae uno cada tres trimestres, más o menos. El primero del gobierno siempre es tranquilo.
  if (t < 2 || a >= 0.12 * ++S.sin) return null;
  S.sin = 0;
  const tile = S.sitios[Math.floor(b * S.sitios.length)], K = deRegion(tile.region);
  return { k: K[Math.floor(c * K.length)], tile, nivel: NIVELES.find((n) => d < n.hasta) };
}
