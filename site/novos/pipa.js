// Rei da Pipa: linhas que se cruzam desgastam; quem passa mais rápido corta.
(function () {
'use strict';
const { W, clamp, lerp, rnd, som, treme, fx, escreve, sprite, poe, sorteio, degrade, luz, nuvem, vinheta } = K;
const NOMES = ['Dedé', 'Bia', 'Juca', 'Seu Nilo', 'Lara', 'Tonho', 'Mel', 'Caju', 'Dona Zefa', 'Ravi'];
const PAPEL = [['#e8344e', '#fff3d6'], ['#1d7a5f', '#ffd23e'], ['#6a35b8', '#ff9ac1'], ['#f0632b', '#22304f'], ['#1787c9', '#fff'], ['#202437', '#e8344e']];
let eu, riv, caidas, tempo, cortes, pontos, combo, nivel, vento, t, dedo, espera, fagulha, fala;
const nova = (x, y, ax, cor) => ({ x, y, vx: 0, vy: 0, ax, ang: 0, linha: 1, forca: 1, cor, rab: Array.from({ length: 9 }, (_, i) => [x, y + 12 + i * 9]), alvo: [x, y] });
function novo() { eu = nova(W * .3, K.H * .5, W * .28, ['#ffd23e', '#1b57c4']); riv = []; caidas = []; tempo = 60; cortes = pontos = combo = 0; nivel = 0; vento = 0; t = 0; dedo = null; espera = 1.2; fagulha = 0; fala = 0; }
function chamaRival() { const d = Math.min(1, nivel / 12), lado = riv.length ? (riv[0].ax > W / 2 ? .1 : .86) : (nivel % 3 === 2 ? .06 : .8), r = nova(W * lado, -40, W * lado, PAPEL[nivel % PAPEL.length]); Object.assign(r, { m: 1 + nivel % 5, nome: NOMES[nivel % NOMES.length], vel: lerp(190, 390, d), fome: lerp(2.6, .9, d), plano: 'chega', rel: 1, resist: lerp(.75, 1.25, d) }); r.alvo = [W * rnd(.55, .8), K.H * rnd(.25, .4)]; riv.push(r); nivel++; }
// linha com barriga, em pontos
const chao = () => K.H - 92;
function pontosLinha(p) { const o = [], x0 = p.ax, y0 = chao(), mx = (x0 + p.x) / 2 - p.vx * .05, my = (y0 + p.y) / 2 + 34; for (let i = 0; i <= 14; i++) { const u = i / 14, v = 1 - u; o.push([v * v * x0 + 2 * v * u * mx + u * u * p.x, v * v * y0 + 2 * v * u * my + u * u * p.y]); } return o; }
function cruza(A, B) { for (let i = 0; i < A.length - 1; i++) for (let j = 0; j < B.length - 1; j++) { const [ax, ay] = A[i], [bx, by] = A[i + 1], [cx, cy] = B[j], [dx, dy] = B[j + 1], d = (bx - ax) * (dy - cy) - (by - ay) * (dx - cx); if (Math.abs(d) < 1e-6) continue; const u = ((cx - ax) * (dy - cy) - (cy - ay) * (dx - cx)) / d, v = ((cx - ax) * (by - ay) - (cy - ay) * (bx - ax)) / d; if (u >= 0 && u <= 1 && v >= 0 && v <= 1) return [ax + (bx - ax) * u, ay + (by - ay) * u]; } return null; }
const rap = p => Math.hypot(p.vx, p.vy);
function voa(p, dt, max) {
  const s = rap(p); p.forca = clamp(p.forca + (s > 170 ? -s / 900 : .55) * dt, 0, 1);
  const lim = max * (p.forca > .05 ? 1 : .42), dx = p.alvo[0] - p.x, dy = p.alvo[1] - p.y, d = Math.hypot(dx, dy) || 1, q = Math.min(lim, d * 7);
  p.vx += (dx / d * q - p.vx) * Math.min(1, dt * 9); p.vy += (dy / d * q - p.vy) * Math.min(1, dt * 9);
  p.x += (p.vx + vento * 26) * dt; p.y += p.vy * dt; p.x = clamp(p.x, 16, W - 16); p.y = clamp(p.y, p.linha > 0 ? 112 : -99, chao() - 90);
  p.ang += (clamp(p.vx / 420, -.9, .9) - p.ang) * Math.min(1, dt * 10); rabiola(p, dt);
}
function rabiola(p, dt) { let ax = p.x - Math.sin(p.ang) * 20, ay = p.y + Math.cos(p.ang) * 20; p.rab.forEach((r, i) => { r[1] += 90 * dt; r[0] += (vento * 30 + Math.sin(t * 7 + i) * 14) * dt; const dx = r[0] - ax, dy = r[1] - ay, d = Math.hypot(dx, dy) || 1; if (d > 9) { r[0] = ax + dx / d * 9; r[1] = ay + dy / d * 9; } ax = r[0]; ay = r[1]; }); }
function pensa(r, dt) {
  r.rel -= dt; const meu = eu.x, dentro = [clamp(r.ax + (r.ax > W / 2 ? -40 : 40), 40, W - 40), K.H * .3];
  if (r.linha < .35 && r.plano !== 'foge') { r.plano = 'foge'; r.rel = 1.3; r.alvo = [r.ax > W / 2 ? W - 30 : 30, rnd(110, K.H * .3)]; }
  if (r.rel > 0) return;
  if (r.plano === 'ataca') { r.plano = 'passeia'; r.rel = rnd(.6, 1) * r.fome; r.alvo = [clamp(dentro[0] + rnd(-50, 50), 30, W - 30), K.H * rnd(.2, .45)]; }
  else { r.plano = 'ataca'; r.rel = rnd(.7, 1); r.alvo = [clamp((r.ax > eu.ax ? Math.min(meu, eu.ax) - rnd(50, 110) : Math.max(meu, eu.ax) + rnd(50, 110)), 18, W - 18), clamp(eu.y + rnd(-90, 50), 100, chao() - 120)]; }
}
function passo(dt) {
  t += dt; tempo -= dt; if (fala > 0) fala -= dt; vento = Math.sin(t * .35) * Math.min(1, .3 + nivel * .06) + Math.sin(t * .13) * .3;
  voa(eu, dt, 620); espera -= dt; const max = nivel > 5 ? 2 : 1; if (riv.length < max && espera <= 0) { chamaRival(); espera = riv.length ? 4 : 1; }
  const L = pontosLinha(eu); let pegando = false;
  for (const r of riv) {
    pensa(r, dt); voa(r, dt, r.vel); const p = cruza(L, pontosLinha(r)); r.cruz = p;
    if (p) { pegando = true; const me = rap(eu), e = rap(r), k = eu.forca > .05 ? 1 : .35; r.linha -= clamp((me - 60) / 420, 0, 1.15) * 1.9 * k / r.resist * dt; eu.linha -= clamp((e - 50) / 420, 0, 1) * (me > e ? .3 : 1.15) * dt;
      if ((fagulha -= dt) <= 0 && me + e > 160) { fagulha = .045; fx.solta(p[0], p[1], 3, me > e ? ['#fff', '#ffd23e'] : ['#fff', '#ff5a5a'], 150, { r: .6, d: .5 }); som.chia(me > e ? 4200 : 2200, .05, .16); } }
    else r.linha = Math.min(1, r.linha + .05 * dt);
    if (r.linha <= 0) corta(r);
  }
  riv = riv.filter(r => r.linha > 0); if (!pegando) eu.linha = Math.min(1, eu.linha + .07 * dt);
  for (const q of caidas) { q.vy = Math.min(105, q.vy + 60 * dt); q.vx = lerp(q.vx, vento * 60 + Math.sin(t * 3 + q.f) * 55, dt * 2); q.x += q.vx * dt; q.y += q.vy * dt; q.ang = Math.sin(t * 3 + q.f) * 1.1; rabiola(q, dt); if (Math.hypot(q.x - eu.x, q.y - eu.y) < 46) { q.pega = 1; const g = 50 * combo; pontos += g; tempo = Math.min(75, tempo + 3); fx.texto(q.x, q.y - 20, 'Aparou! +' + g, '#7ef0c0', 24); fx.solta(q.x, q.y, 16, q.cor, 190); som.ponto(7); treme(20); } }
  caidas = caidas.filter(q => !q.pega && q.y < K.H + 60);
  if (eu.linha <= 0) { fx.texto(eu.x, eu.y, 'Cortaram você!', '#ff8080', 26); som.erro(); treme([60, 40, 90]); fx.treme(9); J.fim(pontos, frase('Sua linha foi cortada.')); }
  else if (tempo <= 0) { tempo = 0; J.fim(pontos, frase('O sol se pôs.')); }
}
const frase = s => `${s} Você cortou ${cortes} ${cortes === 1 ? 'pipa' : 'pipas'}.`;
function corta(r) { cortes++; combo = Math.min(5, combo + 1); pontos += 100 + (nivel - 1) * 10; tempo = Math.min(75, tempo + 7); eu.linha = Math.min(1, eu.linha + .25); eu.forca = 1; caidas.push(Object.assign(r, { linha: 0, f: rnd(6), vy: -40, vx: 0 })); fx.texto(r.x, r.y - 30, 'Cortou ' + r.nome + '!', '#ffd23e', 25); fx.solta(...(r.cruz || [r.x, r.y]), 26, ['#fff', '#ffd23e', r.cor[0]], 260); som.festa(); treme([30, 20, 50]); fx.treme(6); J.congela(.09); espera = 1; }
const PELE = ['#6b3f26', '#8d5a3a', '#c98f66', '#4d2c1b', '#a56c45'];
// papel de seda com varetas, vincos e luz por trás
function pipaArte(cor, m) { return sprite(56, 60, c => {
  c.translate(28, 29); const D = () => { c.beginPath(); c.moveTo(0, -25); c.lineTo(24, -3); c.lineTo(0, 27); c.lineTo(-24, -3); c.closePath(); };
  c.save(); D(); c.clip(); c.fillStyle = cor[0]; c.fillRect(-30, -30, 60, 60); c.fillStyle = cor[1]; const P = f => { c.beginPath(); f(); c.fill(); };
  if (m === 0) { P(() => { c.moveTo(0, -3); c.lineTo(0, -30); c.lineTo(-30, -3); }); P(() => { c.moveTo(0, -3); c.lineTo(30, -3); c.lineTo(0, 32); }); }
  if (m === 1) for (let i = -30; i < 32; i += 14) P(() => { c.moveTo(-30, i); c.lineTo(0, i + 13); c.lineTo(30, i); c.lineTo(30, i + 7); c.lineTo(0, i + 20); c.lineTo(-30, i + 7); });
  if (m === 2) P(() => { for (let i = 0; i < 10; i++) { const a = i * .6283 - 1.571, r = i % 2 ? 6 : 14.5; c.lineTo(Math.cos(a) * r, Math.sin(a) * r - 1); } });
  if (m === 3) { P(() => c.arc(0, -1, 13, 0, 7)); c.fillStyle = cor[0]; P(() => c.arc(0, -1, 6.5, 0, 7)); }
  if (m === 4) { c.fillRect(-30, -9, 60, 12); c.fillRect(-6, -30, 12, 60); }
  if (m === 5) for (let y = -24; y < 30; y += 9) for (let x = -28 + (y / 9 & 1) * 6; x < 30; x += 12) P(() => c.arc(x, y, 4.6, 0, Math.PI));
  c.fillStyle = degrade(c, -20, -24, 18, 26, 'rgba(255,255,255,.42)', 'rgba(255,255,255,.04)', 'rgba(30,10,60,.3)'); c.fillRect(-30, -30, 60, 60); c.strokeStyle = 'rgba(255,255,255,.28)'; c.lineWidth = .8; c.beginPath(); [[-14, -14, 6, 14], [12, -14, -8, 12], [-18, 0, -4, 18]].forEach(([a, b, d, e]) => { c.moveTo(a, b); c.lineTo(d, e); }); c.stroke(); c.restore();
  c.strokeStyle = '#8a5a2b'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(0, -25); c.lineTo(0, 27); c.moveTo(-24, -3); c.quadraticCurveTo(0, -11, 24, -3); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 1.5; D(); c.stroke(); }); }
function pipa(c, p, tam = 1) {
  if (!p.arte) p.arte = pipaArte(p.cor, p.m || 0); const x0 = p.x - Math.sin(p.ang) * 24, y0 = p.y + Math.cos(p.ang) * 24;
  c.lineWidth = 1.5; c.strokeStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.moveTo(x0, y0); p.rab.forEach(r => c.lineTo(r[0], r[1])); c.stroke();
  p.rab.forEach((r, i) => { const q = p.rab[i - 1] || [x0, y0], a = Math.atan2(r[1] - q[1], r[0] - q[0]), f = Math.sin(t * 13 + i * 1.3) * 2; c.save(); c.translate(r[0], r[1]); c.rotate(a); c.fillStyle = p.cor[i % 2]; c.beginPath(); c.moveTo(-3, 0); c.lineTo(-1, -9 + i * .4 + f); c.lineTo(3, -7 + i * .4 + f); c.lineTo(2, 0); c.lineTo(3, 7 - i * .4 + f); c.lineTo(-1, 9 - i * .4 + f); c.closePath(); c.fill(); c.restore(); });
  c.save(); c.translate(p.x, p.y); c.rotate(p.ang); poe(c, p.arte, -28 * tam, -29 * tam, tam); c.restore();
}
function linha(c, p, cor) { const L = pontosLinha(p); c.lineCap = c.lineJoin = 'round'; c.beginPath(); L.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); const ruim = p.linha < .35 && Math.sin(t * 22) > 0; c.strokeStyle = ruim ? '#ff4040' : cor; c.globalAlpha = .16; c.lineWidth = 11; c.stroke(); c.globalAlpha = .38; c.lineWidth = 5; c.stroke(); c.globalAlpha = 1; c.lineWidth = 1.8; c.strokeStyle = ruim ? '#ff8080' : '#fffdf0'; c.stroke(); }
function barra(c, x, y, w, v, cor) { c.fillStyle = 'rgba(10,14,34,.8)'; c.beginPath(); c.roundRect(x - w / 2 - 2, y - 2, w + 4, 9, 4.5); c.fill(); if (v > .03) { c.fillStyle = cor; c.beginPath(); c.roundRect(x - w / 2, y, w * clamp(v, 0, 1), 5, 2.5); c.fill(); } }
let dia, noite, nuvens, sol, pass;
const ALT = 300;
function cidade(esc) { return sprite(W, ALT, c => {
  const R = sorteio(77), jan = (x, y, w, h) => { const on = R() < (esc ? .62 : .16); c.fillStyle = '#4a2b3c'; c.fillRect(x - 1, y - 1, w + 2, h + 2); c.fillStyle = on ? '#ffdc7c' : esc ? '#2c2547' : '#7fb0cf'; c.fillRect(x, y, w, h); c.fillStyle = on ? 'rgba(255,255,255,.4)' : 'rgba(255,255,255,.22)'; c.fillRect(x, y, w * .4, h); };
  // morro ao fundo, com as casinhas empilhadas
  const topo = x => 92 - Math.sin(x * .011 + .4) * 44 - Math.sin(x * .031) * 11; c.fillStyle = esc ? '#4a3564' : '#6f8f8a'; c.beginPath(); c.moveTo(0, ALT); for (let x = 0; x <= W; x += 6) c.lineTo(x, topo(x) - 16); c.lineTo(W, ALT); c.fill();
  c.fillStyle = esc ? '#3a3a5e' : '#4d7a62'; for (let i = 0; i < 46; i++) { const x = R() * W; c.beginPath(); c.arc(x, topo(x) - 14 + R() * 8, 5 + R() * 8, 0, 7); c.fill(); }
  const CASA = esc ? ['#8a4a63', '#96596a', '#6d4a78', '#a5665f', '#5f5480', '#7d4a55'] : ['#d98a5f', '#e6b06a', '#cf6f5a', '#7fb3a6', '#e8d2a4', '#b97f9a']; for (let y = 0; y < 9; y++) for (let x = -10; x < W; x += 21) { const X = x + R() * 9, w = 19 + R() * 9, h = 20 + R() * 9, Y = topo(X + 9) + y * 15 + R() * 5; c.fillStyle = CASA[R() * 6 | 0]; c.fillRect(X, Y, w, h + 22); c.fillStyle = 'rgba(20,8,40,.2)'; c.fillRect(X + w * .72, Y, w * .28, h + 22); c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(X, Y, w, 1.6); jan(X + 4, Y + 6, 4.5, 5.5); if (w > 22) jan(X + 13, Y + 6, 4.5, 5.5); }
  c.fillStyle = degrade(c, 0, 60, 0, 215, esc ? 'rgba(120,60,110,.1)' : 'rgba(255,214,150,.12)', esc ? 'rgba(255,130,90,.45)' : 'rgba(255,200,130,.62)'); c.beginPath(); c.moveTo(0, ALT); for (let x = 0; x <= W; x += 6) c.lineTo(x, topo(x) - 4); c.lineTo(W, ALT); c.fill();
  // casas da frente, com laje e caixa d'água
  [[-6, 74, 92, '#c4604f'], [66, 58, 118, '#d99a4e'], [122, 78, 86, '#5f9c93'], [198, 62, 126, '#b8566c'], [258, 76, 96, '#d6b45e'], [332, 70, 114, '#c26a48']].forEach(([x, w, h, k], i) => { const y = ALT - h - 28; c.fillStyle = k; c.fillRect(x, y, w, h + 28); if (i % 2 === 0) { c.fillStyle = 'rgba(90,30,20,.22)'; for (let b = 0; b < h; b += 7) for (let a = (b / 7 & 1) * 7; a < w; a += 14) c.fillRect(x + a, y + b, 13, 1); } c.fillStyle = esc ? 'rgba(40,14,74,.55)' : 'rgba(40,14,74,.12)'; c.fillRect(x, y, w, h + 28); c.fillStyle = 'rgba(20,6,40,.24)'; c.fillRect(x + w - 13, y, 13, h + 28); c.fillStyle = esc ? '#7b6a86' : '#d8cdbd'; c.fillRect(x - 3, y - 5, w + 6, 7); c.fillStyle = 'rgba(0,0,0,.22)'; c.fillRect(x, y + 2, w, 4); for (let a = x + 9; a < x + w - 22; a += 22) for (let b = y + 16; b < ALT - 60; b += 30) jan(a, b, 12, 14);
    if (i % 2) { const a = x + w * .3; c.fillStyle = esc ? '#2b5688' : '#3b86cf'; c.beginPath(); c.moveTo(a, y - 25); c.lineTo(a + 28, y - 25); c.lineTo(a + 25, y - 5); c.lineTo(a + 3, y - 5); c.fill(); c.fillStyle = esc ? '#3d6da3' : '#6bb0ec'; c.beginPath(); c.ellipse(a + 14, y - 25, 15.5, 4.5, 0, 0, 7); c.fill(); } else { c.strokeStyle = esc ? '#cbb8d8' : '#6a5560'; c.lineWidth = 1.3; const a = x + w * .62; c.beginPath(); c.moveTo(a, y - 5); c.lineTo(a, y - 34); [-30, -25, -20].forEach((q, j) => { c.moveTo(a - 9 + j * 2, y + q); c.lineTo(a + 9 - j * 2, y + q); }); c.stroke(); } });
  // laje de onde se solta pipa
  const y = ALT - 52; c.fillStyle = degrade(c, 0, y, 0, ALT, esc ? '#6b5877' : '#b9a79c', esc ? '#392c4c' : '#7d6a6b'); c.fillRect(0, y, W, 52); c.fillStyle = esc ? '#8f7a9c' : '#e2d5c5'; c.fillRect(0, y - 4, W, 6); c.fillStyle = 'rgba(30,10,40,.16)'; for (let a = 0; a < W; a += 28) for (let b = 0; b < 3; b++) c.fillRect(a + (b % 2) * 14, y + 14 + b * 13, 27, 1.4); [[36, '#d9574a'], [206, '#4c9be0'], [262, '#d9574a']].forEach(([x, k]) => { c.fillStyle = k; c.beginPath(); c.moveTo(x, y - 15); c.lineTo(x + 18, y - 15); c.lineTo(x + 15, y - 3); c.lineTo(x + 3, y - 3); c.fill(); c.fillStyle = esc ? '#3b7a5a' : '#4faa62'; for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(x + 9 + (i - 2.5) * 4, y - 22 - (i % 3) * 3, 3, 9, (i - 2.5) * .32, 0, 7); c.fill(); } });
}); }
function ceu(c) {
  const H = K.H, f = clamp(1 - tempo / 60, 0, 1); if (!dia) { dia = cidade(0); noite = cidade(1); nuvens = [nuvem(3, '#fff6ea', '#e9b9a4'), nuvem(8, '#fffaf2', '#d9b4bd'), nuvem(21, '#fff0df', '#e6a894')]; sol = luz(190, '255,214,130', .55); }
  const g = c.createLinearGradient(0, 0, 0, H - 120); g.addColorStop(0, `hsl(${lerp(212, 250, f)} ${lerp(68, 48, f)}% ${lerp(44, 23, f)}%)`); g.addColorStop(.42, `hsl(${lerp(199, 300, f)} ${lerp(68, 36, f)}% ${lerp(64, 44, f)}%)`); g.addColorStop(.72, `hsl(${lerp(38, 12, f)} ${lerp(82, 82, f)}% ${lerp(76, 62, f)}%)`); g.addColorStop(1, '#ffb45e'); c.fillStyle = g; c.fillRect(-12, -12, W + 24, H + 24);
  if (f > .5) { c.fillStyle = '#fff'; for (let i = 0; i < 26; i++) { c.globalAlpha = (f - .5) * 1.5 * (.5 + .5 * Math.sin(t * 2 + i)); c.fillRect((i * 97) % W, 70 + (i * 53) % 210, 1.8, 1.8); } c.globalAlpha = 1; }
  const sx = W * .66, sy = lerp(H * .5, H - 215, f); c.globalCompositeOperation = 'lighter'; poe(c, sol, sx - 190, sy - 190); c.globalCompositeOperation = 'source-over'; c.fillStyle = '#fff6cf'; c.beginPath(); c.arc(sx, sy, 30, 0, 7); c.fill();
  c.globalAlpha = lerp(.95, .6, f); nuvens.forEach((n, i) => { const x = ((i * 190 + t * (4 + i * 3)) % 620) - 200; poe(c, n, x, 118 + i * 92 + (i % 2) * 30, 1.15 - i * .2); }); c.globalAlpha = 1;
  c.strokeStyle = 'rgba(40,24,60,.6)'; c.lineWidth = 1.8; for (let i = 0; i < 5; i++) { const x = ((t * 15 + i * 21) % 520) - 60, y = H * .38 + i * 9 + Math.sin(t + i) * 5, b = Math.sin(t * 8 + i) * 3; c.beginPath(); c.moveTo(x - 6, y - b); c.quadraticCurveTo(x - 2, y - 3, x, y); c.quadraticCurveTo(x + 2, y - 3, x + 6, y - b); c.stroke(); }
  poe(c, dia, 0, H - ALT); if (f > .02) { c.globalAlpha = f; poe(c, noite, 0, H - ALT); c.globalAlpha = 1; } c.fillStyle = '#392c4c'; c.fillRect(-12, H, W + 24, 14);
}
// quem segura a linha: corpo inclina e o braço acompanha a pipa
function gente(c, p, cor, n) {
  const x = p.ax, y = K.H - 50, l = p.x < x ? -1 : 1, a = clamp((p.x - x) / 260, -.3, .3), pux = clamp(rap(p) / 500, 0, 1); c.fillStyle = 'rgba(20,8,40,.3)'; c.beginPath(); c.ellipse(x, y + 1, 15, 3.5, 0, 0, 7); c.fill(); c.save(); c.translate(x, y); c.lineCap = 'round'; const pele = PELE[n % 5], L = (w, k, ...q) => { c.strokeStyle = k; c.lineWidth = w; c.beginPath(); c.moveTo(q[0], q[1]); for (let i = 2; i < q.length; i += 2) c.lineTo(q[i], q[i + 1]); c.stroke(); };
  L(5, pele, -4, -14, -6 - l * 2, -2); L(5, pele, 4, -14, 6 - l, -2); L(5, '#fff', -7 - l * 2, -1, -3 - l * 2, -1); L(5, '#fff', 5 - l, -1, 9 - l, -1); L(9, '#2b3a67', -3, -19, -4, -13); L(9, '#2b3a67', 3, -19, 4, -13); c.rotate(a * .6 - l * pux * .18); c.fillStyle = degrade(c, -8, 0, 8, 0, cor, cor); c.beginPath(); c.roundRect(-8, -36, 16, 19, 5); c.fill(); c.fillStyle = 'rgba(0,0,0,.16)'; c.beginPath(); c.roundRect(l > 0 ? -8 : 3, -36, 5, 19, 4); c.fill();
  L(5, pele, -l * 5, -32, -l * 1, -25, l * 9, -29 - pux * 2); L(5, pele, l * 5, -32, l * 12, -35, l * 13, -44 + pux * 6); c.fillStyle = '#e8d2a4'; c.beginPath(); c.roundRect(l * 9 - 4, -33 - pux * 2, 8, 7, 2); c.fill(); c.fillStyle = pele; c.beginPath(); c.arc(l, -43, 7.6, 0, 7); c.fill(); c.fillStyle = n % 2 ? '#26161a' : cor; c.beginPath(); c.arc(l, -45, 8, Math.PI, 0); c.fill(); if (n % 2 === 0) { c.beginPath(); c.roundRect(l > 0 ? 1 : -13, -46.500, 12, 3.4, 1.7); c.fill(); } c.fillStyle = '#1c1018'; c.beginPath(); c.arc(l * 4.6, -42, 1.2, 0, 7); c.fill(); c.restore();
}
function desenha(c) {
  ceu(c); for (const q of caidas) pipa(c, q); for (const r of riv) { linha(c, r, r.cor[0]); gente(c, r, r.cor[0], r.m + 1); } linha(c, eu, '#ffe680'); gente(c, eu, '#ffd23e', 0);
  for (const r of riv) { pipa(c, r); if (r.y > 60) { c.font = '700 15px Gabarito'; c.textAlign = 'center'; c.lineWidth = 4; c.strokeStyle = 'rgba(10,14,34,.85)'; c.strokeText(r.nome, r.x, r.y - 48); c.fillStyle = '#fff'; c.fillText(r.nome, r.x, r.y - 48); barra(c, r.x, r.y - 38, 46, r.linha, '#ff7a6a'); } }
  pipa(c, eu, 1.12); barra(c, eu.x, eu.y - 42, 54, eu.linha, eu.linha < .35 ? '#ff4040' : '#7ef0c0'); barra(c, eu.x, eu.y - 33, 54, eu.forca, '#ffd23e');
  for (const r of riv) if (r.cruz) { c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.arc(...r.cruz, 4 + Math.sin(t * 40) * 2, 0, 7); c.fill(); c.globalCompositeOperation = 'lighter'; pass = pass || luz(46, '255,220,120', .9); poe(c, pass, r.cruz[0] - 46, r.cruz[1] - 46); c.globalCompositeOperation = 'source-over'; }
  vinheta(c, .26); fx.parts(c); fx.textos(c);
  if (J && J.estado() === 'jogo') { if (cortes === 0 && t < 14) escreve(c, riv.some(r => r.cruz) ? 'Puxe rápido para cortar!' : 'Passe por cima da linha dele', W / 2, K.H - 22, 17); else if (eu.forca < .12) escreve(c, 'Sem força! Descanse o dedo', W / 2, K.H - 22, 17, '#ffd23e'); }
}
var J = null;
J = K.Jogo({ id: 'pipa', nome: 'Rei da Pipa', unidade: 'Pontos', como: 'Arraste para guiar sua pipa. Cruze a linha do rival e puxe rápido: quem passa mais depressa corta. Depois pegue a pipa que cai.', novo, passo, desenha, ocioso: dt => { t += dt; eu.alvo = [W * (.5 + .28 * Math.sin(t * .8)), K.H * .28 + Math.sin(t * 1.7) * 36]; voa(eu, dt, 300); },
  hud: () => [['tempo', Math.ceil(tempo)], ['pontos', pontos]],
  desce: (x, y) => { dedo = [x, y]; eu.alvo = [eu.x, eu.y]; }, move: (x, y) => { if (!dedo) return; eu.alvo[0] = clamp(eu.alvo[0] + (x - dedo[0]) * 1.55, 10, W - 10); eu.alvo[1] = clamp(eu.alvo[1] + (y - dedo[1]) * 1.55, 90, chao() - 90); dedo = [x, y]; }, sobe: () => { dedo = null; } });
J.t = () => ({ eu, riv, caidas, tempo, cortes, pontos, nivel });
})();
