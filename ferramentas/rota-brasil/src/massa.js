// Junta muitas formas simples em poucas malhas grandes, separadas por material (é o que mantém o jogo liso).
import * as THREE from 'three';
const ni = (g) => g.index ? g.toNonIndexed() : g;
export const VIDRO = 0x35506b;
const base = {
  caixa: ni(new THREE.BoxGeometry(1, 1, 1)), cil: ni(new THREE.CylinderGeometry(1, 1, 1, 24)), cil8: ni(new THREE.CylinderGeometry(1, 1, 1, 10)),
  cone: ni(new THREE.ConeGeometry(1, 1, 14)), tronco: ni(new THREE.CylinderGeometry(.62, 1, 1, 9)),
  bola: ni(new THREE.SphereGeometry(1, 12, 9)), cuia: ni(new THREE.SphereGeometry(1, 12, 5, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2)), bola1: ni(new THREE.SphereGeometry(1, 8, 6)), bolam: ni(new THREE.SphereGeometry(1, 11, 7)), cil6: ni(new THREE.CylinderGeometry(1, 1, 1, 6)), bola2: ni(new THREE.SphereGeometry(1, 20, 14)), meia: ni(new THREE.SphereGeometry(1, 20, 8, 0, Math.PI * 2, 0, Math.PI / 2)), placa: ni(new THREE.PlaneGeometry(1, 1)),
  prisma: (() => { const s = new THREE.Shape(); s.moveTo(-.5, 0); s.lineTo(.5, 0); s.lineTo(0, 1); s.closePath(); return ni(new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }).translate(0, 0, -.5)); })(),
};
const C = new THREE.Color(), V = new THREE.Vector3(), N = new THREE.Vector3(), M = new THREE.Matrix4(), NM = new THREE.Matrix3(), E = new THREE.Euler(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3();
const CENTRO = new Set(['caixa', 'cil', 'cil6', 'cil8', 'cone', 'tronco']);
export class Massa {
  constructor(quadro = 0) { this.quadro = quadro; this.p = new Map(); this.pilha = new THREE.Matrix4(); }
  em(x, z, rot = 0, y = 0, esc = 1) { this.pilha.compose(P.set(x, y + (this.alt ? this.alt(x, z) : 0), z), Q.setFromEuler(E.set(0, -rot * Math.PI / 180, 0)), S.set(esc, esc, esc)); return this; }
  poe(g, x, y, z, sx, sy, sz, cor, o = {}) { // y é a BASE da forma, exceto bolas (centro)
    const geo = typeof g === 'string' ? base[g] : g; M.compose(P.set(x, y + (CENTRO.has(g) ? sy / 2 : 0), z), Q.setFromEuler(E.set(o.rx || 0, o.ry || 0, o.rz || 0)), S.set(sx, sy, sz)); M.premultiply(this.pilha); NM.getNormalMatrix(M);
    V.setFromMatrixPosition(M); const mt = o.mat || (cor === VIDRO ? 'vidro' : 'parede'), k = mt + '|' + (this.quadro ? Math.floor(V.x / this.quadro) + ',' + Math.floor(V.z / this.quadro) : 'u');
    let b = this.p.get(k); if (!b) this.p.set(k, b = { mt, v: [], c: [], n: [], u: [] });
    const a = geo.attributes.position.array, na = geo.attributes.normal.array, ua = o.uv && geo.attributes.uv.array; C.set(cor); const claro = o.luz ?? .16; let y0 = 1e9, y1 = -1e9; for (let i = 1; i < a.length; i += 3) { y0 = Math.min(y0, a[i]); y1 = Math.max(y1, a[i]); }
    for (let i = 0; i < a.length; i += 3) {
      V.set(a[i], a[i + 1], a[i + 2]).applyMatrix4(M); N.set(na[i], na[i + 1], na[i + 2]).applyMatrix3(NM).normalize(); b.v.push(V.x, V.y, V.z); b.n.push(N.x, N.y, N.z);
      if (ua) { const j = i / 3 * 2; b.u.push(o.uv[0] + ua[j] * o.uv[2], o.uv[1] + ua[j + 1] * o.uv[3]); } else { const nx = Math.abs(N.x), ny = Math.abs(N.y), nz = Math.abs(N.z); if (mt === 'telha') b.u.push(V.z / 2.2, V.y / 1.6); else if (ny > nx && ny > nz) b.u.push(V.x / 5, V.z / 5); else if (nx > nz) b.u.push(V.z / 5, V.y / 5); else b.u.push(V.x / 5, V.y / 5); }
      const t = 1 - claro + claro * 1.6 * ((a[i + 1] - y0) / (y1 - y0 || 1)); b.c.push(C.r * t, C.g * t, C.b * t);
    }
    return this;
  }
  caixa(x, y, z, w, h, d, cor, o) { return this.poe('caixa', x, y, z, w, h, d, cor, o); }
  static faz(b) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(b.v, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(b.c, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(b.u, 2)); return g; }
  malhas(mats, semSombra = []) { const g = new THREE.Group(); for (const b of this.p.values()) { const m = new THREE.Mesh(Massa.faz(b), mats[b.mt] || mats.parede); m.castShadow = m.receiveShadow = true; if (semSombra.includes(b.mt)) { m.castShadow = m.receiveShadow = false; m.renderOrder = 1; } m.matrixAutoUpdate = false; g.add(m); } return g; }
  tudo() { const v = []; for (const b of this.p.values()) for (const q of b.v) v.push(q); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); return g; } // só as posições, para a sombra projetada
  geo(mt) { for (const b of this.p.values()) if (!mt || b.mt === mt) return Massa.faz(b); return null; }
}
