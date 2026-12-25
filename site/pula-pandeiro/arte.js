// Desenhos do Pula Pandeiro no jeito da xilogravura de cordel: tinta preta, cortes claros, papel colorido.
(function () {
'use strict';
const { TIPOS, T, ALTO, deco, portal } = Fis;
const CREME = '#fff4dc', BRASA = '#c8402b';
const PAPEIS = [
  { nome: 'Rosa', papel: '#f1b9aa', longe: '#e6a493', perto: '#d58d7b', tinta: '#261613', cor: '#2f7a78', cena: 'casas' },
  { nome: 'Amarelo', papel: '#f0d183', longe: '#e2bd66', perto: '#cba24a', tinta: '#261a0f', cor: '#b8502f', cena: 'sertao' },
  { nome: 'Azul', papel: '#b0d2dc', longe: '#97c0cc', perto: '#79a7b6', tinta: '#13222b', cor: '#d08a2c', cena: 'mar' },
  { nome: 'Noite', papel: '#34416b', longe: '#3f4d7a', perto: '#4d5c8b', tinta: '#141a31', cor: '#c9653f', cena: 'noite', escuro: 1 },
  { nome: 'Verde', papel: '#bcd6a6', longe: '#a5c48d', perto: '#88ab70', tinta: '#17231a', cor: '#b5473a', cena: 'mata' },
  { nome: 'Rio', papel: '#2f5b5c', longe: '#3a696a', perto: '#4a7b7a', tinta: '#0f2324', cor: '#d39a3c', cena: 'mata', escuro: 1 },
  { nome: 'Laranja', papel: '#f2b97b', longe: '#e5a562', perto: '#d08c48', tinta: '#28170d', cor: '#36668f', cena: 'casas' },
  { nome: 'Vinho', papel: '#703846', longe: '#7e4452', perto: '#925564', tinta: '#2a1019', cor: '#cf9438', cena: 'sertao', escuro: 1 },
];
const PELES = [
  { nome: 'Da feira', aro: '#b8502f', pele: '#fbe3b6', prata: '#e9dfc9', preco: 0 },
  { nome: 'Anil', aro: '#2f6f9c', pele: '#e6f0ea', prata: '#f0d183', preco: 0 },
  { nome: 'Cajá', aro: '#d9861f', pele: '#ffe08a', prata: '#fff4dc', preco: 3 },
  { nome: 'Mata', aro: '#2e7350', pele: '#cfe5b0', prata: '#f0d183', preco: 6 },
  { nome: 'Jambo', aro: '#8d2347', pele: '#f3b7c0', prata: '#fff4dc', preco: 10 },
  { nome: 'Couro', aro: '#3b261a', pele: '#c98f58', prata: '#e8c15f', preco: 14 },
  { nome: 'Lua cheia', aro: '#2a3157', pele: '#d8dcec', prata: '#fff4dc', preco: 18 },
  { nome: 'Mestre', aro: '#1d1512', pele: '#e8b93c', prata: '#fff4dc', preco: 24 },
];
const sorte = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const tela = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; };
const pol = (g, p, fecha = 1) => { g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); if (fecha) g.closePath(); };
// contorno claro em volta e tinta por dentro: o perigo aparece em qualquer papel
function carimbo(g, tinta, faz) { g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = CREME; g.lineWidth = 0.13; faz(); g.stroke(); g.fillStyle = tinta; faz(); g.fill(); }
function corte(g, x1, y1, x2, y2, w, cor) { const a = Math.atan2(y2 - y1, x2 - x1) + Math.PI / 2, c = Math.cos(a) * w, s = Math.sin(a) * w, mx = (x1 + x2) / 2, my = (y1 + y2) / 2; g.fillStyle = cor || CREME; pol(g, [[x1, y1], [mx + c, my + s], [x2, y2], [mx - c, my - s]]); g.fill(); }

// Cada desenho ocupa uma casa: x de 0 a 1, y de 0 (alto) a 1 (chão).
const DES = {
  cacto(g, P) {
    const f = () => { g.beginPath(); g.moveTo(0.4, 1.02); g.lineTo(0.4, 0.8); g.lineTo(0.22, 0.8); g.quadraticCurveTo(0.12, 0.79, 0.12, 0.68); g.lineTo(0.12, 0.5); g.arc(0.185, 0.5, 0.065, Math.PI, 0); g.lineTo(0.25, 0.66); g.lineTo(0.4, 0.66); g.lineTo(0.4, 0.36); g.arc(0.5, 0.36, 0.1, Math.PI, 0); g.lineTo(0.6, 0.58); g.lineTo(0.75, 0.58); g.lineTo(0.75, 0.46); g.arc(0.815, 0.46, 0.065, Math.PI, 0); g.lineTo(0.88, 0.6); g.quadraticCurveTo(0.88, 0.72, 0.78, 0.72); g.lineTo(0.6, 0.72); g.lineTo(0.6, 1.02); g.closePath(); };
    carimbo(g, P.tinta, f); for (const [x, a, b] of [[0.46, 0.38, 0.62], [0.54, 0.42, 0.7], [0.47, 0.7, 0.96], [0.54, 0.78, 0.97], [0.185, 0.52, 0.68], [0.815, 0.49, 0.62]]) corte(g, x, a, x, b, 0.016);
    g.fillStyle = BRASA; g.beginPath(); g.arc(0.5, 0.27, 0.055, 0, 7); g.arc(0.19, 0.435, 0.04, 0, 7); g.arc(0.815, 0.395, 0.04, 0, 7); g.fill();
  },
  cactinho(g, P) { carimbo(g, P.tinta, () => { g.beginPath(); g.ellipse(0.5, 0.86, 0.27, 0.2, 0, Math.PI, 0); g.lineTo(0.77, 1.02); g.lineTo(0.23, 1.02); g.closePath(); }); for (const x of [-0.15, 0, 0.15]) corte(g, 0.5 + x * 0.6, 0.71, 0.5 + x, 0.98, 0.018); g.fillStyle = BRASA; g.beginPath(); g.ellipse(0.5, 0.67, 0.1, 0.055, 0, 0, 7); g.fill(); },
  fogueira(g, P) {
    const ch = (k, dy) => { g.beginPath(); g.moveTo(0.5 - 0.3 * k, 0.88); g.quadraticCurveTo(0.16 + (1 - k) * 0.3, 0.6 + dy, 0.33 + (1 - k) * 0.12, 0.45 + dy); g.quadraticCurveTo(0.4, 0.58 + dy, 0.45, 0.55 + dy); g.quadraticCurveTo(0.42, 0.35 + dy, 0.55, 0.22 + dy); g.quadraticCurveTo(0.55, 0.42 + dy, 0.66 - (1 - k) * 0.06, 0.5 + dy); g.quadraticCurveTo(0.7 - (1 - k) * 0.1, 0.42 + dy, 0.72 - (1 - k) * 0.1, 0.4 + dy); g.quadraticCurveTo(0.9 - (1 - k) * 0.3, 0.68 + dy, 0.5 + 0.3 * k, 0.88); g.closePath(); };
    carimbo(g, BRASA, () => ch(1, 0.08)); g.fillStyle = '#f0b04a'; ch(0.6, 0.24); g.fill();
    carimbo(g, P.tinta, () => { g.beginPath(); g.roundRect(0.08, 0.84, 0.84, 0.17, 0.07); }); corte(g, 0.16, 0.9, 0.55, 0.91, 0.016); corte(g, 0.45, 0.96, 0.84, 0.95, 0.016);
  },
  roda(g, P) { // gira: desenhada em volta de (0.5, 0.5)
    carimbo(g, P.tinta, () => { g.beginPath(); for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2, r = i % 2 ? 0.49 : 0.66; g.lineTo(0.5 + Math.cos(a) * r, 0.5 + Math.sin(a) * r); } g.closePath(); });
    g.strokeStyle = CREME; g.lineWidth = 0.035; g.beginPath(); g.arc(0.5, 0.5, 0.38, 0, 7); g.stroke(); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; corte(g, 0.5 + Math.cos(a) * 0.12, 0.5 + Math.sin(a) * 0.12, 0.5 + Math.cos(a) * 0.35, 0.5 + Math.sin(a) * 0.35, 0.035); } g.fillStyle = BRASA; g.beginPath(); g.arc(0.5, 0.5, 0.1, 0, 7); g.fill();
  },
  zabumba(g, P) {
    carimbo(g, P.cor, () => { g.beginPath(); g.roundRect(0.05, 0.66, 0.9, 0.36, 0.05); });
    g.strokeStyle = P.tinta; g.lineWidth = 0.05; g.beginPath(); g.roundRect(0.05, 0.66, 0.9, 0.36, 0.05); g.stroke(); g.lineWidth = 0.03; g.strokeStyle = CREME; g.beginPath(); for (let i = 0; i < 5; i++) { g.moveTo(0.12 + i * 0.17, 0.78); g.lineTo(0.205 + i * 0.17, 0.94); g.lineTo(0.29 + i * 0.17 - 0.005, 0.78); } g.stroke();
    g.fillStyle = CREME; g.strokeStyle = P.tinta; g.lineWidth = 0.05; g.beginPath(); g.roundRect(0.02, 0.6, 0.96, 0.13, 0.06); g.fill(); g.stroke();
  },
  nota(g, P) { g.lineCap = 'round'; g.strokeStyle = P.tinta; g.lineWidth = 0.17; g.beginPath(); g.arc(0.5, 0.5, 0.44, 0, 7); g.stroke(); g.strokeStyle = '#f0b93e'; g.lineWidth = 0.09; g.beginPath(); g.arc(0.5, 0.5, 0.44, 0, 7); g.stroke();
    carimbo(g, P.tinta, () => { g.beginPath(); g.ellipse(0.42, 0.65, 0.12, 0.09, -0.4, 0, 7); g.moveTo(0.5, 0.64); g.lineTo(0.5, 0.24); g.lineTo(0.7, 0.33); g.lineTo(0.7, 0.44); g.lineTo(0.55, 0.37); g.lineTo(0.55, 0.64); g.closePath(); }); },
  estrela(g, P) { carimbo(g, '#f0b93e', () => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 0.2 : 0.44; g.lineTo(0.5 + Math.cos(a) * r, 0.52 + Math.sin(a) * r); } g.closePath(); }); g.strokeStyle = P.tinta; g.lineWidth = 0.05; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 0.2 : 0.44; g.lineTo(0.5 + Math.cos(a) * r, 0.52 + Math.sin(a) * r); } g.closePath(); g.stroke(); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * 2 / 5; corte(g, 0.5, 0.52, 0.5 + Math.cos(a) * 0.32, 0.52 + Math.sin(a) * 0.32, 0.018, P.tinta); } },
  // enfeites: tom sobre tom, para nunca parecerem perigo
  coqueiro(g, P) { g.strokeStyle = P.perto; g.lineCap = 'round'; g.lineWidth = 0.13; g.beginPath(); g.moveTo(0.45, 1); g.quadraticCurveTo(0.42, 0, 0.6, -1.1); g.stroke(); g.lineWidth = 0.12; for (const [x, y] of [[-0.5, -1], [-0.35, -1.5], [0.3, -1.85], [1.2, -1.6], [1.6, -1.05], [1.15, -0.65], [0, -0.6]]) { g.beginPath(); g.moveTo(0.6, -1.12); g.quadraticCurveTo((0.6 + x) / 2, Math.min(-1.15, y) - 0.28, x, y); g.stroke(); } g.strokeStyle = P.papel; g.lineWidth = 0.03; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(0.4, 0.8 - i * 0.3); g.lineTo(0.54, 0.76 - i * 0.3); g.stroke(); } },
  casa(g, P) { g.fillStyle = P.perto; g.fillRect(-0.35, 0, 1.7, 1); pol(g, [[-0.55, 0.05], [0.5, -0.8], [1.55, 0.05]]); g.fill(); g.fillStyle = P.papel; g.fillRect(0.3, 0.4, 0.4, 0.6); g.fillRect(-0.17, 0.32, 0.3, 0.3); g.fillRect(0.87, 0.32, 0.3, 0.3); for (let i = 0; i < 4; i++) corte(g, -0.3 + i * 0.1, -0.02 - i * 0.18, 1.3 - i * 0.1, -0.02 - i * 0.18, 0.018, P.papel); },
  bandeira(g, P) { g.strokeStyle = P.perto; g.lineWidth = 0.04; g.beginPath(); g.moveTo(-1, 0.1); g.quadraticCurveTo(0.5, 0.45, 2, 0.1); g.stroke(); for (let i = 0; i < 6; i++) { const x = -0.8 + i * 0.5, y = 0.28 - Math.pow((x + 0.12 - 0.5) / 1.5, 2) * 0.17; g.fillStyle = i % 2 ? P.perto : P.escuro ? P.cor : CREME; pol(g, [[x, y], [x + 0.28, y], [x + 0.28, y + 0.42], [x + 0.14, y + 0.3], [x, y + 0.42]]); g.fill(); } },
  flor(g, P) { g.strokeStyle = P.perto; g.lineWidth = 0.07; g.beginPath(); g.moveTo(0.5, 1); g.lineTo(0.5, 0.55); g.stroke(); g.fillStyle = P.perto; for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; g.beginPath(); g.ellipse(0.5 + Math.cos(a) * 0.16, 0.45 + Math.sin(a) * 0.16, 0.12, 0.075, a, 0, 7); g.fill(); } g.fillStyle = P.papel; g.beginPath(); g.arc(0.5, 0.45, 0.07, 0, 7); g.fill(); },
  passaro(g, P) { g.fillStyle = P.perto; g.beginPath(); g.moveTo(-0.1, 0.5); g.quadraticCurveTo(0.3, 0.2, 0.7, 0.42); g.lineTo(1.05, 0.38); g.lineTo(0.8, 0.56); g.quadraticCurveTo(0.5, 0.8, -0.1, 0.5); g.fill(); pol(g, [[0.3, 0.45], [0.1, -0.15], [0.6, 0.4]]); g.fill(); g.fillStyle = P.papel; g.beginPath(); g.arc(0.72, 0.48, 0.035, 0, 7); g.fill(); },
};
const ICO = { // ícones dos portais, em volta de (0,0), raio 0.5
  pandeiro: (g, P) => pandeiro(g, 0.36, 0, PELES[0], P), pipa: (g, P) => pipa(g, 0.42, PELES[0], P, 0), piao: (g, P) => piao(g, 0.4, PELES[0], P, 0), peteca: (g, P) => peteca(g, 0.4, PELES[0], P),
  vira: (g, P) => seta(g, P, -1), normal: (g, P) => seta(g, P, 1), v3: (g, P) => vel(g, P, 1), v4: (g, P) => vel(g, P, 2), v5: (g, P) => vel(g, P, 3),
};
function seta(g, P, s) { g.fillStyle = P.tinta; pol(g, [[-0.13, -0.32 * s], [0.13, -0.32 * s], [0.13, 0.02 * s], [0.31, 0.02 * s], [0, 0.36 * s], [-0.31, 0.02 * s], [-0.13, 0.02 * s]]); g.fill(); }
function vel(g, P, n) { g.fillStyle = P.tinta; for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * 0.24 - 0.12; pol(g, [[x, -0.26], [x + 0.1, -0.26], [x + 0.27, 0], [x + 0.1, 0.26], [x, 0.26], [x + 0.15, 0]]); g.fill(); } }
const icoDe = (t) => { const d = TIPOS[t]; return ICO[d.modo || (d.grav ? (d.grav < 0 ? 'vira' : 'normal') : 'v' + d.vel)]; };
const corPortal = (t) => { const d = TIPOS[t]; return d.modo ? '#f0b93e' : d.grav ? '#7fc0b4' : '#f0957a'; };

// ---------- personagem ----------
function rosto(g, r, P, bravo) { g.fillStyle = P.tinta; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * r * 0.27, -r * 0.1, r * 0.1, r * 0.15, 0, 0, 7); g.fill(); g.fillStyle = CREME; g.beginPath(); g.arc(s * r * 0.27 + r * 0.03, -r * 0.15, r * 0.04, 0, 7); g.fill(); g.fillStyle = P.tinta; } g.strokeStyle = P.tinta; g.lineWidth = r * 0.08; g.lineCap = 'round'; g.beginPath(); if (bravo) g.arc(0, r * 0.36, r * 0.16, Math.PI * 1.15, Math.PI * 1.85); else g.arc(0, r * 0.1, r * 0.24, Math.PI * 0.15, Math.PI * 0.85); g.stroke(); }
function pandeiro(g, r, rot, S, P, bravo) {
  g.save(); g.rotate(rot); g.fillStyle = CREME; g.beginPath(); g.arc(0, 0, r * 1.13, 0, 7); g.fill(); g.fillStyle = P.tinta; g.beginPath(); g.arc(0, 0, r * 1.02, 0, 7); g.fill(); g.fillStyle = S.aro; g.beginPath(); g.arc(0, 0, r * 0.94, 0, 7); g.fill();
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 + 0.31; g.save(); g.rotate(a); g.fillStyle = P.tinta; g.fillRect(-r * 0.17, -r * 0.98, r * 0.34, r * 0.26); g.fillStyle = S.prata; g.beginPath(); g.ellipse(0, -r * 0.92, r * 0.14, r * 0.045, 0, 0, 7); g.ellipse(0, -r * 0.79, r * 0.14, r * 0.045, 0, 0, 7); g.fill(); g.restore(); }
  g.fillStyle = P.tinta; g.beginPath(); g.arc(0, 0, r * 0.71, 0, 7); g.fill(); g.fillStyle = S.pele; g.beginPath(); g.arc(0, 0, r * 0.65, 0, 7); g.fill(); rosto(g, r * 0.92, P, bravo); g.restore();
}
function pipa(g, r, S, P, t) {
  g.save(); g.lineJoin = 'round'; g.strokeStyle = CREME; g.lineCap = 'round'; const rabo = (w, c) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(-r * 0.7, r * 0.55); for (let i = 1; i < 9; i++) g.lineTo(-r * (0.7 + i * 0.2), r * (0.6 + Math.sin(t * 9 - i * 0.9) * 0.16 + i * 0.02)); g.stroke(); }; rabo(r * 0.24, CREME); rabo(r * 0.1, P.tinta);
  const f = (k) => pol(g, [[r * 1.15 * k, -r * 0.35 * k], [r * 0.15 * k, r * 0.95 * k], [-r * 0.95 * k, r * 0.5 * k], [-r * 0.2 * k, -r * 1.0 * k]]); g.fillStyle = CREME; f(1.12); g.fill(); g.fillStyle = P.tinta; f(1); g.fill(); g.fillStyle = S.aro; f(0.88); g.fill();
  g.strokeStyle = S.prata; g.lineWidth = r * 0.06; g.beginPath(); g.moveTo(-r * 0.18, -r * 0.88); g.lineTo(r * 0.13, r * 0.84); g.moveTo(r, -r * 0.31); g.lineTo(-r * 0.83, r * 0.44); g.stroke(); g.fillStyle = P.tinta; g.beginPath(); g.arc(r * 0.05, 0, r * 0.6, 0, 7); g.fill(); g.fillStyle = S.pele; g.beginPath(); g.arc(r * 0.05, 0, r * 0.53, 0, 7); g.fill(); g.translate(r * 0.08, 0); rosto(g, r * 0.72, P); g.restore();
}
function piao(g, r, S, P, t) {
  g.save(); const f = (k) => { g.beginPath(); g.moveTo(0, r * 1.05 * k); g.quadraticCurveTo(-r * 0.95 * k, r * 0.35 * k, -r * 0.92 * k, -r * 0.2 * k); g.quadraticCurveTo(-r * 0.8 * k, -r * 0.8 * k, 0, -r * 0.82 * k); g.quadraticCurveTo(r * 0.8 * k, -r * 0.8 * k, r * 0.92 * k, -r * 0.2 * k); g.quadraticCurveTo(r * 0.95 * k, r * 0.35 * k, 0, r * 1.05 * k); g.closePath(); };
  g.fillStyle = CREME; f(1.12); g.fill(); g.fillStyle = P.tinta; f(1); g.fill(); g.save(); f(0.88); g.clip(); g.fillStyle = S.pele; g.fillRect(-r, -r, r * 2, r * 2.2); g.fillStyle = S.aro; g.fillRect(-r, -r, r * 2, r * 0.45); g.fillRect(-r, r * 0.4, r * 2, r); g.fillStyle = S.prata; for (let i = -3; i < 4; i++) g.fillRect(((i * 0.6 + t * 6) % 2 - 0.1) * r, -r * 0.72, r * 0.2, r * 0.12); g.restore(); g.translate(0, -r * 0.05); rosto(g, r * 0.8, P); g.restore();
}
function peteca(g, r, S, P) {
  g.save(); for (const [a, c] of [[-0.62, S.prata], [0.62, S.prata], [-0.22, S.aro], [0.22, S.aro]]) { g.save(); g.rotate(a); for (const [k, co] of [[1.2, CREME], [1.02, P.tinta], [0.8, c]]) { g.fillStyle = co; g.beginPath(); g.ellipse(0, -r * 0.75, r * 0.24 * k, r * 0.56 * (0.86 + k * 0.14), 0, 0, 7); g.fill(); } corte(g, 0, -r * 1.2, 0, -r * 0.3, r * 0.03, P.tinta); g.restore(); }
  g.translate(0, r * 0.3); g.fillStyle = CREME; g.beginPath(); g.ellipse(0, 0, r * 0.86, r * 0.72, 0, 0, 7); g.fill(); g.fillStyle = P.tinta; g.beginPath(); g.ellipse(0, 0, r * 0.76, r * 0.63, 0, 0, 7); g.fill(); g.fillStyle = S.pele; g.beginPath(); g.ellipse(0, 0, r * 0.68, r * 0.55, 0, 0, 7); g.fill(); rosto(g, r * 0.8, P); g.restore();
}

// ---------- cache de carimbos ----------
let guard = new Map();
const M = 2; // margem em casas em volta de cada desenho
function carimbado(id, k, px) {
  const c = id + k + '_' + px; let v = guard.get(c); if (v) return v;
  if (guard.size > 260) guard = new Map();
  const m = id === 'coqueiro' || id === 'casa' || id === 'bandeira' ? M : 0.35, P = PAPEIS[k]; v = tela((1 + 2 * m) * px, (1 + 2 * m) * px); v.m = m; const g = v.getContext('2d'); g.scale(px, px); g.translate(m, m); DES[id](g, P); guard.set(c, v); return v;
}
function bloco(tipo, k, px, viz) { // viz: vizinhos (1 cima, 2 direita, 4 baixo, 8 esquerda)
  const c = 'b' + tipo + k + '_' + px + '_' + viz; let v = guard.get(c); if (v) return v;
  const P = PAPEIS[k]; v = tela(px, px); const g = v.getContext('2d'); g.scale(px, px); const E = 0.09;
  if (tipo === 'tijolo') { g.fillStyle = P.cor; g.fillRect(0, 0, 1, 1); g.fillStyle = P.tinta; g.globalAlpha = 0.75; for (const [x, y, w, h] of [[0, 0.31, 1, 0.045], [0, 0.645, 1, 0.045], [0.5, 0, 0.045, 0.31], [0.2, 0.33, 0.045, 0.32], [0.72, 0.33, 0.045, 0.32], [0.5, 0.67, 0.045, 0.33]]) g.fillRect(x, y, w, h); g.globalAlpha = 1; }
  else { g.fillStyle = CREME; g.fillRect(0, 0, 1, 1); corte(g, 0.2, 0.36, 0.62, 0.3, 0.022, P.tinta); corte(g, 0.42, 0.56, 0.84, 0.5, 0.022, P.tinta); corte(g, 0.16, 0.76, 0.55, 0.7, 0.022, P.tinta); corte(g, 0.66, 0.8, 0.86, 0.77, 0.018, P.tinta); }
  g.fillStyle = P.tinta; if (!(viz & 1)) { g.fillRect(0, 0, 1, E * 1.3); if (tipo === 'tijolo') { g.fillStyle = CREME; g.fillRect(0, E * 1.3, 1, 0.06); g.fillStyle = P.tinta; } } if (!(viz & 2)) g.fillRect(1 - E, 0, E, 1); if (!(viz & 4)) g.fillRect(0, 1 - E, 1, E); if (!(viz & 8)) g.fillRect(0, 0, E, 1);
  guard.set(c, v); return v;
}
function tabua(k, px) { const c = 't' + k + '_' + px; let v = guard.get(c); if (v) return v; const P = PAPEIS[k]; v = tela(px, px * 0.4); const g = v.getContext('2d'); g.scale(px, px); g.fillStyle = P.tinta; g.fillRect(0, 0, 1, 0.35); g.fillStyle = CREME; g.fillRect(0, 0.07, 1, 0.2); corte(g, 0.1, 0.14, 0.6, 0.15, 0.014, P.tinta); corte(g, 0.45, 0.21, 0.92, 0.2, 0.014, P.tinta); guard.set(c, v); return v; }
// textura do chão: tinta com cortes claros
function chaoTex(k, px) { const c = 'c' + k + '_' + px; let v = guard.get(c); if (v) return v; const P = PAPEIS[k]; v = tela(px * 8, px * 6); const g = v.getContext('2d'); g.scale(px, px); g.fillStyle = P.tinta; g.fillRect(0, 0, 8, 6); g.fillStyle = CREME; g.fillRect(0, 0.08, 8, 0.07); const r = sorte(k * 31 + 5); g.globalAlpha = 0.5; for (let i = 0; i < 46; i++) { const x = r() * 7, y = 0.4 + Math.pow(r(), 1.5) * 5.4, w = 0.3 + r() * 0.7; g.globalAlpha = 0.55 * (1 - y / 7); corte(g, x, y, x + w, y + 0.05 - r() * 0.1, 0.03); } g.globalAlpha = 1; guard.set(c, v); return v; }

// ---------- fundo ----------
function camada(k, n, w, h, dpr) { // n: 0 longe, 1 perto. Faixa que se repete
  const c = 'f' + k + n + '_' + w + '_' + h; let v = guard.get(c); if (v) return v; const P = PAPEIS[k], L = Math.ceil(h * 2.6); v = tela(L * dpr, h * dpr); v.L = L; const g = v.getContext('2d'); g.scale(dpr * h, dpr * h); const X = L / h, r = sorte(k * 97 + n * 13 + 3), cor = n ? P.perto : P.longe, atras = n ? P.longe : P.papel; g.fillStyle = cor;
  const morro = (b, a, f1, f2) => { g.beginPath(); g.moveTo(0, 1); for (let i = 0; i <= 80; i++) { const t = i / 80; g.lineTo(t * X, b - a * (Math.sin(t * 6.2832 * f1 + k) * 0.6 + Math.sin(t * 6.2832 * f2 + 2) * 0.4)); } g.lineTo(X, 1); g.closePath(); g.fill(); };
  const riscos = (q, y0) => { g.save(); g.globalAlpha = 0.6; for (let i = 0; i < q; i++) { const x = r() * (X - 0.25), y = y0 + r() * (0.96 - y0); corte(g, x, y, x + 0.08 + r() * 0.12, y + 0.01, 0.004, atras); } g.restore(); };
  const cena = P.cena;
  if (cena === 'sertao') { if (!n) { for (let i = 0; i < 4; i++) { const x = (i + 0.2 + r() * 0.3) * X / 4, l = 0.2 + r() * 0.15, a = 0.3 + r() * 0.2; pol(g, [[x - 0.1, 1], [x, 1 - a], [x + l, 1 - a - 0.02], [x + l + 0.12, 1]]); g.fill(); } morro(0.86, 0.04, 2, 5); riscos(26, 0.7); } else { morro(0.86, 0.05, 1, 3); for (let i = 0; i < 5; i++) { const x = (i + 0.3 + r() * 0.4) * X / 5, a = 0.16 + r() * 0.1, y = 0.9; g.lineCap = 'round'; g.strokeStyle = cor; g.lineWidth = 0.035; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - a); g.moveTo(x, y - a * 0.4); g.lineTo(x - 0.06, y - a * 0.4); g.lineTo(x - 0.06, y - a * 0.8); g.moveTo(x, y - a * 0.55); g.lineTo(x + 0.06, y - a * 0.55); g.lineTo(x + 0.06, y - a * 0.95); g.stroke(); } riscos(22, 0.88); } }
  else if (cena === 'mar') { if (!n) { morro(0.8, 0.012, 6, 11); riscos(40, 0.84); for (const x of [0.5, 1.55, 2.2]) { const s = x === 1.55 ? 0.7 : 1; pol(g, [[x, 0.74], [x + 0.01, 0.74 - 0.3 * s], [x + 0.2 * s, 0.74]]); g.fill(); pol(g, [[x - 0.09 * s, 0.76], [x + 0.24 * s, 0.76], [x + 0.18 * s, 0.81], [x - 0.04 * s, 0.81]]); g.fill(); } } else { g.beginPath(); g.moveTo(0, 1); for (let i = 0; i < 13; i++) { const a = i * X / 13, b = X / 13; g.lineTo(a, 0.92); g.quadraticCurveTo(a + b * 0.5, 0.82, a + b, 0.92); } g.lineTo(X, 1); g.fill(); } }
  else if (cena === 'casas') { if (!n) { morro(0.72, 0.09, 1, 2); for (let i = 0; i < 9; i++) { const x = i * X / 9 + r() * 0.05, w2 = 0.11 + r() * 0.05, y = 0.62 + r() * 0.12; g.fillRect(x, y, w2, 0.4); pol(g, [[x - 0.015, y + 0.005], [x + w2 / 2, y - 0.07], [x + w2 + 0.015, y + 0.005]]); g.fill(); } g.fillRect(1.2, 0.3, 0.09, 0.5); pol(g, [[1.18, 0.31], [1.245, 0.18], [1.31, 0.31]]); g.fill(); g.fillStyle = P.papel; g.fillRect(1.23, 0.36, 0.03, 0.07); riscos(14, 0.8); } else { for (let i = 0; i < 9; i++) { const w2 = X / 9 - 0.02, x = i * X / 9 + 0.01, y = 0.7 + r() * 0.1; g.fillStyle = cor; g.fillRect(x, y, w2, 0.4); if (i % 3 === 1) pol(g, [[x, y + 0.004], [x + w2 * 0.5, y - 0.09], [x + w2, y + 0.004]]); else pol(g, [[x, y + 0.004], [x + 0.02, y - 0.04], [x + w2 - 0.02, y - 0.04], [x + w2, y + 0.004]]); g.fill(); g.fillStyle = atras; g.fillRect(x + w2 * 0.16, y + 0.06, w2 * 0.2, 0.08); g.fillRect(x + w2 * 0.62, y + 0.06, w2 * 0.2, 0.08); g.fillRect(x + w2 * 0.4, y + 0.09, w2 * 0.17, 0.3); } } }
  else if (cena === 'noite') { if (!n) { morro(0.78, 0.07, 1, 3); for (let i = 0; i < 6; i++) { const x = i * X / 6 + 0.1; g.fillRect(x, 0.66, 0.13, 0.3); pol(g, [[x - 0.02, 0.665], [x + 0.065, 0.58], [x + 0.15, 0.665]]); g.fill(); g.fillStyle = '#c9a35a'; g.fillRect(x + 0.05, 0.71, 0.03, 0.045); g.fillStyle = cor; } } else { g.strokeStyle = cor; g.lineWidth = 0.008; for (let f = 0; f < 2; f++) { const y = 0.1 + f * 0.24; for (let s = 0; s < 3; s++) { const a = s * X / 3 + f * X / 6, b = X / 3; g.beginPath(); g.moveTo(a, y); g.quadraticCurveTo(a + b / 2, y + 0.16, a + b, y); g.stroke(); for (let i = 1; i < 9; i++) { const t = i / 9, x = a + b * t, yy = y + 0.32 * t * (1 - t); if (x > X - 0.05) continue; g.fillStyle = ['#8a6a5c', '#6c7aa3', '#7d8a6d'][i % 3]; pol(g, [[x, yy], [x + 0.045, yy], [x + 0.045, yy + 0.07], [x + 0.0225, yy + 0.05], [x, yy + 0.07]]); g.fill(); } } } g.fillStyle = cor; morro(0.93, 0.02, 2, 4); } }
  else { if (!n) { for (let i = 0; i < 11; i++) { const x = i * X / 11 + 0.05, a = 0.35 + r() * 0.25, R = 0.13 + r() * 0.05; g.fillRect(x - 0.02, 1 - a, 0.04, a); g.beginPath(); g.arc(x, 1 - a, R, 0, 7); g.arc(x - R * 0.7, 1 - a + R * 0.4, R * 0.7, 0, 7); g.arc(x + R * 0.7, 1 - a + R * 0.4, R * 0.7, 0, 7); g.fill(); } g.fillRect(0, 0.82, X, 0.2); riscos(34, 0.45); } else { for (let i = 0; i < 26; i++) { const x = r() * X, a = 0.12 + r() * 0.2; for (const d of [-0.07, -0.03, 0.02, 0.07]) { pol(g, [[x - 0.012, 1], [x + d, 1 - a + Math.abs(d)], [x + 0.012, 1]]); g.fill(); } } g.fillRect(0, 0.95, X, 0.06); } }
  guard.set(c, v); return v;
}
function astro(k, R, dpr) { const c = 'a' + k + '_' + R; let v = guard.get(c); if (v) return v; const P = PAPEIS[k]; v = tela(R * 4 * dpr, R * 4 * dpr); const g = v.getContext('2d'); g.scale(dpr * R, dpr * R); g.translate(2, 2);
  if (P.escuro) { g.fillStyle = P.perto; g.beginPath(); g.arc(0, 0, 1.12, 0, 7); g.fill(); g.fillStyle = '#e7dcc0'; g.beginPath(); g.arc(0, 0, 0.92, 0, 7); g.fill(); g.globalAlpha = 0.35; for (const [x, y, r] of [[-0.3, -0.2, 0.2], [0.35, 0.1, 0.14], [-0.05, 0.42, 0.17], [0.2, -0.5, 0.1]]) { g.fillStyle = P.perto; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } }
  else { g.fillStyle = P.longe; for (let i = 0; i < 16; i++) { const a = i / 16 * 6.2832, l = i % 2 ? 1.5 : 1.85; pol(g, [[Math.cos(a - 0.1) * 1.08, Math.sin(a - 0.1) * 1.08], [Math.cos(a) * l, Math.sin(a) * l], [Math.cos(a + 0.1) * 1.08, Math.sin(a + 0.1) * 1.08]]); g.fill(); } g.beginPath(); g.arc(0, 0, 0.95, 0, 7); g.fill(); g.strokeStyle = P.papel; g.lineWidth = 0.06; g.beginPath(); g.arc(0, 0, 0.78, 0, 7); g.stroke(); }
  guard.set(c, v); return v; }
function fundo(g, k, W, H, chaoY, camX, u, dpr) {
  const P = PAPEIS[k]; g.fillStyle = P.papel; g.fillRect(0, 0, W, H); const h = Math.min(chaoY, Math.max(W * 0.62, 240)), R = Math.round(Math.min(W, H) * 0.13), a = astro(k, R, dpr); g.drawImage(a, W * 0.72 - R * 2, Math.max(R * 1.6, chaoY - h * 1.02) - R * 2, R * 4, R * 4);
  if (P.escuro) { const r = sorte(k + 11); g.fillStyle = '#e7dcc0'; for (let i = 0; i < 26; i++) { const x = r() * W, y = r() * (chaoY - h * 0.5), s = 1 + r() * 1.4; g.globalAlpha = 0.35 + r() * 0.35; g.fillRect(x, y, s, s); } g.globalAlpha = 1; }
  for (const n of [0, 1]) { const hh = Math.round(h * (n ? 0.62 : 0.8)), c = camada(k, n, 0, hh, dpr), L = c.L; let x = -((camX * u * (n ? 0.32 : 0.13)) % L); if (x > 0) x -= L; for (; x < W; x += L) g.drawImage(c, Math.round(x), chaoY - hh, L + 1, hh); }
}

// Prepara uma fase para desenhar: vizinhos dos blocos e trechos com teto.
function prepara(F) {
  const oc = new Set(); for (const o of F.objs) if (o.t === T.bloco || o.t === T.tijolo) oc.add(o.x * 16 + o.y);
  F.viz = F.objs.map((o) => (o.t === T.bloco || o.t === T.tijolo ? (oc.has(o.x * 16 + o.y + 1) ? 1 : 0) | (oc.has(o.x * 16 + 16 + o.y) ? 2 : 0) | (oc.has(o.x * 16 + o.y - 1) || o.y === 0 ? 4 : 0) | (oc.has(o.x * 16 - 16 + o.y) ? 8 : 0) : 0));
  F.faixas = []; F.objs.forEach((o, i) => { (F.faixas[o.x >> 3] || (F.faixas[o.x >> 3] = [])).push(i); });
  F.tetos = []; let m = 'pandeiro', s = 1, ini = -1; for (const p of F.portais) { const d = TIPOS[p.t]; if (d.modo) { m = d.modo; if (m === 'pipa' || m === 'peteca') s = 1; } if (d.grav) s = d.grav; const f = m !== 'pandeiro' || s < 0; if (f && ini < 0) ini = p.x + 0.5; if (!f && ini >= 0) { F.tetos.push([ini, p.x + 0.5]); ini = -1; } } if (ini >= 0) F.tetos.push([ini, 1e6]);
  return F;
}
// v: {W,H,u,dpr,ox,chaoY,camX,camY,k,bat,pego,editor}
function mundo(g, F, v) {
  const { W, H, u, dpr, ox, camX, camY, k } = v, P = PAPEIS[k], px = Math.round(u * dpr), Y = (y) => v.chaoY - (y - camY) * u, X = (x) => ox + (x - camX) * u, cy = Y(0);
  fundo(g, k, W, H, Math.round(cy), camX, u, dpr);
  const x0 = Math.floor(camX - ox / u) - 2, x1 = Math.ceil(camX + (W - ox) / u) + 2, ct = chaoTex(k, px), pulso = v.bat == null ? 0 : Math.pow(1 - (v.bat - Math.floor(v.bat)), 3);
  // chão e teto
  if (cy < H) { for (let x = Math.floor(x0 / 8) * 8; x < x1; x += 8) g.drawImage(ct, Math.floor(X(x)), Math.floor(cy), Math.ceil(u * 8) + 1, u * 6); if (cy + u * 6 < H) { g.fillStyle = P.tinta; g.fillRect(0, cy + u * 6 - 1, W, H); } }
  for (const [a, b] of F.tetos) { if (b < x0 || a > x1) continue; const xa = Math.max(-2, X(a)), xb = Math.min(W + 2, X(b)), y = Y(ALTO); if (y > -4) { g.save(); g.beginPath(); g.rect(xa, y - u * 1.6, xb - xa, u * 1.6); g.clip(); g.translate(0, y); g.scale(1, -1); for (let x = Math.floor(x0 / 8) * 8; x < x1; x += 8) g.drawImage(ct, Math.floor(X(x)), 0, Math.ceil(u * 8) + 1, u * 6); g.restore(); g.strokeStyle = CREME; g.lineWidth = 2; g.strokeRect(xa, y - u * 1.6, xb - xa, u * 1.6 + 0.5); } }
  if (v.antes) v.antes(X, Y);
  const po = (id, o, esc) => { const c = carimbado(id, k, px), s = c.m, L = u * (1 + 2 * s); if (o.f || esc) { g.save(); g.translate(X(o.x + 0.5), Y(o.y + 0.5)); if (o.f) g.scale(1, -1); if (esc) g.scale(esc, esc); g.drawImage(c, -L / 2, -L / 2, L, L); g.restore(); } else g.drawImage(c, X(o.x) - s * u, Y(o.y + 1) - s * u, L, L); };
  const passa = (f) => { for (let q = Math.max(0, x0 >> 3); q <= x1 >> 3; q++) for (const i of F.faixas[q] || []) { const o = F.objs[i]; if (o.x >= x0 && o.x <= x1) f(o, i); } };
  passa((o) => { if (deco(o.t)) po(TIPOS[o.t].id, o); });
  passa((o) => { if (portal(o.t)) { const c = corPortal(o.t), x = X(o.x + 0.5), a = Y(ALTO), l = u * 0.13; g.fillStyle = P.tinta; g.fillRect(x - l - 2, a, l * 2 + 4, cy - a); g.fillStyle = c; for (let y = 0; y < ALTO * 2; y++) if (y % 2 === 0) g.fillRect(x - l, a + y * u / 2 + 2, l * 2, u / 2 - 2); const r = u * 0.92; g.save(); g.translate(x, Y(o.y + 0.5)); g.fillStyle = CREME; g.beginPath(); g.arc(0, 0, r * 1.1, 0, 7); g.fill(); g.fillStyle = P.tinta; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.fillStyle = c; g.beginPath(); g.arc(0, 0, r * 0.88, 0, 7); g.fill(); g.scale(r * 1.7, r * 1.7); icoDe(o.t)(g, P); g.restore(); } });
  const e = 1 / dpr;
  passa((o, i) => { switch (o.t) {
    case T.bloco: case T.tijolo: { const xa = Math.floor(X(o.x) * dpr) * e, xb = Math.floor(X(o.x + 1) * dpr) * e, ya = Math.floor(Y(o.y + 1) * dpr) * e, yb = Math.floor(Y(o.y) * dpr) * e; g.drawImage(bloco(TIPOS[o.t].id, k, px, F.viz[i]), xa, ya, xb - xa, yb - ya); break; }
    case T.tabua: g.drawImage(tabua(k, px), X(o.x) - 0.3, Y(o.y + 1), u + 0.6, u * 0.4); break;
    case T.cacto: case T.cactinho: case T.fogueira: po(TIPOS[o.t].id, o); break;
    case T.zabumba: po('zabumba', o, 1 + pulso * 0.07); break;
    case T.nota: po('nota', o, 0.96 + pulso * 0.12); break;
    case T.estrela: if (!v.pego || !v.pego(i)) po('estrela', o, 1 + pulso * 0.1); break;
    case T.roda: { const c = carimbado('roda', k, px), L = u * (1 + 2 * c.m); g.save(); g.translate(X(o.x + 0.5), Y(o.y + 0.5)); g.rotate((v.bat || 0) * -1.2); g.drawImage(c, -L / 2, -L / 2, L, L); g.restore(); break; }
  } });
  if (!v.semFim) { const x = X(F.fim); if (x < W + u * 3 && x > -u * 3) { const a = Y(5.2); g.fillStyle = P.tinta; g.fillRect(x, a, u * 0.22, cy - a); g.fillStyle = CREME; g.fillRect(x + 2, a + 2, u * 0.22 - 4, cy - a - 2); for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) { g.fillStyle = (i + j) % 2 ? CREME : P.tinta; g.fillRect(x + u * (0.22 + j * 0.36), a + i * u * 0.36 + Math.sin((v.bat || 0) * 3 + j) * u * 0.05, u * 0.37, u * 0.37); } } }
  return { X, Y };
}
const heroi = { pandeiro, pipa, piao, peteca };
function jogador(g, s, x, y, u, S, k, t, giro, bravo) {
  const P = PAPEIS[k], r = u * 0.47; g.save(); g.translate(x, y);
  if (s.modo === 'pandeiro') pandeiro(g, r, giro, S, P, bravo);
  else if (s.modo === 'pipa') { g.rotate(Math.max(-0.6, Math.min(0.6, -s.vy * 0.1))); pipa(g, r, S, P, t); }
  else if (s.modo === 'piao') { if (s.g < 0) g.scale(1, -1); g.rotate(Math.sin(t * 7) * 0.1); piao(g, r, S, P, t); }
  else { g.rotate(Math.max(-0.35, Math.min(0.5, -s.vy * 0.04))); peteca(g, r, S, P); }
  g.restore();
}
// ícone de uma peça, para a paleta
function icone(t, k, L, dpr) { const c = tela(L * dpr, L * dpr), g = c.getContext('2d'), P = PAPEIS[k], d = TIPOS[t]; g.scale(dpr * L, dpr * L);
  if (d.grupo === 'portal') { g.translate(0.5, 0.5); g.fillStyle = P.tinta; g.beginPath(); g.arc(0, 0, 0.48, 0, 7); g.fill(); g.fillStyle = corPortal(t); g.beginPath(); g.arc(0, 0, 0.42, 0, 7); g.fill(); g.scale(0.84, 0.84); icoDe(t)(g, P); }
  else if (d.solido) { const px = Math.round(L * dpr * 0.7); if (d.id === 'tabua') g.drawImage(tabua(k, px), 0.1, 0.36, 0.8, 0.32); else g.drawImage(bloco(d.id, k, px, 0), 0.15, 0.15, 0.7, 0.7); }
  else { const s = d.id === 'casa' || d.id === 'bandeira' ? 0.4 : d.id === 'coqueiro' ? 0.3 : d.id === 'roda' ? 0.66 : 0.8; g.translate(0.5, d.id === 'coqueiro' ? 0.93 : d.id === 'casa' ? 0.85 : d.id === 'zabumba' || d.id === 'cactinho' ? 0.72 : d.id === 'cacto' ? 0.86 : d.id === 'fogueira' ? 0.82 : 0.5 + s / 2); g.scale(s, s); g.translate(-0.5, -1); DES[d.id](g, { ...P, papel: '#fff4dc', perto: '#8a6a4a', escuro: 0, cor: P.cor }); }
  return c; }
window.Arte = { PAPEIS, PELES, CREME, mundo, prepara, jogador, icone, tela, pandeiro, heroi, fundo, carimbado, DES, limpa: () => (guard = new Map()) };
})();
