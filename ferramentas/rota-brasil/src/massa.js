// Junta muitas formas simples em poucas malhas grandes (é o que mantém o jogo liso).
import * as THREE from 'three';
const base = {
  caixa: new THREE.BoxGeometry(1, 1, 1).toNonIndexed(),
  cil: new THREE.CylinderGeometry(1, 1, 1, 14).toNonIndexed(), cil8: new THREE.CylinderGeometry(1, 1, 1, 7).toNonIndexed(),
  cone: new THREE.ConeGeometry(1, 1, 12).toNonIndexed(), tronco: new THREE.CylinderGeometry(.7, 1, 1, 6).toNonIndexed(),
  bola: new THREE.IcosahedronGeometry(1, 1), bola2: new THREE.IcosahedronGeometry(1, 2), meia: new THREE.SphereGeometry(1, 16, 7, 0, Math.PI * 2, 0, Math.PI / 2).toNonIndexed(),
  prisma: (() => { const s = new THREE.Shape(); s.moveTo(-.5, 0); s.lineTo(.5, 0); s.lineTo(0, 1); s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }).translate(0, 0, -.5); })(),
};
for (const k in base) if (base[k].index) base[k] = base[k].toNonIndexed();
const C = new THREE.Color(), V = new THREE.Vector3(), M = new THREE.Matrix4(), E = new THREE.Euler(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3();
export class Massa {
  constructor(quadro = 0) { this.quadro = quadro; this.p = new Map(); this.pilha = new THREE.Matrix4(); }
  em(x, z, rot = 0, y = 0, esc = 1) { this.pilha.compose(P.set(x, y, z), Q.setFromEuler(E.set(0, -rot * Math.PI / 180, 0)), S.set(esc, esc, esc)); return this; }
  poe(g, x, y, z, sx, sy, sz, cor, o = {}) { // y é a BASE da forma, exceto bolas (centro)
    const geo = typeof g === 'string' ? base[g] : g, centro = g === 'caixa' || g === 'cil' || g === 'cil8' || g === 'cone' || g === 'tronco';
    M.compose(P.set(x, y + (centro ? sy / 2 : 0), z), Q.setFromEuler(E.set(o.rx || 0, o.ry || 0, o.rz || 0)), S.set(sx, sy, sz)); M.premultiply(this.pilha);
    V.setFromMatrixPosition(M); const k = this.quadro ? Math.floor(V.x / this.quadro) + ',' + Math.floor(V.z / this.quadro) : 'u';
    let b = this.p.get(k); if (!b) this.p.set(k, b = { v: [], c: [] });
    const a = geo.attributes.position.array; C.set(cor); const claro = o.luz ?? .14; let y0 = 1e9, y1 = -1e9; for (let i = 1; i < a.length; i += 3) { y0 = Math.min(y0, a[i]); y1 = Math.max(y1, a[i]); }
    for (let i = 0; i < a.length; i += 3) { V.set(a[i], a[i + 1], a[i + 2]).applyMatrix4(M); b.v.push(V.x, V.y, V.z); const t = 1 - claro + claro * 1.6 * ((a[i + 1] - y0) / (y1 - y0 || 1)); b.c.push(C.r * t, C.g * t, C.b * t); }
    return this;
  }
  caixa(x, y, z, w, h, d, cor, o) { return this.poe('caixa', x, y, z, w, h, d, cor, o); }
  malhas(mat, sombra = true) {
    const g = new THREE.Group();
    for (const b of this.p.values()) { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(b.v, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(b.c, 3)); geo.computeVertexNormals(); const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = sombra; m.matrixAutoUpdate = false; g.add(m); }
    return g;
  }
  geo() { const b = this.p.values().next().value, geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(b.v, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(b.c, 3)); geo.computeVertexNormals(); return geo; }
}
