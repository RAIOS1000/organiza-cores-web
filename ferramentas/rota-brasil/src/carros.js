// Carrinhos próprios (nenhum modelo real). v = velocidade, g = curva, t = turbo, terra = fora do asfalto.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Massa } from './massa.js';
import { lim, mist } from './pista.js';
export const CARROS = [
  { id: 'cerradinho', nome: 'Cerradinho GT', preco: 0, st: { v: 1, g: 1, t: 1, terra: 1 }, d: 'Compacto e equilibrado. Bom para começar.' },
  { id: 'poeira', nome: 'Poeira GT', preco: 300, st: { v: .985, g: 1.03, t: 1, terra: 1.3 }, d: 'GT de rali: quase não perde velocidade fora do asfalto.' },
  { id: 'vento', nome: 'Vento GT', preco: 500, st: { v: 1, g: 1.1, t: 1, terra: 1.1 }, d: 'Leve, com motor no meio. Vira mais fácil.' },
  { id: 'boiadeira', nome: 'Boiadeira GT', preco: 700, st: { v: 1.01, g: .98, t: 1.18, terra: 1.1 }, d: 'Capô longo e motorzão: o turbo mais forte.' },
  { id: 'faisca', nome: 'Faísca GT', preco: 1200, st: { v: 1.045, g: 1.02, t: 1.05, terra: .9 }, d: 'Carro de corrida puro. O mais rápido no asfalto.' },
];
export const PINTURAS = [
  { id: 'terra', nome: 'Vermelho-terra', cor: 0xd8412f, preco: 0 }, { id: 'ipe', nome: 'Amarelo-ipê', cor: 0xffc21a, preco: 0 },
  { id: 'arara', nome: 'Azul-arara', cor: 0x2277d4, preco: 80 }, { id: 'pequi', nome: 'Verde-pequi', cor: 0x5fae35, preco: 80 }, { id: 'flor', nome: 'Rosa-ipê', cor: 0xee6fa6, preco: 120 },
  { id: 'noite', nome: 'Azul-noite', cor: 0x2b3566, preco: 120 }, { id: 'algodao', nome: 'Branco-algodão', cor: 0xf7f2e6, preco: 120 }, { id: 'ouro', nome: 'Ouro', cor: 0xe5a92a, preco: 600, brilho: 1 },
];


// ---- GTs originais: a lataria é uma superfície contínua gerada por seções, com pintura, vidros e faróis desenhados em cima ----
const RB = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, Math.min(w, h, d) < .22 ? 1 : 2, r), PR = 0x17171b, CZ = 0xc9ccd2, CARB = 0x1d1e23;
// z negativo é a frente. cab = [base do para-brisa, começo do teto, fim do teto, fim do vidro de trás]
const FORMA = {
  cerradinho: { f: -2.28, t: 2.2, w: 1.04, teto: 1.42, capo: .9, bico: .66, cauda: 1.06, cab: [-.95, -.2, 1.0, 1.85], ei: [-1.4, 1.38], rr: .43, para: .05, n: '7', asa: 1, faixa: 'dupla' },
  poeira: { lan: 'redonda', f: -2.25, t: 2.2, w: 1.08, teto: 1.5, capo: .98, bico: .76, cauda: 1.12, cab: [-.85, -.12, .95, 1.8], ei: [-1.38, 1.36], rr: .48, alto: .1, para: .08, n: '27', asa: 2, faixa: 'lado', farolTeto: 1 },
  vento: { lan: 'barra', f: -2.35, t: 2.25, w: 1.08, teto: 1.2, capo: .78, bico: .5, cauda: .98, cab: [-1.2, -.35, .35, 1.35], ei: [-1.45, 1.4], rr: .43, para: .09, n: '10', asa: 1, faixa: 'cunha', boca: 1 },
  boiadeira: { lan: 'tripla', f: -2.6, t: 2.35, w: 1.09, teto: 1.34, capo: .98, bico: .78, cauda: 1.06, cab: [-.55, .1, .95, 1.75], ei: [-1.62, 1.42], rr: .45, para: .05, n: '33', asa: 1, faixa: 'dupla', bocal: 1 },
  faisca: { lan: 'barra', f: -2.6, t: 2.45, w: 1.15, teto: 1.22, capo: .8, bico: .5, cauda: .98, cab: [-.85, -.1, .6, 1.65], ei: [-1.58, 1.48], rr: .44, para: .11, n: '1', asa: 3, faixa: 'cunha', boca: 1, grelha: 1 },
};
function secoes(o) { // cada seção: z, w, yl, ym, yb, wb, wr, yre, yr
  const W = o.w, [c0, c1, c2, c3] = o.cab, [e0, e1] = o.ei, P = o.para, q = [], pl = 2 * o.rr + .085 - (o.alto || 0);
  q.push([o.f, W * .8, .26, .4, o.bico - .1, W * .7, W * .42, o.bico - .04, o.bico - .03]);
  q.push([o.f + .1, W * .87, .2, .42, o.bico, W * .77, W * .45, o.bico + .02, o.bico + .035]);
  q.push([e0 - .42, W * .96, .19, .48, mist(o.bico, o.capo, .55) + P * .5, W * .86, W * .5, mist(o.bico, o.capo, .55), mist(o.bico, o.capo, .57)]);
  q.push([e0, W, .2, .52, Math.max(pl, o.capo + P * .4), W * .88, W * .52, o.capo - .05, o.capo - .03]);
  q.push([c0 - .02, W * .955, .19, .5, o.capo + .015, W * .86, W * .6, o.capo + .03, o.capo + .05]);
  q.push([c1, W * .95, .19, .5, o.capo + .04, W * .86, W * .58, o.teto - .055, o.teto - .012]);
  q.push([(c1 + c2) / 2, W * .955, .19, .5, o.capo + .06, W * .87, W * .585, o.teto - .04, o.teto]);
  q.push([c2, W * .985, .2, .52, o.capo + .09, W * .89, W * .55, o.teto - .07, o.teto - .025]);
  q.push([Math.max(e1, c2 + .25), W * 1.015, .21, .55, Math.max(pl, o.cauda + P * .15), W * .91, W * .52, mist(o.teto, o.cauda, .62), mist(o.teto, o.cauda, .55)]);
  q.push([Math.max(c3, e1 + .3), W * .99, .23, .56, o.cauda - .01, W * .87, W * .5, o.cauda + .015, o.cauda + .025]);
  q.push([o.t - .06, W * .93, .3, .58, o.cauda - .03, W * .82, W * .48, o.cauda - .005, o.cauda]);
  q.push([o.t, W * .88, .34, .58, o.cauda - .09, W * .78, W * .45, o.cauda - .06, o.cauda - .05]);
  const R = o.rr + .055; for (const s of q) for (const e of [e0, e1]) { const d = Math.abs(s[0] - e); if (d < R + .1) s[4] = Math.max(s[4], o.rr + Math.sqrt(Math.max(0, R * R - d * d)) + .1 - (o.alto || 0)); } return q; // o para-lama sempre passa por cima da roda
}
const VS = [0, .07, .3, .5, .78, 1];
function herm(xs, ys, x) { // curva suave que não passa do ponto
  const n = xs.length; let i = 0; while (i < n - 2 && x > xs[i + 1]) i++; const h = xs[i + 1] - xs[i] || 1, t = lim((x - xs[i]) / h, 0, 1), d = (k) => (ys[k + 1] - ys[k]) / (xs[k + 1] - xs[k] || 1), m = (k) => { if (k === 0) return d(0); if (k === n - 1) return d(n - 2); const a = d(k - 1), b = d(k); return a * b <= 0 ? 0 : 2 * a * b / (a + b); }; const t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h * m(i) + (3 * t2 - 2 * t3) * ys[i + 1] + (t3 - t2) * h * m(i + 1);
}
const curvaPonta = (o, x, z) => { const f = lim((o.f + .75 - z) / .75, 0, 1), t = lim((z - o.t + .6) / .6, 0, 1), k = (x / o.w) ** 2; return z + f * f * k * .34 - t * t * k * .2; };
function superficie(o) { // malha da carroceria com desenho plano: u ao longo do carro, v ao redor
  const q = secoes(o), zs = q.map((k) => k[0]), NZ = 46, NV = 17, al = o.alto || 0, p = [], uv = [], ix = [], L = o.t - o.f; const Z = []; for (let i = 0; i <= NZ; i++) { const t = i / NZ; Z.push(o.f + L * (t - Math.sin(t * Math.PI * 2) * .045)); } const anel = [];
  for (let i = 0; i <= NZ; i++) { const z = Z[i], g = (k) => herm(zs, q.map((s) => s[k]), z), w = g(1), yl = g(2), X = [w * .86, w * .97, w, g(5), g(6), 0], Y = [yl, yl + .035, g(3), g(4), g(7), g(8)], li = []; for (let j = -NV; j <= NV; j++) { const v = 1 - Math.abs(j) / NV, x = herm(VS, X, v) * Math.sign(-j || 1), y = herm(VS, Y, v) + al; li.push([x, y]); p.push(x, y, curvaPonta(o, x, z)); uv.push((z - o.f) / L, 1 - (j + NV) / (2 * NV) * .625); } anel.push(li); }
  const M = 2 * NV + 1; for (let i = 0; i < NZ; i++) for (let j = 0; j < M - 1; j++) { const a = i * M + j, b = a + 1, c = a + M, d = c + 1; ix.push(a, b, c, b, d, c); }
  const tampa = (li, z, frente) => { const b0 = p.length / 3, nx = 10; for (let j = 0; j <= NV; j++) for (let k = 0; k <= nx; k++) { const [x0, y] = li[j], x = mist(x0, -x0, k / nx); p.push(x, y, curvaPonta(o, x, z)); uv.push(x / 2.4 + .5, frente ? .375 - (1.15 - (y - al)) / 1 * .1875 : .1875 - (1.15 - (y - al)) / 1 * .1875); } for (let j = 0; j < NV; j++) for (let k = 0; k < nx; k++) { const a = b0 + j * (nx + 1) + k, b = a + 1, c = a + nx + 1, d = c + 1; frente ? ix.push(a, b, c, b, d, c) : ix.push(a, c, b, b, c, d); } };
  tampa(anel[0], Z[0], true); tampa(anel[NZ], Z[NZ], false); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
function lanternas(o) { const c = o.cauda, L = []; if (o.lan === 'barra') return [[-.82, c - .2, .82, c - .14, 6], [-.82, c - .3, -.6, c - .24, 5], [.6, c - .3, .82, c - .24, 5]]; for (const s of [-1, 1]) if (o.lan === 'redonda') for (const x of [.4, .68]) L.push([s * x - .1, c - .32, s * x + .1, c - .12, 19]); else if (o.lan === 'tripla') for (const x of [.36, .54, .72]) L.push([s * x - .07, c - .31, s * x + .07, c - .13, 5]); else L.push([Math.min(s * .3, s * .82), c - .28, Math.max(s * .3, s * .82), c - .17, 8]); return L; }
function pintura(o, cor) { // desenha pintura, vidros, vincos, número, faróis e lanternas
  const T = 1024, L = o.t - o.f, X = (z) => (z - o.f) / L * T, S = 640, hex = (c) => '#' + new THREE.Color(c).getHexString(), base = new THREE.Color(cor), esc = hex(base.clone().multiplyScalar(.32)), claro = base.getHSL({}).l > .72 ? '#c8322a' : '#f7f4ec', [c0, c1, c2, c3] = o.cab; let em;
  const tela = (f) => { const c = document.createElement('canvas'); c.width = c.height = T; f(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const lados = (g, f) => { for (const s of [0, 1]) { g.save(); if (s) { g.translate(0, S); g.scale(1, -1); } f(g, (v) => v * S / 2, s); g.restore(); } }; // v: 0 soleira, 1 centro do teto
  const pol = (g, Y, P, cor) => { g.beginPath(); P.forEach(([z, v], i) => i ? g.lineTo(X(z), Y(v)) : g.moveTo(X(z), Y(v))); g.closePath(); if (cor) { g.fillStyle = cor; g.fill(); } };
  const fx = (x) => (x / 2.4 + .5) * T, fy = (y, r) => S + (r ? 192 : 0) + (1.15 - y) * 192; // tampas da frente e de trás
  const map = tela((g) => {
    g.fillStyle = hex(cor); g.fillRect(0, 0, T, T);
    lados(g, (g, Y) => {
      if (o.faixa === 'dupla') { g.fillStyle = claro; g.fillRect(0, Y(.86), T, Y(.1)); pol(g, Y, [[o.f, .1], [o.t, .1], [o.t, .15], [o.f, .13]], claro); }
      if (o.faixa === 'cunha') { pol(g, Y, [[-.2, .07], [o.t, .07], [o.t, .5], [1.2, .42], [.5, .28]], claro); pol(g, Y, [[-.45, .07], [-.28, .07], [.42, .28], [1.15, .43], [1.05, .44], [.32, .3]], esc); pol(g, Y, [[o.f, .8], [c0, .9], [c0, 1], [o.f, 1]], claro); }
      if (o.faixa === 'lado') { pol(g, Y, [[o.f, .1], [o.t, .1], [o.t, .36], [.9, .3], [o.f, .2]], claro); pol(g, Y, [[o.f, .2], [.9, .3], [o.t, .36], [o.t, .4], [.9, .34], [o.f, .235]], esc); g.fillStyle = esc; g.fillRect(X(o.f), Y(.62), X(c0) - 30, Y(.38)); }
      g.fillStyle = '#121216'; g.fillRect(0, 0, T, Y(.07));
      // vidros
      const vid = (P) => { pol(g, Y, P, '#0b0d11'); g.lineJoin = 'round'; g.lineWidth = 5; g.strokeStyle = '#08090b'; g.stroke(); }, brilho = (P, a = .5) => { g.save(); pol(g, Y, P); g.clip(); const k = g.createLinearGradient(0, Y(.5), 0, Y(1)); k.addColorStop(0, `rgba(70,96,122,${a})`); k.addColorStop(1, 'rgba(18,26,36,.4)'); g.fillStyle = k; g.fillRect(0, 0, T, S); g.restore(); };
      const pb = [[c0 + .02, .555], [c0, 1], [c1 - .06, 1], [c1 - .06, .8], [c0 + .2, .57]], la = [[c0 + .36, .53], [c1 + .1, .75], [c2 - .02, .755], [c2 + .42, .56], [c2 + .2, .525]], tr = [[c2 + .1, .8], [c2 + .1, 1], [c3 - .1, 1], [c3 - .12, .72], [c2 + .5, .7]]; for (const P of [pb, la, tr]) { vid(P); brilho(P); } g.fillStyle = hex(cor); g.fillRect(X((c1 + c2) / 2 + .12), Y(.52), 8, Y(.25)); if (o.grelha || o.boca) { g.fillStyle = '#0a0a0d'; for (let i = 0; i < 5; i++) g.fillRect(X(c2 + .28 + i * .16), Y(.74), 9, Y(.26)); }
      // vincos: porta, capô, tampa
      const lin = (P, w = 2.4, c = 'rgba(8,8,14,.72)') => { g.lineWidth = w; g.strokeStyle = c; g.beginPath(); P.forEach(([z, v], i) => i ? g.lineTo(X(z), Y(v)) : g.moveTo(X(z), Y(v))); g.stroke(); }; const pf = c0 + .42, pt = c2 - .1; lin([[pf, .5], [pf - .05, .3], [pf + .02, .1], [pt - .1, .1], [pt, .3], [pt + .04, .52]]); lin([[o.f + .22, .6], [c0 - .1, .56], [c0 - .06, 1]]); lin([[o.f + .16, 1], [o.f + .22, .6]]); lin([[c3 + .02, 1], [c3 + .04, .58], [o.t, .56]]); lin([[pf, .335], [pt, .345]], 5, 'rgba(255,255,255,.16)'); lin([[pf, .32], [pt, .33]], 3, 'rgba(0,0,0,.2)'); g.fillStyle = '#0c0c10'; g.fillRect(X(pt - .28), Y(.4), 32, 7);
      // entradas de ar
      if (o.boca) pol(g, Y, [[.42, .2], [.95, .46], [.98, .3], [.8, .18]], '#0a0a0d'); for (let i = 0; i < 4; i++) pol(g, Y, [[o.ei[0] + .52 + i * .07, .22], [o.ei[0] + .55 + i * .07, .22], [o.ei[0] + .62 + i * .07, .4], [o.ei[0] + .59 + i * .07, .4]], '#0a0a0d'); if (o.grelha || o.bocal) for (let i = 0; i < 4; i++) pol(g, Y, [[o.ei[0] + .1 + i * .12, .66], [o.ei[0] + .15 + i * .12, .66], [o.ei[0] + .1 + i * .12, .82], [o.ei[0] + .05 + i * .12, .82]], '#0a0a0d');
      // farol que sobe pelo para-lama
      pol(g, Y, [[o.f, .4], [o.f + .1, .38], [o.f + .5, .5], [o.f + .34, .62], [o.f, .6]], '#0d0f14'); pol(g, Y, [[o.f + .02, .46], [o.f + .4, .525], [o.f + .3, .575], [o.f + .02, .56]], '#e9f1fa');
      pol(g, Y, [[o.t - .16, .38], [o.t, .36], [o.t, .56], [o.t - .1, .54]], '#b3130f');
    });
    // número na porta e no capô
    const num = (x, y, r, gi, vir) => { g.save(); g.translate(x, y); g.rotate(gi); g.fillStyle = '#fbfaf5'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.fillStyle = '#16161a'; g.font = `${r * 1.25}px Shrikhand,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.n, 0, r * .08); g.restore(); }; const mz = X((c0 + .42 + c2 - .1) / 2) - 20; num(mz, S * .117, 40, Math.PI); num(mz, S - S * .117, 40, 0); if (!o.bocal) num(X((o.f + c0) / 2 + .1), S / 2, 42, -Math.PI / 2);
    // frente
    const rr = (x0, y0, x1, y1, r, c, tr) => { g.fillStyle = c; g.beginPath(); g.roundRect(fx(x0), fy(y1, tr), fx(x1) - fx(x0), fy(y0, tr) - fy(y1, tr), r); g.fill(); }; const b = o.bico; rr(-.62, .24, .62, b - .14, 16, '#0a0a0d'); g.strokeStyle = '#34353c'; g.lineWidth = 2; for (let i = 0; i < 26; i++) { g.beginPath(); g.moveTo(fx(-.6 + i * .048), fy(.25)); g.lineTo(fx(-.6 + i * .048), fy(b - .15)); g.stroke(); } for (let y = .28; y < b - .16; y += .05) { g.beginPath(); g.moveTo(fx(-.6), fy(y)); g.lineTo(fx(.6), fy(y)); g.stroke(); } for (const s of [-1, 1]) { rr(s > 0 ? .66 : -.92, .24, s > 0 ? .92 : -.66, .38, 8, '#0a0a0d'); rr(s > 0 ? .5 : -.98, b - .2, s > 0 ? .98 : -.5, b - .05, 7, '#0d0f14'); rr(s > 0 ? .54 : -.94, b - .16, s > 0 ? .94 : -.54, b - .09, 5, '#e9f1fa'); } rr(-1.2, .1, 1.2, .24, 0, '#101014');
    // traseira
    const c = o.cauda; rr(-1.2, .1, 1.2, .5, 0, '#101014', 1); rr(-.84, c - .34, .84, c - .1, 12, '#0b0b0f', 1); for (const [x0, y0, x1, y1, r] of lanternas(o)) { rr(x0, y0, x1, y1, r, '#e01c14', 1); rr(x0 + .02, (y0 + y1) / 2 + .01, x1 - .02, y1 - .015, r / 2, '#ff6a50', 1); } if (o.lan !== 'barra') { g.strokeStyle = '#2c2d33'; g.lineWidth = 2; for (let i = 0; i < 9; i++) { const y = fy(c - .32 + i * .024, 1); g.beginPath(); g.moveTo(fx(-.26), y); g.lineTo(fx(.26), y); g.stroke(); } } rr(-.3, .53, .3, .66, 4, '#f3f3ee', 1); g.fillStyle = '#23407a'; g.fillRect(fx(-.27), fy(.65, 1), fx(.27) - fx(-.27), 6); g.fillStyle = '#1a1a1e'; g.font = '700 17px Barlow,Arial'; g.textAlign = 'center'; g.fillText('ROTA ' + o.n, fx(0), fy(.55, 1));
  });
  const luz = tela((g) => { g.fillStyle = '#000'; g.fillRect(0, 0, T, T); lados(g, (g, Y) => { pol(g, Y, [[o.f + .02, .46], [o.f + .4, .525], [o.f + .3, .575], [o.f + .02, .56]], '#dfeaff'); pol(g, Y, [[o.t - .12, .4], [o.t, .38], [o.t, .54], [o.t - .08, .52]], '#7a0804'); }); const q = (x0, y0, x1, y1, c, tr) => { g.fillStyle = c; g.fillRect(fx(x0), fy(y1, tr), fx(x1) - fx(x0), fy(y0, tr) - fy(y1, tr)); }; for (const s of [-1, 1]) { q(s > 0 ? .54 : -.94, o.bico - .16, s > 0 ? .94 : -.54, o.bico - .09, '#dfeaff'); } for (const [x0, y0, x1, y1] of lanternas(o)) q(x0, y0, x1, y1, '#a00c06', 1); }); return { map, luz };
}
let MT; function mats() { const S = THREE.MeshStandardMaterial; return MT ||= { cromo: new S({ vertexColors: true, roughness: .2, metalness: .9, envMapIntensity: 1.3 }), parede: new S({ vertexColors: true, roughness: .5, envMapIntensity: .8, side: THREE.DoubleSide }), luzinha: new THREE.MeshBasicMaterial({ vertexColors: true }), roda: new S({ vertexColors: true, roughness: .42, metalness: .25, envMapIntensity: .9, side: THREE.DoubleSide }), forro: new THREE.MeshBasicMaterial({ color: 0x08080b, side: THREE.BackSide }) }; }
const guarda = {}; // a forma e a pintura de cada carro são feitas uma vez só
function lataria(id, cor, brilho) {
  const o = FORMA[id], g = guarda[id] ||= superficie(o), k = id + cor; const p = guarda[k] ||= pintura(o, cor), R = o.rr + .055; const m = new THREE.MeshPhysicalMaterial({ map: p.map, emissiveMap: p.luz, emissive: 0xffffff, emissiveIntensity: .9, roughness: brilho ? .25 : .36, metalness: brilho ? .7 : .22, clearcoat: 1, clearcoatRoughness: .03, envMapIntensity: 1.25, side: THREE.DoubleSide });
  m.onBeforeCompile = (s) => { s.uniforms.arco = { value: new THREE.Vector4(o.ei[0], o.ei[1], o.rr, R) }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;uniform vec4 arco;').replace('#include <map_fragment>', `#include <map_fragment>
float dA=min(length(vec2(vO.z-arco.x,vO.y-arco.z)),length(vec2(vO.z-arco.y,vO.y-arco.z)));if(abs(vO.x)>${(o.w * .84).toFixed(3)}&&dA<arco.w)discard;if(vO.z>arco.y&&abs(vO.x)>${(o.w * .6).toFixed(3)}&&vO.y<${(.47 + (o.alto || 0)).toFixed(3)}+max(0.,(abs(vO.x)-${(o.w * .6).toFixed(3)})*-.25))discard;if(abs(vO.x)>.5)diffuseColor.rgb*=smoothstep(arco.w+.0,arco.w+.05,dA)*.75+.25;if(!gl_FrontFacing)diffuseColor.rgb=vec3(.01);`); }; m.customProgramCacheKey = () => 'gt' + o.w; return new THREE.Mesh(g, m);
}
const rodas0 = {}; function roda(rr, larg) { // pneu baixo, aro de dez raios e disco de freio
  const kk = rr + '|' + larg; if (rodas0[kk]) return rodas0[kk]; const m = new Massa(), l = larg / 2, L = (p, k = 30) => toCreasedNormals(new THREE.LatheGeometry(p.map(([r, y]) => new THREE.Vector2(r, y)), k), .6), A = rr * .76;
  m.poe(L([[A, -l], [rr * .9, -l * 1.03], [rr * .985, -l * .86], [rr, -l * .6], [rr, l * .6], [rr * .985, l * .86], [rr * .9, l * 1.03], [A, l]]), 0, 0, 0, 1, 1, 1, 0x141417, { luz: 0 });
  m.poe(L([[A * 1.02, -l * .96], [A * .95, -l * .8], [A * .93, l * .8], [A * 1.02, l * .96]]), 0, 0, 0, 1, 1, 1, 0x9a9da6, { luz: 0 });
  for (const s of [-1, 1]) { m.poe('cil', 0, s * l * .2 - .012, 0, A * .74, .024, A * .74, 0x77787f, { luz: 0 }); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; m.poe('caixa', Math.cos(a) * A * .55, s * l * .74 - .02, Math.sin(a) * A * .55, A * .86, .04, A * .1, 0xaeb2bb, { ry: -a, luz: 0 }); } m.poe('cil', 0, s * l * .78 - .03, 0, A * .2, .06, A * .2, 0x2a2a30, { luz: 0 }); const aro = new THREE.TorusGeometry(A * .985, .017, 5, 30).toNonIndexed(); m.poe(aro, 0, s * l * .96, 0, 1, 1, 1, 0xe3e5ea, { rx: Math.PI / 2, luz: 0 }); }
  return rodas0[kk] = m.geo().rotateZ(Math.PI / 2);
}
export const matSombra = (() => { let q; return (dir, mo) => { q ||= new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, stencilWrite: true, stencilRef: 1, stencilFunc: THREE.NotEqualStencilFunc, stencilZPass: THREE.ReplaceStencilOp, uniforms: { d: { value: new THREE.Vector2() }, mo: { value: Array.from({ length: 6 }, () => new THREE.Vector4(0, 0, 1, 0)) } }, vertexShader: 'uniform vec2 d;uniform vec4 mo[6];float A(vec2 c){float h=0.;for(int i=0;i<6;i++){vec2 e=(c-mo[i].xy)/mo[i].z;float q=max(1.-dot(e,e),0.);h+=mo[i].w*q*q;}return h;}void main(){vec4 p=vec4(position,1.);\n#ifdef USE_INSTANCING\np=instanceMatrix*p;\n#endif\np=modelMatrix*p;p.xz-=d*max(p.y-.15-A(p.xz),0.);p.y=.168+A(p.xz);gl_Position=projectionMatrix*viewMatrix*p;}', fragmentShader: 'void main(){gl_FragColor=vec4(.07,.045,.13,.44);}' }); if (dir) { q.uniforms.d.value.set(dir.x / dir.y, dir.z / dir.y); q.uniforms.mo.value.forEach((v, i) => { const m = mo?.[i]; m ? v.set(m.x, m.z, m.r, m.h) : v.set(0, 0, 1, 0); }); } return q; }; })();
export function sombraDe(g) { const m = new THREE.Mesh(g, matSombra()); m.renderOrder = 2; m.frustumCulled = false; return m; }
export function fazCarro(id, cor, capacete = 0xffffff, brilho = 0) {
  const g = new THREE.Group(), corpo = new THREE.Group(), o = FORMA[id], M = mats(), al = o.alto || 0, m = new Massa(), P = (w, h, d, r, x, y, z, c, q) => m.poe(RB(w, h, d, r), x, y + al, z, 1, 1, 1, c, { luz: 0, ...q }), W = o.w, CM = { mat: 'cromo' };
  // carbono: lâmina da frente, saias, difusor; aerofólio, retrovisores e escapamentos
  P(W * 1.78, .045, .5, .02, 0, .15, o.f + .2, CARB); for (const s of [-1, 1]) { P(.05, .13, .4, .02, s * W * .88, .2, o.f + .3, CARB); P(.1, .1, o.ei[1] - o.ei[0] - 1.15, .03, s * W * .95, .17, (o.ei[0] + o.ei[1]) / 2, CARB); P(.2, .12, .11, .045, s * (W * .93), o.capo + .17, o.cab[0] + .42, cor); P(.16, .03, .04, .012, s * W * .84, o.capo + .11, o.cab[0] + .44, CARB); m.poe('cil', s * .44, .27 + al, o.t - .02, .075, .16, .075, CZ, { ...CM, rx: Math.PI / 2, luz: 0 }).poe('cil', s * .44, .27 + al, o.t + .005, .055, .16, .055, 0x050507, { rx: Math.PI / 2, luz: 0 }); }
  P(W * 1.5, .05, .42, .02, 0, .2, o.t - .12, CARB); for (let i = -2; i <= 2; i++) P(.03, .16, .42, .01, i * .2, .24, o.t - .08, CARB);
  P(W * 1.5, .16, o.t - o.f - .7, .05, 0, .25, 0, 0x0a0a0c);
  if (o.asa === 1) P(W * 1.5, .045, .28, .02, 0, o.cauda + .05, o.t - .14, cor, { rx: .16 });
  if (o.asa > 1) { const ya = o.asa === 3 ? 1.36 : 1.52, z = o.t - .1, lw = W * 1.84; P(lw, .045, .36, .02, 0, ya, z, CARB, { rx: .14 }); P(lw, .03, .12, .012, 0, ya + .07, z + .17, cor, { rx: .5 }); for (const s of [-1, 1]) { P(.03, .24, .46, .012, s * lw / 2, ya, z, cor); P(.04, ya - o.cauda + .04, .16, .015, s * .5, (ya + o.cauda) / 2 - .02, z - .06, CARB, { rx: -.12 }); } }
  if (o.farolTeto) for (const s of [-.45, -.15, .15, .45]) { m.poe('cil', s, o.capo - .07 + al, o.f + .42, .1, .1, .1, PR, { rx: Math.PI / 2, luz: 0 }).poe('bolam', s, o.capo - .02 + al, o.f + .4, .08, .08, .04, 0xfff3c8, { mat: 'luzinha', luz: 0 }); }
  if (o.farolTeto) for (const s of [-1, 1]) P(.34, .36, .03, .01, s * W * .82, .24, o.ei[1] + .62, 0xc8322a);
  if (o.bocal) P(.56, .13, .7, .05, 0, o.capo + .06, o.ei[0] + .45, cor), P(.46, .07, .05, .02, 0, o.capo + .075, o.ei[0] + .1, 0x050507);
  if (o.boca) P(.34, .12, .5, .05, 0, o.teto + .03, o.cab[2] - .15, cor), P(.27, .07, .04, .015, 0, o.teto + .045, o.cab[2] - .4, 0x050507);
  const la = lataria(id, cor, brilho); la.receiveShadow = true; corpo.add(la); for (const q of m.malhas(M).children) { q.castShadow = false; q.matrixAutoUpdate = true; corpo.add(q); } g.add(corpo);
  const lr = .34, gr = roda(o.rr, lr), rodas = [], fo = guarda['f' + id] ||= new THREE.CylinderGeometry(o.rr + .06, o.rr + .06, .52, 22, 1, true).rotateZ(Math.PI / 2);
  for (const [x, z] of [[-1, 0], [1, 0], [-1, 1], [1, 1]]) { const p = new THREE.Group(), w = new THREE.Mesh(gr, M.roda), xx = x * (W * (z ? 1.0 : .985) - lr / 2 - .005); w.receiveShadow = true; p.position.set(xx, o.rr, o.ei[z]); p.add(w); g.add(p); rodas.push({ p, w, frente: !z }); const f = new THREE.Mesh(fo, M.forro); f.position.set(x * (W - .36), o.rr, o.ei[z]); corpo.add(f); }
  const so = new THREE.Mesh(guarda.chao ||= new THREE.PlaneGeometry(3, 5.9).rotateX(-Math.PI / 2), sombraMat()); so.position.y = .16; so.renderOrder = 2; const sg = guarda['s' + id] ||= (() => { const t = la.geometry.toNonIndexed(), q = m.tudo(), a = t.attributes.position.array, b = q.attributes.position.array, v = new Float32Array(a.length + b.length); v.set(a); v.set(b, a.length); return new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(v, 3)); })(); g.add(so, sombraDe(sg));
  g.userData = { corpo, rodas, so, rr: o.rr, luz: la.material }; return g;
}
let sm; function sombraMat() { if (sm) return sm; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), q = x.createRadialGradient(32, 32, 8, 32, 32, 32); q.addColorStop(0, 'rgba(18,10,28,.62)'); q.addColorStop(.6, 'rgba(18,10,28,.34)'); q.addColorStop(1, 'rgba(18,10,28,0)'); x.fillStyle = q; x.fillRect(0, 0, 64, 64); return sm = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }); }
