// Parada no box: a cada 20 minutos de jogo, três carrinhos falantes lembram de descansar, beber água, ir ao banheiro e ficar em até 2 horas de tela por dia.
// Limites por idade: Sociedade Brasileira de Pediatria (2 a 5 anos, até 1 hora; 6 a 10 anos, até 2 horas). Olhar longe a cada 20 minutos: Academia Americana de Oftalmologia.
import * as THREE from 'three';
import { fazCarro, FORMA } from './carros.js';
import { Massa } from './massa.js';
import * as voz from './voz.js';
import * as som from './som.js';

// ---- relógio: conta só o tempo de jogo de verdade e fica guardado à parte do progresso ----
const CH = 'atlas-gt-tela', CADA = 20 * 60, LIMITE = 2 * 3600, DESCANSOU = 10 * 60, PAUSA = 60;
const dia = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; }, num = (v) => (v >= 0 && v < 1e6 ? +v : 0);
let T = { dia: dia(), hoje: 0, desde: 0, em: Date.now(), n: 0 }, sujo = 0, mexeu = Date.now();
try { const g = JSON.parse(localStorage.getItem(CH)); if (g && typeof g === 'object') T = { dia: String(g.dia), hoje: num(g.hoje), desde: num(g.desde), em: num(g.em / 1e9) * 1e9, n: num(g.n) }; } catch (e) {}
const guarda = () => { sujo = 0; try { localStorage.setItem(CH, JSON.stringify(T)); } catch (e) {} };
export const relogio = () => T;
for (const n of ['pointerdown', 'keydown']) addEventListener(n, () => { mexeu = Date.now(); }, { capture: true, passive: true });
addEventListener('pagehide', guarda);
export function conta(dt, correndo) { // correndo: numa corrida; nas telas, só conta se a pessoa mexeu há menos de um minuto
  const agora = Date.now(); if (T.dia !== dia()) { T.dia = dia(); T.hoje = 0; T.n = 0; } if (document.hidden || !correndo && agora - mexeu > 60000) return;
  if (agora - T.em > DESCANSOU * 1000) T.desde = 0; // ficou dez minutos longe: já descansou
  dt = Math.min(dt, 1); T.hoje += dt; T.desde += dt; T.em = agora; if (T.desde > CADA - 300) busca(); if ((sujo += dt) > 15) guarda();
}
export const devida = () => T.desde >= CADA;
const falado = (s) => { const m = Math.max(1, Math.floor(s / 60)), h = Math.floor(m / 60), r = m % 60, H = h === 1 ? 'uma hora' : h === 2 ? 'duas horas' : `${h} horas`; return !h ? `${m} minuto${m > 1 ? 's' : ''}` : r ? `${H} e ${r} minuto${r > 1 ? 's' : ''}` : H; };
export const hojeFalado = () => falado(T.hoje);

// ---- a conversa. q: quem fala, a: o que acontece na cena ----
const QUEM = { c: { nome: 'Cerradinho', carro: 'cerradinho', cor: 0x1f6fd0, x: 0, tom: 1.05, ritmo: 1.02 }, s: { nome: 'Sagui', carro: 'sagui', cor: 0xffb81f, x: -4.6, tom: 1.55, ritmo: 1.1 }, t: { nome: 'Tatu', carro: 'tatu', cor: 0x2e9e5b, x: 4.6, tom: .62, ritmo: .95 } };
const CONVERSAS = {
  explica: [
    ['c', 'Parada no box! Todo motor bom precisa descansar, e a gente também.', 'pula'],
    ['s', 'Ufa! Meus faróis estão ardendo. Olhei tanto para a pista que esqueci de piscar!', 'cansado'],
    ['c', 'Com gente é igual. Na tela, a gente pisca bem menos e o olho fica seco. Olhe para longe, pela janela, e pisque devagar.', 'pisca'],
    ['s', 'E água? Radiador vazio não ganha corrida! Eu bebo antes de sentir sede. Glub, glub, glub!', 'bebe'],
    ['t', 'Não falem em água! Estou segurando o xixi desde a largada. Com licença, com licença!', 'aperto'],
    ['s', 'Corre, Tatu! Não se segura xixi por causa de jogo. A corrida espera.', 'corre'],
    ['t', 'Aaah, que alívio! Agora faço até curva melhor.', 'volta'],
    ['c', 'E tem o combinado do dia: no máximo 2 horas de tela, somando jogo, celular e televisão. Até os 5 anos, só 1 hora.', 'relogio'],
    ['t', 'O resto do dia é para brincar, correr de verdade, conversar e dormir bem.', 'pula'],
    ['c', 'Agora é a sua vez! Levante, beba água e vá ao banheiro. A gente guarda o seu lugar.', 'pula']],
  estica: [
    ['t', 'Box de novo! Hoje você já jogou {hoje}.', 'relogio'],
    ['s', 'Fiquei tanto tempo na mesma posição que a minha suspensão travou. Nhec!', 'cansado'],
    ['c', 'Então estica! Levante, abra os braços e dê uma volta pela casa.', 'estica'],
    ['s', 'Eu vou encher o tanque de água. Um copo para mim, um copo para você! Glub, glub!', 'bebe'],
    ['t', 'E eu vou ao banheiro antes de apertar. Dessa vez eu aprendi!', 'corre'],
    ['c', 'Olhe para longe, solte os ombros e respire. Sua vez!', 'pisca']],
  conta: [
    ['c', 'Parada no box! Hoje você já jogou {hoje}.', 'relogio'],
    ['t', 'O combinado é até 2 horas de tela por dia. E conta tudo: jogo, celular, tablet e televisão.', 'relogio'],
    ['s', 'Tudo? Até o desenho que eu vi de manhã?', 'pula'],
    ['t', 'Até o desenho! E quem tem até 5 anos fica com 1 hora só.', 'pula'],
    ['s', 'Então vou guardar um pouco para amanhã. Enquanto isso, água! Glub, glub!', 'bebe'],
    ['c', 'E banheiro, e uma boa olhada pela janela. Sua vez!', 'pisca']],
  chega: [
    ['c', 'Bandeirada final! Hoje você já jogou {hoje}.', 'relogio'],
    ['t', 'O limite do dia é 2 horas de tela. Até carro de corrida dorme na garagem.', 'cansado'],
    ['s', 'Mas eu queria só mais uma voltinha!', 'pula'],
    ['c', 'A pista continua aqui amanhã, e as suas moedas também. Nada se perde.', 'pula'],
    ['t', 'Beba água, vá ao banheiro e escolha uma brincadeira fora da tela. E, antes de dormir, uma hora sem tela nenhuma.', 'pula'],
    ['s', 'Então até amanhã! Vou tirar uma soneca. Zzz...', 'dorme']],
};
export const qual = () => (T.hoje >= LIMITE ? 'chega' : ['explica', 'estica', 'conta'][T.n % 3]);

// ---- o palco: um box de corrida só para a conversa ----
const mt = (cor, o) => new THREE.MeshStandardMaterial({ color: cor, roughness: .35, ...o }), suave = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
function letreiro(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return new THREE.MeshStandardMaterial({ map: t, roughness: .7 }); }
class Ator {
  constructor(k) {
    const q = this.q = QUEM[k], F = FORMA[q.carro], al = F.alto || 0; this.k = k; this.g = new THREE.Group(); this.m = fazCarro(q.carro, q.cor, { cor: q.cor, roda: 'serra', num: F.n }); for (const o of [...this.m.children]) if (o.material?.type === 'ShaderMaterial') this.m.remove(o); this.m.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
    this.corpo = new THREE.Group(); this.corpo.add(this.m); this.g.add(this.corpo); this.g.position.x = q.x; this.giro0 = Math.PI - q.x * .045; this.g.rotation.y = this.giro0;
    const R = k === 't' ? .31 : .28, oy = F.bico + al + (k === 't' ? -.06 : .06), oz = F.f + R * .62; this.olhos = []; // os olhos ficam no lugar dos faróis
    for (const s of [-1, 1]) { const o = new THREE.Group(); o.position.set(s * F.w * .66, oy, oz); o.rotation.y = s * -.1; const esf = (r, seg = 28) => new THREE.SphereGeometry(r, seg, 20); o.add(new THREE.Mesh(esf(R), mt(0xffffff, { roughness: .18 })));
      const pup = new THREE.Group(); const iris = new THREE.Mesh(new THREE.SphereGeometry(R * 1.02, 28, 10, 0, 6.2832, 0, .56).rotateX(-Math.PI / 2), mt(0x17181c, { roughness: .1 })), br = new THREE.Mesh(new THREE.SphereGeometry(R * 1.035, 16, 6, 0, 6.2832, 0, .17).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff })); br.rotation.set(.24, -.2, 0); pup.add(iris, br); o.add(pup);
      const pal = new THREE.Mesh(new THREE.SphereGeometry(R * 1.07, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), mt(q.cor, { roughness: .3, side: THREE.DoubleSide })); pal.add(new THREE.Mesh(new THREE.TorusGeometry(R * 1.07, R * .035, 8, 40).rotateX(Math.PI / 2), mt(0x17181c))); o.add(pal); const sob = new THREE.Mesh(new THREE.CapsuleGeometry(R * .13, R * 1.15, 6, 12).rotateZ(Math.PI / 2), mt(0x17181c, { roughness: .6 })); sob.position.set(0, R * 1.36, -R * .5); o.add(sob); this.corpo.add(o); this.olhos.push({ o, pup, pal, sob, s, R }); }
    // boca: sorriso fechado e boca aberta com dentes e língua
    const b = this.boca = new THREE.Group(); b.position.set(0, .5 + al, F.f - (k === 't' ? .3 : .16)); b.rotation.y = Math.PI; const D = (r) => { const s = new THREE.Shape(); s.moveTo(-r, 0); s.quadraticCurveTo(0, r * .16, r, 0); s.absarc(0, 0, r, 0, -Math.PI, true); return new THREE.ShapeGeometry(s, 24); };
    this.aberta = new THREE.Group(); const L = (g, c, z, y = 0) => { const n = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: c })); n.position.set(0, y, z); return n; }; this.aberta.add(L(D(.44), 0x12131a, 0, .03), L(D(.38), 0x7a1420, .01), L(new THREE.CircleGeometry(.2, 24), 0xf0707a, .014, -.2), L(new THREE.PlaneGeometry(.56, .1), 0xffffff, .018, -.03)); this.sorriso = new THREE.Mesh(new THREE.TorusGeometry(.36, .045, 10, 28, Math.PI * .8), new THREE.MeshBasicMaterial({ color: 0x12131a })); this.sorriso.rotation.z = Math.PI * 1.1; this.sorriso.position.y = .28; b.add(this.aberta, this.sorriso); this.corpo.add(b);
    this.abre = 0; this.pisca = 2 + Math.random() * 2; this.palp = 0; this.z = 0; this.t = Math.random() * 9;
  }
  quadro(dt, S) {
    this.t += dt; const fala = S.falando && S.quem === this.k, eu = S.quem === this.k, a = S.ato, t = this.t;
    const alvo = fala ? .25 + .75 * Math.abs(Math.sin(t * 11) * Math.sin(t * 6.3 + 1)) : 0; this.abre = suave(this.abre, alvo, 26, dt); this.aberta.visible = this.abre > .08; this.aberta.scale.y = Math.max(.08, this.abre); this.sorriso.visible = !this.aberta.visible;
    this.pisca -= dt; if (this.pisca < -.14) this.pisca = a === 'pisca' ? .7 : 1.8 + Math.random() * 3; const sono = a === 'dorme' ? 1 : a === 'cansado' && eu ? .3 : a === 'bebe' && eu ? .62 : 0; this.palp = suave(this.palp, this.pisca < 0 ? 1 : sono, this.pisca < 0 ? 40 : 14, dt);
    const dq = !eu && S.quem ? Math.sign(QUEM[S.quem].x - this.q.x) : 0; const tris = eu && (a === 'cansado' || a === 'aperto') ? 1 : 0, ergue = fala ? .1 + .1 * Math.sin(t * 3) : a === 'pula' && eu ? .16 : 0; for (const { pup, pal, sob, s, R } of this.olhos) { sob.rotation.z = suave(sob.rotation.z, s * (tris ? -.42 : -.1), 8, dt); sob.position.y = suave(sob.position.y, R * (1.24 + ergue - this.palp * .16), 10, dt); pal.rotation.x = -1.22 + (1 - this.palp) * 1.85; const longe = a === 'pisca'; pup.rotation.y = suave(pup.rotation.y, (longe ? -.35 : -dq * .5) + Math.sin(t * .7) * .06, 8, dt); pup.rotation.x = suave(pup.rotation.x, longe ? .22 : -.05, 8, dt); }
    const C = this.corpo, pulo = a === 'pula' && eu ? Math.abs(Math.sin(t * 6)) * Math.max(0, 1 - S.t / 1.3) * .45 : 0, est = a === 'estica' ? Math.sin(S.t * 3) : 0; C.position.y = pulo; C.scale.y = 1 + (fala ? Math.sin(t * 13) * .014 : Math.sin(t * 2) * .006) + est * .1; C.scale.x = 1 - est * .05; C.rotation.z = a === 'aperto' && eu ? Math.sin(t * 34) * .035 : a === 'estica' ? Math.sin(S.t * 1.5) * .06 : fala ? Math.sin(t * 4) * .018 : 0; C.rotation.x = a === 'bebe' && eu ? .09 : 0;
    if (this.k === 't') { const dentro = a === 'corre'; this.z = suave(this.z, dentro ? -7.6 : 0, dentro ? 2.4 : 2.8, dt); this.g.position.z = this.z; }
  }
}
export class Palco {
  constructor(jogo) {
    const cn = this.cena = new THREE.Scene(); cn.background = new THREE.Color(0xf7d9a0); cn.environment = jogo.cena.environment; cn.environmentIntensity = .55; this.cam = new THREE.PerspectiveCamera(34, 1, .5, 90); this.S = { quem: 'c', ato: '', falando: 0, t: 0 }; this.zoom = 0; this.pos = null; this.desv = [0, 0]; this.alvoD = [0, 0];
    const M = new Massa(), P = (...a) => M.poe(...a), Z = -4.6; // parede com porta à direita
    P('caixa', 0, -.3, 6, 40, .3, 30, 0x8b8f96, { luz: .05 }); for (let i = -9; i <= 9; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2) P('caixa', i * 1.6, 0, Z + 1 + j * 1.6, 1.58, .012, 1.58, 0xf3ead2, { luz: 0 });
    P('caixa', -8.4, 0, Z, 22.6, 13, .4, 0xf2e2bd, { luz: .08 }); P('caixa', 12.4, 0, Z, 10, 13, .4, 0xf2e2bd, { luz: .08 }); P('caixa', 5.2, 3.3, Z, 4.6, 9.7, .4, 0xf2e2bd, { luz: .08 }); P('caixa', -8.4, 0, Z + .05, 22.6, .9, .42, 0x0b6b4b, { luz: .05 }); P('caixa', 12.4, 0, Z + .05, 10, .9, .42, 0x0b6b4b, { luz: .05 }); P('caixa', -8.4, .9, Z + .06, 22.6, .14, .42, 0xffc629, { luz: 0 }); P('caixa', 12.4, .9, Z + .06, 10, .14, .42, 0xffc629, { luz: 0 });
    // banheiro: corredor azulejado atrás da porta
    P('caixa', 5.2, 0, Z - 6, 5, 3.4, .2, 0x9fd4e4, { luz: .1 }); for (const s of [-1, 1]) { P('caixa', 5.2 + s * 2.35, 0, Z - 3, .2, 3.4, 6, 0xbfe6f0, { luz: .1 }); P('caixa', 5.2 + s * 2.3, 0, Z + .16, .2, 3.3, .3, 0x12324a); } P('caixa', 5.2, 3.3, Z + .16, 4.8, .22, .3, 0x12324a);
    // bebedouro com garrafão, ao lado do Sagui
    const bx = -7.1; P('caixa', bx, 0, -2.6, 1.1, 1.7, 1, 0xfbfdff); P('caixa', bx, .95, -2.08, .7, .5, .08, 0x12324a); P('cil', bx - .18, 1.2, -1.98, .05, .16, .05, 0x2f86ff); P('cil', bx + .18, 1.2, -1.98, .05, .16, .05, 0x2f86ff); P('cil', bx, 1.7, -2.6, .22, .2, .22, 0xd7e6ee);
    // copo com canudo na frente do Sagui; pneus e caixa de ferramentas
    for (const [x, n] of [[9.4, 4], [8.1, 2]]) for (let i = 0; i < n; i++) { P('cil', x, i * .42, -2.6, .62, .4, .62, 0x1d1e23); P('cil', x, i * .42 + .39, -2.6, .3, .03, .3, 0xffc629); }
    const mats = { parede: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .75 }) }; cn.add(M.malhas(mats));
    const agua = new THREE.Mesh(new THREE.CapsuleGeometry(.44, .55, 8, 24), new THREE.MeshStandardMaterial({ color: 0x59b8f0, roughness: .06, transparent: true, opacity: .72 })); agua.position.set(bx, 2.45, -2.6); cn.add(agua); this.bolhas = Array.from({ length: 7 }, (_, i) => { const b = new THREE.Mesh(new THREE.SphereGeometry(.05 + i % 3 * .02, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff })); b.position.set(bx + Math.sin(i * 2.4) * .22, 2.1, -2.15); b.userData.f = i / 7; cn.add(b); return b; });
    this.copo = new THREE.Group(); const cp = new THREE.Mesh(new THREE.CylinderGeometry(.3, .24, .7, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0xe6f6ff, transparent: true, opacity: .4, side: THREE.DoubleSide, roughness: .05 })); this.nivel = new THREE.Mesh(new THREE.CylinderGeometry(.28, .23, .6, 24), mt(0x3aa5ec, { roughness: .1 })); this.nivel.geometry.translate(0, .3, 0); this.nivel.position.y = -.34; const can = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, 1.1, 10), mt(0xff4f6a)); can.position.set(0, .3, -.12); can.rotation.z = -.55; this.copo.add(cp, this.nivel, can); this.copo.position.set(-5.35, .36, 2.75); cn.add(this.copo);
    // relógio de parede, janela para longe e placas
    const mostra = letreiro(512, 512, (g) => { g.fillStyle = '#fffdf4'; g.fillRect(0, 0, 512, 512); g.translate(256, 256); g.fillStyle = '#ffc629'; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 214, -Math.PI / 2, Math.PI / 6); g.fill(); g.fillStyle = '#12324a'; g.font = '700 62px Barlow,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6; g.fillText(i, Math.sin(a) * 178, -Math.cos(a) * 178 + 4); } });
    const rel = new THREE.Group(); rel.position.set(-1.15, 4.6, Z + .34); const aro = new THREE.Mesh(new THREE.TorusGeometry(1.12, .13, 14, 48), mt(0x12324a)); rel.add(new THREE.Mesh(new THREE.CircleGeometry(1.1, 48), mostra), aro); const pont = (l, w, c) => { const p = new THREE.Mesh(new THREE.BoxGeometry(w, l, .05).translate(0, l / 2 - .08, 0), mt(c)); p.position.z = .08; rel.add(p); return p; }; this.pm = pont(.86, .08, 0xb9472b); this.ph = pont(.56, .11, 0x12324a); cn.add(rel);
    const jan = letreiro(640, 512, (g, w, h) => { const c = g.createLinearGradient(0, 0, 0, h); c.addColorStop(0, '#6fbfe6'); c.addColorStop(1, '#e8f6f2'); g.fillStyle = c; g.fillRect(0, 0, w, h); g.fillStyle = '#fff6c8'; g.beginPath(); g.arc(490, 110, 46, 0, 7); g.fill(); for (const [cor, y, a, f] of [['#9cc7c0', 300, 46, 80], ['#5fa57e', 350, 40, 60], ['#3b8a55', 420, 26, 45]]) { g.fillStyle = cor; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 8) g.lineTo(x, y - Math.sin(x / f) * a - Math.sin(x / f * 2.3) * a * .3); g.lineTo(w, h); g.fill(); } });
    const jw = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 2.1), jan); jw.position.set(2.15, 4.55, Z + .24); cn.add(jw); const cx = new Massa(); for (const s of [-1, 1]) { cx.poe('caixa', 2.15 + s * 1.38, 3.42, Z + .3, .14, 2.26, .18, 0xffffff); cx.poe('caixa', 2.15, s < 0 ? 3.4 : 5.58, Z + .3, 2.9, .14, .18, 0xffffff); } cx.poe('caixa', 2.15, 3.5, Z + .29, .08, 2.1, .1, 0xffffff); cn.add(cx.malhas(mats));
    const placa = (txt, x, y, w, h, f, c) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), letreiro(640, Math.round(640 * h / w), (g, W, H) => { g.fillStyle = f; g.fillRect(0, 0, W, H); g.lineWidth = 12; g.strokeStyle = c; g.strokeRect(14, 14, W - 28, H - 28); g.fillStyle = c; g.font = `${H * .44}px Shrikhand,Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, W / 2, H * .56, W - 70); })); p.position.set(x, y, Z + .36); cn.add(p); }; placa('Banheiro', 5.2, 4.05, 2.7, .72, '#12324a', '#ffffff'); placa('Água fresca', -7.1, 4.3, 2.7, .72, '#1f6fb0', '#ffffff');
    this.atores = ['c', 's', 't'].map((k) => { const a = new Ator(k); cn.add(a.g); return a; });
    const sol = this.sol = new THREE.DirectionalLight(0xfff2dc, 2.6); sol.position.set(-6, 13, 13); sol.castShadow = true; Object.assign(sol.shadow.camera, { left: -13, right: 13, top: 11, bottom: -9, near: 2, far: 40 }); sol.shadow.mapSize.set(1536, 1536); sol.shadow.normalBias = .04; cn.add(sol, new THREE.HemisphereLight(0xeaf3ff, 0xd0b88c, 1.5));
  }
  quadro(dt, r3) {
    dt = Math.min(dt, .1); const S = this.S; S.t += dt; for (const a of this.atores) a.quadro(dt, S);
    const gira = S.ato === 'relogio'; this.hm = (this.hm ?? 0) + dt * (gira ? 1.9 : .05); this.pm.rotation.z = -this.hm; this.ph.rotation.z = -this.hm / 12; const bebe = S.ato === 'bebe'; for (const b of this.bolhas) { b.userData.f = (b.userData.f + dt * (bebe ? .9 : .25)) % 1; b.position.y = 2 + b.userData.f * .85; b.visible = b.userData.f < .95; } this.nivel.scale.y = suave(this.nivel.scale.y, bebe ? Math.max(.1, 1 - S.t * .28) : 1, 6, dt);
    const c = this.cam, w = innerWidth, h = innerHeight, pe = w < h, q = QUEM[S.quem], todos = !q || S.ato === 'estica' || S.ato === 'dorme' || S.ato === 'corre' && !pe, noRel = gira || S.ato === 'pisca'; c.aspect = w / h; c.fov = pe ? 46 : 34;
    let x = q ? q.x : 0, y = 1.55, z = pe ? 13 : 12.5, ly = 1.35; if (todos) { x = 0; z = pe ? 23 : 17.5; ly = 1.7; y = 3; } else if (S.ato === 'corre') { x = 4.6; z = 14; ly = 1.7; y = 2.3; } else if (noRel) { x *= .55; z = pe ? 16 : 15; ly = 2.5; y = 2; } else if (S.ato === 'bebe') { x = -5.2; z = pe ? 14 : 12.5; ly = 1.6; }
    const al = [x + (pe ? .5 : 1), y, z, x, ly]; this.pos = this.pos ? this.pos.map((v, i) => suave(v, al[i], 3.2, dt)) : al; const p = this.pos; c.position.set(p[0], p[1], p[2]); c.lookAt(p[3], p[4], 0); this.desv = this.desv.map((v, i) => suave(v, this.alvoD[i], 5, dt)); c.setViewOffset(w, h, this.desv[0] * w, this.desv[1] * h, w, h); c.updateProjectionMatrix(); r3.render(this.cena, c);
  }
  solta() { for (const a of this.atores) a.m.userData.solta?.(); this.sol.shadow.map?.dispose(); this.cena.traverse((o) => { o.geometry?.dispose(); if (o.material && !Array.isArray(o.material)) { o.material.map?.dispose(); o.material.dispose(); } }); this.cena.environment = null; }
}

// ---- vídeo de abertura: arquivo à parte, buscado com antecedência; sem internet a conversa começa direto ----
const VIDEO = { url: 'pausa-1.mp4', fala: 'Ei, piloto! Já são vinte minutos de corrida. Hora do pit stop: beba água, vá ao banheiro e estique as pernas!' }; let pronto = '', buscando = false;
export function busca() { if (pronto || buscando || !location.protocol.startsWith('http')) return; buscando = true; fetch(VIDEO.url).then((r) => (r.ok && /video/.test(r.headers.get('content-type') || '') ? r.blob() : Promise.reject(0))).then((b) => { pronto = URL.createObjectURL(b); }).catch(() => { setTimeout(() => { buscando = false; }, 120000); }); }
function abertura() {
  const eu = ++sessao; D.abre('parada cinema', `<section class="filme"><video playsinline webkit-playsinline preload="auto" src="${pronto}"></video><div class="fala"><p class="dito">${VIDEO.fala}</p><footer><button class="fraco" data-parada="pula">Pular tudo</button><button class="principal" data-parada="segue" data-foco>Continuar</button></footer></div></section>`);
  const v = $('#tela video'), sai = () => { if (eu !== sessao) return; proxima(); }; v.muted = !D.comSom(); v.onended = sai; v.onerror = sai; som.dorme(true); const p = v.play(); if (p) p.catch(() => { if (eu !== sessao) return; v.muted = true; v.play().catch(sai); }); setTimeout(() => { if (eu === sessao && !v.currentTime) sai(); }, 5000);
}
// ---- a sessão: conversa, depois um minuto de pausa de verdade ----
let D = null, sessao = 0, linha = 0, roteiro = [], tipo = '', depois = null, ate = 0, soVer = false, relogioT = 0;
const $ = (q) => document.querySelector(q), IC = { agua: '<path d="M7 3h10l-1.4 18H8.4zM7.6 10h8.8"/>', banho: '<path d="M6 3v9h12M6 12c0 4 2.500 6 6 6s6-2 6-6M9 18v3h6v-3"/>', longe: '<path d="M2 12s4-6.500 10-6.500S22 12 22 12s-4 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>' }, ic = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
export function abreParada(d, qualConversa, continua, ver = false) { // d: { abre, jogo, comSom }
  D = d; sessao++; tipo = qualConversa; depois = continua; soVer = ver; linha = -1; roteiro = CONVERSAS[tipo].map(([q, t, a]) => [q, t.replace('{hoje}', hojeFalado()), a]); const j = D.jogo(); j.palco?.solta(); j.palco = new Palco(j); document.querySelector('#hud').hidden = true; som.carro(-1); som.dorme(false);
  if (!ver) { T.desde = 0; T.n++; T.em = Date.now(); guarda(); } if (pronto && tipo !== 'chega') abertura(); else proxima();
}
function proxima() {
  const f = $('#tela video'); if (f) { f.pause(); f.onended = f.onerror = null; } som.dorme(false); voz.cala(); if (++linha >= roteiro.length) return pausa(); const eu = ++sessao, [q, t, a] = roteiro[linha], P = D.jogo().palco, S = P.S; Object.assign(S, { quem: q, ato: a, falando: 1, t: 0 }); P.alvoD = innerWidth < innerHeight ? [0, .17] : [0, innerHeight < 480 ? .2 : .13];
  D.abre('parada', `<section class="fala q-${q}"><p class="quem">${QUEM[q].nome}</p><p class="dito" aria-live="polite">${t}</p><footer><button class="fraco" data-parada="pula">Pular</button><i class="passos" aria-hidden="true">${roteiro.map((_, i) => `<b class="${i <= linha ? 'on' : ''}"></b>`).join('')}</i><button class="principal" data-parada="segue" data-foco>${linha === roteiro.length - 1 ? 'Minha vez' : 'Próxima'}</button></footer></section>`);
  const lendo = 1300 + t.length * 62; let acabou = false; const fim = (extra) => { if (acabou || eu !== sessao) return; acabou = true; S.falando = 0; setTimeout(() => { if (eu === sessao) proxima(); }, extra); };
  if (D.comSom() && voz.tem()) { voz.diz(t, QUEM[q], () => fim(650), () => setTimeout(() => fim(500), lendo)); setTimeout(() => fim(0), lendo * 2.6 + 4000); } else setTimeout(() => fim(500), lendo);
}
function pausa() {
  if (soVer) return acaba(); const eu = ++sessao, P = D.jogo().palco, chega = tipo === 'chega', j = innerWidth < innerHeight; Object.assign(P.S, { quem: '', ato: chega ? 'dorme' : '', falando: 0, t: 0 }); P.alvoD = j ? [0, .27] : [.22, 0]; ate = Date.now() + PAUSA * 1000;
  D.abre('parada descanso', `<section class="fala"><div class="cimo"><svg class="anel" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="43"/><circle class="vai" cx="50" cy="50" r="43" pathLength="100"/></svg><strong id="pConta">1:00</strong><div><h2>${chega ? 'Por hoje, chega' : 'Sua vez no box'}</h2><p>Hoje: ${hojeFalado()} de jogo. Pode demorar, nada se perde.</p></div></div><div class="tarefas">${[['agua', 'Beber água'], ['banho', 'Ir ao banheiro'], ['longe', 'Olhar para longe e esticar']].map(([k, n]) => `<button data-parada="feito" aria-pressed="false">${ic(k)}<span>${n}</span></button>`).join('')}</div><footer>${chega ? '<button class="fraco" data-parada="volta" id="pVolta" disabled>Jogar mais um pouco</button><button class="principal" data-parada="tchau" data-foco>Até amanhã</button>' : '<button class="principal" data-parada="volta" id="pVolta" disabled>Descansando</button>'}</footer></section>`);
  clearInterval(relogioT); const anda = () => { if (eu !== sessao || !$('#pConta')) return clearInterval(relogioT); const f = Math.max(0, Math.ceil((ate - Date.now()) / 1000)); $('#pConta').textContent = `${Math.floor(f / 60)}:${String(f % 60).padStart(2, '0')}`; $('.anel .vai').style.strokeDashoffset = 100 - (1 - f / PAUSA) * 100; if (!f) { clearInterval(relogioT); const b = $('#pVolta'); b.disabled = false; if (!chega) b.textContent = 'Voltar ao jogo'; som.fx.certo(); } }; relogioT = setInterval(anda, 250); anda();
}
function acaba(tchau) { sessao++; clearInterval(relogioT); voz.cala(); const j = D.jogo(); j.palco?.solta(); j.palco = null; T.desde = 0; T.em = Date.now(); mexeu = Date.now(); guarda(); const f = depois; depois = null; tchau ? D.casa() : f(); }
export function clicaParada(d, b) {
  if (!d.parada) return false; if (d.parada === 'segue') proxima(); else if (d.parada === 'pula') { linha = 99; proxima(); } else if (d.parada === 'feito') { const v = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', v); if (v) som.fx.certo(); } else if (d.parada === 'volta') acaba(); else if (d.parada === 'tchau') acaba(true); return true;
}
