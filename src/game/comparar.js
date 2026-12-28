// El balance del final en los tres modos: cómo estaba el país, cómo queda y cómo habría quedado sin lo que se decidió, con la misma suerte.
// INV: «mejor» y «peor» son frente al país sin decisiones, no frente al comienzo: la pobreza que sube de 33 a 36 % es una mejora si sin decidir nada llegaba a 37 %.
// INV: se compara lo que se lee, ya redondeado: dos cifras que se ven iguales no pueden salir como mejor o peor.
const cierres = (w) => w.hist.filter((x, i) => x.strike > 0 && !(w.hist[i - 1]?.strike > 0)).length;
const enlista = (l) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} y ${l.at(-1)}` : l[0]);

// w: el país que se jugó. s: el mismo sin decisiones. notas: las calificaciones de mejor a peor. sin: cómo se nombra al segundo («Sin tus decisiones»).
export function comparar(w, s, { num, pct, ic, notas, sin }) {
  const h0 = w.hist[0], h = w.hist.at(-1), z = s.hist.at(-1), nota = (r) => Math.max(0, notas.indexOf(r)), efecto = { mejor: [], peor: [], igual: [] };
  // dir: +1 si subir es bueno, −1 si es malo. v da el número de una foto de w.hist y t cómo se lee.
  const cifra = (nombre, el, dir, v, t) => {
    const d = v(h) - v(h0), e = t(h) === t(z) ? 'igual' : (v(h) - v(z)) * dir > 0 ? 'mejor' : 'peor';
    efecto[e].push(el);
    return `<div class="re-c ${e}"><span class="k">${nombre}</span><b>${t(h0)}${ic('flecha', '')}${t(h)}</b>${t(h) === t(z) ? `<small>Igual ${sin.toLowerCase()}</small>` : `<em>${ic(v(h) > v(z) ? 'sube' : 'baja', '')}${e}</em><small>${sin}: ${t(z)}</small>`}</div>`;
  };
  // Lo que se acumula en el gobierno: no tiene un antes.
  const total = (nombre, a, b, t = (x) => num(x)) => `<div class="re-c"><span class="k">${nombre}</span><b>${t(a)}</b><small>${t(a) === t(b) ? `Igual ${sin.toLowerCase()}` : `${sin}: ${t(b)}`}</small></div>`;
  const html = `<div class="re-grid">
      ${cifra('PIB (billones)', 'el PIB', 1, (x) => x.gdp, (x) => num(x.gdp))}
      ${cifra('Desempleo', 'el desempleo', -1, (x) => x.u, (x) => pct(x.u))}
      ${cifra('Informalidad', 'la informalidad', -1, (x) => x.informality, (x) => pct(x.informality, 0))}
      ${cifra('Pobreza', 'la pobreza', -1, (x) => x.poverty, (x) => pct(x.poverty, 0))}
      ${cifra('Deuda/PIB', 'la deuda', -1, (x) => x.debtGDP, (x) => pct(x.debtGDP, 0))}
      ${cifra('Calificación', 'la calificación', -1, (x) => nota(x.rating), (x) => x.rating)}
      ${total('Empresas que se fueron al vecino', w.totals.relocations, s.totals.relocations)}
      ${total('Incendios · huelgas', [w.totals.fires, cierres(w)], [s.totals.fires, cierres(s)], (x) => x.join(' · '))}
    </div>`;
  return { html, ...efecto };
}
// Qué hicieron las decisiones, en una o dos frases. `quien`: «Tus decisiones».
export function enFrase({ mejor, peor, igual }, quien) {
  if (!mejor.length && !peor.length) return `${quien} casi no movieron estas cifras.`;
  const partes = [mejor.length && `mejoraron ${enlista(mejor)}`, peor.length && `empeoraron ${enlista(peor)}`].filter(Boolean);
  return `${quien} ${partes.join('; ')}.${igual.length ? ` ${igual.length === 1 ? `${igual[0][0].toUpperCase()}${igual[0].slice(1)} habría` : 'Lo demás habría'} quedado igual.` : ''}`;
}
