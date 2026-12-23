// Joga Vitrália sozinho. Uso: node ferramentas/testa-vitralia.cjs [partidas]  (com "par" no 3º argumento, imprime a tabela PAR)
const R = require('../site/vitralia/regras.js'), { L, A } = R, N = +process.argv[2] || 12;
function nota(p, passos, f) {
  let h = new Array(L).fill(0), bur = 0, junta = 0, quase = 0;
  for (let x = 0; x < L; x++) { let v = false; for (let y = 0; y < A; y++) { if (p.g[y][x]) { if (!v) { h[x] = A - y; v = true; } } else if (v) bur++; } }
  for (let y = 0; y < A; y++) { let n = 0; for (let x = 0; x < L; x++) { const c = R.cor(p.g[y][x]); if (p.g[y][x]) n++; if (c) { if (x + 1 < L && p.g[y][x + 1] === c) junta++; if (y + 1 < A && p.g[y + 1][x] === c) junta++; } } if (n >= 6) quase++; }
  let des = 0; for (let x = 1; x < L; x++) des += Math.abs(h[x] - h[x - 1]);
  const m = Math.max(...h), s = h.reduce((a, b) => a + b, 0); let saiu = 0, k = 0; passos.forEach(q => { if (q.t === 'quebra') { saiu += q.saiu.length; k = Math.max(k, q.k); } });
  let b = f ? (R.feito(p, f) - f._antes) * (f.meta === 'embalo' ? 9 : 3) : 0; if (f && R.feito(p, f) >= f.n) b += 1000;
  return -s * .5 - bur * 3.4 - des * .45 - Math.max(0, m - 7) * 4 + junta * .35 + saiu * 1.1 + (k > 1 ? k * 4 : 0) + quase + b - (p.fim ? 900 : 0);
}
function joga(p, f, erro, max, r) {
  while (!p.fim && p.pecas < max && !(f && R.feito(p, f) >= f.n)) {
    if (f) f._antes = R.feito(p, f);
    let best = null; const base = p.at;
    for (let g = 0; g < 4; g++) for (let x = -1; x < L; x++) {
      const t = { ...base, r: g, x }; if (p.bate(t)) continue;
      const c = p.copia(); c.at = t; c.at = c.pouso(); const s = c.fixa(), v = nota(c, s, f) + (r() - .5) * erro; if (!best || v > best.v) best = { v, t };
    }
    if (!best) { p.fixa(); continue; } p.at = best.t; p.at = p.pouso(); const pas = p.fixa(); confere(p, pas);
  }
  return p;
}
function confere(p) { // depois de cada jogada não pode sobrar linha cheia nem placa no ar
  if (!p.fim && p.g.some(l => l.every(v => v))) throw Error('linha cheia sobrou');
  const g = JSON.stringify(p.g); p.assenta([]); if (JSON.stringify(p.g) !== g) throw Error('placa no ar');
}
const med = v => v.slice().sort((a, b) => a - b)[Math.floor(v.length / 2)], pct = (v, q) => v.slice().sort((a, b) => a - b)[Math.floor(v.length * q)];
if (require.main === module) {
  const par = [], r = R.sorteio(5);
  R.FASES.forEach((f, i) => {
    if (new R.Partida(f).g.some(l => l.every(v => v))) throw Error('fase ' + (i + 1) + ' começa com linha cheia');
    const res = []; for (const erro of [2, 14]) { const ok = []; let per = 0; for (let j = 0; j < N; j++) { const p = joga(new R.Partida({ ...f, semente: f.semente + j * 1013 }), f, erro, 260, r); if (R.feito(p, f) >= f.n) ok.push(p.pecas); else per++; } res.push({ ok, per }); }
    const [b, m] = res, a = pct(b.ok, .6), c = Math.max(a + 6, pct(m.ok.length ? m.ok : b.ok, .6)); par.push([a, c]);
    console.log(String(i + 1).padStart(2), f.meta.padEnd(8), String(f.n).padStart(3), 'bom', med(b.ok), 'perde', b.per + '/' + N, '| médio', m.ok.length ? med(m.ok) : '-', 'perde', m.per + '/' + N);
  });
  if (process.argv[3] === 'par') console.log('PAR = ' + JSON.stringify(par));
  for (const [n, erro] of [['bom', 2], ['médio', 14], ['fraco', 30]]) for (const co of [3, 4, 5]) { const v = [], q = [], pr = []; for (let j = 0; j < N; j++) { const p = joga(new R.Partida({ cores: co, semente: 900 + j }), null, erro, 400, r); v.push(p.pecas); q.push(p.pontos); pr.push(p.maiorPlaca * 100 + p.maiorEmbalo); } console.log('sem fim', n, co + ' cores', 'peças', med(v), 'pontos', med(q), 'maior placa.embalo', (med(pr) / 100).toFixed(2)); }
}
module.exports = { joga };
