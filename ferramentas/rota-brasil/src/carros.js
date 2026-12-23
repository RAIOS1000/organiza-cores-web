// Carrinhos próprios (nenhum modelo real). v = velocidade, g = curva, t = turbo, terra = fora do asfalto.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { Massa } from './massa.js';
export const CARROS = [
  { id: 'cerradinho', nome: 'Cerradinho', preco: 0, st: { v: 1, g: 1, t: 1, terra: 1 }, d: 'Equilibrado em tudo. Bom para começar.' },
  { id: 'poeira', nome: 'Poeira', preco: 300, st: { v: .985, g: 1.03, t: 1, terra: 1.3 }, d: 'Jipe valente: quase não perde velocidade fora do asfalto.' },
  { id: 'vento', nome: 'Vento', preco: 500, st: { v: 1, g: 1.1, t: 1, terra: 1.1 }, d: 'Bugue leve que vira mais fácil.' },
  { id: 'boiadeira', nome: 'Boiadeira', preco: 700, st: { v: 1.01, g: .98, t: 1.18, terra: 1.1 }, d: 'Picape com o turbo mais forte.' },
  { id: 'faisca', nome: 'Faísca', preco: 1200, st: { v: 1.045, g: 1.02, t: 1.05, terra: .9 }, d: 'O mais rápido no asfalto. Evite a grama.' },
];
export const PINTURAS = [
  { id: 'terra', nome: 'Vermelho-terra', cor: 0xd8412f, preco: 0 }, { id: 'ipe', nome: 'Amarelo-ipê', cor: 0xffc21a, preco: 0 },
  { id: 'arara', nome: 'Azul-arara', cor: 0x2277d4, preco: 80 }, { id: 'pequi', nome: 'Verde-pequi', cor: 0x5fae35, preco: 80 }, { id: 'flor', nome: 'Rosa-ipê', cor: 0xee6fa6, preco: 120 },
  { id: 'noite', nome: 'Azul-noite', cor: 0x2b3566, preco: 120 }, { id: 'algodao', nome: 'Branco-algodão', cor: 0xf7f2e6, preco: 120 }, { id: 'ouro', nome: 'Ouro', cor: 0xe5a92a, preco: 600, brilho: 1 },
];
const RB = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 3, r).toNonIndexed();
const matCache = {}; function mat(brilho) { return matCache[brilho] ||= new THREE.MeshPhongMaterial({ vertexColors: true, shininess: brilho ? 110 : 60, specular: brilho ? 0xffe9a8 : 0x555555 }); }
export function fazCarro(id, cor, capacete = 0xffffff, brilho = 0) {
  const g = new THREE.Group(), corpo = new THREE.Group(), m = new Massa(), P = (w, h, d, r, x, y, z, c, o) => m.poe(RB(w, h, d, r), x, y, z, 1, 1, 1, c, { luz: .1, ...o });
  const esc = new THREE.Color(cor).multiplyScalar(.62).getHex(), PR = 0x2c2a33, VD = 0x9fd3e6, CR = 0xf4efe2; let rr = .52, bit = 1.02, ex = 1.18;
  if (id === 'cerradinho') { P(2.05, .7, 3.7, .32, 0, .78, 0, cor); P(1.7, .72, 1.75, .3, 0, 1.38, .25, cor); P(1.5, .5, 1.85, .16, 0, 1.4, .22, VD); P(1.78, .44, 1.2, .16, 0, 1.4, .3, VD); P(1.74, .14, 1.6, .06, 0, 1.75, .3, CR); P(2.12, .24, .5, .1, 0, .6, -1.72, CR); P(2.12, .24, .5, .1, 0, .6, 1.72, CR); }
  if (id === 'poeira') { rr = .66; P(2.1, .85, 3.6, .14, 0, 1, 0, cor); P(1.9, .8, 1.7, .1, 0, 1.75, .55, PR); P(1.94, .5, 1.3, .06, 0, 1.75, .55, VD); P(2, .14, 1.9, .05, 0, 2.18, .5, cor); P(.9, .9, .3, .14, 0, 1.25, 1.95, PR); P(2.2, .26, .4, .08, 0, .75, -1.85, PR); for (const s of [-.6, 0, .6]) m.poe('cil8', s, 2.25, -.35, .17, .2, .17, 0xffe08a); }
  if (id === 'vento') { P(1.5, .5, 3.6, .24, 0, .75, 0, cor); P(1.9, .3, 1.1, .12, 0, .78, .7, esc); P(1.1, .32, 1, .14, 0, 1.02, -.95, cor); for (const s of [-1, 1]) { m.poe('cil8', s * .62, .95, .95, .07, 1.25, .07, CR); m.poe('cil8', s * .62, .95, -.3, .07, 1.25, .07, CR, { rx: .25 }); m.poe('cil8', s * .62, 2.15, .4, .07, 1.35, .07, CR, { rx: Math.PI / 2 }); } m.poe('cil8', 0, 2.1, .98, .07, 1.3, .07, CR, { rz: Math.PI / 2 }); P(.8, .5, .7, .1, 0, 1.05, 1.4, PR); ex = 1.22; }
  if (id === 'boiadeira') { rr = .62; P(2.1, .75, 4, .22, 0, .92, 0, cor); P(1.85, .75, 1.35, .22, 0, 1.6, -.35, cor); P(1.62, .5, 1.45, .12, 0, 1.62, -.36, VD); P(1.92, .44, .95, .12, 0, 1.62, -.32, VD); P(1.7, .3, 1.5, .06, 0, 1.2, 1.12, PR); for (const s of [-1, 1]) P(.2, .34, 1.7, .06, s * .94, 1.42, 1.12, esc); P(2.16, .3, .4, .1, 0, .75, -1.98, CR); P(1, .4, .7, .1, 0, 1.42, 1.1, 0xd9b45a); bit = 1.2; }
  if (id === 'faisca') { rr = .5; P(2.1, .5, 4, .22, 0, .68, 0, cor); P(1.5, .46, 1.7, .2, 0, 1.08, .25, VD); P(1.3, .16, 1.1, .06, 0, 1.32, .35, cor); P(.42, .1, 3.96, .04, 0, .94, 0, CR); P(2.1, .12, .5, .05, 0, 1.42, 1.72, cor); for (const s of [-1, 1]) P(.14, .5, .3, .05, s * .8, 1.15, 1.72, esc); bit = 1.25; }
  m.poe('bola2', 0, id === 'faisca' ? 1.28 : id === 'vento' ? 1.72 : id === 'boiadeira' ? 1.75 : id === 'poeira' ? 1.8 : 1.5, id === 'boiadeira' ? -.35 : .3, .4, .4, .4, capacete);
  const zf = id === 'cerradinho' ? 1.86 : 2; for (const s of [-1, 1]) { m.poe('bola', s * .68, .86, -zf, .2, .2, .12, 0xfff6cf, { luz: 0 }); P(.4, .16, .1, .03, s * .66, .86, zf, 0xe8352a); m.poe('cil8', s * .4, .42, zf - .1, .12, .4, .12, 0x8a8a90, { rx: Math.PI / 2 }); }
  const mc = new THREE.Mesh(m.geo(), mat(brilho)); mc.receiveShadow = true; corpo.add(mc); g.add(corpo);
  const mr = new Massa(); mr.poe('cil', 0, -.19, 0, rr, .38, rr, PR, { luz: 0 }).poe('cil', 0, -.21, 0, rr * .55, .42, rr * .55, CR, { luz: 0 }).poe('caixa', 0, -.22, 0, rr * .9, .44, .12, 0x9a9aa2, { luz: 0 }); const gr = mr.geo().rotateZ(Math.PI / 2); const rodas = [];
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const p = new THREE.Group(), w = new THREE.Mesh(gr, mat(0)); p.position.set(x * (ex - .12), rr, z * bit); p.add(w); g.add(p); rodas.push({ p, w, frente: z < 0 }); }
  const so = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 4.8).rotateX(-Math.PI / 2), sombraMat()); so.position.y = .19; so.renderOrder = 2; g.add(so);
  g.userData = { corpo, rodas, so, rr }; return g;
}
let sm; function sombraMat() { if (sm) return sm; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), q = x.createRadialGradient(32, 32, 10, 32, 32, 32); q.addColorStop(0, 'rgba(40,24,50,.62)'); q.addColorStop(.6, 'rgba(40,24,50,.42)'); q.addColorStop(1, 'rgba(40,24,50,0)'); x.fillStyle = q; x.fillRect(0, 0, 64, 64); return sm = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }); }
