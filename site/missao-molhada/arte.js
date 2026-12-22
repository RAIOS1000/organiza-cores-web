// Todos os desenhos do jogo. Nada de imagem pronta: tudo sai do pincel do navegador.
(function (G) {
'use strict';
const PI = Math.PI, TAU = PI * 2, TINTA = '#17204a';
const hex = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
const memo = new Map();
function mistura(a, b, t) {
  t = Math.round(Math.max(0, Math.min(1, t)) * 16) / 16; if (!t) return a; const k = a + b + t; let v = memo.get(k);
  if (!v) { const x = hex(a), y = hex(b); v = '#' + x.map((q, i) => Math.round(q + (y[i] - q) * t).toString(16).padStart(2, '0')).join(''); memo.set(k, v); } return v;
}
function el(c, x, y, rx, ry, cor, borda, giro) { c.beginPath(); c.ellipse(x, y, rx, ry === undefined ? rx : ry, giro || 0, 0, TAU); if (cor) { c.fillStyle = cor; c.fill(); } if (borda) { c.lineWidth = borda; c.strokeStyle = TINTA; c.stroke(); } }
function pt(c, cor, borda, f) { c.beginPath(); f(c); if (cor) { c.fillStyle = cor; c.fill(); } if (borda) { c.lineWidth = borda; c.strokeStyle = TINTA; c.stroke(); } }
function poli(c, cor, borda, p) { pt(c, cor, borda, () => { c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); }); }
function ret(c, x, y, w, h, r, cor, borda) { pt(c, cor, borda, () => c.roundRect(x, y, w, h, r)); }
function linha(c, cor, l, f) { c.beginPath(); f(c); c.strokeStyle = cor; c.lineWidth = l; c.stroke(); }
function sorteio(s) { return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

// ---------- balões
const CORES = [['#ff5d73', '#d81e4b'], ['#ffc928', '#f08a00'], ['#4fdc7a', '#0f9d58'], ['#4aa8ff', '#1565d8'], ['#ff7bd0', '#c6309b'], ['#a57bff', '#6233d6'], ['#ff9340', '#df5410'], ['#2fdad3', '#0b8f9c']];
const contornoBalao = r => c => { c.moveTo(0, r * 1.14); c.bezierCurveTo(-r * .5, r * 1.02, -r * 1.02, r * .5, -r, -r * .1); c.bezierCurveTo(-r * .98, -r * .78, -r * .5, -r * 1.12, 0, -r * 1.12); c.bezierCurveTo(r * .5, -r * 1.12, r * .98, -r * .78, r, -r * .1); c.bezierCurveTo(r * 1.02, r * .5, r * .5, r * 1.02, 0, r * 1.14); c.closePath(); };
function corpoBalao(c, r, claro, escuro, nivel) {
  const f = contornoBalao(r), b = Math.max(2.4, r * .085);
  poli(c, escuro, b, [0, r * 1.06, -r * .2, r * 1.36, r * .2, r * 1.36]);
  pt(c, claro, 0, f); c.save(); c.beginPath(); f(c); c.clip();
  // a água dentro da borracha
  const n = nivel === undefined ? -.12 : nivel; pt(c, escuro, 0, () => { c.moveTo(-r * 1.2, r * n); c.quadraticCurveTo(-r * .5, r * (n - .22), 0, r * n); c.quadraticCurveTo(r * .5, r * (n + .22), r * 1.2, r * n); c.lineTo(r * 1.2, r * 1.4); c.lineTo(-r * 1.2, r * 1.4); });
  c.globalAlpha = .55; el(c, r * .42, r * .5, r * .1, r * .1, claro); el(c, r * .2, r * .72, r * .06, r * .06, claro); el(c, r * .6, r * .28, r * .055, r * .055, claro); c.globalAlpha = 1;
  c.globalAlpha = .22; pt(c, TINTA, 0, () => { c.arc(0, 0, r * 1.5, 0, TAU); c.ellipse(-r * .16, -r * .16, r * 1.02, r * 1.14, 0, 0, TAU, true); }); c.globalAlpha = 1;
  c.restore();
  linha(c, 'rgba(255,255,255,.9)', r * .13, () => c.ellipse(-r * .12, -r * .12, r * .66, r * .76, 0, PI * 1.08, PI * 1.42)); el(c, -r * .02, -r * .84, r * .075, r * .06, 'rgba(255,255,255,.9)');
  pt(c, 0, b, f);
}
function cara(c, r, tipo) {
  const y = r * .04;
  if (tipo === 'brava') { for (const s of [-1, 1]) { el(c, s * r * .34, y, r * .2, r * .22, '#fff', r * .06); el(c, s * r * .28, y + r * .05, r * .09, r * .1, TINTA); poli(c, TINTA, 0, [s * r * .08, y - r * .1, s * r * .62, y - r * .4, s * r * .6, y - r * .22, s * r * .1, y + r * .02]); } linha(c, TINTA, r * .09, () => { c.moveTo(-r * .3, y + r * .52); c.lineTo(-r * .15, y + r * .4); c.lineTo(0, y + r * .5); c.lineTo(r * .15, y + r * .4); c.lineTo(r * .3, y + r * .52); }); return; }
  for (const s of [-1, 1]) { el(c, s * r * .32, y, r * .15, r * .2, '#fff', r * .05); el(c, s * r * .3, y + r * .03, r * .08, r * .12, TINTA); el(c, s * r * .3 - r * .03, y - r * .03, r * .03, r * .035, '#fff'); }
  if (tipo === 'zonza') el(c, 0, y + r * .42, r * .1, r * .12, TINTA); else linha(c, TINTA, r * .08, () => c.arc(0, y + r * .26, r * .2, .2, PI - .2));
}
const BALOES = {
  agua: (c, r, i) => corpoBalao(c, r, ...CORES[i % CORES.length]),
  grande: (c, r, i) => { corpoBalao(c, r, ...CORES[i % CORES.length], -.3); cara(c, r); },
  peixe: (c, r) => { const [a, b] = CORES[7]; poli(c, b, r * .085, [r * .8, 0, r * 1.62, -r * .6, r * 1.4, 0, r * 1.62, r * .6]); pt(c, b, r * .085, () => { c.moveTo(-r * .3, -r * .85); c.quadraticCurveTo(r * .1, -r * 1.6, r * .5, -r * .7); });
    pt(c, a, 0, () => c.ellipse(0, 0, r * 1.05, r * .82, 0, 0, TAU)); c.save(); c.beginPath(); c.ellipse(0, 0, r * 1.05, r * .82, 0, 0, TAU); c.clip(); el(c, 0, r * .75, r * 1.3, r * .7, '#fff3c4'); c.fillStyle = '#ffc928'; for (const x of [-.15, .35]) c.fillRect(r * x, -r, r * .2, r * 2); c.restore(); pt(c, 0, r * .085, () => c.ellipse(0, 0, r * 1.05, r * .82, 0, 0, TAU));
    el(c, -r * .52, -r * .14, r * .2, r * .22, '#fff', r * .06); el(c, -r * .58, -r * .12, r * .09, r * .11, TINTA); linha(c, TINTA, r * .08, () => c.arc(-r * .78, r * .22, r * .18, -.2, PI * .5)); linha(c, 'rgba(255,255,255,.85)', r * .1, () => c.ellipse(0, 0, r * .8, r * .6, 0, PI * 1.25, PI * 1.5)); },
  relogio: (c, r) => { corpoBalao(c, r, '#ffe27a', '#f5a700', -1.4); el(c, 0, -r * .02, r * .6, r * .6, '#fff', r * .08); for (let i = 0; i < 12; i += 3) { const a = i * TAU / 12; linha(c, TINTA, r * .08, () => { c.moveTo(Math.cos(a) * r * .42, -r * .02 + Math.sin(a) * r * .42); c.lineTo(Math.cos(a) * r * .5, -r * .02 + Math.sin(a) * r * .5); }); } linha(c, TINTA, r * .1, () => { c.moveTo(0, -r * .4); c.lineTo(0, -r * .02); c.lineTo(r * .26, r * .12); }); },
  bomba: (c, r) => { poli(c, '#fff', r * .085, Array.from({ length: 32 }, (_, i) => { const a = (i >> 1) * TAU / 16, q = (i >> 1) % 2 ? 1.02 : 1.34; return i % 2 ? Math.sin(a) * r * q : Math.cos(a) * r * q; })); el(c, 0, 0, r * .95, r * .95, '#2f7cf6', r * .085); c.save(); c.beginPath(); c.arc(0, 0, r * .9, 0, TAU); c.clip(); el(c, 0, r * .95, r * 1.2, r * .9, '#0f3fb0'); c.restore();
    pt(c, '#fff', r * .06, () => { c.moveTo(0, -r * .62); c.bezierCurveTo(r * .1, -r * .3, r * .46, -r * .02, r * .42, r * .24); c.bezierCurveTo(r * .38, r * .62, -r * .38, r * .62, -r * .42, r * .24); c.bezierCurveTo(-r * .46, -r * .02, -r * .1, -r * .3, 0, -r * .62); }); linha(c, '#7cc4ff', r * .1, () => c.arc(0, r * .2, r * .24, .3, 1.5)); },
  gelo: (c, r) => { poli(c, '#dff7ff', r * .085, [0, -r * 1.2, r * .95, -r * .62, r * 1.05, r * .5, r * .3, r * 1.18, -r * .55, r * 1.1, -r * 1.05, r * .35, -r * .9, -r * .7]); poli(c, '#9fe2ff', 0, [0, -r * .2, r * .92, -r * .58, r, r * .45, r * .28, r * 1.1]); poli(c, '#65c4f5', 0, [0, -r * .2, r * .28, r * 1.1, -r * .52, r * 1.02, -r * .98, r * .32]); linha(c, '#fff', r * .09, () => { for (let i = 0; i < 3; i++) { const a = i * PI / 3 + PI / 6; c.moveTo(-Math.cos(a) * r * .5, -Math.sin(a) * r * .5); c.lineTo(Math.cos(a) * r * .5, Math.sin(a) * r * .5); } }); poli(c, 0, r * .085, [0, -r * 1.2, r * .95, -r * .62, r * 1.05, r * .5, r * .3, r * 1.18, -r * .55, r * 1.1, -r * 1.05, r * .35, -r * .9, -r * .7]); },
  pimenta: (c, r) => { pt(c, '#2c9a42', r * .085, () => { c.moveTo(-r * .1, -r * .9); c.quadraticCurveTo(-r * .1, -r * 1.5, r * .5, -r * 1.55); c.quadraticCurveTo(r * .2, -r * 1.3, r * .2, -r * .9); });
    const f = () => { c.moveTo(-r * .95, -r * .55); c.quadraticCurveTo(-r * .6, -r * 1.05, 0, -r * .86); c.quadraticCurveTo(r * .6, -r * 1.05, r * .95, -r * .55); c.bezierCurveTo(r * 1.1, r * .3, r * .7, r * .9, -r * .35, r * 1.45); c.bezierCurveTo(-r * .3, r * 1.1, -r * .2, r, -r * .3, r * .85); c.bezierCurveTo(-r * .85, r * .5, -r * 1.05, 0, -r * .95, -r * .55); };
    pt(c, '#e3172e', r * .1, f); c.save(); c.beginPath(); f(); c.clip(); c.globalAlpha = .3; el(c, r * .75, r * .3, r * .5, r * 1.3, '#5b0018'); c.restore(); linha(c, 'rgba(255,255,255,.85)', r * .12, () => c.ellipse(-r * .1, -r * .1, r * .66, r * .6, 0, PI * 1.05, PI * 1.3)); c.translate(0, -r * .08); cara(c, r, 'brava'); },
  balde: (c, r, i) => { corpoBalao(c, r, ...CORES[(i + 2) % CORES.length]); c.translate(0, r * .22); cara(c, r * .9, 'zonza'); },
  fogo: (c, r) => { const g = (k, cor, b) => pt(c, cor, b, () => { c.moveTo(0, r * k); c.bezierCurveTo(-r * k * 1.05, r * k, -r * k * 1.05, -r * .1 * k, -r * .62 * k, -r * .7 * k); c.quadraticCurveTo(-r * .4 * k, -r * .4 * k, -r * .28 * k, -r * .5 * k); c.quadraticCurveTo(-r * .2 * k, -r * 1.3 * k, r * .2 * k, -r * 1.75 * k); c.quadraticCurveTo(r * .2 * k, -r * k, r * .5 * k, -r * .8 * k); c.bezierCurveTo(r * 1.1 * k, -r * .1 * k, r * 1.05 * k, r * k, 0, r * k); }); g(1, '#fff', 0); c.save(); c.lineWidth = r * .42; c.strokeStyle = '#fff'; c.stroke(); c.restore(); g(1, '#ff5a1f', r * .1); c.translate(0, r * .16); g(.7, '#ffb21f'); c.translate(0, r * .12); g(.4, '#fff3b0'); },
};
function baldeChapeu(c, r) { poli(c, '#8fa3b8', r * .085, [-r * .78, -r * .52, -r * .56, -r * 1.42, r * .56, -r * 1.42, r * .78, -r * .52]); poli(c, '#c3d2df', 0, [-r * .6, -r * .6, -r * .44, -r * 1.34, -r * .16, -r * 1.34, -r * .2, -r * .6]); ret(c, -r * .88, -r * .66, r * 1.76, r * .24, r * .1, '#6d8197', r * .085); }

// ---------- bichos: 6 vizinhos, 100 de altura, pés em (0,0). q = calor (1 torrando, 0 refrescado)
const lim2 = v => Math.max(-.12, Math.min(.12, v));
const BICHOS = ['caramelo', 'tuca', 'jaca', 'mimosa', 'preguica', 'onca'];
const NOMES = { caramelo: 'Caramelo', tuca: 'Tuca', jaca: 'Jacaré Juca', mimosa: 'Mimosa', preguica: 'Dona Lenta', onca: 'Onça Zica' };
const PELO = { caramelo: ['#e79a3c', '#fbe0b0'], tuca: ['#2b2f55', '#fff6e0'], jaca: ['#45b35a', '#d8f0a0'], mimosa: ['#fbf4ea', '#ffc2c9'], preguica: ['#a9886a', '#efdcc0'], onca: ['#f7b733', '#fff0cf'] };
const olhos = (c, q, t, o, x, y, tam, sep, contente) => {
  const pisca = (t * .37 + sep) % 3 < .12;
  for (const s of [-1, 1]) { const X = x + s * sep;
    if (contente) { linha(c, TINTA, 3.4, () => c.arc(X, y + 3, tam * .75, PI * 1.12, PI * 1.88)); continue; }
    if (pisca) { linha(c, TINTA, 3, () => { c.moveTo(X - tam * .7, y); c.lineTo(X + tam * .7, y); }); continue; }
    el(c, X, y, tam, tam * 1.14, '#fff', 2.4); el(c, X + o.x * tam * .4, y + o.y * tam * .4 + 1, tam * .5, tam * .6, TINTA); el(c, X + o.x * tam * .4 - tam * .15, y + o.y * tam * .4 - tam * .2, tam * .17, tam * .17, '#fff');
    if (q > .35) { c.save(); c.beginPath(); c.ellipse(X, y, tam, tam * 1.14, 0, 0, TAU); c.clip(); c.fillStyle = o.pele; c.fillRect(X - 14, y - 16, 28, 16 - tam * .9 + tam * 1.1 * q); c.restore(); linha(c, TINTA, 2.6, () => { const h = y - tam * .9 + tam * 1.1 * q; c.moveTo(X - s * tam, h + 2); c.lineTo(X + s * tam, h + 3.5); }); }
  }
};
function boca(c, q, t, x, y, l, contente) {
  if (contente) { pt(c, '#8c1633', 2.6, () => { c.moveTo(x - l, y); c.quadraticCurveTo(x, y + 3, x + l, y); c.quadraticCurveTo(x + l * .8, y + l * 1.35, x, y + l * 1.35); c.quadraticCurveTo(x - l * .8, y + l * 1.35, x - l, y); c.closePath(); }); c.save(); c.beginPath(); c.ellipse(x, y + l * .7, l * .8, l * .6, 0, 0, TAU); c.clip(); el(c, x, y + l * 1.25, l * .7, l * .5, '#ff7d93'); c.restore(); }
  else if (q > .35) { const a = 3 + Math.sin(t * 9) * 1.4; el(c, x, y + a * .6, l * .62, a + 1, '#8c1633', 2.6); pt(c, '#ff7d93', 2.4, () => { c.moveTo(x - 1, y + 2); c.lineTo(x - 1, y + 11 + a); c.arc(x + 4, y + 11 + a, 5, PI, 0, true); c.lineTo(x + 9, y + 2); }); }
  else linha(c, TINTA, 3, () => c.arc(x, y - 3, l * .8, .3, PI - .3));
}
function bicho(c, tipo, x, y, s, o) {
  o = o || {}; const q = o.q === undefined ? 1 : o.q, t = o.t || 0, contente = o.contente, olha = { x: (o.olha || 0), y: contente ? 0 : -.5 };
  const [p0, b0] = PELO[tipo], K = tipo === 'tuca' ? .45 : .5, pele = mistura(p0, '#ff3d1f', q * K), claro = mistura(b0, '#ff8a5c', q * .45); olha.pele = pele;
  const res = contente ? Math.abs(Math.sin(t * 7)) : 0, sopro = Math.sin(t * (q > .5 ? 7 : 3)) * (q > .5 ? .025 : .015);
  c.save(); c.translate(x, y); el(c, 0, 1, 27 * s * (1 - res * .3), 6 * s, 'rgba(10,20,60,.28)'); c.translate(0, -res * 17 * s - (o.pulo || 0)); c.scale(s * (1 + sopro - res * .03), s * (1 - sopro + res * .05)); c.lineJoin = c.lineCap = 'round'; if (contente) c.rotate(Math.sin(t * 7) * .07); else if (o.passos) c.rotate(lim2(o.passos * .05) + Math.sin(t * 15) * .06);
  const B = 3.2;
  // rabo
  if (tipo === 'caramelo') linha(c, TINTA, 13, () => { c.moveTo(20, -20); c.quadraticCurveTo(38, -26, 36 + Math.sin(t * 12) * (contente ? 6 : 1), -46); }), linha(c, pele, 7, () => { c.moveTo(20, -20); c.quadraticCurveTo(38, -26, 36 + Math.sin(t * 12) * (contente ? 6 : 1), -46); });
  if (tipo === 'onca' || tipo === 'mimosa') linha(c, TINTA, 9, () => { c.moveTo(18, -16); c.bezierCurveTo(44, -10, 34, -40, 42, -42 + Math.sin(t * 5) * 4); }), linha(c, pele, 4, () => { c.moveTo(18, -16); c.bezierCurveTo(44, -10, 34, -40, 42, -42 + Math.sin(t * 5) * 4); });
  if (tipo === 'jaca') poli(c, pele, B, [16, -22, 48, -8 + Math.sin(t * 4) * 3, 44, -2 + Math.sin(t * 4) * 3, 12, -2]);
  // pés e corpo
  const pe = tipo === 'tuca' ? mistura('#ff9a2e', '#ff3d1f', q * .5) : pele; el(c, -13, -4, 11, 6, pe, B); el(c, 13, -4, 11, 6, pe, B);
  const braco = contente ? -1 : q > .5 ? .9 : .35;
  const braços = () => { for (const l of [-1, 1]) { c.save(); c.translate(l * 19, -34); c.rotate(l * -(braco < 0 ? 2.5 + Math.sin(t * 14 + l) * .25 : .35)); pt(c, pele, B, () => c.roundRect(-6, -3, 12, 25, 6)); if (tipo === 'preguica') linha(c, TINTA, 2.4, () => { for (const k of [-3, 0, 3]) { c.moveTo(k, 21); c.lineTo(k, 26); } }); c.restore(); } };
  braços(); pt(c, pele, B, () => { c.moveTo(-14, -44); c.bezierCurveTo(-28, -30, -28, -3, -10, -3); c.lineTo(10, -3); c.bezierCurveTo(28, -3, 28, -30, 14, -44); c.closePath(); }); el(c, 0, -19, 14, 15, claro);
  if (tipo === 'mimosa') { el(c, -17, -24, 5, 8, TINTA); el(c, 16, -13, 5, 6, TINTA); }
  if (tipo === 'onca') for (const [a, b] of [[-20, -26], [-19, -14], [20, -26], [19, -14]]) el(c, a, b, 3, 3.6, '#6d3a10');
  // calção de banho
  const CAL = { caramelo: '#2f7cf6', tuca: '#ff5d73', jaca: '#ffc928', mimosa: '#a57bff', preguica: '#2fdad3', onca: '#ff7bd0' }[tipo]; pt(c, CAL, B, () => { c.moveTo(-23, -17); c.quadraticCurveTo(0, -10, 23, -17); c.bezierCurveTo(24, -8, 18, -2, 10, -2); c.lineTo(2, -2); c.lineTo(0, -7); c.lineTo(-2, -2); c.lineTo(-10, -2); c.bezierCurveTo(-18, -2, -24, -8, -23, -17); }); el(c, -13, -9, 2.4, 2.4, '#fff'); el(c, 13, -9, 2.4, 2.4, '#fff'); el(c, 5, -11, 2, 2, '#fff'); el(c, -5, -11, 2, 2, '#fff');
  // cabeça
  c.translate(0, -66 + (q > .5 && !contente ? 2 + Math.sin(t * 7) : 0)); if (!contente) c.rotate(Math.sin(t * 1.7 + x) * .04 * (1 + q));
  const caiu = q > .5 && !contente;
  if (tipo === 'caramelo') {
    for (const l of [-1, 1]) { c.save(); c.translate(l * 23, -14); c.rotate(l * (caiu ? .1 : -.35)); el(c, l * 5, 11, 9, 18, mistura('#b86a1c', '#e02a10', q * .5), B); c.restore(); }
    pt(c, pele, B, () => c.roundRect(-29, -29, 58, 54, 26)); el(c, 0, 10, 18, 14, claro); el(c, 11, -8, 12, 13, claro); olhos(c, q, t, olha, 0, -7, 7.6, 12, contente); boca(c, q, t, 0, 14, 9, contente); pt(c, TINTA, 0, () => c.roundRect(-7, 2, 14, 9, 5)); el(c, -2, 4.5, 2, 1.4, '#fff');
  } else if (tipo === 'tuca') {
    pt(c, pele, B, () => { c.moveTo(-6, -26); c.quadraticCurveTo(-10, -42, 4, -40); c.quadraticCurveTo(0, -34, 6, -30); }); pt(c, pele, B, () => c.roundRect(-27, -30, 54, 54, 27)); el(c, 0, 8, 20, 17, claro); for (const l of [-1, 1]) el(c, l * 12, -8, 11, 11, mistura('#ff9a2e', '#ff3d1f', q * .5)); olhos(c, q, t, olha, 0, -8, 7, 12, contente);
    if (contente) pt(c, '#c22a4b', B, () => { c.moveTo(-9, 6); c.quadraticCurveTo(12, 26, 34, 20); c.lineTo(20, 4); }); if (caiu) pt(c, '#ff7d93', 2.4, () => c.roundRect(8, 12, 9, 14 + Math.sin(t * 9) * 2, 5));
    pt(c, mistura('#ffb52e', '#ff3d1f', q * .4), B, () => { c.moveTo(-11, 2); c.quadraticCurveTo(6, -14, 34, 0); c.quadraticCurveTo(45, 8, 40, 22); c.quadraticCurveTo(28, 10, -9, 13); c.closePath(); }); pt(c, TINTA, 0, () => { c.moveTo(35, 1); c.quadraticCurveTo(45, 8, 40, 22); c.quadraticCurveTo(36, 16, 30, 13); }); linha(c, 'rgba(255,255,255,.7)', 3, () => { c.moveTo(-2, 1); c.quadraticCurveTo(10, -6, 24, -1); });
  } else if (tipo === 'jaca') {
    for (const l of [-1, 1]) el(c, l * 14, -24, 12, 12, pele, B); pt(c, pele, B, () => { c.moveTo(-26, -18); c.quadraticCurveTo(0, -28, 26, -18); c.bezierCurveTo(38, 0, 38, 22, 24, 25); c.lineTo(-24, 25); c.bezierCurveTo(-38, 22, -38, 0, -26, -18); });
    for (const l of [-1, 1]) el(c, l * 14, -24, 9.5, 9.5, pele); olhos(c, q, t, olha, 0, -23, 7.6, 14, contente); el(c, -7, 0, 2.2, 3, TINTA); el(c, 7, 0, 2.2, 3, TINTA);
    if (contente) { boca(c, 0, t, 0, 9, 17, true); poli(c, '#fff', 0, [-14, 10, -8, 11, -11, 17]); poli(c, '#fff', 0, [14, 10, 8, 11, 11, 17]); } else { linha(c, TINTA, 3, () => { c.moveTo(-25, 10); c.quadraticCurveTo(0, caiu ? 8 : 20, 25, 10); }); for (const X of [-17, 17]) poli(c, '#fff', 1.6, [X - 4, 11, X + 4, 11, X, 18]); if (caiu) pt(c, '#ff7d93', 2.4, () => c.roundRect(-3, 11, 11, 13 + Math.sin(t * 9) * 2, 5)); }
  } else if (tipo === 'mimosa') {
    for (const l of [-1, 1]) { pt(c, '#ffe9b8', B, () => { c.moveTo(l * 10, -26); c.quadraticCurveTo(l * 12, -42, l * 24, -42); c.quadraticCurveTo(l * 22, -32, l * 20, -22); }); c.save(); c.translate(l * 27, -12); c.rotate(l * (caiu ? .7 : .1)); el(c, l * 8, 0, 12, 7, pele, B); el(c, l * 8, 1, 7, 3.5, claro); c.restore(); }
    pt(c, pele, B, () => c.roundRect(-26, -30, 52, 54, 22)); c.save(); c.beginPath(); c.roundRect(-24.5, -28.5, 49, 51, 21); c.clip(); el(c, 17, -14, 16, 19, TINTA); c.restore(); el(c, 0, 13, 24, 14, claro, B); el(c, -10, 9, 3, 2.4, TINTA); el(c, 10, 9, 3, 2.4, TINTA); olhos(c, q, t, olha, 0, -11, 7.4, 12, contente); boca(c, q, t, 0, 15, 8, contente); el(c, 0, 33, 7, 7, '#ffc928', B); linha(c, TINTA, 2.4, () => { c.moveTo(0, 34); c.lineTo(0, 39); });
  } else if (tipo === 'preguica') {
    pt(c, pele, B, () => c.roundRect(-30, -28, 60, 54, 27)); pt(c, claro, 0, () => c.roundRect(-23, -19, 46, 40, 20)); for (const l of [-1, 1]) { c.save(); c.translate(l * 12, -4); c.rotate(l * .5); el(c, l * 3, 2, 12, 7, '#5d4230'); c.restore(); } olhos(c, Math.max(q, contente ? 0 : .42), t, Object.assign({}, olha, { pele: '#5d4230' }), 0, -5, 6.6, 12, contente); el(c, 0, 5, 6, 4.4, TINTA); boca(c, q, t, 0, 12, 8, contente); linha(c, TINTA, 2.6, () => { c.moveTo(-6, -27); c.lineTo(-9, -35); c.moveTo(0, -28); c.lineTo(0, -37); c.moveTo(6, -27); c.lineTo(9, -34); });
  } else {
    for (const l of [-1, 1]) { el(c, l * 21, -24, 10, 10, pele, B); el(c, l * 21, -23, 5, 5, '#6d3a10'); }
    pt(c, pele, B, () => c.roundRect(-30, -29, 60, 54, 25)); for (const [a, b] of [[-23, -8], [-24, 6], [23, -8], [24, 6], [-7, -22], [7, -22], [0, -16]]) el(c, a, b, 3.2, 2.6, '#6d3a10'); el(c, -8, 12, 11, 9, claro); el(c, 8, 12, 11, 9, claro); olhos(c, q, t, olha, 0, -5, 7.6, 12, contente); boca(c, q, t, 0, 14, 8, contente); poli(c, '#d2436a', 2, [-6, 4, 6, 4, 0, 10]); linha(c, TINTA, 1.8, () => { for (const l of [-1, 1]) for (const k of [0, 5]) { c.moveTo(l * 15, 10 + k); c.lineTo(l * 31, 8 + k * 1.6); } });
  }
  // bochecha de quem está torrando, suor pingando
  if (q > .5) { c.globalAlpha = .75; el(c, -21, 8, 6, 4, '#ff2a1a'); el(c, 21, 8, 6, 4, '#ff2a1a'); c.globalAlpha = 1; for (const [a, d] of [[-27, 0], [28, .5]]) { const k = (t * .9 + d) % 1; gota(c, a, -20 + k * 26, 5.5 * (1 - k * .4), '#9fe4ff'); } }
  c.restore();
}
function gota(c, x, y, r, cor, borda) { pt(c, cor, borda === undefined ? 2 : borda, () => { c.moveTo(x, y - r * 1.7); c.bezierCurveTo(x + r * .25, y - r * .9, x + r, y - r * .35, x + r, y + r * .15); c.arc(x, y + r * .15, r, 0, PI); c.bezierCurveTo(x - r, y - r * .35, x - r * .25, y - r * .9, x, y - r * 1.7); }); }

// ---------- as armas d'água. Bico para cima, base em (0,0)
const ARMAS = [
  { id: 'esguicho', nome: 'Esguicho', custa: 0, bico: 66, jato: ['#5cc8ff', '#e9fbff'] }, { id: 'regador', nome: 'Regador da vovó', custa: 12, bico: 66, jato: ['#5be0c0', '#eafff9'] },
  { id: 'mangueira', nome: 'Mangueira do bombeiro', custa: 25, bico: 70, jato: ['#5cc8ff', '#ffffff'] }, { id: 'pistola', nome: 'Pistola turbo', custa: 40, bico: 72, jato: ['#8f8bff', '#f1efff'] },
  { id: 'baiacu', nome: 'Baiacu assustado', custa: 58, bico: 58, jato: ['#ffd24a', '#fffbe0'] }, { id: 'elefante', nome: 'Tromba do Tonico', custa: 76, bico: 76, jato: ['#ff8fd0', '#fff0fa'] }];
function arma(c, i, t, agua) {
  const B = 3.2; c.lineJoin = c.lineCap = 'round';
  if (i === 0) { ret(c, -8, -66, 16, 26, 4, '#ffc928', B); ret(c, -19, -44, 38, 58, 13, '#d9f4ff', B); c.save(); c.beginPath(); c.roundRect(-17, -42, 34, 54, 11); c.clip(); c.fillStyle = '#2f9bff'; const h = 54 * agua; pt(c, '#2f9bff', 0, () => { c.moveTo(-20, 14); c.lineTo(-20, 12 - h); c.quadraticCurveTo(-8, 12 - h - 4 * Math.sin(t * 6), 0, 12 - h); c.quadraticCurveTo(8, 12 - h + 4 * Math.sin(t * 6), 20, 12 - h); c.lineTo(20, 14); }); c.restore(); linha(c, '#fff', 4, () => { c.moveTo(-11, -34); c.lineTo(-11, -8); }); ret(c, -24, -24, 48, 12, 6, '#ff5d73', B); ret(c, -11, 12, 22, 30, 5, '#ff5d73', B); }
  else if (i === 1) { linha(c, TINTA, 13, () => c.ellipse(26, 0, 17, 24, 0, -1.6, 1.6)); linha(c, '#1d9e8a', 7, () => c.ellipse(26, 0, 17, 24, 0, -1.6, 1.6)); poli(c, '#1d9e8a', B, [-8, -16, -5, -54, 5, -54, 8, -16]); el(c, 0, -58, 18, 8, '#8df0da', B); for (const x of [-9, -3, 3, 9]) el(c, x, -58, 1.7, 1.7, TINTA); pt(c, '#2fc9ae', B, () => c.roundRect(-26, -26, 52, 66, 12)); el(c, 0, 4, 12, 12, '#fff'); for (let k = 0; k < 6; k++) el(c, Math.cos(k * TAU / 6) * 8, 4 + Math.sin(k * TAU / 6) * 8, 5, 5, '#ff7bd0'); el(c, 0, 4, 5, 5, '#ffc928'); }
  else if (i === 2) { linha(c, TINTA, 25, () => { c.moveTo(0, 0); c.quadraticCurveTo(0, 26, 6, 60); }); linha(c, '#e5283c', 18, () => { c.moveTo(0, 0); c.quadraticCurveTo(0, 26, 6, 60); }); linha(c, '#fff', 3, () => { c.moveTo(-3, 6); c.quadraticCurveTo(-3, 26, 2, 60); }); poli(c, '#ffc928', B, [-15, 4, -9, -52, 9, -52, 15, 4]); poli(c, '#fff0a0', 0, [-9, 0, -6, -48, -1, -48, -2, 0]); ret(c, -13, -70, 26, 20, 5, '#e08a00', B); ret(c, -20, -6, 40, 14, 6, '#c3d2df', B); ret(c, 16, -26, 14, 11, 4, '#e5283c', B); }
  else if (i === 3) { ret(c, -7, -72, 14, 24, 3, '#c3d2df', B); ret(c, -22, -50, 44, 60, 15, '#7a4df0', B); ret(c, -13, -44, 10, 46, 5, '#b59bff'); el(c, 24, -20, 14, 22, '#5fffc8', B); el(c, -24, -20, 14, 22, '#5fffc8', B); linha(c, '#fff', 3, () => { c.moveTo(-28, -30); c.lineTo(-28, -16); c.moveTo(20, -30); c.lineTo(20, -16); }); for (const y of [-40, -28, -16]) ret(c, -1, y, 16, 6, 3, agua > .3 ? '#ffe14a' : '#ff5d73', 2); ret(c, -11, 8, 22, 32, 6, '#4a26b5', B); }
  else if (i === 4) { const r = 27 + agua * 7 + Math.sin(t * 5); for (let k = 0; k < 14; k++) { const a = k * TAU / 14; poli(c, '#e39a00', 2.6, [Math.cos(a - .14) * r, Math.sin(a - .14) * r - 14, Math.cos(a) * (r + 10), Math.sin(a) * (r + 10) - 14, Math.cos(a + .14) * r, Math.sin(a + .14) * r - 14]); } el(c, 0, -14, r, r, '#ffd24a', B); el(c, 0, 2, r * .74, r * .5, '#fff6d8'); for (const l of [-1, 1]) { el(c, l * 14, -16, 9, 9, '#fff', 2.6); el(c, l * 14, -19, 4, 5, TINTA); poli(c, '#e39a00', 2.6, [l * r * .9, -8, l * (r + 18), -18 + Math.sin(t * 12) * 5, l * (r + 14), 2]); } el(c, 0, -40, 9, 12, '#ff8a5c', B); el(c, 0, -46, 5, 4, '#8c1633', 2); }
  else { for (const l of [-1, 1]) { pt(c, '#8fa5c9', B, () => c.ellipse(l * 33, 2, 21, 26 + Math.sin(t * 4) * 1.5, l * .2, 0, TAU)); el(c, l * 34, 4, 12, 17, '#ffb3cf', 0, l * .2); } pt(c, '#a5bade', B, () => c.roundRect(-28, -24, 56, 62, 26)); linha(c, TINTA, 25, () => { c.moveTo(0, 6); c.quadraticCurveTo(-6 + Math.sin(t * 3) * 3, -34, 0, -66); }); linha(c, '#a5bade', 18.6, () => { c.moveTo(0, 6); c.quadraticCurveTo(-6 + Math.sin(t * 3) * 3, -34, 0, -66); }); el(c, 0, -71, 11, 5.5, '#ffb3cf', B); linha(c, 'rgba(23,32,74,.45)', 2.4, () => { for (const y of [-14, -28, -42]) { c.moveTo(-9, y); c.lineTo(5, y + 1); } }); for (const l of [-1, 1]) { el(c, l * 17, -6, 6, 7, '#fff', 2.4); el(c, l * 17, -8, 3, 4, TINTA); } }
}

// ---------- o Solão, que tomou café demais
function solao(c, x, y, r, o) {
  o = o || {}; const t = o.t || 0, f = o.fantasia || 0, br = o.brabo ? 1 : 0, d = o.dormindo, cor = o.pisca ? '#ffe68a' : d ? '#ffb45e' : br ? '#ff7a1a' : '#ffc21f';
  c.save(); c.translate(x, y); c.lineJoin = c.lineCap = 'round'; const e = 1 + Math.sin(t * (br ? 16 : 4)) * .025; c.scale(e, 2 - e);
  c.save(); c.rotate(t * (d ? .1 : .5)); for (let i = 0; i < 12; i++) { c.rotate(TAU / 12); const L = r * (1.34 + (i % 2 ? .14 : 0) + Math.sin(t * 8 + i * 2) * .05); pt(c, i % 2 ? '#ff5a1f' : '#ff9a1f', r * .055, () => { c.moveTo(-r * .2, -r * .9); c.quadraticCurveTo(-r * .06, -L, r * .1, -L); c.quadraticCurveTo(r * .02, -r * 1.1, r * .22, -r * .9); }); } c.restore();
  el(c, 0, 0, r, r, cor, r * .06); c.save(); c.beginPath(); c.arc(0, 0, r * .97, 0, TAU); c.clip(); c.globalAlpha = .3; pt(c, '#c22a00', 0, () => { c.arc(0, 0, r * 1.4, 0, TAU); c.ellipse(-r * .12, -r * .16, r * .98, r * .98, 0, 0, TAU, true); }); c.globalAlpha = .6; el(c, -r * .62, r * .22, r * .2, r * .13, '#ff4d2a'); el(c, r * .62, r * .22, r * .2, r * .13, '#ff4d2a'); c.restore();
  for (const l of [-1, 1]) {
    if (d) { linha(c, TINTA, r * .07, () => c.arc(l * r * .36, -r * .12, r * .2, .15, PI - .15)); continue; }
    if (o.zonzo) { linha(c, TINTA, r * .07, () => { for (let k = 0; k < 20; k++) { const a = k * .7 + t * 8, q = k * r * .012; c.lineTo(l * r * .36 + Math.cos(a) * q, -r * .14 + Math.sin(a) * q); } }); continue; }
    el(c, l * r * .36, -r * .14, r * .26, r * .3, '#fff', r * .05); linha(c, '#ff6a5a', r * .022, () => { for (const a of [2.6, 3.5, .3, -.5]) { c.moveTo(l * r * .36 + Math.cos(a) * r * .24, -r * .14 + Math.sin(a) * r * .27); c.lineTo(l * r * .36 + Math.cos(a + .3) * r * .13, -r * .14 + Math.sin(a + .3) * r * .13); } });
    el(c, l * r * .36 + (o.olha || 0) * r * .09, -r * .1, r * .09, r * .1, TINTA); poli(c, TINTA, 0, [l * r * .1, -r * .32, l * r * .66, -r * (.6 + br * .06), l * r * .64, -r * .44, l * r * .12, -r * .2]);
  }
  if (o.aberta) { el(c, 0, r * .44, r * .4, r * .36, '#7a0d26', r * .06); el(c, 0, r * .62, r * .24, r * .13, '#ff7d93'); poli(c, '#fff', 0, [-r * .26, r * .2, r * .26, r * .2, r * .18, r * .28, -r * .18, r * .28]); }
  else if (d) { el(c, 0, r * .4, r * .1, r * .12, '#7a0d26', r * .04); }
  else if (o.zonzo) linha(c, TINTA, r * .07, () => { c.moveTo(-r * .32, r * .44); c.quadraticCurveTo(-r * .16, r * .3, 0, r * .44); c.quadraticCurveTo(r * .16, r * .58, r * .32, r * .44); });
  else { pt(c, '#fff', r * .055, () => { c.moveTo(-r * .42, r * .3); c.quadraticCurveTo(0, r * .44, r * .42, r * .3); c.quadraticCurveTo(r * .34, r * .68, 0, r * .68); c.quadraticCurveTo(-r * .34, r * .68, -r * .42, r * .3); }); linha(c, TINTA, r * .035, () => { for (const k of [-.2, 0, .2]) { c.moveTo(r * k, r * .37); c.lineTo(r * k * .9, r * .65); } }); }
  // cada mundo, uma fantasia
  const b = r * .055;
  if (f === 0) { el(c, 0, -r * .8, r * .95, r * .2, '#f2cf7a', b); pt(c, '#f7dc96', b, () => { c.moveTo(-r * .5, -r * .82); c.quadraticCurveTo(-r * .46, -r * 1.4, 0, -r * 1.36); c.quadraticCurveTo(r * .46, -r * 1.4, r * .5, -r * .82); c.quadraticCurveTo(0, -r * .7, -r * .5, -r * .82); }); linha(c, '#e5283c', r * .12, () => { c.moveTo(-r * .47, -r * .92); c.quadraticCurveTo(0, -r * .8, r * .47, -r * .92); }); }
  if (f === 1) { if (!d) { for (const l of [-1, 1]) { pt(c, '#20264f', b, () => c.roundRect(l * r * .36 - r * .3, -r * .36, r * .6, r * .42, r * .16)); linha(c, '#7cc4ff', r * .06, () => { c.moveTo(l * r * .36 - r * .14, -r * .06); c.lineTo(l * r * .36 + r * .02, -r * .28); }); } linha(c, TINTA, r * .08, () => { c.moveTo(-r * .08, -r * .24); c.lineTo(r * .08, -r * .24); }); } pt(c, '#fff', b, () => c.ellipse(0, r * .12, r * .13, r * .1, 0, 0, TAU)); }
  if (f === 2) { pt(c, '#a5652a', b, () => { c.moveTo(-r * .98, -r * .58); c.quadraticCurveTo(-r * .8, -r * 1.7, 0, -r * 1.42); c.quadraticCurveTo(r * .8, -r * 1.7, r * .98, -r * .58); c.quadraticCurveTo(0, -r, -r * .98, -r * .58); }); for (const k of [-.5, 0, .5]) { const X = r * k, Y = -r * 1.1 + Math.abs(k) * r * .1; poli(c, '#ffe14a', r * .03, Array.from({ length: 20 }, (_, i) => { const n = i >> 1, a = n * TAU / 10 - PI / 2, q = n % 2 ? r * .06 : r * .15; return i % 2 ? Y + Math.sin(a) * q : X + Math.cos(a) * q; })); } }
  if (f === 3) { pt(c, '#2f7cf6', b, () => { c.moveTo(-r * .86, -r * .5); c.quadraticCurveTo(-r * .8, -r * 1.22, 0, -r * 1.22); c.quadraticCurveTo(r * .8, -r * 1.22, r * .86, -r * .5); c.quadraticCurveTo(0, -r * .84, -r * .86, -r * .5); }); pt(c, '#1450b8', b, () => { c.moveTo(-r * .3, -r * .72); c.quadraticCurveTo(r * .3, -r * .78, r * .86, -r * .5); c.quadraticCurveTo(r * 1.2, -r * .56, r * 1.24, -r * .4); c.quadraticCurveTo(r * .5, -r * .48, -r * .3, -r * .72); }); }
  if (f === 4) { poli(c, '#ffe14a', b, [-r * .62, -r * .72, -r * .74, -r * 1.42, -r * .34, -r * 1.12, 0, -r * 1.6, r * .34, -r * 1.12, r * .74, -r * 1.42, r * .62, -r * .72]); el(c, 0, -r * 1.06, r * .1, r * .12, '#e5283c', r * .03); el(c, -r * .4, -r * .94, r * .07, r * .08, '#2fdad3', r * .03); el(c, r * .4, -r * .94, r * .07, r * .08, '#2fdad3', r * .03); }
  if (!d && !o.semCafe) { c.save(); c.translate(-r * 1.12, r * .55 + Math.sin(t * 9) * r * .03); c.rotate(-.12); linha(c, TINTA, r * .17, () => c.arc(-r * .25, 0, r * .15, 0, TAU)); linha(c, '#fff', r * .07, () => c.arc(-r * .25, 0, r * .15, 0, TAU)); pt(c, '#fff', b, () => c.roundRect(-r * .25, -r * .24, r * .5, r * .5, r * .1)); el(c, 0, -r * .22, r * .25, r * .08, '#5a2c10', b * .8); linha(c, 'rgba(255,255,255,.8)', r * .05, () => { for (const k of [-.1, .1]) { c.moveTo(r * k, -r * .36); c.quadraticCurveTo(r * (k + .08), -r * .46, r * k, -r * .56 - Math.sin(t * 5) * r * .04); } }); c.restore(); }
  c.restore();
}
G.Arte = { TINTA, CORES, BALOES, BICHOS, NOMES, ARMAS, mistura, el, pt, poli, ret, linha, sorteio, gota, bicho, arma, solao, baldeChapeu, TAU, PI };
})(typeof window !== 'undefined' ? window : globalThis);
