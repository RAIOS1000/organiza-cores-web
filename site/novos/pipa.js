// Rei da Pipa: linhas que se cruzam desgastam; quem passa mais rápido corta.
(function () {
'use strict';
const { W, clamp, lerp, rnd, som, treme, fx, escreve } = K;
const NOMES = ['Dedé', 'Bia', 'Juca', 'Seu Nilo', 'Lara', 'Tonho', 'Mel', 'Caju', 'Dona Zefa', 'Ravi'];
const PAPEL = [['#e8344e', '#fff3d6'], ['#1d7a5f', '#ffd23e'], ['#6a35b8', '#ff9ac1'], ['#f0632b', '#22304f'], ['#1787c9', '#fff'], ['#202437', '#e8344e']];
let eu, riv, caidas, tempo, cortes, pontos, combo, nivel, vento, t, dedo, espera, fagulha, fala;
const nova = (x, y, ax, cor) => ({ x, y, vx: 0, vy: 0, ax, ang: 0, linha: 1, forca: 1, cor, rab: Array.from({ length: 9 }, (_, i) => [x, y + 12 + i * 9]), alvo: [x, y] });
function novo() { eu = nova(W * .3, K.H * .5, W * .28, ['#ffd23e', '#1b57c4']); riv = []; caidas = []; tempo = 60; cortes = pontos = combo = 0; nivel = 0; vento = 0; t = 0; dedo = null; espera = 1.2; fagulha = 0; fala = 0; }
function chamaRival() { const d = Math.min(1, nivel / 12), lado = riv.length ? (riv[0].ax > W / 2 ? .1 : .86) : (nivel % 3 === 2 ? .06 : .8), r = nova(W * lado, -40, W * lado, PAPEL[nivel % PAPEL.length]); Object.assign(r, { nome: NOMES[nivel % NOMES.length], vel: lerp(190, 390, d), fome: lerp(2.6, .9, d), plano: 'chega', rel: 1, resist: lerp(.75, 1.25, d) }); r.alvo = [W * rnd(.55, .8), K.H * rnd(.25, .4)]; riv.push(r); nivel++; }
// linha com barriga, em pontos
const chao = () => K.H - 74;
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
function pipa(c, p, tam = 1) {
  c.lineWidth = 2; c.strokeStyle = p.cor[1]; c.beginPath(); c.moveTo(p.x - Math.sin(p.ang) * 20, p.y + Math.cos(p.ang) * 20); p.rab.forEach(r => c.lineTo(r[0], r[1])); c.stroke();
  p.rab.forEach((r, i) => { if (i % 2) { c.fillStyle = p.cor[i % 4 === 1 ? 0 : 1]; c.fillRect(r[0] - 6, r[1] - 2.5, 12, 5); } });
  c.save(); c.translate(p.x, p.y); c.rotate(p.ang); c.scale(tam, tam); const q = (a, b, d, cor) => { c.fillStyle = cor; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.lineTo(...d); c.fill(); };
  q([0, -23], [21, -2], [0, -2], p.cor[0]); q([0, -23], [-21, -2], [0, -2], p.cor[1]); q([0, 24], [21, -2], [0, -2], p.cor[1]); q([0, 24], [-21, -2], [0, -2], p.cor[0]);
  c.strokeStyle = 'rgba(20,20,40,.75)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, -23); c.lineTo(21, -2); c.lineTo(0, 24); c.lineTo(-21, -2); c.closePath(); c.moveTo(0, -23); c.lineTo(0, 24); c.moveTo(-21, -2); c.lineTo(21, -2); c.stroke(); c.restore();
}
function linha(c, p, cor) { const L = pontosLinha(p); c.beginPath(); L.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.strokeStyle = cor; c.globalAlpha = .3; c.lineWidth = 6; c.stroke(); c.globalAlpha = 1; c.lineWidth = 2; c.strokeStyle = p.linha < .35 && Math.sin(t * 22) > 0 ? '#ff4040' : '#fff'; c.stroke(); }
function barra(c, x, y, w, v, cor) { c.fillStyle = 'rgba(10,14,34,.75)'; c.fillRect(x - w / 2 - 2, y - 2, w + 4, 9); c.fillStyle = cor; c.fillRect(x - w / 2, y, w * clamp(v, 0, 1), 5); }
function ceu(c) {
  const H = K.H, f = clamp(1 - tempo / 60, 0, 1), g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `hsl(${lerp(212, 246, f)} 62% ${lerp(45, 27, f)}%)`); g.addColorStop(.55, `hsl(${lerp(200, 330, f)} ${lerp(65, 48, f)}% ${lerp(66, 56, f)}%)`); g.addColorStop(.9, '#ffb35c'); c.fillStyle = g; c.fillRect(-12, -12, W + 24, H + 24);
  c.fillStyle = '#fff0b8'; c.beginPath(); c.arc(W * .62, lerp(H * .6, H - 100, f), 34, 0, 7); c.fill();
  c.fillStyle = 'rgba(255,255,255,.2)'; for (let i = 0; i < 4; i++) { const x = ((i * 137 + t * (5 + i * 2) * (1 + vento * .2)) % 520) - 70, y = 130 + i * 92; c.beginPath(); c.ellipse(x, y, 62, 13, 0, 0, 7); c.ellipse(x + 26, y - 11, 32, 14, 0, 0, 7); c.fill(); }
  const casa = (x, w, h, cor, jan) => { const y = H - h; c.fillStyle = cor; c.fillRect(x, y, w, h); if (jan) { c.fillStyle = '#ffd98a'; for (let a = x + 10; a < x + w - 14; a += 24) for (let b = y + 16; b < H - 12; b += 28) if ((a * 7 + b * 3 | 0) % 5) c.fillRect(a, b, 11, 13); } };
  [[-8, 64, 128], [50, 46, 105], [92, 70, 142], [158, 54, 112], [208, 72, 150], [276, 50, 118], [322, 80, 138]].forEach(([x, w, h], i) => casa(x, w, h, i % 2 ? '#7d4263' : '#8c4a62', 1));
  [[-8, 84, 84], [70, 86, 66], [150, 60, 88], [206, 78, 70], [280, 120, 80]].forEach(([x, w, h], i) => casa(x, w, h, ['#3b2850', '#4a2f58', '#33244a'][i % 3], 0));
  c.fillStyle = '#2f6fb5'; [[24, 84], [168, 88], [330, 80]].forEach(([x, h]) => { c.fillRect(x, H - h - 20, 28, 20); c.fillRect(x - 2, H - h - 24, 32, 5); });
}
function gente(c, x, cor) { const y = chao(); c.fillStyle = '#5b3320'; c.beginPath(); c.arc(x, y - 6, 8, 0, 7); c.fill(); c.fillStyle = cor; c.fillRect(x - 8, y + 2, 16, 22); c.fillRect(x - 2, y - 2, 13, 6); }
function desenha(c) {
  ceu(c); for (const q of caidas) pipa(c, q); for (const r of riv) { linha(c, r, r.cor[0]); gente(c, r.ax, r.cor[0]); } linha(c, eu, '#ffe680'); gente(c, eu.ax, '#ffd23e');
  for (const r of riv) { pipa(c, r); if (r.y > 60) { c.font = '700 15px Gabarito'; c.textAlign = 'center'; c.lineWidth = 4; c.strokeStyle = 'rgba(10,14,34,.85)'; c.strokeText(r.nome, r.x, r.y - 48); c.fillStyle = '#fff'; c.fillText(r.nome, r.x, r.y - 48); barra(c, r.x, r.y - 38, 46, r.linha, '#ff7a6a'); } }
  pipa(c, eu, 1.12); barra(c, eu.x, eu.y - 42, 54, eu.linha, eu.linha < .35 ? '#ff4040' : '#7ef0c0'); barra(c, eu.x, eu.y - 33, 54, eu.forca, '#ffd23e');
  for (const r of riv) if (r.cruz) { c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.arc(...r.cruz, 4 + Math.sin(t * 40) * 2, 0, 7); c.fill(); }
  fx.parts(c); fx.textos(c);
  if (J && J.estado() === 'jogo') { if (cortes === 0 && t < 14) escreve(c, riv.some(r => r.cruz) ? 'Puxe rápido para cortar!' : 'Passe por cima da linha dele', W / 2, K.H - 26, 17); else if (eu.forca < .12) escreve(c, 'Sem força! Descanse o dedo', W / 2, K.H - 26, 17, '#ffd23e'); }
}
var J = null;
J = K.Jogo({ id: 'pipa', nome: 'Rei da Pipa', unidade: 'Pontos', como: 'Arraste para guiar sua pipa. Cruze a linha do rival e puxe rápido: quem passa mais depressa corta. Depois pegue a pipa que cai.', novo, passo, desenha, ocioso: dt => { t += dt; eu.alvo = [W * (.5 + .28 * Math.sin(t * .8)), K.H * .28 + Math.sin(t * 1.7) * 36]; voa(eu, dt, 300); },
  hud: () => [['tempo', Math.ceil(tempo)], ['pontos', pontos]],
  desce: (x, y) => { dedo = [x, y]; eu.alvo = [eu.x, eu.y]; }, move: (x, y) => { if (!dedo) return; eu.alvo[0] = clamp(eu.alvo[0] + (x - dedo[0]) * 1.55, 10, W - 10); eu.alvo[1] = clamp(eu.alvo[1] + (y - dedo[1]) * 1.55, 90, chao() - 90); dedo = [x, y]; }, sobe: () => { dedo = null; } });
J.t = () => ({ eu, riv, caidas, tempo, cortes, pontos, nivel });
})();
