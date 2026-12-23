// Árvores com copa de folhas: troncos e tufos repetidos por instância, em pedaços do mapa.
import * as THREE from 'three';
import { Massa } from './massa.js';
import { sorteio } from './pista.js';
import { tex, folhas } from './textura.js';
import { veste } from './luz.js';
const A = new THREE.Vector3(), D = new THREE.Vector3(), X = new THREE.Vector3(), Y = new THREE.Vector3(), C = new THREE.Color(), UP = new THREE.Vector3(0, 1, 0);
function vazio() { return { v: [], n: [], c: [], u: [] }; }
function carta(b, p, nor, cor, tam, r, giro) { // um tufo de folhas virado para fora da copa
  D.copy(nor); X.crossVectors(Math.abs(D.y) > .95 ? new THREE.Vector3(1, 0, 0) : UP, D).normalize(); Y.crossVectors(D, X); const a = giro ?? r() * 6.28, ca = Math.cos(a) * tam, sa = Math.sin(a) * tam, q = [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]];
  for (const [i, j] of q) { const s = i * ca - j * sa, t = i * sa + j * ca; b.v.push(p.x + X.x * s + Y.x * t, p.y + X.y * s + Y.y * t, p.z + X.z * s + Y.z * t); b.n.push(nor.x, nor.y, nor.z); b.c.push(cor.r, cor.g, cor.b); b.u.push((i + 1) / 2, (j + 1) / 2); }
}
function copa(bolas, n, tam, cores, r, topo, base, sb = .5) { // bolas = [x,y,z,raioXZ,raioY]
  const b = vazio(), nn = new THREE.Vector3(), cor = new THREE.Color(); const V = bolas.reduce((s, q) => s + q[3] * q[3], 0);
  for (const q of bolas) { const m = Math.round(n * q[3] * q[3] / V); for (let i = 0; i < m; i++) { const y = 1 - (i + .5) / m * 1.72, a = i * 2.39996 + r() * .5, s = Math.sqrt(Math.max(0, 1 - y * y)), k = .7 + r() * .3; nn.set(Math.cos(a) * s, y, Math.sin(a) * s); A.set(q[0] + nn.x * q[3] * k, q[1] + nn.y * q[4] * k, q[2] + nn.z * q[3] * k); const h = (A.y - base) / (topo - base); cor.set(cores[r() * cores.length | 0]).multiplyScalar(sb + (1.12 - sb) * Math.max(0, h) + .12 * nn.y + (k - .85) * .6); const v = nn.clone(); v.x += (r() - .5) * .9; v.y += (r() - .5) * .9 + .15; v.z += (r() - .5) * .9; carta(b, A, v.normalize(), cor, tam * (.8 + r() * .45), r); } } return b;
}
const galho = (m, x0, y0, z0, x1, y1, z1, e0, cor) => { D.set(x1 - x0, y1 - y0, z1 - z0); const l = D.length(), g = new THREE.CylinderGeometry(e0 * .55, e0, l, 7).toNonIndexed(); g.translate(0, l / 2, 0); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, D.normalize())); m.poe(g, x0, y0, z0, 1, 1, 1, cor, { luz: .3 }); };
function monta(esp, r) {
  const m = new Massa(); let f, tx = 'folha';
  if (esp === 'mangueira') { const T = 0x7a5640; galho(m, 0, 0, 0, .1, 1.9, 0, .4, T); galho(m, .1, 1.7, 0, 1.1, 3.2, .5, .22, T); galho(m, .1, 1.7, 0, -1, 3.3, -.4, .22, T); galho(m, .1, 1.7, 0, .1, 3.6, -.7, .2, T); f = copa([[0, 4.3, 0, 2.2, 1.7], [1.45, 3.6, .6, 1.5, 1.2], [-1.4, 3.7, -.5, 1.55, 1.25], [.2, 3.6, -1.5, 1.4, 1.1], [-.3, 3.5, 1.5, 1.4, 1.1]], 120, .82, [0x4f9a34, 0x3f8430, 0x6cb341, 0x5aa53a], r, 6, 2.3); }
  if (esp === 'ipe' || esp === 'ipeRosa') { const T = 0x8a6a54, c = esp === 'ipe' ? [0xffd21a, 0xffdf3a, 0xffc60a, 0xffe968] : [0xf585b6, 0xfba6cc, 0xec6fa6, 0xffc0da]; galho(m, 0, 0, 0, .15, 2.3, 0, .32, T); for (const [x, y, z] of [[1.4, 4.1, .4], [-1.3, 4.2, -.5], [.2, 4.9, .1], [-.4, 4, 1.4], [.5, 4, -1.4]]) galho(m, .15, 2.1, 0, x, y, z, .17, T); f = copa([[0, 5.1, 0, 1.6, 1.05], [1.6, 4.4, .5, 1.2, .8], [-1.5, 4.5, -.6, 1.25, .85], [-.5, 4.3, 1.6, 1.15, .8], [.6, 4.3, -1.6, 1.15, .8]], 104, .66, c, r, 6, 3.1, .84); tx = 'flor'; }
  if (esp === 'cerrado') { const T = 0x5e4636; galho(m, 0, 0, 0, .4, 1.2, 0, .3, T); galho(m, .4, 1.1, 0, -.9, 2.7, .3, .2, T); galho(m, .4, 1.1, 0, 1.3, 2.8, -.2, .2, T); f = copa([[-1.1, 3, .3, 1.35, .65], [1.3, 3.1, -.2, 1.4, .7], [.2, 3.5, 0, 1.1, .6]], 58, .7, [0x93a848, 0x7d9a3c, 0xa8b555], r, 4.1, 2.3); }
  if (esp === 'arbusto') { f = copa([[0, .45, 0, .95, .65], [.7, .35, .4, .6, .5]], 26, .55, [0xa3ad4a, 0x8a9c40, 0xb9b458], r, 1.1, -.2); }
  if (esp === 'buriti') { for (let i = 0; i < 6; i++) m.poe('cil8', 0, i, 0, .3 - i * .012, 1.02, .3 - i * .012, i % 2 ? 0x9a7f62 : 0x8f7458, { luz: .3 }); f = vazio(); tx = 'palma'; const cor = new THREE.Color(); for (let i = 0; i < 13; i++) { const a = i * 2.4, el = i < 5 ? .95 : i < 9 ? .4 : -.1, L = 2.9, P = []; for (let k = 0; k <= 4; k++) { const u = k / 4, e = el - u * u * 1.25; P.push([(P[k - 1]?.[0] || 0) + (k ? Math.cos(e) * L / 4 : 0), (P[k - 1]?.[1] || 0) + (k ? Math.sin(e) * L / 4 : 0)]); } for (let k = 0; k < 4; k++) { const [r0, y0] = P[k], [r1, y1] = P[k + 1], q = [[r0, y0, -1, k / 4], [r0, y0, 1, k / 4], [r1, y1, 1, (k + 1) / 4], [r0, y0, -1, k / 4], [r1, y1, 1, (k + 1) / 4], [r1, y1, -1, (k + 1) / 4]]; for (const [rr, y, s, u] of q) { const w = .95; f.v.push(Math.cos(a) * rr - Math.sin(a) * s * w, 6 + y - Math.abs(s) * .18, Math.sin(a) * rr + Math.cos(a) * s * w); D.set(Math.cos(a) * .35, 1, Math.sin(a) * .35).normalize(); f.n.push(D.x, D.y, D.z); cor.set(i % 3 ? 0x5fa644 : 0x7fbc52).multiplyScalar(.62 + .45 * (el + .3)); f.c.push(cor.r, cor.g, cor.b); f.u.push((s + 1) / 2, u); } } } }
  if (esp === 'capim' || esp === 'florzinha') { f = vazio(); tx = 'capim'; for (let i = 0; i < 3; i++) { const a = i * 1.05, ca = Math.cos(a) * .75, sa = Math.sin(a) * .75; for (const [s, t] of [[-1, 0], [1, 0], [1, 1], [-1, 0], [1, 1], [-1, 1]]) { f.v.push(ca * s, t * 1.05, sa * s); f.n.push(0, 1, 0); const l = .55 + t * .55; C.set(0xc9b552).multiplyScalar(l); f.c.push(C.r, C.g, C.b); f.u.push((s + 1) / 2, t); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(f.v, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(f.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(f.c, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(f.u, 2)); return { tronco: m.p.size ? m.geo() : null, folha: g, tx };
}
const VENTO = { mangueira: .0016, ipe: .0018, ipeRosa: .0018, cerrado: .002, arbusto: .03, buriti: .0022, capim: .16 };
export class Mata {
  constructor() { this.l = {}; }
  poe(esp, x, z, rot, esc, cor) { (this.l[esp] ||= []).push([x, z, rot, esc, cor]); }
  malhas(matTronco, r = sorteio(77)) {
    const g = new THREE.Group(), T = {}, mt = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3();
    for (const esp in this.l) {
      const { tronco, folha, tx } = monta(esp, r); T[tx] ||= tex(folhas(tx), { fixa: 1, an: 4 }); const mat = veste(new THREE.MeshLambertMaterial({ map: T[tx], vertexColors: true, alphaTest: .42, side: THREE.DoubleSide }), { vento: VENTO[esp], folha: 1 }), dep = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: T[tx], alphaTest: .42, side: THREE.DoubleSide });
      const Q = new Map(); for (const i of this.l[esp]) { const k = Math.floor(i[0] / 85) + ',' + Math.floor(i[1] / 85); if (!Q.has(k)) Q.set(k, []); Q.get(k).push(i); }
      for (const li of Q.values()) for (const [geo, m, som] of [[tronco, matTronco, 1], [folha, mat, 0]]) { if (!geo) continue; const im = new THREE.InstancedMesh(geo, m, li.length); li.forEach(([x, z, rot, e, cor], i) => { im.setMatrixAt(i, mt.compose(p.set(x, 0, z), q.setFromAxisAngle(UP, rot), s.set(e, e * (.92 + (i % 5) * .04), e))); if (!som) im.setColorAt(i, C.setHex(cor || 0xffffff).multiplyScalar(.9 + r() * .22)); }); im.castShadow = esp !== 'capim'; im.receiveShadow = true; if (!som) im.customDepthMaterial = dep; im.userData.extra = esp === 'capim'; im.computeBoundingSphere(); g.add(im); }
    } return g;
  }
}
