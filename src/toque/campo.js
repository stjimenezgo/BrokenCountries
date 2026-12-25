// Las reglas del campo en «en el terreno»: qué se puede hacer en cada baldosa de map.campo y qué cambia sola. Qué es cada uso está en game/campo.js.
// c (una baldosa) = { tile, uso, uso0, asistido, vacuna, agua, regalias, guarda, nueva, vuelve, obra }: vacuna y regalias son el trimestre hasta el que duran; vuelve = { uso, hasta };
// obra = { k, a, listaEn }: en qué se convierte (a) y cuándo.
// INV: sin tocar nada y sin fenómenos el campo no cambia y puntosDelCampo da 0: de eso depende que el país sea el mismo del motor.
// INV: lo que pasa solo sale de hash con la semilla de los fenómenos, no de un sorteo en cadena: los dos países (sinDecidir) ven lo mismo y cuidar una baldosa no cambia la suerte de otra.
import { hash } from '../game/map.js';
import { USOS, esSelva, fincaDe, nombreDeUso, reemplazoDe } from '../game/campo.js';

// Cada una gasta una acción, como las de reglas.js (ACCION las incluye).
export const EN_CAMPO = {
  asistir: { nombre: 'Asistencia técnica', icono: 'educacion', costo: 80, hace: 'Cosechan más y venden mejor. Aporta 8 al fondo cada trimestre.' },
  vacunar: { nombre: 'Vacunar el hato', icono: 'salud', costo: 30, hace: 'Un año sin aftosa: se vende mejor y aporta 10 al fondo cada trimestre.' },
  regalias: { nombre: 'Cobrar regalías por adelantado', icono: 'recibo', gana: 150, hace: 'Entra plata ya. En los pueblos de al lado no gusta: no ven obras. Se puede repetir a los dos años.' },
  cuidar: { nombre: 'Exigir que cuide el agua', icono: 'globo', costo: 60, hace: 'La mina limpia el agua que usa y los pueblos de al lado la vuelven a tomar.' },
  legalizar: { nombre: 'Formalizar a los mineros', icono: 'ok', costo: 150, tarda: 2, hace: 'En dos trimestres trabajan con permiso y sin mercurio. Aportan 10 al fondo cada trimestre.' },
  operativo: { nombre: 'Operativo contra la mina', icono: 'alarma', costo: 60, hace: 'Salen las dragas ya. Sin otro trabajo, es probable que vuelvan antes de un año.' },
  sustituir: { nombre: 'Sustituir la coca', icono: 'agro', costo: 130, tarda: 2, hace: 'En dos trimestres las familias cosechan otra cosa, con compra asegurada. Aporta 5 al fondo cada trimestre.' },
  erradicar: { nombre: 'Erradicar a la fuerza', icono: 'tijera', costo: 40, hace: 'Se arranca ya. A la gente no le gusta y es probable que vuelvan a sembrar antes de un año.' },
  finca: { nombre: 'Abrir una finca', icono: 'agro', costo: 100, tarda: 1, hace: 'Tierra, semilla y camino para familias sin tierra. Aporta 5 al fondo cada trimestre.' },
  guardar: { nombre: 'Poner guardabosques', icono: 'politica', costo: 40, hace: 'Aquí y en las ocho baldosas de alrededor no entran la coca ni la minería ilegal.' },
};
const ILEGAL = new Set(['coca', 'minailegal']);
export const esIlegal = (c) => ILEGAL.has(c.uso);

// Lo que vale una baldosa para la gente. Solo cuenta lo que cambió frente al comienzo (puntosDelCampo).
const vale = (c, t) => (esIlegal(c) ? -1.5 : 0) + (c.asistido ? 1 : 0) + (c.vacuna >= t ? 0.6 : 0) + (c.agua ? 1 : 0) - (c.regalias >= t ? 1 : 0) + (c.guarda ? 0.4 : 0) + (c.nueva ? 0.6 : 0);
export const puntosDelCampo = (T) => { let x = 0; for (const c of T.campo.values()) x += vale(c, T.w.t) - (ILEGAL.has(c.uso0) ? -1.5 : 0); return x; };
export const aporteDelCampo = (T) => { let x = 0; for (const c of T.campo.values()) x += (c.asistido ? 8 : 0) + (c.vacuna >= T.w.t ? 10 : 0) + (c.nueva ?? 0); return x; };
// Qué parte de lo ilegal con que empezó la región ya no está (negativo si creció). Baja el crimen: reglas.js lo suma a la seguridad.
export const limpio = (T) => { let hoy = 0, antes = 0; for (const c of T.campo.values()) { hoy += +esIlegal(c); antes += +ILEGAL.has(c.uso0); } return antes ? 1 - hoy / antes : 0; };

export function accionesDelCampo(c) {
  if (c.obra) return [];
  const { familia } = USOS[c.uso];
  return { agro: ['asistir'], ganado: ['vacunar', 'asistir'], mina: ['cuidar', 'regalias'], minailegal: ['legalizar', 'operativo'], coca: ['sustituir', 'erradicar'], monte: esSelva(c.tile) ? ['guardar'] : ['finca', 'guardar'] }[familia];
}
export function motivoDelCampo(T, k, c) {
  if (k === 'asistir' && c.asistido) return 'Ya tiene asistencia técnica.';
  if (k === 'vacunar' && c.vacuna >= T.w.t) return 'El hato está vacunado.';
  if (k === 'cuidar' && c.agua) return 'Ya limpia el agua que usa.';
  if (k === 'regalias' && c.regalias >= T.w.t) return 'Ya pagó por adelantado.';
  if (k === 'guardar' && c.guarda) return 'Ya hay guardabosques.';
  return null;
}

// Devuelve { texto, flota, bueno, humor }. La plata y la acción las cobra hacer().
export function hacerEnCampo(T, k, c) {
  const t = T.w.t, nombre = nombreDeUso(c), a = { legalizar: 'oro', sustituir: reemplazoDe(c.tile), finca: fincaDe(c.tile) }[k];
  if (a) {
    c.obra = { k, a, listaEn: t + EN_CAMPO[k].tarda };
    return { texto: { legalizar: 'Los mineros entran a formalizarse: en dos trimestres trabajan con permiso.', sustituir: `Las familias arrancan la coca ellas mismas y siembran ${producto(a)}. Cosechan en dos trimestres.`, finca: `Se reparte la tierra: ${producto(a)}. Empieza a producir en un trimestre.` }[k], flota: 'En marcha', bueno: true, humor: k === 'finca' ? 0 : 1 };
  }
  if (k === 'asistir') { c.asistido = true; return { texto: `${nombre}: llega un técnico y mejora la producción.`, flota: 'Produce más', bueno: true, humor: 0 }; }
  if (k === 'vacunar') { c.vacuna = t + 4; return { texto: `${nombre}: el hato queda vacunado por un año.`, flota: 'Vacunado', bueno: true, humor: 0 }; }
  if (k === 'cuidar') { c.agua = true; return { texto: `${nombre}: la mina limpia el agua antes de soltarla.`, flota: 'Agua limpia', bueno: true, humor: 0 }; }
  if (k === 'regalias') { c.regalias = t + 8; return { texto: `${nombre}: entran las regalías de dos años.`, flota: 'Regalías', bueno: false, humor: -1 }; }
  if (k === 'guardar') { c.guarda = true; return { texto: 'Quedan guardabosques: aquí y alrededor no entran la coca ni la minería ilegal.', flota: 'Protegido', bueno: true, humor: 0 }; }
  c.vuelve = { uso: c.uso, hasta: t + 4 }; c.uso = 'monte';
  return k === 'operativo' ? { texto: 'Salen las dragas. Quienes trabajaban ahí se quedan sin con qué vivir.', flota: 'Sin dragas', bueno: true, humor: -1 }
    : { texto: 'Se arranca la coca. Las familias se quedan sin cosecha y sin otra cosa que vender.', flota: 'Erradicado', bueno: true, humor: -3 };
}
const PRODUCTO = { cafe: 'café', banano: 'banano', papa: 'papa', arroz: 'arroz', palma: 'palma de aceite', cacao: 'cacao', pina: 'piña', maiz: 'maíz y yuca', ganado: 'ganado', cabras: 'cabras' };
export const producto = (uso) => PRODUCTO[uso];

// ------------------------------------------------------------ lo que pasa solo

// De qué índice de la región (src/fronteras.js, 1 = año base) depende lo ilegal. INV: son niveles, no tasas: la baldosa responde a cuánto cambió el índice en el trimestre (T.nivel guarda el anterior);
// multiplicar AVANZA por el nivel lo acumularía cada trimestre. Sin fronteras valen 1 y nada cambia.
const NIVEL = { coca: 'coca', minailegal: 'armados' };
const AVANZA = 0.01, VUELVE = 0.2, TOPE = 1.15;   // por trimestre: que una baldosa ilegal tome otra de monte y que vuelva lo que se sacó a la fuerza; TOPE: hasta cuánto crece frente al comienzo
const cuidada = (T, t) => { for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (T.campo.get(T.map.at(t.i + i, t.j + j)?.idx)?.guarda) return true; return T.hitos.some((x) => x.abierto && x.da === 'selva' && Math.hypot(x.tile.i - t.i, x.tile.j - t.j) <= 3); };

// ¿Lo que se sacó a la fuerza de esta baldosa puede volver el trimestre que viene? Lo dice la ficha. INV: las mismas condiciones con las que pasarCampo lo devuelve.
export const puedeVolver = (T, c) => !!c.vuelve && T.w.t < c.vuelve.hasta && !c.obra && !cuidada(T, c.tile);

// `semilla`: la de los fenómenos, o null si no hay: entonces solo se terminan las obras. Devuelve { flota, avisos }.
export function pasarCampo(T, semilla) {
  const t = T.w.t, L = [...T.campo.values()], flota = [], avisos = [], listas = { legalizar: 0, sustituir: 0, finca: 0 }, volvio = { coca: 0, minailegal: 0 }, avanza = { coca: 0, minailegal: 0 }, cede = { coca: 0, minailegal: 0 };
  for (const c of L) if (c.obra?.listaEn === t) {
    listas[c.obra.k]++; c.uso = c.obra.a; c.nueva = c.obra.k === 'legalizar' ? 10 : 5; c.obra = c.vuelve = null;
    flota.push({ tile: c.tile, texto: nombreDeUso(c), bueno: true });
  }
  if (semilla) {
    const suerte = (c, n) => hash(c.tile.idx + 1, semilla * 31 + t, n), recien = new Set();   // recien: lo que volvió este trimestre no se va en el mismo pase
    for (const c of L) if (c.vuelve) {
      if (t > c.vuelve.hasta || c.obra) c.vuelve = null;
      else if (c.uso === 'monte' && !cuidada(T, c.tile) && suerte(c, 611) < VUELVE) { volvio[c.vuelve.uso]++; recien.add(c); c.uso = c.vuelve.uso; c.vuelve = null; flota.push({ tile: c.tile, texto: 'Volvieron', bueno: false }); }
    }
    for (const uso of ILEGAL) {
      const base = L.filter((c) => c.uso0 === uso).length, nivel = T.region[NIVEL[uso]] ?? 1, cambia = nivel / T.nivel[uso] - 1;
      T.nivel[uso] = nivel;
      let hay = L.filter((c) => c.uso === uso).length;
      for (const c of L) if (c.uso === uso && !c.obra && !recien.has(c) && suerte(c, 614) < -cambia) { c.uso = 'monte'; hay--; cede[uso]++; flota.push({ tile: c.tile, texto: uso === 'coca' ? 'Menos coca' : 'Se fue la mina', bueno: true }); }
      for (const c of L) if (c.uso === uso && !c.obra && hay < Math.ceil(base * TOPE * nivel) && suerte(c, 612) < AVANZA + Math.max(0, cambia)) {
        const D = [[0, -1], [1, 0], [0, 1], [-1, 0]].map(([i, j]) => T.campo.get(T.map.at(c.tile.i + i, c.tile.j + j)?.idx)).filter((x) => x?.uso === 'monte' && !x.obra && !cuidada(T, x.tile));
        if (!D.length) continue;
        const d = D[Math.floor(suerte(c, 613) * D.length)];
        d.uso = uso; d.vuelve = null; hay++; avanza[uso]++; flota.push({ tile: d.tile, texto: uso === 'coca' ? 'Más coca' : 'Otra mina ilegal', bueno: false });
      }
    }
  }
  if (listas.sustituir) avisos.push(listas.sustituir === 1 ? 'Una vereda ya cosecha otra cosa donde había coca.' : `${listas.sustituir} veredas ya cosechan otra cosa donde había coca.`);
  if (listas.legalizar) avisos.push(listas.legalizar === 1 ? 'Una mina ilegal queda con permiso.' : `${listas.legalizar} minas ilegales quedan con permiso.`);
  if (listas.finca) avisos.push(listas.finca === 1 ? 'Una finca nueva empieza a producir.' : `${listas.finca} fincas nuevas empiezan a producir.`);
  if (volvio.coca) avisos.push('Volvieron a sembrar coca donde se arrancó.');
  if (volvio.minailegal) avisos.push('Volvieron las dragas a donde hubo un operativo.');
  // El saldo del trimestre, sin decir la causa: el índice de la región también baja por el empleo o porque la coca se va a otra región. En pasado: la Gaceta y la cinta los repiten varios trimestres.
  // INV: «retrocedió» cuenta también lo que volvió, o saldría con las mismas baldosas de antes.
  if (avanza.coca > cede.coca) avisos.push('La coca avanzó sobre el monte.'); else if (avanza.coca + volvio.coca < cede.coca) avisos.push('La coca retrocedió.');
  if (avanza.minailegal > cede.minailegal) avisos.push('Se abrió otra mina ilegal.'); else if (avanza.minailegal + volvio.minailegal < cede.minailegal) avisos.push('La minería ilegal retrocedió.');
  return { flota, avisos };
}
