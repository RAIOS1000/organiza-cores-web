// Entrega no Grau: segurar empina, soltar freia e desce. O lanche sente tudo.
(function () {
'use strict';
const { W, clamp, lerp, rnd, som, treme, fx, escreve } = K;
const EQ = 1.02, CAI = 1.72, BX = 112, ENTRE = 58;
const PEDIDOS = ['um açaí', 'duas coxinhas', 'uma sopa', 'um bolo de festa', 'uma pizza', 'três sucos', 'uma feijoada', 'um pudim'];
const FALAS = { otimo: ['Chegou inteiro? Milagre!', 'Quentinho! Toma um extra.', 'Você é artista, menino!'], bom: ['Deu uma misturada, mas serve.', 'O molho veio por fora, né?', 'Tá bom. Já vi pior.'], ruim: ['Isso era uma pizza?', 'Pedi sopa, veio pintura.', 'Vou comer de colher.'] };
let x, v, ang, om, seg, lanche, gorj, grau, mult, t, ent, ini, fimE, casa, obs, cao, fala, perdeuE, bx0, caiu, quica, entregas, rodou, melhor, dica;
const chao = X => K.H * .69 - (Math.sin(X * .0031) * 26 + Math.sin(X * .0077 + 1) * 11) * clamp((X - 900) / 2600, 0, 1);
const decl = X => Math.atan2(chao(X + 8) - chao(X - 8), 16);
function novo() { x = 0; v = 150; ang = om = 0; seg = false; lanche = 100; gorj = 0; grau = 0; mult = 1; t = 0; ent = 0; entregas = 0; obs = []; cao = null; fala = null; caiu = 0; quica = 0; rodou = 0; melhor = 0; dica = 0; trecho(260); }
function trecho(de) {
  ini = de; perdeuE = 0; const n = ent; fimE = ini + 3000 + Math.min(1800, n * 260); casa = fimE; let p = ini + (n ? 520 : 1000), ult = '';
  while (p < fimE - 420) { const tipo = n > 0 && ult !== 'galho' && Math.random() < .34 ? 'galho' : Math.random() < .5 ? 'buraco' : 'lomba'; obs.push({ x: p, tipo }); ult = tipo; p += rnd(430, 660) * lerp(1.12, .84, clamp(n / 8, 0, 1)); }
  if (n > 0 && n % 2 === 1) cao = { em: ini + rnd(700, 1300), d: 190, on: 0 };
}
function passo(dt) {
  t += dt; if (fala && (fala.t -= dt) < 0) fala = null; quica = Math.max(0, quica - dt * 5);
  if (caiu > 0) { caiu -= dt; v = lerp(v, 0, dt * 5); x += v * dt; if (caiu <= 0) { if (lanche <= 0) return acabou(); ang = om = 0; v = 130; } return; }
  const noGrau = ang > .34, alvoV = 188 + Math.min(170, ent * 12) + (noGrau ? 46 : 0); v += (alvoV - v) * dt * 1.5; x += v * dt; rodou += v * dt / 12;
  const d = decl(x), a = ang - d * .55; if (ang > 0 || seg) { om += ((seg ? 5.5 : -2.5) - 4.3 * Math.sin(EQ - a) - om * 1.05) * dt; ang += om * dt; }
  if (ang <= 0) { if (om < -2.1) { fere((-om - 1.9) * 9, 'Baque!'); som.baque(); fx.treme(4); quica = 1; } ang = 0; om = Math.max(0, om); }
  if (noGrau) { grau += dt; const bom = ang > .72 && ang < 1.3; const m = Math.min(5, 1 + Math.floor(grau / 1.8)); if (m > mult) { som.ponto(m * 2); fx.texto(BX + 60, sy() - 130, 'Grau x' + m, '#ffcf5a', 24); } mult = m; gorj += dt * mult * (bom ? 1.5 : .8); melhor = Math.max(melhor, grau); } else { if (grau > 3) fx.texto(BX + 70, sy() - 120, grau.toFixed(1).replace('.', ',') + ' s de grau', '#fff', 20); grau = 0; mult = 1; }
  if (ang > CAI) { caiu = 1.25; fere(ent ? 28 : 18, 'Caiu de costas!'); som.erro(); som.baque(); fx.treme(12); treme([80, 40, 120]); fx.solta(BX, sy() - 20, 26, ['#e2574c', '#ffd98a', '#7cc46a', '#fff'], 260); grau = 0; mult = 1; cao = null; return; }
  const fx0 = x + Math.cos(ang) * ENTRE;
  for (const o of obs) { if (o.ok) continue; if (o.tipo === 'galho') { if (x + 34 >= o.x) { o.ok = 1; if (ang > .62) { fere(20, 'Bateu no varal!'); om = -1.6; ang = Math.min(ang, .8); bate(); o.caiu = 1; } else passou('Por baixo!'); } } else if (fx0 >= o.x) { o.ok = 1; if (ang < .2) { fere(o.tipo === 'buraco' ? 20 : 15, o.tipo === 'buraco' ? 'Buraco!' : 'Lombada!'); v *= .62; quica = 1; bate(); } else passou('Passou!'); } }
  obs = obs.filter(o => o.x > x - 260);
  if (cao) { if (!cao.on && x > cao.em) { cao.on = 7; som.nota(300, .1, .25, 'sawtooth', 200); som.nota(320, .12, .25, 'sawtooth', 190, .18); fx.texto(W / 2, 170, 'Cachorro! Fuja no grau', '#ffcf5a', 22); } if (cao.on) { cao.on -= dt; cao.d += (noGrau ? 52 : -44) * dt; cao.d = Math.min(200, cao.d); if (Math.random() < dt * 1.6) som.nota(rnd(260, 330), .09, .16, 'sawtooth', 190); if (cao.d < 34) { fere(18, 'Mordeu a marmita!'); bate(); cao = null; } else if (cao.on <= 0) { gorj += 5; fx.texto(BX + 40, sy() - 110, 'Escapou! +R$ 5', '#8df0b4', 22); som.ponto(5); cao = null; } } }
  if (x > casa) entrega(); if (lanche <= 0 && caiu <= 0) acabou();
}
const sy = () => K.H * .69;
function passou(s) { gorj += .5 * mult; fx.texto(BX + 90, sy() - 96, s, '#8df0b4', 17); som.toque(); }
function bate() { som.erro(); fx.treme(7); treme(50); }
function fere(n, s) { lanche = Math.max(0, lanche - n); perdeuE += n; fx.texto(BX + 60, sy() - 150, s, '#ff9a86', 23); fx.solta(BX - 14, sy() - 66, 9, ['#e2574c', '#ffd98a', '#7cc46a'], 150); }
function entrega() { const tipo = perdeuE < 12 ? 'otimo' : perdeuE < 45 ? 'bom' : 'ruim', ex = { otimo: 15, bom: 7, ruim: 2 }[tipo] + ent * 2; gorj += ex; entregas++; fala = { s: FALAS[tipo][Math.random() * 3 | 0], t: 3.4, ex, x: casa + 46 }; som.festa(); treme(30); lanche = Math.min(100, lanche + 22); fx.solta(W * .6, sy() - 60, 20, ['#ffcf5a', '#8df0b4', '#fff'], 220); fx.texto(W / 2, 150, 'Entregue! +R$ ' + ex, '#ffcf5a', 27); ent++; trecho(casa + 160); }
function acabou() { J.fim(Math.floor(gorj), `O lanche virou farofa. Foram ${entregas} ${entregas === 1 ? 'entrega' : 'entregas'}, e seu melhor grau durou ${melhor.toFixed(1).replace('.', ',')} segundos.`); }
// ---------- desenho ----------
const X = wx => wx - x + BX;
const casaCor = ['#d9665b', '#3f9c8f', '#e0a33a', '#6d7fd1', '#c96a9b'];
function cena(c) {
  const H = K.H, g = c.createLinearGradient(0, 0, 0, H * .7); g.addColorStop(0, '#35205c'); g.addColorStop(.5, '#a03f72'); g.addColorStop(1, '#ffa45c'); c.fillStyle = g; c.fillRect(-14, -14, W + 28, H + 28);
  c.fillStyle = '#ffe2a0'; c.beginPath(); c.arc(W * .74, H * .4, 44, 0, 7); c.fill();
  c.fillStyle = '#74346b'; c.beginPath(); c.moveTo(-14, H); for (let i = -14; i <= W + 14; i += 14) c.lineTo(i, H * .47 - Math.sin((i + x * .06) * .012) * 34 - Math.sin((i + x * .06) * .031) * 12); c.lineTo(W + 14, H); c.fill();
  for (let k = Math.floor(x * .3 / 46) - 1; k < (x * .3 + W) / 46 + 1; k++) { const px = k * 46 - x * .3, h = 60 + (k * 37 % 50 + 50) % 50; c.fillStyle = k % 2 ? '#532a5e' : '#5e3065'; c.fillRect(px, H * .62 - h, 47, h + 120); c.fillStyle = '#ffcf7a'; for (let j = 0; j < 4; j++) if ((k * 13 + j * 7) % 3) c.fillRect(px + 8 + (j % 2) * 18, H * .62 - h + 14 + (j >> 1) * 22, 9, 11); }
  for (let k = Math.floor((x - BX) / 170) - 1; k < (x + W) / 170 + 1; k++) { const wx = k * 170, px = X(wx), y = chao(wx + 60), h = 92 + ((k * 53) % 40 + 40) % 40, cor = casaCor[((k % 5) + 5) % 5]; c.fillStyle = cor; c.fillRect(px, y - h - 20, 124, h + 60); c.fillStyle = 'rgba(30,12,44,.34)'; c.fillRect(px, y - h - 20, 124, h + 60); c.fillStyle = '#3c2046'; c.fillRect(px - 5, y - h - 28, 134, 10); c.fillStyle = '#ffd68a'; c.fillRect(px + 14, y - h + 8, 28, 26); c.fillStyle = '#2f1a3a'; c.fillRect(px + 74, y - 66, 32, 60); }
  c.fillStyle = '#8b7f93'; faixa(c, -14, 13); c.fillStyle = '#41364e'; faixa(c, 0, 400); c.strokeStyle = '#ffcf5a'; c.lineWidth = 4; c.setLineDash([30, 26]); c.lineDashOffset = (x - BX) % 56; c.beginPath(); for (let i = -14; i <= W + 14; i += 14) c.lineTo(i, chao(i + x - BX) + 74); c.stroke(); c.setLineDash([]);
}
function faixa(c, off) { const H = K.H; c.beginPath(); c.moveTo(-14, H + 14); for (let i = -14; i <= W + 14; i += 12) c.lineTo(i, chao(i + x - BX) + off); c.lineTo(W + 14, H + 14); c.fill(); }
function roda(c, px, py) { c.strokeStyle = '#17121f'; c.lineWidth = 5; c.beginPath(); c.arc(px, py, 17, 0, 7); c.stroke(); c.strokeStyle = '#d8d2e2'; c.lineWidth = 1.3; c.beginPath(); for (let i = 0; i < 4; i++) { const a = rodou + i * .785; c.moveTo(px - Math.cos(a) * 15, py - Math.sin(a) * 15); c.lineTo(px + Math.cos(a) * 15, py + Math.sin(a) * 15); } c.stroke(); }
function bike(c) {
  const y = chao(x), d = decl(x), giro = caiu > 0 ? Math.min(2.3, CAI + (1.25 - caiu) * 2) : ang; c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(BX + 26, y + 4, 44, 6, d, 0, 7); c.fill();
  c.save(); c.translate(BX, y - 19 - Math.abs(Math.sin(quica * 6)) * quica * 7); c.rotate(d - giro); const L = (...p) => { c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.stroke(); };
  roda(c, 0, 0); roda(c, ENTRE, 0); c.lineCap = c.lineJoin = 'round'; c.strokeStyle = '#25c2a0'; c.lineWidth = 5; L(0, 0, 24, 1, 44, -27, 15, -26, 0, 0); L(24, 1, 13, -33); c.strokeStyle = '#e9e3f2'; c.lineWidth = 4; L(ENTRE, 0, 45, -33, 40, -42); c.strokeStyle = '#17121f'; c.lineWidth = 5; L(6, -35, 21, -35); L(36, -43, 46, -43);
  // caixa do lanche
  const tomb = (100 - lanche) / 100; c.save(); c.translate(-9, -44); c.rotate(-.04 - Math.sin(t * 15) * .02 * (1 + om * om)); c.fillStyle = '#ff7a1f'; c.beginPath(); c.roundRect(-19, -32, 34, 34, 5); c.fill(); c.fillStyle = '#ffe2a0'; c.fillRect(-19, -20, 34, 5); if (tomb > .3) { c.fillStyle = '#7cc46a'; c.fillRect(-16, -37, 8, 7); c.fillStyle = '#e2574c'; c.fillRect(-3, -38, 9, 8); } if (tomb > .62) { c.fillStyle = '#ffd98a'; c.fillRect(-22, -6, 5, 16); } c.restore();
  // entregador
  const inc = clamp(ang, 0, 1.3), hx = 15 + inc * 3, hy = -72; c.strokeStyle = '#263a78'; c.lineWidth = 9; const pe = Math.sin(rodou) * 5; L(14, -39, 30, -20 + pe, 24, 1 + pe); c.strokeStyle = '#ffd23e'; c.lineWidth = 15; L(14, -43, hx + 2, -62); c.strokeStyle = '#7a4a2e'; c.lineWidth = 6; L(hx + 4, -62, 28, -51, 42, -44); c.fillStyle = '#7a4a2e'; c.beginPath(); c.arc(hx + 6, hy - 8, 10, 0, 7); c.fill(); c.fillStyle = '#e53d55'; c.beginPath(); c.arc(hx + 5, hy - 11, 12, Math.PI * .98, Math.PI * 2.02); c.fill(); c.fillRect(hx + 14, hy - 13, 7, 4); c.fillStyle = '#17121f'; c.fillRect(hx + 11, hy - 8, 3, 3); if (caiu > 0 || om > 2) { c.beginPath(); c.arc(hx + 12, hy - 1, 3, 0, 7); c.fill(); }
  c.restore();
  // medidor do equilíbrio
  if (ang > .05 && caiu <= 0) { const R = 84; c.lineCap = 'butt'; c.lineWidth = 9; const arco = (a, b, cor) => { c.strokeStyle = cor; c.beginPath(); c.arc(BX, y - 19, R, d - b, d - a); c.stroke(); }; c.globalAlpha = .92; arco(0, .34, 'rgba(20,12,34,.55)'); arco(.34, .72, '#ffcf5a'); arco(.72, 1.3, '#4fe08c'); arco(1.3, CAI, '#ff5a4a'); c.globalAlpha = 1; const a = d - ang; c.strokeStyle = '#fff'; c.lineWidth = 5; c.beginPath(); c.moveTo(BX + Math.cos(a) * (R - 10), y - 19 + Math.sin(a) * (R - 10)); c.lineTo(BX + Math.cos(a) * (R + 11), y - 19 + Math.sin(a) * (R + 11)); c.stroke(); }
}
function objeto(c, o) { const px = X(o.x), y = chao(o.x); if (px < -60 || px > W + 80) return;
  if (o.tipo === 'buraco') { c.fillStyle = '#140d1c'; c.beginPath(); c.ellipse(px, y + 6, 25, 8, 0, 0, 7); c.fill(); c.strokeStyle = '#9c8fae'; c.lineWidth = 3; c.stroke(); aviso(c, px, y - 78, 'cima'); }
  else if (o.tipo === 'lomba') { c.fillStyle = '#ffcf5a'; c.beginPath(); c.ellipse(px, y + 3, 24, 13, 0, Math.PI, 0); c.fill(); c.fillStyle = '#17121f'; [-14, -2, 10].forEach(a => c.fillRect(px + a, y - 8, 5, 11)); aviso(c, px, y - 78, 'cima'); }
  else { const h = 118, r = o.caiu ? 34 : 0; c.strokeStyle = '#d8d2e2'; c.lineWidth = 4; c.beginPath(); c.moveTo(px - 4, y); c.lineTo(px - 4, y - h - 14); c.moveTo(px + 78, y); c.lineTo(px + 78, y - h - 14); c.stroke(); c.lineWidth = 2; c.beginPath(); c.moveTo(px - 4, y - h - 12); c.quadraticCurveTo(px + 37, y - h + 2 + r, px + 78, y - h - 12); c.stroke(); [['#fff', 6], ['#5ac8e8', 28], ['#ff7aa8', 52]].forEach(([k, a]) => { c.fillStyle = k; c.fillRect(px + a, y - h - 7 + r * .6, 17, 25); }); aviso(c, px + 37, y - h - 44, 'baixo'); } }
function aviso(c, px, y, l) { c.fillStyle = l === 'cima' ? '#4fe08c' : '#ff7a6a'; c.strokeStyle = '#17121f'; c.lineWidth = 3; const s = l === 'cima' ? -1 : 1, b = Math.sin(t * 7) * 3; c.beginPath(); c.moveTo(px, y + s * 13 + b); c.lineTo(px + 14, y - s * 2 + b); c.lineTo(px + 6, y - s * 2 + b); c.lineTo(px + 6, y - s * 14 + b); c.lineTo(px - 6, y - s * 14 + b); c.lineTo(px - 6, y - s * 2 + b); c.lineTo(px - 14, y - s * 2 + b); c.closePath(); c.stroke(); c.fill(); }
function cachorro(c) { const px = BX - cao.d + 8, y = chao(x - cao.d), k = Math.sin(t * 22) * 7; c.fillStyle = '#e8b06a'; c.beginPath(); c.ellipse(px, y - 20, 20, 9, 0, 0, 7); c.fill(); c.beginPath(); c.arc(px + 20, y - 29, 9, 0, 7); c.fill(); c.fillRect(px + 24, y - 29, 12, 6); c.strokeStyle = '#e8b06a'; c.lineWidth = 5; c.beginPath(); c.moveTo(px - 13, y - 16); c.lineTo(px - 13 + k, y); c.moveTo(px + 13, y - 16); c.lineTo(px + 13 - k, y); c.moveTo(px - 18, y - 24); c.lineTo(px - 28, y - 36 + k * .5); c.stroke(); c.fillStyle = '#2a1722'; c.fillRect(px + 33, y - 30, 4, 4); c.fillRect(px + 21, y - 33, 3, 3); c.beginPath(); c.moveTo(px + 13, y - 37); c.lineTo(px + 11, y - 24); c.lineTo(px + 19, y - 34); c.fill(); }
function cliente(c) { const px = X((fala ? fala.x : casa + 46)), y = chao(fala ? fala.x : casa + 46); if (px < -160 || px > W + 60) return; c.fillStyle = '#5b3320'; c.beginPath(); c.arc(px, y - 52, 9, 0, 7); c.fill(); c.fillStyle = '#e8e2f2'; c.beginPath(); c.arc(px, y - 57, 9, Math.PI, 0); c.fill(); c.fillStyle = '#d94f8a'; c.fillRect(px - 10, y - 42, 20, 28); c.fillStyle = '#5b3320'; c.fillRect(px - 7, y - 14, 5, 14); c.fillRect(px + 2, y - 14, 5, 14); if (!fala) { c.strokeStyle = '#5b3320'; c.lineWidth = 5; c.beginPath(); c.moveTo(px - 8, y - 38); c.lineTo(px - 20, y - 56 + Math.sin(t * 9) * 6); c.stroke(); } }
function balao(c) { c.font = '700 18px Gabarito'; const w = Math.min(W - 28, c.measureText(fala.s).width + 32), bx = clamp(X(fala.x) - w / 2, 14, W - 14 - w), y = K.H * .69 - 212; c.fillStyle = '#fff'; c.beginPath(); c.roundRect(bx, y, w, 42, 12); c.fill(); c.fillStyle = '#2a1a35'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(fala.s, bx + w / 2, y + 22); }
function desenha(c) {
  cena(c); obs.forEach(o => objeto(c, o)); cliente(c); if (cao && cao.on) cachorro(c); bike(c); if (fala) balao(c); fx.parts(c); fx.textos(c);
  if (J && J.estado() === 'jogo') { const H = K.H, p = clamp((x - ini) / (fimE - ini), 0, 1); c.fillStyle = 'rgba(20,12,34,.72)'; c.beginPath(); c.roundRect(14, H - 92, W - 28, 74, 14); c.fill(); c.font = '700 17px Gabarito'; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.fillStyle = '#fff'; c.fillText('Levando ' + PEDIDOS[ent % PEDIDOS.length], 28, H - 66); c.textAlign = 'right'; c.fillText(`Lanche ${Math.ceil(lanche)}%`, W - 28, H - 66); c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(28, H - 54, W - 56, 9); c.fillStyle = lanche > 35 ? '#4fe08c' : '#ff5a4a'; c.fillRect(28, H - 54, (W - 56) * lanche / 100, 9); c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(28, H - 35, W - 56, 5); c.fillStyle = '#ffcf5a'; c.fillRect(28, H - 35, (W - 56) * p, 5); c.beginPath(); c.arc(28 + (W - 56) * p, H - 32.5, 7, 0, 7); c.fill();
    if (!ent && x < 1200) escreve(c, ang < .34 ? 'Segure para empinar' : ang < 1.25 ? 'Toques curtos no verde' : 'Solte!', W / 2, Math.min(H * .69 + 124, H - 112), 19, ang > 1.25 ? '#ff9a86' : '#fff'); }
}
var J = null; const aperta = () => { if (!seg) { seg = true; if (ang <= .05 && caiu <= 0) om = Math.max(om, 1.15); } };
J = K.Jogo({ id: 'grau', nome: 'Entrega no Grau', unidade: 'Gorjetas', mostra: r => 'R$ ' + r, como: 'Segure para empinar e solte para baixar. Levante a roda nos buracos, abaixe nos varais e não derrube o lanche.', novo, passo, desenha, ocioso: dt => { t += dt; rodou += dt * 14; x += dt * 120; obs = []; casa = x + 9999; ang = .8 + Math.sin(t * 1.6) * .18; },
  hud: () => [['gorjeta', 'R$ ' + Math.floor(gorj)], ['grau', 'x' + mult]], desce: aperta, sobe: () => { seg = false; }, tecla: (k, b) => { if (k === ' ' || k === 'ArrowUp') { b ? aperta() : seg = false; return true; } } });
J.t = () => ({ x, ang, om, lanche, gorj, ent, entregas, obs, cao, melhor, t }); J.seg = b => b ? aperta() : (seg = false);
})();
