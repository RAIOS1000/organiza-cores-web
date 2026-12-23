// Constrói o cenário de uma fase a partir dos dados de fases.js.
import * as THREE from 'three';
import { Massa } from './massa.js';
import { sorteio, lim } from './pista.js';

const VIDRO = 0x35506b, LUZ = 0xffe08a, CREME = 0xfff3d6;
// ---- desenhos próprios dos marcos. Medidas em metros do jogo; a frente é o sul (z positivo) ----
function relogio(m, y, lado, r) { for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2, sx = Math.sin(a), cz = Math.cos(a), o = { rx: Math.PI / 2, ry: 0 }; const q = i % 2 ? { rz: Math.PI / 2 } : { rx: Math.PI / 2 };
  m.poe('cil', sx * lado, y - .15, cz * lado, r, .3, r, 0x6b4a35, q); m.poe('cil', sx * (lado + .08), y - .15, cz * (lado + .08), r * .84, .3, r * .84, 0xfffdf2, { ...q, luz: 0 });
  const px = i % 2 ? sx * (lado + .26) : 0, pz = i % 2 ? 0 : cz * (lado + .26); m.caixa(px, y, pz, i % 2 ? .08 : .16, r * .62, i % 2 ? .16 : .08, 0x2b2430); m.caixa(px + (i % 2 ? 0 : r * .22), y - .07, pz + (i % 2 ? r * .22 : 0), i % 2 ? .08 : r * .5, .15, i % 2 ? r * .5 : .08, 0x2b2430); } }
export const MARCOS = {
  torreRelogio(m, p, o) {
    const c = 0xf1d9ae, e = 0xc98d5e;
    m.caixa(0, 0, 0, 7, .5, 7, 0xd8c39a).caixa(0, .5, 0, 5.4, .5, 5.4, e).caixa(0, 1, 0, 4.2, 2.6, 4.2, c);
    m.caixa(0, 1, 2.12, 1.4, 1.9, .1, 0x5d4334); m.caixa(0, 3.6, 0, 3.4, 7.4, 3.4, c);
    for (const s of [-1, 1]) for (const t of [-1.05, 0, 1.05]) { m.caixa(t, 3.6, s * 1.78, .42, 7, .24, e); m.caixa(s * 1.78, 3.6, t, .24, 7, .42, e); }
    m.caixa(0, 11, 0, 4.3, .5, 4.3, e).caixa(0, 11.5, 0, 3.9, 3.4, 3.9, c); relogio(m, 13.2, 1.95, 1.35);
    m.caixa(0, 14.9, 0, 4.3, .45, 4.3, e).caixa(0, 15.35, 0, 3, .8, 3, c).caixa(0, 16.15, 0, 1.9, .8, 1.9, e).caixa(0, 16.95, 0, .8, 1, .8, c);
    p.solido(o.x, o.z, 3.4);
  },
  palacio(m, p, o) {
    const c = 0x8fc7a5, d = 0x6fae8b, b = CREME;
    m.caixa(0, 0, 0, 30, .6, 12, 0xe2d2ad).caixa(0, .6, 0, 28, 6.2, 9.5, c).caixa(0, 6.8, 0, 28.6, .5, 10, b);
    m.caixa(0, .6, .8, 10, 7.6, 10.4, d).caixa(0, 8.2, .8, 10.6, .5, 11, b).caixa(0, 8.7, 0, 6, 1.1, 7, c).caixa(0, 9.8, 0, 3, .7, 4, b);
    for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) for (const y of [1.5, 4.4]) m.caixa(s * (6.6 + i * 2.1), y, 0, 1.1, 1.7, 9.7, VIDRO); }
    for (let i = -2; i <= 2; i++) { m.caixa(i * 1.9, .6, 6.2, .5, 6.6, .5, b); m.caixa(i * 1.9, 1.4, .8, 1, 4.6, 10.6, VIDRO); m.caixa(i * 1.9, 1.4, -.8, 1, 4.6, 10.4, VIDRO); }
    m.caixa(0, 7.1, 5.6, 9.6, .5, 2.4, b);
    for (const s of [-1, 1]) { m.poe('cil8', s * 8, 0, -9, .09, 9, .09, 0xffffff); m.caixa(s * 8 + 1, 7.4, -9, 2, 1.3, .06, s < 0 ? 0x2e9e5b : 0xf2c230); }
    for (const x of [-10, -5, 0, 5, 10]) p.solido(o.x + x, o.z, 6);
  },
  coreto(m, p, o) {
    m.poe('cil', 0, 0, 0, 4.2, .5, 4.2, 0xd8c39a).poe('cil', 0, .5, 0, 3.6, .6, 3.6, 0xf1d9ae);
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; m.poe('cil8', Math.cos(a) * 3, 1.1, Math.sin(a) * 3, .22, 3, .22, CREME); }
    m.poe('cil', 0, 4.1, 0, 4, .5, 4, 0xc98d5e).poe('cil', 0, 4.6, 0, 2.9, .5, 2.9, 0xf1d9ae).poe('cil', 0, 5.1, 0, 1.6, .6, 1.6, 0xc98d5e); p.solido(o.x, o.z, 4.1);
  },
  teatro(m, p, o) { // cantos arredondados e faixas horizontais
    const c = 0xf6e3c0, e = 0xb5523b;
    m.caixa(0, 0, 0, 24, .5, 15, 0xd8c39a); m.caixa(0, .5, 0, 16, 7, 12, c);
    for (const s of [-1, 1]) { m.poe('cil', s * 8, .5, 2.4, 3.6, 6.4, 3.6, c); for (const y of [2.2, 4, 5.8]) m.poe('cil', s * 8, y, 2.4, 3.7, .35, 3.7, e); m.poe('cil', s * 8, 6.9, 2.4, 3.9, .4, 3.9, e); m.poe('cil', s * 8, 2.6, 2.4, 3.66, 1.2, 3.66, VIDRO); }
    for (const y of [2.2, 4, 5.8]) m.caixa(0, y, 0, 16.2, .35, 12.3, e); m.caixa(0, 7.5, 0, 14, 1.6, 9, c).caixa(0, 9.1, 0, 10, 1.1, 6, e); m.caixa(0, .5, 6.1, 6, 3, .3, 0x5d3328).caixa(0, 3.6, 7.2, 9, .5, 3, e);
    for (let i = -3; i <= 3; i++) m.caixa(i * 1.1, 3.75, 8.72, .5, .22, .1, LUZ, { luz: 0 });
    const a = -(o.rot || 0) * Math.PI / 180; for (const x of [-7, 0, 7]) p.solido(o.x + Math.cos(a) * x, o.z - Math.sin(a) * x, 7);
  },
  estacao(m, p, o) {
    const c = 0xf3dcb0, e = 0xb5623b;
    m.caixa(0, 0, 0, 40, .5, 13, 0xd8c39a); for (const s of [-1, 1]) { m.caixa(s * 11, .5, 0, 15, 4.6, 9, c).caixa(s * 11, 5.1, 0, 15.5, .5, 9.5, e); for (let i = 0; i < 5; i++) m.caixa(s * (5.6 + i * 2.7), 1.2, 0, 1.4, 2.6, 9.2, VIDRO); m.caixa(s * 11, 3.9, 6, 15, .3, 3.6, e); for (let i = 0; i < 4; i++) m.poe('cil8', s * (5 + i * 4), .5, 7.4, .16, 3.4, .16, CREME); }
    m.caixa(0, .5, 0, 7.6, 7, 10, c); for (const x of [-2.2, 0, 2.2]) m.caixa(x, 1, 0, .9, 5.6, 10.3, VIDRO); m.caixa(0, 7.5, 0, 8.2, .5, 10.6, e).caixa(0, 8, 0, 5, 4.6, 5, c); relogio(m, 10.4, 2.5, 1.4); m.caixa(0, 12.6, 0, 5.5, .45, 5.5, e).caixa(0, 13, 0, 3.4, .8, 3.4, c).caixa(0, 13.8, 0, 1.6, .8, 1.6, e);
    for (const x of [-15, -10, -5, 0, 5, 10, 15]) p.solido(o.x + x, o.z, 5.4);
  },
  trampolim(m) {
    const c = CREME, e = 0xd98a5c; m.caixa(0, -.3, 0, 7, 1, 5, 0xe2d2ad).caixa(-1.6, .7, 0, 1.3, 8, 2.4, c).caixa(1.2, .7, 0, 1.3, 4.2, 2.4, c);
    m.caixa(0, 3.6, 1.6, 4.6, .4, 5.4, e).caixa(-1.6, 7.6, 1.8, 2.6, .4, 5.8, e).caixa(-1.6, 8.7, 0, .7, 1.6, .7, c); for (let i = 0; i < 8; i++) m.caixa(-3 - i * .02, .7 + i * .9, -.6, 1.4, .16, .5, e);
    for (const s of [-1, 1]) m.caixa(-1.6 + s * 1.2, 8, 1.8, .1, .8, 5.6, c);
  },
};
// ---- plantas ----
const VERDES = [0x4f8f3a, 0x5fa043, 0x3f7d3a, 0x72a94a];
export const PLANTAS = {
  mangueira(m, r) { const v = VERDES[r() * 4 | 0]; m.poe('tronco', 0, 0, 0, .42, 2.6, .42, 0x6e4a34); m.poe('bola', 0, 4, 0, 2.5, 2.1, 2.5, v, { ry: r() * 6, luz: .3 }).poe('bola', 1.3, 3.5, .7, 1.6, 1.4, 1.6, v, { luz: .3 }).poe('bola', -1.2, 3.7, -.6, 1.7, 1.5, 1.7, VERDES[r() * 4 | 0], { luz: .3 }); },
  ipe(m, r, a = 0xffc91f, b = 0xffdd55) { m.poe('tronco', 0, 0, 0, .34, 3, .34, 0x7a5a46).poe('tronco', .5, 2.2, 0, .18, 1.8, .18, 0x7a5a46, { rz: -.6 }); m.poe('bola', 0, 4.6, 0, 2.2, 1.6, 2.2, a, { ry: r() * 6, luz: .24 }).poe('bola', 1.4, 4, .4, 1.4, 1.1, 1.4, b, { luz: .24 }).poe('bola', -1.3, 4.2, -.5, 1.5, 1.2, 1.5, b, { luz: .24 }).poe('bola', .1, 5.6, .2, 1.3, 1, 1.3, b, { luz: .2 }); m.poe('cil', 0, .02, 0, 2, .05, 1.8, a, { luz: 0 }); for (let i = 0; i < 6; i++) m.poe('cil8', Math.cos(i * 1.1 + r()) * 2.5, .02, Math.sin(i * 1.1 + r()) * 2.5, .28, .04, .28, b, { luz: 0 }); },
  ipeRosa(m, r) { PLANTAS.ipe(m, r, 0xe777a6, 0xf39cc0); },
  buriti(m, r) { const h = 5.5 + r() * 2; m.poe('tronco', 0, 0, 0, .3, h, .3, 0x8a6d52); for (let i = 0; i < 9; i++) { const a = i * .698 + r() * .3; m.poe('cone', Math.cos(a) * 1.3, h - .5 + (i % 2) * .5, Math.sin(a) * 1.3, .55, 2.6, .16, i % 2 ? 0x4d8b3c : 0x69a548, { ry: -a, rz: -1.25 + (i % 2) * .4 }); } m.poe('bola', 0, h, 0, .6, .5, .6, 0x4d8b3c); },
  cerrado(m, r) { const k = r(); if (k < .3) { m.poe('bola', 0, .5, 0, 1.2, .8, 1.2, 0x9aa045, { luz: .3 }).poe('bola', .9, .35, .5, .7, .55, .7, 0xb4ac52, { luz: .3 }); } else if (k < .45) { m.poe('cone', 0, 0, 0, .8, 1.9, .8, 0xb4532f, { luz: .3 }); } else { const g = [0x7f9440, 0x93a04a, 0x6b8a3e][r() * 3 | 0]; m.poe('tronco', 0, 0, 0, .28, 1.7, .28, 0x5e4636, { rz: .25 }).poe('tronco', -.6, 1.4, 0, .2, 1.4, .2, 0x5e4636, { rz: .7 }).poe('tronco', .3, 1.5, 0, .2, 1.4, .2, 0x5e4636, { rz: -.5 }).poe('bola', -1.2, 2.9, 0, 1.3, .7, 1.2, g, { luz: .3 }).poe('bola', .9, 3.1, .2, 1.4, .8, 1.3, g, { luz: .3 }); } },
};
const RAIO = { mangueira: .7, ipe: .55, ipeRosa: .55, buriti: .5, cerrado: .5 };

function textura(fn, n = 256) { const c = document.createElement('canvas'); c.width = c.height = n; fn(c.getContext('2d'), n); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
function grao(base, var_, n, tam) { return textura((g, N) => { g.fillStyle = `rgb(${base},${base},${base})`; g.fillRect(0, 0, N, N); const r = sorteio(5); for (let i = 0; i < n; i++) { const v = base + (r() - .5) * var_ | 0; g.fillStyle = `rgba(${v},${v},${v},.55)`; const s = tam * (.4 + r()); g.fillRect(r() * N, r() * N, s, s); } }); }

// Fita que acompanha um caminho, de um lado (a) a outro (b)
function fita(cam, a, b, y, cor, o = {}) {
  const v = [], c = [], uv = [], col = new THREE.Color(), M = cam.N, n = cam.fechada ? M : M - 1; const i0 = o.de || 0, i1 = o.ate ?? n;
  for (let i = i0; i < i1; i++) {
    if (o.salta && i % o.salta >= o.salta / 2) continue; const p = cam.am[i % M], q = cam.am[(i + 1) % M]; col.set(o.cores ? o.cores[Math.floor(i / (o.cada || 1)) % o.cores.length] : cor);
    const P = (k, l) => [k.x - k.tz * l, y, k.z + k.tx * l], A = P(p, a), B = P(p, b), C = P(q, a), D = P(q, b);
    for (const [t, u, w] of [[A, a, i], [B, b, i], [C, a, i + 1], [B, b, i], [D, b, i + 1], [C, a, i + 1]]) { v.push(...t); c.push(col.r, col.g, col.b); uv.push(u / 8, w * 2 / 8); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); const nn = new Float32Array(v.length); for (let i = 1; i < nn.length; i += 3) nn[i] = 1; g.setAttribute('normal', new THREE.BufferAttribute(nn, 3)); return g;
}

export function constroi(fase, pista, regiao, sombraMax) {
  const K = regiao.cores, cena = new THREE.Group(), r = sorteio(fase.predios.semente), e = pista.eixo, W = pista.meia;
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true }), chaoT = grao(236, 60, 2600, 5), asf = grao(238, 46, 5200, 2.4);
  const matPista = new THREE.MeshLambertMaterial({ vertexColors: true, map: asf, side: THREE.DoubleSide });
  const matLiso = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
  const M = new Massa(90);
  // chão pintado por zonas
  const T = 620, n = 150, gc = new THREE.PlaneGeometry(T, T, n, n).rotateX(-Math.PI / 2), pos = gc.attributes.position, cc = new Float32Array(pos.count * 3), a = new THREE.Color(), b = new THREE.Color();
  const ZC = { mato: K.mato, cidade: K.calcada, praca: 0xf0dfba };
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) - 20, z = pos.getZ(i) - 25; pos.setX(i, x); pos.setZ(i, z);
    const o = .5 + .5 * Math.sin(x * .031 + Math.sin(z * .023) * 2) * Math.cos(z * .037 + x * .011); a.set(K.chao).lerp(b.set(K.chao2), o * .8);
    const o2 = Math.sin(x * .071 + 3) * Math.sin(z * .063); if (o2 > .5) a.lerp(b.set(K.terra), (o2 - .5) * .7);
    for (const q of fase.zonas) { const d = Math.hypot(x - q.x, z - q.z) + Math.sin(x * .13 + z * .09) * 5, t = lim((q.r - d) / 9, 0, 1); if (t) a.lerp(b.set(ZC[q.tipo]), t * (q.tipo === 'mato' ? .9 : .85)); }
    cc[i * 3] = a.r; cc[i * 3 + 1] = a.g; cc[i * 3 + 2] = a.b;
  }
  gc.setAttribute('color', new THREE.BufferAttribute(cc, 3)); const uv = gc.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / 22, pos.getZ(i) / 22);
  const add = (g, m, y) => { const q = new THREE.Mesh(g, m); q.receiveShadow = true; q.matrixAutoUpdate = false; if (y) q.renderOrder = y; cena.add(q); return q; };
  add(gc, new THREE.MeshLambertMaterial({ vertexColors: true, map: chaoT }));
  // atalhos, calçada, zebra, asfalto e pintura
  for (const at of pista.atalhos) { const cor = at.piso === 'terra' ? K.terra : 0xd9c4a0; add(fita(at, -at.larg / 2 - .5, at.larg / 2 + .5, .03, at.piso === 'terra' ? 0x9c4a2c : 0xb9a27c), matLiso); add(fita(at, -at.larg / 2, at.larg / 2, .05, cor, at.piso === 'terra' ? {} : { cores: [0xdcc8a4, 0xcdb78f], cada: 1 }), matPista); }
  add(fita(e, -W - 2.6, W + 2.6, .07, K.calcada), matPista);
  add(fita(e, -W - .75, W + .75, .1, 0, { cores: [K.zebraA, K.zebraB], cada: 2 }), matLiso);
  add(fita(e, -W, W, .13, K.asfalto), matPista);
  add(fita(e, -W + .35, -W + .65, .15, 0xfff4dc), matLiso); add(fita(e, W - .65, W - .35, .15, 0xfff4dc), matLiso); add(fita(e, -.14, .14, .15, 0xffcf4a, { salta: 6 }), matLiso);
  // linha de largada
  for (let i = 0; i < 12; i++) for (let j = 0; j < 3; j++) { const p = pista.ponto(j * 1.25, -W + (i + .5) * (W * 2 / 12)); M.em(p.x, p.z, p.h * 57.2958).caixa(0, .14, 0, W * 2 / 12, .03, 1.25, (i + j) % 2 ? 0xffffff : 0x2b2430, { luz: 0 }); }
  // faixas de turbo
  for (const f of fase.faixasTurbo) for (let k = 0; k < 4; k++) for (const s of [-1, 1]) { const p = pista.ponto(f.s * pista.L + k * 2.4 - 3.6, f.lado * (W - 3)); M.em(p.x, p.z, p.h * 57.2958).caixa(s * 1.15, .15, 0, 2.9, .05, .8, k % 2 ? 0xffc629 : 0xff8a1f, { ry: -s * .6, luz: 0 }); }
  // lombadas
  for (const f of fase.lombadas) { const p = pista.ponto(f.s * pista.L, 0); M.em(p.x, p.z, p.h * 57.2958); for (let i = 0; i < 10; i++) M.poe('cil', -W + (i + .5) * W / 5, -.62, 0, .9, W / 5, .9, i % 2 ? 0xffc629 : 0x3a3540, { rz: Math.PI / 2, luz: 0 }); }
  // pórtico
  { const p = pista.ponto(fase.portico.s + 1, 0); M.em(p.x, p.z, p.h * 57.2958); for (const s of [-1, 1]) { const x = s * (W + 2); M.caixa(x, 0, 0, 2.2, .6, 2.2, 0xc98d5e).caixa(x, .6, 0, 1.6, 7.4, 1.6, 0xf1d9ae).caixa(x, 1, .85, .4, 6.4, .2, 0xb5523b).caixa(x, 8, 0, 2, .5, 2, 0xb5523b).caixa(x, 8.5, 0, 1.2, .7, 1.2, 0xf1d9ae); const q = pista.ponto(1, x); pista.solido(q.x, q.z, 1.1); }
    const c = document.createElement('canvas'); c.width = 1024; c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#0b6b4b'; g.fillRect(0, 0, 1024, 128); g.strokeStyle = '#fff'; g.lineWidth = 7; g.strokeRect(10, 10, 1004, 108); g.fillStyle = '#fff'; g.font = '84px Shrikhand, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(fase.nome, 512, 70); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const pl = new THREE.Mesh(new THREE.BoxGeometry(W * 2 + 2.6, 2.2, .4), [0, 0, 0, 0, 1, 1].map((q) => q ? new THREE.MeshLambertMaterial({ map: t }) : new THREE.MeshLambertMaterial({ color: 0x0b6b4b }))); pl.position.set(p.x, 7.4, p.z); pl.rotation.y = -p.h; pl.castShadow = true; cena.add(pl);
    // bandeirinhas
    const bc = [0xffc629, 0xd2452e, 0x2e9e5b, 0x2f7fb8, 0xf39cc0]; for (const d of [16, 34, 52]) for (let i = 0; i <= 14; i++) { const u = i / 14 * 2 - 1, q = pista.ponto(d, u * (W + 2)), y = 5.8 + u * u * 1.6; M.em(q.x, q.z, p.h * 57.2958).poe('cone', 0, y - .9, 0, .42, .95, .08, bc[(i + d) % 5], { rx: Math.PI, luz: 0 }); if (i === 0 || i === 14) { M.em(q.x, q.z).poe('cil8', 0, 0, 0, .12, 7.5, .12, 0x8a6d52); pista.solido(q.x, q.z, .4); } } }
  // lago
  if (fase.lago) { const l = fase.lago; const ag = new THREE.Mesh(new THREE.CircleGeometry(1, 48).rotateX(-Math.PI / 2), new THREE.MeshPhongMaterial({ color: 0x3fa7b5, shininess: 90, specular: 0x88bbbb })); ag.scale.set(l.rx, 1, l.rz); ag.position.set(l.x, .09, l.z); ag.receiveShadow = true; cena.add(ag); const bo = new THREE.Mesh(new THREE.RingGeometry(.97, 1.07, 48).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: K.calcada })); bo.scale.set(l.rx, 1, l.rz); bo.position.set(l.x, .1, l.z); cena.add(bo);
    if (l.mureta) for (let i = 0; i < 64; i++) { const t = i / 64 * Math.PI * 2, x = l.x + Math.cos(t) * (l.rx + .8), z = l.z + Math.sin(t) * (l.rz + .8), dir = Math.atan2(Math.cos(t) * l.rz, -Math.sin(t) * l.rx) * 57.2958; M.em(x, z, -dir + 90); if (i % 4 === 0) { M.caixa(0, 0, 0, .8, 1.5, .8, CREME).poe('bola', 0, 1.8, 0, .42, .42, .42, 0xe58aa5); } else M.caixa(0, .15, 0, .3, .75, 3.2, 0xf1d9ae); }
    for (let i = 0; i < 14; i++) { const t = r() * 6.28, q = .35 + r() * .5; M.em(l.x + Math.cos(t) * l.rx * q, l.z + Math.sin(t) * l.rz * q).poe('cil8', 0, .1, 0, .9, .06, .9, 0x5fa043, { luz: 0 }); if (r() < .5) M.poe('bola', .1, .35, 0, .3, .25, .3, 0xf5b8cc); } }
  // marcos
  for (const o of fase.marcos) { M.em(o.x, o.z, o.rot || 0); MARCOS[o.tipo](M, pista, o); }
  // barracas da feira
  const lona = [[0xd2452e, CREME], [0x2e9e5b, CREME], [0x2f7fb8, CREME], [0xffc629, 0xd2452e]];
  (fase.barracas || []).forEach(([x, z], i) => { const c = lona[i % 4]; M.em(x, z, (i * 37) % 24 - 12); for (const s of [-1, 1]) for (const t of [-1, 1]) M.poe('cil8', s * 1.5, 0, t * 1.2, .09, 2.6, .09, 0x8a6d52); M.caixa(0, 0, 0, 3, 1, 2, 0xa8754a); for (let k = 0; k < 6; k++) M.poe('bola', -1.1 + k * .45, 1.1, (k % 2) * .6 - .3, .26, .26, .26, [0x7fae3a, 0xffc629, 0xd2452e][(k + i) % 3]); for (let k = 0; k < 6; k++) M.caixa(-1.5 + k * .6, 2.6, 0, .6, .22, 3, c[k % 2]); pista.solido(x, z, 1.7); });
  // árvores
  const planta = (esp, x, z, ig) => { if (!ig && !pista.livre(x, z, esp === 'cerrado' ? 1.4 : 2)) return false; M.em(x, z, r() * 360, 0, .85 + r() * .4); PLANTAS[esp](M, r); pista.solido(x, z, RAIO[esp]); return true; };
  // prédios: baixos perto da pista, altos longe (para nunca tapar o carro)
  const cidade = fase.zonas.filter((q) => q.tipo === 'cidade'); let feitos = 0;
  const ra = fase.ruaArborizada; let ie = 0; for (let s = 24; s < pista.L; s += ra.passo) for (const l of [-1, 1]) { const q = pista.ponto(s + (l > 0 ? ra.passo / 2 : 0), l * (W + 5.2)); planta(ra.especies[ie++ % ra.especies.length], q.x, q.z); }
  for (const q of fase.bosques) for (let i = 0, k = 0; i < q.n && k < q.n * 6; k++) { const t = r() * 6.28, d = Math.sqrt(r()) * q.r; if (planta(q.especie, q.x + Math.cos(t) * d, q.z + Math.sin(t) * d)) i++; }
  for (let k = 0; k < 2500 && feitos < fase.predios.n; k++) {
    let x, z; if (k % 3) { const q = cidade[k % cidade.length], t = r() * 6.28, d = Math.sqrt(r()) * q.r; x = q.x + Math.cos(t) * d; z = q.z + Math.sin(t) * d; } else { const t = r() * 6.28; x = Math.cos(t) * (235 + r() * 40) - 20; z = Math.sin(t) * (225 + r() * 40) - 25; }
    x = Math.round(x / 4) * 4; z = Math.round(z / 4) * 4; const w = 7 + (r() * 4 | 0) * 1.6, d = 7 + (r() * 3 | 0) * 1.6, R = Math.hypot(w, d) / 2 * .86; if (!pista.livre(x, z, R + .6)) continue;
    let dist = pista.perto(x, z).d - W - R; for (const at of pista.atalhos) dist = Math.min(dist, pista.perto(x, z, at).d - at.larg / 2 - R); const h = lim(3.6 + dist * .55 + r() * 3, 3.6, 24); const c = fase.predios.cores[r() * fase.predios.cores.length | 0], t = [0xc98d5e, 0xb5523b, 0x8a9fb0, CREME][r() * 4 | 0];
    M.em(x, z); predio(M, w, d, h, c, t, r); for (const [u, v] of [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 0]]) pista.solido(x + u * w * .24, z + v * d * .24, Math.min(w, d) * .36); feitos++;
  }
  cena.add(M.malhas(mat));
  // luz e sombra parada (calculada uma vez só)
  const sol = new THREE.DirectionalLight(K.sol, 2.55); sol.position.set(-20 + 150, 230, -25 + 95); sol.target.position.set(-20, 0, -25); sol.castShadow = true; const sc = sol.shadow.camera; sc.left = sc.bottom = -275; sc.right = sc.top = 275; sc.near = 20; sc.far = 560; sol.shadow.mapSize.set(sombraMax, sombraMax); sol.shadow.bias = -.0012; sol.shadow.normalBias = .25; sol.shadow.autoUpdate = false; sol.shadow.needsUpdate = true;
  cena.add(sol, sol.target, new THREE.HemisphereLight(0xfff6e4, K.sombra, 1.95));
  pista.indexa(); return { cena, sol, mat };
}
function predio(m, w, d, h, c, t, r) { // casa ou prédio com degraus e frisos
  if (h < 5.4) { m.caixa(0, 0, 0, w, h, d, c); if (r() < .6) m.poe('prisma', 0, h, 0, w + .9, 1.7, d + .9, 0xb5623b); else m.caixa(0, h, 0, w + .4, .4, d + .4, t).caixa(0, h + .4, 0, w * .5, .7, d + .1, c); for (const s of [-1, 1]) { m.caixa(s * w * .27, 1.2, 0, 1.3, 1.4, d + .1, VIDRO).caixa(0, 1.2, s * d * .22, w + .1, 1.4, 1.3, VIDRO); } m.caixa(0, 0, 0, 1.2, 2.3, d + .14, 0x6b4a35); return; }
  const h1 = h * (.62 + r() * .2); m.caixa(0, 0, 0, w, h1, d, c).caixa(0, h1, 0, w + .3, .4, d + .3, t).caixa(0, h1 + .4, 0, w * .72, h - h1, d * .72, c).caixa(0, h + .4, 0, w * .74, .35, d * .74, t).caixa(0, h + .75, 0, w * .34, 1, d * .34, c);
  const nx = Math.max(2, w / 2.4 | 0), nz = Math.max(2, d / 2.4 | 0); for (let i = 0; i < nx; i++) m.caixa((i + .5) / nx * w * .9 - w * .45, 1.4, 0, w / nx * .45, h1 - 2.2, d + .1, VIDRO); for (let i = 0; i < nz; i++) m.caixa(0, 1.4, (i + .5) / nz * d * .9 - d * .45, w + .1, h1 - 2.2, d / nz * .45, VIDRO);
  for (let y = 3.6; y < h1 - 1; y += 2.6) m.caixa(0, y, 0, w + .2, .7, d + .2, c);
}
