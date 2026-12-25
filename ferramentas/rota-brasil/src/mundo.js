// Constrói o cenário de uma fase a partir dos dados de fases.js.
import * as THREE from 'three';
import { Massa, VIDRO } from './massa.js';
import { Mata } from './plantas.js';
import * as TX0 from './textura.js';
import { ceu, veste } from './luz.js';
import { sorteio, lim } from './pista.js';
import { MARCOS2 } from './marcos.js';

const memo = (f) => { const m = new Map(); return (a, b) => { const k = b === undefined ? a : a?.width ? a : a + '|' + b; if (!m.has(k)) m.set(k, f(a, b)); return m.get(k); }; };
const TX = { ...TX0 }; for (const k of ['asfalto', 'piso', 'grama', 'sal', 'reboco', 'telha', 'janelas', 'ondas', 'borrao', 'relevo']) TX[k] = memo(TX0[k]); // pinta cada textura uma vez só
const LUZ = 0xffe08a, CREME = 0xfff3d6;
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
const RAIO = { eucalipto: .5, samambaia: .45, bambu: .7, momiji: .5, baoba: 1.4, acacia: .5, parreira: 1.6, alamo: .45, cipreste: .45, oliveira: .6, mangueira: .7, ipe: .55, ipeRosa: .55, buriti: .5, cerrado: .5, arbusto: .4 };

let ALT = () => 0;
// Fita que acompanha um caminho, de um lado (a) a outro (b)
function fita(cam, a, b, y, cor, o = {}) {
  if (a > b) { const q = o.y2 ?? y; o = { ...o, y2: y }; y = q; [a, b] = [b, a]; }
  const v = [], c = [], uv = [], col = new THREE.Color(), M = cam.N, n = cam.fechada ? M : M - 1; const i0 = o.de || 0, i1 = o.ate ?? n;
  for (let i = i0; i < i1; i++) {
    if (o.salta && i % o.salta >= o.salta / 2) continue; const p = cam.am[i % M], q = cam.am[(i + 1) % M]; col.set(o.cores ? o.cores[Math.floor(i / (o.cada || 1)) % o.cores.length] : cor);
    const P = (k, l, h) => { const x = k.x - k.tz * l, z = k.z + k.tx * l; return [x, h + ALT(x, z), z]; }, y2 = o.y2 ?? y, A = P(p, a, y), B = P(p, b, y2), C = P(q, a, y), D = P(q, b, y2);
    for (const [t, u, w] of [[A, a, i], [B, b, i], [C, a, i + 1], [B, b, i], [D, b, i + 1], [C, a, i + 1]]) { v.push(...t); c.push(col.r, col.g, col.b); uv.push(u / 8, w * 2 / 8); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); const nn = new Float32Array(v.length); for (let i = 1; i < nn.length; i += 3) nn[i] = 1; g.setAttribute('normal', new THREE.BufferAttribute(nn, 3)); return g;
}


const PINO = (m, x, y, z, w, h, face, i) => { const u = i % 4 / 4, v = i > 3 ? 0 : .5; m.poe('placa', x, y, z, w, h, 1, 0xffffff, { ry: face * Math.PI / 2, mat: 'janela', luz: 0, uv: [u + .003, v + .004, .244, .492] }); };
export function constroi(fase, pista, regiao, sombraMax, r3) {
  ALT = (x, z) => pista.alt(x, z); const K = { ...regiao.cores, ...fase.cores }, cena = new THREE.Group(), r = sorteio(fase.predios.semente), e = pista.eixo, W = pista.meia, dir = new THREE.Vector3(...(fase.sol || [150, 200, 105]));
  const cv = { asf: TX.asfalto(), piso: TX.piso() }, tPiso = TX.tex(cv.piso), S = THREE.MeshStandardMaterial, L = THREE.MeshLambertMaterial, DS = THREE.DoubleSide;
  const mats = {
    parede: veste(new L({ vertexColors: true, map: TX.tex(TX.reboco()) })), telha: veste(new L({ vertexColors: true, map: TX.tex(TX.telha()) })), azulejo: new S({ vertexColors: true, map: TX.tex(TX.azulejo()), roughness: .3, envMapIntensity: .6 }),
    vidro: new S({ vertexColors: true, roughness: .12, metalness: .35, envMapIntensity: 1.5 }), janela: new S({ map: TX.tex(TX.janelas()), emissiveMap: TX.tex(TX.janelasLuz()), emissive: 0, roughness: .2, metalness: .12, envMapIntensity: .9 }),
    luzinha: new THREE.MeshBasicMaterial({ vertexColors: true }),
    somb: new THREE.MeshBasicMaterial({ map: TX.tex(TX.borrao(0)), transparent: true, depthWrite: false }), sombq: new THREE.MeshBasicMaterial({ map: TX.tex(TX.borrao(1)), transparent: true, depthWrite: false }),
  };
  const matPista = veste(new S({ vertexColors: true, map: TX.tex(cv.asf), normalMap: TX.relevo(cv.asf, 1.6), roughness: .8, envMapIntensity: .55, side: DS })), matPiso = veste(new L({ vertexColors: true, map: tPiso, side: DS })), matTinta = veste(new S({ vertexColors: true, roughness: .55, side: DS })), matTerra = veste(new L({ vertexColors: true, map: TX.tex(fase.sal ? TX.sal() : TX.grama()), side: DS }));
  const M = new Massa(90); M.alt = ALT; const mata = new Mata(), chao = (x, z, w, d, q, rot = 0) => M.em(x, z, rot).poe('placa', 0, .092, 0, w, d, 1, 0xffffff, { rx: -Math.PI / 2, mat: q ? 'sombq' : 'somb', luz: 0, uv: [0, 0, 1, 1] });
  // chão: grama e piso misturados conforme a zona
  const T = 700, n = 170, gc = new THREE.PlaneGeometry(T, T, n, n).rotateX(-Math.PI / 2), pos = gc.attributes.position, cc = new Float32Array(pos.count * 3), ur = new Float32Array(pos.count), a = new THREE.Color(), b = new THREE.Color(), ZC = { mato: K.mato, cidade: K.calcada, praca: K.praca || 0xf3dcb4 }, temAgua = pista.aguas.length, AREIA = new THREE.Color(K.areia || 0xf0dcae);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) - 20, z = pos.getZ(i) - 25; pos.setX(i, x); pos.setZ(i, z); const o = .5 + .5 * Math.sin(x * .031 + Math.sin(z * .023) * 2) * Math.cos(z * .037 + x * .011); a.set(K.chao).lerp(b.set(K.chao2), o * .8);
    const o2 = Math.sin(x * .071 + 3) * Math.sin(z * .063); if (o2 > .5) a.lerp(b.set(K.terra), (o2 - .5) * .6); let u = 0;
    for (const q of fase.zonas) { const d = Math.hypot(x - q.x, z - q.z) + Math.sin(x * .13 + z * .09) * 5, t = lim((q.r - d) / 8, 0, 1); if (t) a.lerp(b.set(ZC[q.tipo]), t * .92); u = q.tipo === 'mato' ? u * (1 - t) : Math.max(u, t); }
    const g = 1.95 - .83 * u; cc[i * 3] = a.r * g; cc[i * 3 + 1] = a.g * g; cc[i * 3 + 2] = a.b * g; ur[i] = u; let y = ALT(x, z); if (y > .01) y -= .07;
    if (temAgua) { const w = pista.agua(x, z), pr = fase.praia ?? 5, t = lim((w + pr + 2) / 4, 0, 1); if (t) { const s = 1.5 - .55 * lim((w + 1) / 5, 0, 1); cc[i * 3] = mist(cc[i * 3], AREIA.r * s, t); cc[i * 3 + 1] = mist(cc[i * 3 + 1], AREIA.g * s, t); cc[i * 3 + 2] = mist(cc[i * 3 + 2], AREIA.b * s, t); ur[i] *= 1 - t; } const q = lim((w + 2) / 8, 0, 1); y -= q * q * (3 - 2 * q) * 3; } pos.setY(i, y);
  }
  gc.setAttribute('color', new THREE.BufferAttribute(cc, 3)); gc.setAttribute('urb', new THREE.BufferAttribute(ur, 1)); const uv = gc.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / 15, pos.getZ(i) / 15);
  const add = (g, m, ro) => { const q = new THREE.Mesh(g, m); q.receiveShadow = true; q.matrixAutoUpdate = false; if (ro) q.renderOrder = ro; cena.add(q); return q; };
  add(gc, veste(new L({ vertexColors: true, map: matTerra.map }), { map2: fase.sal ? matTerra.map : tPiso }), .8); // chão por último: só pinta o que nada cobre
  const cl = (c, k) => new THREE.Color(c).multiplyScalar(k);
  for (const at of pista.atalhos) { const te = at.piso === 'terra'; add(fita(at, -at.larg / 2 - .7, at.larg / 2 + .7, .03, cl(te ? 0x8f4527 : 0xa08a68, te ? 1.8 : 1)), te ? matTerra : matTinta); add(fita(at, -at.larg / 2, at.larg / 2, .05, cl(te ? K.terra : 0xe0cba4, te ? 2.1 : 1.15)), te ? matTerra : matPiso); }
  add(fita(e, -W - 2.8, W + 2.8, .07, cl(K.calcada, 1.12)), matPiso); const rua = add(fita(e, -W, W, .13, cl(K.asfalto, 1.75)), matPista, .6); rua.userData.troca = [matPista, veste(new L({ vertexColors: true, map: matPista.map, side: DS }))];
  for (const s of [-1, 1]) { const zc = { cores: [K.zebraA, K.zebraB], cada: 2 }; add(fita(e, s * (W + .95), s * (W + .22), .08, 0, { ...zc, y2: .27 }), matTinta); add(fita(e, s * (W + .22), s * (W - .04), .27, 0, { ...zc, y2: .13 }), matTinta); add(fita(e, s * W - s * .75, s * W - s * .42, .145, 0xf6efdf), matTinta); add(fita(e, s * (W + 2.6), s * (W + 2.95), .2, cl(0xcdb890, 1)), matTinta); }
  add(fita(e, -.13, .13, .145, 0xffc93c, { salta: 6 }), matTinta); const gasta = new THREE.MeshBasicMaterial({ color: 0x15101a, transparent: true, opacity: .1, depthWrite: false, side: DS }); for (const [q, w] of [[-3, .9], [-3, 1.7], [1.2, .9], [1.2, 1.7]]) add(fita(e, q + .9 - w, q + .9 + w, .15, 0), gasta, 1);
  let agua = null; if (temAgua) { agua = mar(pista, K, fase); cena.add(agua.malha); agua = agua.mat; pontes(M, pista, add, matTinta, cl, fase); }
  // largada em xadrez, faixas de pedestre e faixas de turbo
  const pint = (s, l, w, d, cor, o = {}) => { const p = pista.ponto(s, l); M.em(p.x, p.z, p.h * 57.2958).caixa(0, .135, 0, w, .02, d, cor, { luz: 0, mat: o.mat, ry: o.ry || 0 }); };
  for (let i = 0; i < 16; i++) for (let j = 0; j < 4; j++) pint(j * .94, -W + (i + .5) * W / 8, W / 8, .94, (i + j) % 2 ? 0xffffff : 0x2b2430);
  for (const s of fase.faixasPedestre || []) for (let i = 0; i < 10; i++) pint(s * pista.L, -W + .9 + (i + .5) * (W * 2 - 1.8) / 10, .8, 3.4, 0xf3ecdc);
  for (const f of fase.faixasTurbo) for (let k = 0; k < 5; k++) for (const s of [-1, 1]) { const p = pista.ponto(f.s * pista.L + k * 2 - 4, f.lado * (W - 3)); M.em(p.x, p.z, p.h * 57.2958).caixa(s * 1.12, .15, 0, 2.8, .05, .72, k % 2 ? 0xffd23a : 0xff7a18, { ry: -s * .6, luz: 0, mat: 'luzinha' }); }
  for (const f of fase.lombadas) { const p = pista.ponto(f.s * pista.L, 0); M.em(p.x, p.z, p.h * 57.2958); for (let i = 0; i < 12; i++) M.poe('cil', -W + (i + .5) * W / 6, .1 - W / 12, 0, .2, W / 6, 1.05, i % 2 ? 0xffc629 : 0x35303c, { rz: Math.PI / 2, luz: 0 }); }
  { // pórtico
    const [PA, PB, PC] = fase.portico.cores || [0xc98d5e, 0xf1d9ae, 0xb5523b], p = pista.ponto(fase.portico.s + 1, 0); M.em(p.x, p.z, p.h * 57.2958); for (const s of [-1, 1]) { const x = s * (W + 2); M.caixa(x, 0, 0, 2.4, .5, 2.4, PA).caixa(x, .5, 0, 2, .4, 2, PB).caixa(x, .9, 0, 1.5, 7.1, 1.5, PB); for (const q of [-.5, 0, .5]) for (const t of [-1, 1]) M.caixa(x + q, 1, t * .78, .2, 6.6, .16, PC); M.caixa(x, 8, 0, 2, .4, 2, PC).caixa(x, 8.4, 0, 1.4, .5, 1.4, PB).caixa(x, 8.9, 0, .8, .6, .8, PC); const q = pista.ponto(1, x); pista.solido(q.x, q.z, 1.1); chao(q.x, q.z, 4.4, 4.4, 1, p.h * 57.3); M.em(p.x, p.z, p.h * 57.2958); }
    const c = TX.tela(1024, (g) => { const k = g.createLinearGradient(0, 0, 0, 128); k.addColorStop(0, '#12815b'); k.addColorStop(1, '#085a3e'); g.fillStyle = k; g.fillRect(0, 0, 1024, 128); g.strokeStyle = '#fff'; g.lineWidth = 6; g.beginPath(); g.roundRect(12, 12, 1000, 104, 16); g.stroke(); g.fillStyle = '#fff'; g.font = '84px Shrikhand, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(fase.nome, 512, 70); }, 128);
    const q = { roughness: .35, envMapIntensity: .8 }, vd = new S({ color: 0x0b6b4b, ...q }), ft = new S({ map: TX.tex(c, { fixa: 1 }), ...q }), pl = new THREE.Mesh(new THREE.BoxGeometry(W * 2 + 2.6, 2.2, .4), [vd, vd, vd, vd, ft, ft]); pl.position.set(p.x, 7.4, p.z); pl.rotation.y = -p.h; pl.castShadow = true; cena.add(pl);
    const bc = [0xffc629, 0xd2452e, 0x2e9e5b, 0x2f7fb8, 0xf39cc0]; for (const d of [16, 34, 52]) for (let i = 0; i <= 18; i++) { const u = i / 18 * 2 - 1, q = pista.ponto(d, u * (W + 2)), y = 7.1 + u * u * 1.6; M.em(q.x, q.z, p.h * 57.2958).poe('cone', 0, y - .9, 0, .4, .95, .05, bc[(i + d) % 5], { rx: Math.PI, luz: 0 }); M.caixa(0, y + .02, 0, W / 9 + .24, .04, .04, 0xf4efe2, { rz: Math.atan(u * 3.2 / (W + 2)) }); if (i === 0 || i === 18) { M.em(q.x, q.z).poe('cil8', 0, 0, 0, .11, 8.9, .11, 0x8a6d52).poe('bola', 0, 9, 0, .22, .22, .22, 0xffc629); pista.solido(q.x, q.z, .4); chao(q.x, q.z, 1.6, 1.6); } } }
  // lago
  if (fase.lago) {
    const l = fase.lago, co = TX.ondas(), nm = TX.relevo(co, 3); agua = new S({ color: 0x1f8f9c, roughness: .06, metalness: .25, envMapIntensity: 1.7, normalMap: nm, normalScale: new THREE.Vector2(.55, .55) }); const gl = new THREE.CircleGeometry(1, 64).rotateX(-Math.PI / 2), ul = gl.attributes.uv; for (let i = 0; i < ul.count; i++) ul.setXY(i, ul.getX(i) * 7, ul.getY(i) * 5.2); const ag = new THREE.Mesh(gl, agua); ag.scale.set(l.rx, 1, l.rz); ag.position.set(l.x, .1, l.z); ag.receiveShadow = true; cena.add(ag);
    const anel = (r0, r1, y, cor, op) => { const q = new THREE.Mesh(new THREE.RingGeometry(r0, r1, 72).rotateX(-Math.PI / 2), new L({ color: cor, transparent: op < 1, opacity: op, depthWrite: op === 1 })); q.scale.set(l.rx, 1, l.rz); q.position.set(l.x, y, l.z); q.receiveShadow = true; cena.add(q); }; anel(.9, .98, .11, 0x9fe0d8, .35); anel(.95, .98, .115, 0xffffff, .4); anel(.975, 1.1, .13, K.calcada, 1);
    if (l.mureta) for (let i = 0; i < 72; i++) { const t = i / 72 * Math.PI * 2, x = l.x + Math.cos(t) * (l.rx + .9), z = l.z + Math.sin(t) * (l.rz + .9), g = Math.atan2(Math.cos(t) * l.rz, -Math.sin(t) * l.rx) * 57.2958; M.em(x, z, g); if (i % 4 === 0) M.caixa(0, 0, 0, .95, .25, .95, 0xd9b98a).caixa(0, .25, 0, .75, 1.2, .75, 0xfff3d6).caixa(0, 1.45, 0, .95, .18, .95, 0xd98a5c).poe('bola', 0, 1.85, 0, .34, .3, .34, 0xe58aa5); else { M.caixa(0, 1, 0, 3.1, .18, .42, 0xfff3d6).caixa(0, .1, 0, 3.1, .22, .42, 0xfff3d6); for (const q of [-1.05, -.35, .35, 1.05]) M.poe('cil8', q, .3, 0, .12, .72, .12, 0xf1d9ae); } }
    for (let i = 0; i < 34; i++) { const t = r() * 6.28, q = .3 + r() * .58, w = .5 + r() * .6; M.em(l.x + Math.cos(t) * l.rx * q, l.z + Math.sin(t) * l.rz * q).poe('cil', 0, .11, 0, w, .04, w, r() < .5 ? 0x5fa043 : 0x4b8d3b, { luz: 0 }); if (r() < .4) { M.poe('bola', .1, .3, 0, .26, .2, .26, 0xf7bfd2); M.poe('bola', .1, .4, 0, .1, .14, .1, 0xffdf6a); } } }
  pista.reserva = fase.marcos.flatMap((o) => { const b = MARCOS2[o.tipo]?.base || [12, 12]; if ((MARCOS2[o.tipo]?.sobre && !MARCOS2[o.tipo].limpo) || o.agua) return []; const q = pista.perto(o.x, o.z), p = pista.ponto(q.s, 0), R = Math.max(...b) * .5 * (o.esc || 1), d = Math.hypot(p.x - o.x, p.z - o.z) || 1, n = Math.ceil(d / 10); return Array.from({ length: n }, (_, i) => ({ x: o.x + (p.x - o.x) * i / n, z: o.z + (p.z - o.z) * i / n, r: Math.min(R + 3, 15) })); });
  for (const o of fase.marcos) { if (MARCOS2[o.tipo]) { marco2(M, pista, o, chao); continue; } M.em(o.x, o.z, o.rot || 0); MARCOS[o.tipo](M, pista, o); const t = { torreRelogio: [10, 10], palacio: [35, 17], coreto: [11, 11], teatro: [28, 20], estacao: [44, 20] }[o.tipo]; if (t) chao(o.x, o.z, ...t, o.tipo !== 'coreto', o.rot || 0); }
  // barracas
  const lona = [[0xd2452e, CREME], [0x2e9e5b, CREME], [0x2f7fb8, CREME], [0xffc629, 0xd2452e]];
  (fase.barracas || []).forEach(([x, z], i) => { const c = lona[i % 4], g = (i * 37) % 24 - 12; chao(x, z, 5.4, 4.6, 1, g); M.em(x, z, g); for (const s of [-1, 1]) for (const t of [-1, 1]) M.poe('cil8', s * 1.55, 0, t * 1.2, .07, 2.7, .07, 0xb9b2a6); M.caixa(0, 0, 0, 3, .95, 1.9, 0xa8754a).caixa(0, .95, 0, 3.2, .1, 2.1, 0xc99763); for (const s of [-1, 0, 1]) { M.caixa(s * .98, 1.05, 0, .86, .2, 1.7, 0x7c5230); for (let k = 0; k < 9; k++) M.poe('bola', s * .98 + (k % 3 - 1) * .26, 1.27 + (k === 4 ? .12 : 0), (k / 3 | 0) * .5 - .5, .17, .17, .17, [0x8fbe3f, 0xffc21a, 0xe04a2c, 0xf08a2a][(s + 1 + i) % 4], { luz: .3 }); }
    for (let k = 0; k < 8; k++) for (const s of [-1, 1]) M.caixa(-1.66 + k * .475, 2.78, s * .74, .475, .07, 1.62, c[k % 2], { rx: s * .3 }); for (let k = 0; k < 8; k++) for (const s of [-1, 1]) M.poe('cone', -1.66 + k * .475, 2.16, s * 1.5, .24, .34, .04, c[k % 2], { rx: Math.PI, luz: 0 }); pista.solido(x, z, 1.7); });
  // muro de proteção com painéis por fora das curvas (também segura o carro na pista)
  const muro = [], corre2 = (s, l) => pista.ponto(s, l), nomes = fase.paineis || ['ATLAS GT', fase.nome.toUpperCase()], painel = TX.tex(TX.tela(1024, (g) => { nomes.slice(0, 4).forEach((t, i) => { g.fillStyle = ['#0f6b4b', '#ffc629', '#1f5fa8', '#c8322a'][i]; g.fillRect(0, i * 64, 1024, 64); g.fillStyle = i === 1 ? '#14324a' : '#fff'; g.font = '46px Shrikhand,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (const x of [256, 768]) g.fillText(t, x, i * 64 + 35); }); }, 256)); mats.painel = new S({ map: painel, roughness: .45, envMapIntensity: .7 });
  for (let s = 0; s < pista.L; s += 2) { let k = 0; for (let d = -14; d <= 14; d += 7) { const q = pista.em(s + d).k; if (Math.abs(q) > Math.abs(k)) k = q; } if (Math.abs(k) < .011) continue; const l = -Math.sign(k) * (W + 4), p = corre2(s, l); if (pista.atalhos.some((a) => pista.perto(p.x, p.z, a).d < a.larg / 2 + 3.5) || pista.perto(p.x, p.z).d < W + 3 || (temAgua && pista.agua(p.x, p.z) > -2.5) || pista.solidos.some((o) => Math.hypot(o.x - p.x, o.z - p.z) < o.r + .9)) continue; muro.push([s, l]); }
  muro.forEach(([s, l], i) => { const p = corre2(s, l), q = corre2(s + 2, l), w = Math.hypot(q.x - p.x, q.z - p.z) + .06, x = (p.x + q.x) / 2, z = (p.z + q.z) / 2, g = Math.atan2(q.x - p.x, -(q.z - p.z)) * 57.2958, f = l > 0 ? -1 : 1; M.em(x, z, g).caixa(0, 0, 0, .62, .34, w, 0xb9b7b0).caixa(0, .34, 0, .4, .78, w, 0xd8d6ce).caixa(0, 1.12, 0, .5, .1, w, (i >> 1) % 2 ? 0xd2452e : 0xfaf6ec); const n = i >> 3, a = (i % 8) / 8, u = f > 0 ? .875 - a : a; M.poe('placa', f * .215, .73, 0, w, .7, 1, 0xffffff, { ry: f * Math.PI / 2, mat: 'painel', luz: 0, uv: [f > 0 ? a : .875 - a, .75 - (n % 4) * .25 + .01, .125, .23] }); pista.solido(x, z, .75); });
  // árvores
  const planta = (esp, x, z) => { if (!pista.livre(x, z, esp === 'cerrado' ? 1.4 : 2)) return false; if (esp === 'cerrado' && r() < .35) esp = 'arbusto'; const k = .88 + r() * .38; mata.poe(esp, x, z, r() * 6.28, k); chao(x, z, 3.4 * k, 3.4 * k); if (esp.startsWith('ipe') || esp === 'flamboyant' || esp === 'jacaranda') for (let i = 0; i < 26; i++) { const t = r() * 6.28, d = Math.sqrt(r()) * 3.1, w = .1 + r() * .13; M.em(x + Math.cos(t) * d, z + Math.sin(t) * d, r() * 360).poe('placa', 0, .1, 0, w * 2, w * 1.4, 1, esp === 'flamboyant' ? (i % 3 ? 0xe23a22 : 0xff7a3a) : esp === 'jacaranda' ? (i % 3 ? 0x9f82e4 : 0xc0aaf2) : esp === 'ipe' ? (i % 3 ? 0xffcc12 : 0xffe25e) : (i % 3 ? 0xee7fae : 0xf9b3d0), { rx: -Math.PI / 2, luz: 0 }); } pista.solido(x, z, RAIO[esp] || .5); return true; };
  const cidade = fase.zonas.filter((q) => q.tipo === 'cidade'), teto = fase.predios.alto || 24, colonial = fase.predios.estilo === 'colonial'; let feitos = 0, ie = 0; const ra = fase.ruaArborizada;
  for (let s = 24; s < pista.L; s += ra.passo) for (const l of [-1, 1]) { const q = pista.ponto(s + (l > 0 ? ra.passo / 2 : 0), l * (W + 5.4)); planta(ra.especies[ie++ % ra.especies.length], q.x, q.z); }
  for (let s = 9, i = 0; s < pista.L; s += 30, i++) { const l = i % 2 ? -1 : 1, q = pista.ponto(s, l * (W + 5.2)); if (!pista.livre(q.x, q.z, -.4)) continue; M.em(q.x, q.z, q.h * 57.2958 + (l > 0 ? 180 : 0)); M.poe('cil8', 0, 0, 0, .28, .5, .28, 0x2f4a45).poe('tronco', 0, .4, 0, .13, 5.6, .13, 0x2f4a45).poe('cil8', .75, 5.75, 0, .06, 1.6, .06, 0x2f4a45, { rz: Math.PI / 2 - .12 }).caixa(1.5, 5.98, 0, .8, .14, .32, 0x2f4a45).caixa(1.5, 5.93, 0, .66, .06, .24, 0xfff0c0, { mat: 'luzinha', luz: 0 }); pista.solido(q.x, q.z, .3); chao(q.x, q.z, 1.5, 1.5); const b = pista.ponto(s, l * (W + 2.2)); const a = pista.ponto(s, l * (W + 3.7)); (pista.postes ||= []).push({ x: b.x, z: b.z, lx: a.x, lz: a.z, h: q.h, y: ALT(q.x, q.z) }); }
  for (const q of fase.bosques) for (let i = 0, k = 0; i < q.n && k < q.n * 6; k++) { const t = r() * 6.28, d = Math.sqrt(r()) * q.r; if (planta(q.especie, q.x + Math.cos(t) * d, q.z + Math.sin(t) * d)) i++; }
  // prédios: baixos perto da pista, altos longe (para nunca tapar o carro)
  for (let k = 0; k < 2500 && feitos < fase.predios.n; k++) {
    let x, z; if (k % 3) { const q = cidade[k % cidade.length], t = r() * 6.28, d = Math.sqrt(r()) * q.r; x = q.x + Math.cos(t) * d; z = q.z + Math.sin(t) * d; } else { const t = r() * 6.28; x = Math.cos(t) * (235 + r() * 40) - 20; z = Math.sin(t) * (225 + r() * 40) - 25; }
    x = Math.round(x / 4) * 4; z = Math.round(z / 4) * 4; const w = 7 + (r() * 4 | 0) * 1.6, d = 7 + (r() * 3 | 0) * 1.6, R = Math.hypot(w, d) / 2 * .86; if (!pista.livre(x, z, R + .6) || (k % 3 === 0 && fase.fundo)) continue;
    let dist = pista.perto(x, z).d - W - R; for (const at of pista.atalhos) dist = Math.min(dist, pista.perto(x, z, at).d - at.larg / 2 - R); const h = lim(3.6 + dist * .55 + r() * 3, 3.6, teto), c = fase.predios.cores[r() * fase.predios.cores.length | 0], t = [0xc98d5e, 0xb5523b, 0x8a9fb0, CREME][r() * 4 | 0];
    chao(x, z, w + 4.2, d + 4.2, 1); M.em(x, z); (fase.predios.estilo === 'chale' ? chale : fase.predios.estilo === 'oriental' ? oriental : fase.predios.estilo === 'cubo' ? cubo : colonial && (h < 9 || r() < .7) ? sobrado : predio)(M, w, d, colonial ? Math.min(h, 6 + r() * 3.4) : h, c, t, r, fase.predios.azulejo); for (const [u, v] of [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 0]]) pista.solido(x + u * w * .24, z + v * d * .24, Math.min(w, d) * .36); feitos++;
  }
  // jardineiras com banco nas áreas calçadas
  for (let i = 0, k = 0; i < 46 && k < 900; k++) { const q = pista.ponto(r() * pista.L, (r() < .5 ? -1 : 1) * (W + 11 + r() * 14)); if (!fase.zonas.some((o) => o.tipo !== 'mato' && Math.hypot(q.x - o.x, q.z - o.z) < o.r - 6) || !pista.livre(q.x, q.z, 2.6)) continue; i++; const g = q.h * 57.2958; chao(q.x, q.z, 6, 4.4, 1, g); M.em(q.x, q.z, g).caixa(0, 0, 0, 4.4, .6, 2, 0xd9b98a).caixa(0, .6, 0, 4.7, .12, 2.3, 0xf3e6cc).caixa(0, .66, 0, 4, .1, 1.6, 0x5a3b2a); for (let u = 0; u < 9; u++) { const x = -1.7 + u * .43, z = (u % 3 - 1) * .4; M.poe('bola1', x, .85, z, .34, .32, .34, u % 2 ? 0x4f9438 : 0x62a945, { luz: .4 }); if (u % 2 === i % 2) M.poe('bola1', x, 1.13, z, .19, .15, .19, [0xf39cc0, 0xffffff, 0xffc629, 0xe04a3c][i % 4], { luz: .2 }); } for (const s of [-1, 1]) M.caixa(s * 1.3, 0, 2, .16, .5, .6, 0x3a4a47); M.caixa(0, .5, 1.85, 3.2, .1, .3, 0xa8754a).caixa(0, .5, 2.2, 3.2, .1, .3, 0xa8754a); pista.solido(q.x, q.z, 2.2); }
  // capim e flores na beira, só onde não é calçada
  for (let i = 0; i < (fase.sal ? 260 : 2600); i++) { const s = r() * pista.L, l = (r() < .5 ? -1 : 1) * (W + 3.3 + r() * r() * 26), q = pista.ponto(s, l); const u = Math.max(0, ...fase.zonas.map((o) => o.tipo === 'mato' ? 0 : o.r - Math.hypot(q.x - o.x, q.z - o.z))); if (u > 1 || !pista.livre(q.x, q.z, .2)) continue; const m = fase.zonas.some((o) => o.tipo === 'mato' && Math.hypot(q.x - o.x, q.z - o.z) < o.r - 5); mata.poe('capim', q.x, q.z, r() * 6.28, .55 + r() * .6, m ? 0x9fd05a : 0xffe9a0); if (r() < .16) M.em(q.x, q.z).poe('bola', .3, .5, .2, .13, .1, .13, [0xffffff, 0xf39cc0, 0xffc629, 0xb28be0][r() * 4 | 0], { luz: 0 }); }
  { // serras no horizonte, em três planos
    const se = fase.serra || {}, sc = se.cores || [0x6f9a52, 0x7fa58c, 0x9dbccb], sa = se.altos || [20, 34, 54], K2 = [[300, sa[0], sc[0], fase.numero - 1], [370, sa[1], sc[1], 2.1 + fase.numero], [450, sa[2], sc[2], 4.4]], some = (a) => { if (!temAgua) return 1; let m = 0; for (const R of [170, 230, 290]) m = Math.max(m, pista.agua(Math.cos(a) * R - 20, Math.sin(a) * R - 25)); return pista.aguas.some((q) => q.tipo === 'mar') ? lim(1 - m / 30, 0, 1) : 1; }; for (const [R, H, cor, f] of K2) { const n = 160, v = [], c = [], ix = [], b = new THREE.Color(cor), alto = b.clone().multiplyScalar(1.12); for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, h = H * (.42 + .28 * Math.sin(a * 3 + f) + .2 * Math.sin(a * 7 + f * 2) + .1 * Math.sin(a * 17 + f) + .05 * Math.sin(a * 41)); const x = Math.cos(a) * R - 20, z = Math.sin(a) * R - 25; const vs = some(a); v.push(x, -3, z, x * 1.06, Math.max(2, h) * vs - 3 * (1 - vs), z * 1.06); c.push(b.r, b.g, b.b, alto.r, alto.g, alto.b); if (i < n) { const q = i * 2; ix.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } } const nv = se.neve?.[K2.findIndex((q) => q[0] === R)]; if (nv) { // neve no alto: faixa branca recortada, com sombra nas dobras
        const B = new THREE.Color(0xf4f9ff), D = new THREE.Color(0xb9cfe4), v0 = v.slice(), k0 = c.length / 3, w = new THREE.Color(); for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, y = v0[i * 6 + 4], yb = nv * H * (1 + .22 * Math.sin(a * 31 + f) + .16 * Math.sin(a * 53)), t = Math.min(1, Math.max(0, (yb + 3) / (y + 3))), s = 1 + t * .06; w.copy(B).lerp(D, .5 + .5 * Math.sin(a * 23 + f * 3)); v.push(Math.cos(a) * R * .998 * s - 20 * s, y > yb ? yb : y, Math.sin(a) * R * .998 * s - 25 * s, v0[i * 6 + 3] * .998, y, v0[i * 6 + 5] * .998); c.push(w.r, w.g, w.b, B.r, B.g, B.b); if (i < n) { const q = k0 + i * 2; ix.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(ix); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: DS, fog: false })); m.matrixAutoUpdate = false; cena.add(m); }
    for (let i = 0; i < 260; i++) { const a = r() * 6.28, d = 205 + r() * 75, x = Math.cos(a) * d - 20, z = Math.sin(a) * d - 25; if (pista.livre(x, z, 4)) mata.poe(fase.fundo ? fase.fundo[r() * fase.fundo.length | 0] : r() < .6 ? 'mangueira' : r() < .5 ? 'ipe' : 'ipeRosa', x, z, r() * 6.28, 1.1 + r() * .8); }
  }
  cena.add(M.malhas(mats, ['somb', 'sombq', 'luzinha']), mata.malhas(mats.parede, undefined, ALT)); const ab = ceu(K, dir); cena.add(ab);
  // luz e sombra parada (calculada uma vez só)
  const sol = new THREE.DirectionalLight(K.sol, fase.luz?.sol ?? 3.1); sol.position.copy(dir).add(new THREE.Vector3(-20, 0, -25)); sol.target.position.set(-20, 0, -25); sol.castShadow = true; const sc = sol.shadow.camera; sc.left = sc.bottom = -265; sc.right = sc.top = 265; sc.near = 20; sc.far = 560; sol.shadow.mapSize.set(sombraMax, sombraMax); sol.shadow.bias = -.0007; sol.shadow.normalBias = .12; sol.shadow.radius = 1.6; sol.shadow.autoUpdate = false; sol.shadow.needsUpdate = true;
  cena.add(sol, sol.target, new THREE.HemisphereLight(fase.luz?.ceu ?? 0xdcebff, K.sombra, fase.luz?.geral ?? 1.75)); pista.indexa(); return { cena, sol, mats, pista: matPista, agua, ceu: ab, dir, mata };
}
function predio(m, w, d, h, c, t, r) { // casa ou prédio com degraus, frisos e janelas pintadas
  const jan = (w, d, y, hj, nx, nz, e = .04) => { for (let f = 0; f < 4; f++) { const L = f % 2 ? d : w, P = (f % 2 ? w : d) / 2 + e, n = f % 2 ? nz : nx, lj = Math.min(1.9, L / n * .68); for (let i = 0; i < n; i++) { const u = (i + .5) / n * L - L / 2, q = f % 2 ? -u : u; PINO(m, f === 0 ? u : f === 1 ? P : f === 2 ? -u : -P, y + hj / 2, f === 0 ? P : f === 1 ? q : f === 2 ? -P : -q, lj, hj, f, r() * 8 | 0); } } };
  if (h < 5.4) {
    m.caixa(0, -2, 0, w + .3, 2.5, d + .3, 0xa89478).caixa(0, .5, 0, w, h - .5, d, c); if (r() < .65) m.poe('prisma', 0, h, 0, w + 1.1, 1.9, d + 1.1, 0xd9704a, { mat: 'telha', luz: .1 }).caixa(0, h - .12, 0, w + .6, .16, d + .6, 0xf3e6cc); else { m.caixa(0, h, 0, w + .4, .35, d + .4, t).caixa(0, h + .35, 0, w * .5, .8, d + .1, c).caixa(0, h + 1.15, 0, w * .56, .2, d + .3, t); m.poe('cil', w * .3, h + .35, 0, .8, 1.1, .8, 0x3b86c4).poe('cil', w * .3, h + 1.45, 0, .84, .14, .84, 0x2f6fa6); }
    jan(w, d, 1.3, 1.7, 3, 2); for (const s of [-1, 1]) m.caixa(0, .4, s * (d / 2 + .04), 1.3, 2.3, .12, 0x7a4b32).caixa(0, 2.7, s * (d / 2 + .45), 2.4, .16, 1, t); return;
  }
  const h1 = Math.max(4.2, h * (.62 + r() * .2)), nx = Math.max(2, w / 2.5 | 0), nz = Math.max(2, d / 2.5 | 0); m.caixa(0, -2, 0, w + .24, 2.9, d + .24, 0x9c8a78).caixa(0, .9, 0, w, h1 - .9, d, c);
  for (const u of [-1, 1]) for (const v of [-1, 1]) m.caixa(u * (w / 2 - .2), .9, v * (d / 2 - .2), .7, h1 - .9, .7, t);
  const and = Math.max(1, Math.floor((h1 - 1) / 2.7)), pa = (h1 - 1) / and; for (let i = 0; i < and; i++) { jan(w, d, 1.2 + i * pa, pa * .72, nx, nz); if (i) m.caixa(0, .92 + i * pa, 0, w + .22, .18, d + .22, CREME); }
  m.caixa(0, h1, 0, w + .6, .45, d + .6, t); if (h - h1 > 1.4) { m.caixa(0, h1 + .45, 0, w * .72, h - h1, d * .72, c); if (h - h1 > 2.4) jan(w * .72, d * .72, h1 + .9, 1.5, 2, 2); m.caixa(0, h + .45, 0, w * .78, .35, d * .78, t); }
  const y = h - h1 > 1.4 ? h + .8 : h1 + .45, s = h - h1 > 1.4 ? .7 : 1, k = r(); if (k < .45) m.poe('cil', w * .16 * s, y, d * .12, .95, 1.2, .95, 0x3b86c4).poe('cil', w * .16 * s, y + 1.2, d * .12, 1, .15, 1, 0x2f6fa6); else m.caixa(0, y, 0, w * .34 * s, 1.1, d * .34, c).caixa(0, y + 1.1, 0, w * .4 * s, .2, d * .4, t); m.caixa(-w * .24 * s, y, -d * .2, 1.1, .7, .9, 0xd9d6cf); if (k > .3) { m.poe('cil8', -w * .1 * s, y, d * .22, .04, 2.6, .04, 0x777b80); m.caixa(-w * .1 * s, y + 2.1, d * .22, 1, .05, .05, 0x777b80); }
}

const mist = (a, b, t) => a + (b - a) * t;
// Água de rio e mar: o chão afunda e uma lâmina única cobre a parte baixa, clara na margem e funda no meio.
function mar(pista, K, fase) {
  const T = 960, n = 150, c = T / n, v = [], cr = [], uv = [], ix = [], id = new Map(), raso = new THREE.Color(K.raso || 0x7fd6c8), fundo = new THREE.Color(K.agua || 0x1f7fa6), q = new THREE.Color(), dd = fase.aguaDupla, du = dd && { nx: Math.sin(dd.ang * .0174533), nz: -Math.cos(dd.ang * .0174533), dist: dd.dist, c: new THREE.Color(), r: new THREE.Color(dd.raso), f: new THREE.Color(dd.cor) };
  const V = (i, j) => { const k = i * 1000 + j; if (id.has(k)) return id.get(k); const x = i * c - T / 2 - 20, z = j * c - T / 2 - 25, w = pista.agua(x, z), t = lim((w - 1) / (fase.praia ? 34 : 12), 0, 1); q.copy(raso).lerp(fundo, Math.sqrt(t)); if (du) { const e = lim(x * du.nx + z * du.nz - du.dist + Math.sin(z * .06) * 7 + Math.sin(x * .11 + z * .21) * 3, -3, 3) / 6 + .5; if (e > 0) q.lerp(du.c.copy(du.r).lerp(du.f, Math.sqrt(t)), e); } if (w < 3) q.lerp(BRANCO, .55 * lim((3 - w) / 4, 0, 1)); v.push(x, -.32, z); cr.push(q.r, q.g, q.b); uv.push(x / 15, z / 15); id.set(k, v.length / 3 - 1); return v.length / 3 - 1; };
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = (i + .5) * c - T / 2 - 20, z = (j + .5) * c - T / 2 - 25; if (pista.agua(x, z) < -9) continue; const a = V(i, j), b = V(i + 1, j), d = V(i, j + 1), e = V(i + 1, j + 1); ix.push(a, d, b, b, d, e); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(cr, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .09, metalness: .1, envMapIntensity: 1.25, normalMap: TX.relevo(TX.ondas(), 3), normalScale: new THREE.Vector2(.5, .5) }), m = new THREE.Mesh(g, mat); m.receiveShadow = true; m.matrixAutoUpdate = false; return { malha: m, mat };
}
const BRANCO = new THREE.Color(1, 1, 1);
function pontes(m, pista, add, mat, cl, fase) { // onde a pista passa sobre a água nascem laterais, pilares e guarda-corpo
  const o = fase.ponte || {}, cor = o.cor || 0xd9d4c8, cor2 = o.cor2 || 0xffffff;
  for (const [cam, L] of [[pista.eixo, pista.meia + 2.8], ...pista.atalhos.map((a) => [a, a.larg / 2 + .7])]) {
    let i0 = -1; const n = cam.N, molha = (i) => { const a = cam.am[i % n]; return pista.agua(a.x, a.z) > -3; };
    for (let i = 0; i <= n; i++) { const w = i < n && molha(i); if (w && i0 < 0) i0 = i; if (!w && i0 >= 0) { const fim = i; for (const s of [-1, 1]) add(fita(cam, s * L, s * (L + .02), .08, cl(cor, .8), { y2: -1.2, de: i0, ate: Math.min(fim, cam.fechada ? n : n - 1) }), mat);
      for (let k = i0; k <= fim; k++) { const a = cam.am[k % n], g = a.h * 57.2958; for (const s of [-1, 1]) { const x = a.x - a.tz * s * (L - .3), z = a.z + a.tx * s * (L - .3); m.em(x, z, g).caixa(0, .06, 0, .3, k % 3 ? .9 : 1.25, .3, cor2).caixa(0, .95, 0, .26, .16, cam.passo + .1, cor).caixa(0, .5, 0, .14, .1, cam.passo + .1, cor); pista.solido(x, z, .8); } if (k % 9 === 4) { m.em(a.x, a.z, g).caixa(0, -3, 0, L * 2 - 1, 2.6, 1.6, cl(cor, .75)); if (o.arco) for (const s of [-1, 1]) for (let q = 0; q < 9; q++) { const u = q / 8 * 2 - 1; m.caixa(s * (L + .1), 1 + (1 - u * u) * o.arco, u * 9, .45, .5, 2.4, o.corArco || cor2, { rx: Math.atan(u * 2 * o.arco / 9) }); if (q % 2 === 0) m.caixa(s * (L + .1), .6, u * 9, .14, .6 + (1 - u * u) * o.arco, .14, cor); } } }
      i0 = -1; } }
  }
}
export function marco2(m, pista, o, chao) { // marcos novos: { base: [largura, fundo], faz(m, o) }
  const q = MARCOS2[o.tipo], [w, d] = q.base, a = -(o.rot || 0) * Math.PI / 180, e = o.esc || 1; if (chao && !q.agua) chao(o.x, o.z, w * e * 1.2 + 1, d * e * 1.2 + 1, 1, o.rot || 0); m.em(o.x, o.z, o.rot || 0, o.y || 0, e); q.faz(m, o);
  if (pista) { const R = Math.max(.6, Math.min(w, d) * e / 2 * 1.02), nx = Math.max(1, Math.ceil(w * e / R / 1.5)), nz = Math.max(1, Math.ceil(d * e / R / 1.5)); for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const u = nx > 1 ? (i / (nx - 1) - .5) * (w * e - R * 2) : 0, v = nz > 1 ? (j / (nz - 1) - .5) * (d * e - R * 2) : 0; pista.solido(o.x + Math.cos(a) * u + Math.sin(a) * v, o.z - Math.sin(a) * u + Math.cos(a) * v, R); } }
}
function chale(m, w, d, h, c, t, r) { // casa de lugar frio: pé de pedra, parede de madeira, telhado bem inclinado
  const H = h > 5.6 ? 5.4 : 3, mol = 0xfaf4e6, tel = [0x55606a, 0x7a3a30, 0x3f5a4c, 0x6a4a38][r() * 4 | 0], al = Math.min(w, d) * .62, deita = w > d, L = deita ? w : d, P = deita ? d : w;
  const G = deita ? Math.PI / 2 : 0, X = (u, v) => deita ? [v, -u] : [u, v]; const cx = (u, y, v, a, b, e, cor, o = {}) => { const [x, z] = X(u, v); m.caixa(x, y, z, a, b, e, cor, { ...o, ry: G }); };
  cx(0, -2, 0, P + .3, 2.9, L + .3, 0x8f8a80); cx(0, .9, 0, P, H - .9, L, c); for (let y = 1.3; y < H; y += .55) cx(0, y, 0, P + .05, .07, L + .05, new THREE.Color(c).multiplyScalar(.72).getHex(), { luz: 0 });
  m.poe('prisma', 0, H, 0, P + 1.4, al, L + 1.4, tel, { ry: G, luz: .12 }); m.poe('prisma', 0, H - .02, 0, P - .05, al * .86, L + 1.44, c, { ry: G, luz: .05 });
  for (const s of [-1, 1]) { cx(0, H + al * .22, s * (L / 2 + .76), 1.1, 1.2, .08, mol); cx(0, H + al * .22 + .12, s * (L / 2 + .8), .8, .95, .08, 0x33485a); cx(-P * .27, 1.35, s * (L / 2 + .05), 1.5, 1.5, .1, mol); cx(-P * .27, 1.5, s * (L / 2 + .1), 1.2, 1.2, .1, 0x33485a); cx(P * .2, .7, s * (L / 2 + .06), 1.3, 2.2, .12, mol); cx(P * .2, .7, s * (L / 2 + .12), 1, 2, .1, tel); for (const k of [-.3, .3]) { cx(s * (P / 2 + .05), 1.35, k * L, .1, 1.5, 1.6, mol); cx(s * (P / 2 + .1), 1.5, k * L, .1, 1.2, 1.3, 0x33485a); if (H > 5) { cx(s * (P / 2 + .05), 3.5, k * L, .1, 1.3, 1.6, mol); cx(s * (P / 2 + .1), 3.65, k * L, .1, 1, 1.3, 0x33485a); } } }
  cx(P * .24, H + al * .3, L * .22, .9, al * .85, .9, 0x8f8a80); cx(P * .24, H + al * 1.15, L * .22, 1.1, .2, 1.1, 0x5a554d);
}
function oriental(m, w, d, h, c, t, r) { // casa do leste da Ásia: base de pedra, pilares, painéis claros e telhado de abas largas com as pontas para cima
  const mad = [0x5a3a2a, 0x7a2f24, 0x6a4a34][r() * 3 | 0], tel = [0x4a5560, 0x5a6068, 0x3f4a4e, 0x6a5444][r() * 4 | 0], n = h > 7.5 ? 2 : 1, a = 3.1; m.caixa(0, 0, 0, w + .7, .5, d + .7, 0xa8a49c);
  const aba = (y, W, D, H, k) => { for (let i = 0; i < k; i++) { const u = Math.pow(i / k, .62); m.caixa(0, y + i * H / k, 0, W * (1 - .42 * u), H / k + .05, D * (1 - .84 * u), tel, { luz: i % 2 ? .12 : .02 }); } for (const u of [-1, 1]) for (const v of [-1, 1]) m.poe('cone', u * W * .5, y - .05, v * D * .5, .2, .8, .2, tel, { rz: -u * .7, rx: v * .7, luz: 0 }); };
  for (let j = 0; j < n; j++) { const q = 1 - j * .16, W = w * q, D = d * q, y = .5 + j * (a + .7); m.caixa(0, y, 0, W, a, D, c, { luz: .1 }); for (const u of [-1, 1]) { for (let i = 0; i < 4; i++) m.caixa(-W / 2 + i * W / 3, y, u * D / 2, .26, a, .2, mad, { luz: 0 }); for (let i = 0; i < 3; i++) { const x = -W / 3 + i * W / 3, porta = !j && i === 1; m.caixa(x, y + (porta ? .05 : .9), u * (D / 2 + .03), W * .22, porta ? 2.3 : 1.4, .1, porta ? mad : 0xfbf0d4, { luz: 0 }); if (!porta) { m.caixa(x, y + 1.55, u * (D / 2 + .09), W * .22, .1, .06, mad, { luz: 0 }); m.caixa(x, y + .9, u * (D / 2 + .09), .1, 1.4, .06, mad, { luz: 0 }); } } m.caixa(u * (W / 2 + .03), y + .9, 0, .1, 1.4, D * .34, 0xfbf0d4, { luz: 0 }); } aba(y + a, W + 2.4, D + 2.4, j === n - 1 ? 2 : .8, j === n - 1 ? 5 : 2); }
  m.caixa(0, .5 + n * a + (n - 1) * .7 + 1.95, 0, w * (n > 1 ? .5 : .6), .3, .4, tel, { luz: 0 });
}
function cubo(m, w, d, h, c, t, r) { // casa das ilhas gregas: blocos caiados, porta e janela azuis, às vezes uma cúpula
  const A = [0x2a78c8, 0x2a78c8, 0x3a9ab8, 0xc8603a][r() * 4 | 0], b = Math.min(h, 3.4 + r() * 2), L = { luz: 0 }; m.caixa(0, 0, 0, w, b, d, c, { luz: .1 }).caixa(0, b, 0, w + .12, .4, d + .12, 0xffffff, L);
  const dois = r() < .55, x2 = (r() < .5 ? -1 : 1) * w * .2; if (dois) { m.caixa(x2, b + .3, 0, w * .56, 2.9, d * .7, c, { luz: .1 }).caixa(x2, b + 3.2, 0, w * .56 + .12, .35, d * .7 + .12, 0xffffff, L); } else if (r() < .35) m.poe('cil', 0, b + .3, 0, 1.9, .9, 1.9, 0xffffff).poe('meia', 0, b + 1.2, 0, 1.9, 1.75, 1.9, 0x1f6cc8, { luz: .25 });
  for (const s of [-1, 1]) { m.caixa(-w * .2, 0, s * (d / 2 + .03), 1.2, 2.3, .1, A, L).caixa(w * .22, 1.1, s * (d / 2 + .03), 1.1, 1.2, .1, A, L).caixa(s * (w / 2 + .03), 1.1, 0, .1, 1.2, 1.1, A, L); if (dois) m.caixa(x2, b + 1.2, s * (d * .35 + .03), 1, 1.2, .1, A, L); }
  if (r() < .5) for (let i = 0; i < 5; i++) m.poe('bola1', -w * .2 + 1 + (i % 2) * .4, .6 + i * .55, d / 2 + .15, .5, .42, .25, i % 3 ? 0xe0308a : 0x4a8a3a, L);
}
function sobrado(m, w, d, h, c, t, r, az) { // casario antigo: porta alta, janelas com moldura, telhado de barro
  const and = h > 6.2 ? 2 : 1, H = and === 2 ? 6.6 : 3.9, mol = 0xfffaf0, folha = [0x2f6f8f, 0x2e7d52, 0x8c3b2a, 0x3b5b92, 0x5b4636][r() * 5 | 0]; m.caixa(0, -2, 0, w + .2, 2.7, d + .2, 0xb8a68c).caixa(0, .7, 0, w, H - .7, d, az && r() < az ? 0xf4f8ff : c, az && r() < az ? { mat: 'azulejo', luz: .05 } : undefined).caixa(0, H, 0, w + .5, .3, d + .5, mol); m.poe('prisma', 0, H + .3, 0, w + 1.2, 1.7 + r() * .6, d + 1.2, 0xc9633d, { mat: 'telha', luz: .1 });
  for (const u of [-1, 1]) for (const v of [-1, 1]) m.caixa(u * (w / 2 - .14), .7, v * (d / 2 - .14), .42, H - .7, .42, mol); if (and === 2) m.caixa(0, 3.5, 0, w + .2, .2, d + .2, mol);
  for (let f = 0; f < 4; f++) { const L = f % 2 ? d : w, P = (f % 2 ? w : d) / 2, n = Math.max(2, L / 2.6 | 0), a = f * Math.PI / 2; for (let k = 0; k < and; k++) for (let i = 0; i < n; i++) { const u = (i + .5) / n * L - L / 2, y = .8 + k * 3, porta = !k && (i === (n >> 1)) && f % 2 === 0, hh = porta ? 2.5 : 1.7, y0 = porta ? .5 : y + .5, X = Math.cos(a) * u + Math.sin(a) * P, Z = -Math.sin(a) * u + Math.cos(a) * P; m.caixa(X, y0 - .1, Z, 1.25, hh + .3, .14, mol, { ry: a }); m.caixa(X + Math.sin(a) * .05, y0, Z + Math.cos(a) * .05, .95, hh, .14, folha, { ry: a }); if (!porta) m.caixa(X + Math.sin(a) * .09, y0 + .15, Z + Math.cos(a) * .09, .06, hh - .3, .12, mol, { ry: a }); if (k && f % 2 === 0) m.caixa(X + Math.sin(a) * .3, y0 - .2, Z + Math.cos(a) * .3, 1.5, .75, .08, 0x3a4144, { ry: a }); } }
}
