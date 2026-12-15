// Escenas de prueba deterministas: corridas REALES del modelo (semilla 1, «statu quo»), N trimestres,
// sin forzar ningún estado. Sirven para capturas y para que cada agente pida un estado del juego por URL.
// URL: index.html?escena=<nombre>[&calidad=alto|medio|celular][&hora=H|ciclo][&marco=abierto|maqueta][&congelar=ms][&vista=…]
// INV: las cifras salen de PS5/diseno/linea-s1.mjs (el modelo real); si el modelo cambia, hay que volver a buscarlas.
// `vista`: 'general' | 'cerca' | 'evento' | 'region:<id>' | 'baldosa:i,j' | 'fondo' (lo pone game.js según la ventana).
// `congelar`: reloj de animación detenido en «último sync + ms» (así las capturas coinciden entre corridas).

export const ESCENAS = {
  inicio: { trimestres: 0, vista: 'fondo', ventana: 'new' },
  general: { trimestres: 12, vista: 'general', congelar: 3000 },
  cerca: { trimestres: 12, vista: 'cerca', congelar: 3000 },
  noche: { trimestres: 12, vista: 'cerca', hora: 20.5 },
  capa: { trimestres: 12, vista: 'general', capa: 'u' },
  region: { trimestres: 12, vista: 'general', region: 'andina' },
  incendio: { trimestres: 3, vista: 'evento', congelar: 2500 },
  'incendio-mudanza': { trimestres: 17, vista: 'evento', congelar: 2200 },
  mudanza: { trimestres: 26, vista: 'general', congelar: 2200 },
  quiebras: { trimestres: 14, vista: 'general', congelar: 700 },
  nacimientos: { trimestres: 38, vista: 'evento', congelar: 500 },
  epidemia: { trimestres: 29, vista: 'region:andina', congelar: 2000 },
  crimen: { trimestres: 12, vista: 'region:llanos', congelar: 2000 },
  huelga: { trimestres: 30, vista: 'region:andina', congelar: 3000 },
  holdouts: { trimestres: 34, vista: 'general' },
  eleccion: { trimestres: 16, vista: 'fondo', ventana: 'end' },
  clasica: { trimestres: 12, vista: 'general' }, // usa la vista 2D de siempre (vista.js la elige sola)
};

const CAPAS = ['u', 'informality', 'crime', 'health', 'sec', 'infra', 'd', 'rcap'];

function numero(v, defecto = null) {
  if (v == null || v === '') return defecto;
  const n = Number(v);
  return Number.isFinite(n) ? n : defecto;
}

// Devuelve null si no hay ?escena, ?semilla ni ?trimestres (juego normal). Si no, el pedido ya resuelto:
// { semilla, paquete, trimestres, vista, capa, region, ventana, congelar, hora, zona, calidad, marco, escena }
// `hora` es siempre un número o 'ciclo' (en pruebas el valor por defecto es 16: las capturas fijan la hora).
// `zona` = ?zona=arriba,derecha,abajo,izquierda en px (zona segura simulada; la usa la cámara en las pruebas).
export function leerPrueba(search) {
  const q = new URLSearchParams(search);
  if (!q.has('escena') && !q.has('semilla') && !q.has('trimestres')) return null;
  const nombre = q.get('escena');
  const esc = nombre ? ESCENAS[nombre] : null;
  if (nombre && !esc) console.warn(`escena desconocida «${nombre}». Válidas: ${Object.keys(ESCENAS).join(', ')}`);
  const e = esc ?? {};
  const capa = q.get('capa') ?? e.capa ?? null;
  const horaQ = q.get('hora') ?? e.hora ?? null;
  const zonaQ = q.get('zona');
  let zona = null;
  if (zonaQ) { const [top, right, bottom, left] = zonaQ.split(',').map((x) => numero(x, 0)); zona = { top, right, bottom, left }; }
  const calidad = q.get('calidad');
  const marco = q.get('marco');
  return {
    escena: esc ? nombre : null,
    semilla: Math.max(1, numero(q.get('semilla'), 1)),
    paquete: q.get('paquete') ?? 'statu_quo',
    trimestres: Math.max(0, numero(q.get('trimestres'), e.trimestres ?? 0)),
    vista: q.get('vista') ?? e.vista ?? 'general',
    capa: capa && CAPAS.includes(capa) ? capa : null,
    region: q.get('region') ?? e.region ?? null,
    ventana: q.get('ventana') ?? e.ventana ?? null,
    congelar: numero(q.get('congelar'), e.congelar ?? null),
    hora: horaQ === 'ciclo' ? 'ciclo' : numero(horaQ, 16),
    zona,
    calidad: calidad && ['alto', 'medio', 'celular'].includes(calidad) ? calidad : null,
    marco: marco === 'maqueta' ? 'maqueta' : marco === 'abierto' ? 'abierto' : null,
  };
}
