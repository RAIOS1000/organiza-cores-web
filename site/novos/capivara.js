// Capivara Lógica: uma capivara por linha, coluna e cor, sem encostar.
(function () {
'use strict';
const { som, treme, le, grava, icone, acorda, calmo, sprite, poe, sorteio, degrade, luz, nuvem, clamp } = K;
const lago = document.getElementById('lago'), cena = document.getElementById('cena'), F = CAPI.fases, D = CAPI.dia;
const TAU = Math.PI * 2, DPR = Math.min(2, devicePixelRatio || 1);

// ---------- capivara ----------
// Caixa de 100 x 112, de perfil para a direita: focinho quadrado, orelha pequena, olho alto.
const PELO = { claro: '#d79a5e', meio: '#b0713c', escuro: '#7d4925', traco: '#46260f', focinho: '#6a3e22' };
const risca = (c, d, cor, l) => { c.strokeStyle = cor; c.lineWidth = l; c.stroke(new Path2D(d)); };
const pinga = (c, d, cor) => { c.fillStyle = cor; c.fill(new Path2D(d)); };
const bola = (c, x, y, rx, ry, cor, a = 0) => { c.fillStyle = cor; c.beginPath(); c.ellipse(x, y, rx, ry, a, 0, TAU); c.fill(); };
const CABECA = 'M22 44C20 31 27 23 39 22C49 21 57 25 66 29C74 32 82 32 88 34C95 36 98 42 98 50L97 64C96 72 91 76 83 76L66 78C54 83 38 82 30 74C23 67 23 55 22 44Z';
function cabeca(c, o = {}) {
  bola(c, 45, 21, 5.5, 7, PELO.escuro, .25); c.strokeStyle = PELO.traco; c.lineWidth = 2; c.stroke();
  const p = new Path2D(CABECA); c.fillStyle = degrade(c, 40, 20, 52, 82, PELO.claro, PELO.meio, PELO.escuro); c.fill(p);
  c.save(); c.clip(p);
  c.fillStyle = degrade(c, 68, 0, 99, 0, 'rgba(106,62,34,0)', 'rgba(106,62,34,.95)'); c.fillRect(64, 20, 40, 64);
  bola(c, 48, 62, 19, 14, 'rgba(236,178,116,.32)', -.1);
  const R = sorteio(7); c.lineCap = 'round'; c.lineWidth = 1.3;
  for (let i = 0; i < 26; i++) { const x = 24 + R() * 46, y = 30 + R() * 46; c.strokeStyle = i % 2 ? 'rgba(70,38,15,.28)' : 'rgba(255,214,160,.32)'; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 5, y + 2.2); c.stroke(); }
  risca(c, 'M24 41C24 31 31 26 40 25.500C49 25 57 29 66 32.500C75 35.5 82 35 88 37.5', 'rgba(255,226,178,.7)', 3);
  c.restore(); risca(c, CABECA, PELO.traco, 2.6);
  // orelha
  c.save(); c.translate(31, 22); c.rotate(-.35); bola(c, 0, 0, 7.4, 8.6, PELO.meio); c.strokeStyle = PELO.traco; c.lineWidth = 2.3; c.stroke(); bola(c, 1, 1.6, 3.7, 5, '#5a3018'); c.restore();
  // nariz e boca
  bola(c, 91, 44, 3.4, 4.4, '#2a140a', .35); bola(c, 82.5, 42.5, 2, 2.6, '#3a1d0e', .3); bola(c, 90, 42, 1.1, 1.1, 'rgba(255,240,225,.75)');
  const b = o.boca || 'calma'; risca(c, b === 'susto' ? 'M92 67C88 62 82 63 81 67C82 71 88 72 92 67Z' : b === 'feliz' ? 'M96 60C90 67 80 68 70 60' : 'M96 62C89 66 80 66 72 61', PELO.traco, 2.5); if (b === 'susto') pinga(c, 'M92 67C88 62 82 63 81 67C82 71 88 72 92 67Z', '#6d2a22');
  bola(c, 65, 57, 5.4, 3.4, 'rgba(240,120,90,.42)');
  // olho
  const e = o.olho || 'aberto';
  if (e === 'fecha') risca(c, 'M50 42Q55 46.5 60.5 42', PELO.traco, 3); else if (e === 'feliz') risca(c, 'M49.5 43.500Q55 36 61 43.5', PELO.traco, 3.2);
  else { const g = e === 'susto'; bola(c, 55, 40.5, g ? 7 : 5.4, g ? 7 : 5.8, g ? '#fff' : '#1d0e07'); if (g) { c.strokeStyle = PELO.traco; c.lineWidth = 1.8; c.stroke(); bola(c, 56, 41, 3.4, 3.7, '#1d0e07'); } bola(c, 57, 38.5, 1.8, 1.8, '#fff'); if (!g) risca(c, 'M48.5 36.500Q54 32.5 61 36.5', PELO.escuro, 2.8); }
}
// Enfeites: um por área, para cada capivara ter personalidade (e ajudar quem não distingue cores).
const ENFEITE = [
  c => { bola(c, 48, 11, 11, 10.5, '#ff8a1f'); c.strokeStyle = '#a34608'; c.lineWidth = 2; c.stroke(); bola(c, 44, 7, 3.5, 2.6, 'rgba(255,238,190,.75)', -.5); risca(c, 'M48 1L49-3', '#5a3a18', 2.4); pinga(c, 'M49-1C54-9 62-8 64-4C60 1 54 2 49-1Z', '#3f9a4d'); },
  c => { c.save(); c.translate(46, 17); c.rotate(.12); c.fillStyle = '#fff6ea'; c.strokeStyle = '#8c4a4a'; c.lineWidth = 2; c.beginPath(); c.roundRect(-19, -13, 38, 14, 5); c.fill(); c.stroke(); c.fillStyle = '#e2504f'; c.fillRect(-11, -12, 5, 12); c.fillRect(6, -12, 5, 12); risca(c, 'M-18-5.500H18', 'rgba(140,74,74,.45)', 1.6); c.restore(); },
  c => { c.save(); c.translate(43, 15); for (let i = 0; i < 5; i++) { c.rotate(TAU / 5); bola(c, 0, -8.5, 5.6, 7, '#ff77ab'); c.strokeStyle = '#a62c60'; c.lineWidth = 1.5; c.stroke(); } bola(c, 0, 0, 4.6, 4.6, '#ffd84f'); c.restore(); },
  c => { bola(c, 56, 41, 10.5, 10.5, 'rgba(214,244,255,.38)'); c.strokeStyle = '#17313a'; c.lineWidth = 3.4; c.stroke(); risca(c, 'M46 40L31 34', '#17313a', 3.4); risca(c, 'M66 38Q70 34 74 37', '#17313a', 3); risca(c, 'M51 37L56 33', 'rgba(255,255,255,.9)', 2.4); },
  c => { bola(c, 45, 21, 30, 6.5, '#e8bf62', .14); c.strokeStyle = '#8a5c1c'; c.lineWidth = 2; c.stroke(); pinga(c, 'M27 18C28-1 60-1 63 23C52 26 38 24 27 18Z', '#f3d07c'); risca(c, 'M27 18C28-1 60-1 63 23', '#8a5c1c', 2); risca(c, 'M28 14C38 20 52 21 62 19', '#c5402f', 5); },
  c => { pinga(c, 'M24 18C30 3 54-2 70 12C62 22 40 26 24 18Z', '#57b557'); risca(c, 'M24 18C30 3 54-2 70 12C62 22 40 26 24 18Z', '#1f6530', 2); risca(c, 'M24 18Q46 8 70 12M40 13L42 5M52 11L56 4M42 13L50 20', '#1f6530', 1.5); },
  c => { pinga(c, 'M32 12L20 9L31 5Z', '#7a5a2c'); bola(c, 42, 8, 12, 9.5, '#ffd43a', -.1); c.strokeStyle = '#7a5410'; c.lineWidth = 2; c.stroke(); bola(c, 39, 8, 7, 5, '#8a6a36', .3); bola(c, 53, 0, 7.4, 7, '#3b2a1c'); risca(c, 'M46.5-2Q53-7 60-2', '#fff', 2.6); bola(c, 55, 0, 1.7, 1.7, '#fff'); pinga(c, 'M59-1L67 2L59 4Z', '#2a1c12'); },
  c => { pinga(c, 'M25 72C38 84 56 84 68 77L70 86C54 95 34 93 23 82Z', '#e0483e'); risca(c, 'M25 72C38 84 56 84 68 77L70 86C54 95 34 93 23 82Z', '#7c1d18', 2); pinga(c, 'M30 84L24 106L36 108L41 88Z', '#e0483e'); risca(c, 'M30 84L24 106L36 108L41 88Z', '#7c1d18', 2); risca(c, 'M27 97L38 100', '#ffe08a', 3); },
  c => { risca(c, 'M31 40C26 10 52 4 50 24', '#223a5e', 5.5); risca(c, 'M31 40C26 10 52 4 50 24', '#5f8fd0', 2.4); bola(c, 32, 39, 8.5, 10.5, '#2f5fa8'); c.strokeStyle = '#16294a'; c.lineWidth = 2.2; c.stroke(); bola(c, 32, 39, 4, 5.5, '#ffc94a'); },
];
const capiPeca = (enf, o = {}) => c => {
  c.translate(1, 14); c.scale(.96, .875); c.lineJoin = c.lineCap = 'round';
  bola(c, 48, 107, 44, 6.5, 'rgba(8,40,48,.32)');
  const corpo = 'M9 105C0 84 4 57 27 48L66 58C80 70 82 90 78 105C60 109 26 109 9 105Z'; c.fillStyle = degrade(c, 20, 48, 40, 108, PELO.meio, '#93572d', '#5f3519'); c.fill(new Path2D(corpo));
  bola(c, 24, 88, 15, 15, 'rgba(222,160,98,.3)'); risca(c, 'M38 80C44 88 43 99 36 105', 'rgba(70,38,15,.65)', 2.2); risca(c, corpo, PELO.traco, 2.6);
  for (const x of [54, 69]) { const d = `M${x - 7} 86L${x - 7} 104Q${x - 7} 109 ${x} 109L${x + 7} 109Q${x + 10} 108 ${x + 8} 103L${x + 6} 86Z`; pinga(c, d, '#6d3e1f'); risca(c, `M${x - 7} 90L${x - 7} 104Q${x - 7} 109 ${x} 109L${x + 7} 109Q${x + 10} 108 ${x + 8} 103L${x + 6} 90`, PELO.traco, 2.2); }
  if (enf === 7) { c.save(); cabeca(c, o); c.restore(); ENFEITE[7](c); } else { cabeca(c, o); if (enf >= 0) ENFEITE[enf](c); }
};
if (!CanvasRenderingContext2D.prototype.roundRect) CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) { this.moveTo(x + r, y); this.arcTo(x + w, y, x + w, y + h, r); this.arcTo(x + w, y + h, x, y + h, r); this.arcTo(x, y + h, x, y, r); this.arcTo(x, y, x + w, y, r); this.closePath(); };
const guarda = {}, peca = (enf, o = {}) => { const k = enf + (o.olho || '') + (o.boca || ''); return guarda[k] || (guarda[k] = sprite(100, 112, capiPeca(enf, o), 2)); };
function telinha(s, cls, larg = s.w, alt = s.h) { const t = document.createElement('canvas'); t.width = s.width; t.height = s.height; t.className = cls; t.getContext('2d').drawImage(s, 0, 0); return t; }
// Nadando: corpo comprido, com a linha da água em y = 86. Caixa de 170 x 120.
const nada = (enf, o) => sprite(170, 120, c => {
  c.translate(62, 16); c.lineJoin = c.lineCap = 'round'; c.save(); c.beginPath(); c.rect(-70, -30, 200, 100); c.clip();
  const corpo = 'M-54 82C-58 58-42 42-16 38C6 34 30 40 44 56L60 84Z'; c.fillStyle = degrade(c, 0, 36, 0, 76, '#c98a50', PELO.meio, '#6b3d1f'); c.fill(new Path2D(corpo));
  const R = sorteio(3 + enf); c.lineWidth = 1.5; for (let i = 0; i < 34; i++) { const x = -44 + R() * 66, y = 46 + R() * 26; c.strokeStyle = i % 2 ? 'rgba(70,38,15,.3)' : 'rgba(255,214,160,.3)'; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 7, y + 2.5); c.stroke(); }
  risca(c, 'M-46 56C-38 44-18 42-4 42', 'rgba(255,226,178,.6)', 3.5); risca(c, corpo, PELO.traco, 2.6);
  cabeca(c, o); if (enf === 7) { c.save(); c.translate(0, -8); ENFEITE[7](c); c.restore(); } else if (enf >= 0) ENFEITE[enf](c); c.restore();
}, 2.4);

// ---------- plantas e flores ----------
const flor = (a = 1, apagada) => sprite(64, 50, c => {
  c.lineJoin = 'round'; const cor = apagada ? ['#cfd9d2', '#e4e9e2', '#aebdb6'] : ['#ef6fa4', '#ffb0cd', '#a93a6d'];
  const pet = (ang, h, l, k) => { c.save(); c.translate(32, 42); c.rotate(ang); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-l, -h * .4, -l * .7, -h * .8, 0, -h); c.bezierCurveTo(l * .7, -h * .8, l, -h * .4, 0, 0); c.fillStyle = degrade(c, 0, 0, 0, -h, k ? cor[1] : cor[0], k ? '#fff' : cor[1]); c.fill(); c.strokeStyle = cor[2]; c.lineWidth = 1.4; c.stroke(); c.restore(); };
  [-1.25, 1.25, -.85, .85].forEach(x => pet(x * a, 30, 9, 0)); [-.45, .45, 0].forEach(x => pet(x * a, 36, 10, 0)); [-.75, .75, -.3, .3].forEach(x => pet(x * a, 24, 8, 1)); if (!apagada) bola(c, 32, 38, 5.5, 4, '#ffd23e');
}, 2);
const FLOR = flor(1), FLOR0 = flor(1, true), BOTAO = flor(.35);
// Vitória-régia vista de cima (achata < 1 para a perspectiva da cena).
function folha(c, x, y, r, achata = 1, gira = 0, tom = 0) {
  const t = [['#8fd07a', '#4b9c57', '#2b6e42'], ['#b4d977', '#6bab52', '#3b7a3b'], ['#5d9a86', '#3c7a70', '#28595a']][tom];
  c.save(); c.translate(x, y); c.scale(1, achata); bola(c, 2, r * .16 / achata * .6 + 2, r * 1.03, r * 1.02, 'rgba(4,34,42,.38)');
  c.rotate(gira); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, .2, TAU - .2); c.closePath(); c.fillStyle = t[2]; c.fill();
  c.beginPath(); c.moveTo(r * .06, 0); c.arc(0, 0, r * .9, .22, TAU - .22); c.closePath(); const g = c.createRadialGradient(-r * .2, -r * .3, r * .05, 0, 0, r); g.addColorStop(0, t[0]); g.addColorStop(1, t[1]); c.fillStyle = g; c.fill();
  c.strokeStyle = 'rgba(235,255,205,.4)'; c.lineWidth = Math.max(.8, r * .035); c.lineCap = 'round'; for (let i = 1; i < 10; i++) { const a = .2 + (TAU - .4) * i / 10; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * r * .55, Math.sin(a) * r * .55); c.lineTo(Math.cos(a + .1) * r * .82, Math.sin(a + .1) * r * .82); c.moveTo(Math.cos(a) * r * .55, Math.sin(a) * r * .55); c.lineTo(Math.cos(a - .12) * r * .82, Math.sin(a - .12) * r * .82); c.stroke(); }
  c.restore();
}
const taboas = (sem, w, h, n) => sprite(w, h, c => {
  const R = sorteio(sem); c.lineCap = 'round';
  for (let i = 0; i < n; i++) { const x = w * (.15 + R() * .7), dx = (R() - .5) * w * .7, t = h * (.45 + R() * .5), cor = ['#2f6b46', '#3f8450', '#1f5240', '#5a9a52'][R() * 4 | 0], l = 3 + R() * 3.5; c.beginPath(); c.moveTo(x - l, h); c.quadraticCurveTo(x - l * .3, h - t * .6, x + dx, h - t); c.quadraticCurveTo(x + l, h - t * .55, x + l, h); c.fillStyle = cor; c.fill(); }
  for (let i = 0; i < n / 5; i++) { const x = w * (.2 + R() * .6), dx = (R() - .5) * w * .22, t = h * (.7 + R() * .24); c.beginPath(); c.moveTo(x, h); c.quadraticCurveTo(x, h - t * .5, x + dx, h - t); c.strokeStyle = '#5a7d3c'; c.lineWidth = 2.6; c.stroke(); c.save(); c.translate(x + dx, h - t + 10); c.rotate(dx / t); c.fillStyle = degrade(c, -5, 0, 5, 0, '#a8693a', '#5f3519'); c.beginPath(); c.roundRect(-4.5, -16, 9, 30, 4.5); c.fill(); c.strokeStyle = '#c9a25c'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, -16); c.lineTo(0, -25); c.stroke(); c.restore(); }
  c.globalCompositeOperation = 'destination-out'; c.fillStyle = degrade(c, 0, h - 34, 0, h - 4, 'rgba(0,0,0,0)', '#000'); c.fillRect(0, h - 34, w, 34);
}, 1.6);

// ---------- cena: lago ao entardecer (início) e água vista de cima (fases e jogo) ----------
const cx = cena.getContext('2d'); let modoCena = '', VW, VH, esc, feitaCena, fundo, turma = [], tRel = 0, ondas = [], vivo = false, HZ, tQ = 0;
const ELENCO = [{ x: -98, y: 40, k: .66, enf: 1, sono: 1 }, { x: 88, y: 34, k: .62, enf: 6, vira: 1 }, { x: -22, y: 90, k: 1.02, enf: 0 }, { x: 122, y: 116, k: .5, enf: 2, vira: 1 }];
let elenco, moitaE, moitaD, raio;
function casa() {
  const s = esc * DPR; HZ = VH * .37;
  return sprite(VW, VH, c => {
    const R = sorteio(11), hz = HZ, mx = VW / 2; c.fillStyle = degrade(c, 0, 0, 0, hz, '#235a86', '#4f8fa8', '#f0b48a', '#ffdf9e'); c.fillRect(0, 0, VW, hz + 1);
    const sx = mx + 62, l = luz(150, '255,236,170', .95); poe(c, l, sx - 150, hz - 188); bola(c, sx, hz - 34, 25, 25, '#fff3c4');
    c.globalAlpha = .85; poe(c, nuvem(5, '#ffe9cf', '#eeaa92'), mx - 190, hz - 118, .8); poe(c, nuvem(9, '#fff0d8', '#f0b096'), mx + 70, hz - 142, .6); for (let x = mx - 380; x > -100; x -= 230) poe(c, nuvem(4, '#ffe9cf', '#eeaa92'), x, hz - 130, .8); for (let x = mx + 260; x < VW; x += 240) poe(c, nuvem(6, '#ffe9cf', '#eeaa92'), x, hz - 120, .8); c.globalAlpha = 1;
    const serra = (alt, amp, cor, f) => { c.fillStyle = cor; c.beginPath(); c.moveTo(0, hz); for (let x = 0; x <= VW + 4; x += 4) { const d = x - mx; c.lineTo(x, hz - alt - Math.sin(d * f + alt) * amp - Math.sin(d * f * 2.7) * amp * .35); } c.lineTo(VW + 4, hz); c.fill(); };
    serra(40, 15, '#c98f93', .016); serra(24, 10, '#8f7d8b', .023);
    // mata da margem, com buritis
    const mata = (y, r, cor, luzc) => { for (let x = -10; x < VW + 14; x += r * .8) { const k = r * (.75 + R() * .6), yy = hz - y - R() * 7; bola(c, x, yy, k, k * .9, cor); bola(c, x + k * .25, yy - k * .35, k * .55, k * .4, luzc); } c.fillStyle = cor; c.fillRect(0, hz - y, VW, y); };
    mata(9, 12, '#4d6f5c', '#6f8a63');
    const buriti = (x, h, k) => { c.save(); c.translate(x, hz); c.lineCap = 'round'; c.strokeStyle = '#4a3a32'; c.lineWidth = 4 * k; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(2 * k, -h * .5, 0, -h); c.stroke(); c.translate(0, -h); for (let i = 0; i < 9; i++) { const a = -Math.PI * 1.12 + i / 8 * Math.PI * 1.24, L = (17 + R() * 4) * k, px = Math.cos(a) * L, py = Math.sin(a) * L; c.strokeStyle = '#2f5a48'; c.lineWidth = 1.6 * k; c.beginPath(); c.moveTo(0, 0); c.lineTo(px, py); c.stroke(); c.save(); c.translate(px, py); c.rotate(a); c.fillStyle = i % 2 ? '#3a6e50' : '#2b5a48'; c.beginPath(); c.moveTo(-3 * k, 0); for (let j = -4; j <= 4; j++) { const b = j * .34; c.lineTo(Math.cos(b) * 12 * k, Math.sin(b) * 12 * k); c.lineTo(Math.cos(b + .17) * 8 * k, Math.sin(b + .17) * 8 * k); } c.fill(); c.restore(); } c.restore(); };
    [[-150, 62, 1], [-122, 46, .8], [-172, 40, .75], [142, 52, .85], [170, 70, 1.05]].forEach(b => buriti(mx + b[0], b[1], b[2])); for (let x = mx + 250; x < VW; x += 90) buriti(x, 44 + R() * 26, .9); for (let x = mx - 240; x > 0; x -= 90) buriti(x, 44 + R() * 26, .9);
    mata(3, 8, '#2f5f50', '#4a7a55');
    // água com o reflexo da margem
    c.fillStyle = degrade(c, 0, hz, 0, VH, '#f0b585', '#7fb0a2', '#2f8587', '#176169', '#0f4955', '#0c3d49'); c.fillRect(0, hz, VW, VH - hz);
    c.save(); for (let i = 0; i < 60; i += 1) { c.globalAlpha = .44 * (1 - i / 60); const dy = i * 2, o = Math.sin(i * 1.3) * i * .07; c.drawImage(c.canvas, 0, (hz - dy * 1.15 - 2) * s, VW * s, 2.4 * s, o, hz + dy, VW, 2.2); } c.restore();
    c.fillStyle = degrade(c, 0, hz + 30, 0, hz + 96, 'rgba(70,150,146,0)', 'rgba(47,133,135,.75)', 'rgba(36,118,122,0)'); c.fillRect(0, hz + 30, VW, 66);
    c.fillStyle = 'rgba(255,240,205,.55)'; c.fillRect(0, hz - .7, VW, 1.4);
    for (let i = 0; i < 90; i++) { const p = R(), y = hz + 5 + p * p * (VH - hz), w = (8 + R() * 26) * (.4 + p); bola(c, R() * VW, y, w, .7 + p * .9, R() < .5 ? 'rgba(255,238,200,.2)' : 'rgba(8,60,70,.2)'); }
    // garça na margem
    c.save(); c.translate(mx - 22, hz + 4); c.strokeStyle = '#6a5a4a'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(-2, 0); c.lineTo(-2, 12); c.moveTo(3, 0); c.lineTo(3, 12); c.stroke(); bola(c, 0, -5, 9, 5.5, '#fffaf0', -.4); risca(c, 'M6-8C14-14 2-20 9-27', '#fffaf0', 3); bola(c, 10, -27, 3.4, 2.4, '#fffaf0'); pinga(c, 'M12-28L21-26L12-25.500Z', '#e8a63c'); c.restore();
    [[-168, 62, 17, 1], [-138, 74, 24, 0], [168, 66, 20, 0], [-172, 146, 31, 0], [-124, 158, 20, 1], [176, 156, 28, 1], [58, 172, 22, 0], [10, 188, 14, 1]].forEach(([x, y, r, t], i) => folha(c, mx + x, hz + y, r, .36, i * 1.1 + .6, t));
    [[-140, 70, .42], [-168, 142, .72], [172, 151, .6]].forEach(([x, y, k]) => poe(c, FLOR, mx + x - 32 * k, hz + y - 40 * k, k));
    c.fillStyle = degrade(c, 0, hz + 150, 0, VH, 'rgba(10,54,66,0)', 'rgba(9,48,60,.72)', 'rgba(8,42,54,.86)'); c.fillRect(0, hz + 150, VW, VH);
  }, s);
}
function agua() {
  return sprite(VW, VH, c => {
    const R = sorteio(23); c.fillStyle = degrade(c, 0, 0, VW * .4, VH, '#2b8b8d', '#1a6b72', '#114f5a'); c.fillRect(0, 0, VW, VH);
    c.lineCap = 'round'; for (let i = 0; i < 64; i++) { const x = R() * VW, y = R() * VH, w = 14 + R() * 38; c.strokeStyle = `rgba(190,245,235,${.05 + R() * .08})`; c.lineWidth = 1.5 + R() * 2.5; c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x - w * .4, y - 7, x, y); c.quadraticCurveTo(x + w * .5, y + 7, x + w, y - 1); c.stroke(); }
    const m = luz(150, '255,240,190', .22); poe(c, m, VW - 170, -110);
    const cantos = [[-6, 64, 30, 0], [26, 92, 16, 1], [VW + 4, 176, 26, 1], [VW - 6, 60, 15, 0], [-4, VH - 116, 32, 1], [30, VH - 84, 17, 0], [VW + 2, VH - 96, 38, 0], [VW - 38, VH - 66, 15, 1], [VW * .5, VH + 6, 26, 0]];
    cantos.forEach(([x, y, r, t], i) => { c.strokeStyle = 'rgba(200,250,240,.16)'; c.lineWidth = 1.5; c.beginPath(); c.arc(x, y, r + 9, 0, TAU); c.stroke(); folha(c, x, y, r, 1, i * 1.7, t); }); poe(c, FLOR, -14, 30, .75); poe(c, FLOR, VW - 48, VH - 128, .9); poe(c, BOTAO, -2, VH - 146, .7);
  }, esc * DPR);
}
function mudaCena(m) {
  const w = innerWidth, h = innerHeight; esc = Math.min(w / 390, h / 600); if (w < h) esc = w / 390; VW = w / esc; VH = h / esc; modoCena = m; ondas = []; const cv = [m, w, h].join(); if (m === 'agua' && cv === feitaCena) return; feitaCena = cv;
  cena.width = Math.round(w * DPR); cena.height = Math.round(h * DPR); fundo = m === 'casa' ? casa() : agua();
  if (m === 'casa') { if (!elenco) { elenco = ELENCO.map((e, i) => ({ ...e, i, pula: 9, s: nada(e.enf, { olho: e.sono ? 'fecha' : 'aberto' }), f: nada(e.enf, { olho: 'fecha', boca: 'feliz' }) })); moitaE = taboas(5, 90, 210, 26); moitaD = taboas(8, 90, 180, 22); raio = luz(26, '255,244,205', .8); } const cabe = lago.querySelector('.capa'); let esp = 172; if (cabe) { const r = cabe.getBoundingClientRect(); esp = (r.bottom / esc) - HZ; } const k = clamp(esp / 172, .62, 1.32); turma = elenco.map(e => ({ ...e, px: VW / 2 + e.x * Math.min(1, k * 1.05), py: HZ + e.y * k, kk: e.k * Math.min(k, 1.2) })); }
  cx.setTransform(1, 0, 0, 1, 0, 0); cx.drawImage(fundo, 0, 0); if (m === 'casa') { pintaCasa(); if (!vivo && !calmo) { vivo = true; requestAnimationFrame(quadro); } }
}
function quadro(t) { if (modoCena !== 'casa') { vivo = false; return; } requestAnimationFrame(quadro); if (document.hidden || t - tQ < 30) return; const dt = Math.min(.06, (t - tQ) / 1000); tQ = t; tRel += dt; const a = performance.now(); pintaCasa(dt); CJ.ms = CJ.ms ? CJ.ms * .95 + (performance.now() - a) * .05 : performance.now() - a; }
function pintaCasa(dt = 0) {
  const c = cx, s = esc * DPR, t = tRel, y0 = Math.max(0, Math.floor((HZ - 96) * s)), y1 = Math.min(cena.height, Math.ceil((HZ + 262) * s)); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(fundo, 0, y0, cena.width, y1 - y0, 0, y0, cena.width, y1 - y0); c.setTransform(s, 0, 0, s, 0, 0);
  // brilho do sol na água
  for (let i = 0; i < 24; i++) { const p = i / 24, y = HZ + 4 + p * 92, a = .5 + .5 * Math.sin(t * 1.3 + i * 2.1); c.globalAlpha = (.62 - p * .5) * (.45 + a * .55); c.fillStyle = '#fff0c2'; const w = (9 + p * 25) * (.55 + a * .45); c.beginPath(); c.ellipse(VW / 2 + 62 + Math.sin(i * 4.7 + t * .5) * (4 + p * 13), y, w, 1.1 + p, 0, 0, TAU); c.fill(); } c.globalAlpha = 1;
  for (const e of turma) {
    e.pula += dt; const b = Math.sin(t * 1.1 + e.i * 1.9) * 1.8, sal = e.pula < .7 ? Math.sin(e.pula / .7 * Math.PI * 2) * 13 * (1 - e.pula / .7) : 0, k = e.kk, pisca = (t + e.i * 1.37) % 4.3 < .16, spr = pisca || e.pula < 1.6 ? e.f : e.s, lin = 86;
    const an = k * .86; c.strokeStyle = '#eafff6'; for (let j = 0; j < 3; j++) { const f = (t * .22 + j / 3 + e.i * .21) % 1; c.globalAlpha = (1 - f) * .5; c.lineWidth = 1.6; c.beginPath(); c.ellipse(e.px, e.py, (68 + f * 42) * an, (9 + f * 13) * an, 0, 0, TAU); c.stroke(); } c.globalAlpha = 1;
    c.save(); c.translate(e.px, e.py + b * .3); c.scale(e.vira ? -k : k, k);
    // reflexo
    c.save(); c.globalAlpha = .26; c.scale(1, -.5); c.drawImage(spr, 0, 20 * 2.4, spr.width, 66 * 2.4, -88 + Math.sin(t * 1.7 + e.i) * 1.5, -66, 170, 66); c.restore();
    const alto = Math.min(86, lin - b), estica = 1 + sal / 95; c.drawImage(spr, 0, 0, spr.width, alto * 2.4, -88 + sal * .35, -alto * estica, 170 - sal * .7, alto * estica);
    bola(c, -6, 0, 71, 6.5, 'rgba(14,84,92,.42)'); c.strokeStyle = 'rgba(240,255,248,.85)'; c.lineWidth = 2; c.beginPath(); c.ellipse(-6, 0, 70, 6, 0, .15, Math.PI - .15); c.stroke(); c.restore();
  }
  for (const o of ondas) { o.t += dt; const f = o.t / 1.4; if (f >= 1) continue; c.globalAlpha = (1 - f) * .8; c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.ellipse(o.x, o.y, 8 + f * 46, 3 + f * 15, 0, 0, TAU); c.stroke(); } c.globalAlpha = 1; if (ondas.length) ondas = ondas.filter(o => o.t < 1.4);
  const base = HZ + 176, moita = (m, x, f, k) => { c.save(); c.translate(x, base); c.rotate(Math.sin(t * .7 + f) * .018); c.scale(k, 1); poe(c, m, -45, -m.h + 6); c.restore(); }; moita(moitaE, VW / 2 - 194 < 14 ? 2 : VW / 2 - 200, 0, 1); moita(moitaD, VW / 2 + 194 > VW - 14 ? VW - 2 : VW / 2 + 200, 2, -1);
  // libélula
  const lx = VW / 2 - 56 + Math.sin(t * .43) * 92, ly = HZ - 58 + Math.sin(t * .9) * 13; c.save(); c.translate(lx, ly); c.rotate(-.2 + Math.cos(t * .43) * .2); if (Math.cos(t * .43) < 0) c.scale(-1, 1); const asa = .5 + .4 * Math.abs(Math.sin(t * 21)); bola(c, -1, -4, 2.6, 8 * asa, 'rgba(240,255,255,.75)', .5); bola(c, 4, -4, 2.6, 8 * asa, 'rgba(240,255,255,.75)', -.1); risca(c, 'M-13 1L6 0', '#d5483f', 2.6); bola(c, 7, 0, 2.6, 2.4, '#8c241f'); c.restore();
}
function tocaCena(e) { const x = e.clientX / esc, y = e.clientY / esc; acorda(); for (const m of [...turma].reverse()) if (Math.abs(x - m.px) < 74 * m.kk && y < m.py + 14 && y > m.py - 92 * m.kk) { m.pula = 0; som.nota(330 + m.i * 70, .16, .14, 'sine', 460 + m.i * 80); som.chia(1500, .18, .08, .3); treme(10); ondas.push({ x: m.px, y: m.py, t: -.3 }); return; } if (y > HZ + 4) { ondas.push({ x, y, t: 0 }); som.chia(1700, .12, .05); som.nota(720, .09, .06, 'sine', 420); } }

// ---------- áreas do tabuleiro: cor + textura própria ----------
const AREAS = [
  ['rosa', '#ffaca3', '#c2574f'], ['amarela', '#ffe17c', '#b78a1a'], ['verde', '#9fdc9c', '#3f8f4c'], ['azul', '#97c4f8', '#3f74b8'], ['lilás', '#d5b8f5', '#8557b4'],
  ['laranja', '#fbb866', '#b56a14'], ['turquesa', '#7fdcd4', '#1f8a86'], ['cinza', '#e4e8e7', '#7f9090'], ['marrom', '#cba487', '#7a4f33'],
];
// Cada desenho cabe numa casa de 40 x 40.
const TEXTURA = [
  (c, k) => { for (const [x, y] of [[9, 9], [31, 9], [20, 20], [9, 31], [31, 31]]) bola(c, x, y, 2.5, 2.5, k); },
  (c, k) => risca(c, 'M-2 12L12-2M-2 27L27-2M-2 42L42-2M13 42L42 13M28 42L42 28', k, 2),
  (c, k) => { for (const [x, y, a] of [[11, 11, .6], [29, 29, .6], [30, 10, -.6], [10, 30, -.6]]) { c.save(); c.translate(x, y); c.rotate(a); pinga(c, 'M-6 0Q0-5 6 0Q0 5-6 0Z', k); c.restore(); } },
  (c, k) => risca(c, 'M0 10Q5 5 10 10T20 10T30 10T40 10M0 20Q5 15 10 20T20 20T30 20T40 20M0 30Q5 25 10 30T20 30T30 30T40 30', k, 2),
  (c, k) => risca(c, 'M10 6V14M6 10H14M30 6V14M26 10H34M10 26V34M6 30H14M30 26V34M26 30H34', k, 2.2),
  (c, k) => risca(c, 'M4 9H17M24 9H36M4 31H17M24 31H36M12 20H28', k, 2.4),
  (c, k) => { c.strokeStyle = k; c.lineWidth = 2; for (const r of [5, 11, 17]) { c.beginPath(); c.arc(20, 20, r, 0, TAU); c.stroke(); } },
  (c, k) => risca(c, 'M4 13.500H36M4 27H36M13.5 4V36M27 4V36', k, 1.7),
  (c, k) => { for (const [x, y] of [[10, 11], [30, 11], [20, 21], [10, 31], [30, 31]]) pinga(c, `M${x - 5} ${y + 3.5}L${x} ${y - 5}L${x + 5} ${y + 3.5}Z`, k); },
];
function pintaTab() {
  const cv = lago.querySelector('#fundotab'); if (!cv) return; const px = cv.clientWidth; if (!px) return; const lado = Math.round(px * DPR); if (cv.width === lado && cv.dataset.r) return; cv.dataset.r = 1; cv.width = cv.height = lado;
  const c = cv.getContext('2d'), k = lado / px, M = 7, s = (px - M * 2) / n; c.scale(k, k); c.lineCap = c.lineJoin = 'round';
  // moldura de madeira
  c.fillStyle = degrade(c, 0, 0, px * .3, px, '#c58f55', '#9d6737', '#7d4c27'); c.beginPath(); c.roundRect(0, 0, px, px, 14); c.fill(); c.strokeStyle = 'rgba(255,224,170,.65)'; c.lineWidth = 1.5; c.beginPath(); c.roundRect(1.5, 1.5, px - 3, px - 3, 12.5); c.stroke();
  const R = sorteio(4); c.strokeStyle = 'rgba(80,44,18,.35)'; c.lineWidth = 1; for (let i = 0; i < 40; i++) { const p = R() * px, q = 2 + R() * 4, w = 10 + R() * 24; c.beginPath(); if (i % 2) { const y = i % 4 === 1 ? q : px - q; c.moveTo(p, y); c.lineTo(p + w, y); } else { const x = i % 4 ? q : px - q; c.moveTo(x, p); c.lineTo(x, p + w); } c.stroke(); }
  c.save(); c.translate(M, M); c.beginPath(); c.roundRect(0, 0, s * n, s * n, 8); c.fillStyle = '#0b343c'; c.fill(); c.clip();
  reg.forEach((a, i) => { const x = i % n * s, y = (i / n | 0) * s, [, cor, tom] = AREAS[a], v = Math.max(.6, s * .018), r = s * .13; c.fillStyle = tom; c.fillRect(x, y, s, s); c.fillStyle = cor; c.globalAlpha = .55; c.fillRect(x, y, s, s); c.globalAlpha = 1; c.save(); c.beginPath(); c.roundRect(x + v, y + v, s - v * 2, s - v * 2, r); c.fill(); c.clip(); c.save(); c.translate(x, y); c.scale(s / 40, s / 40); c.globalAlpha = .34; TEXTURA[a](c, tom); c.restore(); c.fillStyle = degrade(c, 0, y, 0, y + s, 'rgba(255,255,255,.3)', 'rgba(255,255,255,0)', 'rgba(20,40,50,.13)'); c.fillRect(x, y, s, s); c.restore(); });
  c.beginPath(); reg.forEach((a, i) => { const x = i % n, y = i / n | 0; if (x < n - 1 && reg[i + 1] !== a) { c.moveTo((x + 1) * s, y * s); c.lineTo((x + 1) * s, (y + 1) * s); } if (y < n - 1 && reg[i + n] !== a) { c.moveTo(x * s, (y + 1) * s); c.lineTo((x + 1) * s, (y + 1) * s); } });
  c.strokeStyle = '#0b343c'; c.lineWidth = Math.max(3, s * .085); c.stroke(); c.restore(); c.strokeStyle = '#0b343c'; c.lineWidth = 2.5; c.beginPath(); c.roundRect(M, M, s * n, s * n, 8); c.stroke();
}

// ---------- estado ----------
const hoje = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
let n, reg, sol, cel, modo, num, hist, seg, dicas, erros, relogio, foco = [], novo = [], acabou, marca, ult = 0, comDica, olhaTab, tMasc, avisou = -1;
const ic = k => icone(k).replace('<svg', '<svg class="i"'), DES = { desf: '<path d="M9 7L4 12l5 5M4.5 12H15a5 5 0 0 1 0 10h-2"/>', limpa: '<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>', dica: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 11q.5 1 .5 1h6q0 0 .5-1A6 6 0 0 0 12 3z"/>' }, des = k => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${DES[k]}</svg>`;
const topo = (t, peq = '') => `<div class="topo"><button class="ic" id="volta" aria-label="Voltar">${ic('volta')}</button><b>${t}<small>${peq}</small></b><button class="ic" id="bs" aria-label="Ligar ou desligar o som">${ic(K.mudo() ? 'mudo' : 'som')}</button></div>`;
function liga(volta) { lago.querySelector('#volta').onclick = volta; lago.querySelector('#bs').onclick = e => { K.mudo(!K.mudo()); acorda(); e.currentTarget.innerHTML = ic(K.mudo() ? 'mudo' : 'som'); som.toque(); }; }
const passadas = () => le('capi.ate', 0), flores = () => (le('capi.flor', {}) || {}), chave = (m, i) => m === 'dia' ? 'capi.meio.dia' : i < passadas() ? 'capi.meio.re' : 'capi.meio'; // fase repetida não apaga a que está em andamento
function sequencia() { const s = le('capi.seq', null) || { dia: 0, n: 0 }; return s.dia >= hoje() - 1 ? s.n : 0; }
const dias = s => s === 1 ? '1 dia' : `${s} dias seguidos`;
function guardado(m, i) { for (const k of [chave(m, i), 'capi.meio']) { const g = le(k, null); if (g && g.id === m + i && Array.isArray(g.cel)) return g; } return null; }
const comecada = (m, i) => { const g = guardado(m, i); return !!g && g.cel.some(v => v); };
function limpaTela(cls) { clearInterval(relogio); clearTimeout(tMasc); if (olhaTab) { olhaTab.disconnect(); olhaTab = null; } const p = document.getElementById('petalas'); if (p) p.remove(); lago.className = cls; }

// ---------- telas ----------
function inicio() {
  limpaTela('inicio'); const ate = passadas(), feito = le('capi.dia.' + hoje(), 0), s = sequencia();
  const dia = feito ? 'Feito! Volte amanhã' : comecada('dia', hoje()) ? 'Continuar' : s ? dias(s) : 'Um novo por dia', soma = Object.values(flores()).reduce((a, f) => a + f[0], 0);
  lago.innerHTML = topo('').replace('aria-label="Voltar">', 'aria-label="Voltar para a Vitrine de jogos" style="width:auto;padding:0 14px 0 8px;font-size:17px;gap:3px">').replace('</svg></button>', '</svg>Vitrine</button>') + `<h1>Capivara <span>Lógica</span></h1><div class="capa"></div><p>Ponha uma capivara em cada linha, coluna e cor. Elas não podem encostar, nem na diagonal.</p><button id="jogar">${ate >= F.length ? 'Escolher fase' : (comecada('fase', ate) ? 'Continuar fase ' : 'Jogar fase ') + (ate + 1)}</button><div class="duas"><button class="${feito ? 'ok' : ''}" id="dia">Desafio de hoje<small>${dia}</small></button><button id="fases">Fases<small>${soma ? `${soma} de ${F.length * 3} flores` : `${Math.min(ate, F.length)} de ${F.length} feitas`}</small></button></div>`;
  liga(() => { location.href = '../'; }); const q = i => lago.querySelector(i); q('.capa').onpointerdown = tocaCena; q('#jogar').onclick = () => { acorda(); som.toque(); ate >= F.length ? mapa() : abre('fase', ate); }; q('#dia').onclick = () => { acorda(); som.toque(); abre('dia', hoje()); }; q('#fases').onclick = () => { acorda(); som.toque(); mapa(); }; mudaCena('casa');
}
const placa = (i, tipo, f) => { const s = document.createElement('canvas'), e = Math.max(2, DPR); s.width = s.height = 112 * e; const c = s.getContext('2d'); c.scale(e, e); const r = tipo === 'vez' ? 46 : 42;
  c.strokeStyle = 'rgba(200,250,240,.22)'; c.lineWidth = 1.6; c.beginPath(); c.arc(56, 58, r + 7, 0, TAU); c.stroke(); folha(c, 56, 58, r, 1, [-.8, .7, 2.4, -2.3][i % 4], tipo === 'fechada' ? 2 : tipo === 'vez' ? 1 : 0);
  if (tipo === 'vez') { c.strokeStyle = '#ffd65c'; c.lineWidth = 3.5; c.beginPath(); c.arc(56, 58, r + 2, 0, TAU); c.stroke(); poe(c, peca(0), 34, 0, .56); }
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; const ny = tipo === 'vez' ? 77 : tipo === 'feita' ? 48 : 52; c.font = `${tipo === 'vez' ? 25 : 29}px Bungee,Gabarito,sans-serif`; c.lineWidth = 7; c.strokeStyle = '#123f40'; c.strokeText(i + 1, 56, ny); c.fillStyle = tipo === 'fechada' ? '#dcebe6' : '#fff'; c.fillText(i + 1, 56, ny);
  if (tipo === 'fechada') { c.fillStyle = '#dcebe6'; c.strokeStyle = '#dcebe6'; c.lineWidth = 2.6; c.beginPath(); c.arc(56, 72, 4.6, Math.PI, 0); c.stroke(); c.beginPath(); c.roundRect(49, 72, 14, 11, 2.5); c.fill(); }
  if (tipo === 'feita') for (let j = 0; j < 3; j++) poe(c, j < f ? FLOR : FLOR0, 17 + j * 25, j === 1 ? 69 : 64, .44);
  return s; };
function mapa() {
  limpaTela('fases'); const ate = passadas(), fl = flores(), soma = Object.values(fl).reduce((a, f) => a + f[0], 0), pos = i => [i % 4, i / 4 | 0];
  lago.innerHTML = topo('Fases', soma ? `${soma} de ${F.length * 3} flores` : `${Math.min(ate, F.length)} de ${F.length} feitas`) + `<p class="lenda">Cada fase dá até 3 flores: por resolver, por não usar dica e por não errar.</p><div class="mapa"></div>`;
  const m = lago.querySelector('.mapa'); F.forEach((f, i) => { const t = i < ate ? 'feita' : i === ate ? 'vez' : 'fechada', b = document.createElement('button'), [x, y] = pos(i), q = (fl[i] || [1])[0], lado = Math.sqrt(f.length); b.dataset.i = i; b.className = t; b.style.gridArea = `${y + 1}/${x + 1}`; b.setAttribute('aria-label', `Fase ${i + 1}, ${lado} capivaras, ${t === 'feita' ? q + (q === 1 ? ' flor' : ' flores') : t === 'vez' ? 'próxima' : 'fechada'}`); if (t === 'fechada') b.setAttribute('aria-disabled', 'true'); b.append(placa(i, t, q)); m.append(b); });
  liga(inicio); m.onclick = e => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i; acorda(); if (i > ate) { som.erro(); lago.querySelector('.lenda').textContent = `Esta fase abre quando você resolver a fase ${i}.`; return; } som.toque(); abre('fase', i); }; mudaCena('agua');
}
function abre(m, i) {
  limpaTela('jogo'); modo = m; num = i; const s = m === 'dia' ? D[((i % D.length) + D.length) % D.length] : F[i]; n = Math.sqrt(s.length); reg = [...s].map(c => c.charCodeAt(0) - 97); sol = Capi.resolve(n, reg).sol; const g = guardado(m, i);
  if (g && g.cel.length === n * n) ({ cel, seg, dicas, erros } = g); else { cel = new Array(n * n).fill(0); seg = dicas = erros = 0; } hist = []; foco = []; novo = []; comDica = false; marca = null; avisou = -1; acabou = false;
  lago.innerHTML = topo(m === 'dia' ? 'Desafio de hoje' : 'Fase ' + (i + 1), ' ') + `<div class="fala"><canvas class="masc" width="200" height="224"></canvas><div class="regra" role="status"></div></div><div class="quadro"><div id="tab"><canvas id="fundotab" aria-hidden="true"></canvas></div></div><div class="pe"><button class="sec" id="desf">${des('desf')}Desfazer</button><button class="sec" id="limpa">${des('limpa')}Limpar</button><button id="dica">${des('dica')}Dica</button></div><div id="fim"></div>`;
  const q = x => lago.querySelector(x); liga(modo === 'fase' ? mapa : inicio); const tab = q('#tab'); tab.style.gridTemplate = `repeat(${n},minmax(0,1fr))/repeat(${n},minmax(0,1fr))`; reg.forEach((c, k) => { const b = document.createElement('button'); b.dataset.k = k; if (k % n >= n / 2) b.dataset.f = 1; tab.append(b); }); casas = [...tab.querySelectorAll('button')];
  dedos(tab); q('#desf').onclick = () => { if (!hist.length || acabou) return; cel = hist.pop(); marca = null; esquece(); som.toque(); fala(); pinta(); }; q('#limpa').onclick = () => { if (acabou || !cel.some(v => v)) return; lembra(); cel = new Array(n * n).fill(0); marca = null; esquece(); som.toque(); fala('Tabuleiro limpo. Se foi sem querer, toque em Desfazer.'); pinta(); }; q('#dica').onclick = dica;
  relogio = setInterval(() => { if (!document.hidden && !acabou) { seg++; if (seg % 5 === 0) salva(); } }, 1000); olhaTab = new ResizeObserver(pintaTab); olhaTab.observe(tab); mudaCena('agua'); fala(); pinta(); pintaTab();
}
let casas = [];
function esquece() { foco = []; novo = []; comDica = false; }
function salva() { grava(chave(modo, num), acabou ? null : { id: modo + num, cel, seg, dicas, erros }); }
function mascote(enf, o, dura) { const m = lago.querySelector('.masc'); if (!m) return; clearTimeout(tMasc); const c = m.getContext('2d'); c.clearRect(0, 0, 200, 224); c.drawImage(peca(enf, o), 0, 0); m.classList.remove('oi'); if (!calmo && dura !== -1) { void m.offsetWidth; m.classList.add('oi'); } if (dura > 0) tMasc = setTimeout(() => mascote(0, {}, -1), dura); }
function fala(t, cls = '') {
  const r = lago.querySelector('.regra'), p = postas(), q = p.length, f = n - q, bate = p.some(a => p.some(b => Capi.ve(n, reg, a, b)));
  if (!t) t = bate ? 'Tem capivaras brigando por espaço. Toque numa das vermelhas para tirar.' : modo === 'fase' && num === 0 && !q ? 'Toque uma vez para marcar X, onde não pode. Toque de novo para pôr a capivara.' : modo === 'fase' && num === 0 && q === 1 ? 'Boa! Os pontinhos mostram onde não cabe mais nenhuma capivara.' : `${f === 1 ? 'Falta 1 capivara' : `Faltam ${f} capivaras`}. Arraste o dedo para marcar vários X.`;
  r.className = 'regra ' + cls + (t.length > 88 ? ' longa' : ''); r.textContent = t; mascote(cls === 'dica' ? 3 : 0, cls === 'erro' ? { olho: 'susto', boca: 'susto' } : {}, cls === 'erro' ? 2200 : cls ? 0 : -1);
}
const lembra = () => { hist.push(cel.slice()); if (hist.length > 120) hist.shift(); };
const postas = () => cel.reduce((a, v, k) => v === 2 ? [...a, k] : a, []);
function dedos(tab) {
  const qual = e => { const r = tab.getBoundingClientRect(), x = Math.floor((e.clientX - r.left - 7) / (r.width - 14) * n), y = Math.floor((e.clientY - r.top - 7) / (r.height - 14) * n); return x < 0 || y < 0 || x >= n || y >= n ? -1 : y * n + x; };
  let ini = -1, px = 0, py = 0, arr = false, poeX = 1, dedo = null, ant = -1;
  const passa = k => { if (cel[k] !== 2 && cel[k] !== poeX) { cel[k] = poeX; ult = k; som.toque(); } };
  tab.onpointerdown = e => { if (acabou || dedo !== null) return; e.preventDefault(); acorda(); const k = qual(e); if (k < 0) return; dedo = e.pointerId; ini = ant = k; px = e.clientX; py = e.clientY; arr = false; try { tab.setPointerCapture(dedo); } catch (x) {} };
  tab.onpointermove = e => { if (e.pointerId !== dedo || ini < 0) return; const k = qual(e); if (k < 0 || k === ant) return; if (!arr) { if (Math.hypot(e.clientX - px, e.clientY - py) < Math.max(9, tab.clientWidth / n * .3)) return; /* dedo que só tremeu na divisa */ arr = true; lembra(); marca = null; esquece(); poeX = cel[ini] === 1 ? 0 : 1; passa(ini); }
    const x0 = ant % n, y0 = ant / n | 0, dx = k % n - x0, dy = (k / n | 0) - y0, m = Math.max(Math.abs(dx), Math.abs(dy)); for (let i = 1; i <= m; i++) passa(Math.round(y0 + dy * i / m) * n + Math.round(x0 + dx * i / m)); ant = k; pinta(); };
  tab.onpointerup = e => { if (e.pointerId !== dedo) return; dedo = null; if (ini >= 0 && !arr) { if (qual(e) >= 0) toca(ini); } else if (arr) { const h = hist[hist.length - 1]; if (h && h.every((v, i) => v === cel[i])) hist.pop(); fala(); pinta(); } ini = -1; }; tab.onpointercancel = e => { if (e.pointerId === dedo) { dedo = null; ini = -1; } };
  tab.onkeydown = e => { const k = +e.target.dataset.k; if (Number.isNaN(k)) return; if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toca(k); return; } const d = { ArrowUp: -n, ArrowDown: n, ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d && casas[k + d] && !(Math.abs(d) === 1 && (k / n | 0) !== ((k + d) / n | 0))) { e.preventDefault(); casas[k + d].focus(); } };
}
function toca(k) {
  if (acabou) return; lembra(); esquece(); ult = k; avisou = -1; marca = null; cel[k] = (cel[k] + 1) % 3; let b = [];
  if (cel[k] === 2) { b = postas().filter(q => q !== k && Capi.ve(n, reg, q, k)); if (b.length) { erros++; som.nota(260, .22, .2, 'triangle', 170); som.chia(600, .12, .14); treme(35); fala(motivo(k, b[0]), 'erro'); } else { som.ponto(postas().length); som.chia(1500, .16, .1); treme(12); fala(); } } else { som.toque(); fala(); }
  pinta(); [...b, ...(b.length ? [k] : [])].forEach(j => { const e = casas[j]; e.classList.remove('nega'); void e.offsetWidth; e.classList.add('nega'); }); confere();
}
function motivo(a, b) { return reg[a] === reg[b] ? `Já tem uma capivara na área ${AREAS[reg[a]][0]}. É\u00a0só\u00a0uma por cor.` : (a / n | 0) === (b / n | 0) ? 'Já tem uma capivara nesta linha. É\u00a0só\u00a0uma por linha.' : a % n === b % n ? 'Já tem uma capivara nesta coluna. É\u00a0só\u00a0uma por coluna.' : 'Perto demais! As capivaras não podem encostar, nem na diagonal.'; }
function espirra(e) { if (calmo) return; const o = document.createElement('span'); o.className = 'onda'; o.innerHTML = '<i></i><i></i>' + [[-22, -16], [-12, -27], [0, -32], [12, -27], [22, -16]].map(([x, y]) => `<b style="--x:${x}px;--y:${y}px"></b>`).join(''); e.append(o); setTimeout(() => o.remove(), 1150); }
function pinta() {
  const p = postas(), ruim = new Set(); p.forEach(a => p.forEach(b => { if (Capi.ve(n, reg, a, b)) ruim.add(a); }));
  casas.forEach((e, k) => {
    const auto = cel[k] === 0 && p.some(q => Capi.ve(n, reg, q, k)), cl = (cel[k] === 1 ? 'x' : auto ? 'auto' : '') + (foco.includes(k) ? ' foco' : '') + (novo.includes(k) ? ' novo' : '') + (ruim.has(k) ? ' ruim' : '') + (e.dataset.f ? ' flip' : ''); e.style.setProperty('--d', Math.max(Math.abs(k % n - ult % n), Math.abs((k / n | 0) - (ult / n | 0)))); if (e.className !== cl) e.className = cl;
    const tem = e.querySelector('.capi'); if (cel[k] === 2) { if (!tem) { e.innerHTML = ''; e.append(telinha(peca(reg[k]), 'capi')); e.style.setProperty('--i', k / n | 0); if (k === ult) espirra(e); } } else if (tem) e.innerHTML = '';
    e.setAttribute('aria-label', `Linha ${(k / n | 0) + 1}, coluna ${k % n + 1}, área ${AREAS[reg[k]][0]}, ${cel[k] === 1 ? 'marcada com X' : cel[k] === 2 ? 'com capivara' : auto ? 'bloqueada' : 'vazia'}`);
  });
  lago.querySelector('#tab').classList.toggle('comdica', comDica); lago.querySelector('.topo small').textContent = `${p.length} de ${n} capivaras`; lago.querySelector('#desf').disabled = !hist.length || acabou; lago.querySelector('#limpa').disabled = acabou || !cel.some(v => v); lago.querySelector('#dica').disabled = acabou; salva();
}

// ---------- dicas ----------
const lista = a => a.length < 2 ? '' + a[0] : a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1], unicos = a => [...new Set(a)].sort((x, y) => x - y);
const unid = u => u.tipo === 'cor' ? 'área ' + AREAS[u.i][0] : `${u.i + 1}ª ${u.tipo}`;
function textoDica(s) {
  const f = s.fora.length, um = f === 1, m = um ? '1\u00a0X' : f + '\u00a0X'; if (s.tipo === 'tira') return `Marquei ${m}: com uma capivara ${um ? 'ali' : 'em qualquer um deles'}, a ${unid(s.u)} ficaria sem lugar.`;
  const de = k => s.eixo === 'linha' ? k / n | 0 : k % n, eixos = `${s.eixo}s ${lista(unicos(s.u.v.map(de)).map(x => x + 1))}`, cores = `áreas ${lista(unicos(s.u.v.map(k => reg[k])).map(x => AREAS[x][0]))}`;
  return s.porCor ? `As ${cores} só cabem nas ${eixos}. Então, nessas ${s.eixo}s, marquei ${m} nas outras cores.` : `As ${eixos} só têm lugar nas ${cores}. Então marquei ${m} nessas cores, fora dessas ${s.eixo}s.`;
}
function dica() {
  if (acabou) return; som.nota(700, .12, .12); esquece(); const mal = cel.findIndex((v, k) => (v === 2 && !sol.includes(k)) || (v === 1 && sol.includes(k)));
  if (mal >= 0) { if (avisou !== mal) dicas++; avisou = mal; foco = [mal]; comDica = true; fala(cel[mal] === 2 ? 'Esta capivara está no lugar errado. Toque nela para tirar.' : 'Este X está errado: esta casa ainda pode ter capivara.', 'dica'); return pinta(); }
  const p = postas(), cand = cel.map((v, k) => v === 2 ? 2 : v === 1 || p.some(q => Capi.ve(n, reg, q, k)) ? 0 : 1), s = Capi.passo(n, reg, cand); dicas++; comDica = true;
  if (!s) { const j = sol.find(k => cel[k] !== 2); lembra(); cel[j] = 2; ult = j; foco = [j]; comDica = false; som.ponto(p.length); fala('Esta é difícil! Coloquei uma capivara para você.', 'dica'); pinta(); return confere(); }
  if (s.tipo === 'poe') {
    const j = s.onde; foco = s.u.c; if (marca === j) { lembra(); cel[j] = 2; ult = j; foco = [j]; comDica = false; som.ponto(p.length); som.chia(1500, .16, .1); fala(`Pronto! Era a única casa livre da ${unid(s.u)}.`, 'dica'); marca = null; pinta(); return confere(); }
    marca = j; fala(`Na ${unid(s.u)} só sobrou uma casa livre. Ponha a capivara nela ou peça outra dica.`, 'dica');
  } else { lembra(); s.fora.forEach(k => { cel[k] = 1; }); foco = [...s.u.v]; novo = [...s.fora]; ult = s.fora[0]; fala(textoDica(s), 'dica'); }
  pinta();
}

// ---------- vitória ----------
const relog = s => `${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`;
function petalas() {
  if (calmo) return; const c0 = document.createElement('canvas'); c0.id = 'petalas'; c0.width = innerWidth; c0.height = innerHeight; document.body.append(c0); const c = c0.getContext('2d'), P = Array.from({ length: 34 }, (_, i) => ({ x: Math.random() * innerWidth, y: -20 - Math.random() * innerHeight * .7, v: 90 + Math.random() * 80, a: Math.random() * 6, r: 5 + Math.random() * 4, k: ['#ff9dc3', '#ffd0e2', '#ffe08a', '#fff'][i % 4] })); let t0 = 0, tt = 0;
  (function f(t) { if (!c0.isConnected) return; const dt = Math.min(.05, t0 ? (t - t0) / 1000 : 0); t0 = t; tt += dt; if (tt > 6.5) { c0.remove(); return; } c.clearRect(0, 0, c0.width, c0.height); c.globalAlpha = clamp((6.5 - tt) / 1.2, 0, 1); const card = lago.querySelector('.vitoria'), q = card ? card.getBoundingClientRect() : { top: 1e9 }; for (const p of P) { p.y += p.v * dt; p.a += dt * 1.6; if (p.y > q.top - 8 && p.y < q.bottom && p.x > q.left - 26 && p.x < q.right + 26) continue; bola(c, p.x + Math.sin(p.a) * 18, p.y, p.r, p.r * (.35 + .3 * Math.abs(Math.cos(p.a))), p.k, p.a); } requestAnimationFrame(f); })(0);
}
function confere() {
  const p = postas(); if (p.length !== n || p.some(k => !sol.includes(k))) return; acabou = true; esquece(); pinta(); clearInterval(relogio); som.festa(); treme([20, 40, 20, 40, 60]); const tab = lago.querySelector('#tab'); p.forEach(k => { const e = casas[k].querySelector('.capi'); if (e) e.getContext('2d').drawImage(limpo(e, peca(reg[k], { olho: 'feliz', boca: 'feliz' })), 0, 0); });
  const nf = 1 + !dicas + !erros; let s = 0, melhor = 0;
  if (modo === 'fase') { if (num + 1 > passadas()) grava('capi.ate', num + 1); const fl = flores(), a = fl[num]; melhor = a ? a[1] : 0; fl[num] = [Math.max(nf, a ? a[0] : 0), a ? Math.min(a[1], seg) : seg]; grava('capi.flor', fl); }
  else { if (!le('capi.dia.' + num, 0)) { const q = le('capi.seq', null) || { dia: 0, n: 0 }; s = q.dia === num ? q.n : q.dia === num - 1 ? q.n + 1 : 1; if (q.dia <= num) grava('capi.seq', { dia: num, n: s }); grava('capi.dia.' + num, seg || 1); } else s = sequencia(); }
  const prox = modo === 'fase' && num + 1 < F.length, frase = `Tempo ${relog(seg)}${dicas ? ` com ${dicas} ${dicas === 1 ? 'dica' : 'dicas'}` : ''}.` + (melhor ? seg < melhor ? ' Novo recorde!' : ` Seu melhor: ${relog(melhor)}.` : '') + (s ? s === 1 ? ' Primeiro dia da sua sequência!' : ` São ${s} dias seguidos no desafio!` : '') + (modo === 'fase' && !prox ? ' Você resolveu a última fase. Que craque!' : '');
  const fim = lago.querySelector('#fim'), de = tab.getBoundingClientRect(); lago.classList.add('pronto');
  fim.innerHTML = `<div class="vitoria"><h2>Resolvido!</h2><div class="flores">${[['Resolveu', 1], [dicas ? 'Usou dica' : 'Sem dica', !dicas], [erros ? 'Teve erro' : 'Sem erro', !erros]].map(([t, v]) => `<span class="${v ? '' : 'nao'}">${t}</span>`).join('')}</div><p>${frase}</p><div class="pe"><button id="px">${prox ? 'Próxima fase' : modo === 'dia' ? 'Contar aos amigos' : 'Ver as fases'}</button><button class="sec" id="ini">Início</button></div></div>`;
  [...fim.querySelectorAll('.flores span')].forEach((e, i) => { const t = telinha(e.className ? FLOR0 : FLOR, ''); t.style.setProperty('--i', i); e.prepend(t); });
  if (!calmo && tab.animate) { const pa = tab.getBoundingClientRect(); tab.animate([{ transform: `translate(${de.left + de.width / 2 - pa.left - pa.width / 2}px,${de.top + de.height / 2 - pa.top - pa.height / 2}px) scale(${de.width / pa.width})` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.3,1.1,.5,1)' }); } tab.classList.add('fim'); petalas();
  fim.querySelector('#ini').onclick = inicio; fim.querySelector('#px').onclick = e => { if (prox) abre('fase', num + 1); else if (modo === 'dia') conta(e.currentTarget, s); else mapa(); };
}
const limpo = (e, s) => { e.getContext('2d').clearRect(0, 0, e.width, e.height); return s; };
function textoConta(s) { const d = new Date(num * 864e5); return `Capivara Lógica, desafio de ${d.getUTCDate()}/${d.getUTCMonth() + 1}: resolvi em ${relog(seg)}, ${dicas ? 'com ' + dicas + (dicas === 1 ? ' dica' : ' dicas') : 'sem dica'}${s > 1 ? `. Já são ${s} dias seguidos` : ''}. Consegue mais rápido?`; }
function conta(b, s) { const t = textoConta(s), mostra = () => { const p = lago.querySelector('.vitoria p'); p.className = 'texto'; p.textContent = t; }; if (navigator.share) navigator.share({ text: t }).catch(e => { if (e && e.name !== 'AbortError') mostra(); }); else if (navigator.clipboard) navigator.clipboard.writeText(t).then(() => { b.textContent = 'Texto copiado'; }).catch(mostra); else mostra(); }

document.addEventListener('contextmenu', e => e.preventDefault()); document.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
let tm; addEventListener('resize', () => { clearTimeout(tm); tm = setTimeout(() => mudaCena(modoCena), 120); }); addEventListener('pagehide', () => { if (cel && !acabou && lago.classList.contains('jogo')) salva(); });
window.CJ = { abre, toca, dica, inicio, mapa, est: () => ({ n, sol, cel, acabou, reg, dicas, erros, foco, novo, hist: hist.length, seg }) }; inicio(); if (document.fonts) document.fonts.load('20px Bungee').then(() => { if (lago.className === 'fases') mapa(); else if (lago.className === 'inicio') mudaCena('casa'); });
let diaTela = hoje(); document.addEventListener('visibilitychange', () => { if (!document.hidden && diaTela !== hoje()) { diaTela = hoje(); if (lago.className === 'inicio') inicio(); } });
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
