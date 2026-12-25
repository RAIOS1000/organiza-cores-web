// A Grande Fuga: tela, desenhos, mapa e toques. As regras ficam em fuga.js.
(function () {
'use strict';
const F = Fuga, C = F.C, $ = id => document.getElementById(id), TAU = Math.PI * 2, cv = $('pista'), c = cv.getContext('2d', { alpha: false }), INK = '#2a1636';
const obj = o => !!o && typeof o === 'object' && !Array.isArray(o); const SV = () => JF.SV; const fug = () => { const s = SV(); if (!s.fuga || !obj(s.fuga.est) || !obj(s.fuga.dicas)) { const v = obj(s.fuga) ? s.fuga : {}; s.fuga = { aberta: 0, hist: 0, ...v, est: obj(v.est) ? v.est : {}, dicas: obj(v.dicas) ? v.dicas : {} }; } s.fuga.aberta = Math.max(0, Math.min(F.TOTAL, s.fuga.aberta | 0)); s.fuga.avesso = Math.max(0, Math.min(F.AVESSO.n, s.fuga.avesso | 0));   // avesso: quantas fases do Mundo Avesso já foram vencidas
  s.fuga.neon = Math.max(0, Math.min(F.NEON.n, s.fuga.neon | 0)); return s.fuga; };
// Estrelas, porcentagem e selo "de primeira" são de cada nível; fases abertas, moedas e moedas de ouro valem para todos.
const niv = () => SV().nivel; const ms = () => { const f = fug(), q = niv(); if (q === 1) return f; if (!obj(f.nv)) f.nv = {}; if (!obj(f.nv[q]) || !obj(f.nv[q].est)) f.nv[q] = { est: {} }; for (const c of ['pct', 'cor']) if (!obj(f.nv[q][c])) f.nv[q][c] = {}; return f.nv[q]; };
const calmo = () => SV().op.calmo;
let palcos = {}, iAmb = 0, ambDe = null, ambMix = 1, fecha = 0, baixa = 0, apoio = 15, dtq = .016;   // cenários prontos, o atual, o anterior e a mistura dos dois
let peso = 0, pesoFixo = false, soma = 0, medidos = 0, antesDe = 0;   // peso sobe quando o aparelho não dá conta, e a tela fica mais leve
let camY = 0, ceuV = 0, dedo = null, passouMelhor = false;
let J = null, on = false, k = 0, W = 0, H = 0, d = 1, S = 1, VW = 410, CH = 0, fundo = null, tile = null, ant = 0, sobra = 0, esp = 0, morreEm = 0, fimEm = 0, trem = 0, giro = 0, part = [], txt = [], quedas = 0, parada = null, rasto = [], ardidas = [], arde = 0, liq = -120, amassa = 0, viuPorta = -1, solo = null, longe = null, congela = 0, vira = 0, viraV = 0, noRitmo = 0, aneis = [], zoom = 1, lugarX = 0, chegou = 0, brilho = 0;
let treino = false, pontos = [];                              // modo treino: renasce perto de onde caiu, sem valer estrelas
let lado = 1, esc = 1, gira = 1, virado = false;              // lado: 1 tela normal, -1 virada; esc: o mesmo, suavizado; gira: a frutinha no corredor do teto
const NEON = ['#5ef2e6', '#ff6ad5', '#ffe45e'];

// ---------- cores de cada lugar
// ceu: cor que cobre o fundo no começo, no meio e no fim da fase (o dia passa enquanto a frutinha corre)
const LUGAR = [
  { chao: '#7a5540', escuro: '#5b3c30', topo: '#dba566', luz: '#ffd98a', buraco: '#2c1d28', veu: 'rgba(255,255,255,.04)', cx: ['#d99a4e', '#9a5f28'], ceu: [[[70, 150, 230, 0], [255, 214, 140, 0]], [[250, 170, 90, .35], [255, 190, 90, .4]], [[110, 40, 120, .7], [255, 120, 80, .5]]], ar: ['#fff3c9', '#ffd98a'], morro: ['#86b9ad', '#5f9d93'] },
  { chao: '#d3a865', escuro: '#b98a4c', topo: '#fff0c9', luz: '#ffffff', buraco: '#0f7ba3', agua: 1, veu: 'rgba(255,255,255,.04)', cx: ['#f4f7fa', '#3b84b5'], ceu: [[[40, 150, 230, 0], [255, 255, 255, 0]], [[70, 120, 220, .45], [255, 176, 120, .5]], [[92, 40, 140, .8], [255, 110, 100, .62]]], ar: ['#ffffff', '#d6f4ff'], morro: ['#4c9aa0', '#3b7f8c'] },
  { chao: '#6d3a5c', escuro: '#542a49', topo: '#e8a48e', luz: '#ffd6a8', buraco: '#321330', veu: 'rgba(255,240,225,.05)', cx: ['#f0b13a', '#a3402c'], ceu: [[[255, 190, 150, .06], [255, 220, 170, .06]], [[190, 60, 140, .5], [255, 140, 90, .35]], [[30, 18, 84, .82], [170, 50, 130, .5]]], ar: ['#ffd21f', '#ff6f91', '#4fd0c0', '#ffffff'], morro: ['#c97a92', '#a85a80'] },
  { chao: '#3f3a26', escuro: '#2d2b1c', topo: '#5fae4a', luz: '#c6ff8a', buraco: '#0d3a42', agua: 1, veu: 'rgba(225,255,230,.08)', cx: ['#a87343', '#5d3a1c'], ceu: [[[255, 240, 160, 0], [255, 240, 160, 0]], [[20, 110, 110, .45], [250, 190, 80, .25]], [[6, 24, 62, .84], [10, 90, 90, .5]]], ar: ['#e6ff7a', '#fff6a0'], morro: ['#2f7f63', '#246852'] },
  { chao: '#4b2a50', escuro: '#371d3e', topo: '#e09a5e', luz: '#ffd98a', buraco: '#150a24', veu: 'rgba(120,90,190,.1)', cx: ['#f0cb58', '#a97a1c'], ceu: [[[30, 16, 80, .15], [90, 40, 110, .1]], [[70, 20, 100, .4], [220, 90, 60, .3]], [[90, 40, 130, .5], [255, 140, 60, .5]]], ar: ['#ffb347', '#ff7a2e', '#ffe28a'], morro: ['#4a3470', '#38275a'] },
];
function mede() {
  const b = $('fuga').getBoundingClientRect(); W = b.width; H = b.height; if (!W) return; d = Math.min([2, 1.5, 1][peso], devicePixelRatio || 1); cv.width = W * d; cv.height = H * d;
  const larga = 450 + 120 * Math.max(0, Math.min(1, ((J ? J.f.dia ? 1.5 : J.f.ritmo : 1.2) - 1.2) / .55));   // quanto mais rápida a fase, mais longe se vê
  S = Math.min(W / larga, H / 540); VW = W / S; if (VW > 1060) { S = W / 1060; VW = 1060; } { const q = $('fuga').querySelector('header').getBoundingClientRect(); $('pergunta').style.top = H >= 480 && q.height ? q.bottom + 8 + 'px' : ''; }
  CH = Math.min(H - 70 * S, Math.max(H * .7, 300 * S)); Arte.limpaSprites(); pintaFundo();
}
function pintaFundo() {
  const w = J ? J.f.w : 0; fundo = document.createElement('canvas'); fundo.width = W * d; fundo.height = H * d; const g = fundo.getContext('2d'); g.scale(d, d); Arte.cena(g, W, CH / .8, F.MUNDOS[w].id, true); g.fillStyle = LUGAR[w].veu; g.fillRect(0, 0, W, H);
  const e = S * d; palcos = {}; if (J) for (const q of J.f.partes.slice(0, 4)) palco(q.amb);
  longe = document.createElement('canvas'); longe.width = Math.round(900 * e); longe.height = Math.round(260 * e); const m = longe.getContext('2d'); m.scale(e, e); morros(m, LUGAR[w].morro);
}
// Um cenário pronto para carimbar: a faixa de trás, o desenho do chão e as cores.
function palco(id) {
  if (palcos[id]) return palcos[id]; if (id.startsWith('neon')) return palcos[id] = palcoNeon(id); const ids = Object.keys(palcos); if (ids.length > 5) delete palcos[ids.find(x => x !== amb().amb && x !== ambDe)];
  const e = S * d, w = J.f.w, L = Object.assign({ solo: [0, 1, 2, 3, 4][w], bl: LUGAR[w].cx }, LUGAR[w], Cenarios.A[id]), P = { id, L }, A = Cenarios.ALTURA;
  P.tile = document.createElement('canvas'); P.tile.width = Math.round(600 * e); P.tile.height = Math.round(A * e); const t = P.tile.getContext('2d'); t.scale(P.tile.width / 600, e); t.translate(0, A); Cenarios.pinta(t, id);
  const pr = Math.ceil((H + 40) / S - CH / S) + 60, v = document.createElement('canvas'); v.width = Math.round(640 * e); v.height = Math.max(8, Math.round(pr * e)); P.ex = v.width / 640; const z = v.getContext('2d'); z.scale(P.ex, P.ex); z.fillStyle = L.chao; z.fillRect(0, 0, 640, pr); z.fillStyle = z.strokeStyle = L.escuro; z.lineWidth = 4; z.lineCap = 'round'; Cenarios.SOLOS[L.solo](z, pr); P.tinta = c.createPattern(v, 'repeat');
  return palcos[id] = P;
}
// ---------- Pomar de Néon: tudo de forma e luz, desenhado na hora
const luzN = (h, l, a) => `hsla(${h % 360},88%,${l}%,${a === undefined ? 1 : a})`;
function palcoNeon(id) {
  const p = +id[4], i = +id[5], h = 185 + (p * 53 + 75 + i * 44) % 140, a = 178 - (h - 185) * .9, e = S * d, pr = 200, v = document.createElement('canvas'), P = { id, h, a, L: { neon: 1, chao: luzN(h, 9), escuro: luzN(h, 26), topo: luzN(a, 62), luz: luzN(h + 60, 72), buraco: `hsl(${h % 360},80%,4%)`, bl: [luzN(h, 13), luzN(a, 66)], ar: [luzN(a, 78), luzN(h + 60, 78)], ceu: [[[0, 0, 0, 0], [0, 0, 0, 0]], [[0, 0, 0, 0], [0, 0, 0, 0]], [[0, 0, 0, 0], [0, 0, 0, 0]]] } };
  v.width = Math.round(640 * e); v.height = Math.round(pr * e); P.ex = v.width / 640; const z = v.getContext('2d'); z.scale(P.ex, P.ex); const g = z.createLinearGradient(0, 0, 0, pr); z.fillStyle = luzN(h, 10); z.fillRect(0, 0, 640, pr);
  z.lineWidth = 2; for (let x = 0; x < 640; x += 80) for (let y = 0; y < pr; y += 40) { z.strokeStyle = luzN(h, 24); z.strokeRect(x + (y / 40 % 2 ? 44 : 4), y + 4, 72, 32); }
  P.tinta = c.createPattern(v, 'repeat'); return P;
}
// traço de luz: um halo largo e um fio claro por cima
function luzTraco(h, l) { c.lineJoin = c.lineCap = 'round'; c.strokeStyle = luzN(h, 60, .32); c.lineWidth = (l || 3) * 3.2; c.stroke(); c.strokeStyle = luzN(h, 74); c.lineWidth = l || 3; c.stroke(); }
function gomo(x, y, r, n, a, h, forte) {      // a fatia de laranja: é a marca deste mundo
  c.beginPath(); c.arc(x, y, r, 0, TAU); if (forte) luzTraco(h, 3.4); else { c.lineWidth = r * .07; c.strokeStyle = luzN(h, 62); c.stroke(); }
  c.fillStyle = luzN(h, forte ? 62 : 55, forte ? .9 : 1); for (let i = 0; i < n; i++) { const q = a + i * TAU / n, w = TAU / n * .38; c.beginPath(); c.moveTo(x + Math.cos(q) * r * .14, y + Math.sin(q) * r * .14); c.arc(x, y, r * .82, q - w, q + w); c.closePath(); c.fill(); }
}
function fundoNeon(P, Pa, cam, b, t, bate) {
  const h = P.h, m = parseFloat(ambMix), parado = calmo(), alto = (H + 80) / S; const pinta = (q, a) => { const g = c.createLinearGradient(0, -40, 0, b + baixa); g.addColorStop(0, luzN(q, 7)); g.addColorStop(.6, luzN(q + 14, 18)); g.addColorStop(1, luzN(q + 34, 30)); c.globalAlpha = a; c.fillStyle = g; c.fillRect(-20, -40, VW + 40, alto); c.globalAlpha = 1; };
  if (Pa) pinta(Pa.h, 1); pinta(h, Pa ? m : 1);
  // grandes fatias rodando devagar, cada vez mais perto
  for (const [vel, vao, r, a, y] of [[.05, 430, 120, .13, .3], [.12, 330, 62, .2, .56]]) for (let x = -(((cam * vel) % vao) + vao) % vao - r, i = Math.floor(cam * vel / vao); x < VW + r; x += vao, i++) { c.globalAlpha = a + bate * .07; gomo(x + r, b * y + ((i % 3) - 1) * 46, r * (1 + bate * .05), 8, parado ? i : cam * vel / 90 + i, i % 2 ? P.a : 38, 0); }
  c.globalAlpha = 1;
  // as colunas de som: sobem com a batucada daquele ponto da pista
  const q0 = Math.floor(J.x / C), vao = 34, o = -(((cam * .3) % vao) + vao) % vao; for (let x = o, i = Math.floor(cam * .3 / vao); x < VW; x += vao, i++) { const f = forca(((q0 + (i % 5 + 5) % 5) % 16) + q0 - q0 % 16), a = parado ? 40 + (i * 37 % 5 + 5) % 5 * 14 : 26 + ((i * 53 % 7) + 7) % 7 * 9 + f * 40 * (.4 + bate); c.fillStyle = luzN(h + 20, 34, .55); c.fillRect(x, b - a + baixa, 24, a); c.fillStyle = luzN(P.a, 66, .5); c.fillRect(x, b - a + baixa, 24, 4); }
}
const hN = () => (palco(amb().amb).h || 0), aN = () => (palco(amb().amb).a || 0);
function espinhoN(x, y) { const h = hN(); c.beginPath(); c.moveTo(x - 17, y + 19); c.lineTo(x, y - 19); c.lineTo(x + 17, y + 19); c.closePath(); c.fillStyle = luzN(h, 8); c.fill(); luzTraco(345, 3.2); c.fillStyle = luzN(345, 62); c.beginPath(); c.moveTo(x - 6, y + 13); c.lineTo(x, y - 1); c.lineTo(x + 6, y + 13); c.fill(); }
function caixaN(x, y) { const h = hN(); c.beginPath(); c.roundRect(x - 18, y - 18, 36, 36, 6); c.fillStyle = luzN(h + 60, 20); c.fill(); luzTraco(h + 60, 3); c.beginPath(); c.moveTo(x - 9, y - 9); c.lineTo(x + 9, y + 9); c.moveTo(x + 9, y - 9); c.lineTo(x - 9, y + 9); c.strokeStyle = luzN(h + 60, 66); c.lineWidth = 3; c.stroke(); }
function anelN(x, y, t, bate) { const r = 27 + bate * 4; c.fillStyle = 'rgba(20,6,30,.55)'; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); gomo(x, y, r, 8, calmo() ? 0 : t / 700, 34, 1); }
function laminaN(x, y, t) { c.save(); c.translate(x, y); if (!calmo()) c.rotate(t / 160); c.beginPath(); for (let i = 0; i < 16; i++) { const a = i * TAU / 16, r = i % 2 ? 13 : 23; c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fillStyle = '#23060f'; c.fill(); luzTraco(345, 3.2); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, 4.5, 0, TAU); c.fill(); c.restore(); }
function zigueN(q, x, y, t, bate) {
  const l = q.x2 - q.x, a = y - q.teto, h = hN(); if (x > VW + 60 || x + l < -60) return; c.fillStyle = 'rgba(8,2,22,.72)'; c.fillRect(x, a, l, q.teto); c.save(); c.beginPath(); c.rect(x, a, l, q.teto); c.clip(); c.strokeStyle = luzN(h + 60, 60, .12 + bate * .12); c.lineWidth = 3; for (let i = -200; i < l; i += 80) { c.beginPath(); c.moveTo(x + i, y); c.lineTo(x + i + 200, a); c.stroke(); } c.restore();
  c.fillStyle = luzN(h, 14); c.fillRect(x - 8, a - 40, l + 16, 40); for (const z of [a, y]) { c.beginPath(); c.moveTo(x - 8, z); c.lineTo(x + l + 8, z); luzTraco(aN(), 5); }
}
function portaN(x, entra, b, t) { const y = b - 100, h = entra ? 175 : 40; c.beginPath(); c.moveTo(x, y - 90); c.lineTo(x + 26, y); c.lineTo(x, y + 90); c.lineTo(x - 26, y); c.closePath(); c.fillStyle = luzN(h, 50, .25); c.fill(); luzTraco(h, 5); c.beginPath(); for (let i = 0; i < 4; i++) c.lineTo(x - 13 + i * 9, y + (i % 2 ? -11 : 11)); luzTraco(h, 4); }
const amb = () => J.f.partes[iAmb] || J.f.partes[0];
function qualParte(x) { const l = J.f.partes; let i = 0; while (i + 1 < l.length && l[i + 1].x <= x) i++; return i; }
function morros(g, k) {                        // o horizonte: duas serras que se repetem sem emenda
  [[k[0], 120, 46, 2, .4], [k[1], 76, 30, 3, 1.7]].forEach(([cor, h, a, q, f], i) => { g.globalAlpha = i ? .8 : .6; g.fillStyle = cor; g.beginPath(); g.moveTo(0, 260); for (let x = 0; x <= 900; x += 10) { const u = x / 900 * TAU; g.lineTo(x, 260 - h - Math.sin(u * q + f) * a - Math.sin(u * (q + 3) + f * 2) * a * .4); } g.lineTo(900, 260); g.fill(); }); g.globalAlpha = 1;
}
// quanto a batucada bate em cada casa da pista (0 a 1): é a partitura desenhada no chão
function forca(q) { if (q < 0) return 0; return Som.forca(q); }
// Texto sempre legível: com a tela virada, desvira só a escrita, em torno do meio da linha.
function escreve(borda, s, x, y, max) { const q = borda ? 'strokeText' : 'fillText'; if (esc > 0) { c[q](s, x, y, max); return; } const m = +/(\d+)px/.exec(c.font)[1] * .36; c.save(); c.translate(x, y - m); c.scale(1, -1); c[q](s, 0, m, max); c.restore(); }
// ---------- peças (x, y no centro, y para baixo)
function cont(cor, l) { c.strokeStyle = cor || INK; c.lineWidth = l || 2.6; c.lineJoin = c.lineCap = 'round'; c.stroke(); }
function caixa(x, y, w) {
  const q = LUGAR[w].cx; c.fillStyle = q[0]; c.beginPath(); c.roundRect(x - 19, y - 19, 38, 38, w === 1 ? 7 : 3); c.fill(); cont();
  c.strokeStyle = q[1]; c.lineWidth = 3; c.beginPath();
  if (w === 0) { c.moveTo(x - 15, y - 7); c.lineTo(x + 15, y - 7); c.moveTo(x - 15, y + 7); c.lineTo(x + 15, y + 7); } else if (w === 1) { c.moveTo(x - 17, y - 6); c.lineTo(x + 17, y - 6); c.moveTo(x - 6, y - 12); c.lineTo(x + 6, y - 12); } else if (w === 2) { c.moveTo(x - 17, y); c.lineTo(x + 17, y); c.moveTo(x, y - 17); c.lineTo(x, y); c.moveTo(x - 9, y); c.lineTo(x - 9, y + 17); c.moveTo(x + 9, y); c.lineTo(x + 9, y + 17); } else if (w === 3) { c.arc(x, y, 12, 0, TAU); c.moveTo(x + 6, y); c.arc(x, y, 6, 0, TAU); } else { for (const a of [-12, -4, 4, 12]) { c.moveTo(x + a, y - 14); c.lineTo(x + a + 3, y + 14); } c.moveTo(x - 17, y); c.lineTo(x + 17, y); } c.stroke();
}
function espinho(x, y, w, t, corr) {
  if (w === 4) { for (const [s, q] of [[1, '#e8431f'], [.62, '#ffab2e']]) { const z = calmo() ? 0 : Math.sin(t / 80 + x) * 3; c.fillStyle = q; c.beginPath(); c.moveTo(x - 16 * s, y + 19); c.quadraticCurveTo(x - 17 * s, y - 4 * s, x + z, y - 21 * s); c.quadraticCurveTo(x + 17 * s, y - 4 * s, x + 16 * s, y + 19); c.fill(); if (s === 1) cont('#6d1408'); } return; }
  if (w === 1) { c.fillStyle = corr ? '#ff7ad9' : '#4a2560'; c.beginPath(); for (let i = 0; i <= 14; i++) { const a = Math.PI + i * Math.PI / 14, r = i % 2 ? 14 : 24; c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r * .8, y + 19 + Math.sin(a) * r * 1.5); } c.closePath(); c.fill(); cont('#1d0b2a'); return; }
  c.fillStyle = '#3d9a4a'; c.beginPath(); c.roundRect(x - 7, y - 19, 14, 38, 7); c.roundRect(x - 18, y - 7, 9, 17, 4.5); c.roundRect(x + 9, y - 11, 9, 17, 4.5); c.rect(x - 14, y + 4, 28, 6); c.fill(); cont('#123f1f', 2.4); c.fillStyle = '#3d9a4a'; c.fillRect(x - 13, y + 5, 26, 4); c.strokeStyle = '#fff'; c.lineWidth = 1.8; c.beginPath(); for (const [a, b] of [[-3, -12], [3, -4], [-3, 12], [-14, 0], [14, -4]]) { c.moveTo(x + a - 2, y + b - 2); c.lineTo(x + a + 2, y + b + 2); } c.stroke(); c.fillStyle = '#ff5a7a'; c.beginPath(); c.arc(x, y - 20, 4.5, 0, TAU); c.fill();
}
function olhos(x, y, r, bravo) { for (const s of [-1, 1]) { c.fillStyle = '#fff'; c.beginPath(); c.arc(x + s * r * 1.15, y, r, 0, TAU); c.fill(); cont(INK, 1.4); c.fillStyle = INK; c.beginPath(); c.arc(x + s * r * 1.15 - r * .3, y + r * .1, r * .5, 0, TAU); c.fill(); if (bravo) { c.beginPath(); c.moveTo(x + s * r * 2.3, y - r * 1.5); c.lineTo(x + s * r * .2, y - r * .7); cont(INK, r * .55); } } }
function bicho(x, y, t) { const p = calmo() ? 0 : Math.sin(t / 60) * 3; c.fillStyle = INK; c.fillRect(x - 9, y + 10, 5, 8 + p * .5); c.fillRect(x + 4, y + 10, 5, 8 - p * .5); c.fillStyle = '#ff7a2e'; c.beginPath(); c.ellipse(x, y + 5, 20, 10, 0, 0, TAU); c.fill(); cont(); c.fillStyle = '#ffe2c4'; c.beginPath(); c.moveTo(x - 13, y + 3); c.quadraticCurveTo(x - 9, y - 20, x, y - 23); c.quadraticCurveTo(x + 9, y - 20, x + 13, y + 3); c.closePath(); c.fill(); cont(); c.beginPath(); c.moveTo(x, y - 21); c.lineTo(x, y - 12); cont('#c98a5c', 2); olhos(x, y - 5, 4.6, 1); }
function rolante(x, y, t, w) { c.save(); c.translate(x, y); c.rotate(-x / 18); c.fillStyle = '#a8602f'; c.beginPath(); c.arc(0, 0, 18, 0, TAU); c.fill(); cont('#3f1c0a', 3); c.strokeStyle = '#e8c48a'; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 11, 0, TAU); c.moveTo(-11, 0); c.lineTo(11, 0); c.moveTo(0, -11); c.lineTo(0, 11); c.stroke(); c.restore(); }
function piranha(x, y, sobe) { c.save(); c.translate(x, y); c.rotate(sobe ? -1.2 : 1.2); c.fillStyle = '#d8344a'; c.beginPath(); c.ellipse(0, 0, 21, 14, 0, 0, TAU); c.fill(); cont(); c.beginPath(); c.moveTo(-18, 0); c.lineTo(-31, -11); c.lineTo(-28, 0); c.lineTo(-31, 11); c.closePath(); c.fill(); cont(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(20, 1); c.lineTo(8, 3); c.lineTo(11, 9); c.lineTo(14, 4); c.lineTo(17, 8); c.closePath(); c.fill(); c.beginPath(); c.arc(8, -5, 4.5, 0, TAU); c.fill(); c.fillStyle = INK; c.beginPath(); c.arc(9, -5, 2.4, 0, TAU); c.fill(); c.restore(); }
function pipa(x, y, t) { c.beginPath(); c.moveTo(x, y + 17); for (let i = 1; i < 6; i++) c.lineTo(x + Math.sin(i * 1.5 + (calmo() ? 0 : t / 160)) * 7 + i * 3, y + 17 + i * 6); cont('#fff', 2); for (const [a, b, e, f, k] of [[0, -23, 19, 0, '#ffcf2e'], [19, 0, 0, 21, '#e2364a'], [0, 21, -19, 0, '#ffcf2e'], [-19, 0, 0, -23, '#e2364a']]) { c.fillStyle = k; c.beginPath(); c.moveTo(x, y); c.lineTo(x + a, y + b); c.lineTo(x + e, y + f); c.fill(); } c.beginPath(); c.moveTo(x, y - 23); c.lineTo(x + 19, y); c.lineTo(x, y + 21); c.lineTo(x - 19, y); c.closePath(); cont(); olhos(x, y - 3, 4, 1); }
function coco(x, y, alto) { if (alto) { c.setLineDash([3, 6]); c.beginPath(); c.moveTo(x, y + 18); c.lineTo(x, CH / S - 4); cont('rgba(160,20,40,.75)', 2.4); c.setLineDash([]); c.fillStyle = 'rgba(160,20,40,.35)'; c.beginPath(); c.ellipse(x, CH / S - 3, 17, 5, 0, 0, TAU); c.fill(); } c.fillStyle = '#7a4a26'; c.beginPath(); c.arc(x, y, 16, 0, TAU); c.fill(); cont('#2f1808', 3); c.fillStyle = '#2f1808'; for (const [a, b] of [[-5, -5], [5, -5], [0, 3]]) { c.beginPath(); c.arc(x + a, y + b, 2.7, 0, TAU); c.fill(); } }
function sombra(x) { c.setLineDash([3, 6]); c.beginPath(); c.moveTo(x, CH / S - 200); c.lineTo(x, CH / S - 4); cont('rgba(160,20,40,.7)', 2.4); c.setLineDash([]); c.fillStyle = 'rgba(160,20,40,.35)'; c.beginPath(); c.ellipse(x, CH / S - 3, 17, 5, 0, 0, TAU); c.fill(); }
function gelo(x, y, alto) { if (alto) sombra(x); c.fillStyle = '#c4ecfb'; c.beginPath(); c.roundRect(x - 16, y - 16, 32, 32, 6); c.fill(); cont('#14507a', 3); c.beginPath(); c.moveTo(x - 9, y + 2); c.lineTo(x + 1, y - 9); c.moveTo(x - 3, y + 8); c.lineTo(x + 9, y - 5); cont('#fff', 3); }
function pimenta(x, y, t) { const b = calmo() ? 0 : Math.sin(t / 200) * 3; y += b; c.fillStyle = 'rgba(255,210,31,.75)'; c.beginPath(); c.arc(x, y, 24, 0, TAU); c.fill(); cont('#fff', 3); c.fillStyle = '#e0182c'; c.beginPath(); c.moveTo(x - 9, y - 11); c.quadraticCurveTo(x + 13, y - 13, x + 8, y + 3); c.quadraticCurveTo(x + 3, y + 15, x - 11, y + 17); c.quadraticCurveTo(x - 3, y + 8, x - 9, y - 11); c.fill(); cont(); c.beginPath(); c.moveTo(x, y - 12); c.quadraticCurveTo(x, y - 19, x + 6, y - 20); cont('#157a4a', 4); }
function porta(x, y, ida, w, t) { const b = CH / S; for (let i = 0; i < 3; i++) { c.beginPath(); c.ellipse(x + i * 7 - 7, b - 100, 15, 92, 0, 0, TAU); cont(['#fffdf7', ida ? '#ffd21f' : '#1fa36b', INK][i], i === 2 ? 3 : 6); } if (ida) { c.save(); c.translate(x, b - 96); c.scale(.85, .85); asa(w, t); c.restore(); } }
// o que carrega a frutinha no voo, desenhado em volta de (0, 0)
function asa(w, t) {
  const z = calmo() ? 0 : Math.sin(t / 70);
  if (w === 1) { c.beginPath(); c.moveTo(-8, -10); c.lineTo(0, -34); c.lineTo(8, -10); cont(INK, 2.4); for (const [a, b, k] of [[-50, 0, '#ff7a2e'], [0, 50, '#ffd21f']]) { c.fillStyle = k; c.beginPath(); c.moveTo(4, -48); c.lineTo(a || b, -28); c.quadraticCurveTo((a || b) / 2, -32, 0, -28); c.closePath(); c.fill(); cont(); } }
  else if (w === 3) { c.save(); c.translate(-2, -34); c.fillStyle = '#1d6fc4'; c.beginPath(); c.moveTo(-14, 2); c.lineTo(-46, 12); c.lineTo(-16, 9); c.fill(); cont(); c.fillStyle = '#d6283b'; c.beginPath(); c.ellipse(0, 0, 20, 11, 0, 0, TAU); c.fill(); cont(); c.beginPath(); c.arc(19, -7, 9.5, 0, TAU); c.fill(); cont(); c.fillStyle = '#fff'; c.beginPath(); c.arc(21, -8, 4.5, 0, TAU); c.fill(); c.fillStyle = INK; c.beginPath(); c.arc(22, -8, 2, 0, TAU); c.fill(); c.beginPath(); c.moveTo(27, -11); c.quadraticCurveTo(39, -8, 30, 3); c.closePath(); c.fill(); c.fillStyle = '#ffcf2e'; c.beginPath(); c.moveTo(-9, -4); c.quadraticCurveTo(-24, -20 - z * 16, -34, -14 - z * 24); c.quadraticCurveTo(-10, -30 - z * 14, 9, -4); c.closePath(); c.fill(); cont(); c.restore(); }
  else if (w === 4) { c.beginPath(); c.moveTo(0, -44); c.lineTo(0, -54); cont(INK, 4); c.fillStyle = 'rgba(255,253,247,.8)'; c.beginPath(); c.ellipse(0, -56, 34, 5 + Math.abs(z) * 3, 0, 0, TAU); c.fill(); cont(INK, 2); c.save(); c.translate(0, -8); c.scale(24, 24); Arte.ROUPAS[2].d(c); c.restore(); }
  else { c.beginPath(); c.moveTo(6, -6); c.lineTo(0, -50); cont('#8a5a34', 4); for (let i = 0; i < 6; i++) { c.fillStyle = ['#d6283b', '#ffd21f', '#1fa36b', '#1d6fc4', '#ffd21f', '#d6283b'][i]; c.beginPath(); c.moveTo(0, -62); c.arc(0, -28, 36, Math.PI * (1.08 + i * .14), Math.PI * (1.08 + (i + 1) * .14)); c.closePath(); c.fill(); } c.beginPath(); c.arc(0, -28, 36, Math.PI * 1.08, Math.PI * 1.92); c.closePath(); cont(); }
}
// o portal que vira o mundo: dois anéis de néon e as setas de sobe e desce
function portal(x, t) {
  const b = CH / S, y = b - 104, p = calmo() ? 0 : t / 420; for (const [k, r, z] of [[INK, 100, 17], [NEON[1], 100, 9], [NEON[0], 82, 5]]) { c.beginPath(); c.ellipse(x, y, r * .42, r, 0, 0, TAU); cont(k, z); }
  c.fillStyle = 'rgba(60,20,130,.55)'; c.beginPath(); c.ellipse(x, y, 32, 79, 0, 0, TAU); c.fill();
  for (let i = 0; i < 6; i++) { const a = p + i * TAU / 6; c.fillStyle = NEON[i % 3]; c.beginPath(); c.arc(x + Math.cos(a) * 42, y + Math.sin(a) * 100, 6, 0, TAU); c.fill(); }
  for (const s of [-1, 1]) { c.beginPath(); c.moveTo(x + s * 11, y - s * 34); c.lineTo(x + s * 11, y + s * 30); c.moveTo(x + s * 11 - 9, y + s * 18); c.lineTo(x + s * 11, y + s * 32); c.lineTo(x + s * 11 + 9, y + s * 18); cont(INK, 10); cont('#fff', 5); }
}
// o corredor em que o toque troca o chão pelo teto
function corredor(q, x, y, t, bate) {
  const l = q.x2 - q.x, alto = y - q.teto; if (x > VW + 60 || x + l < -60) return; const g = c.createLinearGradient(0, alto, 0, y); g.addColorStop(0, '#3b1478'); g.addColorStop(.5, '#1a0a3c'); g.addColorStop(1, '#3b1478'); c.fillStyle = g; c.fillRect(x, alto, l, q.teto);
  c.lineWidth = 5; c.lineCap = c.lineJoin = 'round'; for (let i = 0; i < l; i += 80) { const m = x + i + 40; if (m < -30 || m > VW + 30) continue; const s = (i / 80) % 2 ? 1 : -1, z = y - q.teto / 2 + s * 14 + (calmo() ? 0 : s * bate * 8); c.strokeStyle = `rgba(255,255,255,${(.13 + bate * .16).toFixed(2)})`; c.beginPath(); c.moveTo(m - 13, z - s * 8); c.lineTo(m, z + s * 6); c.lineTo(m + 13, z - s * 8); c.stroke(); }
  c.fillStyle = '#2a1458'; c.fillRect(x - 8, alto - 46, l + 16, 46); c.fillStyle = '#48258a'; for (let i = 0; i < l; i += 40) c.fillRect(x + i + 3, alto - 40, 34, 26); c.fillStyle = NEON[1]; c.fillRect(x - 8, alto - 11, l + 16, 11); c.fillStyle = NEON[0]; c.fillRect(x, y, l, 11); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(x - 8, alto - 46, l + 16, 46);
  for (const [m, s] of [[x, 1], [x + l, -1]]) { c.fillStyle = '#2a1458'; c.fillRect(m - 9, alto, 18, 26); c.fillRect(m - 9, y - 8, 18, 8); c.beginPath(); c.moveTo(m - 9, alto + 26); c.lineTo(m + 9, alto + 26); cont(NEON[2], 4); }
}
// o jato que o chefão cospe: um redemoinho de vitamina
function jato(x, y, t) { c.save(); c.translate(x, y); c.fillStyle = 'rgba(255,122,217,.45)'; c.beginPath(); c.moveTo(0, -15); c.lineTo(46, -5); c.lineTo(46, 5); c.lineTo(0, 15); c.fill(); if (!calmo()) c.rotate(-t / 90); c.fillStyle = '#ff4f7b'; c.beginPath(); c.arc(0, 0, 18, 0, TAU); c.fill(); cont('#fff', 3.5); c.beginPath(); c.arc(0, 0, 10, .4, 4.6); cont('#ffe45e', 4); c.restore(); }
// O chefão do Mundo Avesso corre à frente da frutinha e já fica no lado (chão ou teto) por onde o próximo jato vai sair.
const FRENTE = 325; let chefX = 900, chefY = 1, soco = 0, mira = -1;
const saiu = e => (e.x - J.x) * (1 + F.JATO / J.v) < FRENTE - 14;
function chefao(f, b, t) {
  const l = f.corr.filter(q => q.chefe), fim = l[l.length - 1], q = J.x > fim.x - 420 ? fim : l.find(q => J.x > q.x - 420 && J.x < q.x2 + 60), venceu = q === fim && (J.ganhou || J.pim >= 5), tonto = t < arde || venceu, some = !q || q !== fim && J.x > q.x2 - 260;
  chefX += ((some ? VW + 120 : FRENTE) - chefX) * Math.min(1, dtq * (some ? 3 : 5)); if (chefX > VW + 100 || !q) return;
  const chega = e => (e.x - J.x) * (1 + F.JATO / J.v) - FRENTE, L = f.E.filter(e => (e.t === 'Q' || e.t === 'q') && e.x > J.x && e.x < q.x2);
  // só troca de lado bem depois de cuspir: quem foge do lado em que ele está nunca cai no jato que já vem vindo
  const e = L.find(e => chega(e) > -190), alvo = venceu || !e ? 1 : e.t === 'q' ? -1 : 1; if (e || J.x > q.x2 - 300) chefY = calmo() ? alvo : chefY + (alvo - chefY) * Math.min(1, dtq * 11);
  const p = L.find(e => !saiu(e)); if (p) { const falta = chega(p); if (falta < 70) soco = 1 - Math.max(0, falta) / 70; } soco *= Math.pow(.02, dtq);
  if (mira >= 0 && on && !J.morto && L.some(e => e.i === mira && saiu(e))) Som.toca('jato'); mira = p ? p.i : -1;
  const z = .66, x = X0() + chefX, y0 = b - q.h, y = y0 - q.teto * (1 - chefY) / 2, s = Math.abs(chefY) < .12 ? .12 : chefY;
  c.save(); c.translate(x, y); c.scale(z * (1 + soco * .14), z * s * (1 - soco * .12)); if (tonto) c.rotate(calmo() ? .2 : Math.sin(t / 60) * .22); c.fillStyle = 'rgba(94,242,230,.22)'; c.beginPath(); c.ellipse(0, -88, 78, 100, 0, 0, TAU); c.fill(); c.scale(-1, 1); liquid(c, 0, 0, t, tonto); c.restore();
}
function mola(x, y) { const b = CH / S;
  if (J && J.f.w === 3) { c.fillStyle = '#ffeccd'; c.beginPath(); c.roundRect(x - 8, b - 14, 16, 14, 4); c.fill(); cont(INK, 2.6); c.fillStyle = '#e2364a'; c.beginPath(); c.moveTo(x - 27, b - 11); c.quadraticCurveTo(x - 24, b - 32, x, b - 32); c.quadraticCurveTo(x + 24, b - 32, x + 27, b - 11); c.closePath(); c.fill(); cont(); c.fillStyle = '#fff'; for (const [a, q] of [[-12, -19], [2, -25], [14, -17]]) { c.beginPath(); c.arc(x + a, b + q, 3.6, 0, TAU); c.fill(); } return; } c.beginPath(); for (let i = 0; i < 5; i++) c.lineTo(x + (i % 2 ? 10 : -10), b - i * 3.4); cont('#5d5470', 3); for (let i = 0; i < 4; i++) { c.fillStyle = i % 2 ? '#fff6e6' : '#d6283b'; c.fillRect(x - 24 + i * 12, b - 22, 12, 9); } c.beginPath(); c.roundRect(x - 24, b - 22, 48, 9, 3); cont(); }
const viuF = e => J.fora.has(e.i);
const NOMES = { rua: 'Rua da Feira', telhado: 'Telhados', mercado: 'Mercado', deposito: 'Depósito', orla: 'Orla', duna: 'Dunas', gruta: 'Gruta', porto: 'Porto', ladeira: 'Ladeira', mirante: 'Mirante', casarao: 'Casarão', atelie: 'Ateliê', mata: 'Mata', copa: 'Copa', caverna: 'Caverna', palafita: 'Palafitas', arraial: 'Arraial', milharal: 'Milharal', parque: 'Parque', baloes: 'Balões', cozinha: 'Cozinha' };
function vizinhos(f) {                          // que lados de cada bloco ficam à mostra
  const S = new Set(), K = e => Math.round(e.x / C) + '|' + Math.round((e.y - e.h) / C); for (const e of f.E) if (e.t === 'T') S.add(K(e)); const tem = (e, a, b) => S.has(K({ x: e.x + a * C, y: e.y + b * C, h: e.h }));
  for (const e of f.E) if (e.t === 'T') e.viz = (tem(e, 0, 1) ? 1 : 0) | (tem(e, 1, 0) ? 2 : 0) | (tem(e, 0, -1) ? 4 : 0) | (tem(e, -1, 0) ? 8 : 0); f.viz = true;
}
function bloco(f, e, x, y) {
  if (!f.viz) vizinhos(f); const Pq = palco(f.partes[qualParte(e.x)].amb), L = Pq.L, v = e.viz, q = Math.round(e.x / C - .5), a = x - 20, z = y - 20; c.fillStyle = L.bl[0]; c.fillRect(a - .4, z - .4, 40.8, 40.8);
  if (L.neon) { c.fillStyle = luzN(Pq.h, 22); c.fillRect(a + 8, z + 8, 24, 24); const lin = () => { c.beginPath(); if (!(v & 1)) { c.moveTo(a, z); c.lineTo(a + 40, z); } if (!(v & 2)) { c.moveTo(a + 40, z); c.lineTo(a + 40, z + 40); } if (!(v & 4) && e.y - e.h > 30) { c.moveTo(a, z + 40); c.lineTo(a + 40, z + 40); } if (!(v & 8)) { c.moveTo(a, z); c.lineTo(a, z + 40); } }; lin(); luzTraco(Pq.a, 3); return; }
  c.fillStyle = L.bl[1]; c.fillRect(a, z + 18, 40, 3); c.fillRect(a, z + 37, 40, 3); c.fillRect(a + (q % 2 ? 10 : 28), z, 3, 18); c.fillRect(a + (q % 2 ? 28 : 10), z + 20, 3, 18);
  if (!(v & 1)) { c.fillStyle = L.topo; c.fillRect(a, z, 40, 9); } c.strokeStyle = INK; c.lineWidth = 3; c.lineCap = 'square'; c.beginPath(); if (!(v & 1)) { c.moveTo(a, z); c.lineTo(a + 40, z); } if (!(v & 2)) { c.moveTo(a + 40, z); c.lineTo(a + 40, z + 40); } if (!(v & 4) && e.y - e.h > 30) { c.moveTo(a, z + 40); c.lineTo(a + 40, z + 40); } if (!(v & 8)) { c.moveTo(a, z); c.lineTo(a, z + 40); } c.stroke(); c.lineCap = 'round';
}
function cordaD(e, x, y) { const h = e.t === 'z' ? 20 : 0; c.beginPath(); c.moveTo(x - 20.5, y - h); c.lineTo(x + 20.5, y - h + 20.5); cont(INK, 7); c.beginPath(); c.moveTo(x - 20.5, y - h); c.lineTo(x + 20.5, y - h + 20.5); cont('#ffd98a', 3.2); }
function canhao(x, t) { const b = CH / S; c.save(); c.translate(x, b - 26); c.rotate(-1.15); c.fillStyle = '#d6283b'; c.beginPath(); c.roundRect(-20, -21, 74, 42, 10); c.fill(); cont(INK, 3.5); c.fillStyle = '#ffd21f'; c.fillRect(38, -24, 13, 48); c.strokeRect(38, -24, 13, 48); c.fillStyle = '#fff6e6'; c.fillRect(6, -20, 9, 40); c.restore(); c.fillStyle = '#6b3b22'; c.beginPath(); c.arc(x - 6, b - 13, 14, 0, TAU); c.fill(); cont(INK, 3.5); c.fillStyle = '#ffd21f'; c.beginPath(); c.arc(x - 6, b - 13, 4.5, 0, TAU); c.fill(); }
function ouroD(x, y, t) { const p = calmo() ? 0 : t / 700; c.fillStyle = 'rgba(30,12,44,.45)'; c.beginPath(); c.arc(x, y, 35, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,225,110,.35)'; c.beginPath(); for (let i = 0; i < 16; i++) { const a = p + i * TAU / 16, q = i % 2 ? 19 : 32; c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q); } c.fill(); c.fillStyle = '#ffc91f'; c.beginPath(); c.arc(x, y, 17, 0, TAU); c.fill(); cont('#7a4c00', 3.4); c.fillStyle = '#fff0a8'; c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * TAU / 10, q = i % 2 ? 4.6 : 10.5; c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q); } c.fill(); }
function moeda(x, y, t) { const e = calmo() ? 1 : Math.abs(Math.cos(t / 260 + x)); c.fillStyle = '#ffd21f'; c.beginPath(); c.ellipse(x, y, 9.5 * Math.max(.25, e), 9.5, 0, 0, TAU); c.fill(); cont('#8a5a00', 2.2); }
function tabuaD(x, y, w, movel) { c.fillStyle = movel ? '#4fae5c' : ['#c98a4c', '#e9c27e', '#c9604a', '#8a6236', '#d9a04c'][w]; c.beginPath(); c.roundRect(x - 20.5, y, 41, movel ? 11 : 13, 2); c.fill(); c.beginPath(); c.moveTo(x - 20, y); c.lineTo(x + 20, y); cont(movel ? '#c9f0a8' : '#fff3d8', 3); c.beginPath(); c.moveTo(x - 20, y + 13); c.lineTo(x + 20, y + 13); cont(INK, 2); }
function pega(e, x, y, t, w) {
  const igual = e.t === 'o', n = igual ? J.n : (J.n + e.d) % 11, b = calmo() ? 0 : Math.sin(t / 240 + x) * 3;
  c.fillStyle = w === 0 ? (igual ? '#c9f5c4' : '#ffd0d0') : '#fffdf7'; c.beginPath(); c.arc(x, y + b, 21, 0, TAU); c.fill(); cont(w === 0 ? (igual ? '#157a4a' : '#c81e32') : INK, 3);
  Arte.fruta(c, n, x, y + b, n === 3 || n === 8 ? 12.5 : 14.5, 0, S * d, null); if (SV().op.numeros) num(n, x, y + b + 14);
}
function num(n, x, y) { c.font = '700 13px Atkinson,sans-serif'; c.textAlign = 'center'; c.lineWidth = 4; c.strokeStyle = INK; escreve(1, n + 1, x, y); c.fillStyle = '#fff'; escreve(0, n + 1, x, y); }
function portao(e, x) {
  const b = CH / S; c.fillStyle = '#5b3a78'; c.fillRect(x + 22, b - 176, 9, 176);
  for (const [y, n] of [[b - 128, e.cima], [b - 40, e.baixo]]) { c.fillStyle = '#fffdf7'; c.beginPath(); c.roundRect(x - 26, y - 34, 56, 68, 10); c.fill(); cont('#5b3a78', 4); const r = 11 + n * 1.35; Arte.fruta(c, n, x + 2, y + 4, r, 0, S * d, null); if (SV().op.numeros) num(n, x + 2, y + 28); }
  c.fillStyle = INK; c.beginPath(); c.roundRect(x - 50, b - 208, 104, 34, 8); c.fill(); c.fillStyle = '#ffd21f'; c.font = '800 23px Sansita,sans-serif'; c.textAlign = 'center'; escreve(0, e.maior ? 'MAIOR' : 'MENOR', x + 2, b - 183);
}
function liquid(g, x, b, t, dorme) {            // o vilão
  const z = dorme || calmo() ? 0 : Math.sin(t / 25) * 1.6; g.save(); g.translate(x + z, b); const L = (k, l) => { g.strokeStyle = k; g.lineWidth = l; g.lineJoin = g.lineCap = 'round'; g.stroke(); };
  g.fillStyle = '#c81e32'; g.beginPath(); g.moveTo(-44, 0); g.lineTo(-34, -46); g.lineTo(34, -46); g.lineTo(44, 0); g.closePath(); g.fill(); L(INK, 4);
  for (const [q, k] of [[-18, '#ffd21f'], [0, '#fffdf7'], [18, '#8fd8ff']]) { g.fillStyle = k; g.beginPath(); g.arc(q, -20, 6.5, 0, TAU); g.fill(); L(INK, 2.4); }
  g.fillStyle = 'rgba(214,240,248,.86)'; g.beginPath(); g.moveTo(-30, -46); g.lineTo(-44, -146); g.lineTo(44, -146); g.lineTo(30, -46); g.closePath(); g.fill();
  g.fillStyle = 'rgba(240,110,130,.9)'; g.beginPath(); g.moveTo(-30, -46); g.lineTo(-35, -82); for (let i = 0; i <= 6; i++) g.lineTo(-35 + i * 11.7, -82 + (dorme ? 0 : Math.sin(t / 60 + i * 1.4) * 4)); g.lineTo(30, -46); g.closePath(); g.fill();
  g.beginPath(); const a = dorme ? 0 : t / 30; g.moveTo(-18 * Math.cos(a), -56); g.lineTo(18 * Math.cos(a), -52); L('#6d7a88', 5);
  g.beginPath(); g.moveTo(-30, -46); g.lineTo(-44, -146); g.lineTo(44, -146); g.lineTo(30, -46); g.closePath(); L(INK, 4);
  g.beginPath(); g.moveTo(-42, -132); g.quadraticCurveTo(-72, -126, -60, -84); g.quadraticCurveTo(-54, -72, -36, -76); L(INK, 5);
  g.fillStyle = INK; g.beginPath(); g.roundRect(-48, -160, 96, 15, 5); g.fill(); g.beginPath(); g.roundRect(-14, -172, 28, 13, 4); g.fill();
  for (const s of [-1, 1]) { if (dorme) { g.beginPath(); g.moveTo(s * 17 - 8, -112); g.lineTo(s * 17 + 8, -112); L(INK, 4); continue; } g.fillStyle = '#fff'; g.beginPath(); g.arc(s * 17, -112, 12.5, 0, TAU); g.fill(); L(INK, 3); g.fillStyle = INK; g.beginPath(); g.arc(s * 17 + 4, -110, 5.4, 0, TAU); g.fill(); g.beginPath(); g.moveTo(s * 32, -134); g.lineTo(s * 5, -124); L(INK, 6); }
  g.fillStyle = INK; g.beginPath(); if (dorme) { g.ellipse(0, -90, 7, 5, 0, 0, TAU); g.fill(); } else { g.moveTo(-20, -96); g.quadraticCurveTo(0, -80, 20, -96); g.quadraticCurveTo(0, -66, -20, -96); g.fill(); g.fillStyle = '#fff'; g.beginPath(); for (const q of [-9, 0, 9]) { g.moveTo(q - 4, -89); g.lineTo(q, -81); g.lineTo(q + 4, -89); } g.fill(); }
  g.restore();
}

// ---------- quadro
const X0 = () => VW > 600 ? 170 : J && J.f.chefe ? 104 : 68;
function desenha(t) {
  c.setTransform(d, 0, 0, d, 0, 0); if (!J) { c.drawImage(fundo, 0, 0, W, H); return; } const f = J.f, w = f.w;
  // Mundo Avesso: a tela inteira vira em torno do meio, num terço de segundo. As regras não mudam.
  { const alvo = J.deCabeca() ? -1 : 1; lado = calmo() ? alvo : lado + Math.sign(alvo - lado) * Math.min(Math.abs(alvo - lado), dtq * 6.2); esc = Math.sin(lado * Math.PI / 2); if (Math.abs(esc) < .03) esc = esc < 0 ? -.03 : .03; }
  if (esc !== 1) { c.fillStyle = '#1b0b3a'; c.fillRect(0, 0, W, H); if (Math.abs(esc) < .99) { c.fillStyle = '#cdb8ff'; for (let i = 0; i < 40; i++) c.fillRect((i * 97) % W, (i * 173) % H, 2 + i % 2, 2 + i % 2); } c.translate(0, H / 2 * (1 - esc)); c.scale(1, esc); }
  { const v = lado < 0; if (v !== virado) { virado = v; $('fuga').classList.toggle('virado', v); } }   // avisos e botões vão para longe da pista
  const avesso = (1 - esc) / 2; c.drawImage(fundo, 0, 0, W, H);
  { const i = qualParte(J.x + 100); if (i !== iAmb) { ambDe = amb().amb; iAmb = i; ambMix = 0; } ambMix = Math.min(1, ambMix + dtq * 1.8); }
  const Pc = palco(amb().amb), Lg = Pc.L, Pa = ambMix < 1 && ambDe ? palco(ambDe) : null, dentro = (Lg.dentro ? ambMix : 0) + (Pa && Pa.L.dentro ? 1 - ambMix : 0);
  const parado = calmo(), tempo = J.x / 160, bate = parado ? 0 : Math.pow(1 - (((tempo % 1) + 1) % 1), 3) * (on && !J.morto && !parada ? 1 : 0);
  const cam = J.x - X0(), b = CH / S, avanco = ceuV, alvoCeu = f.dia ? 1 - Math.abs(((J.x / 9000) % 2) - 1) : J.passou ? .62 + .38 * Math.min(1, (J.x - f.marco) / (f.fim - f.marco)) : .42 * Math.max(0, J.x / Math.min(f.marco, f.fim));
  ceuV += (alvoCeu - ceuV) * (parado ? 1 : .05);
  const neon = !!f.neon;
  if (dentro < 1 && !neon) { // o sol desce e a lua sobe; no São João a noite termina em sol nascendo
    const noite = w === 4, u = Math.min(W, H) / 390, desce = q => H * (.17 + q * .5), sol = noite ? (avanco > .55 ? desce((1 - avanco) / .45) : 0) : avanco < .62 ? desce(avanco / .62) : 0, lua = noite ? (avanco < .5 ? desce(avanco * 2) : 0) : avanco > .5 ? desce((1 - avanco) * 2) : 0;
    if (sol) { c.fillStyle = 'rgba(255,240,170,.28)'; c.beginPath(); c.arc(W * .8, sol, 50 * u * (1 + bate * .08), 0, TAU); c.fill(); c.fillStyle = '#ffe27a'; c.beginPath(); c.arc(W * .8, sol, 33 * u, 0, TAU); c.fill(); }
    if (lua) { c.fillStyle = '#fff4d0'; c.beginPath(); c.arc(W * .27, lua, 25 * u, 0, TAU); c.fill(); c.fillStyle = 'rgba(190,170,190,.4)'; for (const [a, b2, q] of [[-8, -6, 5], [7, 5, 6], [5, -11, 3]]) { c.beginPath(); c.arc(W * .27 + a * u, lua + b2 * u, q * u, 0, TAU); c.fill(); } }
  }
  if (!parado && longe && peso < 2 && dentro < 1 && !neon) { const q = 900 * S, o = -(((cam * .1 * S) % q) + q) % q; for (let x = o; x < W; x += q) c.drawImage(longe, x, CH - 250 * S, q + .6, 260 * S); }
  if (!neon) { const [A, B, D] = Lg.ceu, q = avanco < .5 ? [A, B, avanco * 2] : [B, D, avanco * 2 - 1], g = c.createLinearGradient(0, 0, 0, CH); for (const n of [0, 1]) { const m = q[0][n].map((v, i) => v + (q[1][n][i] - v) * q[2]); g.addColorStop(n, `rgba(${m[0] | 0},${m[1] | 0},${m[2] | 0},${(m[3] * (parado ? .6 : 1)).toFixed(3)})`); } c.fillStyle = g; c.fillRect(0, 0, W, CH + 6 + baixa * S); }
  if (dentro < 1 && !neon) { const y0 = H < 480 ? 58 : 92, vao = 170, o = -(((cam * .16) % vao) + vao) % vao; c.lineWidth = 1.5; for (let x = o - vao; x < W + vao; x += vao) { const n0 = Math.round((x - o) / vao); c.strokeStyle = 'rgba(255,253,247,.6)'; c.beginPath(); c.moveTo(x, y0); c.quadraticCurveTo(x + vao / 2, y0 + 44, x + vao, y0); c.stroke(); for (let i = 0; i < 6; i++) { const q = (i + .5) / 6, bx = x + vao * q, by = y0 + 88 * q * (1 - q), g = parado ? 0 : Math.sin(t / 380 + i + n0) * .16 + bate * (i % 2 ? .3 : -.3); c.save(); c.translate(bx, by); c.rotate(g); c.fillStyle = ['#f7c325', '#e2566a', '#3fb383', '#5f93dc'][i % 4]; c.beginPath(); c.moveTo(-8, 0); c.lineTo(8, 0); c.lineTo(8, 21); c.lineTo(0, 13); c.lineTo(-8, 21); c.fill(); c.restore(); } } }
  let ty = 0; if (trem > 0 && !parado) ty = Math.sin(t / 14) * trem; c.translate(0, ty); c.scale(S, S);
  // A câmera acompanha a altura do chão e de onde a frutinha pisou por último, e nunca deixa ela sair por cima.
  const hb = F.piso(f.alt, J.x + 40); if (J.gira || J.onda) apoio = hb + 70; else if (J.chao) apoio = J.y; else if (J.y < apoio) apoio = J.y;
  { const alvo = Math.max(hb + Math.max(0, apoio - 15 - hb) * .55, J.y + 46 - (b - 84 / S)); camY += (alvo - camY) * Math.min(1, dtq * (J.y + 46 - camY > b - 84 / S ? 14 : 6)); camY = Math.max(camY, J.y + 26 - b + 66 / S); }
  if (zoom > 1.001) { c.translate(X0(), b); c.scale(zoom, zoom); c.translate(-X0(), -b); }
  { let m = 1e9; for (let i = Math.floor(cam / C); i < (cam + VW) / C; i++) m = Math.min(m, F.piso(f.alt, i * C)); const alvo = Math.max(0, camY - m); baixa += (alvo - baixa) * Math.min(1, dtq * 7); }   // o fundo encosta no chão mais baixo à vista
  if (!neon) c.fillStyle = Lg.buraco, c.fillRect(-20, b - 3 + baixa, VW + 40, (H + 40) / S - b);
  if (neon) fundoNeon(Pc, Pa, cam, b, t, bate); else for (const [P, q] of Pa ? [[Pa, 1], [Pc, ambMix]] : [[Pc, 1]]) {
    if (P.L.dentro) { const g = c.createLinearGradient(0, b - 420, 0, b); g.addColorStop(0, P.L.dentro[0]); g.addColorStop(1, P.L.dentro[1]); c.globalAlpha = q; c.fillStyle = g; c.fillRect(-20, -40, VW + 40, b + 40 + baixa); }
    const A = Cenarios.ALTURA, o = -(((cam * .32) % 600) + 600) % 600, h = A * (1 + bate * .014), desce = baixa; c.globalAlpha = q * (P.L.dentro ? 1 : .94);
    if (P.L.teto) { c.fillStyle = P.L.teto; c.fillRect(-20, -40, VW + 40, b - h + desce + 41); }
    if (P === Pa && !P.L.dentro) c.globalAlpha = 1 - ambMix; for (let x = o; x < VW; x += 600) c.drawImage(P.tile, x, b - h + desce, 600.6, h);
  } c.globalAlpha = 1;
  { const T = f.tuneis.find(q => J.x > q.x - 60 && J.x < q.x2 - 20 && J.y - F.R < q.h + q.teto - 20); fecha += ((T ? 1 : 0) - fecha) * Math.min(1, dtq * 7); if (fecha > .02) { c.fillStyle = `rgba(16,6,28,${(fecha * .42).toFixed(3)})`; c.fillRect(-20, -40, VW + 40, b + 60); } }
  if (avesso > .02) {                            // do outro lado é noite de néon: véu roxo, estrelas e faixas que pulsam com a música
    c.fillStyle = `rgba(38,10,96,${(avesso * .62).toFixed(3)})`; c.fillRect(-20, -40, VW + 40, (H + 80) / S); c.globalAlpha = avesso;
    c.fillStyle = '#fff'; for (let i = 0; i < 34; i++) { const x = (((i * 131 - cam * .07) % (VW + 20)) + VW + 20) % (VW + 20) - 10, q = parado ? 2 : 1.6 + Math.abs(Math.sin(t / 500 + i)) * 1.8; c.fillRect(x, (i * 67) % (b - 40), q, q); }
    for (let i = 0; i < 3; i++) { c.strokeStyle = NEON[i]; c.globalAlpha = avesso * (.16 + bate * .3); c.lineWidth = 3; c.beginPath(); for (let x = -20; x <= VW + 20; x += 24) c.lineTo(x, b * (.24 + i * .2) + Math.sin((x + cam * .5) / 90 + i * 2) * 26); c.stroke(); } c.globalAlpha = 1;
  }
  // o que flutua no ar de cada lugar
  if (!parado) for (let i = 0; i < 22; i++) { const z = .35 + (i % 5) * .16, x = ((((i * 137 - cam * z * .6 + Math.sin(t / 900 + i) * 14) % (VW + 40)) + VW + 40) % (VW + 40)) - 20, dir = w === 1 || w === 3 || w === 4 ? -1 : 1, y = ((((i * 83 + dir * t * (.012 + z * .02)) % (b - 20)) + b - 20) % (b - 20)); c.globalAlpha = w === 3 || w === 4 ? .35 + .45 * Math.abs(Math.sin(t / 420 + i * 2)) : .55; c.fillStyle = Lg.ar[i % Lg.ar.length]; c.beginPath(); if ((w === 2 || w === 0) && !Lg.dentro) { c.save(); c.translate(x, y); c.rotate(t / 500 + i); c.fillRect(-3, -2 * z - 1, 6, 3 + z * 2); c.restore(); } else { c.arc(x, y, 1.2 + z * 2.2, 0, TAU); c.fill(); } } c.globalAlpha = 1;
  if (J.emb > 0 && !parado) { c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2.5; c.beginPath(); for (let i = 0; i < 9; i++) { const x = VW - ((t * .9 + i * 211) % (VW + 200)), y = 40 + (i * 97) % (b - 80); c.moveTo(x, y); c.lineTo(x + 70 + i * 6, y); } c.stroke(); }
  // chão: pedaços com a mesma cara e a mesma inclinação. Daqui para baixo, tudo sobe e desce com a câmera.
  c.translate(0, camY); const i0 = Math.floor(cam / C) - 1, i1 = i0 + Math.ceil(VW / C) + 3, fundoY = (H + 40) / S - camY, alt = f.alt, alti = i => alt[Math.max(0, Math.min(alt.length - 1, i))], cheio = i => i < 0 || !!f.chao[i];
  for (let i = i0; i < i1;) {
    const ip = qualParte(Math.max(0, i) * C), P = palco(f.partes[ip].amb), L = P.L, tem = cheio(i), inc = alti(i + 1) - alti(i), limite = f.partes[ip + 1] ? f.partes[ip + 1].x / C : 1e9; let j = i + 1;
    while (j < i1 && j < limite && cheio(j) === tem && alti(j + 1) - alti(j) === inc) j++;
    const x = i * C - cam, l = (j - i) * C, y1 = b - alti(i), y2 = b - alti(j);
    if (!tem) { c.fillStyle = L.buraco; c.fillRect(x - 1, y1 + (L.agua ? 14 : 0), l + 2, fundoY - y1); if (!L.agua) { c.fillStyle = 'rgba(255,255,255,.1)'; for (const [a, h] of [[0, 9], [9, 5]]) { c.fillRect(x + a, y1, h, fundoY - y1); c.fillRect(x + l - a - h, y1, h, fundoY - y1); } c.strokeStyle = 'rgba(255,255,255,.28)'; c.lineWidth = 3; c.beginPath(); for (let q = 0; q < l / 40; q++) { const m = x + q * 40 + 20, v = y1 + 30 + (parado ? 0 : (t / 14) % 26); c.moveTo(m - 8, v); c.lineTo(m, v + 8); c.lineTo(m + 8, v); } c.stroke(); } if (L.agua) { c.strokeStyle = 'rgba(255,255,255,.65)'; c.lineWidth = 2.4; c.save(); c.beginPath(); c.rect(x, y1 - 10, l, 60); c.clip(); for (let q = x - 30 - ((parado ? 0 : t / 30) % 30); q < x + l + 30; q += 30) { c.beginPath(); c.arc(q, y1 + 10, 15, .4, Math.PI - .4); c.stroke(); } c.restore(); } i = j; continue; }
    if (inc) { c.fillStyle = L.chao; c.beginPath(); c.moveTo(x - .5, y1); c.lineTo(x + l + .5, y2); c.lineTo(x + l + .5, fundoY); c.lineTo(x - .5, fundoY); c.fill(); c.strokeStyle = L.escuro; c.lineWidth = 5; c.beginPath(); for (let q = 1; q < 4; q++) { c.moveTo(x + 4, y1 + 26 + q * 34); c.lineTo(x + l - 4, y2 + 26 + q * 34); } c.stroke(); }
    else { c.save(); c.translate(-cam, y1); c.scale(1 / P.ex, 1 / P.ex); c.fillStyle = P.tinta; c.fillRect(i * C * P.ex, 0, l * P.ex, (fundoY - y1) * P.ex); c.restore(); }
    c.fillStyle = avesso > .5 ? NEON[0] : L.topo; c.beginPath(); c.moveTo(x, y1); c.lineTo(x + l, y2); c.lineTo(x + l, y2 + 11); c.lineTo(x, y1 + 11); c.fill();
    if (L.neon) { c.fillStyle = luzN(P.a, 60, .2 + bate * .2); c.beginPath(); c.moveTo(x, y1 - 9); c.lineTo(x + l, y2 - 9); c.lineTo(x + l, y2 + 20); c.lineTo(x, y1 + 20); c.fill(); }
    for (let q = Math.max(0, i); q < j; q++) {
      const qx = q * C - cam, dist = J.x / C - q, forte = q % 4 === 0, aceso = dist >= 0 && dist < 5 && !J.morto ? 1 - dist / 5 : 0, y = b - alti(q);
      // a partitura: barras que acendem quando a música passa por elas
      const h = inc ? 0 : forca(q) * 40; if (h) { c.fillStyle = aceso ? L.luz : L.escuro; c.globalAlpha = aceso ? .35 + aceso * .65 : .8; const e = aceso * 10 * (parado ? 0 : 1); c.beginPath(); c.roundRect(qx + 9, y + 64 - h - e, 22, h + e, 5); c.fill(); c.globalAlpha = 1; }
      if (forte) { c.fillStyle = aceso ? '#fff' : L.luz; c.globalAlpha = aceso ? 1 : .8; c.beginPath(); c.roundRect(qx - 15, y + 2, 30, 7, 3.5); c.fill(); c.globalAlpha = 1;
        // o anel fecha em cima da marca na hora de pular (nos dois primeiros lugares, até a pessoa pegar o jeito)
        if (w < 2 && !f.dia && dist < 0 && dist > -7 && J.y - alti(q) < 60 && saltos(f).has(q)) { const z = -dist / 7; c.globalAlpha = 1 - z * .7; c.beginPath(); c.ellipse(qx, y + 5, 17 + z * 44, 6 + z * 15, 0, 0, TAU); cont('#fff', 4); c.globalAlpha = 1; } }
    }
    if (bate > .02 && !inc) { c.fillStyle = `rgba(255,255,255,${(bate * .22).toFixed(3)})`; c.fillRect(x, y1, l, 11); }
    c.strokeStyle = INK; c.lineWidth = 3; c.lineCap = 'butt'; c.beginPath(); if (!cheio(i - 1)) c.moveTo(x, fundoY), c.lineTo(x, y1); else c.moveTo(x, y1); c.lineTo(x + l, y2); if (!cheio(j)) c.lineTo(x + l, fundoY); c.stroke(); i = j;
  }
  // túneis: a parede do fundo, com lâmpadas que piscam na batida
  for (const T of f.tuneis) { const x = T.x - cam, l = T.x2 - T.x, y = b - T.h; if (x > VW + 40 || x + l < -40) continue; const g = c.createLinearGradient(0, y - T.teto, 0, y); g.addColorStop(0, '#120a20'); g.addColorStop(1, '#3a2750'); c.fillStyle = g; c.fillRect(x, y - T.teto, l, T.teto); c.fillStyle = 'rgba(255,255,255,.05)'; for (let q = 0; q < l; q += 80) c.fillRect(x + q + 8, y - T.teto, 6, T.teto); for (let q = 80; q < l - 20; q += 160) { c.fillStyle = `rgba(255,214,120,${(.16 + bate * .2).toFixed(2)})`; c.beginPath(); c.arc(x + q, y - T.teto + 12, 34, 0, TAU); c.fill(); c.fillStyle = '#ffe9a8'; c.beginPath(); c.arc(x + q, y - T.teto + 8, 7, 0, TAU); c.fill(); } }
  for (const q of f.corr) (q.onda ? zigueN : corredor)(q, q.x - cam, b - q.h, t, bate);
  if (neon) for (const q of f.rapidos) for (let x = Math.max(q.x, cam - 80 - (cam - q.x) % 120); x < Math.min(q.x2, cam + VW + 60); x += 120) { const y = b - F.piso(alt, x + 40) - 8, m = x - cam + (parado ? 0 : (t / 5) % 120); if (!J.temChao(x + 40)) continue; c.globalAlpha = .8; for (const z of [0, 16]) { c.beginPath(); c.moveTo(m + z, y - 12); c.lineTo(m + z + 11, y - 4); c.lineTo(m + z, y + 4); c.strokeStyle = luzN(50, 66); c.lineWidth = 4; c.stroke(); } c.globalAlpha = 1; }
  // a entrada de cada cenário novo, com o nome na placa
  f.partes.forEach((P, i) => { if (!i || neon) return; const x = P.x - cam, l = 150; if (x < -l - 20 || x > VW + 40) return; const y = b - F.piso(alt, P.x), L = palco(P.amb).L, y2 = b - F.piso(alt, P.x + l); c.fillStyle = L.escuro; c.fillRect(x - 6, y - 190, 13, 190); c.fillRect(x + l - 6, y - 190, 13, y2 - y + 190); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(x - 6, y - 190, 13, 190); c.strokeRect(x + l - 6, y - 190, 13, y2 - y + 190); c.fillStyle = L.topo; c.beginPath(); c.roundRect(x - 18, y - 232, l + 37, 48, 10); c.fill(); cont(INK, 4); c.fillStyle = INK; c.textAlign = 'center'; c.font = '800 25px Sansita,sans-serif'; escreve(0, NOMES[P.amb], x + l / 2, y - 199, l + 20); });
  // aviso do que vem rolando
  for (const e of f.E) { if (e.x > cam + VW + 460) break; if (e.t !== 'R' && e.t !== 'B' || viuF(e)) continue; const q = F.lugar(e, J.x, J.v), x = q[0] - cam; if (x > VW - 10 && x < VW + 190) { const y = b - q[1]; c.fillStyle = '#ffd21f'; c.beginPath(); c.moveTo(VW - 8, y); c.lineTo(VW - 34, y - 19); c.lineTo(VW - 34, y + 19); c.closePath(); c.fill(); cont(INK, 3.5); } }
  // até onde a pessoa já chegou
  { const m = f.dia ? 0 : melhorDe(k); if (m && m < 100) { const x = f.fim * m / 100 - cam; if (x > -60 && x < VW + 60) { c.setLineDash([7, 7]); c.beginPath(); const b = CH / S - F.piso(alt, x + cam); c.moveTo(x, b); c.lineTo(x, b - 190); cont('rgba(255,253,247,.9)', 3); c.setLineDash([]); c.font = '700 15px Atkinson,sans-serif'; c.textAlign = 'center'; const l = c.measureText('Seu melhor').width + 18; c.fillStyle = INK; c.beginPath(); c.roundRect(x - l / 2, b - 214, l, 25, 8); c.fill(); c.fillStyle = '#ffd21f'; escreve(0, 'Seu melhor', x, b - 196); } } }
  // marco e chegada
  if (f.salvos) f.salvos.forEach((x, i) => { if (x > cam - 60 && x < cam + VW + 60) bandeira(x - cam, b - F.piso(alt, x), J.ns > i); });
  if (treino) for (const p of pontos) if (p.x > cam - 60 && p.x < cam + VW + 60) bandeira(p.x - cam, b - F.piso(alt, p.x), true);
  bandeira(f.marco - cam, b - F.piso(alt, f.marco), J.passou); chegada(f, f.fim - cam, b - F.piso(alt, f.fim), t);
  const viu = J.fora;
  for (const e of f.E) { if (e.x < cam - 60) continue; if (e.x > cam + VW + 90) break; if (viu.has(e.i)) continue; const [ex, ey] = F.lugar(e, J.x, J.v), x = ex - cam, y = b - ey + e.h;
    if (e.t === 'T') { bloco(f, e, x, b - ey); continue; } c.translate(0, -e.h);
    switch (e.t) { case 'O': anelN(x, y, t, bate); break; case 'S': laminaN(x, y, t); break; case 'U': case 'u': portaN(x, e.t === 'U', b, t); break; case '#': (neon ? caixaN : caixa)(x, y, w); break; case '^': (neon ? espinhoN : espinho)(x, y, w, t, e.corr); break; case 'v': c.save(); c.translate(x, y); c.scale(1, -1); (neon ? espinhoN : espinho)(0, 0, w, t, 1); c.restore(); break; case 'W': portal(x, t); break; case 'Q': case 'q': if (saiu(e)) jato(x, y, t); break; case 'I': case 'J': break; case '-': if (neon) { c.beginPath(); c.moveTo(x - 20, y - 18); c.lineTo(x + 20, y - 18); luzTraco(hN() + 60, 5); } else tabuaD(x, y - 20, w); break; case 'm': tabuaD(x, y - 8, w, 1); break; case 'M': mola(x, y); break; case 'B': bicho(x, y - 1, t); break; case 'R': rolante(x, y, t, w); break; case 'P': if (ey - e.h > -30) piranha(x, y, F.lugar(e, J.x + 3, J.v)[1] > ey); break; case 'V': pipa(x, y, t); break; case 'F': f.chefe ? gelo(x, y, ey - e.h > 60) : coco(x, y, ey - e.h > 60); break; case 'p': pimenta(x, y, t); break; case 'A': case 'Z': porta(x, y, e.t === 'A', w, t); break; case 'c': moeda(x, y, t); break; case 'o': case 'x': pega(e, x, y, t, w); break; case 'G': portao(e, x); break; case 'z': case 'y': cordaD(e, x, y); break; case 'K': canhao(x, t); break; case 'D': ouroD(x, y, t); break; } c.translate(0, e.h); }
  // vilão
  if (f.avesso && f.chefe) chefao(f, b, t);
  const tonto = t < arde, perto = J.ganhou ? (f.chefe && !f.avesso ? X0() - 70 : -200) : tonto ? -30 : J.n <= 0 && !(f.avesso && f.chefe) ? X0() - 88 : f.chefe && !f.avesso ? X0() - 100 - Math.min(5, J.n) * 13 : -120; liq += (perto - liq) * .06; if (liq > -95) liquid(c, liq, b - F.piso(alt, J.x + liq - X0()), t, J.ganhou || tonto);
  for (const p of ardidas) { const q = 1 - p.v; pimenta(X0() + ((f.avesso ? X0() + chefX : liq) - X0()) * q, b - hb - 90 - Math.sin(q * Math.PI) * 70, t); }
  // frutinha
  if (rasto.length > 1 && !(J.emb > 0) && Premios.usa()) Premios.rastro(c, Premios.usa(), rasto, cam, b, t);
  else if (rasto.length > 1) { const faixas = J.emb > 0 ? ['#ff5a7a', '#ffd21f', '#3fd6b0'] : [COR[J.n]], l = J.emb > 0 ? 9 : 13; c.lineCap = 'round'; faixas.forEach((k, q) => { c.strokeStyle = k; for (let i = 1; i < rasto.length; i++) { const A = rasto[i - 1], B = rasto[i], o = (q - (faixas.length - 1) / 2) * l; if (B.x - A.x > 60) continue; c.globalAlpha = B.v * (J.emb > 0 || J.onda ? .85 : .4); c.lineWidth = l * (.3 + B.v * .8); c.beginPath(); c.moveTo(A.x - cam, b - A.y + o); c.lineTo(B.x - cam, b - B.y + o); c.stroke(); } }); c.globalAlpha = 1; }
  for (const p of aneis) { const abre = p.r + Math.max(0, 1 - p.v) * p.f; c.globalAlpha = Math.min(1, p.v); c.strokeStyle = p.k; c.lineWidth = 5 * p.v + 1; c.beginPath(); c.ellipse(p.x - cam, b - p.y, abre, abre * p.e, 0, 0, TAU); c.stroke(); } c.globalAlpha = 1;
  if (!J.morto && !(J.inv > 0 && J.batidas && Math.floor(t / 70) % 2 && !parado)) {
    { const alvo = J.gira && J.cima ? -1 : 1; gira = parado ? alvo : gira + (alvo - gira) * Math.min(1, dtq * 16); }
    const r = 17.5 + J.n * .5, px = X0(), py = b - J.y - ((r - F.R) - 1) * gira;
    { if (J.temChao(J.x) && !J.gira) { const a = Math.max(.25, 1 - (J.y - F.R - F.piso(alt, J.x)) / 220); c.fillStyle = `rgba(20,8,30,${(.28 * a).toFixed(2)})`; c.beginPath(); c.ellipse(px, b + 3 - F.piso(alt, J.x), r * a, 4.5 * a, 0, 0, TAU); c.fill(); } }
    if (J.emb > 0) { c.fillStyle = 'rgba(255,210,31,.55)'; c.beginPath(); c.arc(px, py, r + 8 + bate * 5, 0, TAU); c.fill(); cont('#fff', 2.5); }
    c.save(); c.translate(px, py); const e = parado ? 0 : J.chao ? amassa - bate * .05 : Math.max(-.2, Math.min(.2, J.vy / 4200)); if (J.gira || gira < .98) c.scale(1, Math.abs(gira) < .1 ? .1 : gira); c.translate(0, J.chao ? r * e * -1 : 0); c.scale(1 - e, 1 + e); if (J.voo) asa(w, t); if (J.onda) { c.rotate(J.preso ? -.78 : .78); c.fillStyle = 'rgba(94,242,230,.28)'; c.beginPath(); c.moveTo(r * 2, 0); c.lineTo(-r * 1.3, -r * 1.35); c.lineTo(-r * .7, 0); c.lineTo(-r * 1.3, r * 1.35); c.closePath(); c.fill(); luzTraco(175, 3); } else if (vira && !J.voo) c.rotate(vira); else if (J.chao && !J.voo) c.rotate(Math.atan((F.piso(alt, J.x - 8) - F.piso(alt, J.x + 8)) / 16) * (J.y - F.R - F.piso(alt, J.x) < 4 ? .8 : 0) + (J.corda ? .42 : 0)); else if (!parado && !J.chao && !J.onda) c.rotate(Math.max(-.22, Math.min(.3, -J.vy / 3200)));
    Arte.veste(c, SV().roupa, r, parado ? 0 : t, true); Arte.fruta(c, J.n, 0, 0, r, 0, S * d, { x: .9, y: J.vy > 100 ? -.5 : J.vy < -200 ? .5 : 0, humor: J.n <= 0 ? 'medo' : 'alegre' }); if (!(J.voo && w === 4)) Arte.veste(c, SV().roupa, r, t);
    c.restore(); if (J.chao) { c.fillStyle = INK; const q = giro; for (const s of [0, Math.PI]) { c.beginPath(); c.ellipse(px + Math.cos(q + s) * 8, b - J.y + (F.R + 1 - Math.max(0, Math.sin(q + s)) * 6) * (J.gira && J.cima ? -1 : 1), 6, 3.4, 0, 0, TAU); c.fill(); } }
  }
  if (noRitmo > 1 && !J.morto) { const x = X0(), y = b - J.y - 46 - J.n, z = Math.min(1.35, 1 + noRitmo * .02) + bate * .12; c.save(); c.translate(x, y); c.scale(z, z); c.font = '800 19px Sansita,sans-serif'; c.textAlign = 'center'; c.lineWidth = 5; c.lineJoin = 'round'; c.strokeStyle = INK; escreve(1, '♪ ' + noRitmo, 0, 0); c.fillStyle = noRitmo >= 8 ? '#ffd21f' : '#fff'; escreve(0, '♪ ' + noRitmo, 0, 0); c.restore(); }
  for (const p of part) { c.globalAlpha = Math.min(1, p.v * 2.5); c.fillStyle = p.k; c.beginPath(); c.arc(p.x - cam, b - p.y, p.r, 0, TAU); c.fill(); } c.globalAlpha = 1;
  c.textAlign = 'center'; c.lineJoin = 'round'; for (const p of txt) { c.globalAlpha = Math.min(1, p.v * 2.5); c.font = `800 ${p.s}px Sansita,sans-serif`; c.lineWidth = 6; c.strokeStyle = '#fffdf7'; const m = c.measureText(p.t).width / 2 + 8, x = Math.max(m, Math.min(VW - m, p.x - cam)); escreve(1, p.t, x, b - p.y); c.fillStyle = p.k; escreve(0, p.t, x, b - p.y); } c.globalAlpha = 1;
}
function bandeira(x, b, ok) { if (x < -40 || x > VW + 40) return; c.beginPath(); c.moveTo(x, b); c.lineTo(x, b - 92); cont(INK, 5); c.fillStyle = ok ? '#1fa36b' : '#fffdf7'; c.beginPath(); c.moveTo(x, b - 92); c.lineTo(x + 46, b - 78); c.lineTo(x, b - 62); c.closePath(); c.fill(); cont(); }
function chegada(f, x, b, t) {
  if (x < -120 || x > VW + 160) return;
  if (f.chefe) { c.fillStyle = '#fffdf7'; c.beginPath(); c.roundRect(x + 10, b - 150, 74, 96, 10); c.fill(); cont(INK, 4); c.fillStyle = INK; for (const y of [-124, -98]) { c.beginPath(); c.arc(x + 47, b + y, 6.5, 0, TAU); c.fill(); } c.beginPath(); c.moveTo(x + 47, b - 54); c.lineTo(x + 47, b); cont('#8a7a95', 9); if (!J.ganhou) { c.fillStyle = '#c81e32'; c.beginPath(); c.roundRect(x - 22, b - 134, 38, 46, 8); c.fill(); cont(INK, 4); c.beginPath(); c.moveTo(x - 22, b - 111); c.quadraticCurveTo(x - 90, b - 100, x - 70, b - 14); c.quadraticCurveTo(x - 160, b - 6, x - 700, b - 7); cont(INK, 6); } return; }
  c.fillStyle = '#8a5a34'; c.fillRect(x - 4, b - 150, 8, 150); c.fillRect(x + 92, b - 150, 8, 150); for (let i = 0; i < 5; i++) { c.fillStyle = i % 2 ? '#fff6e6' : '#d6283b'; c.fillRect(x - 12 + i * 24, b - 172, 24.5, 30); c.beginPath(); c.arc(x + i * 24, b - 142, 12, 0, Math.PI); c.fill(); }
}
function solta(x, y, k, q, f) { if (calmo()) q = Math.min(4, q); for (let i = 0; i < q && part.length < 150; i++) { const a = Math.random() * TAU, v = (f || 170) * (.3 + Math.random()); part.push({ x, y, vx: Math.cos(a) * v + J.f.v * .5, vy: Math.sin(a) * v + 90, r: 2 + Math.random() * 3.5, v: .4 + Math.random() * .35, k: Array.isArray(k) ? k[i % k.length] : k }); } }
function fala(t, k, s, mais) { txt = txt.filter(p => p.v < .5 && p.t !== t); txt.push({ t, x: J.x + 40, y: J.y + 60 + (mais || 0), v: .95, k: k || '#c81e32', s: s || 24 }); }
const vibra = m => { if (SV().op.vibra && navigator.vibrate) try { navigator.vibrate(m); } catch (e) {} };

// ---------- dicas que param a corrida até o toque
const DICAS = [[0, 'o', 150, 'Toque para pular. Pegue a fruta igual a você e cresça!'], [0, '#', 130, 'Segure o dedo para pular mais alto. No ar, toque de novo para o pulo duplo.'], [0, ' ', 90, ''], [2, 'x', 260, 'Fruta diferente faz você encolher. Pegue só a igual!'], [3, 'G', 330, 'O portão faz uma pergunta. Suba na tábua ou vá por baixo?'], [4, 'M', 190, 'Este toldo joga você lá no alto.'], [5, 'B', 210, 'O espremedor é bravo, mas dá para cair em cima dele.'], [10, 'F', 300, 'A sombra mostra onde o coco vai cair. Pule por cima.'], [30, 'P', 260, 'A piranha pula do buraco. Passe por cima bem na hora.'], [40, 'R', 300, 'Barril não dá para pisar. Pule!'], [9, 'p', 230, 'Pegue a pimenta! Ela arde no Liquidificador.'], [14, 'A', 130, 'Hora de voar! Segure o dedo para subir e solte para descer.'], [1, '#', 190, 'O chão toca a música! Pule quando a frutinha pisar na marca clara: você cai na próxima batida.'], [0, 'D', 260, 'Moeda de ouro! Cada fase esconde três. Termine a fase para guardar as que achou.'], [1, 'T', 200, 'Suba a escadaria: um pulo para cada degrau.'], [6, 'K', 260, 'Entre no canhão! Lá em cima dá para usar o pulo duplo.'], [8, 'z', 150, 'Tirolesa! É só descer. Dá para pular dela também.'], [1, '^', 100, 'Vários obstáculos seguidos! Deixe o dedo apertado e a frutinha pula de novo assim que pousa.'],
  [50, 'W', 190, 'Portal! O mundo vai virar de ponta-cabeça. Você joga do mesmo jeito: toque para pular.'], [50, 'I', 170, 'Aqui cada toque troca o chão pelo teto. Toque para subir, toque de novo para descer!'],
  [59, 'Q', 420, 'O Liquidificador está na sua frente! Olhe de que lado ele fica, no chão ou no teto, e fuja para o outro.'],
  [60, 'O', 210, 'Anel de laranja! Pule o buraco e toque de novo quando a frutinha passar por dentro do anel.'], [60, 'U', 150, 'Zigue-zague! Segure o dedo para subir em linha reta e solte para descer.']];
// a dica de segurar o dedo só aparece onde segurar de fato passa por pelo menos dois perigos
function segurarPassa() { if (J.gira || J.f.corr.some(q => q.x < J.x + 560 && q.x2 > J.x)) return false; const s = J.copia(), ate = J.x + 520, b = J.batidas; s.aperta(); while (s.x < ate && !s.morto && !s.ganhou) s.passo(); return !s.morto && s.batidas === b && J.f.E.filter(e => '^#'.includes(e.t) && e.x > J.x && e.x < ate - 40 && e.y - e.h < 90).length > 1; }
function checaDica() { const D = fug().dicas; for (let i = 0; i < DICAS.length; i++) { const [q, t, dist, s] = DICAS[i]; if (D[i] || !s || k < q || !J.chao || (i === 17 && !J.auto) || (k >= F.TOTAL && i > 11 && i < 17 && i !== 15)) continue; const e = J.f.E.find(e => e.t === t && e.x > J.x + 40 && !J.fora.has(e.i)); if (e && J.x > e.x - dist && J.x < e.x - 40 && (i !== 17 || segurarPassa())) { D[i] = 1; JF.grava(); parada = 1; Som.silencia(true); const a = $('avisoF'); a.textContent = s; const m = document.createElement('small'); m.textContent = 'Toque para continuar'; a.append(m); a.hidden = false; return true; } } return false; }

// ---------- laço
const recorde = () => { const f = ms(); return f.pct || (f.pct = {}); }, melhorDe = n => (ms().est[n] || 0) > 0 ? 100 : recorde()[n] || 0, porcento = () => Math.min(99, Math.floor(J.x / J.f.fim * 100));
function musicaSegue(vel) { Som.guia(J.x, vel, J.emb > 0 || noRitmo >= 8 ? 3 : noRitmo >= 3 || J.f.chefe && J.passou ? 2 : J.passou || J.x > J.f.fim * .12 || J.f.dia ? 1 : 0, J.voo, J.n <= 0); }
function renasce(t) {
  morreEm = 0; if (Pausa.tenta(() => { on = !!J && !$('fuga').hidden; if (on) Som.retoma(); })) on = false;
  if (treino) { const u = pontos[pontos.length - 1]; if (pontos.length > 1 && J.x < u.x + 260) pontos.pop(); const q = J.tentativas; J = pontos[pontos.length - 1].copia(); J.tentativas = q + 1; J.inv = .8; J.buf = 0; J.preso = false; J.podeAuto = false; J.n = Math.max(J.n, J.n0); }
  else J.deNovo(); liq = -120; rasto = []; aneis = []; vira = 0; noRitmo = 0; txt = []; congela = 0; if (on) Som.retoma(); barra(); if (quedas >= 3 && quedas < 6 && !treino) $('bTreino').hidden = false; if (quedas >= 6 && !treino) { $('bPula').hidden = false; $('bTreino').hidden = true; } if (quedas >= 4 && niv() > 0 && !treino) { $('bAlivia').firstChild.textContent = 'Jogar no ' + F.NIVEIS[niv() - 1].nome; $('bAlivia').hidden = false; }
  passouMelhor = J.x > J.f.fim * melhorDe(k) / 100; ceuV = J.passou ? .62 : 0; apoio = J.y; camY = F.piso(J.f.alt, J.x); iAmb = qualParte(J.x + 100); ambMix = 1; fecha = 0; lado = J.deCabeca() ? -1 : 1; gira = 1;
  if (treino) txt.push({ t: 'Treino', x: J.x + 90, y: J.y + 107, v: 1.2, k: '#0b6b6b', s: 24 }); else if (chegou) { txt.push({ t: 'Tentativa ' + J.tentativas, x: J.x + 90, y: J.y + 135, v: 1.7, k: INK, s: 24 }, { t: chegou, x: J.x + 90, y: J.y + 107, v: 1.7, k: '#b34700', s: 20 }); }
}
// Aparelho lento: baixa a nitidez um degrau. Se não ficou mais rápido (economia de bateria a 30 quadros), volta ao que era e não mexe mais.
function balanca() {
  const m = soma / medidos; soma = medidos = 0;
  if (antesDe) { if (m > antesDe * .88) { peso--; pesoFixo = true; Som.leve(false); mede(); return; } antesDe = 0; }
  if (m > .023 && peso < 2) { antesDe = m; peso++; mede(); } Som.leve(peso > 0);
}
// no treino, guarda um ponto a cada pedaço vencido, em chão firme e sem perigo logo à frente
function marcaTreino() {
  const u = pontos[pontos.length - 1]; if (J.x < u.x + 520 || !J.chao || J.voo || J.gira || J.onda || J.inv > 0 || J.morto || J.ganhou || J.preso) return; const i = Math.floor(J.x / C); for (let z = -1; z < 4; z++) if (!J.f.chao[i + z]) return;
  if (J.f.E.some(e => !'coODpIUW'.includes(e.t) && e.x > J.x - 30 && e.x < J.x + 150)) return; const q = J.copia(); q.ev = []; pontos.push(q); fala('Ponto do treino', '#0b6b6b', 20); Som.toca('chega');
}
function quadro(t) {
  requestAnimationFrame(quadro); let dt = Math.min(.05, (t - ant) / 1000 || 0); ant = t; if (!J || $('fuga').hidden || !W) return;
  if (on && !parada && dt > 0 && !pesoFixo) { soma += dt; if (++medidos >= 90) balanca(); }
  if (on && !parada) Pausa.soma(dt); dtq = dt; const vel = F.andamento(J.f, J.x, J.emb > 0 && !J.voo) * (J.f.dia && niv() === 0 ? .8 : 1);
  if (on && !parada) {
    if (morreEm) { if (t > morreEm) renasce(t); }
    else if (t < congela) { /* a batida para o mundo por um instante */ }
    else { sobra += dt * vel; let n = 0; while (sobra >= F.DT && n++ < 12 && !parada) { J.passo(); sobra -= F.DT; if (treino) marcaTreino(); if (J.ev.length) eventos(t); if (checaDica()) { sobra = 0; break; } } if (n > 12) sobra = 0; if (!J.morto && !J.ganhou && !parada) musicaSegue(J.v * vel); }
    if (fimEm && t > fimEm) { fimEm = 0; J.f.dia ? fimDia() : treino ? fimTreino() : resultado(); Pausa.tenta(null); }
    if (!J.f.dia && !treino && !passouMelhor && !J.morto) { const m = melhorDe(k); if (!m || m >= 100) passouMelhor = true; else if (J.x > J.f.fim * m / 100) { passouMelhor = true; fala('Novo recorde!', '#157a4a', 30, 30); Som.canta('fim', 0, J.x); aneis.push({ x: J.x, y: J.y, r: 20, f: 120, e: 1, v: 1, k: '#ffd21f' }); } }
    giro -= dt * 17; amassa += (0 - amassa) * Math.min(1, dt * 13); if (!J.chao && viraV) { vira += viraV * dt; if (vira >= TAU) { vira = 0; viraV = 0; } } else if (J.chao) { vira = 0; viraV = 0; }
    if (!calmo() && !J.morto) { rasto.push({ x: J.x, y: J.y, v: 1 }); if (rasto.length > 40) rasto.shift(); } perguntas();
    if (J.f.dia) { const m = metros() + ' m'; if ($('iguF').textContent !== m) $('iguF').textContent = m; }
    $('progF').firstChild.style.width = Math.min(100, J.x / J.f.fim * 100) + '%';
  }
  zoom += ((J.emb > 0 && !calmo() ? 1.06 : 1) - zoom) * Math.min(1, dt * 5);
  for (const p of part) { p.vy -= 700 * dt; p.x += p.vx * dt; p.y += p.vy * dt; const q = F.piso(J.f.alt, p.x) + 4; if (p.y < q && p.y > q - 30 && p.vy < 0) { p.y = q; p.vy *= -.35; p.vx *= .6; } p.v -= dt; } part = part.filter(p => p.v > 0); for (const p of txt) { p.y += 36 * dt; p.x += J.v * vel * dt * (J.morto || !on || parada ? 0 : 1); p.v -= dt; } txt = txt.filter(p => p.v > 0); for (const p of rasto) p.v -= dt * 3.4; rasto = rasto.filter(p => p.v > 0); for (const p of aneis) p.v -= dt * 2.6; aneis = aneis.filter(p => p.v > 0); for (const p of ardidas) p.v -= dt * 2.4; ardidas = ardidas.filter(p => p.v > 0); if (trem > 0) trem = Math.max(0, trem - dt * 26);
  // As regras andam em passos fixos; o desenho completa o pedaço que falta, para a pista deslizar sem tremer.
  const x = J.x, y = J.y; if (on && !parada && !J.morto && !J.ganhou && t >= congela) { J.x += J.v * sobra; if (!J.chao) J.y += J.vy * sobra; else J.y += F.piso(J.f.alt, J.x) - F.piso(J.f.alt, x); } desenha(t); J.x = x; J.y = y;
}
function perguntas() { const e = J.f.E.find(e => e.t === 'G' && !J.fora.has(e.i) && e.x > J.x && e.x - J.x < 760), q = $('pergunta'); const i = e ? e.i : -1; if (i === viuPorta) return; viuPorta = i; q.hidden = !e; if (e) q.innerHTML = 'Passe pela fruta <b>' + (e.maior ? 'MAIOR' : 'MENOR') + '</b>'; }
const MISSAO = { moeda: 'moeda', cresceu: 'igual', triz: 'triz', ouro: 'ouro', embalo: 'embalo', anel: 'anel', girou: 'gira', portao: 'portao' };
const COR = ['#5b3a78', '#e3262e', '#6dbb2c', '#ff9626', '#f7dc4a', '#f4606e', '#f59f16', '#ff8a2a', '#f0a322', '#46a03a', '#a9ad31'];
function eventos(t) {
  const L = J.ev; J.ev = []; if (!treino) for (const e of L) { const m = MISSAO[e.t]; if (m && (e.t !== 'portao' || e.certo)) Premios.conta(m, 1); }
  for (const e of L) switch (e.t) {
    case 'virou': Som.toca('vira'); vibra([15, 30, 15]); solta(J.x, J.y + 40, NEON, 22, 260); aneis.push({ x: J.x, y: J.y + 60, r: 30, f: 240, e: 1, v: 1.1, k: NEON[0] }); if (J.deCabeca()) fala(['Ponta-cabeça!', 'Virou tudo!', 'Do avesso!'][Math.floor(J.x / 640) % 3], '#6a1b9a', 28); break;
    case 'anel': Som.canta('fruta', 2, J.x); amassa = 0; vira = 0; viraV = calmo() ? 0 : 13; vibra(12); solta(e.x, e.y, ['#ffb03a', '#fff3b0'], 12, 200); aneis.push({ x: e.x, y: e.y, r: 26, f: 60, e: 1, v: 1.1, k: '#ffb03a' }); { const m = Math.abs(((J.x + 80) % 160) - 80) < 30; if (m) noRitmo++; } barra(); break;
    case 'zigue': Som.toca('vira'); fala('Segure sobe, solte desce!', '#0b6b6b', 24); rasto = []; break;
    case 'corredor': Som.toca('chega'); fala('Toque: chão ou teto!', '#6a1b9a', 24); break; case 'saiu': break;
    case 'girou': { Som.canta('pulo', e.cima ? 1 : 0, J.x); amassa = 0; vira = viraV = 0; solta(J.x - 8, J.y + (e.cima ? -10 : 10), NEON, 7, 110); if (Math.abs(((J.x + 80) % 160) - 80) < 27) { noRitmo++; if (!treino) Premios.conta('ritmo', 1); if (noRitmo % 4 === 0) { J.moedas += 2; Som.canta('ritmo', 0, J.x); fala(noRitmo >= 12 ? 'Que balanço!' : 'No ritmo!', '#6a1b9a', 26); barra(); } } else noRitmo = 0; } break;
    case 'pulou': Som.canta('pulo', e.dois ? 1 : 0, J.x); amassa = 0; viraV = 0; vira = 0;
      if (e.dois) { solta(J.x, J.y - 12, '#fff', 6, 80); aneis.push({ x: J.x, y: J.y - 14, r: 8, f: 22, e: .4, v: .9, k: '#fff' }); if (!calmo()) viraV = 15; }
      else {
        const erro = Math.abs(((J.x + 80) % 160) - 80); solta(J.x - 8, J.y - 10, palco(amb().amb).L.topo, 6, 90);
        if (e.auto) { /* pulo de segurar o dedo não conta no ritmo */ } else if (erro < 27) { noRitmo++; if (!treino) Premios.conta('ritmo', 1); aneis.push({ x: J.x, y: J.y - F.R, r: 14, f: 46, e: .3, v: 1, k: LUGAR[J.f.w].luz }); if (noRitmo % 4 === 0) { J.moedas += 2; Som.canta('ritmo', 0, J.x); fala(noRitmo >= 12 ? 'Que balanço!' : 'No ritmo!', '#6a1b9a', 26); barra(); } } else noRitmo = 0;
      } break;
    case 'tropecou': solta(e.x - 20, e.y, palco(amb().amb).L.bl, 10); vira = 0; viraV = calmo() ? 0 : 12; break;
    case 'teto': if (t > (eventos.teto || 0)) { eventos.teto = t + 200; Som.toca('toque'); solta(e.x, e.y, '#fff', 4, 60); } break;
    case 'canhao': Som.toca('quebra'); Som.toca('mola'); vibra(40); trem = 7; vira = 0; viraV = calmo() ? 0 : 11; solta(e.x + 10, e.y + 30, ['#fff6e6', '#ffb347', '#c9c0d0'], 26, 240); aneis.push({ x: e.x, y: e.y + 30, r: 20, f: 70, e: .6, v: 1, k: '#ffd21f' }); fala('Voando!', '#b34700', 28); break;
    case 'ouro': Som.canta('fim', 0, J.x); solta(e.x, e.y, ['#ffd21f', '#fff3b0', '#fff'], 24, 240); aneis.push({ x: e.x, y: e.y, r: 20, f: 80, e: 1, v: 1.1, k: '#ffd21f' }); fala('Moeda de ouro!', '#8a5a00', 26); vibra(30); barra(); break;
    case 'triz': Som.toca('toque'); aneis.push({ x: J.x, y: J.y, r: 18, f: 20, e: 1, v: .8, k: '#fff' }); fala('Por um triz!', '#b34700', 20, 40); barra(); break;
    case 'pousou': amassa = -.24; solta(J.x, J.y + (J.gira && J.cima ? F.R - 4 : 4 - F.R), J.gira ? NEON : palco(amb().amb).L.topo, 5, 80); break;
    case 'mola': Som.toca('mola'); vibra(15); vira = 0; viraV = calmo() ? 0 : 8; aneis.push({ x: J.x, y: J.y, r: 16, f: 40, e: .35, v: 1, k: '#fff' }); break;
    case 'moeda': Som.canta('moeda', ++brilho, J.x); solta(e.x, e.y, '#ffd21f', 4, 90); barra(); break;
    case 'quebrou': Som.toca('quebra'); solta(e.x, e.y, palco(amb().amb).L.bl, 10); trem = Math.max(trem, 3); barra(); break;
    case 'pisou': Som.toca('quebra'); Som.toca('mola'); solta(e.x, e.y, ['#ff7a2e', '#ffe2c4'], 12); fala('Toma!', '#157a4a'); barra(); break;
    case 'cresceu': Som.canta('fruta', (J.seq - 1) % 4, J.x); solta(e.x, e.y, [COR[J.n], '#fff'], 14); aneis.push({ x: e.x, y: e.y, r: 16, f: 34, e: 1, v: 1, k: COR[J.n] }); vibra(10); if (J.seq === 1 || J.n === 10) fala(JF.nomes[J.n] + '!', '#157a4a'); barra(); break;
    case 'embalo': Som.canta('ritmo', 0, J.x); fala('No embalo!', '#b34700', 30); vibra([20, 30, 20]); break;
    case 'errada': fala('Era diferente!'); break;
    case 'portao': fala(e.certo ? 'Certo!' : 'Era a outra!', e.certo ? '#157a4a' : '#c81e32', 28); if (e.certo) { Som.toca('vende', 2); solta(J.x, J.y, ['#ffd21f', '#fff'], 12); } barra(); break;
    case 'voltou': Som.toca('bate'); vibra(50); trem = 6; noRitmo = 0; rasto = []; apoio = J.y; camY = F.piso(J.f.alt, J.x); iAmb = qualParte(J.x + 100); ambMix = 1; congela = t + 350; Som.retoma(); fala('De volta! Pule o buraco.', '#157a4a', 26); barra(); break;
    case 'bateu': Som.toca('bate'); trem = 9; congela = t + (calmo() ? 0 : 55); noRitmo = 0; vibra(50); solta(J.x, J.y, COR[J.n + 1] || '#fff', 14); barra(); break;
    case 'pimenta': arde = t + 1500; ardidas.push({ v: 1 }); Som.toca('cresce', 9, 3); Som.toca('liquida'); fala(J.pim >= 5 ? 'Ardeu demais!' : 'Ardeu!', '#c81e32', 30); trem = 6; vibra(30); barra(); break;
    case 'voou': Som.toca('mola'); fala('Segure para subir!', '#157a4a', 26); break;
    case 'desceu': Som.toca('chega'); break;
    case 'marco': Som.toca('chega'); fala('Ponto salvo!', '#157a4a', 26); aneis.push({ x: J.x, y: J.y + 20, r: 30, f: 420, e: 1, v: 1.2, k: LUGAR[J.f.w].luz }); solta(J.x, J.y + 70, ['#1fa36b', '#ffd21f', '#fff'], 20, 220); JF.grava(); break;
    case 'morreu': quedas++; Som.toca(e.por === ' ' ? 'vaiembora' : 'liquida'); vibra(90); trem = 12; solta(J.x, Math.max(10 + F.piso(J.f.alt, J.x), J.y), COR[J.n], 26, 260); fala(e.por === ' ' ? 'Caiu!' : 'Virou vitamina!', '#c81e32', 30); Som.silencia(true); aneis.push({ x: J.x, y: Math.max(10 + F.piso(J.f.alt, J.x), J.y), r: 10, f: 90, e: 1, v: 1, k: '#fff' }); chegou = '';
      if (J.f.dia) fimEm = t + 1100; else { const P = recorde(), q = porcento(), m = melhorDe(k); morreEm = t + 480; if (treino) chegou = ''; else if (q > m) { P[k] = q; chegou = m ? 'Novo recorde: ' + q + '%!' : 'Você chegou a ' + q + '%'; JF.grava(); marcaMelhor(); } else chegou = m === 100 ? 'Você chegou a ' + q + '%' : m - q <= 6 ? (m === q ? 'Empatou com o seu melhor!' : 'Faltou' + (m - q > 1 ? 'ram ' : ' ') + (m - q) + '% para o seu melhor!') : 'Seu melhor: ' + m + '%'; } break;
    case 'ganhou': $('bPula').hidden = $('bAlivia').hidden = true; Som.silencia(false); Som.canta('fim', 0, J.x); if (J.f.chefe) Som.toca('liquida'); aneis.push({ x: J.x, y: J.y, r: 20, f: 160, e: 1, v: 1, k: '#ffd21f' }); solta(J.x, J.y + 30, ['#ffd21f', '#e2364a', '#1fa36b', '#fff'], 50, 300); fala(J.f.chefe ? 'Tirou da tomada!' : 'Escapou!', '#157a4a', 32); fimEm = t + 1200; break;
  }
}
function barra() { $('moF').textContent = J.moedas; if (!J.f.dia) $('iguF').textContent = J.pegos + '/' + J.f.iguais; $('piF').textContent = J.pim + '/5'; [...$('ouF').children].forEach((e, i) => { e.className = J.ouro >> i & 1 ? 'sim' : ''; e.hidden = i >= (J.f.dia ? 0 : J.f.ouros); }); }
const marcaMelhor = () => { const q = J.f.dia ? 0 : melhorDe(k), m = $('progF').lastChild; m.hidden = !q || q >= 99; m.style.left = q + '%'; };
function saltos(f) {                            // batidas em que vale pular: tem perigo ou buraco logo depois
  if (f.saltos) return f.saltos; const S = f.saltos = new Set(); for (let q = 0; q < f.chao.length; q += 4) if (f.chao[q] && (!f.chao[q + 1] || !f.chao[q + 2] || !f.chao[q + 3])) S.add(q);
  for (const e of f.E) if ('#^FBRT'.includes(e.t) && (e.y - e.h < 60 || e.t === 'F')) S.add(Math.floor((e.x - 24) / 160) * 4 - (e.t === 'T' ? 4 : 0)); return S;
}
const metros = () => Math.floor(Math.max(0, J.x - 60) / 40);

// ---------- telas
const some = () => { for (const t of document.querySelectorAll('.tela')) t.hidden = true; $('jogo').hidden = true; $('fuga').hidden = true; };
function comeca(n, tr) {
  treino = tr === true; k = n; J = new F.Corrida(k, niv()); some(); $('fuga').hidden = false; quedas = 0; morreEm = fimEm = 0; sobra = 0; part = []; txt = []; rasto = []; parada = null; liq = -120; viuPorta = -1; $('pergunta').hidden = true; $('avisoF').hidden = true; $('bPula').hidden = $('bAlivia').hidden = $('bTreino').hidden = true; on = true; pontos = [J.copia()]; Premios.pegaResumo();
  const w = J.f.w, id = F.MUNDOS[w].id; $('nomeF').textContent = J.f.dia ? J.f.nome : J.f.neon ? 'Néon ' + (k - NEON0 + 1) + '. ' + J.f.nome : J.f.avesso ? 'Avesso ' + (k - F.TOTAL + 1) + '. ' + J.f.nome : (k + 1) + '. ' + J.f.nome; $('fuga').classList.toggle('chefe', J.f.chefe); $('fuga').classList.toggle('dia', !!J.f.dia); if (treino) $('nomeF').textContent = 'Treino: ' + J.f.nome; ardidas = []; arde = 0; $('pausaF').hidden = true; barra(); camY = 0; mede(); J.auto = SV().op.segura !== false && k !== 0; iAmb = 0; ambDe = null; ambMix = 1; fecha = 0; apoio = 15; Som.corre(w, J.f.dia ? 0 : J.f.p, J.f.chefe, J.f.marco, k); ceuV = 0; lado = gira = 1; dedo = null; passouMelhor = false; noRitmo = 0; aneis = []; vira = viraV = 0; zoom = 1; chefX = VW + 120; chefY = 1; soco = 0; mira = -1; congela = 0; brilho = 0; marcaMelhor();
  document.querySelector('meta[name=theme-color]').content = Arte.CENAS.find(x => x.id === id).ceu[0];
}
function pausa() { if (!on || J.ganhou) return; on = false; J.larga(); Som.silencia(true); $('bNivelF').hidden = $('bTreinoP').hidden = !!J.f.dia; $('bTreinoP').firstChild.textContent = treino ? 'Sair do treino e valer' : 'Treinar esta fase'; $('bNivelF').firstChild.textContent = 'Nível: ' + F.NIVEIS[niv()].nome; $('pausaF').hidden = false; $('bVoltaF').focus({ preventScroll: true }); }
const avisaTroca = () => { $('nivelAviso').hidden = false; };
function abre() { const f = fug(); if (!SV().escolheu) return JF.pedeNivel(abre); if (!f.hist) return historia(); comeca(Math.min(F.TOTAL - 1, f.aberta)); }
function neonJ() { if (!SV().escolheu) return JF.pedeNivel(neonJ); comeca(NEON0 + Math.min(F.NEON.n - 1, fug().neon)); }
function avesso() { if (!SV().escolheu) return JF.pedeNivel(avesso); comeca(F.TOTAL + Math.min(F.AVESSO.n - 1, fug().avesso)); }
function historia() { some(); $('historia').hidden = false; const v = $('histC'), b = v.getBoundingClientRect(), q = Math.min(2.5, devicePixelRatio || 1); v.width = b.width * q; v.height = b.height * q; const g = v.getContext('2d'); g.scale(q, q); const u = Math.min(b.width / 340, b.height / 190); g.translate(b.width / 2, b.height - 6); g.scale(u, u); liquid(g, -88, 0, 40, false); [[0, 20, 12], [1, 58, 14], [3, 100, 18], [5, 146, 22]].forEach(([n, x, r], i) => Arte.fruta(g, n, x, -r - (i % 2 ? 16 : 0), r, .15, u * q, { x: -.9, y: -.2, humor: 'medo' })); }
const ULTIMA = F.TOTAL + F.AVESSO.n - 1, NEON0 = ULTIMA + 1, ULTIMAN = NEON0 + F.NEON.n - 1, semProxima = n => n === 49 || n === ULTIMA || n === ULTIMAN;
const bits = v => (v & 1) + (v >> 1 & 1) + (v >> 2 & 1);
function passa(n, est, moedas) { const f = fug(), m = ms(); if (est) recorde()[n] = 100; m.est[n] = Math.max(m.est[n] || 0, est); if (n >= NEON0) f.neon = Math.max(f.neon, n - NEON0 + 1); else if (n >= F.TOTAL) f.avesso = Math.max(f.avesso, n - F.TOTAL + 1); else if (n >= f.aberta) f.aberta = n + 1; SV().moedas += moedas; JF.grava(); }
// o resultado ignora toques por meio segundo, para quem ainda está pulando não passar direto por ele
function mostraRes(b) { const r = $('resF'); r.hidden = false; r.style.pointerEvents = 'none'; setTimeout(() => { r.style.pointerEvents = ''; if (!r.hidden && !Pausa.aberta) b.focus({ preventScroll: true }); }, 550); }
function resultado() {
  $('bDeNovoF').firstChild.textContent = 'De novo';
  Som.fimCorrida(); on = false; const e = J.estrelas(), perfeita = J.tentativas === 1 && !J.batidas; if (perfeita) (ms().cor || (ms().cor = {}))[k] = 1; const prim = k >= fug().aberta && k < F.TOTAL; const O = fug().ouro || (fug().ouro = {}), novas = bits(J.ouro & ~(O[k] || 0)); O[k] = (O[k] || 0) | J.ouro; const ganho = J.moedas * (niv() === 2 ? 2 : 1) + novas * 20; Premios.conta('fase', 1); if (!J.batidas) Premios.conta('limpa', 1); passa(k, e, ganho); $('tRes').textContent = J.f.chefe ? (k === 49 ? 'As frutas estão salvas!' : J.f.p === 9 ? (J.f.avesso ? F.AVESSO.nome.replace('Mundo', 'O Mundo') : F.MUNDOS[J.f.w].nome) + (J.f.avesso ? ' vencido!' : ' vencida!') : '') : 'Escapou!';
  $('resEst').innerHTML = [1, 2, 3].map(i => `<svg viewBox="0 0 24 24" class="${i <= e ? 'sim' : ''}"><path d="M12 2l3 6.7 7.3.8-5.4 4.9 1.5 7.2L12 17.9 5.6 21.6l1.5-7.2L1.700 9.500 9 8.700z"/></svg>`).join(''); $('resEst').setAttribute('aria-label', e + ' de 3 estrelas');
  const l = [['Chegou ao fim', true], J.f.chefe ? ['Acertou ' + J.pim + ' de 5 pimentas (precisa de 4)', J.pim >= 4] : ['Pegou ' + J.pegos + ' de ' + J.f.iguais + ' frutas iguais (precisa de ' + Math.ceil(J.f.iguais * .7) + ')', J.pegos >= Math.ceil(J.f.iguais * .7)], [J.batidas ? 'Bateu ' + J.batidas + (J.batidas > 1 ? ' vezes' : ' vez') + ' (a estrela pede nenhuma)' : 'Nesta tentativa não bateu em nada', !J.batidas]];
  $('resLista').replaceChildren(...l.map(([t, ok]) => { const p = document.createElement('p'); p.className = ok ? 'ok' : ''; p.textContent = t; return p; }));
  const m = document.createElement('p'); m.className = 'moedas'; m.textContent = '+' + ganho + ' moedas' + (niv() === 2 ? ' (as da pista valem o dobro no Difícil)' : ''); { const p = document.createElement('p'); p.className = 'ouroL'; p.textContent = 'Moedas de ouro: ' + bits(J.ouro) + ' de ' + J.f.ouros + (novas ? ' (+' + novas * 20 + ' moedas)' : ''); $('resLista').append(p); } $('resLista').append(m);
  $('resNivel').textContent = 'Nível ' + F.NIVEIS[niv()].nome; $('resNivel').hidden = false; if (e === 3 && niv() < 2) { const p = document.createElement('p'); p.className = 'moedas'; p.textContent = 'Três estrelas! Que tal tentar no ' + F.NIVEIS[niv() + 1].nome + '?'; $('resLista').append(p); }
  if (perfeita) { const p = document.createElement('p'); p.className = 'primeira'; p.textContent = 'Fase vencida de primeira!'; $('resLista').append(p); }
  if (J.f.chefe && prim && k < 49) { const p = document.createElement('p'); p.className = 'moedas'; p.textContent = 'O Liquidificador vai atrás de você. Próxima parada: ' + F.MUNDOS[J.f.w + 1].nome + '!'; $('resLista').append(p); } if (k === 49) { const p = document.createElement('p'); p.className = 'moedas'; p.textContent = 'O Liquidificador está fora da tomada. Volte ao mapa para buscar as 150 estrelas deste nível.'; $('resLista').append(p); }
  if (k === ULTIMA) { const p = document.createElement('p'); p.className = 'moedas'; p.textContent = 'O Liquidificador caiu do próprio truque. O Mundo Avesso é seu!'; $('resLista').append(p); }
  if (k === ULTIMAN) { const p = document.createElement('p'); p.className = 'moedas'; p.textContent = 'O pomar inteiro acendeu! Volte ao mapa para buscar as estrelas que faltam.'; $('resLista').append(p); }
  for (const m of Premios.pegaResumo()) { const p = document.createElement('p'); p.className = 'missaoR'; p.textContent = 'Missão cumprida: ' + m.s + ' (+' + m.paga + ')'; $('resLista').append(p); }
  if (!(SV().roupas || []).length && SV().moedas >= 80) { const p = document.createElement('p'); p.className = 'moedas'; p.textContent = 'Você já pode comprar uma roupa na Loja!'; $('resLista').append(p); }
  $('resEst').hidden = false; $('bMandaF').hidden = true; $('bProx').hidden = semProxima(k); mostraRes($('bProx').hidden ? $('bDeNovoF') : $('bProx'));
}
function capaNeon(q) { const g = q.createLinearGradient(0, 0, 0, 200); g.addColorStop(0, '#12042e'); g.addColorStop(1, '#5a1590'); q.fillStyle = g; q.fillRect(0, 0, 800, 200); for (const [x, y, r, k] of [[120, 96, 62, '#ffab3a'], [330, 74, 40, '#5ef2e6'], [505, 112, 54, '#ff6ad5'], [700, 80, 66, '#ffe45e']]) { q.strokeStyle = q.fillStyle = k; q.lineWidth = 8; q.beginPath(); q.arc(x, y, r, 0, TAU); q.stroke(); for (let i = 0; i < 8; i++) { const a = i * TAU / 8; q.beginPath(); q.moveTo(x + Math.cos(a) * r * .15, y + Math.sin(a) * r * .15); q.arc(x, y, r * .78, a - .29, a + .29); q.closePath(); q.fill(); } } q.fillStyle = '#5ef2e6'; q.fillRect(0, 186, 800, 14); }
function fimTreino() {
  Som.fimCorrida(); on = false; $('tRes').textContent = 'Treino completo!'; $('resNivel').textContent = 'Nível ' + F.NIVEIS[niv()].nome; $('resNivel').hidden = false; $('resEst').hidden = true; const q = J.tentativas - 1;
  $('resLista').replaceChildren(...[q ? 'Você caiu ' + q + (q > 1 ? ' vezes' : ' vez') + ' e chegou ao fim.' : 'Você chegou ao fim sem cair!', 'O treino não dá estrelas nem moedas. Agora tente valendo!'].map(t => { const p = document.createElement('p'); p.className = 'moedas'; p.textContent = t; return p; })); $('bMandaF').hidden = $('bProx').hidden = true; $('bDeNovoF').firstChild.textContent = 'Agora valendo!'; mostraRes($('bDeNovoF'));
}
const diaDe = () => { const f = fug(), h = JF.hoje(); if (!f.dia || f.dia.data !== h) f.dia = { data: h, m: 0 }; return f.dia; };
function fimDia() {
  $('bDeNovoF').firstChild.textContent = 'De novo';
  Som.fimCorrida(); on = false; const D = diaDe(), m = metros(), antes = D.m; if (m > antes && k === 'd' + D.data) D.m = m; SV().moedas += J.moedas; if (m) Premios.conta('dia', m); JF.grava(); $('tRes').textContent = J.ganhou ? 'Completou o percurso!' : 'Corrida do Dia'; $('resEst').hidden = $('resNivel').hidden = true;
  const g = document.createElement('div'); g.className = 'metros'; g.textContent = m.toLocaleString('pt-BR') + ' metros'; const a = [m > antes ? (antes ? 'Seu melhor de hoje! Antes eram ' + antes + ' metros.' : 'Primeira marca de hoje. Tente ir mais longe!') : 'Seu melhor de hoje é ' + antes + ' metros.', '+' + J.moedas + ' moedas. O percurso muda amanhã.'].map(t => { const p = document.createElement('p'); p.className = 'moedas'; p.textContent = t; return p; });
  $('resLista').replaceChildren(g, ...a); for (const m of Premios.pegaResumo()) { const p = document.createElement('p'); p.className = 'missaoR'; p.textContent = 'Missão cumprida: ' + m.s + ' (+' + m.paga + ')'; $('resLista').append(p); } $('bProx').hidden = true; $('bMandaF').hidden = false; mostraRes($('bDeNovoF'));
}
function mandaDia() { const t = `Corri ${metros()} metros na Corrida do Dia do Junta Fruta. O percurso é igual para todo mundo hoje: vai mais longe?`, b = $('bMandaF').firstChild; if (navigator.share) navigator.share({ title: 'Junta Fruta', text: t, url: JF.link }).catch(() => {}); else if (navigator.clipboard) navigator.clipboard.writeText(t + ' ' + JF.link).then(() => { b.textContent = 'Copiado!'; setTimeout(() => { b.textContent = 'Desafiar alguém'; }, 1600); }, () => {}); }
function mapa() {
  Som.fimCorrida(); some(); J = null; on = false; $('mapa').hidden = false; const f = fug(), me = ms(), tot = Object.entries(me.est).reduce((a, [n, e]) => a + (n < F.TOTAL ? e : 0), 0); $('mapaTot').textContent = tot + ' de 150 estrelas no ' + F.NIVEIS[niv()].nome;
  const D = diaDe(), bd = document.createElement('button'); bd.className = 'grande corridaDia'; bd.innerHTML = '<b>Corrida do Dia</b><small></small>'; bd.lastChild.textContent = D.m ? 'Seu melhor hoje: ' + D.m + ' metros' : 'Percurso novo todo dia. Até onde você vai?'; if (niv() === 0) bd.lastChild.textContent += ' No Fácil, ela anda mais devagar.'; $('bNivelM').firstChild.textContent = F.NIVEIS[niv()].nome; bd.onclick = () => comeca('d' + JF.hoje());
  const secao = (nome, id, n0, fases, chegou) => {
    const s = document.createElement('section'), v = document.createElement('canvas'), h = document.createElement('h3'), g = document.createElement('div'), av = n0 >= F.TOTAL, ne = n0 >= NEON0; s.className = 'mundo' + (ne ? ' neonM' : av ? ' avesso' : ''); v.width = 800; v.height = 200; const q = v.getContext('2d'); if (ne) capaNeon(q); else { if (av) { q.translate(0, 200); q.scale(1, -1); } q.translate(0, -560); Arte.cena(q, 800, 860, id); } if (av && !ne) { q.fillStyle = 'rgba(48,14,120,.6)'; q.fillRect(0, 0, 800, 860); }
    const soma = q => [...Array(10)].reduce((a, _, i) => a + q(n0 + i), 0), est = soma(n => me.est[n] || 0), our = soma(n => bits((f.ouro || {})[n] || 0)), sm = document.createElement('small'); h.textContent = nome; sm.textContent = est + ' de 30 estrelas' + (our ? ', ' + our + ' de 30 moedas de ouro' : ''); h.append(sm); g.className = 'nos';
    for (let i = 0; i < 10; i++) { const n = n0 + i, b = document.createElement('button'), e = me.est[n] || 0, livre = n <= chegou; b.className = 'no' + (n === chegou ? ' atual' : '') + (i === 9 ? ' chefe' : '') + ((me.cor || {})[n] ? ' ouro' : ''); b.disabled = !livre; b.innerHTML = `<b>${av ? i + 1 : n + 1}</b><span>${[1, 2, 3].map(x => `<i class="${x <= e ? 'sim' : ''}"></i>`).join('')}</span>`; b.setAttribute('aria-label', `${av ? nome + ', fase ' + (i + 1) : 'Fase ' + (n + 1)}, ${fases[i]}, ${livre ? e + ' estrelas' : 'fechada'}${(me.cor || {})[n] ? ', vencida de primeira' : ''}`); if (n === chegou && (me.pct || {})[n] && me.pct[n] < 100) { const s = document.createElement('small'); s.textContent = me.pct[n] + '%'; b.append(s); } { const q = (f.ouro || {})[n]; if (q) { const u = document.createElement('u'); u.innerHTML = [0, 1, 2].map(i => `<i class="${q >> i & 1 ? 'sim' : ''}"></i>`).join(''); b.append(u); } } b.onclick = () => { Som.toca('toque'); comeca(n); }; g.append(b); }
    s.append(v, h); if (av) { const p = document.createElement('p'); p.textContent = ne ? 'Anéis de laranja para pular no ar, zigue-zague e disparadas.' : 'Portais viram a tela: o chão passa a ser o teto.'; s.append(p); } s.append(g); return s;
  };
  $('mapaLista').replaceChildren(bd, secao(F.NEON.nome, 'neon', NEON0, F.NEON.fases, NEON0 + f.neon), secao(F.AVESSO.nome, 'praia', F.TOTAL, F.AVESSO.fases, F.TOTAL + f.avesso), ...F.MUNDOS.map((M, w) => secao(M.nome, M.id, w * 10, M.fases, f.aberta)));
  const a = document.querySelector((k >= NEON0 ? '.neonM' : k >= F.TOTAL ? '.avesso' : '.mundo:not(.avesso):not(.neonM)') + ' .no.atual'); if (a) a.scrollIntoView({ block: 'center' });
}

// ---------- toques
function aperta() { Som.inicia(); if (!on) return; if (parada) { parada = null; $('avisoF').hidden = true; Som.retoma(); } if (!morreEm) J.aperta(); }
cv.addEventListener('pointerdown', e => { e.preventDefault(); dedo = e.pointerId; aperta(); }); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { if (J && on && e.pointerId === dedo) { dedo = null; J.larga(); } });
addEventListener('keydown', e => { if ($('fuga').hidden) return; if (e.key === 'Escape') return on ? pausa() : !$('pausaF').hidden && continua(); if (on && !e.repeat && (e.key === ' ' || e.key === 'ArrowUp')) { e.preventDefault(); dedo = e.key; aperta(); } });
addEventListener('keyup', e => { if (J && on && e.key === dedo) { dedo = null; J.larga(); } });
function continua() { $('pausaF').hidden = true; on = true; J.auto = SV().op.segura !== false && k !== 0; if (!parada) Som.retoma(); if (document.activeElement) document.activeElement.blur(); }
$('bPausaF').onclick = pausa; $('bVoltaF').onclick = continua; $('bRecF').onclick = () => comeca(k, treino); $('bTreinoP').onclick = () => comeca(k, !treino); $('bTreino').onclick = () => comeca(k, true); $('bDeNovoF').onclick = () => comeca(J && J.f.dia ? 'd' + JF.hoje() : k); $('bProx').onclick = () => comeca(k + 1); for (const b of document.querySelectorAll('[data-mapa]')) b.onclick = mapa;
$('bMandaF').onclick = mandaDia; $('bNivelM').onclick = () => JF.pedeNivel(mapa); $('bNivelF').onclick = () => { const antes = niv(); JF.pedeNivel(() => niv() === antes ? continua() : comeca(k)); avisaTroca(); };
$('bAlivia').onclick = () => { const b = $('bAlivia'), t = b.firstChild.textContent; if (!b.dataset.certeza) { b.dataset.certeza = 1; b.firstChild.textContent = 'Toque de novo para trocar'; setTimeout(() => { delete b.dataset.certeza; if (b.firstChild.textContent.startsWith('Toque')) b.firstChild.textContent = t; }, 3000); return; } SV().nivel = Math.max(0, niv() - 1); JF.grava(); comeca(k); }; $('bPula').onclick = () => {
  const b = $('bPula'); if (!J || J.ganhou) return;
  if (!b.dataset.certeza) { b.dataset.certeza = 1; b.firstChild.textContent = 'Toque de novo para pular'; setTimeout(() => { delete b.dataset.certeza; b.firstChild.textContent = 'Pular esta fase'; }, 3000); return; }
  passa(k, ms().est[k] || 0, 0); if (!semProxima(k)) comeca(k + 1); else mapa(); }; $('bAvesso').onclick = avesso; $('bNeon').onclick = neonJ; $('bFugir').onclick = abre; $('bFimFuga').onclick = abre; $('bHist').onclick = () => { fug().hist = 1; JF.grava(); comeca(Math.min(49, fug().aberta)); };
document.addEventListener('visibilitychange', () => { if (document.hidden && on) pausa(); }); addEventListener('resize', () => { if (!$('fuga').hidden) { clearTimeout(mede.t); mede.t = setTimeout(mede, 80); } });
window.Corre = { get treino() { return treino; }, get pontos() { return pontos; }, rotulo() { const f = fug(); return f.aberta >= 50 ? 'Todas as 50 fases vencidas' : 'Fase ' + (f.aberta + 1) + ': ' + F.MUNDOS[Math.floor(f.aberta / 10)].fases[f.aberta % 10]; }, sai() { Som.fimCorrida(); on = false; J = null; $('fuga').hidden = true; }, voltar() { if (on) { pausa(); return true; } return false; }, comeca, mapa, pausa, get J() { return J; }, get on() { return on; }, livre() { fug().dicas = { 0: 1, 1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 6: 1, 7: 1, 8: 1, 9: 1, 10: 1, 11: 1, 12: 1, 13: 1, 14: 1, 15: 1, 16: 1, 17: 1, 18: 1, 19: 1, 20: 1, 21: 1, 22: 1 }; } };
requestAnimationFrame(quadro);
})();
