// Fábrica de folhetos: a mesma semente dá sempre a mesma fase. As frases são feitas à mão; a máquina costura, joga o plano e só aceita o que dá para passar com folga.
(function (raiz) {
'use strict';
const { T, TIPOS, ALTO, PASSOS } = raiz.Fis, Fi = raiz.Fis, V0 = 4;
const sorteio = (sem) => { let h = 2166136261; for (const c of String(sem)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); let a = h >>> 0;
  const r = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  r.um = (l) => l[Math.floor(r() * l.length)]; r.i = (a1, b1) => a1 + Math.floor(r() * (b1 - a1 + 1)); r.sim = (p) => r() < p; r(); return r; };

// ---------- frases em texto (uma letra por casa, 4 casas por batida; última linha: x toque, X segura) ----------
const LETRA = { '#': 'bloco', '=': 'tijolo', '-': 'tabua', '^': 'cacto', v: 'cacto!', ',': 'cactinho', ';': 'cactinho!', w: 'fogueira', o: 'roda', z: 'zabumba', n: 'nota', c: 'cerca', p: 'pilao', b: 'pilao!', O: 'rodaAnda', Q: 'rodaAnda!', '~': 'balsa', '%': 'balsa!', m: 'notaAlta', u: 'notaVira', t: 'tamborim' };
const peca = (id, x, y, f) => ({ t: T[id], x, y, f: f ? 1 : 0 });
function le(linhas, toque) {
  const objs = [], plano = []; linhas.forEach((s, y) => { for (let c = 0; c < s.length; c++) { const k = LETRA[s[c]]; if (k) objs.push(k.endsWith('!') ? peca(k.slice(0, -1), c, y, 1) : peca(k, c, y)); } });
  for (let c = 0; c < toque.length; c++) if (toque[c] === 'x') plano.push([c, c + 0.35]); else if (toque[c] === 'X') { let e = c; while (toque[e + 1] === 'X') e++; plano.push([c, e + 0.9]); c = e; }
  return { n: 32, objs, plano };
}
const txt = (s) => { const l = s.split('\n').map((x) => x.trim()).filter(Boolean), t = l.pop(); return le(l.reverse(), t.padEnd(32, '.')); };
const Q = raiz.Fases ? raiz.Fases.Q : {}, doLivro = (k) => (Q[k] ? le(Q[k].l, Q[k].toque) : null);
// [dificuldade mínima, máxima, nome, frase]
const PRONTAS = [
  [1, 3, 'um', doLivro('um')], [1, 5, 'dois', doLivro('dois')], [2, 6, 'tres', doLivro('tres')], [2, 7, 'escada', doLivro('escada')], [2, 7, 'zab', doLivro('zab')],
  [3, 8, 'tabuas', doLivro('tabuas')], [3, 8, 'fogo', doLivro('fogo')], [4, 9, 'zab2', doLivro('zab2')], [4, 10, 'sinco', doLivro('sinco')], [6, 10, 'muro', doLivro('muro')], [6, 10, 'tuneis', doLivro('tuneis')],
  [2, 6, 'tamborins', txt(`...t..t..t...^^....^.......^....
    ............x....x.......x......`)],
  [3, 8, 'pilao', txt(`....p.......p.....^.....b.......
    ................x...............`)],
  [4, 10, 'pilao2', txt(`....p.....^.....b.....^.....p...
    ........x...........x...........`)],
  [4, 10, 'notas2', txt(`..n.......n.......n.......n.....
    ................................
    ..^^^.....^^^.....^^^.....^^^...
    x.x.....x.x.....x.x.....x.x.....`)],
  [5, 10, 'notas3', txt(`......n...............n.........
    ................................
    ....n...............n...........
    ................................
    ..n...............n.............
    ................................
    ..^^^^^^^.....^...^^^^^^^.......
    x.x.x.x.....x...x.x.x.x.........`)],
  [5, 10, 'aguda', txt(`.........==............==.......
    .........==............==.......
    ......m..==.........m..==.......
    .........==............==.......
    .....^^^^==........^^^^==.......
    ....x.x...........x.x...........`)],
  [6, 10, 'avessa', txt(`..........v.....................
    ................................
    ..................u.............
    ................................
    ................................
    ................................
    ..u.............................
    ................................
    ......^^^^^^^^^^................
    x.x.....x.......x.x.............`)],
  [3, 8, 'balsa', txt(`.......%%%%%%%%%%%..............
    ........^^^^^^^^^^........^.....
    ......x.................x.......`)],
];
// ritmos do pulo: cada x é um toque
const RITMO = [
  [1, 2, 'x.......x.......x.......x.......'], [1, 3, 'x.......x.......x...x...........'], [1, 4, 'x...x.......x...x.......x.......'], [2, 5, 'x...x...x.......x...x...x.......'], [2, 6, 'x...x...x...x.......x...x.......'],
  [3, 7, 'x.....x.....x...x.....x.........'], [3, 8, 'x...x.....x...x.....x...x.......'], [4, 9, 'x.....x...x.....x.....x...x.....'], [4, 10, 'x...x...x.....x...x...x.........'], [5, 10, 'x...x...x...x...x...x...x.......'],
  [5, 10, 'x....x...x....x...x....x........'], [6, 10, 'x...x.....x...x...x.....x...x...'], [7, 10, 'x...x...x...x.....x...x...x.....'], [8, 10, '..x...x...x.....x...x...x...x...'],
];
const slots = (r) => { const v = []; for (let i = 0; i < r.length; i++) if (r[i] === 'x') v.push(i); return v; };
function pulos(R, d, vel) { // o obstáculo mora embaixo do pulo; quem escolhe a cara dele é a dificuldade
  let ts = slots(R.um(RITMO.filter(([a, b]) => d >= a && d <= b))[2]); if (vel !== V0) ts = R.um([[0, 1, 2, 4, 5, 6], [0, 1, 3, 4, 5], [0, 1, 2, 3, 5, 6], [0, 2, 3, 4, 6]]).map((x) => x * vel);
  const n = 8 * vel, objs = [], plano = [], c = vel === 3 ? 1 : 2, cara = R.um(['cacto', 'cacto', 'cactinho', 'fogueira', 'cerca', 'misto', 'misto']);
  ts.forEach((t, i) => { let k = cara === 'misto' ? R.um(['cacto', 'cactinho', 'fogueira', 'cerca']) : cara; if (d < 3 && k !== 'cacto') k = 'cactinho';
    objs.push(peca(k, t + c, 0)); if (vel >= V0 && (k === 'cacto' || k === 'cactinho') && d > 1 && R.sim(0.2 + d * 0.05)) objs.push(peca(k, t + c - 1, 0)); plano.push([t, t + 0.35]);
    const livre = (ts[i + 1] == null ? n : ts[i + 1]) - t; if (d >= 4 && livre >= 8 && R.sim(0.6)) objs.push(peca('roda', t + 5, 3)); // aqui não é para pular
  });
  return { n, objs, plano };
}
// degraus: sobe e desce no compasso
function degraus(R, d) {
  const objs = [], plano = []; let x = 2; const sobe = R.sim(0.5), alt = d < 4 ? [1, 2, 1] : R.um([[1, 2, 3], [1, 2, 1], [2, 1, 2], [1, 2, 3, 2]]); let y = 0;
  for (const h of alt) { if (h > y + 2) break; if (h > y) plano.push([x - 2, x - 1.65]); const larg = d < 6 ? 6 : 4; const ate = h > y ? larg : larg; for (let c = x; c < x + ate; c++) for (let k = 0; k < h; k++) objs.push(peca(k === h - 1 ? 'bloco' : 'tijolo', c, k)); if (h > y || !sobe) { /* caminho livre */ } y = h; x += ate + (d >= 5 ? 0 : 0); }
  for (const p of [22, 26]) if (x < p) { objs.push(peca('cacto', p + 2, 0)); plano.push([p, p + 0.35]); }
  return { n: 32, objs, plano: plano.sort((a, b) => a[0] - b[0]) };
}
const nBoi = [[1, 3, [0, 8, 16, 24]], [1, 5, [0, 8, 16, 20]], [2, 6, [0, 4, 12, 16, 24]], [3, 8, [0, 4, 8, 16, 20, 24]], [4, 9, [0, 6, 12, 16, 22, 26]], [5, 10, [0, 4, 8, 12, 16, 20, 24]], [6, 10, [0, 3, 8, 11, 16, 19, 24]], [7, 10, [0, 3, 6, 12, 15, 18, 24]]];
function boi(R, d, vel) { const v = vel === V0 ? R.um(nBoi.filter(([a, b]) => d >= a && d <= b))[2] : [0, 1, 2, 4, 5, 6].map((x) => x * vel), objs = [], plano = [];
  for (const t of v) { plano.push([t, t + 0.35]); const c = t + 1, alto = R.i(2, 4); for (let y = 0; y < alto; y++) objs.push(peca('cerca', c, y)); } return { n: 8 * vel, objs, plano }; }
const nPiao = [[2, 5, [0, 8, 16, 24]], [2, 6, [0, 8, 12, 20]], [3, 7, [0, 4, 12, 16]], [4, 8, [0, 4, 8, 16, 20, 24]], [4, 9, [0, 6, 12, 16, 22, 26]], [6, 10, [0, 4, 8, 12, 16, 20, 24, 27]], [6, 10, [0, 6, 10, 16, 22, 26]], [8, 10, [0, 3, 6, 12, 15, 18, 22, 26]]];
function piao(R, d) { const ts = R.um(nPiao.filter(([a, b]) => d >= a && d <= b))[2], objs = [], plano = ts.map((t) => [t, t + 0.35]), id = R.um(['cacto', 'cacto', 'cactinho']), aperto = d > 6 ? 1 : 0;
  ts.forEach((t, i) => { const f = i % 2, fim = Math.min(31, (ts[i + 1] == null ? t + 4 : ts[i + 1]) - 1 + aperto), cheio = R.sim(0.6); for (let c = t + 2; c <= fim; c++) if (cheio || c < t + 4) objs.push(peca(id, c, f ? ALTO - 1 : 0, f)); }); return { n: 32, objs, plano }; }
const nPerna = [[1, 3, [[0, 6], [16, 22]]], [1, 5, [[0, 6], [12, 18], [22, 28]]], [2, 6, [[0, 4], [8, 12], [16, 24]]], [3, 8, [[0, 4], [8, 12], [16, 20], [24, 28]]], [4, 9, [[0, 6], [10, 14], [18, 24], [27, 30]]], [5, 10, [[0, 4], [7, 11], [14, 18], [21, 28]]], [7, 10, [[0, 3], [6, 9], [12, 15], [18, 21], [24, 28]]]];
function perna(R, d) { const ev = R.um(nPerna.filter(([a, b]) => d >= a && d <= b))[2], objs = [], plano = [], id = R.um(['cacto', 'tijolo', 'cerca', 'fogueira']);
  ev.forEach(([a, b], i) => { plano.push([a, b - 0.1]); const x0 = a + 2, x1 = Math.max(x0, b - 2); for (let c = x0; c <= x1; c++) { objs.push(peca(id, c, 0)); if (id === 'tijolo' || id === 'cerca') if (d > 2) objs.push(peca(id, c, 1)); }
    const prox = ev[i + 1] ? ev[i + 1][0] : 32; if (d >= 3 && prox - b >= 4) objs.push(peca('roda', b + Math.floor((prox - b) / 2), 3)); }); return { n: 32, objs, plano }; }
const nSapo = [[1, 4, [[0, 2], [8, 2], [16, 2], [24, 2]]], [2, 6, [[0, 2], [8, 3], [16, 2], [24, 3]]], [2, 6, [[0, 0], [4, 0], [8, 3], [20, 2]]], [3, 8, [[0, 0], [4, 0], [8, 2], [16, 0], [20, 3]]], [4, 9, [[0, 3], [8, 0], [12, 0], [16, 3], [24, 2]]], [5, 10, [[0, 0], [4, 2], [12, 0], [16, 3], [24, 0]]], [6, 10, [[0, 2], [6, 2], [12, 2], [18, 3], [26, 0]]], [7, 10, [[0, 0], [3, 0], [6, 2], [12, 0], [15, 0], [18, 3], [26, 0]]]];
function sapo(R, d) { const ev = R.um(nSapo.filter(([a, b]) => d >= a && d <= b))[2], objs = [], plano = [], id = R.um(['tijolo', 'cerca', 'bloco']);
  for (const [a, h] of ev) { if (!h) { plano.push([a, a + 0.35]); objs.push(peca(d > 6 && R.sim(0.5) ? 'cacto' : 'cactinho', a + 1, 0)); continue; }
    const forte = h === 2 && d > 4 && R.sim(0.5), m = a + h + 2, alto = h === 2 ? (forte ? 2 : 1) : d < 4 ? 2 : 3; plano.push([a, a + h - 0.05 + (forte ? 0.5 : 0)]); // forte: segura um tiquinho a mais e passa de duas casas
    for (let y = 0; y < alto; y++) objs.push(peca(id, m, y)); }
  return { n: 32, objs, plano }; }
// boto: mergulhos no compasso; as peças nascem em volta do caminho que ele faz, com sobra
const nBoto = [[1, 5, [[0, 2], [16, 2]]], [2, 7, [[0, 2], [12, 2], [24, 2]]], [3, 8, [[0, 2], [8, 2], [20, 2]]], [4, 10, [[0, 3], [10, 2], [20, 3]]], [6, 10, [[0, 2], [8, 2], [16, 2], [24, 2]]]];
function boto(R, d) { const ev = R.um(nBoto.filter(([a, b]) => d >= a && d <= b))[2], jeito = R.i(0, 2), chao = R.sim(0.5);
  return { n: 32, objs: [], plano: ev.map(([a, h]) => [a, a + h - 0.05]), envelope(lo, hi) { const o = []; let ult = -9; for (let c = 1; c < 31; c++) { const fundo = hi[c] < 2.95, salto = lo[c] > 5.05;
    if (fundo && (jeito !== 1 || c - ult > 1)) { if (jeito === 1) o.push(peca('roda', c, 4)); else for (let y = 4; y < (jeito ? 6 : ALTO); y++) o.push(peca(y === 4 ? 'bloco' : 'tijolo', c, y)); ult = c; }
    if (salto && d >= 4) o.push(peca('roda', c, 4)); if (chao && lo[c] > 1.4) o.push(peca('cacto', c, 0)); } return o; } }; }
// pipa e peteca: caminho desenhado à mão [casa, altura do meio]; o vão aperta com a dificuldade
const NPIPA = [[[0, 4.5], [10, 6], [22, 3.5], [31, 4.5]], [[0, 4.5], [8, 3], [18, 5.5], [31, 4.5]], [[0, 4.5], [8, 6], [16, 3.5], [24, 5.5], [31, 4.5]], [[0, 4.5], [8, 3], [16, 6], [24, 3], [31, 4.5]], [[0, 4.5], [6, 6], [14, 6], [20, 3.2], [27, 3.2], [31, 4.5]], [[0, 4.5], [6, 6.2], [13, 2.8], [20, 6.2], [26, 3], [31, 4.5]], [[0, 4.5], [12, 2.8], [15, 2.8], [26, 6.3], [31, 4.5]]];
const NPETECA = [[4.5, 4.5, 5.5, 4.5], [4.5, 3.5, 4.5, 5], [4, 5.5, 4.5, 3.5], [5.5, 4, 5.5, 4], [3.5, 5, 6, 4.5], [5, 3, 5, 4.5], [4, 6, 4, 5.5], [4.5, 6, 3, 5.5]];
const noMeio = (pts, c) => { let i = 0; while (i < pts.length - 2 && c >= pts[i + 1][0]) i++; const [a, ya] = pts[i], [b, yb] = pts[i + 1]; return ya + (yb - ya) * Math.max(0, Math.min(1, (c - a) / (b - a))); };
function pipa(R, d) { const pts = R.um(NPIPA.slice(d < 3 ? 0 : d < 5 ? 0 : 2, d < 3 ? 2 : d < 5 ? 5 : 7)).map(([x, y]) => [x, y]), vao = 6.3 - d * 0.19, jeito = d < 2 ? 1 : R.i(0, 2), vira = R.sim(0.5), objs = []; if (vira) for (const p of pts) p[1] = 9 - p[1];
  for (let c = 0; c < 32; c++) { if (jeito === 1 && c % 4 > 1) continue; if (jeito === 2 && c % 8 !== 6 && c % 8 !== 7 && !(d > 5 && c % 8 === 2)) continue; const m = noMeio(pts, c); let topo = -1, base = ALTO; for (let y = 0; y < ALTO; y++) { if (y + 1 <= m - vao / 2 + 0.01) topo = y; if (y >= m + vao / 2 - 0.01 && base === ALTO) base = y; }
    for (let y = 0; y <= topo; y++) objs.push(peca(y === topo ? 'bloco' : 'tijolo', c, y)); for (let y = base; y < ALTO; y++) objs.push(peca('tijolo', c, y)); }
  return { n: 32, objs, plano: [], alvo: (c) => noMeio(pts, c) - 0.5 }; }
function peteca(R, d) { const ys = R.um(NPETECA.slice(d < 5 ? 0 : 3, d < 5 ? 4 : 8)), vao = 5.7 - d * 0.145, objs = [], duplo = R.sim(0.4) && d > 3, pts = [[0, 4.5], ...ys.map((y, i) => [i * 8 + 6.5, y])];
  ys.forEach((m, i) => { for (const c of duplo ? [i * 8 + 5, i * 8 + 6] : [i * 8 + 6]) for (let y = 0; y < ALTO; y++) if (y + 1 <= m - vao / 2 + 0.01 || y >= m + vao / 2 - 0.01) objs.push(peca('bloco', c, y)); }); return { n: 32, objs, plano: [], alvo: (c) => noMeio(pts, c) - 0.5 }; }
// ---------- formas do Outro Mundo: o plano vem primeiro e as peças nascem em volta do caminho, com a sobra que cada toque pede ----------
const RG = [[1, 4, [[0, 4], [12, 4], [24, 4]]], [2, 6, [[0, 4], [8, 4], [16, 8]]], [3, 8, [[0, 3], [8, 3], [14, 6], [24, 4]]], [4, 9, [[0, 6], [10, 3], [18, 6], [27, 2.5]]], [5, 10, [[0, 3], [7, 3], [14, 3], [21, 7]]]];
const RS = [[1, 4, 'x.......x.......x.......x.......'], [2, 6, 'x...x.......x...x.......x.......'], [3, 8, 'x.....x.....x...x.....x.....x...'], [4, 9, 'x...x...x.......x...x...x.......'], [5, 10, 'x..x..x.....x..x..x.....x..x....'], [6, 10, 'x...x...x...x...x...x...x...x...']];
const RD = [[1, 4, 'x.......x.......x...x...........'], [2, 6, 'x...x...x.......x...x...x.......'], [3, 8, 'x.....x.....x...x.....x.....x...'], [4, 9, 'x...x...x...x...x.x.....x.......'], [5, 10, 'x..x..x..x..x...x..x..x..x..x...'], [6, 10, 'x...x.x...x...x.x...x...x.x.....']];
const RP = [[1, 4, 'x.......x.......x.......x.......'], [2, 6, 'x...x.......x...x.......x.......'], [3, 8, 'x.....x.....x...x.....x.........'], [4, 9, 'x..x....x..x....x...x...x.......'], [5, 10, 'x...x..x....x...x..x....x.......'], [6, 10, 'x..x..x..x......x..x..x..x......']];
const dado = (l, d, R) => R.um(l.filter(([a, b]) => d >= a && d <= b))[2], curto = (ts) => ts.map((t) => [t, t + 0.35]);
const cheio = (o, c, a, b, jeito) => { for (let y = Math.max(0, a); y <= Math.min(ALTO - 1, b); y++) o.push(peca(jeito === 1 ? 'tijolo' : 'bloco', c, y)); };
function gemeos(R, d, vel, s, op) { const ev = op && op.ev || dado(RG, d, R), jeito = op && op.jeito != null ? op.jeito : R.i(0, 2); return { n: 32, objs: [], plano: ev.map(([a, l]) => [a, a + l]), envelope(lo, hi) { const o = []; let fora = -9;
  for (let c = 1; c < 31; c++) { if (lo[c] > 5.7) { const m = Math.min(2, Math.floor(lo[c] - 0.5) - 5); if (jeito === 2) { if (c - fora > 2) { o.push(peca('roda', c, 4)); fora = c; } } else cheio(o, c, 4 - m, 4 + m, jeito); } // separados: a peça mora no meio
    else if (hi[c] < 4.6 && (jeito !== 1 || c % 4 < 2)) { cheio(o, c, 6, 8, jeito); cheio(o, c, 0, 2, jeito); } } return o; } }; } // juntos: o corredor aperta
function satelite(R, d, vel, s, op) { const ts = slots(op && op.r || dado(RS, d, R)), jeito = op && op.jeito != null ? op.jeito : R.i(0, 2); return { n: 32, objs: [], plano: curto(ts), envelope(lo, hi) { const o = []; let ult = -9;
  for (let c = 1; c < 31; c++) { if (jeito === 2 ? c - ult < 3 : jeito === 1 ? c % 4 > 1 : 0) continue; const a = Math.floor(lo[c] - 1.45), b = Math.ceil(hi[c] + 1.45); ult = c;
    if (jeito === 2) { if (a >= 0) o.push(peca('roda', c, a)); if (b < ALTO) o.push(peca('roda', c, b)); } else { if (a >= 0) cheio(o, c, jeito ? 0 : a, a, 0); if (b < ALTO) cheio(o, c, b, jeito ? ALTO : b, 0); } } return o; } }; }
function dobra(R, d, vel, s, op) { const ts = slots(op && op.r || dado(RD, d, R)), jeito = op && op.jeito != null ? op.jeito : R.i(0, 2), TR = Fi.TRILHOS; return { n: 32, objs: [], plano: curto(ts), trilhos: 1, envelope(lo, hi, usa) { const o = []; let ult = -9;
  for (let c = 1; c < 31; c++) { if (jeito === 2 ? c - ult < 2 : jeito === 1 ? c % 4 === 3 : 0) continue; let n = 0; TR.forEach((y, k) => { if (usa[c] >> k & 1) return; n++; if (jeito === 2) o.push(peca('roda', c, y)); else if (jeito === 1) cheio(o, c, y - 1, y + 1, 1); else o.push(peca('bloco', c, y)); }); if (n) ult = c; } return o; } }; }
function prisma(R, d, vel, s, op) { const ts = slots(op && op.r || dado(RP, d, R)), objs = [], alto = op && op.alto || ALTO; let cor = s ? s.cor : 0; // a parede fica logo depois do toque: sem a troca, não passa
  ts.forEach((t, i) => { cor = 1 - cor; const ar = i && t - ts[i - 1] < 4, px = ts[i + 1] == null ? 32 : ts[i + 1], id = cor ? 'luzB' : 'luzA'; for (let y = 0; y < alto; y++) objs.push(peca(id, t + 1, y)); if (!ar && d > 1 && px - t > 3) objs.push(peca(d > 5 ? 'cacto' : 'cactinho', t + 2, 0)); if (px - t >= 7 && t + 5 < 32) for (let y = 0; y < alto; y++) objs.push(peca(id, t + 5, y)); });
  return { n: 32, objs, plano: curto(ts) }; }
const NOVAS = { prisma: ['mPrisma', 1, 3], gemeos: ['mGemeos', 1, 3], satelite: ['mSatelite', 2, 3], dobra: ['mDobra', 1, 3] };
const avesso = (f) => ({ ...f, objs: f.objs.map((o) => { const id = TIPOS[o.t].id; return id === 'fogueira' ? peca('cacto', o.x, ALTO - 1 - o.y, 1) : { ...o, y: ALTO - 1 - o.y, f: TIPOS[o.t].vira ? 1 - o.f : o.f }; }) });

const FORMAS = { // portal, dificuldade em que começa a aparecer, peso
  pandeiro: ['mPandeiro', 1, 3], pipa: ['mPipa', 1, 2], perna: ['mPerna', 1, 2], boi: ['mBoi', 1, 2], sapo: ['mSapo', 2, 2], piao: ['mPiao', 2, 2], boto: ['mBoto', 3, 2], peteca: ['mPeteca', 3, 1.6],
};
function escolhe(R, forma, d, vel, inv, s, op) {
  if (forma === 'pandeiro') { if (vel !== V0) return pulos(R, d, vel); const k = R(); if (k < 0.52) { const f = R.um(PRONTAS.filter(([a, b, , fr]) => fr && d >= a && d <= b)); return inv && /tabuas|balsa|avessa|pilao/.test(f[2]) ? pulos(R, d, V0) : { ...f[3], nome: f[2] }; } return k < 0.62 && d > 1 ? { ...degraus(R, d), nome: 'degraus' } : pulos(R, d, V0); }
  return { boi, piao, perna, sapo, boto, pipa, peteca, prisma, gemeos, satelite, dobra }[forma](R, d, vel, s, op);
}

// ---------- quem joga o plano ----------
const TOL = (d) => 84 - 5 * d, CEDO = (d) => 54 - 2.2 * d; // milésimos que cada toque pode atrasar e adiantar sem cair
const solta = (p, k, s) => { while (k.i < p.length && s.cx > p[k.i][1]) k.i++; return k.i < p.length && s.cx >= p[k.i][0]; };
function segue(F, plano, s, ate) { const k = { i: 0 }; s = s || Fi.nasce(F, 0); ate = ate || Infinity; while (!s.morto && !s.fim && s.cx < ate) Fi.passo(F, s, solta(plano, k, s)); return s; }
// mão que mira num caminho (pipa e peteca), decidindo em frações da batida; erro = quanto ela mira errado, tarde = passos de demora
function mira(s, alvo, m, erro, tarde) {
  if (m.fila.length <= tarde) m.fila.push(null); const cada = s.modo === 'pipa' ? 8 : 16;
  if (m.n++ % cada === 0) { const q = cada / PASSOS, meta = alvo(s.cx + s.vel * (s.modo === 'pipa' ? 0.32 : 0.6)) + erro;
    m.quer = s.modo === 'pipa' ? s.y + s.vy * 0.3 < meta : s.y + s.vy * q - 8.5 * q * q < meta - 0.8; m.desde = m.n; }
  m.fila.push(s.modo === 'pipa' ? m.quer : m.quer && m.n - m.desde < 6); return m.fila.shift() || false;
}
const novaMira = () => ({ fila: [], n: 0, quer: false, desde: 0 });

function Costura() {
  const F = { objs: [], cols: [], portais: [], estrelas: [], fim: 1e9 }, L = { F, x: 0, plano: [], s: Fi.nasce(F, 0), fotos: [] };
  const poe = (os) => { const p = []; for (const o of os) { const i = F.objs.push(o) - 1; if (Fi.portal(o.t)) p.push(o); else if (!Fi.deco(o.t)) for (let c = Math.max(0, o.x - 1); c <= o.x + 1; c++) (F.cols[c] || (F.cols[c] = [])).push(i); } F.portais.push(...p.sort((a, b) => a.x - b.x)); };
  const tira = (n, np, de, ate) => { F.objs.length = n; F.portais.length = np; for (let c = Math.max(0, de - 2); c <= ate + 2; c++) if (F.cols[c]) F.cols[c] = F.cols[c].filter((i) => i < n); };
  // anda do ponto atual até a casa ate; guarda fotos do estado e o rastro
  const anda = (plano, alvo, ate) => { const s = { ...L.s }, k = { i: 0 }, m = novaMira(), fotos = [], rastro = [], novo = []; let ant = false;
    while (!s.morto && s.cx < ate) { if (s.n % 16 === 0) fotos.push({ ...s }); const a = alvo ? (s.modo === 'pipa' || s.modo === 'peteca') && mira(s, alvo, m, 0, 0) : solta(plano, k, s); if (alvo && a && (s.modo === 'pipa' || s.modo === 'peteca')) { if (!ant) novo.push([s.cx - 0.02, 0]); novo[novo.length - 1][1] = s.cx + 0.02; } ant = a; Fi.passo(F, s, a); rastro.push(s.cx, s.y, s.ev); }
    return { s, fotos, rastro, plano: alvo ? novo : plano }; };
  const foto = (cx, extra) => { const t = [...L.fotos, ...(extra || [])]; for (let i = t.length - 1; i >= 0; i--) if (t[i].cx <= cx) return { ...t[i] }; return { ...t[0] }; };
  L.vaga = (n, os, sobe) => { poe(os || []); const r = anda([], sobe ? () => 4 : null, L.x + n); if (r.s.morto) return false; L.plano.push(...r.plano); L.x += n; L.s = r.s; L.fotos = [...L.fotos.slice(-12), ...r.fotos]; return true; };
  L.frase = (fr, d, bpm) => {
    const x = L.x, vel = L.s.vel, casas = (ms) => ms / 60000 * bpm * vel, aperto = L.s.modo === 'sapo' ? 0.72 : 1, tol = casas(TOL(d) * aperto), cedo = casas(CEDO(d)), n0 = F.objs.length, np = F.portais.length, ate = x + fr.n, plano = fr.plano.map(([a, b]) => [a + x, b + x]), alvo = fr.alvo && ((c) => fr.alvo(c - x));
    const casa = (os) => os.map((o) => ({ ...o, x: o.x + x })), falha = (m) => { tira(n0, np, x, ate); L.motivo = m; return false; };
    const variantes = (pl) => { const v = []; pl.forEach(([a, b], i) => { const muda = (e, g) => v.push([a + Math.min(0, e), b + 3.2 * vel, pl.map((p, k) => (k === i ? [a + e, Math.max(a + e + 0.12, b + g)] : p))]); muda(-cedo, -cedo); muda(tol, tol); if (b - a > 1) { muda(0, -tol * 0.8); muda(0, tol * 0.8); } }); return v; };
    if (fr.envelope) { const lo = Array(fr.n).fill(9), hi = Array(fr.n).fill(-1), usa = Array(fr.n).fill(0), marca = (s) => { for (let c = Math.floor(s.cx - x - 1.4); c <= s.cx - x + 0.4; c++) if (c >= 0 && c < fr.n && s.cx - x - c > -0.4 && s.cx - x - c < 1.4) { if (s.y < lo[c]) lo[c] = s.y; if (s.y > hi[c]) hi[c] = s.y; if (fr.trilhos) usa[c] |= 1 << s.tri; } };
      const nada = anda(plano, null, ate); for (const [de, , pl] of [[x, 0, plano], ...variantes(plano)]) { const s = foto(de, nada.fotos), k = { i: 0 }; while (s.cx < ate && !s.morto) { Fi.passo(F, s, solta(pl, k, s)); marca(s); } if (s.morto) return falha('envelope'); }
      for (let c = 0; c < fr.n; c++) if (lo[c] > hi[c]) { lo[c] = 0; hi[c] = 8; usa[c] = 7; } fr = { ...fr, objs: fr.envelope(lo, hi, usa) }; if (!fr.objs.length) return falha('vazia'); }
    poe(casa(fr.objs)); const r = anda(plano, alvo, ate), s = r.s; if (s.morto) return falha('plano ' + s.modo + ' ' + (s.cx - x).toFixed(1));
    if (['pandeiro', 'sapo', 'boi', 'perna', 'piao', 'prisma'].includes(s.modo) && (!s.chao || (s.g > 0 ? s.y > 0.01 : s.y < ALTO - 1.01) || s.g !== L.s.g)) return falha('fim torto ' + s.modo);
    if (alvo) for (const [e, t] of [[0.55, 0], [-0.55, 0], [0, 3 + Math.round((11 - d) * 0.5)]]) { const q = { ...L.s }, m = novaMira(); while (!q.morto && q.cx < ate) Fi.passo(F, q, mira(q, alvo, m, e, t)); if (q.morto) return falha('mira'); }
    else for (const [de, fim, pl] of variantes(plano)) { const q = foto(de - 0.1, r.fotos), k = { i: 0 }, alto = Math.min(ate, fim); while (!q.morto && q.cx < alto) Fi.passo(F, q, solta(pl, k, q)); if (q.morto) return falha('folga ' + s.modo + ' ' + (fr.nome || '')); }
    L.plano.push(...r.plano); L.x = ate; L.s = s; L.fotos = [...L.fotos.slice(-12), ...r.fotos]; L.rastro = r.rastro; L.motivo = ''; return true;
  };
  L.poe = poe; return L;
}
// estrela no caminho do plano, mais alta ou mais baixa que ele, sem encostar em peça
function estrela(L, R, d, x0) {
  const F = L.F, r = L.rastro, cand = []; for (let i = 0; i < r.length; i += 3) { const c = Math.floor(r[i]), dx = r[i] - c; if (dx < 0.42 || dx > 0.58 || c < x0 + 3 || c > L.x - 5) continue;
    for (const y of [Math.round(r[i + 1]) + 1, Math.round(r[i + 1]), Math.round(r[i + 1]) - 1]) { const dy = Math.abs(r[i + 1] - y); if (y < 1 || y > 7 || dy > 0.95 || (L.s.modo === 'pandeiro' && r[i + 1] > 0.6 && r[i + 1] < 1.5)) continue;
      let ok = true; for (let k = c - 1; k <= c + 1; k++) for (const j of F.cols[k] || []) { const o = F.objs[j]; if (Math.abs(o.x - c) <= 1 && Math.abs(o.y - y) < (TIPOS[o.t].grupo === 'perigo' ? 2 : 1) || TIPOS[o.t].anda && Math.abs(o.x - c) < 2) ok = false; }
      if (ok) cand.push([dy + Math.abs(r[i + 1] - (L.s.g > 0 ? 0 : 8)) * 0.25 + R() * 0.3, c, y]); } }
  if (!cand.length) return false; cand.sort((a, b) => b[0] - a[0]); const [, c, y] = cand[0]; L.poe([peca('estrela', c, y)]); return true;
}

// ---------- capa do folheto: nome, verso, música e paisagem ----------
const BPM = [122, 126, 128, 134, 132, 148, 138, 118, 126, 138, 124, 150, 132, 126, 146, 138, 152, 136, 142, 142, 142, 134, 152, 128, 136, 144, 150];
const NOMEF = ['Órbita', 'Aurora', 'Cometa', 'Nebulosa', 'Planeta', 'Farol', 'Jardim', 'Eclipse'], NOMEG = ['de Vidro', 'do Avesso', 'de Seda', 'sem Peso', 'de Coral', 'Dançante', 'de Lá Longe', 'da Meia-Noite'];
const LUGAR = [[0, 11, 1], [1, 0, 9], [2, 9, 15], [3, 13, 0], [4, 12, 8], [6, 10, 14], [5, 8, 4], [6, 2, 10], [2, 0, 11], [5, 4, 11], [13, 8, 1], [3, 0, 7], [14, 11, 7], [6, 2, 11], [10, 14, 6], [2, 10, 6], [11, 14, 5], [6, 10, 7], [6, 10, 0], [10, 0, 14], [5, 11, 12], [12, 4, 2], [15, 7, 10]];
const QUEM = ['O Bode', 'A Onça', 'O Tatu', 'A Cotia', 'O Jegue', 'A Arara', 'O Sabiá', 'A Preguiça', 'O Jacaré', 'A Capivara', 'O Teiú', 'A Garça', 'O Vaga-Lume', 'A Saúva', 'O Tamanduá', 'A Jiboia', 'O Quati', 'A Coruja', 'O Galo', 'A Tartaruga', 'O Caranguejo', 'A Rendeira', 'O Sanfoneiro', 'A Rezadeira', 'O Vaqueiro', 'A Lavadeira', 'O Pescador', 'A Benzedeira'];
const FEZ = ['que Engoliu a Lua', 'que Dançou com o Vento', 'que Comprou o Sertão', 'que Vendeu o Mar', 'que Enganou a Chuva', 'que Perdeu o Compasso', 'que Casou com a Noite', 'que Laçou um Trovão', 'que Acordou o Rio', 'que Costurou o Céu', 'que Correu do Eco', 'que Pintou a Madrugada', 'que Adoçou a Maré', 'que Penteou a Serra', 'que Guardou o Domingo', 'que Emprestou a Sombra', 'que Apostou com o Sol', 'que Ninou o Mandacaru', 'que Assobiou para o Tempo', 'que Achou a Festa', 'que Desafiou a Zabumba', 'que Pescou uma Estrela', 'que Subiu no Arco-Íris', 'que Contou até Mil'];
const RIMA = [ // [começo], [fim]: qualquer começo rima com qualquer fim da mesma linha
  [[['Passou correndo na feira', 'sem ter os pés no chão;'], ['O povo todo na praça', 'batendo palma de mão;'], ['Quem viu contou para outro', 'na porta do casarão;'], ['Saiu no raiar do dia', 'com um pandeiro na mão;'], ['Foi numa noite de lua', 'no tempo do São João;'], ['Do alto daquela serra', 'desceu fazendo canção;']],
    [['quem acertar o compasso', 'ganha o meu coração.'], ['e até o sapo do brejo', 'quis entrar no baião.'], ['só não caiu da ladeira', 'quem ouviu o violão.'], ['quem duvidar da história', 'que preste mais atenção.'], ['e cada pulo no tempo', 'vale por um foguetão.'], ['o resto o poeta conta', 'na próxima ocasião.']]],
  [[['Mandou avisar de longe', 'que a festa ia começar;'], ['Vestiu a roupa mais nova', 'e foi correndo dançar;'], ['Disse que em toda essa terra', 'ninguém sabia pular;'], ['Bateu na porta da noite', 'pedindo para brincar;'], ['Fez uma aposta danada', 'com as ondas lá do mar;']],
    [['quem tem o ritmo no peito', 'não tem hora de parar.'], ['e o mandacaru da estrada', 'saiu para espiar.'], ['tropeçou, riu e de novo', 'voltou para o seu lugar.'], ['a sanfona deu um nó', 'que ninguém quis desatar.'], ['e quem errou o caminho', 'pode de novo tentar.']]],
];
function capa(R, d) { const lento = BPM.slice(0, 23).map((b, i) => [b, i]).filter(([b]) => (d <= 3 ? b <= 120 : d <= 6 ? b >= 110 && b <= 134 : b >= 118)).map((x) => x[1]), musica = R.um(lento), r = R.um(RIMA), [papel, outro] = (() => { const l = LUGAR[musica].slice(), a = l.splice(R.i(0, 2), 1)[0]; return [a, R.um(l)]; })();
  return { nome: R.um(QUEM) + ' ' + R.um(FEZ), musica, bpm: BPM[musica], papel, outro, verso: [...R.um(r[0]), ...R.um(r[1])] }; }

// semente, dificuldade de 1 a 10 e tamanho em batidas. op.sobe: a dificuldade vai de dif até op.sobe; op.semEstrela
function fase(semente, dif, batidas, op) {
  op = op || {}; dif = Math.max(1, Math.min(10, dif)); for (let volta = 0; volta < 6; volta++) { const f = tenta(semente + (volta ? '/' + volta : ''), dif, Math.max(24, batidas || 96), op); if (f) { f.voltas = volta; return f; } } return null;
}
function tenta(semente, dif, batidas, op) {
  const R = sorteio(semente), C = capa(R, op.sobe ? Math.min(6, dif + 3) : dif), L = Costura(), efeitos = [], usadas = new Set(), formas = []; let bat = 0, forma = 'pandeiro', inv = false, vel = V0, antes = '', frases = 0, falhas = 0, cenaJa = false, est = 0;
  const LF = op.futuro ? { pandeiro: FORMAS.pandeiro, pipa: FORMAS.pipa, ...NOVAS } : FORMAS; if (op.futuro) { C.papel = 16 + R.i(0, 3); C.outro = 16 + (C.papel - 15 + R.i(0, 2)) % 4; C.musica = 23 + R.i(0, 3); C.bpm = BPM[C.musica]; C.nome = R.um(NOMEF) + ' ' + R.um(NOMEG); C.verso = ['Uma estrela mandou carta', 'escrita em luz e canção:', 'quem pular no tempo certo', 'ganha a constelação.']; }
  const dAgora = () => (op.sobe ? Math.min(op.sobe, dif + (op.sobe - dif) * Math.pow(bat / batidas, 0.8)) : Math.max(1, dif - (bat < 12 ? 1 : 0) + (bat > batidas * 0.7 && dif > 3 && dif < 10 ? 0.5 : 0))), nota = [];
  L.vaga(dif < 4 ? 12 : 8); bat = dif < 4 ? 3 : 2; if (bat % 2) { L.vaga(4); bat++; }
  const total = batidas - 2;
  while (bat < total - 6) {
    const d = Math.round(dAgora()), livres = Object.keys(LF).filter((f) => LF[f][1] <= d && f !== forma), faltam = livres.filter((f) => !formas.includes(f)); let nova = forma, ninv = false, nvel = V0;
    if (frases || R.sim(0.4)) { const l = faltam.length && R.sim(0.8) ? faltam : livres; let p = R() * l.reduce((a, f) => a + LF[f][2], 0); nova = l[l.length - 1]; for (const f of l) if ((p -= LF[f][2]) < 0) { nova = f; break; } if (forma !== 'pandeiro' && R.sim(0.25)) nova = 'pandeiro'; }
    if (d >= 4 && ['pandeiro', 'sapo', 'boi'].includes(nova) && !inv && frases && R.sim(0.3)) ninv = true; if (d >= 6 && !ninv && ['pandeiro', 'boi'].includes(nova) && R.sim(0.35)) nvel = 5;
    const ps = [], p = (id, dx) => ps.push(peca(id, L.x + dx, 4)); // passagem: 2 batidas de respiro com os portais
    if (nova !== forma) p(LF[nova][0], 2); if (ninv !== inv || forma === 'piao') { if (ninv) p('gVira', 3); else if (inv || forma === 'piao') p('gNormal', 3); }
    if (ps.length) { const voa = nova === 'pipa' || nova === 'peteca'; if (!L.vaga(voa ? 16 : 8, ps, voa)) return null; bat += voa ? 4 : 2; }
    if (nvel !== V0) { L.poe([peca('vRapido', L.x, 6)]); L.vaga(10); bat += 2; }
    if (!cenaJa && bat > batidas * 0.42 && !op.sobe) { efeitos.push([L.x, 'cen' + C.outro]); cenaJa = true; } if (op.sobe && frases && formas.length % 3 === 2 && ps.length) efeitos.push([L.x, 'cen' + (op.futuro ? R.i(16, 19) : R.i(0, 15))]);
    forma = nova; inv = ninv; vel = nvel; formas.push(forma); const quantas = op.sobe ? R.i(1, 2) : nvel !== V0 ? 1 : R.i(1, batidas > 80 ? 2 : 1) + (forma === 'pandeiro' && batidas > 100 ? 1 : 0); let fez = 0;
    for (let k = 0; k < quantas && bat < total - 6; k++) { let ok = false; for (let t = 0; t < 14 && !ok; t++) { const dd = Math.max(1, Math.round(dAgora()) - (t > 7 ? t - 7 : 0)); let fr = escolhe(R, forma, Math.max(LF[forma][1], dd), vel, inv, L.s); if (!fr) continue; const marca = forma + inv + JSON.stringify(fr.plano) + fr.objs.length + (fr.objs[0] ? fr.objs[0].t + '.' + fr.objs[0].y : '') + (fr.alvo ? fr.alvo(8) + fr.alvo(22) : ''); if (usadas.has(marca) && t < 9) continue;
        if (bat % 4) fr = { ...fr, objs: fr.objs.map((o) => (TIPOS[o.t].anda && TIPOS[o.t].anda[1] === 4 ? { ...o, f: 1 - o.f } : o)) }; if (inv) fr = avesso(fr); const x0 = L.x;
        ok = L.frase(fr, dd, C.bpm); if (ok) { usadas.add(marca); nota.push([x0, forma, dd]); bat += 8; frases++; fez++; if (!op.sobe && est < 3 && bat >= batidas * [0.2, 0.45, 0.72][est] && estrela(L, R, dd, x0)) est++; } else { falhas++; (Gera.motivos[L.motivo] = (Gera.motivos[L.motivo] || 0) + 1); } }
      if (!ok) break; }
    if (vel !== V0) { L.poe([peca('vNormal', L.x, 6)]); L.vaga(8); bat += 2; vel = V0; } if (!fez && ++antes > 9) return null; if (!fez) antes = +antes || 1;
  }
  if (!op.sobe && est < 3) return null;
  const clima = R.um(['', '', 'cConfete', 'cChuva', 'cVagalume']), objs = L.F.objs.slice(); if (clima) efeitos.push([Math.floor(L.x * (cenaJa ? 0.44 : 0.1)), clima]); if (clima && R.sim(0.5)) efeitos.push([Math.floor(L.x * 0.8), 'cLimpo']);
  for (const [x, id] of efeitos) objs.push(peca(id, x, 8)); objs.push(peca('flor', L.x + 2, 0)); // a florzinha marca o fim
  enfeita(objs, L.x, R); const F = Fi.monta(objs), s = segue(F, L.plano); if (!s.fim || (!op.sobe && s.est !== 7)) return null;
  const f3 = (v) => Math.round(v * 1000) / 1000, plano = L.plano.map(([a, b]) => [f3(a), f3(b)]);
  return { vol: 9, nome: C.nome, musica: C.musica, bpm: C.bpm, papel: C.papel, verso: C.verso, dif, objs, plano, toques: [], segura: plano.map(([a, b]) => [a, b + 0.1]), efeitos, formas: [...new Set(formas)], trechos: nota, falhas, batidas: Math.round(Fi.batidaDe(F, F.fim)), semente: String(semente) };
}
function enfeita(objs, fim, R) { const oc = new Set(objs.map((o) => o.x)), l = ['coqueiro', 'flor', 'casa', 'flor', 'passaro', 'barraca', 'palmeira', 'bandeira', 'balao', 'igreja']; for (let x = 3; x < fim - 2; x += 3 + R.i(0, 5)) { const id = R.um(l); if (oc.has(x - 1) || oc.has(x) || oc.has(x + 1)) continue; objs.push(peca(id, x, id === 'passaro' || id === 'balao' ? 5 : id === 'bandeira' ? 6 : 0)); } }
// quanto cada toque pode adiantar e atrasar: [casa, antes, depois] em milésimos (para os testes)
function janelas(f, lim) { // olha até 6 batidas depois do toque: dali em diante o caminho volta a ser o mesmo
  const F = Fi.monta(f.objs), casas = (ms) => ms / 60000 * f.bpm * V0, r = [], s = Fi.nasce(F, 0), k = { i: 0 }, fotos = []; lim = lim || 200; while (!s.morto && !s.fim) { if (s.n % 32 === 0) fotos.push({ ...s }); Fi.passo(F, s, solta(f.plano, k, s)); }
  f.plano.forEach(([a, b], i) => { let q = fotos.length - 1; while (q > 0 && fotos[q].cx > a - casas(lim) - 0.2) q--; const ok = (ms) => !segue(F, f.plano.map((p, n) => (n === i ? [a + casas(ms), b + casas(ms)] : p)), { ...fotos[q] }, b + casas(lim) + 24).morto; let m = 0, M = 0; while (m < lim && ok(-m - 10)) m += 10; while (M < lim && ok(M + 10)) M += 10; r.push([a, m, M]); }); return r; }
const Gera = { NOVAS, FORMAS, estrela, Costura, escolhe, avesso, fase, segue, janelas, sorteio, capa, TOL, PRONTAS, motivos: {} };
if (typeof module !== 'undefined') module.exports = Gera; raiz.Gera = Gera;
})(typeof self !== 'undefined' ? self : this);
