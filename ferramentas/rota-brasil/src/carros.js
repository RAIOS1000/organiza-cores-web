// Carrinhos próprios (nenhum modelo real). v = velocidade, g = curva, t = turbo, terra = fora do asfalto.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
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

const RB = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, Math.min(w, h, d) < .22 ? 1 : 2, r).toNonIndexed(), PR = 0x24232b, CR = 0xf4efe2, CZ = 0xc9ccd2;
let MT; function mats() { // lataria com verniz, vidro, cromado, plástico e luzes
  if (MT) return MT; const S = THREE.MeshStandardMaterial; return MT = {
    tinta: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .34, metalness: .1, clearcoat: 1, clearcoatRoughness: .04, envMapIntensity: 1.25, side: THREE.DoubleSide }), ouro: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .26, metalness: .5, clearcoat: 1, clearcoatRoughness: .04, envMapIntensity: 1.9, side: THREE.DoubleSide }),
    vidro: new S({ vertexColors: true, roughness: .05, metalness: .55, envMapIntensity: 1.5, transparent: true, opacity: .84 }), cromo: new S({ vertexColors: true, roughness: .18, metalness: .9, envMapIntensity: 1.4 }), parede: new S({ vertexColors: true, roughness: .62, envMapIntensity: .7, side: THREE.DoubleSide }), luzinha: new THREE.MeshBasicMaterial({ vertexColors: true }),
  };
}
// Lataria: perfil lateral com cantos arredondados e caixa de roda recortada, afinando para cima e nas pontas.
function lataria(pts, larg, o = {}) {
  const P = []; for (const q of pts) { if (q[0] === 'roda') { const [, zc, yc, R, dir] = q; for (let i = 0; i <= 14; i++) { const a = Math.PI * i / 14; P.push([zc - Math.cos(a) * R, yc + Math.sin(a) * R, 0]); } } else P.push([q[0], q[1], q[2] ?? .16]); }
  const s = new THREE.Shape(), n = P.length; for (let i = 0; i < n; i++) { const p = P[i], a = P[(i + n - 1) % n], b = P[(i + 1) % n], la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]), r = Math.min(p[2], la * .48, lb * .48), x0 = p[0] + (a[0] - p[0]) / la * r, y0 = p[1] + (a[1] - p[1]) / la * r; i ? s.lineTo(x0, y0) : s.moveTo(x0, y0); if (r > .001) s.quadraticCurveTo(p[0], p[1], p[0] + (b[0] - p[0]) / lb * r, p[1] + (b[1] - p[1]) / lb * r); } s.closePath();
  const bv = o.bisel ?? .13; let g = new THREE.ExtrudeGeometry(s, { depth: larg - bv * 2, bevelEnabled: true, bevelSize: bv, bevelThickness: bv, bevelOffset: -bv, bevelSegments: 3, curveSegments: 4 }); g.translate(0, 0, -(larg - bv * 2) / 2); g.rotateY(-Math.PI / 2);
  const v = g.attributes.position, y0 = o.y0 ?? .9; for (let i = 0; i < v.count; i++) { const y = v.getY(i), z = v.getZ(i); v.setX(i, v.getX(i) * (1 - (o.topo ?? .1) * Math.max(0, y - y0)) * (1 - (o.ponta ?? .1) * Math.pow(Math.abs(z) / 2, 4))); } g = toCreasedNormals(g, .62); return g;
}
function roda(rr, larg, cor, raios) {
  const m = new Massa(), l = larg / 2, L = (p, k = 22) => { const g = new THREE.LatheGeometry(p.map(([r, y]) => new THREE.Vector2(r, y)), k); return toCreasedNormals(g, .6); };
  m.poe(L([[rr * .64, -l], [rr * .8, -l * 1.02], [rr * .95, -l * .86], [rr, -l * .55], [rr, l * .55], [rr * .95, l * .86], [rr * .8, l * 1.02], [rr * .64, l]]), 0, 0, 0, 1, 1, 1, 0x1f1e25, { luz: 0 });
  for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; m.poe('caixa', Math.cos(a) * rr * .995, -l * .5, Math.sin(a) * rr * .995, .035, l, .05, 0x33323b, { ry: -a, luz: 0 }); }
  for (const s of [-1, 1]) { m.poe(L(s > 0 ? [[rr * .68, l * .98], [rr * .6, l * 1.04], [rr * .55, l * .7]] : [[rr * .55, -l * .7], [rr * .6, -l * 1.04], [rr * .68, -l * .98]]), 0, 0, 0, 1, 1, 1, CZ, { luz: 0 }); m.poe('cil', 0, s * l * .55 - .02, 0, rr * .58, .04, rr * .58, 0x3a3a44, { luz: 0 }); for (let i = 0; i < raios; i++) { const a = i / raios * 6.283; m.poe('caixa', Math.cos(a) * rr * .3, s * l * .82 - .04, Math.sin(a) * rr * .3, rr * .6, .08, rr * .17, cor, { ry: -a, luz: 0 }); } m.poe('cil', 0, s * l * .9 - .05, 0, rr * .17, .1, rr * .17, 0xffc629, { luz: 0 }); }
  const g = m.geo().rotateZ(Math.PI / 2); return g;
}
export const matSombra = (() => { let q; return (dir) => { q ||= new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, stencilWrite: true, stencilRef: 1, stencilFunc: THREE.NotEqualStencilFunc, stencilZPass: THREE.ReplaceStencilOp, uniforms: { d: { value: new THREE.Vector2() } }, vertexShader: 'uniform vec2 d;void main(){vec4 p=vec4(position,1.);\n#ifdef USE_INSTANCING\np=instanceMatrix*p;\n#endif\np=modelMatrix*p;p.xz-=d*max(p.y-.15,0.);p.y=.168;gl_Position=projectionMatrix*viewMatrix*p;}', fragmentShader: 'void main(){gl_FragColor=vec4(.07,.045,.13,.44);}' }); if (dir) q.uniforms.d.value.set(dir.x / dir.y, dir.z / dir.y); return q; }; })();
export function sombraDe(g) { const m = new THREE.Mesh(g, matSombra()); m.renderOrder = 2; m.frustumCulled = false; return m; }
export function fazCarro(id, cor, capacete = 0xffffff, brilho = 0) {
  const g = new THREE.Group(), corpo = new THREE.Group(), m = new Massa(), TI = { mat: brilho ? 'ouro' : 'tinta', luz: 0 }, CM = { mat: 'cromo', luz: 0 }, LZ = { mat: 'luzinha', luz: 0 }, VI = { mat: 'vidro', luz: 0 }, vd = 0x20394c;
  const P = (w, h, d, r, x, y, z, c, o) => m.poe(RB(w, h, d, r), x, y, z, 1, 1, 1, c, { luz: 0, ...o }), LA = (p, w, c, o, q = TI) => m.poe(lataria(p, w, o), 0, 0, 0, 1, 1, 1, c, q), esc = new THREE.Color(cor).multiplyScalar(.55).getHex(), claro = new THREE.Color(cor).lerp(new THREE.Color(CR), .82).getHex();
  let rr = .5, bit = 1.2, ex = 1.02, lr = .42, raios = 5, larg = 2.06, py = 1.22, pz = .42, zf = 1.98, yf = .84, corRoda = CR;
  const rd = (z, y = rr, R = rr + .06) => ['roda', z, y, R, 1];
  const vidroFrente = (z, y, w, h, inc) => { P(w, h, .07, .03, 0, y + h / 2, z, vd, { ...VI, rx: inc }); for (const s of [-1, 1]) P(.1, h + .06, .12, .04, s * w / 2, y + h / 2, z, claro, { ...TI, rx: inc }); P(w + .1, .1, .12, .04, 0, y + h / 2 + Math.cos(inc) * h / 2, z + Math.sin(inc) * h / 2, claro, { ...TI, rx: inc }); };
  const banco = (x, y, z, c = 0x6b3f2a) => { P(.62, .7, .2, .09, x, y + .2, z + .3, c, { rx: .16 }); P(.62, .18, .6, .08, x, y - .08, z, c); };
  if (id === 'cerradinho') {
    LA([[-2.02, .4], rd(-bit), rd(bit), [2, .4], [2.06, .86, .3], [1.7, 1.24, .3], [.95, 1.3], [-.5, 1.3], [-1.55, 1.19, .4], [-2.06, .88, .25]], larg, cor, { ponta: .13 }); P(1.62, .1, 1.7, .05, 0, 1.3, .32, PR); P(1.7, .3, .46, .14, 0, 1.36, 1.24, CR); vidroFrente(-.52, 1.2, 1.56, .62, .5); banco(-.4, 1.3, .45); banco(.4, 1.3, .45); P(.34, .05, .92, .02, 0, 1.255, -1, claro, { ...TI, rx: -.105 }); pz = .4;
  }
  if (id === 'poeira') {
    rr = .68; lr = .5; ex = 1.04; bit = 1.24; larg = 2.1; yf = 1; raios = 6; corRoda = 0x4a4a55; zf = 1.95;
    LA([[-1.98, .62, .05], rd(-bit, .68, .76), rd(bit, .68, .76), [1.95, .62, .05], [1.95, 1.52, .1], [-.42, 1.52, .1], [-.5, 1.52, .06], [-1.98, 1.47, .14]], larg - .22, cor, { ponta: .02, topo: 0, bisel: .07 }); P(1.6, .08, 1.9, .04, 0, 1.53, .75, PR); vidroFrente(-.42, 1.5, 1.7, .66, .16); banco(-.42, 1.58, .4, 0x3b3a44); banco(.42, 1.58, .4, 0x3b3a44);
    for (const s of [-1, 1]) { m.poe('cil8', s * .85, 1.4, 1.05, .06, 1.02, .06, PR, { luz: 0 }); m.poe('cil8', s * .85, 2.42 - .7, .32, .06, 1.42, .06, PR, { rx: Math.PI / 2, luz: 0 }); for (const z of [-bit, bit]) { P(.4, .09, .86, .04, s * 1, 1.47, z, PR); for (const f of [-1, 1]) P(.4, .09, .56, .04, s * 1, 1.31, z + f * .62, PR, { rx: f * .62 }); } } P(1.8, .1, .12, .05, 0, 2.42, 1.05, PR); for (const s of [-.6, -.2, .2, .6]) { m.poe('cil', s, 2.5, .98, .16, .18, .16, PR, { luz: 0, rx: Math.PI / 2 }); m.poe('bolam', s, 2.59, .88, .125, .125, .05, 0xfff0b8, LZ); }
    m.poe(roda(.56, .34, corRoda, 6), 0, 1.25, 2.12, 1, 1, 1, 0xffffff, { rx: 0, ry: Math.PI / 2, luz: 0 }); P(1.7, .12, 1, .05, 0, 1.5, -1.2, esc, TI); py = 1.5; pz = .4;
  }
  if (id === 'vento') {
    rr = .6; lr = .56; ex = 1.12; bit = 1.3; larg = 1.5; corRoda = 0xffc629; zf = 1.75; yf = .95;
    LA([[-1.9, .55, .1], [1.75, .55, .1], [1.8, .98, .2], [1.1, 1.06], [.9, .98], [-.55, .98], [-.75, 1.14], [-1.6, .98, .3], [-1.98, .76, .14]], larg, cor, { ponta: .22, topo: .1 }); P(1.1, .06, 1.35, .03, 0, .99, .2, PR); for (const s of [-1, 1]) for (const z of [-bit, bit]) { const q = new THREE.CylinderGeometry(rr + .12, rr + .12, .56, 16, 1, true, Math.PI * .1, Math.PI * .8).toNonIndexed(); q.rotateZ(Math.PI / 2); m.poe(q, s * 1.1, rr, z, 1, 1, 1, cor, TI); }
    for (const s of [-1, 1]) { m.poe('cil8', s * .62, .9, 1, .065, 1.35, .065, CR, { rx: -.12, luz: 0 }); m.poe('cil8', s * .62, .95, -.52, .065, 1.3, .065, CR, { rx: .3, luz: 0 }); m.poe('cil8', s * .62, 2.2 - .6, .32, .065, 1.2, .065, CR, { rx: Math.PI / 2, luz: 0 }); } for (const [y, z] of [[2.2, .92], [2.18, -.28]]) P(1.3, .12, .12, .05, 0, y, z, CR); banco(0, 1.05, .35, 0x2f7fb8); P(.9, .5, .7, .1, 0, 1.12, 1.42, 0x3a3a44); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) m.poe('cil8', s * .3, 1.36, 1.2 + i * .2, .09, .22, .09, CZ, CM); py = 1.12; pz = .32;
  }
  if (id === 'boiadeira') {
    rr = .56; bit = 1.36; lr = .46; larg = 2.12; zf = 2.16; yf = .98; pz = -.2; py = 1.3; corRoda = CZ; raios = 6;
    LA([[-2.2, .5, .08], rd(-bit), rd(bit), [2.2, .5, .08], [2.24, 1.36, .1], [-.95, 1.36, .1], [-2.0, 1.31, .3], [-2.26, 1.04, .16]], larg, cor, { ponta: .06, topo: .06 }); LA([[-1.02, 1.3], [.62, 1.3], [.56, 2.02, .2], [-.5, 2.04, .22]], 1.82, vd, { y0: 1.35, topo: .22, bisel: .08, ponta: 0 }, VI); LA([[-.5, 1.98], [.64, 1.98], [.5, 2.12, .1], [-.36, 2.13, .1]], 1.6, cor, { topo: 0, bisel: .05, ponta: 0 }); for (const s of [-1, 1]) { P(.09, .8, .12, .03, s * .84, 1.68, .58, cor, { ...TI, rz: s * .19 }); P(.09, .8, .1, .03, s * .84, 1.68, -.12, cor, { ...TI, rz: s * .19 }); P(.09, .86, .1, .03, s * .84, 1.66, -.74, cor, { ...TI, rz: s * .19, rx: .62 }); }
    P(1.66, .06, 1.42, .02, 0, 1.38, 1.4, PR); P(1.76, .16, .1, .04, 0, 1.44, 2.12, cor, TI); for (const s of [-1, 1]) P(.14, .14, 1.5, .05, s * .92, 1.42, 1.4, CZ, CM); for (const [x, z] of [[-.4, 1.1], [.4, 1.15], [0, 1.65]]) { P(.74, .46, .56, .1, x, 1.62, z, 0xdcb75a, { ry: x }); P(.78, .06, .1, .02, x, 1.62, z, 0xa87b2e, { ry: x }); } P(2.06, .2, .16, .07, 0, .52, -2.3, CZ, CM); P(1.96, .2, .16, .07, 0, .55, 2.24, CZ, CM); P(.94, .34, .08, .04, 0, .95, -2.25, PR); for (let i = 0; i < 4; i++) P(.88, .035, .1, .015, 0, .84 + i * .08, -2.27, CZ, CM);
  }
  if (id === 'faisca') {
    rr = .49; lr = .48; bit = 1.34; ex = 1.02; larg = 2.14; zf = 2.2; yf = .8; pz = .3; py = 1.02; raios = 10; corRoda = 0x33333c;
    LA([[-2.3, .34, .08], rd(-bit), rd(bit), [2.2, .4, .08], [2.28, 1, .16], [1.5, 1.2, .3], [.9, 1.13], [-.35, 1.12], [-1.55, 1.07, .4], [-2.34, .68, .2]], larg, cor, { ponta: .1, topo: .22, y0: .7 }); P(1.3, .08, 1.3, .04, 0, 1.13, .25, PR); vidroFrente(-.42, 1.08, 1.36, .42, .85); banco(0, 1.08, .4, 0xb23a2a); for (const s of [-1, 1]) { P(.42, .34, .95, .16, s * .45, 1.2, 1.2, cor, TI); P(.12, .42, .24, .04, s * .78, 1.3, 2, PR); P(.24, .05, 1, .02, s * .24, 1.1, -.98, CR, { mat: 'tinta', rx: -.042 }); P(.12, .16, .8, .05, s * 1.04, .66, .1, PR); } P(2.1, .08, .5, .03, 0, 1.54, 2.05, cor, { ...TI, rx: .1 }); P(2, .06, .34, .02, 0, .34, -2.2, PR);
  }
  // piloto, faróis, lanternas, retrovisores, escapamento e placas
  if (id !== 'boiadeira') { const px = id === 'faisca' || id === 'vento' ? 0 : -.4; P(.58, .56, .36, .15, px, py + .26, pz + .08, 0x2f4e8c); m.poe('bola2', px, py + .76, pz, .33, .35, .35, capacete, { mat: 'tinta', luz: 0 }); m.poe('bola2', px, py + .75, pz - .05, .325, .13, .34, 0x18222e, { mat: 'cromo', luz: 0 }).poe('bola2', px, py + .77, pz + .01, .08, .352, .352, capacete === 0xd2452e ? 0xffc629 : 0xd2452e, { mat: 'tinta', luz: 0 }); for (const s of [-1, 1]) P(.15, .15, .62, .07, px + s * .27, py + .28, pz - .26, 0x2f4e8c, { rx: .15 }); const vo = new THREE.TorusGeometry(.23, .045, 6, 18).toNonIndexed(); m.poe(vo, px, py + .26, pz - .6, 1, 1, 1, PR, { rx: -.5, luz: 0 }); }
  const lf = id === 'vento' ? .42 : id === 'faisca' ? .74 : .7; for (const s of [-1, 1]) {
    m.poe('cil', s * lf, yf - .06, -zf, .25, .14, .25, CZ, { ...CM, rx: Math.PI / 2 }); m.poe('bola2', s * lf, yf, -zf - .05, .2, .2, .1, 0xfff6d8, LZ); P(.36, .17, .1, .05, s * lf, yf + .06, zf + .05, 0xff3524, LZ); P(.14, .17, .1, .05, s * (lf - .28), yf + .06, zf + .05, 0xffa53a, LZ);
    m.poe('cil', s * .42, .4, zf, .1, .36, .1, CZ, { ...CM, rx: Math.PI / 2 }); if (id !== 'vento') { P(.22, .17, .12, .05, s * 1.12, id === 'boiadeira' ? 1.62 : id === 'poeira' ? 1.62 : 1.34, id === 'boiadeira' ? -.8 : -.5, cor, TI); }
  }
  if (id === 'cerradinho' || id === 'poeira' || id === 'faisca') { const c = id === 'faisca' ? PR : id === 'poeira' ? PR : CZ, q = id === 'cerradinho' ? CM : {}; P(1.94, .16, .16, .07, 0, .5, -zf - .1, c, q); P(1.94, .16, .16, .07, 0, .5, zf + .08, c, q); } P(.62, .2, .05, .02, 0, .66, zf + .1, 0xf6f6f2); P(.52, .1, .06, .02, 0, .65, zf + .11, 0x2f4e8c); P(.62, .18, .05, .02, 0, .64, -zf - .12, 0xf6f6f2);
  P(1.5, .2, 3.2, .06, 0, .42, 0, 0x17161c);
  const M = mats(); for (const q of m.malhas(M).children) { q.castShadow = false; q.matrixAutoUpdate = true; if (q.material === M.vidro) q.renderOrder = 3; corpo.add(q.clone()); } g.add(corpo);
  const gr = roda(rr, lr, corRoda, raios), rodas = []; for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const p = new THREE.Group(), w = new THREE.Mesh(gr, M.parede); w.receiveShadow = true; p.position.set(x * (ex - .1), rr, z * bit); p.add(w); g.add(p); rodas.push({ p, w, frente: z < 0 }); }
  const so = new THREE.Mesh(new THREE.PlaneGeometry(3, 5.2).rotateX(-Math.PI / 2), sombraMat()); so.position.y = .16; so.renderOrder = 2; g.add(so, sombraDe(m.tudo()));
  g.userData = { corpo, rodas, so, rr }; return g;
}
let sm; function sombraMat() { if (sm) return sm; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), q = x.createRadialGradient(32, 32, 8, 32, 32, 32); q.addColorStop(0, 'rgba(18,10,28,.62)'); q.addColorStop(.6, 'rgba(18,10,28,.34)'); q.addColorStop(1, 'rgba(18,10,28,0)'); x.fillStyle = q; x.fillRect(0, 0, 64, 64); return sm = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }); }
