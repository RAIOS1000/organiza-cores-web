// Falta de Craque: a bola segue o traço do dedo. O goleiro lê só o começo da curva.
// Medidas em "unidades de mundo": na profundidade da bola (s = 1) uma unidade vale um pixel.
(function () {
'use strict';
const { W, clamp, lerp, rnd, som, treme, fx, escreve, sprite, poe, sorteio, degrade, luz, calmo } = K;
const TAU = Math.PI * 2, CASA = '#6d3be0', CASA2 = '#ffd23e';
let noAlvo = 0, serie = 0, fase, gols, erros, pontos, seguida, t, traco, voo, gol, bola, barreira, alvo, goleiro, craque, espera, msg, torc, vento, prazo, resta, manha, J = null; // manha: para que lado o goleiro já espera o seu chute (de -1 a 1)
const hor = () => K.H * .26, bolaY = () => K.H - 118, CAM = () => bolaY() - hor();
const esc = y => (y - hor()) / CAM();
const chaoDe = s => hor() + CAM() * s;          // chão na profundidade s
const telaY = (h, s) => hor() + (CAM() - h) * s; // altura h na profundidade s

// ---------- regras ----------
function novo() { noAlvo = serie = 0; fase = 0; gols = erros = pontos = seguida = 0; t = 0; torc = 0; manha = 0; monta(); }
function monta() {
  const d = fase ? Math.min(1, (fase + 2) / 11) : 0, y = K.H * lerp(.44, .41, d), s = esc(y); gol = { y, s, x: W / 2 + (fase > 1 ? rnd(-22, 22) : 0), w: 930 * s, h: 365 * s, sf: s * .86 };
  bola = { x: fase < 1 ? W / 2 : rnd(.24, .76) * W, y: bolaY() }; traco = []; voo = null; espera = 0; msg = null;
  const n = fase < 1 ? 0 : Math.min(5, 2 + Math.floor(fase / 2)), by = lerp(bola.y, y, .56), bs = esc(by), pw = 58 * bs, cx = lerp(bola.x, gol.x + rnd(-40, 40), .56);
  barreira = { y: by, s: bs, pw, h: 215 * bs, pula: fase > 5 ? 46 * bs : fase > 2 ? 24 * bs : 0, anda: fase > 4 ? Math.min(30, 12 + fase * 2) * bs : 0, j: Array.from({ length: n }, (_, i) => cx + (i - (n - 1) / 2) * pw), q: Array.from({ length: n }, (_, i) => (i + fase) % 5), alt: 0 }; barreira.j0 = barreira.j.slice();
  // o vento empurra a bola no fim do caminho; o juiz apita se demorar
  const fv = fase < 2 ? 0 : Math.min(3, 1 + (Math.random() * (1 + fase / 3) | 0)); vento = { n: fv, lado: Math.random() < .5 ? -1 : 1 }; vento.x = vento.lado * fv * 13; prazo = resta = fase < 4 ? 0 : Math.max(4.5, 8.5 - (fase - 4) * .45);
  const lados = [[-.39, .75], [.39, .75], [-.4, .27], [.4, .27], [.38, .5], [-.38, .5]], a = lados[Math.random() * lados.length | 0]; alvo = { x: gol.x + a[0] * gol.w, y: gol.y - a[1] * gol.h, r: lerp(100, 72, d) * s, move: fase > 5 ? 1 : 0, bx: gol.x + a[0] * gol.w };
  const f = clamp((fase - 9) / 12, 0, 1); goleiro = { x: gol.x, dx: 0, vel: gol.w * lerp(.3, .8, d) * (1 + .2 * f), reac: lerp(.4, .25, d) - .03 * f, le: lerp(.4, .85, d), estica: lerp(.6, .97, Math.min(1, d * 1.6)), corrige: Math.min(1, lerp(.55, .86, d) * rnd(.6 + .1 * f, 1.15)), vira: lerp(.74, .62, d), teto: lerp(128, 168, d), ang: 0, pulo: 0, alt: 84, caido: 0 };
  const meio = Math.abs(bola.x - W / 2) < 30, lado = (meio ? alvo.x < bola.x : bola.x < W / 2) ? 1 : -1; /* longe do caminho da bola */ craque = { lado, x: clamp(bola.x + lado * 96, 22, W - 22), perto: 0, chute: 0, festa: 0 };
  redeParada = null;
}
function chuta(dur) {
  // traço: tira o começo parado, alisa e mede
  let p = [[bola.x, bola.y]]; for (const q of traco) { const u = p[p.length - 1]; if (Math.hypot(q[0] - u[0], q[1] - u[1]) > 5) p.push(q); }
  const f = p[p.length - 1]; if (p.length < 3 || bola.y - f[1] < 120) { traco = []; msg = ['Puxe até o gol', '#fff']; espera = 0; return; }
  for (let k = 0; k < 3; k++) p = p.map((q, i) => i && i < p.length - 1 ? [(p[i - 1][0] + q[0] * 2 + p[i + 1][0]) / 4, (p[i - 1][1] + q[1] * 2 + p[i + 1][1]) / 4] : q);
  // passou do gol: continua; parou antes: segue na mesma direção até o gol
  const topo = gol.y - gol.h * 1.5; if (f[1] > gol.y - 2) { const a = p[Math.max(0, p.length - 5)], dy = f[1] - a[1]; if (dy >= -2) { traco = []; msg = ['Puxe até o gol', '#fff']; espera = 0; return; } const k = (gol.y - gol.h * .3 - f[1]) / dy; p.push([f[0] + (f[0] - a[0]) * k, gol.y - gol.h * .3]); }
  const ult = p[p.length - 1]; if (ult[1] < topo) ult[1] = topo;
  const ac = [0]; for (let i = 1; i < p.length; i++) ac.push(ac[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
  const forca = clamp(ac[ac.length - 1] / Math.max(.12, dur) / 1500, 0, 1); voo = { p, ac, tot: ac[ac.length - 1], q: 0, dur: lerp(1.25, .66, forca), forca, rot: 0, rastro: [], idade: 0 };
  const erro = Math.max(0, forca - .72) * 54; if (erro) { const ex = rnd(-erro, erro), ey = rnd(-erro, erro) * .6; p.forEach((q, i) => { const k = (ac[i] / voo.tot) ** 2; q[0] += ex * k; q[1] += ey * k; }); }
  if (vento.x) p.forEach((q, i) => { q[0] += vento.x * (ac[i] / voo.tot) ** 2; });
  const c0 = em(.12), c1 = em(.4), k = (gol.y - c0[1]) / Math.min(-1, c1[1] - c0[1]); voo.le = c0[0] + (c1[0] - c0[0]) * Math.min(k, 3);
  voo.leH = lerp(150, clamp((gol.y - em(1)[1]) / gol.s, 20, 340), goleiro.le);
  craque.chute = .001; som.baque(); som.chia(1800, .12, .3); treme(25); fx.solta(bola.x, bola.y + 14, 14, ['#7fd05c', '#3c8a34', '#2a6a2a'], 150); fx.treme(3 + forca * 4); barreira.alt = 0;
}
function em(u) { const d = u * voo.tot; let i = 1; while (i < voo.ac.length - 1 && voo.ac[i] < d) i++; const a = voo.ac[i - 1], b = voo.ac[i], k = b > a ? clamp((d - a) / (b - a), 0, 1) : 1; return [lerp(voo.p[i - 1][0], voo.p[i][0], k), lerp(voo.p[i - 1][1], voo.p[i][1], k)]; }
// profundidade: tempo constante em 3D vira escala na tela
const escala = q => 1 / (1 + (1 / gol.s - 1) * q);
function posBola() { const s = escala(voo.q), u = clamp((bola.y - chaoDe(s)) / (bola.y - gol.y), 0, 1), [x, y] = em(u); return { x, y: Math.min(y, chaoDe(s)), s, chao: chaoDe(s) }; }
const raio = s => Math.max(5.5, 19 * s);
// A pose vale para o desenho e para a defesa: a bola só para onde existe luva ou corpo.
function poseGoleiro() {
  const g = goleiro, A = g.ang, E = g.pulo, D = clamp(Math.abs(A) / .9, 0, 1), sd = Math.sign(A) || 1, ux = Math.sin(A), uy = -Math.cos(A), vx = -uy, vy = ux, res = voo || calmo ? 0 : Math.sin(t * 3.2) * 2;
  const q = [0, -g.alt + res], P = (o, u, v) => [o[0] + ux * u + vx * v, o[1] + uy * u + vy * v], m = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)], o = P(q, 62, 0), no = Math.min(0, 88 - g.alt), chao = p => [p[0], Math.min(p[1], -4)];
  return { q, o, ca: P(o, 31, D * -sd * 3), inc: A * .8,
    cot: [-1, 1].map(i => chao(m(P(o, -26, i * 44), P(o, 34, i * 21), E))), mao: [-1, 1].map(i => chao(m(P(o, -6 + res, i * 62), P(o, 76, i * 14), E))),
    joe: [-1, 1].map(i => chao(m([i * 25, -43 + no], P(q, i === sd ? -22 : -44, i === sd ? i * 26 : i * 10), D))), pe: [-1, 1].map(i => chao(m([i * 27, no], P(q, i === sd ? -58 : -88, i === sd ? i * 16 : i * 14), D))) };
}
const KG = () => gol.s * 1.1;
function defende(x, y) {
  const k = KG(), p = poseGoleiro(), X = (x - goleiro.x) / k, Y = (y - gol.y) / k, R = raio(gol.s) / k * .85, meio = [(p.mao[0][0] + p.mao[1][0]) / 2, (p.mao[0][1] + p.mao[1][1]) / 2];
  const seg = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], u = clamp(((X - a[0]) * dx + (Y - a[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1); return Math.hypot(X - a[0] - dx * u, Y - a[1] - dy * u); };
  if (Math.min(seg(p.mao[0], p.mao[1]), seg(p.mao[0], p.mao[0]), seg(p.mao[1], p.mao[1])) < 17 + R) { goleiro.pega = goleiro.pulo > .6; return 1; }
  return seg(p.o, meio) < 13 + R || seg(p.q, p.o) < 25 + R || seg(p.ca, p.ca) < 25 + R || p.pe.some((f, i) => seg(p.q, p.joe[i]) < 10 + R || seg(p.joe[i], f) < 9 + R);
}
function naBarreira(b) {
  const w = barreira, r = raio(b.s) * .8, pes = w.y - w.alt;
  for (const x of w.j) { const dx = Math.abs(b.x - x), topo = pes - w.h; if (b.y - r > pes) continue; if (b.y > pes - w.h * .76 ? dx < w.pw * .5 + r * .5 : b.y > topo - r * .5 && dx < 22 * w.s + r) return 1; }
  if (w.alt > 8 && b.y > pes && w.j.some(x => Math.abs(b.x - x) < w.pw * .5)) voo.baixo = 1; return 0;
}
function relogio(dt) {
  const a = resta; resta -= dt; if (resta < 3 && Math.ceil(a) !== Math.ceil(resta) && resta > 0) som.nota(880, .06, .1, 'sine'); if (resta > 0) return 0;
  if (traco.length > 2) { chuta((performance.now() - traco.t) / 1000); if (voo) return 1; } // já estava riscando: vale o chute
  traco = []; erros++; seguida = 0; resta = prazo; som.nota(2300, .35, .2, 'square', 2200); som.erro(); treme(60); fx.texto(W / 2, hor() - 50, 'O juiz apitou!', '#ffb3a3', 30); return 1;
}
function passo(dt) {
  t += dt; torc = Math.max(0, torc - dt); if (alvo.move) alvo.x = alvo.bx + Math.sin(t * 1.4) * 22;
  const c = craque; c.perto = clamp(c.perto + (voo || traco.length > 1 ? dt * 6 : -dt * 4), 0, 1); if (c.chute) c.chute = Math.min(1, c.chute + dt * 2.2);
  if (!voo && erros >= 3) return acabou();
  if (!voo) { goleiro.x = gol.x + manha * gol.w * lerp(.1, .2, Math.min(1, fase / 9)) + Math.sin(t * 1.6) * 9; if (barreira.anda) { const o = Math.sin(t * 1.5) * barreira.anda; barreira.j = barreira.j0.map(x => x + o); } if (prazo && relogio(dt)) return; if (msg && (espera += dt) > 1.5) { msg = null; espera = 0; } return; }
  voo.idade += dt;
  if (voo.fim) { espera -= dt; cai(dt); const g = goleiro; if (Math.abs(g.ang) > .45) { g.ang += (Math.sign(g.ang) * 1.5 - g.ang) * dt * 6; g.alt += (24 - g.alt) * dt * 7; } else { g.alt += (84 - g.alt) * dt * 6; if (!g.pega) g.pulo = Math.max(0, g.pulo - dt * 2); } g.caido = Math.min(1, g.caido + dt * 2);
    barreira.alt = Math.max(0, barreira.alt - 160 * barreira.s * dt); if (voo.gol) c.festa = Math.min(1, c.festa + dt * 4);
    if (espera <= 0) { J.vagar(1); if (erros >= 3) return acabou(); monta(); } return; }
  const antes = escala(voo.q); voo.q = Math.min(1, voo.q + dt / voo.dur); voo.rot += dt * (9 + voo.forca * 9); const b = posBola(); voo.b = b; voo.rastro.push([b.x, b.y, b.s]); if (voo.rastro.length > 18) voo.rastro.shift();
  const tq = voo.q * voo.dur, g = goleiro; barreira.alt = barreira.pula * Math.sin(clamp(voo.q / .75, 0, 1) * Math.PI);
  if (tq > g.reac) { // corre, se estica na direção que leu e corrige no fim
    const pre = voo.q > g.vira ? lerp(voo.le, em(1)[0], g.corrige) : voo.le, lx = gol.w / 2 - 8, ax = clamp(pre, gol.x - lx, gol.x + lx), alc = 140 * KG(), falta = ax - g.x, corre = Math.sign(falta) * Math.max(0, Math.abs(falta) - alc * .55), dx = clamp(corre, -g.vel * dt, g.vel * dt); g.x += dx; g.dx = dx / dt;
    const a = Math.asin(clamp(falta / alc, -g.estica, g.estica)); g.pulo = Math.min(1, g.pulo + dt * 3); g.ang += (a - g.ang) * Math.min(1, dt * 6); g.alt += (clamp(voo.leH / 1.1 - Math.cos(g.ang) * 138, 30, g.teto) - g.alt) * Math.min(1, dt * 6); }
  if (antes > barreira.s && b.s <= barreira.s && naBarreira(b)) return acaba('Na barreira!', 0, b, 1);
  if (voo.q > .7 && Math.abs(em(1)[0] - gol.x) < gol.w / 2 && em(1)[1] > gol.y - gol.h) J.vagar(.45);
  if (voo.q >= 1) {
    const x = b.x, y = b.y; manha = clamp(manha * .62 + clamp((x - gol.x) / gol.w * 3, -1, 1) * .5, -1, 1); const gx = Math.abs(x - gol.x), hw = gol.w / 2, tr = 5.6;
    const trave = (Math.abs(gx - hw) < tr && y > gol.y - gol.h - tr) || (Math.abs(y - (gol.y - gol.h)) < tr && gx < hw + tr);
    if (trave) return acaba('Na trave!', 0, b, 2); if (gx > hw || y < gol.y - gol.h) return acaba('Pra fora!', 0, b, 3);
    if (defende(x, y)) return acaba(goleiro.pega ? 'Agarrou!' : 'Defendeu!', 0, b, 4);
    const no = Math.hypot(x - alvo.x, y - alvo.y) < alvo.r + 4, gav = !no && gx > hw * .74 && y < gol.y - gol.h * .7; acaba(no ? 'Na mosca!' : gav ? 'Na gaveta!' : voo.baixo ? 'Por baixo!' : 'Gol!', no ? 3 : gav ? 2 : 1, b);
  }
}
function acabou() { espera = 0; msg = null; J.fim(pontos, `Você fez ${gols} ${gols === 1 ? 'gol' : 'gols'}. Três erros encerram a partida.`); }
function acaba(s, g, b, tipo) {
  // depois do lance a bola segue solta em 3D
  const a = em(.9), z = em(1), dirX = clamp((z[0] - a[0]) / gol.s * 5, -420, 420);
  voo.fim = true; voo.tipo = tipo || 0; voo.cai = { x: b.x, y: b.y, s: b.s, chao: b.chao, X: (b.x - W / 2) / b.s, h: CAM() - (b.y - hor()) / b.s, vX: 0, vh: 0, sa: b.s, vel: 6 }; J.vagar(1); const q = voo.cai;
  if (g) { q.sa = gol.sf; q.vel = 11; q.vX = dirX * .25; voo.gol = g; seguida++; gols++; serie = Math.max(serie, seguida); if (g > 1) noAlvo++; const p = g * 100 * Math.min(5, seguida); pontos += p; torc = 2.2; espera = 1.9; msg = [s, '#ffe14a', '+' + p + (seguida > 1 ? ' (x' + Math.min(5, seguida) + ')' : '')]; fx.solta(b.x, b.y, 22, ['#ffe14a', '#fff', '#b79bff'], 220);
    if (g === 3) voo.mosca = 1; for (let i = 0; i < 6; i++) fx.solta(30 + i * 66, hor() - 50 - (i % 2) * 26, 12, [CASA2, '#fff', '#a27bff', '#ff8fb8'], 120, { g: 70, d: 2.6, r: .8 }); som.festa(); for (let i = 0; i < 5; i++) som.chia(900 + i * 130, .48, .16, i * .16); treme([30, 30, 70]); fx.treme(5); fase++; }
  else { seguida = 0; erros++; espera = 1.45; msg = [s, '#ffb3a3'];
    if (tipo === 1) { q.sa = b.s * 1.16; q.vX = -craque.lado * rnd(50, 170); q.vh = 120; } if (tipo === 2) { q.sa = gol.s * 1.4; q.vX = rnd(-260, 260); q.vh = 60; } if (tipo === 3) { q.sa = .185; q.vel = 3; q.vX = dirX; q.vh = 160; } if (tipo === 4) { q.sa = gol.s * 1.3; q.vX = Math.sign(goleiro.ang) * 240; q.vh = 150; }
    tipo === 2 ? som.nota(880, .5, .3, 'square', 860) : som.baque(); som.erro(); treme(60); fx.treme(4); if (tipo === 2) fx.solta(b.x, b.y, 10, ['#fff', '#cfd6ea'], 150); }
}
function cai(dt) {
  const q = voo.cai; if (!q) return;
  if (voo.tipo === 4 && goleiro.pega) { const p = poseGoleiro(), k = KG(); q.x = goleiro.x + (p.mao[0][0] + p.mao[1][0]) / 2 * k; q.y = gol.y + (p.mao[0][1] + p.mao[1][1]) / 2 * k; q.s = gol.s; q.chao = gol.y; return; }
  q.s += (q.sa - q.s) * Math.min(1, dt * q.vel); voo.rot += dt * 5;
  if (voo.gol && !voo.rede && q.s < gol.sf * 1.04) { voo.rede = .0001; q.vX = 0; voo.imp = [W / 2 + q.X * gol.sf, telaY(q.h, gol.sf)]; som.chia(2600, .3, .22); }
  if (voo.rede) voo.rede += dt;
  if (!voo.gol || voo.rede > .12) { q.vh -= 900 * dt; q.h += q.vh * dt; if (q.h < 0) { q.h = 0; q.vh = q.vh < -90 ? -q.vh * .45 : 0; q.vX *= .8; } } q.X += q.vX * dt;
  q.x = W / 2 + q.X * q.s; q.y = telaY(q.h, q.s); q.chao = chaoDe(q.s);
}

// ---------- gente ----------
const PELE = [['#8d5534', '#6b3d24'], ['#e0ab80', '#bd8259'], ['#5f3823', '#432414'], ['#c68a5c', '#a06a41'], ['#f0c39c', '#cf9871']];
const kit = (camisa, camisaS, det, calcao, calcaoS, meia, meiaS, chut, i, corte, cab) => ({ camisa, camisaS, det, calcao, calcaoS, meia, meiaS, chut, pele: PELE[i][0], peleS: PELE[i][1], corte, cab });
const RIVAL = (i, corte, cab) => kit('#e2404d', '#ab2438', '#fff', '#fff', '#c6cbe0', '#e2404d', '#a02236', '#20243a', i, corte, cab);
const TIME = [RIVAL(0, 'curto', '#1d1310'), RIVAL(1, 'topete', '#d9a441'), RIVAL(2, 'black', '#17100d'), RIVAL(3, 'careca', '#2b1a12'), RIVAL(4, 'faixa', '#6b3a1c')];
const KGOL = Object.assign(kit('#ff8a1f', '#cf5a0c', '#1c2140', '#1c2140', '#10142b', '#ff8a1f', '#cf5a0c', '#f4f6ff', 3, 'curto', '#1d1310'), { luva: 1, longa: 1, num: '1' });
const KCRA = Object.assign(kit('#7a45ee', '#5226b4', CASA2, '#ffffff', '#c9c6e6', '#7a45ee', '#5226b4', '#ffd23e', 0, 'black', '#1b110d'), { num: '10' });
function membro(c, ps, w, cor, sombra) { const f = (dx, lw, k) => { c.strokeStyle = k; c.lineWidth = lw; c.beginPath(); ps.forEach((p, i) => i ? c.lineTo(p[0] + dx, p[1]) : c.moveTo(p[0] + dx, p[1])); c.stroke(); }; f(0, w, sombra); f(-w * .13, w * .7, cor); }
const entre = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
function pessoa(c, p, k) {
  c.lineCap = c.lineJoin = 'round'; const { q, o, ca } = p, a = Math.atan2(o[0] - q[0], q[1] - o[1]), L = Math.hypot(o[0] - q[0], o[1] - q[1]), loc = (O, x, y) => [O[0] + Math.cos(a) * x - Math.sin(a) * y, O[1] + Math.sin(a) * x + Math.cos(a) * y];
  const bracos = () => [0, 1].forEach(i => { const s = i ? 1 : -1, om = loc(o, s * 23, 5), co = p.cot[i], m = p.mao[i]; membro(c, [om, co, m], 11.5, k.longa ? k.camisa : k.pele, k.longa ? k.camisaS : k.peleS); membro(c, [om, entre(om, co, k.longa ? .5 : .62)], 16, k.camisa, k.camisaS); if (!k.longa) { const f = entre(om, co, .7); c.fillStyle = k.det; c.beginPath(); c.arc(f[0], f[1], 6.6, 0, TAU); c.fill(); }
    if (k.luva) { const an = Math.atan2(m[1] - co[1], m[0] - co[0]); c.save(); c.translate(m[0], m[1]); c.rotate(an); c.strokeStyle = '#d7dcec'; c.lineWidth = 7.5; c.beginPath(); for (let j = -1.5; j <= 1.5; j++) { c.moveTo(4, j * 5); c.lineTo(15, j * 6.6); } c.moveTo(0, -s * 6); c.lineTo(8, -s * 15); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.roundRect(-9, -11, 20, 22, 8); c.fill(); c.fillStyle = '#25b6c9'; c.fillRect(-11, -10, 6, 20); c.restore(); } else { c.fillStyle = k.peleS; c.beginPath(); c.arc(m[0], m[1], 8, 0, TAU); c.fill(); c.fillStyle = k.pele; c.beginPath(); c.arc(m[0] - 1.2, m[1] - 1, 6.4, 0, TAU); c.fill(); } });
  [0, 1].forEach(i => { const s = i ? 1 : -1, qu = loc(q, s * 10.5, 2), j = p.joe[i], f = p.pe[i], to = entre(j, f, .84); membro(c, [qu, j], 17, k.pele, k.peleS); membro(c, [j, entre(j, f, .3)], 13.5, k.pele, k.peleS); membro(c, [entre(j, f, .3), to], 14.5, k.meia, k.meiaS); const b1 = entre(j, f, .26); c.fillStyle = k.det; c.beginPath(); c.ellipse(b1[0], b1[1], 7.4, 3.6, Math.atan2(f[1] - j[1], f[0] - j[0]) - 1.57, 0, TAU); c.fill();
    c.save(); c.translate(f[0], f[1]); c.rotate(Math.atan2(f[1] - j[1], f[0] - j[0]) - 1.571); c.fillStyle = 'rgba(8,12,26,.55)'; c.beginPath(); c.roundRect(-10 + s * 2, -3, 20, 6, 3); c.fill(); c.fillStyle = k.chut; c.beginPath(); if (p.costas) c.roundRect(-8.5, -16, 17, 17, 7); else c.ellipse(s * 3, -5.5, 11.5, 7.5, 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,255,255,.28)'; c.beginPath(); c.ellipse(s * 2 - 2, -8.5, 6, 2.4, 0, 0, TAU); c.fill(); c.restore();
    const me = entre(qu, j, .62); membro(c, [qu, me], 24, k.calcao, k.calcaoS); });
  if (p.atras) bracos();
  membro(c, [o, entre(o, ca, .7)], 14, k.peleS, k.peleS);
  c.save(); c.translate(q[0], q[1]); c.rotate(a); const tr = () => { c.beginPath(); c.moveTo(-21, 9); c.quadraticCurveTo(-19, -L * .45, -29, -L + 7); c.quadraticCurveTo(-25, -L - 4, -10, -L - 6); c.quadraticCurveTo(0, -L + (p.costas ? -4 : 5), 10, -L - 6); c.quadraticCurveTo(25, -L - 4, 29, -L + 7); c.quadraticCurveTo(19, -L * .45, 21, 9); c.quadraticCurveTo(0, 14, -21, 9); };
  c.fillStyle = degrade(c, -26, 0, 28, 0, k.camisa, k.camisa, k.camisaS); tr(); c.fill(); if (k === KGOL || k === KCRA) { c.fillStyle = k.det; c.beginPath(); c.moveTo(-28, -L + 10); c.lineTo(-22, -L * .72); c.lineTo(22, -L * .72); c.lineTo(28, -L + 10); c.lineTo(24, -L * .84); c.lineTo(-24, -L * .84); c.fill(); } else { c.fillStyle = 'rgba(255,255,255,.92)'; c.beginPath(); c.moveTo(-28, -L + 10); c.lineTo(-22, -L + 1); c.lineTo(20, -8); c.lineTo(20, 9); c.lineTo(16, 10); c.fill(); }
  c.fillStyle = 'rgba(10,10,40,.16)'; c.beginPath(); c.moveTo(29, -L + 7); c.quadraticCurveTo(19, -L * .45, 21, 9); c.lineTo(9, 11); c.quadraticCurveTo(10, -L * .5, 20, -L); c.fill();
  if (k.num) { c.font = `${p.costas ? 30 : 22}px Bungee,Gabarito,sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.fillText(k.num, 0, -L * .36); } c.restore();
  c.save(); c.translate(ca[0], ca[1]); c.rotate(p.inc || 0); cabeca(c, p, k); c.restore();
  if (!p.atras) bracos();
}
function cabeca(c, p, k) {
  const el = (x, y, a, b, cor, r = 0) => { c.fillStyle = cor; c.beginPath(); c.ellipse(x, y, a, b, r, 0, TAU); c.fill(); }, cab = k.cab;
  if (k.corte === 'black') { el(0, -7, 29, 26, cab); el(-6, -13, 17, 13, 'rgba(255,255,255,.07)'); } if (k.corte === 'faixa') el(0, 2, 24, 25, cab);
  el(-20, 3, 5, 6.5, k.pele); el(20, 3, 5, 6.5, k.peleS); el(0, 0, 20.5, 23.5, k.peleS); el(-1.8, -.6, 18.6, 22.6, k.pele);
  if (p.costas) { el(0, -4, 21.5, 21.5, cab); if (k.corte === 'black') { el(0, -6, 28, 25, cab); el(-8, -13, 14, 10, 'rgba(255,255,255,.08)'); c.strokeStyle = CASA2; c.lineWidth = 5.5; c.beginPath(); c.ellipse(0, -14, 27, 17, 0, .25, Math.PI - .25); c.stroke(); } return; }
  const franja = (y, h) => { c.fillStyle = cab; c.beginPath(); c.moveTo(-21, 1); c.quadraticCurveTo(-24, -h, 0, -h); c.quadraticCurveTo(24, -h, 21, 1); c.quadraticCurveTo(19, y, 8, y); c.quadraticCurveTo(-4, y - 3, -12, y + 1); c.quadraticCurveTo(-18, y + 2, -21, 1); c.fill(); };
  if (k.corte === 'curto') franja(-11, 27); if (k.corte === 'black') franja(-12, 26); if (k.corte === 'topete') { franja(-13, 24); c.fillStyle = cab; c.beginPath(); c.moveTo(-15, -15); c.quadraticCurveTo(-16, -34, 8, -34); c.quadraticCurveTo(20, -30, 17, -14); c.fill(); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-8, -22); c.quadraticCurveTo(-4, -30, 9, -30); c.stroke(); }
  if (k.corte === 'faixa') { franja(-10, 27); c.strokeStyle = '#fff'; c.lineWidth = 5; c.beginPath(); c.moveTo(-20, -8); c.quadraticCurveTo(0, -15, 20, -8); c.stroke(); }
  if (k.corte === 'careca') { c.fillStyle = cab; c.beginPath(); c.moveTo(-19.5, 2); c.quadraticCurveTo(-18, 25, 0, 25); c.quadraticCurveTo(18, 25, 19.5, 2); c.quadraticCurveTo(14, 9, 0, 7); c.quadraticCurveTo(-14, 9, -19.5, 2); c.fill(); el(-7, -14, 6, 3.6, 'rgba(255,255,255,.35)', -.5); }
  const m = p.cara || 'serio', ol = p.olho || [0, 0], gr = m === 'medo' || m === 'grito' ? 1.22 : 1;
  for (const s of [-1, 1]) { el(s * 7.8, -1, 5 * gr, 5.7 * gr, '#fff'); el(s * 7.8 + ol[0] * 1.8, -.4 + ol[1] * 2, 2.7, 3.2, '#15111c'); }
  c.strokeStyle = k.corte === 'careca' ? '#2b1a12' : cab === '#d9a441' ? '#9a6d24' : '#1a1012'; c.lineWidth = 3; c.beginPath(); const sb = m === 'medo' || m === 'triste' ? 3 : m === 'serio' ? -2.5 : 0, ys = m === 'medo' || m === 'grito' ? -11 : -8.5; c.moveTo(-13, ys + sb * .6); c.lineTo(-3.5, ys - sb * .8); c.moveTo(3.5, ys - sb * .8); c.lineTo(13, ys + sb * .6); c.stroke();
  el(0, 5.4, 3.2, 2.3, k.peleS); const bx = k.corte === 'careca'; c.strokeStyle = '#4a1720'; c.lineWidth = 2.6; c.beginPath();
  if (m === 'grito') { el(0, 13.5, 6, 6.2, '#4a1420'); el(0, 16.5, 3.8, 2.4, '#e2606c'); } else if (m === 'feliz') { c.fillStyle = '#fff'; c.moveTo(-8, 10); c.quadraticCurveTo(0, 20, 8, 10); c.closePath(); c.fill(); c.stroke(); } else if (m === 'medo') { c.fillStyle = '#fff'; c.roundRect(-7, 10.5, 14, 5.6, 2.4); c.fill(); c.stroke(); c.beginPath(); c.lineWidth = 1.2; c.moveTo(-2.6, 11); c.lineTo(-2.6, 16); c.moveTo(2.6, 11); c.lineTo(2.6, 16); c.stroke(); } else { if (bx) { c.strokeStyle = '#d98a86'; } const v = m === 'triste' ? 4 : 0; c.moveTo(-6, 13 + v * .6); c.quadraticCurveTo(0, 13 - v, 6, 13 + v * .6); c.stroke(); }
}
const POSES = {
  espera: i => ({ q: [0, -90], o: [0, -152], ca: [i % 2 ? 2 : -2, -183], inc: i % 2 ? .05 : -.05, cot: [[-31, -116], [31, -116]], mao: [[-6, -88], [6, -86]], joe: [[-13, -46], [13, -46]], pe: [[-14, 0], [14, 0]], cara: ['serio', 'medo', 'serio', 'serio', 'medo'][i], olho: [0, .5] }),
  pula: i => ({ q: [0, -92], o: [0, -156], ca: [0, -187], cot: [[-31, -120], [31, -120]], mao: [[-8, -94], [8, -92]], joe: [[-11, -50], [14, -52]], pe: [[-15, -6], [10, -10]], cara: i % 2 ? 'medo' : 'grito', olho: [0, -.8] }),
  lamenta: i => ({ q: [0, -90], o: [0, -150], ca: [0, -180], inc: i % 2 ? .12 : -.12, cot: [[-39, -176], [39, -176]], mao: [[-16, -200], [16, -200]], joe: [[-13, -46], [13, -46]], pe: [[-14, 0], [14, 0]], cara: 'triste', olho: [0, .8] }),
  vibra: i => ({ q: [0, -90], o: [0, -152], ca: [0, -183], inc: i % 2 ? .1 : -.1, cot: i % 2 ? [[-36, -120], [36, -178]] : [[-36, -178], [36, -120]], mao: i % 2 ? [[-24, -96], [30, -206]] : [[-30, -206], [24, -96]], joe: [[-13, -46], [13, -46]], pe: [[-14, 0], [14, 0]], cara: 'feliz', olho: [0, 0] }),
};
// ---------- arte guardada ----------
let art = {}, redeParada = null, chave = '';
const ADS = ['PASTEL DE VENTO', 'WI-FI DA VIZINHA', 'FIADO SÓ AMANHÃ', 'SOFÁ DA SOGRA', 'BOLETO PERDIDO', 'CHINELO VOADOR'], ADC = [['#ffd23e', '#5b1f9e'], ['#1fb6c9', '#062a3d'], ['#f4f6ff', '#c22b45'], ['#ff7d4d', '#3a0f2a'], ['#53d08a', '#07351f'], ['#a27bff', '#1d0b4d']];
const pS = () => .17, placaY = () => chaoDe(pS()), placaH = 25, fitaY = () => placaY() - placaH - lerpH(78, 96), lerpH = (a, b) => lerp(a, b, clamp((K.H - 610) / 240, 0, 1)), FITA = 20;
function anuncio(c, i, x, y, w, h, tam) { const [f, l] = ADC[i % 6]; c.fillStyle = f; c.fillRect(x, y, w, h); c.fillStyle = 'rgba(255,255,255,.22)'; c.fillRect(x, y, w, h * .3); c.fillStyle = l; c.font = `${tam}px Bungee,Gabarito,sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(ADS[i % 6], x + w / 2, y + h / 2 + 1); }
function fila(sem, u, escuro, acima, par, e) { // uma fileira da torcida, metade das pessoas
  const passoX = u * 1.06, alt = u * 3; return sprite(W + 40, alt, c => { const R = sorteio(sem), n = Math.ceil((W + 40) / passoX) + 1; for (let i = 0; i < n; i++) { const r = [R(), R(), R(), R(), R(), R()]; if (i % 2 !== par || r[5] < .035) continue; const x = i * passoX + (r[0] - .5) * u * .3 + (sem % 2) * passoX / 2, y = u * 1.55 + (r[1] - .5) * u * .24, cor = r[2] < .4 ? '#7446df' : r[2] < .72 ? '#f0c238' : r[2] < .84 ? '#e8e9f5' : r[2] < .9 ? '#d9577f' : r[2] < .95 ? '#3c9ad0' : '#45496e', pele = PELE[r[3] * 5 | 0], cb = ['#1a1210', '#241712', '#3b2114', '#15100f', '#c08a3a'][r[4] * 5 | 0], cabR = u * .33;
      c.lineCap = 'round'; const up = acima && r[0] < .8 || !acima && r[0] < .1; if (up) { c.strokeStyle = pele[0]; c.lineWidth = u * .19; c.beginPath(); const ab = u * (.3 + r[1] * .34); c.moveTo(x - u * .36, y + u * .7); c.lineTo(x - ab - u * .1, y - u * .62); c.moveTo(x + u * .36, y + u * .7); c.lineTo(x + ab + u * .1, y - u * .62); c.stroke(); }
      c.fillStyle = cor; c.beginPath(); c.roundRect(x - u * .48, y + u * .34, u * .96, u * 1.4, u * .32); c.fill(); c.fillStyle = 'rgba(0,0,30,.22)'; c.fillRect(x + u * .16, y + u * .42, u * .3, u * 1.2); if (r[4] > .7) { c.fillStyle = cor === '#f0c238' ? '#5f33c4' : '#f0c238'; c.fillRect(x - u * .48, y + u * .34, u * .96, u * .2); }
      c.fillStyle = pele[1]; c.beginPath(); c.arc(x, y, cabR, 0, TAU); c.fill(); c.fillStyle = pele[0]; c.beginPath(); c.arc(x - u * .04, y, cabR * .88, 0, TAU); c.fill(); c.fillStyle = r[1] < .22 ? (r[2] < .5 ? '#f0c238' : '#7446df') : cb; c.beginPath(); c.arc(x, y - u * .05, cabR * 1.06, Math.PI * .97, Math.PI * 2.03); c.fill(); if (u > 13) { c.fillStyle = '#1a1018'; c.fillRect(x - u * .15, y + u * .02, u * .07, u * .09); c.fillRect(x + u * .08, y + u * .02, u * .07, u * .09); if (acima) { c.beginPath(); c.arc(x, y + u * .17, u * .08, 0, TAU); c.fill(); } } }
    c.globalCompositeOperation = 'source-atop'; c.fillStyle = `rgba(10,12,48,${escuro})`; c.fillRect(0, 0, W + 40, alt); }, e); }
function fazBola(e) { // pentágonos de verdade numa esfera que gira
  const f = (1 + Math.sqrt(5)) / 2, V = []; for (const a of [-1, 1]) for (const b of [-f, f]) V.push([0, a, b], [a, b, 0], [b, 0, a]); const N = V.map(v => { const m = Math.hypot(...v); return v.map(x => x / m); }), r = 21;
  const cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nm = v => { const m = Math.hypot(...v); return v.map(x => x / m); };
  const g = (v, w) => { const k = Math.cos(w), s = Math.sin(w), y = v[1] * k - v[2] * s, z = v[1] * s + v[2] * k, u = .5; return [v[0] * Math.cos(u) - y * Math.sin(u), v[0] * Math.sin(u) + y * Math.cos(u), z]; };
  return Array.from({ length: 24 }, (_, q) => sprite(48, 48, c => { c.translate(24, 24); c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fillStyle = '#fff'; c.fill(); c.save(); c.clip(); const w = q / 24 * TAU; c.lineWidth = 1.5;
    for (const n of N) { const viz = N.filter(m => m !== n && m[0] * n[0] + m[1] * n[1] + m[2] * n[2] > .4), ang = viz.map(m => { const t1 = nm(cr(n, [.31, .52, .79])), t2 = cr(n, t1); return [Math.atan2(m[0] * t2[0] + m[1] * t2[1] + m[2] * t2[2], m[0] * t1[0] + m[1] * t1[1] + m[2] * t1[2]), m]; }).sort((a, b) => a[0] - b[0]).map(x => x[1]), pt = ang.map(m => g(nm([lerp(n[0], m[0], .34), lerp(n[1], m[1], .34), lerp(n[2], m[2], .34)]), w)), ce = g(n, w);
      c.strokeStyle = '#9aa0b8'; ang.forEach((m, i) => { const far = g(nm([lerp(n[0], m[0], .5), lerp(n[1], m[1], .5), lerp(n[2], m[2], .5)]), w); if (pt[i][2] > 0 && far[2] > 0) { c.beginPath(); c.moveTo(pt[i][0] * r, pt[i][1] * r); c.lineTo(far[0] * r, far[1] * r); c.stroke(); } });
      if (ce[2] > -.25) { c.fillStyle = '#23263c'; c.beginPath(); pt.forEach(p => { let [x, y, z] = p; if (z < 0) { const m = Math.hypot(x, y); x /= m; y /= m; } c.lineTo(x * r, y * r); }); c.fill(); } }
    c.restore(); let gr = c.createRadialGradient(-7, -9, 2, 0, 0, r + 1); gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(.35, 'rgba(255,255,255,0)'); gr.addColorStop(.7, 'rgba(20,24,70,.12)'); gr.addColorStop(1, 'rgba(14,16,56,.62)'); c.fillStyle = gr; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); }, e)); }
function fazFundo(e) {
  const H = K.H, h = hor(), py = placaY(), fy = fitaY(), topoA = fy - lerpH(58, 74);
  return sprite(W, H, c => { const R = sorteio(7);
    c.fillStyle = degrade(c, 0, 0, 0, topoA + 30, '#070b24', '#16245c', '#34489a'); c.fillRect(0, 0, W, py); for (let i = 0; i < 46; i++) { c.fillStyle = `rgba(255,255,255,${.2 + R() * .5})`; c.beginPath(); c.arc(R() * W, R() * topoA, .5 + R() * .8, 0, TAU); c.fill(); }
    // arquibancada: dois anéis, degraus, escadas
    c.fillStyle = degrade(c, 0, topoA, 0, py, '#141c4a', '#0d1338'); c.beginPath(); c.moveTo(0, topoA - 8); c.quadraticCurveTo(W / 2, topoA + 12, W, topoA - 8); c.lineTo(W, py); c.lineTo(0, py); c.fill();
    c.fillStyle = 'rgba(120,140,220,.1)'; for (let y = topoA + 10; y < py; y += 11) c.fillRect(0, y, W, 1.4);
    // cobertura com treliça
    c.strokeStyle = '#7f90d4'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(0, topoA - 13); c.quadraticCurveTo(W / 2, topoA + 7, W, topoA - 13); c.stroke(); c.lineWidth = 1; c.strokeStyle = 'rgba(127,144,212,.6)'; c.beginPath(); for (let x = 0; x <= W; x += 15) { const k = 1 - (x / W * 2 - 1) ** 2, y = topoA - 13 + 10 * k; c.moveTo(x, y); c.lineTo(x + 7.5, y + 7); c.lineTo(x + 15, y + .6); } c.stroke();
    // gramado
    const g = degrade(c, 0, py, 0, H, '#2f9a4c', '#2c9449', '#1f7a3c', '#17632f'); c.fillStyle = g; c.fillRect(0, py, W, H - py);
    const z = s => 1 / s, cam = i => 1 / (z(pS()) - i * .36); for (let i = 0; i < 15; i++) { const a = cam(i), b = cam(i + 1); if (!(a > 0)) break; const y0 = chaoDe(a), y1 = b > 0 ? chaoDe(b) : H; if (i % 2) { c.fillStyle = 'rgba(190,255,140,.13)'; c.fillRect(0, y0, W, Math.min(H, y1) - y0); } if (y1 >= H || !(b > 0)) break; }
    c.fillStyle = 'rgba(0,50,20,.1)'; for (let i = -9; i < 9; i += 2) { c.beginPath(); const a = pS(), b = 1.35; c.moveTo(W / 2 + i * 130 * a, chaoDe(a)); c.lineTo(W / 2 + (i + 1) * 130 * a, chaoDe(a)); c.lineTo(W / 2 + (i + 1) * 130 * b, chaoDe(b)); c.lineTo(W / 2 + i * 130 * b, chaoDe(b)); c.fill(); }
    // tufos: maiores perto de quem joga
    for (let i = 0; i < 5200; i++) { const s = pS() + .02 + Math.pow(R(), .8) * 1.12, y = chaoDe(s); if (y > H + 6) continue; const x = R() * W, a = 9 * s; c.strokeStyle = R() < .5 ? 'rgba(12,70,34,.26)' : 'rgba(170,240,120,.2)'; c.lineWidth = Math.max(.5, 1.5 * s); c.beginPath(); c.moveTo(x, y); c.lineTo(x + (R() - .5) * a * .7, y - a * (.5 + R() * .6)); c.stroke(); }
    for (let i = 0; i < 16; i++) { const s = .45 + R() * .7, x = R() * W, y = chaoDe(s); c.fillStyle = 'rgba(96,74,36,.16)'; c.beginPath(); c.ellipse(x, y, 16 * s, 4 * s, 0, 0, TAU); c.fill(); }
    // luz dos refletores no chão e cantos mais escuros
    let l = c.createRadialGradient(W / 2, 0, 0, W / 2, 0, 230); l.addColorStop(0, 'rgba(240,255,200,.3)'); l.addColorStop(1, 'rgba(240,255,200,0)'); c.save(); c.translate(0, chaoDe(.33)); c.scale(1, .42); c.fillStyle = l; c.fillRect(0, -140, W, 400); c.restore();
    c.fillStyle = degrade(c, 0, py, 0, py + 26, 'rgba(4,20,20,.5)', 'rgba(4,20,20,0)'); c.fillRect(0, py, W, 26); l = c.createRadialGradient(W / 2, H * .52, H * .3, W / 2, H * .52, H * .66); l.addColorStop(0, 'rgba(4,16,30,0)'); l.addColorStop(1, 'rgba(4,16,30,.55)'); c.fillStyle = l; c.fillRect(0, py, W, H - py); }, e);
}
let topoLivre = 58;
function arruma() {
  const bt = document.querySelector('#hud .ic'), pr = document.querySelector('#palco').getBoundingClientRect(); if (bt && pr.width) topoLivre = (bt.getBoundingClientRect().bottom - pr.top) * W / pr.width;
  const cv = document.querySelector('#palco canvas'), e = clamp(cv.width / W, 1, 2.4), k2 = K.H + '|' + e + '|' + fontes; if (k2 === chave) return 0; chave = k2;
  const fy = fitaY(), py = placaY(), A = art = { e, fundo: fazFundo(e), filas: [] }; let sem = 11;
  const anel = (y0, y1, u, esc0, esc1) => { const pas = u * .86, n = Math.max(2, Math.round((y1 - y0) / pas)); for (let i = 0; i < n; i++) { const y = lerp(y0, y1, i / (n - 1)), es = lerp(esc0, esc1, i / (n - 1)); sem++; A.filas.push({ y: y - u * 1.55, fase: sem * 1.7, p: [0, 1].map(p => [fila(sem, u, es, 0, p, e), fila(sem, u, es, 1, p, e)]) }); } };
  anel(fy - lerpH(50, 66), fy - 6, 11.5, .52, .36); A.corte = A.filas.length; anel(fy + FITA + 11, py - placaH - 7, 14.5, .34, .2);
  const lar = 176; A.fita = sprite(lar * 6, FITA, c => { for (let i = 0; i < 6; i++) { c.fillStyle = '#0b0f2b'; c.fillRect(i * lar, 0, lar, FITA); c.fillStyle = ADC[(i * 5 + 1) % 6][0]; c.font = '14px Bungee,Gabarito,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(ADS[(i * 5 + 1) % 6], i * lar + lar / 2, FITA / 2 + 1); c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.arc(i * lar + 3, FITA / 2, 2, 0, TAU); c.fill(); } }, e);
  A.placas = sprite(W, placaH + 4, c => { const w = 176; [0, 1].forEach(i => { const x = i ? W / 2 + w / 2 : 0; c.fillStyle = i ? '#1fb6c9' : '#e2404d'; c.fillRect(x, 0, W / 2 - w / 2, placaH); c.fillStyle = 'rgba(255,255,255,.8)'; for (let j = -1; j < 6; j++) { c.beginPath(); c.moveTo(x + j * 24 + 2, 0); c.lineTo(x + j * 24 + 12, 0); c.lineTo(x + j * 24 + 22, placaH / 2); c.lineTo(x + j * 24 + 12, placaH); c.lineTo(x + j * 24 + 2, placaH); c.lineTo(x + j * 24 + 12, placaH / 2); c.save(); c.clip(); c.fillRect(x, 0, W / 2 - w / 2, placaH); c.restore(); } }); anuncio(c, 0, W / 2 - w / 2, 0, w, placaH, 14.5); c.fillStyle = degrade(c, 0, 0, 0, placaH, 'rgba(8,10,40,.1)', 'rgba(8,10,40,.42)'); c.fillRect(0, 0, W, placaH); c.fillStyle = '#070b1e'; c.fillRect(0, placaH, W, 4); }, e);
  A.refl = sprite(76, 60, c => { c.fillStyle = '#4b568c'; c.fillRect(35, 30, 6, 30); c.strokeStyle = '#4b568c'; c.lineWidth = 2; c.beginPath(); c.moveTo(12, 34); c.lineTo(38, 56); c.lineTo(64, 34); c.stroke(); c.fillStyle = '#1b2350'; c.beginPath(); c.roundRect(4, 4, 68, 32, 4); c.fill(); for (let j = 0; j < 2; j++) for (let i = 0; i < 5; i++) { const g = c.createRadialGradient(13 + i * 12.5, 12.5 + j * 15, 0, 13 + i * 12.5, 12.5 + j * 15, 6.4); g.addColorStop(0, '#fff'); g.addColorStop(.6, '#fff6cf'); g.addColorStop(1, '#c9b878'); c.fillStyle = g; c.beginPath(); c.arc(13 + i * 12.5, 12.5 + j * 15, 5.6, 0, TAU); c.fill(); } }, e);
  A.brilho = luz(88, '255,246,210', .62); A.flash = luz(13, '235,242,255', .85); A.bola = fazBola(e);
  A.band = [0, 1].map(i => sprite(76, 46, c => { c.fillStyle = i ? CASA2 : CASA; c.fillRect(0, 0, 76, 46); c.fillStyle = i ? CASA : CASA2; if (i) { c.fillRect(0, 15, 76, 16); } else { c.beginPath(); c.moveTo(0, 0); c.lineTo(26, 0); c.lineTo(76, 46); c.lineTo(50, 46); c.fill(); } c.fillStyle = '#fff'; c.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 5 : 11, a = k * TAU / 10 - 1.571; c.lineTo(38 + Math.cos(a) * r, 23 + Math.sin(a) * r); } c.fill(); }, e));
  A.faixa = sprite(150, 24, c => { c.fillStyle = '#f7f4ff'; c.beginPath(); c.moveTo(0, 1); c.quadraticCurveTo(75, 5, 150, 1); c.lineTo(149, 21); c.quadraticCurveTo(75, 26, 1, 21); c.fill(); c.fillStyle = CASA; c.font = '14px Bungee,Gabarito,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('VAI, QUINTAL!', 75, 13.5); }, e);
  A.gente = {}; const eg = e * .68; for (const n in POSES) A.gente[n] = TIME.map((k, i) => sprite(112, 250, c => { c.translate(56, 238); pessoa(c, POSES[n](i), k); }, eg));
  A.somb = sprite(120, 34, c => { c.translate(60, 17); for (const [dx, a] of [[-24, .3], [24, .3], [0, .42]]) { const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, `rgba(3,22,18,${a + .15})`); g.addColorStop(1, 'rgba(3,22,18,0)'); c.save(); c.translate(dx * .7, dx ? -3 : 0); c.rotate(dx * -.004); c.scale(dx ? 38 : 30, 9); c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore(); } }, e);
  A.alvo = sprite(100, 100, c => { c.translate(50, 50); [[47, '#fff'], [43, '#f0384f'], [32, '#fff'], [22, '#f0384f'], [11.5, '#ffe14a']].forEach(([r, k]) => { c.fillStyle = k; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); }); }, e);
  redeParada = null; return 1;
}
// ---------- gol em 3D ----------
const TX = 26, TY = 11;
function redeCaminho(c, fundo, imp, amp) {
  const g = gol, k = g.sf / g.s, cx = W / 2, px = x => cx + (x - cx) * k, x0 = g.x - g.w / 2, x1 = g.x + g.w / 2, yT = telaY(345, g.sf), yB = chaoDe(g.sf), X0 = px(x0), X1 = px(x1), yF = g.y - g.h;
  if (!fundo) { // lados e teto
    c.beginPath(); for (let i = 0; i <= 5; i++) { const u = i / 5; for (const [a, b] of [[x0, X0], [x1, X1]]) { c.moveTo(lerp(a, b, u), lerp(yF, yT, u)); c.lineTo(lerp(a, b, u), lerp(g.y, yB, u)); } c.moveTo(lerp(x0, X0, u), lerp(yF, yT, u)); c.lineTo(lerp(x1, X1, u), lerp(yF, yT, u)); }
    for (let j = 0; j <= TY; j++) { const v = j / TY; for (const [a, b] of [[x0, X0], [x1, X1]]) { c.moveTo(a, lerp(yF, g.y, v)); c.lineTo(b, lerp(yT, yB, v)); } } for (let i = 0; i <= TX; i++) { const v = i / TX; c.moveTo(lerp(x0, x1, v), yF); c.lineTo(lerp(X0, X1, v), yT); } return; }
  const P = (i, j) => { let x = lerp(X0, X1, i / TX), y = lerp(yT, yB, j / TY) + Math.sin(i / TX * Math.PI) * (1 - j / TY) * 3; if (imp) { const dx = x - imp[0], dy = y - imp[1], d = Math.hypot(dx, dy) || 1, f = Math.exp(-d * d / 1500) * amp * Math.min(1, d / 14); x += dx / d * f; y += dy / d * f - f * .25; } return [x, y]; };
  c.beginPath(); for (let i = 0; i <= TX; i++) for (let j = 0; j <= TY; j++) { const p = P(i, j); j ? c.lineTo(...p) : c.moveTo(...p); } for (let j = 0; j <= TY; j++) for (let i = 0; i <= TX; i++) { const p = P(i, j); i ? c.lineTo(...p) : c.moveTo(...p); }
}
function fazRede() {
  const g = gol, ox = g.x - g.w / 2 - 12, oy = g.y - g.h - 30, w = g.w + 24, h = g.h + 44; const s = comImp => sprite(w, h, c => { c.translate(-ox, -oy); const k = g.sf / g.s, X = x => W / 2 + (x - W / 2) * k, x0 = g.x - g.w / 2, x1 = g.x + g.w / 2, y0 = g.y - g.h, yT = telaY(345, g.sf), yB = chaoDe(g.sf);
    c.fillStyle = 'rgba(5,10,36,.5)'; c.fillRect(X(x0), yT, X(x1) - X(x0), yB - yT); c.fillStyle = 'rgba(5,10,36,.36)'; for (const [a, b] of [[x0, X(x0)], [x1, X(x1)]]) { c.beginPath(); c.moveTo(a, y0); c.lineTo(b, yT); c.lineTo(b, yB); c.lineTo(a, g.y); c.fill(); } c.fillStyle = 'rgba(3,26,22,.3)'; c.beginPath(); c.moveTo(x0, g.y); c.lineTo(X(x0), yB); c.lineTo(X(x1), yB); c.lineTo(x1, g.y); c.fill();
    c.lineWidth = .9; c.strokeStyle = 'rgba(225,232,255,.4)'; redeCaminho(c, 0); c.stroke(); if (comImp) { redeCaminho(c, 1); c.strokeStyle = 'rgba(232,238,255,.5)'; c.stroke(); }
    c.strokeStyle = '#aeb7d6'; c.lineWidth = 2; c.beginPath(); c.moveTo(X(x0), yB); c.lineTo(X(x0), yT); c.lineTo(X(x1), yT); c.lineTo(X(x1), yB); c.moveTo(x0, y0); c.lineTo(X(x0), yT); c.moveTo(x1, y0); c.lineTo(X(x1), yT); c.stroke(); c.beginPath(); c.moveTo(x0, g.y); c.lineTo(X(x0), yB); c.lineTo(X(x1), yB); c.lineTo(x1, g.y); c.stroke(); }, art.e);
  const traves = sprite(w, h, c => { c.translate(-ox, -oy); const x0 = g.x - g.w / 2, x1 = g.x + g.w / 2, y0 = g.y - g.h, L = clamp(22 * g.s, 5.5, 8), p = (d, lw, cor) => { c.strokeStyle = cor; c.lineWidth = lw; c.lineCap = 'butt'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(x0 + d, g.y + 1); c.lineTo(x0 + d, y0 + d * .8); c.lineTo(x1 + d, y0 + d * .8); c.lineTo(x1 + d, g.y + 1); c.stroke(); }; p(0, L + 1.6, '#59628c'); p(0, L, '#c3cbe2'); p(-L * .1, L * .68, '#f4f6ff'); p(-L * .22, L * .24, '#fff'); c.fillStyle = '#dfe5f5'; for (const x of [x0, x1]) { c.beginPath(); c.ellipse(x, g.y + 1.5, L * .7, 2.4, 0, 0, TAU); c.fill(); } }, art.e);
  redeParada = { ox, oy, cheia: s(1), vazia: s(0), traves };
}

// ---------- desenho ----------
function torcida(c, de, ate) { const fest = torc > 0 ? Math.min(1, torc) : 0, m = calmo ? 0 : 1; for (let i = de; i < ate; i++) { const f = art.filas[i]; for (let p = 0; p < 2; p++) { const pu = fest ? Math.abs(Math.sin(t * (6.4 + p) + f.fase + p * 1.6)) * 7 * fest * m : Math.sin(t * (1.5 + p * .5) + f.fase + p * 2) * .9 * m; poe(c, f.p[p][fest > .15 ? 1 : 0], -20 + Math.sin(f.fase * 3) * 9, f.y - pu); } } }
function bandeira(c, s, x, y, k, f) { const n = 30, l = s.w / n, m = calmo ? .3 : 1; c.strokeStyle = '#d9c9a0'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + s.h * k + 26); c.stroke(); for (let i = 0; i < n; i++) { const o = Math.sin(t * 4.2 * m - i * .23 + f) * i * .11 * k; c.drawImage(s, i * l * art.e, 0, l * art.e, s.height, x + i * l * k, y + o, l * k + .7, s.h * k); } }
function linhas(c) {
  const g = gol, hz = (s, w = 10) => { c.beginPath(); c.rect(-14, chaoDe(s) - w * s * .5, W + 28, w * s); c.fill(); }, ds = d => 1 / (1 / g.s - d); c.fillStyle = 'rgba(244,250,255,.82)'; hz(g.s); const s5 = ds(.62), s16 = ds(1.72), P = (x, s) => [g.x + x * s, chaoDe(s)];
  c.beginPath(); for (const i of [-1, 1]) { const w = 800; c.moveTo(...P(i * w, g.s)); c.lineTo(...P(i * w + i * 14, g.s)); c.lineTo(...P(i * w + i * 14, s5)); c.lineTo(...P(i * w, s5)); } c.fill(); hz(s5); hz(s16);
  const ce = ds(1.12), b = P(0, ce); c.beginPath(); c.ellipse(b[0], b[1], 11 * ce, 4.4 * ce, 0, 0, TAU); c.fill();
  c.strokeStyle = 'rgba(244,250,255,.72)'; c.lineWidth = 7 * s16; c.beginPath(); const y = chaoDe(s16); c.ellipse(g.x, y - 16, 205, 62, 0, .265, Math.PI - .265); c.stroke();
}
function espuma(c) { // spray do juiz: bola e barreira
  c.fillStyle = 'rgba(255,255,255,.9)'; for (let i = 0; i <= 12; i++) { const a = Math.PI * (.08 + i / 12 * .84); c.beginPath(); c.ellipse(bola.x + Math.cos(a) * 31, bola.y + 13 + Math.sin(a) * 11, 4 + (i * 7 % 3) * .7, 2.7, 0, 0, TAU); c.fill(); }
  const b = barreira, n = b.j.length; if (!n) return; const x0 = b.j0[0] - b.pw * .7, x1 = b.j0[n - 1] + b.pw * .7, m = Math.round((x1 - x0) / 5); for (let i = 0; i <= m; i++) { c.beginPath(); c.ellipse(lerp(x0, x1, i / m), b.y + 9 + Math.sin(i * 2.1) * .9, 3.6 + (i * 5 % 3) * .5, 2.1, 0, 0, TAU); c.fill(); }
}
// placa do vento no lado livre do gramado e relógio do juiz em volta da bola
function quadros(c) {
  if (!J || J.estado() === 'inicio' || J.estado() === 'fim') return;
  if (vento.n) { const a = Math.min(bola.x, craque.x) - 40, b = Math.max(bola.x, craque.x) + 40, x = a > W - b ? Math.max(56, a / 2) : Math.min(W - 56, (b + W) / 2), y = bola.y + 4, L = vento.lado; c.globalAlpha = voo ? .55 : 1; c.fillStyle = 'rgba(12,8,44,.84)'; c.beginPath(); c.roundRect(x - 48, y - 27, 96, 54, 12); c.fill(); c.fillStyle = '#fff'; c.font = '700 15px Gabarito,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Vento', x, y - 13); c.lineCap = c.lineJoin = 'round'; c.lineWidth = 4.5; for (let i = 0; i < 3; i++) { const k = L > 0 ? i : 2 - i, on = k < vento.n, z = x + (i - 1) * 20 + (on && !calmo ? Math.sin(t * 5 - k) * 1.8 : 0) * L; c.strokeStyle = on ? '#ffe14a' : 'rgba(255,255,255,.22)'; c.beginPath(); c.moveTo(z - 4 * L, y + 3); c.lineTo(z + 4 * L, y + 11); c.lineTo(z - 4 * L, y + 19); c.stroke(); } c.globalAlpha = 1; }
  if (prazo && !voo && resta > 0) { const k = resta / prazo, pr = resta < 3; c.lineCap = 'round'; c.lineWidth = 9; c.strokeStyle = 'rgba(12,8,44,.6)'; c.beginPath(); c.arc(bola.x, bola.y, 33, 0, TAU); c.stroke(); c.lineWidth = 5; c.strokeStyle = pr ? '#ff6b5a' : '#fff'; c.beginPath(); c.arc(bola.x, bola.y, 33, -Math.PI / 2, -Math.PI / 2 + TAU * k); c.stroke(); }
}
function sombra(c, x, y, k) { c.drawImage(art.somb, x - 60 * k, y - 17 * k, 120 * k, 34 * k); }
function poseCraque() {
  const k = craque, L = k.lado, ch = k.chute, re = calmo ? 0 : Math.sin(t * 2.1) * 1.5, m = (a, b, u) => a.map((p, i) => typeof p === 'number' ? lerp(p, b[i], u) : [lerp(p[0], b[i][0], u), lerp(p[1], b[i][1], u)]);
  // [quadril, ombro, cabeça, cotovelos, mãos, joelhos, pés]; perna do lado da bola chuta
  const pr = L < 0 ? 1 : 0, vira = p => p.map(v => [v[0] * -L, v[1]]), par = v => pr ? v : [v[1], v[0]], M = (q, o, ca, c0, m0, j0, p0) => [...vira([q, o, ca]), ...par(vira(c0)), ...par(vira(m0)), ...par(vira(j0)), ...par(vira(p0))];
  const parado = M([0, -92 + re * .3], [0, -154 + re], [2, -185 + re], [[-42, -122 + re], [42, -122 + re]], [[-20, -98], [20, -98]], [[-14, -47], [14, -47]], [[-18, 0], [18, 0]]);
  const arma = M([-4, -88], [-14, -148], [-10, -178], [[-52, -146], [16, -118]], [[-80, -158], [34, -102]], [[-12, -44], [20, -52]], [[-14, 0], [16, -34]]);
  const bate = M([2, -90], [-10, -150], [-9, -181], [[-46, -164], [26, -130]], [[-70, -190], [42, -108]], [[-8, -45], [36, -62]], [[-14, 0], [60, -40]]);
  const vibra = M([0, -92], [0, -154], [0, -186], [[-42, -180], [42, -180]], [[-54, -222], [54, -222]], [[-14, -47], [14, -47]], [[-20, 0], [20, 0]]);
  let p = m(parado, arma, k.perto); if (ch) p = ch < .28 ? m(arma, bate, Math.sin(ch / .28 * 1.571)) : m(bate, parado, clamp((ch - .4) / .5, 0, 1)); if (k.festa) p = m(p, vibra, k.festa);
  return { q: p[0], o: p[1], ca: p[2], cot: [p[3], p[4]], mao: [p[5], p[6]], joe: [p[7], p[8]], pe: [p[9], p[10]], costas: 1, inc: (p[2][0] - p[1][0]) * .012 };
}
function desenhaCraque(c) { const k = craque, x = lerp(k.x, bola.x + k.lado * 54, k.perto), y = bola.y + 16, pu = k.festa && !calmo ? Math.abs(Math.sin(t * 7)) * 16 * k.festa : 0; sombra(c, x, y - 2, .95); c.save(); c.translate(x, y - pu); c.scale(.86, .86); pessoa(c, poseCraque(), KCRA); c.restore(); }
function desenhaGoleiro(c) { const k = KG(), g = goleiro, p = poseGoleiro(); p.atras = 0; p.cara = voo && voo.fim ? voo.gol ? 'triste' : 'feliz' : voo && g.pulo > .1 ? 'grito' : 'serio'; const b = voo ? voo.cai || voo.b || bola : bola; p.olho = [clamp((b.x - g.x) / 70, -1, 1), voo ? 0 : .6]; sombra(c, g.x + Math.sin(g.ang) * 40 * k, gol.y, k * lerp(1, 1.25, Math.abs(g.ang) / 1.5)); c.save(); c.translate(g.x, gol.y); c.scale(k, k); pessoa(c, p, KGOL); c.restore(); }
function desenhaBarreira(c) { const b = barreira, fim = voo && voo.fim, n = fim && b.alt < 2 ? voo.gol ? 'lamenta' : voo.tipo === 1 || voo.tipo === 4 ? 'vibra' : 'espera' : b.alt > 3 ? 'pula' : 'espera'; b.j.forEach(x => sombra(c, x, b.y, b.s * lerp(1, .75, b.pula ? b.alt / b.pula : 0))); b.j.forEach((x, i) => { const r = calmo ? 0 : voo ? 0 : Math.sin(t * 2.3 + i * 1.9) * .7; const s = art.gente[n][b.q[i]], k = b.s; c.drawImage(s, x - 56 * k, b.y - b.alt - (238 - r) * k, 112 * k, (250 - r) * k); }); }
function rastro(c) {
  const r = voo.rastro, n = r.length; if (n < 3) return; const v = voo.fim ? clamp(1 - ((voo.gol ? 1.9 : 1.45) - espera) * 2.6, 0, 1) : 1; if (v <= 0) return; const cor = seguida > 2 ? '255,150,40' : seguida ? '255,225,90' : '235,244,255', A = [], B = []; for (let i = 0; i < n; i++) { const a = r[Math.max(0, i - 1)], b = r[Math.min(n - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, w = raio(r[i][2]) * .86 * Math.pow(i / (n - 1), .8), nx = -(b[1] - a[1]) / d * w, ny = (b[0] - a[0]) / d * w; A.push([r[i][0] + nx, r[i][1] + ny]); B.unshift([r[i][0] - nx, r[i][1] - ny]); }
  const g = c.createLinearGradient(r[0][0], r[0][1], r[n - 1][0], r[n - 1][1]); g.addColorStop(0, `rgba(${cor},0)`); g.addColorStop(1, `rgba(${cor},${.72 * v})`); c.fillStyle = g; c.beginPath(); A.concat(B).forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.fill();
}
function desenhaBola(c) {
  const b = voo && (voo.cai || voo.b) || { x: bola.x, y: bola.y, s: 1, chao: bola.y }, s = b.s, r = raio(s), alto = clamp((b.chao - b.y) / s / 260, 0, 1), k = r / 19 * lerp(.46, .3, alto); c.globalAlpha = lerp(1, .55, alto); sombra(c, b.x, b.chao + r * .8, k); c.globalAlpha = 1; if (voo) rastro(c);
  const f = art.bola[((voo ? voo.rot : 0) / TAU * 24 | 0) % 24], w = r * 48 / 21; c.drawImage(f, b.x - w / 2, b.y - w / 2, w, w);
}
function caminho(c, ps, al) { if (ps.length < 2) return; const f = () => { c.beginPath(); ps.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.stroke(); }; c.lineCap = c.lineJoin = 'round'; c.globalAlpha = al * .3; c.strokeStyle = '#ffe14a'; c.lineWidth = 15; f(); c.globalAlpha = al * .85; c.strokeStyle = '#1c1540'; c.lineWidth = 8; f(); c.globalAlpha = al; c.strokeStyle = '#ffe14a'; c.lineWidth = 4.5; f(); c.globalAlpha = 1; }
function mao(c, x, y) { c.save(); c.translate(x, y); c.rotate(-.35); c.lineJoin = 'round'; c.beginPath(); c.moveTo(-5, 4); c.quadraticCurveTo(-5, -3, 0, -3); c.quadraticCurveTo(5, -3, 5, 4); c.lineTo(5, 17); c.lineTo(17, 20); c.quadraticCurveTo(22, 22, 21, 28); c.lineTo(18, 42); c.lineTo(-3, 42); c.lineTo(-13, 27); c.quadraticCurveTo(-14, 21, -5, 24); c.closePath(); c.strokeStyle = '#1c1540'; c.lineWidth = 5; c.stroke(); c.fillStyle = '#fff'; c.fill(); c.restore(); }
const dica = () => fase > 1 && Math.abs(manha) > .6 ? 'Ele já espera nesse canto. Mude!' : ['Risque da bola até o alvo', 'Faça a curva por fora da barreira', 'Olhe o vento e mire contra ele', 'O goleiro lê o começo: engane!', 'Chute antes de o juiz apitar', 'A barreira anda: espere a hora', 'Acertos seguidos valem mais'][fase];
function desenha(c) {
  if (!art.fundo) return; if (!redeParada) fazRede(); const A = art, g = gol, py = placaY(), fy = fitaY(), rp = redeParada, noGol = voo && voo.gol, fora = voo && voo.tipo === 3 && voo.cai;
  poe(c, A.fundo, 0, 0);
  torcida(c, 0, A.corte); // torres na frente do anel de cima
  const ry = Math.max(fy - lerpH(58, 74) - 46, topoLivre + 2); [2, W - 78].forEach(x => { poe(c, A.refl, x, ry); poe(c, A.brilho, x + 38 - 88, ry + 20 - 88); });
  bandeira(c, A.band[1], W - 138, fy - 62, .66, 2); bandeira(c, A.band[0], 88, fy - 56, .58, 4); c.fillStyle = '#0b0f2b'; c.fillRect(-14, fy - 3, W + 28, FITA + 6); const an = A.fita.w, dx = calmo ? 0 : (t * 14) % an; poe(c, A.fita, -dx, fy); if (dx > an - W) poe(c, A.fita, an - dx, fy); c.fillStyle = 'rgba(150,170,255,.5)'; c.fillRect(-14, fy - 3, W + 28, 1.2);
  torcida(c, A.corte, A.filas.length); if (K.H > 640) poe(c, A.faixa, W - 158, fy + FITA + 4); 

  if (!calmo) for (let i = 0; i < 2; i++) { const z = t * .55 + i * .5, n = Math.floor(z), f = z - n, r = sorteio(n * 7 + i * 131), a = Math.sin(clamp(f * 1.7, 0, 1) * Math.PI); c.globalAlpha = a * .6; poe(c, A.flash, r() * W - 13, lerp(fy - 45, py - 45, r()) - 13); c.globalAlpha = 1; }
  poe(c, A.placas, 0, py - placaH);
  linhas(c); if (fora && voo.cai.s < g.s * .97) desenhaBola(c);
  // gol: rede do fundo, alvo, bola na rede, goleiro, traves
  const re = noGol && voo.rede; poe(c, re ? rp.vazia : rp.cheia, rp.ox, rp.oy);
  if (!noGol || !re) { const pu = calmo ? 1 : 1 + Math.sin(t * 3) * .035, r = alvo.r * pu; c.globalAlpha = .8; c.drawImage(A.alvo, alvo.x - r * 1.06, alvo.y - r * 1.06, r * 2.12, r * 2.12); c.globalAlpha = 1; }
  if (re) { const q = voo.rede, amp = 15 * Math.exp(-q * 2.6) * (.62 + .38 * Math.cos(q * 15)) * Math.min(1, q * 22); redeCaminho(c, 1, voo.imp, amp); c.strokeStyle = 'rgba(236,241,255,.6)'; c.lineWidth = .9; c.stroke(); }
  if (noGol) desenhaBola(c); desenhaGoleiro(c); poe(c, rp.traves, rp.ox, rp.oy);
  quadros(c); espuma(c); const b = voo && (voo.cai || voo.b), bs = b ? b.s : 1, tr = noGol || fora && voo.cai.s < g.s * .97;
  if (!tr && bs < barreira.s) { desenhaBola(c); desenhaBarreira(c); desenhaCraque(c); } else { desenhaBarreira(c); desenhaCraque(c); if (!tr) desenhaBola(c); }
  if (traco.length > 1 && !voo) { caminho(c, [[bola.x, bola.y], ...traco], 1); const u = traco[traco.length - 1]; c.fillStyle = '#fff'; c.beginPath(); c.arc(u[0], u[1], 6, 0, TAU); c.fill(); } else if (voo && voo.idade < .5) caminho(c, voo.p, .8 * (1 - voo.idade / .5));
  const jogo = J && J.estado() === 'jogo';
  if (!voo && !traco.length && fase < 2 && jogo) { const k = Math.min(1, (t * .6) % 1.35), sd = (alvo.x > bola.x ? -1 : 1) * (fase ? 74 : 26), pt = u => [lerp(bola.x, alvo.x, u) - Math.sin(u * Math.PI) * sd, lerp(bola.y, alvo.y, u)]; c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 4; c.lineCap = 'round'; c.setLineDash([1, 11]); c.beginPath(); for (let i = 0; i <= 20; i++) { const p = pt(i / 20 * k); i ? c.lineTo(...p) : c.moveTo(...p); } c.stroke(); c.setLineDash([]); mao(c, ...pt(k)); }
  if (msg && voo) { const v = clamp(Math.min(espera * 3, ((voo.gol ? 1.9 : 1.45) - espera) * 5), 0, 1), y0 = hor() - 104; c.globalAlpha = v; c.fillStyle = degrade(c, 0, y0, 0, y0 + 132, 'rgba(12,8,44,0)', 'rgba(12,8,44,.8)', 'rgba(12,8,44,.8)', 'rgba(12,8,44,0)'); c.fillRect(-14, y0, W + 28, 132); c.globalAlpha = 1; }
  fx.parts(c); fx.textos(c);
  if (msg && voo) { const k = clamp((voo.gol ? 1.9 : 1.45) - espera, 0, .16) / .16; escreve(c, msg[0], W / 2, hor() - 56, 37 * (calmo ? 1 : 1.12 - .12 * k), msg[1]); if (msg[2]) escreve(c, msg[2], W / 2, hor() - 21, 23, '#fff'); }
  else if (msg) escreve(c, msg[0], W / 2, K.H - 52, 20, msg[1]); else if (!voo && jogo) { const d = dica(); if (d) escreve(c, d, W / 2, K.H - 52, 16.5); }
}
let fontes = 0;
J = K.Jogo({ titulos: ['Peladeiro', 'Titular', 'Camisa 10', 'Craque da cidade'], metas: [
  { t: 'Faça 1 gol', n: 1, v: () => gols }, { t: 'Acerte o alvo 1 vez', n: 1, v: () => noAlvo }, { t: 'Faça 2 gols seguidos', n: 2, v: () => serie },
  { t: 'Faça 4 gols numa partida', n: 4, v: () => gols }, { t: 'Acerte o alvo 3 vezes', n: 3, v: () => noAlvo }, { t: 'Faça 4 gols seguidos', n: 4, v: () => serie },
  { t: 'Faça 2.500 pontos', n: 2500, v: () => pontos }, { t: 'Faça 7 gols numa partida', n: 7, v: () => gols }, { t: 'Faça 6 gols seguidos', n: 6, v: () => serie }, { t: 'Faça 6.000 pontos', n: 6000, v: () => pontos }],
  id: 'falta2', nome: 'Falta de Craque', unidade: 'Pontos', como: 'Risque com o dedo o caminho da bola até o gol. Ela faz a curva que você desenhar. Drible a barreira, vença o vento e engane o goleiro, que decora o seu canto.', novo, passo, desenha, ocioso: dt => { t += dt; torc = Math.max(0, torc - dt); }, mede: () => { const mudou = arruma(); if (gol && mudou) { if (J) J.vagar(1); monta(); } },
  hud: () => [[gols === 1 ? 'gol' : 'gols', gols], ['pontos', pontos], ['erros', erros + ' de 3']],
  desce: (x, y) => { if (voo || y < K.H * .5) return; traco = [[x, y]]; traco.t = performance.now(); traco.off = [x - bola.x, y - bola.y]; if (Math.hypot(...traco.off) > 95) { traco = []; msg = ['Comece pela bola', '#fff']; espera = 0; } else { traco[0] = [bola.x, bola.y]; msg = null; } },
  move: (x, y) => { if (voo || !traco.length) return; const k = clamp((bola.y - y) / 160, 0, 1); traco.push([x - traco.off[0] * (1 - k), y - traco.off[1] * (1 - k)]); if (y < gol.y - gol.h * 1.4) { chuta((performance.now() - traco.t) / 1000); } },
  sobe: () => { if (J.estado() !== 'jogo') traco = []; else if (!voo && traco.length) chuta((performance.now() - traco.t) / 1000); } });
if (document.fonts) document.fonts.load('20px Bungee').then(() => { fontes = 1; arruma(); }).catch(() => {});
addEventListener('pointercancel', () => { traco = []; }, true); // ligação ou aviso do celular não vira chute
J.t = () => ({ fase, gols, erros, pontos, bola, gol, alvo, barreira, goleiro, voo, vento, resta, prazo, manha, livre: !voo });
J.risca = (pts, dur) => { traco = pts; traco.t = 0; chuta(dur); };
})();
