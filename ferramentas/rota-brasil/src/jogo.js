import * as THREE from 'three';
import { FASES, REGIOES } from './fases.js';
import { Pista, Carro, Piloto, entreCarros, FIS, lim, mist, difAng, sorteio } from './pista.js';
import { constroi } from './mundo.js';
import { CARROS, PINTURAS, fazCarro, matSombra, sombraDe } from './carros.js';
import { TEMPO, reflexos } from './luz.js';
import { Massa } from './massa.js';
import * as som from './som.js';
import { SV, salva } from './salvo.js';

const RIVAIS = [ // pilotos inventados
  { nome: 'Tião', carro: 'boiadeira', cor: 0x2e9e5b, v: 1.012, lado: .1, atalho: .25 }, { nome: 'Maíra', carro: 'faisca', cor: 0x7d4fc4, v: 1.0, lado: -.35, atalho: .5 },
  { nome: 'Juba', carro: 'poeira', cor: 0xf28a1e, v: .984, lado: .45, atalho: .35 }, { nome: 'Nina', carro: 'vento', cor: 0x25b3c0, v: .966, lado: -.1, atalho: .2 }, { nome: 'Beto', carro: 'cerradinho', cor: 0x9a6a45, v: .945, lado: .3, atalho: .1 },
];
const NIVEL = { facil: { r: .9, atras: .1, frente: .03, linha: 1 }, normal: { r: 1.055, atras: .09, frente: .05, linha: 0 }, dificil: { r: 1.12, atras: .05, frente: .06, linha: 0 } };
const FAISCA = [0xffffff, 0xffd23f, 0xff7a1a, 0xff4fa0];

export class Jogo {
  constructor(canvas, ui) {
    this.ui = ui; this.r3 = new THREE.WebGLRenderer({ canvas, antialias: true, stencil: true, powerPreference: 'high-performance' }); this.r3.toneMapping = THREE.NeutralToneMapping; this.r3.toneMappingExposure = 1.02;
    this.r3.shadowMap.enabled = true; this.r3.shadowMap.type = THREE.PCFShadowMap; this.cena = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(46, 1, 1, 900);
    this.escala = this.escalaMax(); this.modo = 'nada'; this.tecla = {}; this.toque = { e: 0, d: 0, turbo: 0, freio: 0 }; this.ac = 0; this.t = 0; this.camA = 0; this.trem = 0; this.pausado = false; this.lentos = 0; this.ev = (n, c, v) => this.evento(n, c, v);
    addEventListener('resize', () => this.tamanho()); this.tamanho();
  }
  escalaMax() { return Math.min(devicePixelRatio || 1, SV.op.leve ? 1.5 : 2.25); }
  piso() { const d = devicePixelRatio || 1; return Math.min(d, d >= 2 ? 1.5 : .8); } // nunca fica borrado
  qualidade() { this.escala = this.escalaMax(); this.lentos = 0; this.fixa = false; this.prova = null; this.extras(!SV.op.leve); this.tamanho(); }
  extras(v) { this.temExtras = v; this.mundo?.cena.traverse((o) => { if (o.userData.extra) o.visible = v; if (o.userData.troca) o.material = o.userData.troca[v ? 0 : 1]; }); }
  tamanho() { const w = innerWidth, h = innerHeight; this.r3.setPixelRatio(this.escala); this.r3.setSize(w, h, false); if (this.mPt) this.mPt.material.uniforms.alt.value = h * this.escala / 2; this.cam.aspect = w / h; this.pe = w < h; this.cam.updateProjectionMatrix(); }
  carrega(fase) {
    this.fase = fase; const reg = REGIOES[fase.regiao]; this.cena.clear(); this.pista = new Pista(fase); const p = this.pista;
    this.cena.fog = new THREE.Fog(reg.cores.ceu, 90, 420);
    const m = constroi(fase, p, reg, this.r3.capabilities.maxTextureSize >= 8192 ? 4096 : 2048, this.r3); this.cena.add(m.cena); this.reg = reg; this.mundo = m; matSombra(m.dir); this.cena.environment = reflexos(this.r3, reg.cores, m.dir); this.cena.environmentIntensity = .62; this.extras(!SV.op.leve);
    this.objetos(); this.particulas(); this.marcas(); this.torcida();
    this.carros = [this.novo({ eu: true, nome: 'Você' }, SV.carro, this.corEu(), 0xffffff)];
    RIVAIS.forEach((q, i) => { const c = this.novo({ nome: q.nome, cor: q.cor, base: q.v }, q.carro, q.cor, [0xffc629, 0xffffff, 0x2b3566, 0xf39cc0, 0xd2452e][i]); c.pil = new Piloto({ sem: i + 3, lado: q.lado, usaAtalho: q.atalho, limT: .45 + i * .08, garra: 1.04, erro: .1 + i * .04 }); this.carros.push(c); });
    this.eu = this.carros[0]; this.pilEu = new Piloto({ sem: 21, lado: 0, limT: .6 }); this.mini();
  }
  corEu() { return (PINTURAS.find((q) => q.id === SV.cor) || PINTURAS[0]); }
  novo(o, id, cor, cap) { const c = new Carro(o), q = typeof cor === 'object' ? cor : { cor }; c.st = (CARROS.find((k) => k.id === id) || CARROS[0]).st; c.m = fazCarro(id, q.cor, cap, q.brilho); c.cor = q.cor; this.cena.add(c.m); return c; }
  trocaCarro() { const c = this.eu, q = this.corEu(); this.cena.remove(c.m); c.m = fazCarro(SV.carro, q.cor, 0xffffff, q.brilho); c.cor = q.cor; c.st = CARROS.find((k) => k.id === SV.carro).st; this.cena.add(c.m); }

  objetos() {
    const f = this.fase, p = this.pista, L = p.L, W = p.meia, mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .38, envMapIntensity: .9 }), som2 = (im) => { const q = new THREE.InstancedMesh(im.geometry, matSombra(), im.count); q.instanceMatrix = im.instanceMatrix; q.frustumCulled = false; q.renderOrder = 2; im.sombra = q; this.cena.add(q); }; this.som2 = som2; this.itens = []; this.caixas = []; this.moveis = p.moveis = [];
    const pq = new Massa(); pq.poe('cuia', 0, .02, 0, 1.0, .95, 1.0, 0x5f9e33).poe('cil', 0, -.04, 0, 1.02, .1, 1.02, 0x6fb03c, { luz: 0 }).poe('cil', 0, .03, 0, .88, .08, .88, 0xfbf6d6, { luz: 0 }).poe('bola', 0, .12, 0, .68, .64, .68, 0xffb400, { luz: .1 }).poe('bola', -.18, .54, .12, .2, .14, .2, 0xffe27a, { luz: 0 }); const gI = pq.geo();
    for (const q of f.itens) for (let k = 0; k < q.n; k++) { const a = p.ponto(q.s * L + k * 4.2, q.lado * (W - 1.8)); this.itens.push({ x: a.x, z: a.z, on: true, t: 0 }); }
    for (const [ia, u, n] of f.itensAtalho) { const at = p.atalhos[ia]; for (let k = 0; k < n; k++) { const a = at.am[Math.min(at.N - 1, Math.round(u * at.N) + k * 2)]; this.itens.push({ x: a.x, z: a.z, on: true, t: 0 }); } }
    this.mItens = new THREE.InstancedMesh(gI, mat, this.itens.length); this.mItens.frustumCulled = false; this.cena.add(this.mItens); som2(this.mItens);
    const pm = new Massa(); pm.poe('bola', 0, 0, 0, .75, 1.15, .6, 0xe8d47a).poe('cil', 0, -.12, 0, .8, .22, .66, 0xb98a3a).poe('cone', 0, .75, 0, .42, 1, .3, 0xa8c765).poe('cone', -.3, .7, 0, .22, .9, .2, 0x8bb552, { rz: .5 }).poe('cone', .3, .7, 0, .22, .9, .2, 0x8bb552, { rz: -.5 }); const gP = pm.geo();
    const aro = new THREE.TorusGeometry(1.75, .13, 8, 30), mAro = new THREE.MeshBasicMaterial({ color: 0xffd23f });
    this.especiais = f.especiais.map((q) => { const a = p.ponto(q.s * L, q.lado * (W - 1.6)), g = new THREE.Group(); g.add(new THREE.Mesh(gP, mat), new THREE.Mesh(aro, mAro), sombraDe(gP)); g.scale.setScalar(1.15); g.position.set(a.x, 1.7, a.z); this.cena.add(g); return { x: a.x, z: a.z, m: g, on: true, t: 0 }; });
    const cx = new Massa(); cx.caixa(0, -.8, 0, 1.6, 1.6, 1.6, 0xb97f48).caixa(0, -.86, 0, 1.72, .26, 1.72, 0x8a5a30).caixa(0, .6, 0, 1.72, .26, 1.72, 0x8a5a30); for (let i = 0; i < 5; i++) cx.poe('bola', Math.cos(i * 1.3) * .42, .85, Math.sin(i * 1.3) * .42, .32, .3, .32, i % 2 ? 0x76b043 : 0xffb800); const gC = cx.geo();
    for (const q of f.caixas) for (let k = 0; k < q.n; k++) { const a = p.ponto(q.s * L + (k % 2) * 2.4, q.lado * W + (k - (q.n - 1) / 2) * 2.1), m = new THREE.Mesh(gC, mat); m.add(sombraDe(gC)); m.receiveShadow = true; m.rotation.y = k * .7; this.cena.add(m); this.caixas.push({ x0: a.x, z0: a.z, x: a.x, z: a.z, y: .95, m, on: true, t: 0, v: [0, 0, 0] }); }
    // carrinho de pamonha que atravessa devagar
    const ca = new Massa(); ca.caixa(0, .7, 0, 2.6, 1.2, 1.6, CREMEC).caixa(0, .7, .82, 2.2, .7, .06, 0x2e9e5b); for (let i = 0; i < 6; i++) ca.caixa(-1.4 + i * .56, 3.1, 0, .56, .2, 2.4, i % 2 ? 0xfff3d6 : 0x2e9e5b); for (const s of [-1, 1]) { ca.poe('cil8', s * 1.2, 1.9, 0, .07, 1.3, .07, 0x8a6d52); ca.poe('cil', s * .9, .5, .9, .5, .14, .5, 0x3a3540, { rx: Math.PI / 2 }).poe('cil', s * .9, .5, -.9, .5, .14, .5, 0x3a3540, { rx: Math.PI / 2 }); } for (let i = 0; i < 4; i++) ca.poe('bola', -.9 + i * .6, 2.1, 0, .24, .36, .2, 0xe8d47a); const gK = ca.geo();
    for (const q of f.carrinhos) { const m = new THREE.Mesh(gK, mat); m.add(sombraDe(gK)); m.receiveShadow = true; this.cena.add(m); this.moveis.push({ q, m, x: 0, z: 0, r: 1.5 }); }
    this.faixas = f.faixasTurbo.map((q) => p.ponto(q.s * L, q.lado * (W - 3)));
    // tesouro
    const te = f.tesouro, vi = new Massa(), o = 0xffc21a; vi.poe('cil', 0, 0, 0, .95, .34, .8, o, { rx: Math.PI / 2 }).poe('cil', 0, 1.05, 0, .7, .34, .6, o, { rx: Math.PI / 2 }).caixa(0, 1.5, 0, .26, 2, .22, 0x8a4a1c).caixa(0, 3.4, 0, .42, .6, .24, o).poe('cil', 0, .35, .2, .3, .06, .3, 0x5d3519, { rx: Math.PI / 2 });
    this.tes = new THREE.Group(); this.tes.add(new THREE.Mesh(vi.geo(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .22, metalness: .45, emissive: 0x4a2c00, envMapIntensity: 1.4 })));
    this.brilho = new THREE.Mesh(new THREE.CylinderGeometry(2, 2.6, 14, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: .2, side: THREE.DoubleSide, depthWrite: false })); this.tes.add(this.brilho); this.tes.position.set(te.x, 1.2, te.z); this.cena.add(this.tes);
  }
  torcida() {
    const p = this.pista, m = new Massa(); for (const s of [-1, 1]) m.poe('cil6', s * .13, 0, 0, .11, .62, .12, 0x3d3f55, { luz: .1 }).caixa(s * .13, 0, .06, .2, .12, .34, 0x2a2530, { luz: 0 }).poe('cil6', s * .4, .92, .02, .075, .62, .075, 0xffffff, { rz: s * -.62, luz: .1 }); m.poe('tronco', 0, .55, 0, .3, .66, .22, 0xffffff, { luz: .3 }).poe('bola1', 0, 1.18, 0, .27, .12, .19, 0xffffff, { luz: 0 });
    this.gente = []; const r = sorteio(9), poe = (s, l) => { const a = p.ponto(s, l); if (p.solidos.some((o) => Math.hypot(o.x - a.x, o.z - a.z) < o.r + .5)) return; this.gente.push({ x: a.x, z: a.z, h: a.h + (l > 0 ? -1 : 1) * Math.PI / 2, f: r() * 6 }); };
    for (let i = 0; i < 80; i++) poe(-42 + r() * 90, (r() < .5 ? -1 : 1) * (p.meia + 1.7 + r() * 1.6)); for (const s of [.18, .305, .43, .64, .915]) for (let i = 0; i < 14; i++) poe(s * p.L + r() * 18, (r() < .5 ? -1 : 1) * (p.meia + 1.6 + r() * 1.3));
    this.mGente = new THREE.InstancedMesh(m.geo(), new THREE.MeshLambertMaterial({ vertexColors: true }), this.gente.length); const c = new THREE.Color(), cs = [0xd2452e, 0xffc629, 0x2f7fb8, 0x2e9e5b, 0xf39cc0, 0xffffff, 0x7d4fc4, 0x8a5a30, 0xf28a1e]; this.gente.forEach((g, i) => this.mGente.setColorAt(i, c.set(cs[i % cs.length]))); this.mGente.frustumCulled = false; const cb = new Massa(); cb.poe('bolam', 0, 1.5, 0, .28, .3, .28, 0xffffff, { luz: .1 }).poe('bolam', 0, 1.6, -.075, .285, .27, .27, 0x3a2a26, { luz: 0 }); for (const s of [-1, 1]) cb.caixa(s * .1, 1.47, .265, .055, .08, .03, 0x201818, { luz: 0 }).caixa(s * .6, 1.38, .02, .15, .16, .15, 0xffffff, { luz: 0 }); cb.caixa(0, 1.36, .262, .12, .03, .03, 0x7a3030, { luz: 0 }); this.mCab = new THREE.InstancedMesh(cb.geo(), new THREE.MeshLambertMaterial({ vertexColors: true }), this.gente.length); const pe = [0x5a3825, 0x8a5a3c, 0xb98058, 0xd9a47c, 0xefc7a0, 0x70452d]; this.gente.forEach((g, i) => this.mCab.setColorAt(i, c.set(pe[(i * 7 + (i / 5 | 0)) % 6]))); this.mCab.frustumCulled = false; this.cena.add(this.mGente, this.mCab); this.corG = [this.mGente.instanceColor.array.slice(), this.mCab.instanceColor.array.slice()]; this.mGente.receiveShadow = this.mCab.receiveShadow = true; this.som2(this.mGente);
  }
  particulas() { // fumaça macia, faísca, pétala e chama num único desenho. tipo: 0 fumaça, 1 faísca, 2 pedacinho, 3 chama
    const n = this.np = 420; this.pt = Array.from({ length: n }, () => ({ v: 0 })); this.ip = 0; const g = new THREE.BufferGeometry(), B = (k, q) => { const a = new THREE.BufferAttribute(new Float32Array(n * q), q).setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a); return a; }; this.bPt = [B('position', 3), B('cor', 3), B('q', 4)];
    this.mPt = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { alt: { value: 700 } }, vertexShader: 'attribute vec3 cor;attribute vec4 q;uniform float alt;varying vec3 vC;varying vec4 vQ;void main(){vC=cor;vQ=q;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=q.x<=0.?0.:min(q.x*alt*projectionMatrix[1][1]/-m.z,alt*.3);}',
      fragmentShader: 'varying vec3 vC;varying vec4 vQ;void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p),a,ad=0.;vec3 c=vC;if(vQ.z<.5){a=smoothstep(1.,.1,r)*.62;c*=.86+.2*(-p.y);}else if(vQ.z<1.5){a=smoothstep(1.,.0,r);a*=a;c=mix(c,vec3(1.),smoothstep(.35,.0,r));ad=.75;}else if(vQ.z<2.5){float s=sin(vQ.w),k=cos(vQ.w);p=vec2(k*p.x-s*p.y,s*p.x+k*p.y);p.y*=1.7;a=smoothstep(.95,.8,length(p));c*=.85+.3*p.x;}else{a=smoothstep(1.,.15,r);c=mix(c,vec3(1.,.95,.7),smoothstep(.6,.05,r));ad=.55;}a*=vQ.y;if(a<.01)discard;gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\ngl_FragColor=vec4(gl_FragColor.rgb*a,a*(1.-ad));}' })); this.mPt.frustumCulled = false; this.mPt.renderOrder = 6; this.cena.add(this.mPt); this.tamanho();
    const l = this.mundo.mata.l; this.floridas = [...(l.ipe || []).map((q) => [q[0], q[1], 0xffcc12]), ...(l.ipeRosa || []).map((q) => [q[0], q[1], 0xf08db6])];
  }
  solta(x, y, z, vx, vy, vz, tam, vida, cor, g = 0, cresce = 0, tipo = cresce > 0 ? 0 : cresce < 0 ? 3 : g === 14 || cor === 0xffe08a ? 1 : 2) { const q = this.pt[this.ip]; COR.set(cor); Object.assign(q, { x, y, z, vx, vy, vz, tam, vida, v: vida, g, cresce, tipo, r: COR.r, gg: COR.g, b: COR.b, a: Math.random() * 6, w: (Math.random() - .5) * 12 }); this.ip = (this.ip + 1) % this.np; }
  marcas() { this.nm = 900; this.im = 0; const g = this.gm = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.nm * 18), 3).setUsage(THREE.DynamicDrawUsage)); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0x1f1a26, transparent: true, opacity: .34, depthWrite: false })); m.frustumCulled = false; m.renderOrder = 1; this.cena.add(m); }
  risca(c) { const fx = Math.sin(c.h + c.desvio), fz = -Math.cos(c.h + c.desvio), rx = -fz, rz = fx; const n = [-1, 1].map((s) => [c.x - fx * 1.2 + rx * s * .95, c.z - fz * 1.2 + rz * s * .95]); if (c.ult && Math.hypot(c.ult[0][0] - n[0][0], c.ult[0][1] - n[0][1]) < .7) return; if (c.ult && Math.hypot(c.ult[0][0] - n[0][0], c.ult[0][1] - n[0][1]) < 4) { const a = this.gm.attributes.position; for (let k = 0; k < 2; k++) { const [x0, z0] = c.ult[k], [x1, z1] = n[k], l = Math.hypot(x1 - x0, z1 - z0) || 1, px = -(z1 - z0) / l * .2, pz = (x1 - x0) / l * .2, y = .175; a.array.set([x0 - px, y, z0 - pz, x0 + px, y, z0 + pz, x1 - px, y, z1 - pz, x0 + px, y, z0 + pz, x1 + px, y, z1 + pz, x1 - px, y, z1 - pz], this.im * 18); this.im = (this.im + 1) % this.nm; } a.needsUpdate = true; } c.ult = n; }

  // ---------- corrida ----------
  prepara(modo) {
    this.modo = modo; this.t = 0; for (const c of this.carros) c.m.visible = true; this.tc = 0; this.pausado = false; this.fimT = 0; this.ordem = []; this.res = null; this.ult = 0; this.tDica = 0; this.combo = 0; this.comboT = 0; this.pegouTes = false; this.jaPamonha = 0; this.estat = { itens: 0, turbos: 0, derrapa: 0, caixas: 0 }; const n = NIVEL[SV.op.nivel];
    const g = this.carros.length; this.carros.forEach((c, i) => { const vaga = c.eu ? g - 1 : i - 1; Object.assign(c, { turbo: c.eu ? .25 : .1, fim: 0, moedas: 0, ult: null, contra: 0, voltas: [], s: 0 }); c.zera(this.pista, -8 - vaga * 5, vaga % 2 ? 3.1 : -3.1); c.fator = 1; if (c.pil) { c.pil.volta = -1; c.pil.cam = null; } });
    for (const q of [...this.itens, ...this.especiais, ...this.caixas]) { q.on = true; q.t = 0; } for (const q of this.caixas) { q.x = q.x0; q.z = q.z0; q.y = .95; }
    this.tes.visible = true; this.niv = n; this.camA = this.eu.h; this.pilEu.volta = -1; this.pilEu.cam = null; this.gm.attributes.position.array.fill(0); this.gm.attributes.position.needsUpdate = true; this.ac = 0; this.dicas = this.fase.tutorial && !SV.tutorial ? 0 : -1; this.camPos = null; this.contou = 4;
  }
  controle() { const k = this.tecla, t = this.toque; let v = (k.dir || t.d ? 1 : 0) - (k.esq || t.e ? 1 : 0); const freio = !!(k.baixo || t.freio); return { acel: !!(k.cima || (SV.op.auto || this.ehToque) && !freio), freio, vira: v, turbo: !!(k.turbo || t.turbo) }; }
  ajuda(c, cmd) { // direção fácil: puxa de leve para a pista
    if (this.niv.linha === 0) return cmd; const p = this.pista, e = p.em(c.s + 13), d = difAng(Math.atan2(e.x - c.x, -(e.z - c.z)), c.h), ld = Math.abs(c.lado || 0) / p.meia; if (cmd.vira && Math.sign(cmd.vira) === Math.sign(d)) return cmd; const pesa = cmd.vira ? .35 : lim(.35 + ld * .5, 0, .8); return p.noAtalho(c.x, c.z) ? cmd : { ...cmd, vira: lim(cmd.vira * (1 - pesa * .5) + lim(d * 2, -.7, .7) * pesa, -1, 1) };
  }
  passo(dt) {
    const p = this.pista, cs = this.carros, eu = this.eu, menu = this.modo === 'menu'; this.t += dt;
    if (menu && this.vitrine) { const q = p.ponto(-60, 0); for (const c of cs) c.m.visible = c.eu; Object.assign(eu, { x: q.x, z: q.z, y: 0, h: q.h, vx: 0, vz: 0, vel: 0, dir: .5, derrapa: 0, desvio: 0, usaTurbo: false, impulso: 0, piso: 'pista' }); for (const o of this.itens) o.on = false; this.anima(dt); return; }
    for (const o of this.moveis) { const q = o.q, u = .5 - .5 * Math.cos(this.t / q.tempo * Math.PI), a = p.ponto(q.s * p.L, mist(q.de, q.ate, u) * p.meia); o.x = a.x; o.z = a.z; o.h = a.h; }
    if (this.modo === 'contagem') { this.tc += dt; const n = 3 - Math.floor(this.tc / .85); if (n !== this.contou) { this.contou = n; if (n > 0) { this.ui.conta(n); som.fx.conta(); } else { this.ui.conta('Vai!'); som.fx.ja(); this.modo = 'corrida'; this.t = 0; som.toca(this.reg.musica); if (this.controle().acel) { eu.impulso = .5; } } } this.anima(dt); return; }
    if (this.modo === 'corrida' && this.dicas < 0 || menu || this.modo === 'fim' || this.modo === 'corrida') { /* segue */ }
    const lider = Math.max(...cs.map((c) => c.prog));
    for (const c of cs) {
      let cmd; if (c.eu && !menu && !c.fim) { cmd = this.robo ? this.robo.comando(c, p, cs, dt) : this.controle(); cmd = this.ajuda(c, cmd); this.cmd = cmd; } else cmd = (c.pil || this.pilEu).comando(c, p, cs, dt);
      if (!c.eu && !menu) { const d = eu.prog - c.prog; c.fator = c.base * this.niv.r * this.fase.rivais * (1 + (d > 0 ? this.niv.atras * lim((d - 12) / 90, 0, 1) : -this.niv.frente * lim((-d - 12) / 80, 0, 1.6))); if (c.fim) c.fator = .7; } else c.fator = menu ? .8 : c.fim ? .75 : 1;
      const antes = c.prog; c.passo(cmd, p, dt, this.ev); c.bate(p, this.ev);
      for (const o of this.moveis) { const dx = c.x - o.x, dz = c.z - o.z, d = Math.hypot(dx, dz); if (d < o.r + 1.5) c.empurra(dx / d, dz / d, o.r + 1.5 - d, this.ev); }
      for (const f of this.faixas) if (c.impulso < .5 && Math.hypot(c.x - f.x, c.z - f.z) < 3.6) { c.impulso = .95; if (c.eu && !menu) { som.fx.turbo(); this.trem = .25; } }
      for (const f of this.fase.lombadas) if (c.y === 0) { const d = c.prog - antes; const a = ((c.s - f.s * p.L) % p.L + p.L) % p.L; if (a < Math.max(.9, d * 1.5) && c.vel > 16 && !(c.pulou > this.t) && Math.abs(c.lado) < p.meia) { c.vy = 1.5 + c.vel * .035; c.y = .02; c.pulou = this.t + .8; } }
      if (this.modo !== 'menu') { const v = Math.floor(c.prog / p.L), v0 = Math.floor(antes / p.L); if (v > v0 && v > (c.voltas.length) && !c.fim) { c.voltas.push(this.t); if (v >= this.fase.voltas) this.chegou(c); else if (c.eu) { this.ui.volta(v + 1, this.fase.voltas); som.fx.torcida(1.6); if (v + 1 === this.fase.voltas) som.ritmo(1.1); } } }
    }
    entreCarros(cs, this.ev); if (menu) { this.anima(dt); return; }
    this.coleta(dt); this.posicoes();
    if (!eu.fim) { if (eu.derrapa) this.estat.derrapa += dt; this.preso = Math.abs(eu.vel) < 2 && this.cmd.acel ? (this.preso || 0) + dt : 0; this.mato = eu.piso === 'grama' ? (this.mato || 0) + dt : 0; const caiu = eu.perdido > 2.6 || this.preso > 3.5 || this.mato > 6 || eu.contra > 4.5; this.ui.socorro(eu.contra > 1.1 ? 'contra' : this.preso > 2 || eu.perdido > 1 ? 'preso' : ''); if (caiu || this.tecla.volta) { this.tecla.volta = 0; this.resgata(); } this.dica(dt); }
    else { this.fimT += dt; if (this.fimT > 2.6 && !this.res) this.fecha(); }
    this.anima(dt);
  }
  resgata() { const c = this.eu; const v = c.voltas, t = c.turbo; c.zera(this.pista, c.prog, 0); c.voltas = v; c.turbo = t; this.camPos = null; this.camA = c.h; this.preso = this.mato = c.contra = 0; c.impulso = .4; }
  posicoes() { this.rank = [...this.carros].sort((a, b) => (a.fim && b.fim ? a.fim - b.fim : a.fim ? -1 : b.fim ? 1 : b.prog - a.prog)); this.pos = this.rank.indexOf(this.eu) + 1; }
  chegou(c) { c.fim = this.t; this.ordem.push(c); if (c.eu) { this.posicoes(); const P = this.pos; som.ritmo(1); if (P <= 3) som.fx.vitoria(); else som.fx.torcida(2.4); this.ui.chegada(P); for (let i = 0; i < 90; i++) this.solta(c.x + (Math.random() - .5) * 16, 6 + Math.random() * 7, c.z + (Math.random() - .5) * 16, (Math.random() - .5) * 4, Math.random() * 3, (Math.random() - .5) * 4, .22, 2.4, [0xffc629, 0xd2452e, 0x2e9e5b, 0x2f7fb8, 0xf39cc0][i % 5], 7); this.modo = 'fim'; } }
  fecha() { // termina a conta de quem ainda corre
    const L = this.pista.L * this.fase.voltas; for (const c of this.carros) if (!c.fim) c.fim = this.t + (L - c.prog) / 29; this.posicoes(); this.res = { pos: this.pos, tempo: this.eu.fim, tesouro: this.pegouTes, moedas: this.eu.moedas, rank: this.rank.map((c) => ({ nome: c.nome, eu: c.eu, tempo: c.fim, cor: c.cor })), melhorVolta: Math.min(...this.eu.voltas.map((t, i, a) => t - (i ? a[i - 1] : 0))), estat: this.estat }; this.ui.resultado(this.res);
  }
  coleta(dt) {
    const c = this.eu; this.comboT -= dt; if (this.comboT <= 0) this.combo = 0;
    for (const q of this.itens) { if (!q.on) { q.t -= dt; if (q.t <= 0) q.on = true; continue; } const d = (q.x - c.x) ** 2 + (q.z - c.z) ** 2; if (d < 6.6 && c.y < 2.2) { q.on = false; q.t = 14; if (!c.fim) { c.moedas++; this.estat.itens++; c.turbo = Math.min(1, c.turbo + .028); som.fx.moeda(this.combo++); this.comboT = 1.1; this.ui.pegou(c.moedas); } for (let i = 0; i < 5; i++) this.solta(q.x, 1.2, q.z, (Math.random() - .5) * 8 + c.vx * .5, 3 + Math.random() * 4, (Math.random() - .5) * 8 + c.vz * .5, .2, .5, i % 2 ? 0xffb800 : 0x76b043, 16); } }
    for (const q of this.especiais) { if (!q.on) { q.t -= dt; if (q.t <= 0) q.on = true; continue; } for (const k of this.carros) if ((q.x - k.x) ** 2 + (q.z - k.z) ** 2 < 8) { q.on = false; q.t = 9; k.turbo = Math.min(1, k.turbo + .4); if (k.eu && !k.fim) { som.fx.especial(); k.moedas += 3; this.ui.pegou(k.moedas); if (!this.jaPamonha) { this.jaPamonha = 1; this.ui.aviso('Pamonha: mais turbo!'); } } break; } }
    for (const q of this.caixas) { if (!q.on) { q.t -= dt; q.v[1] -= 26 * dt; q.x += q.v[0] * dt; q.y += q.v[1] * dt; q.z += q.v[2] * dt; if (q.t <= 0) { q.on = true; q.x = q.x0; q.z = q.z0; q.y = .95; } continue; } for (const k of this.carros) if ((q.x - k.x) ** 2 + (q.z - k.z) ** 2 < 5.3) { q.on = false; q.t = 10; q.v = [k.vx * .8 + (Math.random() - .5) * 8, 11, k.vz * .8 + (Math.random() - .5) * 8]; k.vx *= .9; k.vz *= .9; if (k.eu && !k.fim) { som.fx.caixa(); this.trem = .3; this.estat.caixas++; k.moedas += 1; this.ui.pegou(k.moedas); } for (let i = 0; i < 7; i++) this.solta(q.x, 1, q.z, k.vx * .5 + (Math.random() - .5) * 12, 4 + Math.random() * 6, k.vz * .5 + (Math.random() - .5) * 12, .3, .7, i % 2 ? 0xb97f48 : 0xffb800, 20); break; } }
    const te = this.fase.tesouro; if (!this.pegouTes) { const d = Math.hypot(te.x - c.x, te.z - c.z); this.tPista = (this.tPista || 0) - dt; if (d < 62 && this.tPista <= 0 && !c.fim) { this.tPista = 1.6; som.fx.pista(lim(1 - d / 70, .1, 1)); } if (d < 4.6 && !c.fim) { this.pegouTes = true; this.tes.visible = false; som.fx.tesouro(); c.turbo = 1; this.ui.aviso(`Tesouro cultural: ${te.nome}!`, 1); for (let i = 0; i < 40; i++) this.solta(te.x, 2, te.z, (Math.random() - .5) * 16, 4 + Math.random() * 9, (Math.random() - .5) * 16, .28, 1.1, i % 2 ? 0xffd23f : 0xfff3c4, 14); } }
  }
  dica(dt) { // tutorial dentro da corrida: cada placa some quando a pessoa faz a ação
    if (this.dicas < 0) return; const c = this.eu, q = this.cmd; this.tDica += dt; const T = this.ehToque;
    const D = [
      { t: T ? 'O carro acelera sozinho. Toque nas setas para virar.' : 'Segure ↑ para acelerar e use ← → para virar.', ok: () => this.tDica > 3.5 && q.vira !== 0 && c.vel > 15 },
      { t: 'Passe por cima dos pequis: valem moedas e turbo.', ok: () => this.estat.itens > 3 },
      { t: 'Numa curva, segure a seta sem soltar: o carro derrapa e enche o turbo.', ok: () => c.derrapa && c.tDerrapa > .8 },
      { t: T ? 'Barra cheia? Aperte Turbo na reta!' : 'Barra cheia? Aperte espaço na reta!', ok: () => c.usaTurbo, quando: () => c.turbo > .3 },
      { t: 'Há um atalho pela feira e um tesouro escondido atrás dos ipês do lago.', ok: () => this.tDica > 6 },
    ];
    const d = D[this.dicas]; if (!d) { this.dicas = -1; SV.tutorial = 1; salva(); this.ui.placa(''); return; } if (d.quando && !this.dv) { if (d.quando()) { this.dv = 1; this.tDica = 0; } else { this.ui.placa(''); return; } } this.ui.placa(d.t); if (this.tDica > .8 && (d.ok() || this.tDica > 14)) { this.dicas++; this.tDica = 0; this.dv = 0; this.ui.placa(''); if (this.dicas < D.length) som.fx.toque(); }
  }
  evento(n, c, v) { if (!c.eu || this.modo === 'menu') return; if (n === 'turbo') { som.fx.turbo(); this.trem = .3; this.estat.turbos++; } if (n === 'nivel') som.fx.nivel(c.nivel); if (n === 'impulso') { som.fx.impulso(c.nivel); this.trem = .16; } if (n === 'bate') { som.fx.bate(v); this.trem = lim(v / 40, .15, .6); vibra(30); for (let i = 0; i < 6; i++) this.solta(c.x, 1, c.z, (Math.random() - .5) * 12, 4, (Math.random() - .5) * 12, .22, .45, 0xffe08a, 16); } if (n === 'esbarra') { som.fx.bate(v * .7); this.trem = .2; vibra(15); } if (n === 'pousa') { som.fx.pousa(); this.trem = .18; } }

  // ---------- aparência ----------
  anima(dt) {
    for (const c of this.carros) {
      const m = c.m, u = m.userData; m.position.set(c.x, c.y + .13, c.z); m.rotation.y = -(c.h + c.desvio); u.so.position.y = .08 - c.y; u.so.scale.setScalar(1 - Math.min(.35, c.y * .1));
      u.corpo.rotation.z = mist(u.corpo.rotation.z, c.dir * .028 * lim(c.vel / 20, 0, 1) + c.derrapa * .02, .15); u.corpo.rotation.x = mist(u.corpo.rotation.x, (c.usaTurbo || c.impulso > 0 ? .018 : 0) + lim(c.vy * .02, -.05, .06), .15); u.corpo.position.y = (c.piso === 'grama' ? Math.abs(Math.sin(this.t * 31)) * .05 * lim(c.vel / 14, 0, 1) : 0);
      for (const r of u.rodas) { r.w.rotation.x -= c.vel * dt / u.rr; if (r.frente) r.p.rotation.y = -c.dir * .3 + c.desvio * .8; } const fr = c.eu ? this.cmd?.freio && this.modo === 'corrida' : c.vel < (c.velA ?? 0) - .15; c.velA = c.vel; u.luz.emissiveIntensity = mist(u.luz.emissiveIntensity, fr ? 2.6 : .9, .3);
      const fx = Math.sin(c.h + c.desvio), fz = -Math.cos(c.h + c.desvio), bx = c.x - fx * 1.9, bz = c.z - fz * 1.9;
      if (c.derrapa && c.y < .1) { this.risca(c); if (Math.random() < (c.eu ? .75 : .3)) for (const s of [-1, 1]) this.solta(bx - fz * s, .4, bz + fx * s, (Math.random() - .5) * 3, 1.2, (Math.random() - .5) * 3, .34, .5, 0xf3ead9, 0, 1.6); if (c.eu && c.nivel && Math.random() < .9) for (const s of [-1, 1]) this.solta(bx - fz * s * 1.05, .3, bz + fx * s * 1.05, -fx * 4 + (Math.random() - .5) * 7, 3 + Math.random() * 3, -fz * 4 + (Math.random() - .5) * 7, .26, .32, FAISCA[c.nivel], 14); } else c.ult = null;
      if (c.usaTurbo || c.impulso > 0) for (const s of [-1, 1]) for (const w of [0, .33, .66]) this.solta(bx - fz * s * .42 - c.vx * w / 60, .5, bz + fx * s * .42 - c.vz * w / 60, c.vx * .72 - fx * 4, .4, c.vz * .72 - fz * 4, .46, .16 + Math.random() * .08, w ? 0xff7a1a : 0xffb52e, 0, -.8);
      if ((c.piso === 'terra' || c.piso === 'grama') && c.vel > 9 && Math.random() < .5) this.solta(bx, .4, bz, (Math.random() - .5) * 3, 1.6, (Math.random() - .5) * 3, .42, .6, c.piso === 'terra' ? 0xc9683f : 0xd8bd6a, 0, 1.8);
    }
    const mt = MAT, q = QUA, e = EUL, v = VET, k = ESC3; this.gir = (this.gir || 0) + dt;
    let ni = 0; this.itens.forEach((o, i) => { if (!o.on || (o.x - this.eu.x) ** 2 + (o.z - this.eu.z) ** 2 > 16000) return; mt.compose(v.set(o.x, 1.05 + Math.sin(this.gir * 3 + i) * .14, o.z), q.setFromEuler(e.set(Math.sin(this.gir * 2 + i * .5) * .28, this.gir * 2, Math.cos(this.gir * 2 + i * .5) * .28)), k.set(.8, .8, .8)); this.mItens.setMatrixAt(ni++, mt); }); this.mItens.count = this.mItens.sombra.count = ni; this.mItens.instanceMatrix.needsUpdate = true;
    for (const o of this.especiais) { o.m.visible = o.on; o.m.rotation.y = this.gir * 2; } for (const o of this.caixas) { o.m.position.set(o.x, o.y, o.z); if (!o.on) { o.m.rotation.x += dt * 7; o.m.rotation.z += dt * 5; } else o.m.rotation.x = o.m.rotation.z = 0; o.m.visible = o.on || o.y > -2; }
    for (const o of this.moveis) { o.m.position.set(o.x, .13, o.z); o.m.rotation.y = -(o.h || 0); } this.tes.rotation.y = this.gir * 1.5; this.tes.children[0].position.y = Math.sin(this.gir * 2) * .3; this.brilho.material.opacity = .16 + .08 * Math.sin(this.gir * 4);
    const eu = this.eu; let n = 0; const fxC = this.modo === 'menu' ? this.menuAlvo || PONTO0 : eu; // só desenha quem está perto
    this.gente.forEach((o, i) => { const d = (o.x - fxC.x) ** 2 + (o.z - fxC.z) ** 2; if (d > 9500) return; const y = d < 5000 ? Math.abs(Math.sin(this.gir * 7 + o.f)) * .5 : 0; mt.compose(v.set(o.x, .1 + y, o.z), q.setFromEuler(e.set(0, -o.h, 0)), k.set(1.1, 1.1, 1.1)); this.mGente.setMatrixAt(n, mt); this.mCab.setMatrixAt(n, mt); for (let c = 0; c < 3; c++) { this.mGente.instanceColor.array[n * 3 + c] = this.corG[0][i * 3 + c]; this.mCab.instanceColor.array[n * 3 + c] = this.corG[1][i * 3 + c]; } n++; }); for (const m of [this.mGente, this.mCab]) { m.count = n; m.instanceMatrix.needsUpdate = m.instanceColor.needsUpdate = true; } this.mGente.sombra.count = n;
    TEMPO.value += dt; const ag = this.mundo.agua; if (ag) ag.normalMap.offset.set(this.gir * .013, this.gir * .021);
    if (this.temExtras && (this.tPet = (this.tPet || 0) - dt) < 0) { this.tPet = .07; for (let k = 0; k < 5; k++) { const f = this.floridas[Math.random() * this.floridas.length | 0]; if (!f || (f[0] - eu.x) ** 2 + (f[1] - eu.z) ** 2 > 3600) continue; this.solta(f[0] + (Math.random() - .5) * 5, 3.6 + Math.random() * 1.6, f[1] + (Math.random() - .5) * 5, 1 + Math.random() * 1.6, -.3, (Math.random() - .3) * 1.6, .17, 3.4, f[2], .35, 0, 2); break; } }
    const [bp, bc, bq] = this.bPt; this.pt.forEach((o, i) => { if (o.v > 0) { o.v -= dt; o.vy -= o.g * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; o.a += o.w * dt; if (!o.tipo) { o.vx *= .95; o.vz *= .95; } if (o.y < .1 && o.g) { o.y = .2; o.vy *= -.4; o.vx *= .8; o.vz *= .8; } } const f = o.v > 0 ? o.v / o.vida : 0, s = f <= 0 ? 0 : o.tam * 1.35 * (o.tipo === 0 ? 1.3 + (1 - f) * o.cresce * 1.6 : o.tipo === 2 ? 1.2 : .7 + f * .9); bp.array[i * 3] = o.x || 0; bp.array[i * 3 + 1] = o.y || 0; bp.array[i * 3 + 2] = o.z || 0; bc.array[i * 3] = o.r; bc.array[i * 3 + 1] = o.gg; bc.array[i * 3 + 2] = o.b; bq.array[i * 4] = s; bq.array[i * 4 + 1] = o.tipo === 0 ? f * .8 : Math.min(1, f * 3); bq.array[i * 4 + 2] = o.tipo; bq.array[i * 4 + 3] = o.a; }); bp.needsUpdate = bc.needsUpdate = bq.needsUpdate = true;
  }
  camera(dt) {
    const c = this.eu, cam = this.cam; let cx, cy, cz, lx, ly = 0, lz, fov = this.pe ? 58 : 44;
    if (this.modo === 'menu') { const m = this.menuAlvo || { x: -13, z: 10 }, a = this.gir * .07 + .3; cx = m.x + Math.sin(a) * 40; cz = m.z + Math.cos(a) * 40; cy = 20; lx = m.x; lz = m.z; ly = this.pe ? 0 : 4; if (!this.pe) { const o = 13; lx -= Math.cos(a) * o; lz += Math.sin(a) * o; cx -= Math.cos(a) * o; cz += Math.sin(a) * o; } if (this.vitrine) { const v = this.eu; const b = this.gir * .5; cx = v.x + Math.sin(b) * 8.5; cz = v.z + Math.cos(b) * 8.5; cy = 5; lx = v.x; lz = v.z; ly = this.pe ? -1.6 : .2; if (!this.pe) { const o = 2.6; lx -= Math.cos(b) * o; lz += Math.sin(b) * o; cx -= Math.cos(b) * o; cz += Math.sin(b) * o; } } this.camPos = null; }
    else {
      const alvo = SV.op.gira ? c.h + c.desvio * .25 : 0; this.camA += difAng(alvo, this.camA) * (1 - Math.exp(-dt * (c.derrapa ? 3 : 4.2))); let a = this.camA, rec = this.pe ? 20 : 21, alt = this.pe ? 30 : 24, fr = this.pe ? 6.5 : 6; const baixa = !SV.op.alta; if (baixa) { rec = this.pe ? 11.5 : 9.6; alt = this.pe ? 6.6 : 4.7; fr = this.pe ? 11 : 10; ly = this.pe ? -.4 : .2; fov = this.pe ? 66 : 54; }
      if (c.fim) { a += this.fimT * .35; rec = 14; alt = 9; fr = 0; } else if (this.modo === 'contagem') { const k = lim(1 - this.tc / 2.3, 0, 1), w = k * k * (3 - 2 * k); a += w * 1.5; alt = mist(alt, 9, w); rec = mist(rec, 13, w); fr = mist(fr, 2, w); }
      const v = lim(c.vel / FIS.vmax, 0, 1.4), fx = Math.sin(a), fz = -Math.cos(a); cx = c.x - fx * rec; cz = c.z - fz * rec; cy = alt; lx = c.x + fx * (fr + v * 2); lz = c.z + fz * (fr + v * 2); this.zoom = mist(this.zoom || 0, (c.usaTurbo || c.impulso > 0 ? 9 : 0) + v * 3, 1 - Math.exp(-dt * 5)); fov += this.zoom * (baixa ? .8 : 1);
    }
    this.trem = Math.max(0, this.trem - dt * 1.4); const s = SV.op.tremor ? this.trem * this.trem * 1.2 : 0; cam.position.set(cx + (Math.random() - .5) * s, cy + (Math.random() - .5) * s, cz + (Math.random() - .5) * s); cam.lookAt(lx, ly, lz); this.mundo.ceu.position.copy(cam.position); if (Math.abs(cam.fov - fov) > .05) { cam.fov = fov; cam.updateProjectionMatrix(); }
  }
  quadro(dt) {
    if (this.modo === 'nada') return; const real = dt; dt = Math.min(dt, .1);
    if (!this.pausado) { this.ac += dt; let n = 0; while (this.ac >= 1 / 60 && n++ < 7) { this.passo(1 / 60); this.ac -= 1 / 60; } if (n >= 7) this.ac = 0; this.camera(dt); som.quadro();
      const c = this.eu, corre = this.modo === 'corrida' || this.modo === 'contagem'; som.carro(corre ? c.vel / FIS.vmax : -1, c.usaTurbo || c.impulso > 0, corre && c.derrapa && c.y < .1, corre && (c.piso === 'terra' || c.piso === 'grama')); if (this.modo === 'corrida' || this.modo === 'contagem') this.ui.hud(this); }
    this.r3.render(this.cena, this.cam);
    // se o aparelho não aguenta, baixa a resolução em vez de engasgar
    if (real < .2 && !this.pausado && !this.fixa) { this.media = mist(this.media || .016, real, .04); if (this.media > .0215) this.lentos += real; else this.lentos = Math.max(0, this.lentos - real); if (this.lentos > 2.5 && this.escala > this.piso()) { this.prova = { m: this.media, e: this.escala, t: 0 }; this.escala = Math.max(this.piso(), this.escala * .85); this.lentos = 0; this.tamanho(); }
      // baixou e não adiantou (por exemplo, iPhone no modo pouca energia, preso em 30 quadros): devolve a nitidez e não mexe mais
      const pr = this.prova; if (pr && (pr.t += real) > 2) { this.prova = null; if (this.media > pr.m * .93) { this.escala = pr.e; this.fixa = true; this.tamanho(); } } }
  }
  mini() { const p = this.pista, c = document.createElement('canvas'), n = 220; c.width = c.height = n; const xs = p.eixo.am.map((a) => a.x), zs = p.eixo.am.map((a) => a.z), x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs), e = (n - 34) / Math.max(x1 - x0, z1 - z0); this.mt = (x, z) => [n / 2 + (x - (x0 + x1) / 2) * e, n / 2 + (z - (z0 + z1) / 2) * e]; const g = c.getContext('2d'); g.lineJoin = g.lineCap = 'round'; const tr = (am, w, cor, f) => { g.beginPath(); am.forEach((a, i) => { const q = this.mt(a.x, a.z); i ? g.lineTo(...q) : g.moveTo(...q); }); if (f) g.closePath(); g.lineWidth = w; g.strokeStyle = cor; g.stroke(); }; tr(p.atalhos[0].am, 5, 'rgba(255,248,230,.55)'); tr(p.eixo.am, 15, 'rgba(18,50,74,.75)', 1); tr(p.eixo.am, 8, '#fff8e6', 1); const a = this.mt(p.em(0).x, p.em(0).z); g.fillStyle = '#d2452e'; g.fillRect(a[0] - 8, a[1] - 2.5, 16, 5); this.miniBase = c; }
}
const PONTO0 = { x: -13, z: 10 }, CREMEC = 0xfff3d6, COR = new THREE.Color(), MAT = new THREE.Matrix4(), QUA = new THREE.Quaternion(), EUL = new THREE.Euler(), VET = new THREE.Vector3(), ESC3 = new THREE.Vector3();
function vibra(ms) { if (SV.op.vibra && navigator.vibrate) try { navigator.vibrate(ms); } catch (e) {} }
