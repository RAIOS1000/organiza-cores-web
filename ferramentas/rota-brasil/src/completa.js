// Preenche o que a cidade não descreveu: itens, obstáculos, bairros, bosques. Assim uma cidade nova é só traçado, marcos e cultura.
import { Pista, sorteio, lim } from './pista.js';
export function lugar(p, o) { // {s, d} = ao lado da pista, com a frente virada para ela
  if (o.x !== undefined) { if (o.rot !== undefined) return o; const q = p.em(p.perto(o.x, o.z).s); return { ...o, rot: Math.atan2(o.x - q.x, q.z - o.z) * 57.2958 + (o.gira || 0) }; } const q = p.ponto(o.s * p.L, o.d), g = Math.sign(o.d); return { ...o, x: q.x, z: q.z, rot: Math.atan2(g * Math.cos(q.h), -g * Math.sin(q.h)) * 57.2958 + (o.gira || 0) };
}
export function completa(f) {
  if (f.pronta || f.itens) return f; f.pronta = true; const p0 = new Pista({ ...f, atalhos: [], tesouro: null }), L = p0.L, r = sorteio(f.numero * 131 + (f.semente || 0));
  for (const a of f.atalhos) if (a.sd) a.pontos = a.sd.map(([s, d]) => { const q = p0.ponto(s * L, d); return [q.x, q.z]; });
  f.marcos = f.marcos.map((o) => lugar(p0, o)); f.portico ||= { s: 0 };
  const p = new Pista({ ...f, tesouro: null }), usados = [[0, 34], [1, 40]], kmax = (s, a, b) => { let k = 0; for (let d = a; d <= b; d += 4) k = Math.max(k, Math.abs(p.em(s * L + d).k)); return k; };
  if (f.tesouro.x === undefined) { const a = p.atalhos[f.tesouro.atalho ?? p.atalhos.length - 1], q = a.am[Math.round(a.N * (f.tesouro.u ?? .5))]; f.tesouro.x = q.x; f.tesouro.z = q.z; }
  const boca = p.atalhos.flatMap((a) => [a.s0 / L, a.s1 / L]);
  const acha = (n, raio, ok, afasta = .5 / n) => { const o = []; for (let t = 0; t < 900 && o.length < n; t++) { const s = .03 + r() * .93; if (usados.some(([u, w]) => Math.abs(u - s) * L < w + raio) || o.some((u) => Math.abs(u - s) < afasta * (1 - t / 900)) || !ok(s)) continue; o.push(s); usados.push([s, raio]); } return o.sort(); };
  const seco = (s) => p.agua(p.em(s * L).x, p.em(s * L).z) < -4, plano = (s) => { const q = p.em(s * L); return Math.abs(p.alt(p.em(s * L + 5).x, p.em(s * L + 5).z) - p.alt(p.em(s * L - 5).x, p.em(s * L - 5).z)) < .25 && q; };
  const nv = f.dif ?? f.numero / 27;
  f.rampas = acha(f.nRampas || 0, 26, (s) => kmax(s, -26, 44) < .012 && plano(s) && boca.every((b) => Math.abs(b - s) * L > 40)).map((s) => ({ s, lado: (r() - .5) * .8 }));
  f.faixasTurbo = acha(f.nTurbo ?? 3, 12, (s) => kmax(s, -8, 34) < .016).map((s) => ({ s, lado: +((r() - .5) * .9).toFixed(2) }));
  f.lombadas = acha(f.nLombadas ?? 1, 10, (s) => kmax(s, -10, 14) < .012 && plano(s)).map((s) => ({ s }));
  f.carrinhos = acha(f.nCarrinhos ?? (nv > .4 ? 2 : 1), 16, (s) => kmax(s, -20, 8) < .02).map((s, i) => ({ s, de: -.8, ate: .8, tempo: 7 - nv * 2 + i }));
  f.trechos = [...acha(f.nPocas || 0, 9, seco).map((s) => ({ tipo: 'poca', s, lado: (r() - .5) * 1.1, r: 3 + r() * 1.3 })), ...acha(f.nAreias || 0, 9, seco).map((s) => ({ tipo: 'areia', s, lado: r() < .5 ? -.75 : .75, r: 4.2 + r() * 1.5 }))];
  f.faixasPedestre = acha(3, 4, (s) => kmax(s, -5, 5) < .015 && plano(s) && seco(s));
  f.caixas = acha(f.nCaixas ?? 4 + Math.round(nv * 3), 7, (s) => boca.every((b) => Math.abs(b - s) * L > 14)).map((s) => ({ s, lado: (p.em(s * L).k > .004 ? -.6 : p.em(s * L).k < -.004 ? .6 : r() < .5 ? -.55 : .55), n: 3 + (r() < .3) }));
  f.itens = []; const n = 14; for (let i = 0; i < n; i++) { let s = .02 + i / n; for (let k = 0; k < 8 && [...f.lombadas, ...f.caixas, ...f.rampas].some((o) => o.s - s > -.004 && (o.s - s) * L < 20); k++) s += .008; const k = p.em(s * L + 8).k; f.itens.push({ s, lado: k > .006 ? .55 : k < -.006 ? -.55 : [-.5, .1, .5][i % 3], n: 5 }); }
  f.itensAtalho = p.atalhos.flatMap((a, i) => [[i, .25, 3], [i, .68, 4]]);
  f.especiais = acha(3, 6, () => true, .22).map((s) => ({ s, lado: r() < .5 ? -.75 : .75 }));
  // bairros e áreas verdes nos espaços livres
  if (!f.zonas) { const z = f.marcos.filter((m) => !m.agua).map((m) => ({ tipo: 'praca', x: m.x, z: m.z, r: m.praca || 24 })), pts = []; for (let t = 0; t < 4000 && pts.length < 26; t++) { const x = r() * 440 - 240, y = r() * 420 - 235, d = p.perto(x, y).d; if (d < 26 || d > 90 || p.agua(x, y) > -14 || pts.some((q) => Math.hypot(q.x - x, q.z - y) < 48)) continue; pts.push({ x, z: y }); }
    const u = f.urbano ?? .6, corte = Math.round(pts.length * u), ang = r() * 6.28; pts.sort((a, b) => (a.x * Math.cos(ang) + a.z * Math.sin(ang)) - (b.x * Math.cos(ang) + b.z * Math.sin(ang))); if (f.predios.misturado !== false) pts.sort((a, b) => ((a.x * 7.3 + a.z * 3.1) % 1) - ((b.x * 7.3 + b.z * 3.1) % 1)); pts.forEach((q, i) => z.push({ tipo: i < corte ? 'cidade' : 'mato', ...q, r: 38 + r() * 18 })); z.sort((a, b) => (a.tipo === 'praca') - (b.tipo === 'praca')); f.zonas = z; }
  f.ruaArborizada ||= { passo: 16, especies: ['mangueira'] }; f.bosques ||= f.zonas.filter((z) => z.tipo === 'mato').flatMap((z, i) => { const e = f.mata || ['mangueira'], c = e[i % e.length], d = e[(i + 1) % e.length]; return [{ especie: c, x: z.x, z: z.z, r: z.r * .9, n: 13 }, { especie: d, x: z.x, z: z.z, r: z.r, n: 9 }]; });
  if (f.fundo) for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; f.bosques.push({ especie: f.fundo[i % f.fundo.length], x: Math.cos(a) * 215 - 20, z: Math.sin(a) * 205 - 25, r: 55, n: 20 }); }
  if (f.feira !== undefined && !f.barracas) { const a = p.atalhos[f.feira]; f.barracas = []; for (let i = 5; i < a.N - 5; i += 3) for (const s of [-1, 1]) { const q = a.am[i], x = q.x - q.tz * s * (a.larg / 2 + 2.6), z = q.z + q.tx * s * (a.larg / 2 + 2.6); if (p.perto(x, z).d > p.meia + 4 && p.agua(x, z) < -3 && r() < .8) f.barracas.push([x, z]); } }
  void lim; return f;
}
