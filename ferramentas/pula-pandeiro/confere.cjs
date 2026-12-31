// Confere as fases: node confere.cjs [n] [arquivos extras, ex.: fases2.js]. Existe caminho? Dá para pegar as 3 estrelas? O plano de toques chega ao fim? E com mão trêmula?
const extra = process.argv.slice(2).filter((a) => a.endsWith('.js')), so = process.argv.slice(2).find((a) => /^\d+$/.test(a)), fs = require('fs'), path = require('path');
const lista = extra.length ? extra : ['fases2.js', 'fases3.js', 'fases4.js'].filter((n) => fs.existsSync(path.join(__dirname, '../../site/pula-pandeiro', n)));
const { Fis: F, Fases } = require('./carrega.cjs')('fisica.js', 'fases.js', ...lista);
const acha = (f) => { const g = F.resolve(f, 0, 500); let r; while (!(r = g.next()).done); return r.value; };
const plano = (fa) => [...fa.toques.map((x) => [x, x + 0.35]), ...(fa.segura || []).map(([a, b]) => [a, b - 0.1])].sort((a, b) => a[0] - b[0]);
// joga seguindo o plano; desloca cada aperto e cada soltada em casas
function joga(f, pl, d) { const s = F.nasce(f, 0), p = pl.map(([a, b], i) => { const [e, g] = d(i); return [a + e, Math.max(a + e + 0.12, b + g)]; }); let i = 0; while (!s.morto && !s.fim) { while (i < p.length && s.cx > p[i][1]) i++; F.passo(f, s, i < p.length && s.cx >= p[i][0]); } return s; }
Fases.FASES.forEach((fa, n) => { if (so && +so !== n + 1) return; const f = F.monta(fa.objs), t0 = Date.now(), vel = 4, casa = (ms) => ms / 60000 * fa.bpm * vel;
  const a = acha(f), b = acha({ ...f, exige: 1 }), pl = plano(fa), s = joga(f, pl, () => [0, 0]), formas = new Set(['pandeiro', ...f.portais.map((p) => F.TIPOS[p.t].modo).filter(Boolean)]);
  console.log(`\n${n + 1} ${fa.nome}: ${fa.objs.length} peças, ${(F.batidaDe(f, f.fim) * 60 / fa.bpm).toFixed(0)} s, ${pl.length} toques, ${f.estrelas.length} estrelas, formas ${[...formas].join(' ')}`);
  console.log(`  passa ${a.ok}${a.ok ? '' : ' TRAVA EM ' + a.longe.toFixed(1)}, com 3 estrelas ${b.ok}${b.ok ? '' : ' TRAVA EM ' + b.longe.toFixed(1)}, plano de toques ${s.fim ? 'chega ao fim com ' + [0, 1, 2].filter((k) => s.est >> k & 1).length + ' estrelas' : 'MORRE EM ' + s.cx.toFixed(1) + ' (forma ' + s.modo + ', altura ' + s.y.toFixed(1) + ', peça ' + (s.culpa == null ? '?' : F.TIPOS[f.objs[s.culpa].t].id + ' em ' + f.objs[s.culpa].x) + ')'}`);
  if (s.fim) { // adianta e atrasa um toque por vez: a folga de cada um
    const r = pl.map((_, i) => { const ok = (d) => joga(f, pl, (k) => (k === i ? [d, d] : [0, 0])).fim; let m = 0, M = 0; while (m < 200 && ok(-casa(m + 10))) m += 10; while (M < 200 && ok(casa(M + 10))) M += 10; return [pl[i][0], m + M, m, M]; }).sort((x, y) => x[1] - y[1]);
    let sem = 7; const rnd = () => (sem = (sem * 16807) % 2147483647) / 2147483647 * 2 - 1; const taxa = (ms) => { let k = 0; for (let i = 0; i < 40; i++) if (joga(f, pl, () => [casa(rnd() * ms), casa(rnd() * ms)]).fim) k++; return Math.round(k / 0.4) + '%'; };
    console.log(`  mais apertados (casa/janela ms/antes/depois): ${r.slice(0, 6).map((x) => x.map((v) => Math.round(v)).join('/')).join('  ')}\n  chega ao fim com mão trêmula de 25 ms: ${taxa(25)}, 45 ms: ${taxa(45)}, 70 ms: ${taxa(70)}; ${((Date.now() - t0) / 1000).toFixed(0)} s de conta`); }
});
