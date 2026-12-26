// Desenhos do Pula Pandeiro no jeito da xilogravura de cordel, agora em cores: contorno de tinta, borda clara e cortes de goiva.
// Regra de leitura: o que é da jogada tem borda clara e tinta forte; o que é paisagem é desbotado e nunca tem borda clara.
(function () {
'use strict';
const { TIPOS, T, ALTO, deco, portal } = Fis, { MUNDOS, mix } = Cen;
const CREME = '#fff4dc', BRASA = '#d8452c', OURO = '#f3b935', OUROB = '#c9811f';
const PAPEIS = MUNDOS.map((M) => ({ nome: M.nome, papel: mix(M.ceu[1], M.ceu[2], M.claro ? 0.4 : 0), longe: M.ceu[0], perto: M.claro ? M.parede : mix(M.parede, M.ceu[2], 0.3), tinta: M.tinta, cor: M.parede, corB: M.paredeB, capa: M.capa, escuro: M.claro ? 0 : 1 }));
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
function corte(g, x1, y1, x2, y2, w, cor) { const a = Math.atan2(y2 - y1, x2 - x1) + Math.PI / 2, c = Math.cos(a) * w, s = Math.sin(a) * w, mx = (x1 + x2) / 2, my = (y1 + y2) / 2; g.fillStyle = cor || CREME; pol(g, [[x1, y1], [mx + c, my + s], [x2, y2], [mx - c, my - s]]); g.fill(); }
// adesivo: borda clara e contorno de tinta em volta de vários pedaços de uma vez
function adesivo(g, P, ds, b, t) { const ps = ds.map((d) => (typeof d === 'string' ? new Path2D(d) : d)); g.lineJoin = g.lineCap = 'round'; if (b !== 0) { g.strokeStyle = CREME; g.lineWidth = b || 0.2; for (const p of ps) g.stroke(p); } g.strokeStyle = P.tinta; g.lineWidth = t || 0.1; for (const p of ps) g.stroke(p); return ps; }
// massa: sombra embaixo e à direita, cor por cima
function massa(g, p, cor, dx, dy, sombra) { g.save(); g.clip(p); g.fillStyle = sombra || mix(cor, '#2a1020', 0.36); g.fill(p); g.translate(dx == null ? -0.06 : dx, dy == null ? -0.05 : dy); g.fillStyle = cor; g.fill(p); g.restore(); }
const circ = (x, y, a, b) => { const p = new Path2D(); p.ellipse(x, y, a, b == null ? a : b, 0, 0, 7); return p; };
const estrela5 = (x, y, R, r) => { const p = new Path2D(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r : R; p.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } p.closePath(); return p; };
const flor = (g, x, y, r, c, m) => { g.fillStyle = c; for (let i = 0; i < 5; i++) { const a = i * 1.2566 - 1.57; g.beginPath(); g.arc(x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, r * 0.46, 0, 7); g.fill(); } g.fillStyle = m; g.beginPath(); g.arc(x, y, r * 0.36, 0, 7); g.fill(); };

function chama(g, P, q) { const w = [0, 0.05, -0.05][q], h = [0, 0.05, 0.02][q], ch = (k, dy) => `M${0.5 - 0.31 * k} .9Q${0.14 + (1 - k) * 0.32} ${0.62 + dy} ${0.3 + (1 - k) * 0.14 + w * 0.5} ${0.44 + dy}Q.4 ${0.58 + dy} .45 ${0.55 + dy}Q.41 ${0.35 + dy} ${0.55 + w} ${0.2 + dy - h}Q.56 ${0.42 + dy} ${0.66 - (1 - k) * 0.06} ${0.5 + dy}Q${0.7 - (1 - k) * 0.1} ${0.42 + dy} ${0.74 - (1 - k) * 0.12 + w * 0.6} ${0.37 + dy}Q${0.92 - (1 - k) * 0.32} ${0.68 + dy} ${0.5 + 0.31 * k} .9Z`;
  const l1 = 'M.12 .83L.86 .9Q.96 .93 .93 1.01L.14 .97Q.04 .9 .12 .83Z', l2 = 'M.88 .83L.14 .9Q.04 .93 .07 1.01L.86 .97Q.96 .9 .88 .83Z', [f, a, b] = adesivo(g, P, [ch(1, 0.08), l1, l2]); massa(g, f, '#e2502c', -0.05, 0); g.fillStyle = '#f59a34'; g.fill(new Path2D(ch(0.68, 0.2))); g.fillStyle = '#ffe08a'; g.fill(new Path2D(ch(0.38, 0.36))); massa(g, a, '#8a5a34', 0, -0.05); g.strokeStyle = P.tinta; g.lineWidth = 0.05; g.stroke(b); massa(g, b, '#a87443', 0, -0.05); corte(g, 0.26, 0.92, 0.7, 0.89, 0.014, '#e0ae74'); }
// Cada desenho ocupa uma casa: x de 0 a 1, y de 0 (alto) a 1 (chão).
const DES = {
  cacto(g, P) {
    const [p] = adesivo(g, P, ['M.4 1.02V.8H.22Q.12 .79 .12 .68V.5A.065 .065 0 0 1 .25 .5V.66H.4V.36A.1 .1 0 0 1 .6 .36V.58H.75V.46A.065 .065 0 0 1 .88 .46V.6Q.88 .72 .78 .72H.6V1.02Z', circ(0.5, 0.25, 0.09, 0.075), circ(0.185, 0.43, 0.055, 0.045), circ(0.815, 0.39, 0.055, 0.045)]); massa(g, p, '#4fa04c', -0.055, -0.01, '#23623c');
    for (const [x, a, b] of [[0.45, 0.36, 0.62], [0.45, 0.68, 0.97], [0.165, 0.5, 0.7], [0.795, 0.47, 0.62]]) corte(g, x, a, x, b, 0.018, '#b9dd86'); g.strokeStyle = CREME; g.lineWidth = 0.022; g.beginPath(); for (const [x, y] of [[0.54, 0.44], [0.54, 0.56], [0.54, 0.8], [0.54, 0.92], [0.21, 0.6], [0.3, 0.73], [0.84, 0.55], [0.7, 0.65]]) { g.moveTo(x - 0.025, y - 0.02); g.lineTo(x + 0.025, y + 0.02); g.moveTo(x + 0.025, y - 0.02); g.lineTo(x - 0.025, y + 0.02); } g.stroke();
    for (const [x, y, r] of [[0.5, 0.25, 0.1], [0.185, 0.43, 0.06], [0.815, 0.39, 0.06]]) flor(g, x, y, r, BRASA, '#ffe08a');
  },
  cactinho(g, P) { const [p, c] = adesivo(g, P, ['M.2 1.02Q.13 .66 .5 .65Q.87 .66 .8 1.02Z', circ(0.5, 0.65, 0.14, 0.085)]); massa(g, p, '#4fa04c', -0.06, 0, '#23623c'); for (const x of [-0.17, 0, 0.17]) { g.strokeStyle = '#2f7a42'; g.lineWidth = 0.03; g.beginPath(); g.moveTo(0.5 + x * 0.5, 0.7); g.quadraticCurveTo(0.5 + x * 1.35, 0.82, 0.5 + x * 1.2, 1); g.stroke(); for (const y of [0.79, 0.91]) corte(g, 0.46 + x * 1.2, y, 0.54 + x * 1.2, y - 0.02, 0.014); } massa(g, c, BRASA, -0.03, -0.03); corte(g, 0.41, 0.63, 0.53, 0.62, 0.014, '#ffd9a0'); },
  fogueira: (g, P) => chama(g, P, 0), fogueira1: (g, P) => chama(g, P, 1), fogueira2: (g, P) => chama(g, P, 2),
  roda(g, P) { // gira: desenhada em volta de (0.5, 0.5)
    const d = new Path2D(); for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, r = i % 2 ? 0.47 : 0.65; d.lineTo(0.5 + Math.cos(a) * r, 0.5 + Math.sin(a) * r); } d.closePath(); adesivo(g, P, [d]); g.fillStyle = '#e8d9b8'; g.fill(d); g.save(); g.clip(d); g.fillStyle = '#a89a86'; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; pol(g, [[0.5, 0.5], [0.5 + Math.cos(a) * 0.7, 0.5 + Math.sin(a) * 0.7], [0.5 + Math.cos(a + 0.26) * 0.7, 0.5 + Math.sin(a + 0.26) * 0.7]]); g.fill(); } g.restore();
    const disco = (r, c) => { g.fillStyle = c; g.beginPath(); g.arc(0.5, 0.5, r, 0, 7); g.fill(); }; disco(0.46, P.tinta); disco(0.42, '#b9402c'); disco(0.33, P.tinta); disco(0.3, '#7d2a24'); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; corte(g, 0.5 + Math.cos(a) * 0.1, 0.5 + Math.sin(a) * 0.1, 0.5 + Math.cos(a) * 0.4, 0.5 + Math.sin(a) * 0.4, 0.045, '#ffd18a'); } disco(0.14, P.tinta); disco(0.105, OURO); disco(0.04, P.tinta);
  },
  zabumba(g, P) {
    const [c, t] = adesivo(g, P, ['M.06 .69H.94V.97Q.94 1.03 .88 1.03H.12Q.06 1.03 .06 .97Z', 'M.02 .67Q.02 .58 .5 .58Q.98 .58 .98 .67Q.98 .77 .5 .77Q.02 .77 .02 .67Z']); g.save(); g.clip(c); const gr = g.createLinearGradient(0.06, 0, 0.94, 0); gr.addColorStop(0, '#c23a2c'); gr.addColorStop(0.35, '#ee6a43'); gr.addColorStop(1, '#8d2326'); g.fillStyle = gr; g.fillRect(0, 0.5, 1, 0.6); g.fillStyle = OURO; g.fillRect(0, 0.96, 1, 0.04); g.strokeStyle = CREME; g.lineWidth = 0.035; g.beginPath(); for (let i = 0; i < 6; i++) { g.moveTo(0.02 + i * 0.17, 0.74); g.lineTo(0.105 + i * 0.17, 0.96); g.lineTo(0.19 + i * 0.17, 0.74); } g.stroke(); g.restore();
    g.fillStyle = OURO; g.fill(t); g.fillStyle = CREME; g.beginPath(); g.ellipse(0.5, 0.66, 0.42, 0.06, 0, 0, 7); g.fill(); g.fillStyle = '#f2d3a0'; g.beginPath(); g.ellipse(0.55, 0.67, 0.2, 0.03, 0, 0, 7); g.fill();
  },
  nota(g, P) { g.strokeStyle = CREME; g.lineWidth = 0.23; g.beginPath(); g.arc(0.5, 0.5, 0.44, 0, 7); g.stroke(); g.strokeStyle = P.tinta; g.lineWidth = 0.17; g.stroke(); g.strokeStyle = OUROB; g.lineWidth = 0.1; g.stroke(); g.strokeStyle = '#ffd866'; g.lineWidth = 0.055; g.beginPath(); g.arc(0.49, 0.485, 0.45, 0, 7); g.stroke(); g.fillStyle = '#fff4dc66'; g.beginPath(); g.arc(0.5, 0.5, 0.37, 0, 7); g.fill();
    const [n] = adesivo(g, P, ['M.31 .67A.12 .09 -22 1 1 .5 .61V.22L.72 .32V.45L.56 .37V.64A.13 .1 -22 0 1 .31 .67Z'], 0.13, 0.05); g.fillStyle = BRASA; g.fill(n); },
  estrela(g, P) { const [p] = adesivo(g, P, [estrela5(0.5, 0.52, 0.46, 0.215)]); massa(g, p, OURO, 0, 0); g.save(); g.clip(p); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * 2 / 5, b = a + Math.PI / 5; g.fillStyle = OUROB; pol(g, [[0.5, 0.52], [0.5 + Math.cos(a) * 0.5, 0.52 + Math.sin(a) * 0.5], [0.5 + Math.cos(b) * 0.23, 0.52 + Math.sin(b) * 0.23]]); g.fill(); } g.fillStyle = OURO; g.beginPath(); g.arc(0.5, 0.53, 0.2, 0, 7); g.fill(); g.restore(); corte(g, 0.42, 0.27, 0.37, 0.4, 0.02); g.fillStyle = P.tinta; g.beginPath(); g.ellipse(0.43, 0.51, 0.025, 0.04, 0, 0, 7); g.ellipse(0.57, 0.51, 0.025, 0.04, 0, 0, 7); g.fill(); g.strokeStyle = P.tinta; g.lineWidth = 0.025; g.beginPath(); g.arc(0.5, 0.55, 0.06, 0.4, 2.74); g.stroke(); },
};
// enfeites: a mesma gravura do cenário, desbotada, para nunca parecerem perigo
const ENF = {
  coqueiro: (o) => { o.g.translate(0.45, 1); o.g.scale(0.076, 0.076); Cen.P.coqueiro(o, 36, 4); },
  casa: (o, k) => { o.g.translate(-0.6, 1); o.g.scale(0.115, 0.115); Cen.P.casa(o, ['#d98a9a', '#e6b04a', '#4f9a92', '#e8d3a4', '#7fa85f', '#5b87b5', '#d9694a', '#b5627f'][k], 19, 12, k % 2, 0.7); },
  bandeira: (o) => { const g = o.g; o.linha('#6b4a2e', 0.04, [[-1, 0.1], [0.5, 0.62, 2, 0.1]]); const C = ['#d9532c', '#f0b93e', '#3f8f8a', '#c65f86', '#5b87b5', '#e8d9b8']; for (let i = 0; i < 6; i++) { const t = (i + 0.5) / 6, x = -1 + 3 * t, y = 0.1 + 1.04 * t * (1 - t); o.forma(C[i], [[x - 0.16, y], [x + 0.16, y], [x + 0.16, y + 0.46], [x, y + 0.32], [x - 0.16, y + 0.46]], 0.03); } },
  flor: (o, k) => { const g = o.g; o.linha('#4f8a4a', 0.06, [[0.5, 1.02], [0.46, 0.8, 0.5, 0.5]]); o.forma('#5f9a48', [[0.49, 0.9], [0.7, 0.62, 0.86, 0.72], [0.74, 0.92, 0.49, 0.9]], 0.03); const c = ['#d9532c', '#c65f86', '#f0957a', '#f0b93e', '#c65f86', '#f0c0cc', '#d9532c', '#f0b93e'][k]; for (let i = 0; i < 6; i++) { const a = i * 1.0472; o.bola(c, 0.5 + Math.cos(a) * 0.15, 0.42 + Math.sin(a) * 0.15, 0.11, 0.11, 0.03); } o.bola('#f7d774', 0.5, 0.42, 0.08, 0.08, 0.03); },
  passaro: (o, k) => { const c = ['#cf4a34', '#3f8f8a', '#e6892e', '#5b87b5', '#d9532c', '#f0b93e', '#3f8f8a', '#d9764a'][k]; o.forma(c, [[-0.15, 0.42], [0.25, 0.2, 0.62, 0.34], [0.82, 0.24, 0.9, 0.42], [0.8, 0.8, 0.3, 0.68], [0, 0.62, -0.15, 0.42]], 0.035); o.forma('#f0b93e', [[0.88, 0.36], [1.08, 0.45], [0.86, 0.5]], 0.03); o.forma(mix(c, '#2a1020', 0.25), [[0.2, 0.48], [0.1, 0, 0.02, -0.12], [0.5, 0, 0.58, 0.44]], 0.035); o.bola(CREME, 0.74, 0.4, 0.05, 0.05, 0.02); o.bola('#2a1518', 0.755, 0.4, 0.025, 0.025, 0); },
};
const mostraEnf = (id, g, k, longe) => ENF[id](Cen.oficina(g, k, longe, 31), k);
const ICO = { // ícones dos portais, em volta de (0,0), raio 0.5
  pandeiro: (g, P) => pandeiro(g, 0.36, 0, PELES[0], P), pipa: (g, P) => pipa(g, 0.4, PELES[0], P, 0), piao: (g, P) => piao(g, 0.38, PELES[0], P, 0), peteca: (g, P) => peteca(g, 0.38, PELES[0], P),
  vira: (g, P) => seta(g, P, -1), normal: (g, P) => seta(g, P, 1), v3: (g, P) => vel(g, P, 1), v4: (g, P) => vel(g, P, 2), v5: (g, P) => vel(g, P, 3),
};
function seta(g, P, s) { g.fillStyle = P.tinta; pol(g, [[-0.13, -0.32 * s], [0.13, -0.32 * s], [0.13, 0.02 * s], [0.31, 0.02 * s], [0, 0.36 * s], [-0.31, 0.02 * s], [-0.13, 0.02 * s]]); g.fill(); }
function vel(g, P, n) { g.fillStyle = P.tinta; for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * 0.24 - 0.12; pol(g, [[x, -0.26], [x + 0.1, -0.26], [x + 0.27, 0], [x + 0.1, 0.26], [x, 0.26], [x + 0.15, 0]]); g.fill(); } }
const icoDe = (t) => { const d = TIPOS[t]; return ICO[d.modo || (d.grav ? (d.grav < 0 ? 'vira' : 'normal') : 'v' + d.vel)]; };
const corPortal = (t) => { const d = TIPOS[t]; return d.modo ? '#f0b93e' : d.grav ? '#7fc0b4' : '#f0957a'; };


// ---------- personagem ----------
// c: { olho: 0 fechado a 1 aberto, boca: 'riso' | 'canta' | 'bravo' }
function rosto(g, r, P, c) { c = c || {}; const ab = c.olho == null ? 1 : c.olho; g.fillStyle = '#e0604a'; g.globalAlpha = 0.45; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * r * 0.46, r * 0.1, r * 0.13, r * 0.085, 0, 0, 7); g.fill(); } g.globalAlpha = 1;
  g.strokeStyle = g.fillStyle = P.tinta; g.lineCap = 'round'; g.lineWidth = r * 0.075; for (const s of [-1, 1]) { const x = s * r * 0.26; if (ab < 0.3) { g.beginPath(); g.arc(x, -r * 0.15, r * 0.1, 0.3, 2.84); g.stroke(); } else { g.beginPath(); g.ellipse(x, -r * 0.1, r * 0.115, r * 0.175 * ab, 0, 0, 7); g.fill(); g.fillStyle = CREME; g.beginPath(); g.arc(x + r * 0.035, -r * 0.16, r * 0.05, 0, 7); g.fill(); g.beginPath(); g.arc(x - r * 0.035, -r * 0.03, r * 0.025, 0, 7); g.fill(); g.fillStyle = P.tinta; } if (c.boca === 'bravo') { g.beginPath(); g.moveTo(x - s * r * 0.12, -r * 0.29); g.lineTo(x + s * r * 0.1, -r * 0.36); g.stroke(); } }
  g.beginPath(); if (c.boca === 'bravo') { g.arc(0, r * 0.36, r * 0.16, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); } else if (c.boca === 'canta') { g.ellipse(0, r * 0.23, r * 0.15, r * 0.17, 0, 0, 7); g.fill(); g.fillStyle = '#e0604a'; g.beginPath(); g.ellipse(0, r * 0.31, r * 0.09, r * 0.065, 0, 0, 7); g.fill(); } else { g.moveTo(-r * 0.23, r * 0.13); g.quadraticCurveTo(0, r * 0.2, r * 0.23, r * 0.13); g.quadraticCurveTo(r * 0.17, r * 0.38, 0, r * 0.38); g.quadraticCurveTo(-r * 0.17, r * 0.38, -r * 0.23, r * 0.13); g.fill(); g.fillStyle = '#e0604a'; g.beginPath(); g.ellipse(0, r * 0.32, r * 0.1, r * 0.045, 0, 0, 7); g.fill(); } }
// c.rosto: ângulo do rosto (sem ele, o rosto acompanha o giro)
function pandeiro(g, r, rot, S, P, c) {
  c = c === true ? { boca: 'bravo' } : c || {}; const disco = (q, cor) => { g.fillStyle = cor; g.beginPath(); g.arc(0, 0, r * q, 0, 7); g.fill(); }; g.save(); disco(1.14, CREME); disco(1.04, P.tinta);
  const gr = g.createLinearGradient(-r * 0.6, -r, r * 0.6, r); gr.addColorStop(0, mix(S.aro, CREME, 0.35)); gr.addColorStop(0.45, S.aro); gr.addColorStop(1, mix(S.aro, '#2a1020', 0.42)); disco(0.96, gr);
  g.save(); g.rotate(rot); g.strokeStyle = mix(S.aro, '#2a1020', 0.35); g.lineWidth = r * 0.03; for (let i = 0; i < 10; i++) { const a = i * 0.6283 + 0.62; g.beginPath(); g.arc(0, 0, r * (i % 2 ? 0.88 : 0.82), a - 0.12, a + 0.16); g.stroke(); }
  for (let i = 0; i < 5; i++) { g.save(); g.rotate(i / 5 * Math.PI * 2 + 0.31); g.fillStyle = P.tinta; g.beginPath(); g.roundRect(-r * 0.2, -r * 0.985, r * 0.4, r * 0.27, r * 0.06); g.fill(); for (const y of [-0.915, -0.785]) { g.fillStyle = mix(S.prata, '#5b4a3a', 0.35); g.beginPath(); g.ellipse(0, -r * (-y - 0.014), r * 0.165, r * 0.056, 0, 0, 7); g.fill(); g.fillStyle = S.prata; g.beginPath(); g.ellipse(0, r * y, r * 0.16, r * 0.046, 0, 0, 7); g.fill(); g.fillStyle = '#fffaf0'; g.beginPath(); g.ellipse(-r * 0.05, r * y - r * 0.01, r * 0.05, r * 0.014, 0, 0, 7); g.fill(); } g.restore(); } g.restore();
  disco(0.72, P.tinta); const gp = g.createRadialGradient(-r * 0.2, -r * 0.28, r * 0.05, 0, 0, r * 0.68); gp.addColorStop(0, mix(S.pele, '#ffffff', 0.55)); gp.addColorStop(0.55, S.pele); gp.addColorStop(1, mix(S.pele, S.aro, 0.38)); disco(0.665, gp); g.strokeStyle = mix(S.pele, S.aro, 0.5); g.lineWidth = r * 0.025; g.beginPath(); g.arc(0, 0, r * 0.59, 0, 7); g.stroke();
  g.rotate(c.rosto == null ? rot : c.rosto); rosto(g, r * 0.92, P, c); g.restore();
  g.strokeStyle = '#fffaf0'; g.globalAlpha = 0.75; g.lineWidth = r * 0.05; g.lineCap = 'round'; g.beginPath(); g.arc(0, 0, r * 0.885, 3.75, 4.35); g.stroke(); g.globalAlpha = 1;
}
function pipa(g, r, S, P, t, c) {
  g.save(); g.lineJoin = g.lineCap = 'round'; const pt = (i) => [-r * (0.7 + i * 0.2), r * (0.58 + Math.sin(t * 9 - i * 0.9) * 0.16 + i * 0.02)], rabo = (w, q) => { g.strokeStyle = q; g.lineWidth = w; g.beginPath(); g.moveTo(-r * 0.7, r * 0.55); for (let i = 1; i < 10; i++) g.lineTo(...pt(i)); g.stroke(); }; rabo(r * 0.26, CREME); rabo(r * 0.11, P.tinta); for (let i = 2; i < 10; i += 2) { const [x, y] = pt(i); for (const s of [-1, 1]) { g.fillStyle = P.tinta; pol(g, [[x, y], [x - r * 0.12, y + s * r * 0.24], [x + r * 0.13, y + s * r * 0.22]]); g.fill(); g.fillStyle = i % 4 ? BRASA : OURO; pol(g, [[x, y + s * r * 0.03], [x - r * 0.07, y + s * r * 0.19], [x + r * 0.085, y + s * r * 0.18]]); g.fill(); } }
  const f = (k) => pol(g, [[r * 1.15 * k, -r * 0.35 * k], [r * 0.15 * k, r * 0.95 * k], [-r * 0.95 * k, r * 0.5 * k], [-r * 0.2 * k, -r * 1.0 * k]]); g.fillStyle = CREME; f(1.14); g.fill(); g.fillStyle = P.tinta; f(1.02); g.fill(); f(0.89); g.save(); g.clip(); const Q = [S.aro, mix(S.aro, CREME, 0.3), OURO, mix(S.aro, '#2a1020', 0.3)], V = [[1.15, -0.35], [0.15, 0.95], [-0.95, 0.5], [-0.2, -1]]; for (let i = 0; i < 4; i++) { const a = V[i], b = V[(i + 1) % 4]; g.fillStyle = Q[i]; pol(g, [[0, 0], [a[0] * r, a[1] * r], [b[0] * r, b[1] * r]]); g.fill(); } g.strokeStyle = S.prata; g.lineWidth = r * 0.055; g.beginPath(); g.moveTo(-r * 0.2, -r); g.lineTo(r * 0.15, r * 0.95); g.moveTo(r * 1.15, -r * 0.35); g.lineTo(-r * 0.95, r * 0.5); g.stroke(); g.restore();
  g.fillStyle = P.tinta; g.beginPath(); g.arc(r * 0.05, 0, r * 0.6, 0, 7); g.fill(); pele(g, r * 0.05, 0, r * 0.53, S); g.translate(r * 0.08, 0); rosto(g, r * 0.72, P, c); g.restore();
}
function pele(g, x, y, r, S) { const q = g.createRadialGradient(x - r * 0.3, y - r * 0.4, r * 0.1, x, y, r); q.addColorStop(0, mix(S.pele, '#ffffff', 0.55)); q.addColorStop(0.6, S.pele); q.addColorStop(1, mix(S.pele, S.aro, 0.35)); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
function piao(g, r, S, P, t, c) {
  g.save(); const f = (k) => { g.beginPath(); g.moveTo(0, r * 1.05 * k); g.quadraticCurveTo(-r * 0.95 * k, r * 0.35 * k, -r * 0.92 * k, -r * 0.2 * k); g.quadraticCurveTo(-r * 0.8 * k, -r * 0.8 * k, 0, -r * 0.82 * k); g.quadraticCurveTo(r * 0.8 * k, -r * 0.8 * k, r * 0.92 * k, -r * 0.2 * k); g.quadraticCurveTo(r * 0.95 * k, r * 0.35 * k, 0, r * 1.05 * k); g.closePath(); };
  for (const [q, cor] of [[1.27, CREME], [1.13, P.tinta]]) { g.fillStyle = cor; g.beginPath(); g.roundRect(-r * 0.13 * q, -r * 1.02 * q, r * 0.26 * q, r * 0.4, r * 0.08); g.fill(); } g.fillStyle = CREME; f(1.13); g.fill(); g.fillStyle = P.tinta; f(1.01); g.fill(); g.fillStyle = OURO; g.fillRect(-r * 0.09, -r * 1.05, r * 0.18, r * 0.26);
  g.save(); f(0.89); g.clip(); g.fillStyle = S.pele; g.fillRect(-r, -r, r * 2, r * 2.2); g.fillStyle = S.aro; g.fillRect(-r, -r, r * 2, r * 0.45); g.fillRect(-r, r * 0.42, r * 2, r); g.fillStyle = OURO; g.fillRect(-r, -r * 0.55, r * 2, r * 0.08); g.fillRect(-r, r * 0.38, r * 2, r * 0.08); g.fillStyle = S.prata; for (let i = -3; i < 4; i++) { g.beginPath(); g.ellipse(((i * 0.6 + t * 6) % 2) * r, -r * 0.68, r * 0.11, r * 0.06, 0, 0, 7); g.fill(); } const q = g.createLinearGradient(-r, 0, r, 0); q.addColorStop(0, '#fff8'); q.addColorStop(0.3, '#fff0'); q.addColorStop(0.65, '#2a102000'); q.addColorStop(1, '#2a102088'); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2.2); g.restore(); g.translate(0, -r * 0.05); rosto(g, r * 0.8, P, c); g.restore();
}
function peteca(g, r, S, P, c) {
  g.save(); for (const [a, q] of [[-0.66, OURO], [0.66, '#3f8f8a'], [-0.24, S.aro], [0.24, BRASA]]) { g.save(); g.rotate(a); for (const [k, co] of [[1.22, CREME], [1.03, P.tinta], [0.8, q]]) { g.fillStyle = co; g.beginPath(); g.ellipse(0, -r * 0.75, r * 0.24 * k, r * 0.56 * (0.86 + k * 0.14), 0, 0, 7); g.fill(); } corte(g, 0, -r * 1.22, 0, -r * 0.3, r * 0.03, P.tinta); for (let i = 0; i < 4; i++) corte(g, 0, -r * (0.6 + i * 0.16), r * 0.15, -r * (0.7 + i * 0.16), r * 0.018, CREME); g.restore(); }
  g.translate(0, r * 0.3); g.fillStyle = CREME; g.beginPath(); g.ellipse(0, 0, r * 0.87, r * 0.73, 0, 0, 7); g.fill(); g.fillStyle = P.tinta; g.beginPath(); g.ellipse(0, 0, r * 0.77, r * 0.64, 0, 0, 7); g.fill(); g.save(); g.scale(1, 0.81); pele(g, 0, 0, r * 0.68, S); g.restore(); rosto(g, r * 0.8, P, c); g.restore();
}

// ---------- cache de carimbos ----------
let guard = new Map();
const M = 2.4; // margem em casas em volta de cada desenho
function pega(c, faz) { let v = guard.get(c); if (v) return v; if (guard.size > 420) guard = new Map(); v = faz(); guard.set(c, v); return v; }
function carimbado(id, k, px) { return pega(id + k + '_' + px, () => { const e = ENF[id], m = id === 'coqueiro' || id === 'casa' || id === 'bandeira' ? M : 0.35, v = tela((1 + 2 * m) * px, (1 + 2 * m) * px), g = v.getContext('2d'); v.m = m; g.scale(px, px); g.translate(m, m); if (e) mostraEnf(id, g, k, 0.4); else DES[id](g, PAPEIS[k]); return v; }); }
// blocos: viz = vizinhos (1 cima, 2 direita, 4 baixo, 8 esquerda), va = variação do desenho
function bloco(tipo, k, px, viz, va) {
  return pega('b' + tipo + k + '_' + px + '_' + viz + '_' + va, () => { const P = PAPEIS[k], v = tela(px, px), g = v.getContext('2d'), r = sorte(va * 97 + k * 13 + 5), topo = !(viz & 1), E = 0.075; g.scale(px, px);
    if (tipo === 'tijolo') { const A = P.cor; g.fillStyle = mix(A, P.tinta, 0.55); g.fillRect(0, 0, 1, 1); for (let l = 0; l < 4; l++) for (let c = -1; c < 3; c++) { const x = c * 0.5 + (l % 2) * 0.25, c0 = mix(A, r() < 0.5 ? P.corB : P.tinta, r() * (r() < 0.5 ? 0.6 : 0.2)); g.fillStyle = c0; g.fillRect(x + 0.02, l * 0.25 + 0.02, 0.46, 0.21); g.fillStyle = mix(c0, CREME, 0.35); g.fillRect(x + 0.02, l * 0.25 + 0.02, 0.46, 0.035); if (r() < 0.4) corte(g, x + 0.1, l * 0.25 + 0.14, x + 0.32, l * 0.25 + 0.13, 0.012, mix(c0, P.tinta, 0.4)); } }
    else { const A = mix(P.corB, CREME, P.escuro ? 0.42 : 0.55), so = mix(A, P.cor, 0.4); g.fillStyle = A; g.fillRect(0, 0, 1, 1); for (let i = 0; i < 6; i++) { const x = r() * 0.7, y = 0.12 + i * 0.15; corte(g, x, y, x + 0.2 + r() * 0.2, y - 0.01, 0.014, so); }
      if (topo || va === 0) { const c = mix(P.cor, P.tinta, 0.12); g.save(); g.translate(0.5, 0.56); if (va === 0) { g.fillStyle = c; pol(g, [[0, -0.25], [0.25, 0], [0, 0.25], [-0.25, 0]]); g.fill(); g.fillStyle = A; pol(g, [[0, -0.13], [0.13, 0], [0, 0.13], [-0.13, 0]]); g.fill(); } else if (va === 1) flor(g, 0, 0, 0.24, c, P.capa); else if (va === 2) { g.fillStyle = c; g.fill(estrela5(0, 0.01, 0.26, 0.11)); } else { g.strokeStyle = c; g.lineWidth = 0.065; g.beginPath(); g.arc(0, 0, 0.21, 0, 7); g.stroke(); g.fillStyle = c; g.beginPath(); g.arc(0, 0, 0.09, 0, 7); g.fill(); } g.restore(); } }
    if (!(viz & 2)) { g.fillStyle = P.tinta; g.globalAlpha = 0.22; g.fillRect(1 - 0.2, 0, 0.2, 1); } g.globalAlpha = 0.16; if (viz & 1) { g.fillStyle = P.tinta; g.fillRect(0, 0, 1, 1); } g.globalAlpha = 1;
    if (topo) { g.fillStyle = P.tinta; g.fillRect(0, 0, 1, 0.33); g.fillStyle = P.capa; g.fillRect(0, E, 1, 0.19); for (let i = 0; i < 4; i++) { const x = i * 0.25; g.fillStyle = P.tinta; g.beginPath(); g.moveTo(x, 0.31); g.lineTo(x + 0.125, 0.44); g.lineTo(x + 0.25, 0.31); g.fill(); g.fillStyle = P.capa; g.beginPath(); g.moveTo(x + 0.03, 0.25); g.lineTo(x + 0.125, 0.38); g.lineTo(x + 0.22, 0.25); g.fill(); } g.fillStyle = mix(P.capa, '#ffffff', 0.55); g.fillRect(0, E, 1, 0.055); }
    g.fillStyle = P.tinta; if (!(viz & 2)) g.fillRect(1 - E, 0, E, 1); if (!(viz & 4)) g.fillRect(0, 1 - E, 1, E); if (!(viz & 8)) { g.fillRect(0, 0, E, 1); g.fillStyle = CREME; g.globalAlpha = 0.4; g.fillRect(E, topo ? 0.33 : 0, 0.04, topo ? 0.6 : 1); g.globalAlpha = 1; } return v; });
}
function tabua(k, px) { return pega('t' + k + '_' + px, () => { const P = PAPEIS[k], v = tela(px, px * 0.4), g = v.getContext('2d'); g.scale(px, px); g.fillStyle = P.tinta; g.fillRect(0, 0, 1, 0.36); g.fillStyle = '#b97a42'; g.fillRect(0, 0.06, 1, 0.23); g.fillStyle = '#f0c68a'; g.fillRect(0, 0.06, 1, 0.06); g.fillStyle = '#8a5228'; g.fillRect(0, 0.24, 1, 0.05); corte(g, 0.1, 0.17, 0.6, 0.175, 0.012, '#6b3a1c'); corte(g, 0.5, 0.21, 0.9, 0.205, 0.012, '#6b3a1c'); for (const x of [0.08, 0.92]) { g.fillStyle = P.tinta; g.beginPath(); g.arc(x, 0.175, 0.035, 0, 7); g.fill(); } return v; }); }
// teto: tábua escura com franja; a linha de baixo é onde se pisa de cabeça para baixo
function teto(k, px) { return pega('u' + k + '_' + px, () => { const P = PAPEIS[k], MM = MUNDOS[k], v = tela(px * 4, px * 1.6), g = v.getContext('2d'); g.scale(px, px); g.fillStyle = mix(MM.solo, P.tinta, 0.25); g.fillRect(0, 0, 4, 1.6); const r = sorte(k * 31 + 5); for (let i = 0; i < 18; i++) { const x = r() * 3.3, y = 0.2 + r() * 0.75; corte(g, x, y, x + 0.3 + r() * 0.4, y, 0.02, mix(MM.soloB, CREME, 0.15)); } g.fillStyle = P.tinta; g.fillRect(0, 0, 4, 0.07); g.fillRect(0, 1.08, 4, 0.52); for (let i = 0; i < 8; i++) { g.fillStyle = MM.capa; g.beginPath(); g.moveTo(i / 2 + 0.03, 1.2); g.lineTo(i / 2 + 0.25, 0.86); g.lineTo(i / 2 + 0.47, 1.2); g.fill(); } g.fillStyle = MM.capa; g.fillRect(0, 1.2, 4, 0.3); g.fillStyle = mix(MM.capa, '#ffffff', 0.55); g.fillRect(0, 1.42, 4, 0.09); return v; }); }

// Prepara uma fase para desenhar: vizinhos dos blocos e trechos com teto.
function prepara(F) {
  const oc = new Set(); for (const o of F.objs) if (o.t === T.bloco || o.t === T.tijolo) oc.add(o.x * 16 + o.y);
  F.viz = F.objs.map((o) => (o.t === T.bloco || o.t === T.tijolo ? (oc.has(o.x * 16 + o.y + 1) ? 1 : 0) | (oc.has(o.x * 16 + 16 + o.y) ? 2 : 0) | (oc.has(o.x * 16 + o.y - 1) || o.y === 0 ? 4 : 0) | (oc.has(o.x * 16 - 16 + o.y) ? 8 : 0) : 0));
  F.faixas = []; F.objs.forEach((o, i) => { (F.faixas[o.x >> 3] || (F.faixas[o.x >> 3] = [])).push(i); });
  F.tetos = []; let m = 'pandeiro', s = 1, ini = -1; for (const p of F.portais) { const d = TIPOS[p.t]; if (d.modo) { m = d.modo; if (m === 'pipa' || m === 'peteca') s = 1; } if (d.grav) s = d.grav; const f = m !== 'pandeiro' || s < 0; if (f && ini < 0) ini = p.x + 0.5; if (!f && ini >= 0) { F.tetos.push([ini, p.x + 0.5]); ini = -1; } } if (ini >= 0) F.tetos.push([ini, 1e6]);
  return F;
}

const medalha = (k, t, px) => pega('m' + k + '_' + t + '_' + px, () => { const P = PAPEIS[k], c = corPortal(t), v = tela(px * 2.8, px * 2.8), g = v.getContext('2d'); g.scale(px, px); g.translate(1.4, 1.4); const d = (r, q) => { g.fillStyle = q; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); }; d(1.0, CREME); d(0.92, P.tinta); d(0.85, mix(c, '#2a1020', 0.3)); g.save(); g.translate(-0.03, -0.03); d(0.8, c); g.restore(); d(0.68, mix(c, CREME, 0.55)); g.scale(1.42, 1.42); icoDe(t)(g, P); return v; });
const petalas = (k, t, px) => pega('q' + k + '_' + t + '_' + px, () => { const P = PAPEIS[k], c = corPortal(t), v = tela(px * 3, px * 3), g = v.getContext('2d'); g.scale(px, px); g.translate(1.5, 1.5); for (let i = 0; i < 12; i++) { g.save(); g.rotate(i * 0.5236); const p = new Path2D('M-.24 -.8Q-.24 -1.32 0 -1.36Q.24 -1.32 .24 -.8Z'); g.strokeStyle = P.tinta; g.lineWidth = 0.1; g.stroke(p); g.fillStyle = i % 2 ? CREME : c; g.fill(p); g.restore(); } return v; });
const brilho = (cor, px) => pega('g' + cor + px, () => { const v = tela(px * 3, px * 3), g = v.getContext('2d'), R = px * 1.5, q = g.createRadialGradient(R, R, 0, R, R, R); q.addColorStop(0, cor + '88'); q.addColorStop(0.5, cor + '30'); q.addColorStop(1, cor + '00'); g.fillStyle = q; g.fillRect(0, 0, R * 2, R * 2); return v; });
// v: {W,H,u,dpr,ox,chaoY,camX,camY,k,bat,pego,semFim,antes,t (segundos), calmo}
function mundo(g, F, v) {
  const { W, H, u, dpr, ox, camX, camY, k } = v, P = PAPEIS[k], px = Math.round(u * dpr), Y = (y) => v.chaoY - (y - camY) * u, X = (x) => ox + (x - camX) * u, cy = Y(0), t = v.t || 0;
  const x0 = Math.floor(camX - ox / u) - 3, x1 = Math.ceil(camX + (W - ox) / u) + 3, pulso = v.bat == null ? 0 : Math.pow(1 - (v.bat - Math.floor(v.bat)), 3);
  Cen.fundo(g, k, W, H, Math.round(cy), camX, u, dpr, t, v.calmo);
  // chão e teto
  if (cy < H) { const s = Cen.solo(k, px), L = Cen.SOLO_L, y = Math.floor(cy), h = Cen.SOLO_H * u; for (let x = Math.floor(x0 / L) * L; x < x1; x += L) g.drawImage(s, X(x), y, L * u + 0.7, h); if (y + h < H) { g.fillStyle = mix(MUNDOS[k].solo, P.tinta, 0.6); g.fillRect(0, y + h - 1, W, H - y - h + 1); } }
  for (const [a, b] of F.tetos) { if (b < x0 || a > x1) continue; const xa = Math.max(-4, X(a)), xb = Math.min(W + 4, X(b)), y = Y(ALTO); if (y > -4) { const s = teto(k, px); g.save(); g.beginPath(); g.rect(xa, y - u * 1.6, xb - xa, u * 1.6); g.clip(); for (let x = Math.floor(x0 / 4) * 4; x < x1; x += 4) g.drawImage(s, X(x), y - u * 1.6, u * 4 + 0.7, u * 1.6); g.restore(); g.fillStyle = P.tinta; g.fillRect(xa, y - u * 1.6, 3, u * 1.6); g.fillRect(xb - 3, y - u * 1.6, 3, u * 1.6); } }
  if (v.antes) v.antes(X, Y);
  const po = (id, o, esc) => { const c = carimbado(id, k, px), s = c.m, L = u * (1 + 2 * s); if (o.f || esc) { g.save(); g.translate(X(o.x + 0.5), Y(o.y + 0.5)); if (o.f) g.scale(1, -1); if (esc) g.scale(esc, esc); g.drawImage(c, -L / 2, -L / 2, L, L); g.restore(); } else g.drawImage(c, X(o.x) - s * u, Y(o.y + 1) - s * u, L, L); };
  const luz = (cor, o, a) => { const b = brilho(cor, px); g.globalAlpha = a; g.drawImage(b, X(o.x + 0.5) - u * 1.5, Y(o.y + 0.5) - u * 1.5, u * 3, u * 3); g.globalAlpha = 1; };
  const passa = (f) => { for (let q = Math.max(0, x0 >> 3); q <= x1 >> 3; q++) for (const i of F.faixas[q] || []) { const o = F.objs[i]; if (o.x >= x0 && o.x <= x1) f(o, i); } };
  passa((o) => { if (deco(o.t)) { const id = TIPOS[o.t].id; if (id === 'passaro' && !v.calmo) { const y = Math.sin(t * 2.4 + o.x) * 0.14; po(id, { x: o.x, y: o.y + y, f: o.f }); } else po(id, o); } });
  passa((o) => { if (portal(o.t)) { const c = corPortal(o.t), x = X(o.x + 0.5), a = Y(ALTO), l = u * 0.15, S = u * 0.75, corre = (t * u * 0.9) % (S * 2); g.fillStyle = CREME; g.fillRect(x - l - 4, a, l * 2 + 8, cy - a); g.fillStyle = P.tinta; g.fillRect(x - l - 2, a, l * 2 + 4, cy - a); g.save(); g.beginPath(); g.rect(x - l, a, l * 2, cy - a); g.clip(); g.fillStyle = c; g.fillRect(x - l, a, l * 2, cy - a); g.fillStyle = mix(c, CREME, 0.7); for (let y = a - S * 2 + corre; y < cy; y += S * 2) { g.beginPath(); g.moveTo(x - l, y + l * 2); g.lineTo(x + l, y); g.lineTo(x + l, y + S); g.lineTo(x - l, y + S + l * 2); g.fill(); } g.restore();
    const yy = Y(o.y + 0.5), q = petalas(k, o.t, px), m = medalha(k, o.t, px); g.save(); g.translate(x, yy); g.scale(1 + pulso * 0.05, 1 + pulso * 0.05); g.save(); g.rotate(t * 0.7); g.drawImage(q, -u * 1.5, -u * 1.5, u * 3, u * 3); g.restore(); g.drawImage(m, -u * 1.4, -u * 1.4, u * 2.8, u * 2.8); g.restore(); } });
  const e = 1 / dpr;
  passa((o, i) => { switch (o.t) {
    case T.bloco: case T.tijolo: { const xa = Math.floor(X(o.x) * dpr) * e, xb = Math.floor(X(o.x + 1) * dpr) * e, ya = Math.floor(Y(o.y + 1) * dpr) * e, yb = Math.floor(Y(o.y) * dpr) * e; g.drawImage(bloco(TIPOS[o.t].id, k, px, F.viz[i], (o.x * 5 + o.y * 3) & 3), xa, ya, xb - xa, yb - ya); break; }
    case T.tabua: g.drawImage(tabua(k, px), X(o.x) - 0.3, Y(o.y + 1), u + 0.6, u * 0.4); break;
    case T.cacto: case T.cactinho: po(TIPOS[o.t].id, o); break;
    case T.fogueira: luz('#ff9a3c', o, 0.75); po(['fogueira', 'fogueira1', 'fogueira', 'fogueira2'][Math.floor(t * 7 + o.x) & 3], o); break;
    case T.zabumba: po('zabumba', o, 1 + pulso * 0.07); break;
    case T.nota: luz('#ffd866', o, 0.8); po('nota', o, 0.96 + pulso * 0.12); break;
    case T.estrela: if (!v.pego || !v.pego(i)) { luz('#ffe08a', o, 0.9); po('estrela', { x: o.x, y: o.y + Math.sin(t * 2.2) * 0.06, f: o.f }, 1.08 + pulso * 0.1); } break;
    case T.roda: { const c = carimbado('roda', k, px), L = u * (1 + 2 * c.m); g.save(); g.translate(X(o.x + 0.5), Y(o.y + 0.5)); g.rotate((v.bat || 0) * -1.2); g.drawImage(c, -L / 2, -L / 2, L, L); g.restore(); break; }
  } });
  if (!v.semFim) { const x = X(F.fim); if (x < W + u * 4 && x > -u * 4) chegada(g, x, Y(5.6), cy, u, P, v.bat || 0); }
  return { X, Y };
}
// linha de chegada: estandarte xadrez com fitas
function chegada(g, x, a, cy, u, P, b) { const w = u * 0.24, on = (j) => Math.sin(b * 3 - j * 0.8) * u * 0.05 * j / 3; for (const [i, c] of [[0, BRASA], [1, OURO], [2, '#3f8f8a']]) { g.strokeStyle = P.tinta; g.lineWidth = u * 0.17; g.lineCap = 'round'; for (let q = 0; q < 2; q++) { g.beginPath(); g.moveTo(x + w / 2, a + u * 1.7); g.bezierCurveTo(x + u * (1 + i * 0.3), a + u * (1.8 + i * 0.4), x + u * 0.8, a + u * (2.6 + i * 0.3) + Math.sin(b * 3 + i) * u * 0.2, x + u * (1.7 + i * 0.3), a + u * (2.7 + i * 0.35) + Math.sin(b * 3 + i) * u * 0.25); g.stroke(); g.strokeStyle = c; g.lineWidth = u * 0.1; } }
  g.fillStyle = CREME; g.fillRect(x - 5, a - 3, w + 10, cy - a + 3); g.fillStyle = P.tinta; g.fillRect(x - 2, a, w + 4, cy - a); g.fillStyle = BRASA; g.fillRect(x + 1, a, w - 2, cy - a); g.fillStyle = CREME; for (let y = a; y < cy - u * 0.3; y += u * 0.7) { g.beginPath(); g.moveTo(x + 1, y + u * 0.25); g.lineTo(x + w - 1, y); g.lineTo(x + w - 1, y + u * 0.3); g.lineTo(x + 1, y + u * 0.55); g.fill(); }
  g.fillStyle = P.tinta; g.beginPath(); for (let j = 0; j <= 7; j++) g.lineTo(x + w + j * u * 0.36, a + on(j) - 3); for (let j = 7; j >= 0; j--) g.lineTo(x + w + j * u * 0.36 + 3, a + on(j) + u * 1.44 + 3); g.fill(); for (let i = 0; i < 4; i++) for (let j = 0; j < 7; j++) { g.fillStyle = (i + j) % 2 ? CREME : j < 2 ? BRASA : P.tinta; g.beginPath(); g.moveTo(x + w + j * u * 0.36, a + i * u * 0.36 + on(j)); g.lineTo(x + w + (j + 1) * u * 0.36 + 0.5, a + i * u * 0.36 + on(j + 1)); g.lineTo(x + w + (j + 1) * u * 0.36 + 0.5, a + (i + 1) * u * 0.36 + on(j + 1) + 0.5); g.lineTo(x + w + j * u * 0.36, a + (i + 1) * u * 0.36 + on(j) + 0.5); g.fill(); }
  g.fillStyle = P.tinta; g.beginPath(); g.arc(x + w / 2, a - u * 0.12, u * 0.26, 0, 7); g.fill(); g.fillStyle = OURO; g.beginPath(); g.arc(x + w / 2, a - u * 0.12, u * 0.19, 0, 7); g.fill(); }

const heroi = { pandeiro, pipa, piao, peteca };
// c: { olho, boca, sx, sy } — cara e molejo
function jogador(g, s, x, y, u, S, k, t, giro, c) {
  const P = PAPEIS[k], r = u * 0.47; c = c || {}; g.save(); g.translate(x, y); if (c.sx) { const p = (s.g < 0 ? -1 : 1) * r; g.translate(0, p); g.scale(c.sx, c.sy); g.translate(0, -p); }
  if (s.modo === 'pandeiro') pandeiro(g, r, giro, S, P, { rosto: (s.g < 0 ? Math.PI : 0) + Math.sin(giro) * 0.13 - Math.max(-0.3, Math.min(0.3, s.chao ? 0 : s.vy * 0.018 * s.g)), ...c });
  else if (s.modo === 'pipa') { g.rotate(Math.max(-0.6, Math.min(0.6, -s.vy * 0.1))); pipa(g, r, S, P, t, c); }
  else if (s.modo === 'piao') { if (s.g < 0) g.scale(1, -1); g.rotate(Math.sin(t * 7) * 0.1); piao(g, r, S, P, t, c); }
  else { g.rotate(Math.max(-0.35, Math.min(0.5, -s.vy * 0.04))); peteca(g, r, S, P, c); }
  g.restore();
}
// três fitas de seda atrás do pandeiro. q: [x0, y0, x1, y1...] na tela, da ponta para o pandeiro
const FITAS = [['#d8452c', -0.2], ['#f3b935', 0], ['#2f9a92', 0.2]];
function fitas(g, q, u, P, t) { const n = q.length / 2; if (n < 3) return; const y = (i, d) => q[i * 2 + 1] + u * (d * (0.35 + 0.65 * i / n) + Math.sin(t * 7 + i * 0.75 + d * 6) * 0.13 * (1 - i / n)), faz = (d, e, c) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i < n; i++) g.lineTo(q[i * 2], y(i, d) - (0.02 + 0.075 * i / n) * u - e); for (let i = n - 1; i >= 0; i--) g.lineTo(q[i * 2], y(i, d) + (0.02 + 0.075 * i / n) * u + e); g.closePath(); g.fill(); }; for (const [, d] of FITAS) faz(d, u * 0.05, P.tinta); for (const [c, d] of FITAS) faz(d, 0, c); }
// ícone de uma peça, para a paleta
function icone(t, k, L, dpr) { const c = tela(L * dpr, L * dpr), g = c.getContext('2d'), P = PAPEIS[k], d = TIPOS[t]; g.scale(dpr * L, dpr * L);
  if (d.grupo === 'portal') { g.drawImage(petalas(k, t, 48), 0, 0, 1, 1); g.drawImage(medalha(k, t, 48), 0.033, 0.033, 0.934, 0.934); }
  else if (d.solido) { const px = Math.round(L * dpr * 0.7); if (d.id === 'tabua') g.drawImage(tabua(k, px), 0.1, 0.36, 0.8, 0.32); else g.drawImage(bloco(d.id, k, px, 0, 1), 0.15, 0.15, 0.7, 0.7); }
  else { const s = d.id === 'casa' || d.id === 'bandeira' ? 0.36 : d.id === 'coqueiro' ? 0.24 : d.id === 'roda' ? 0.66 : 0.8; g.translate(0.5, d.id === 'coqueiro' ? 0.96 : d.id === 'casa' ? 0.88 : d.id === 'zabumba' || d.id === 'cactinho' ? 0.72 : d.id === 'cacto' ? 0.86 : d.id === 'fogueira' ? 0.82 : 0.5 + s / 2); g.scale(s, s); g.translate(-0.5, -1); if (ENF[d.id]) mostraEnf(d.id, g, k, 0); else DES[d.id](g, P); }
  return c; }
window.Arte = { PAPEIS, PELES, CREME, mundo, prepara, jogador, icone, tela, pandeiro, heroi, fundo: Cen.fundo, fitas, FITAS, rosto, carimbado, limpa: () => { guard = new Map(); Cen.limpa(); } };
})();
