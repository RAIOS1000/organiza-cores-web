// A hora da corrida: dia, entardecer ou noite. Troca na hora, sem montar a cidade de novo: muda sol, céu, neblina, reflexos, janelas, postes e faróis.
import * as THREE from 'three';
import { NOITE, reflexos } from './luz.js';
import { matSombra } from './carros.js';
export const HORAS = [['dia', 'Dia'], ['tarde', 'Entardecer'], ['noite', 'Noite']];
const C = (v) => new THREE.Color(v), DS = THREE.DoubleSide;
// sombra e poças de luz seguem o relevo da pista com a mesma conta dos carros
const RELEVO = 'uniform vec4 mo[6];float A(vec2 c){float h=0.;for(int i=0;i<6;i++){vec2 e=(c-mo[i].xy)/mo[i].z;float q=max(1.-dot(e,e),0.);h+=mo[i].w*q*q;}return h;}';
const POCA = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: DS, vertexShader: `${RELEVO}attribute vec3 cor;attribute float forma;varying vec2 vU;varying vec3 vC;varying float vF;void main(){vU=uv*2.-1.;vC=cor;vF=forma;vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);p.y=.185+A(p.xz);gl_Position=projectionMatrix*viewMatrix*p;}`,
  fragmentShader: 'uniform float forca;varying vec2 vU;varying vec3 vC;varying float vF;void main(){float a;if(vF<.5){float r=length(vU);a=pow(max(1.-r,0.),1.7);}else{float t=(vU.y+1.)*.5;float w=mix(.2,.95,t);float x=abs(vU.x)/w;a=(1.-smoothstep(.25,1.,x))*smoothstep(0.,.12,t)*pow(max(1.-t,0.),1.15)*1.5;}gl_FragColor=vec4(vC*a*forca,1.);}' };
const HALO = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { alt: { value: 700 } }, vertexShader: 'attribute vec3 cor;attribute float tam;uniform float alt;varying vec3 vC;void main(){vC=cor;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(tam*alt*projectionMatrix[1][1]/-m.z,alt*.35);vC*=smoothstep(260.,90.,-m.z);}', fragmentShader: 'varying vec3 vC;void main(){float r=length(gl_PointCoord*2.-1.);float a=max(1.-r,0.);a=a*a*a*.8+smoothstep(.2,.0,r)*.6;gl_FragColor=vec4(vC*a,1.);}' };

export class Hora {
  constructor(j) { // guarda como a cidade é de dia
    this.j = j; const { mundo: m, cena } = j; this.hemi = m.cena.children.find((o) => o.isHemisphereLight); this.cidade = j.reg.cores;
    this.dia = { sol: m.sol.color.clone(), fs: m.sol.intensity, pos: m.dir.clone(), ceu: this.hemi.color.clone(), chao: this.hemi.groundColor.clone(), fh: this.hemi.intensity, nevoa: cena.fog.color.clone(), u: ['horiz', 'alto', 'baixo'].map((k) => m.ceu.material.uniforms[k].value.clone()) };
    this.env = { dia: cena.environment }; this.serras = m.cena.children.filter((o) => o.isMesh && o.material.isMeshBasicMaterial && o.material.fog === false); this.nome = 'dia'; matSombra().uniforms.fo.value = .44; matSombra().uniforms.cor.value.set(0x3b3251); j.r3.toneMappingExposure = 1.02;
  }
  monta() { // postes e faróis, só na primeira vez que escurece
    if (this.luzes) return; const j = this.j, P = j.pista.postes || [], n = P.length + j.carros.length * 3, g = new THREE.PlaneGeometry(1, 1, 10, 10).rotateX(-Math.PI / 2), mo = matSombra().uniforms.mo; this.nP = P.length;
    const f = this.forca = { value: 1 }, im = this.pocas = new THREE.InstancedMesh(g, new THREE.ShaderMaterial({ ...POCA, uniforms: { mo, forca: f } }), n); im.frustumCulled = false; im.renderOrder = 3; const cor = new Float32Array(n * 3), forma = new Float32Array(n), M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    const k = C(0xffc27a); P.forEach((p, i) => { M.compose(new THREE.Vector3(p.x, 0, p.z), q.setFromEuler(e.set(0, -p.h, 0)), new THREE.Vector3(30, 1, 34)); im.setMatrixAt(i, M); cor.set([k.r * .8, k.g * .8, k.b * .8], i * 3); });
    j.carros.forEach((c, i) => { const b = P.length + i * 3; cor.set([.52, .56, .62, .3, .02, .015, 0, 0, 0], b * 3); forma.set([1, 0, 0], b); });
    g.setAttribute('cor', this.cor = new THREE.InstancedBufferAttribute(cor, 3)); g.setAttribute('forma', new THREE.InstancedBufferAttribute(forma, 1));
    const h = new THREE.BufferGeometry(), N = P.length + j.carros.length * 4, hp = this.hp = new THREE.BufferAttribute(new Float32Array(N * 3), 3).setUsage(THREE.DynamicDrawUsage), hc = this.hc = new THREE.BufferAttribute(new Float32Array(N * 3), 3), ht = new THREE.BufferAttribute(new Float32Array(N), 1);
    P.forEach((p, i) => { hp.setXYZ(i, p.lx, p.y + 5.72, p.lz); hc.setXYZ(i, k.r * .8, k.g * .8, k.b * .8); ht.setX(i, 5.5); }); j.carros.forEach((c, i) => { for (let s = 0; s < 4; s++) { const b = P.length + i * 4 + s; s < 2 ? hc.setXYZ(b, .36, .4, .48) : hc.setXYZ(b, .5, .03, .02); ht.setX(b, s < 2 ? 1.5 : 1.25); } });
    h.setAttribute('position', hp); h.setAttribute('cor', hc); h.setAttribute('tam', ht); this.halo = new THREE.Points(h, new THREE.ShaderMaterial(HALO)); this.halo.frustumCulled = false; this.halo.renderOrder = 7; this.farol = new THREE.SpotLight(0xe6eeff, 0, 62, .46, .75, 1.1); this.luzes = new THREE.Group(); this.luzes.add(im, this.halo); j.cena.add(this.luzes, this.farol, this.farol.target); this.M = M;
  }
  poe(nome) {
    const j = this.j, m = j.mundo, D = this.dia, u = m.ceu.material.uniforms, noite = nome === 'noite', tarde = nome === 'tarde', cena = j.cena; if (nome === this.nome) return; this.nome = nome; if (!D) return;
    const L = noite ? { sol: C(0xa9c1ff), fs: .62, ceu: C(0x6d86cc), chao: C(0x3a3350), fh: 1.0, nevoa: C(0x18233f), u: [C(0x2c3c6b), C(0x070c1f), C(0x10141f)], env: .5, serra: C(0x25304f), exp: 1.12 } : tarde ? { sol: C(0xffa35a), fs: 3.3, ceu: C(0xc7b8ea), chao: C(0x8d5f55), fh: 1.28, nevoa: C(0xe8a987), u: [C(0xffa863), C(0x4f6fc0), D.u[2]], env: .62, serra: C(0xc99a9a), exp: 1.04 } : { ...D, env: .62, serra: C(0xffffff), exp: 1.02 };
    m.sol.color.copy(L.sol); m.sol.intensity = L.fs; this.hemi.color.copy(L.ceu); this.hemi.groundColor.copy(L.chao); this.hemi.intensity = L.fh; cena.fog.color.copy(L.nevoa); ['horiz', 'alto', 'baixo'].forEach((k, i) => u[k].value.copy(L.u[i])); for (const s of this.serras) s.material.color.copy(L.serra);
    const dir = D.pos.clone(); if (tarde) { const r = Math.hypot(dir.x, dir.z); dir.y = r * .5; dir.setLength(D.pos.length()); } if (noite) dir.set(-dir.x * .7, dir.y, dir.z * .7); u.sol.value.copy(dir).normalize(); m.sol.position.copy(dir).add(new THREE.Vector3(-20, 0, -25)); m.sol.shadow.needsUpdate = true; m.sol.updateMatrixWorld(); matSombra(dir, j.pista.morros); matSombra().uniforms.fo.value = noite ? .26 : tarde ? .4 : .44;
    NOITE.value = noite ? 1 : 0; u.noite.value = noite ? 1 : 0; u.nuvem.value.set(noite ? 0x223056 : tarde ? 0xffc9a6 : 0xfffbf2); j.r3.toneMappingExposure = L.exp;
    if (!this.env[nome]) this.env[nome] = reflexos(j.r3, { ceu: L.u[0], ceuAlto: L.u[1] }, dir, noite ? 2 : tarde ? 1 : 0); cena.environment = this.env[nome]; cena.environmentIntensity = L.env;
    const ja = m.mats.janela; ja.emissive.set(noite ? 0xffffff : tarde ? 0x8a7a70 : 0); ja.emissiveIntensity = noite ? .95 : .5; m.mats.somb.opacity = m.mats.sombq.opacity = noite ? .55 : 1; matSombra().uniforms.cor.value.set(noite ? 0x05060c : 0x3b3251); m.pista.roughness = noite ? .42 : .8; m.pista.envMapIntensity = noite ? 1.1 : .55;
    if (noite || tarde) this.monta(); if (this.luzes) { this.luzes.visible = noite || tarde; this.forca.value = noite ? 1 : .5; } if (this.farol) this.farol.visible = noite && j.temExtras !== false; if (j.cidadeR) { j.cidadeR.dispose(); j.cidadeR = null; } if (j.eu) j.espelha(); this.anda();
  }
  anda() { // a cada quadro: faróis e lanternas acompanham os carros
    if (!this.luzes?.visible) return; const j = this.j, M = this.M, im = this.pocas, V = new THREE.Vector3(), Q = new THREE.Quaternion(), E = new THREE.Euler(), S = new THREE.Vector3(), menu = j.modo === 'menu';
    j.carros.forEach((c, i) => {
      const b = this.nP + i * 3, h = c.h + c.desvio, fx = Math.sin(h), fz = -Math.cos(h), on = c.m.visible ? 1 : 0, u = c.m.userData, y = c.y + .13 + (c.ya || 0) + (u.alto || 0);
      M.compose(V.set(c.x + fx * 11.4, 0, c.z + fz * 11.4), Q.setFromEuler(E.set(0, -h, 0)), S.set(9 * on, 1, 18 * on)); im.setMatrixAt(b, M); M.compose(V.set(c.x - fx * 3.6, 0, c.z - fz * 3.6), Q, S.set(4.6 * on, 1, 5 * on)); im.setMatrixAt(b + 1, M);
      const freia = c.eu ? j.cmd?.freio && j.modo === 'corrida' : c.vel < (c.velA ?? 0) - .15; const F = u.farol || [.36, .4, .48]; for (let s = 0; s < 4; s++) { const q = this.nP + i * 4 + s, T = u.pontas, d = s < 2 ? -T[0] - .14 : -T[2] - .04, l = s % 2 ? T[4] : -T[4]; this.hp.setXYZ(q, c.x + fx * d - fz * l, on ? y + (s < 2 ? T[1] : T[3]) : -50, c.z + fz * d + fx * l); if (s < 2) this.hc.setXYZ(q, ...F); else this.hc.setXYZ(q, freia ? 1 : .42, freia ? .08 : .03, .02); } this.cor.setXYZ(b, F[0] * .62, F[1] * .56, F[2] * .46);
      if (c.eu && this.farol) { this.farol.position.set(c.x + fx * 1.6, y + 1.1, c.z + fz * 1.6); this.farol.target.position.set(c.x + fx * 26, y - .6, c.z + fz * 26); this.farol.target.updateMatrixWorld(); this.farol.color.setRGB(F[0] + .3, F[1] + .3, F[2] + .3); this.farol.intensity = 15; }
    }); im.instanceMatrix.needsUpdate = this.hp.needsUpdate = this.hc.needsUpdate = this.cor.needsUpdate = true; this.halo.material.uniforms.alt.value = innerHeight * j.escala / 2; void menu;
  }
  solta() { for (const k in this.env) if (k !== this.nome) this.env[k].solta(); } // o reflexo em uso é solto junto com a cidade
}
