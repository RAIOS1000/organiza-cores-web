// Nível Passeio: sem disputa. O carro anda devagar, o guia mostra a cidade e a pessoa fotografa os monumentos.
import * as THREE from 'three';
import { Massa } from './massa.js';
import { MARCOS2 } from './marcos.js';
import { FASES } from './fases.js';
import { GRUPOS } from './minha.js';
import { NOMES } from './nomes.js';
import { lim, mist, difAng } from './pista.js';
import { usando } from './enfeites.js';
import * as som from './som.js';
import { SV } from './salvo.js';

export const ANDA = .62, PERTO = .4; // velocidade do passeio e ao lado de um monumento
const MAX = 6, COMUM = new Set(['canoa', 'barcoRegional', 'veleiro', 'jangada', 'mirante', 'coreto', 'barcoLago', 'trilhos']);
const ALTO = { torreRelogio: 17, palacio: 11, coreto: 8, teatro: 11, estacao: 13, trampolim: 9 }, LARGO = { torreRelogio: 9, palacio: 33, coreto: 10, teatro: 27, estacao: 42, trampolim: 12 }; // os seis de Goiânia, desenhados à parte
const FIG = { torreRelogio: 'torre' };

// ---- quais monumentos entram no roteiro ----
export function roteiro(f, p) {
  const vi = new Set(), l = []; for (const m of f.marcos) {
    if (vi.has(m.tipo) || m.tipo === 'terrenoVago' || m.tipo === 'relogioSol' || m.tipo === 'canoa') continue; const g = (f.minha ? FASES.flatMap((q) => q.figurinhas) : f.figurinhas).find((q) => !q.tesouro && (q.m === m.tipo || q.id === FIG[m.tipo])), nome = f.minha ? GRUPOS.flatMap((q) => q.l).find((q) => q[0] === m.tipo)?.[1] || NOMES[m.tipo] : g?.nome || NOMES[m.tipo]; if (!nome) continue;
    vi.add(m.tipo); const q = p.perto(m.x, m.z), c = p.em(q.s); l.push({ tipo: m.tipo, m, nome, t: g?.t || '', s: q.s, d: Math.hypot(m.x - c.x, m.z - c.z), peso: (g ? 0 : 2) + (COMUM.has(m.tipo) ? 3 : 0) });
  }
  const bons = l.filter((q) => !COMUM.has(q.tipo) || q.peso < 4), r = (bons.length > 2 ? bons : l).sort((a, b) => a.peso - b.peso).slice(0, f.minha ? 10 : bons.length > 2 ? MAX : 3).sort((a, b) => a.s - b.s), sabia = [...f.cartao]; for (const q of r) if (!q.t && !f.minha && sabia.length) { q.t = sabia.shift(); q.sabia = 1; } return r;
}

let figura = null; // câmera amarela que flutua no lugar da foto
function placa() {
  if (figura) return figura; const F = (cor, traco) => { const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = 128; g.fillStyle = cor; g.strokeStyle = '#fff'; g.lineWidth = 7; g.beginPath(); g.arc(64, 64, 57, 0, 7); g.fill(); g.stroke(); traco(g); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  const cam = (g) => { g.fillStyle = '#12324a'; g.beginPath(); g.roundRect(30, 46, 68, 46, 9); g.fill(); g.beginPath(); g.roundRect(50, 36, 28, 16, 5); g.fill(); g.fillStyle = '#ffc629'; g.beginPath(); g.arc(64, 69, 15, 0, 7); g.fill(); g.fillStyle = '#12324a'; g.beginPath(); g.arc(64, 69, 8, 0, 7); g.fill(); };
  const ok = (g) => { g.strokeStyle = '#fff'; g.lineWidth = 14; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(38, 66); g.lineTo(57, 85); g.lineTo(91, 45); g.stroke(); }; return figura = [F('#ffc629', cam), F('#2e9e5b', ok)];
}

export function comeca(j) { // chamado na largada
  const p = j.pista, L = p.L; if (j.rot?.f !== j.fase) j.rot = { f: j.fase, l: roteiro(j.fase, p) };
  if (!j.rot.g) { const g = j.rot.g = new THREE.Group(), T = placa(); for (const q of j.rot.l) { const c = p.em(q.s), ld = Math.sign((q.m.x - c.x) * Math.cos(c.h) + (q.m.z - c.z) * Math.sin(c.h)) || 1, a = p.ponto(q.s, ld * (p.meia + 1.6)), s = new THREE.Sprite(new THREE.SpriteMaterial({ map: T[0], depthWrite: false })); s.scale.setScalar(3.4); s.position.set(a.x, 6.4 + p.alt(a.x, a.z), a.z); q.y0 = s.position.y; q.lado = ld; q.pl = s; g.add(s); } j.cena.add(g); }
  j.rot.g.visible = true; for (const q of j.rot.l) { q.foto = ''; q.pl.material.map = placa()[0]; q.pl.scale.setScalar(3.4); }
  j.carros.forEach((c, i) => { if (c.eu) return; c.zera(p, L * (.1 + .15 * i), i % 2 ? 3 : -3); c.passeia = .38 + i * .02; }); // os outros carros estão espalhados pela cidade, também passeando
  return { l: j.rot.l, n: 0, olha: 0, acenos: 0, tA: 0, volta: 1 };
}
export function guarda(j) { if (j.rot?.g) j.rot.g.visible = false; }

const adiante = (q, c, L) => { let d = (q.s - c.s) % L; if (d > L / 2) d -= L; if (d < -L / 2) d += L; return d; };
export function passo(j, dt) {
  const T = j.tur, c = j.eu, L = j.pista.L; T.tA -= dt; let alvo = null, m = 1e9;
  for (const q of T.l) { q.pl.position.y = q.y0 + Math.sin(j.t * 2.4 + q.s) * .35; if (q.foto) continue; const d = adiante(q, c, L); if (d < 46 && d > -16 && Math.abs(d) < m) { m = Math.abs(d); alvo = q; } }
  if (alvo && T.alvo !== alvo) som.fx.pista(.9); T.alvo = alvo; T.olha = mist(T.olha, alvo ? 1 : 0, 1 - Math.exp(-dt * 2.2)); c.anda = mist(c.anda ?? ANDA, alvo ? PERTO : ANDA, 1 - Math.exp(-dt * 2.5)); j.ui.foto(alvo);
  const v = Math.floor(c.prog / L) + 1; if (v > T.volta) { T.volta = v; som.fx.torcida(1.2); }
  const falta = T.l.length - T.n; j.ui.placa(alvo ? `${lado(c, alvo)}: ${alvo.nome}` : j.t < 8 ? (T.l.length ? 'Sem pressa e sem disputa. Procure as câmeras amarelas e fotografe a cidade.' : 'Sem pressa e sem disputa. Construa monumentos para ter o que fotografar.') : j.t > 9 && j.t < 16 ? 'Buzine para o público: eles acenam de volta.' : T.volta > 1 && !j.pegouTes && c.prog % L < 130 ? `Tesouro escondido. ${j.fase.dicaTesouro}` : T.volta > 2 && falta ? `Falta${falta > 1 ? 'm' : ''} ${falta} ${falta > 1 ? 'fotos' : 'foto'}. Para terminar antes, toque na pausa.` : '');
  if (j.tecla.foto) { j.tecla.foto = 0; if (alvo) j.ui.clique(); }
  if (!T.l.length && T.volta > 2) j.chegou(c);
}
const lado = (c, q) => { const d = difAng(Math.atan2(q.m.x - c.x, -(q.m.z - c.z)), c.h); return Math.abs(d) < .3 ? 'Em frente' : d > 0 ? 'À direita' : 'À esquerda'; };
export function vira(j, cam, look) { // a câmera olha um pouco para o monumento, sem tirar a pista da tela
  const T = j.tur; if (!T || T.olha < .01 || j.eu.fim) return look; const q = T.alvo || T.ant; if (T.alvo) T.ant = T.alvo; if (!q) return look; const dx = look[0] - cam[0], dz = look[1] - cam[1], a = Math.atan2(dx, -dz), r = Math.hypot(dx, dz), b = a + lim(difAng(Math.atan2(q.m.x - cam[0], -(q.m.z - cam[1])), a), -.34, .34) * T.olha * (j.pe ? .6 : 1); return [cam[0] + Math.sin(b) * r, cam[1] - Math.cos(b) * r];
}

// ---- a foto: um retrato de verdade da cena, com o carro da pessoa na frente ----
const altos = new Map();
function altura(t) { if (ALTO[t]) return ALTO[t]; if (!altos.has(t)) { let h = 12; try { const m = new Massa(); MARCOS2[t].faz(m, {}); const g = m.geo(); g.computeBoundingBox(); h = Math.max(2.5, g.boundingBox.max.y); g.dispose(); } catch (e) {} altos.set(t, h); } return altos.get(t); }
// de onde fotografar: do outro lado da rua; se houver algo na frente, anda um pouco pela pista
function lugar(p, q, alto, f) {
  const m = q.m; if (q.d < p.meia) { const T = p.em(q.s), ux = Math.sin(T.h), uz = -Math.cos(T.h), n = 12 + alto * 1.2; return { T: { x: T.x - ux * n, z: T.z - uz * n }, ux, uz, C: { x: T.x - ux * (n + 8), z: T.z - uz * (n + 8) } }; } // portais em cima da pista
  const outros = f.marcos.filter((o) => o !== m && MARCOS2[o.tipo]?.base[0] < 60 || o !== m && LARGO[o.tipo]).map((o) => ({ x: o.x, z: o.z, r: (LARGO[o.tipo] || Math.max(...MARCOS2[o.tipo].base)) * .5 * (o.esc || 1) })), coisas = [...outros, ...[-1, 1].map((l) => ({ ...p.ponto(f.portico.s + 1, l * (p.meia + 2)), r: 3 })), ...p.solidos.filter((o) => Math.hypot(o.x - m.x, o.z - m.z) > (o.r || 0) + 9)]; let melhor = null;
  for (const ds of [0, -8, 8, -16, 16, -25, 25]) for (const rec of [p.meia + 1.5, p.meia - 1.5]) {
    const T = p.em(q.s + ds), d = Math.hypot(m.x - T.x, m.z - T.z) || 1, ux = (m.x - T.x) / d, uz = (m.z - T.z) / d, C = { x: T.x - ux * rec, z: T.z - uz * rec }; let nota = Math.abs(ds) * .08 + (rec < p.meia ? .5 : 0);
    for (const o of coisas) { const vx = o.x - C.x, vz = o.z - C.z, t = vx * ux + vz * uz, l = Math.abs(vx * -uz + vz * ux), r = o.r || .5; if (Math.hypot(vx, vz) < r + 1) nota += 20; else if (t > 0 && t < d + rec - 6 && l < r + .4) nota += 1.2 + r / Math.max(4, t) * 8; }
    if (!melhor || nota < melhor.nota) melhor = { nota, T, ux, uz, C };
  }
  return melhor;
}
export function fotografa(j, q) {
  const p = j.pista, m = q.m, e = m.esc || 1, larg = (LARGO[q.tipo] || MARCOS2[q.tipo].base[0]) * e, alto = altura(q.tipo) * e, { T, ux, uz, C } = lugar(p, q, alto, j.fase), rx = -uz, rz = ux;
  const A = (x, z) => p.alt(x, z); C.y = Math.max(A(C.x, C.z), A(T.x, T.z)) + 3.1; const D = Math.hypot(m.x - C.x, m.z - C.z), base = A(m.x, m.z);
  const topo = Math.atan2(base + alto - C.y, D), pe = Math.atan2(A(T.x, T.z) - C.y, 7.4), W = 640, H = 480, asp = W / H; let fv = lim((topo - pe) * 1.12, .62, 1.55); fv = lim(Math.max(fv, 2 * Math.atan(Math.tan(Math.atan2(larg / 2, Math.max(8, D - larg * .2)) * 1.05) / asp)), .62, 1.55);
  const cam = new THREE.PerspectiveCamera(fv * 57.2958, asp, .5, 900), mira = (topo + pe) / 2; cam.position.set(C.x, C.y, C.z); cam.lookAt(C.x + ux * 50, C.y + Math.tan(mira) * 50, C.z + uz * 50);
  const c = j.eu, g = c.m, vis = [], some = (o) => { if (o && o.visible) { o.visible = false; vis.push(o); } }, larguraVista = Math.tan(fv / 2) * asp * 9.5, lx = -Math.min(larguraVista * .55, 5.2), X = C.x + ux * 9.5 + rx * lx, Z = C.z + uz * 9.5 + rz * lx, ant = [g.position.clone(), g.rotation.clone()];
  g.position.set(X, .13 + A(X, Z), Z); g.rotation.set(0, -(Math.atan2(-ux, uz) + .75), 0); some(j.rot.g); some(j.mPt); for (const k of j.carros) if (!k.eu && Math.hypot(k.x - C.x, k.z - C.z) < 40) some(k.m); for (const o of j.moveis) if (Math.hypot(o.x - C.x, o.z - C.z) < 16) some(o.m); for (const o of j.especiais) some(o.m); some(j.mItens); some(j.mItens.sombra); for (const o of j.caixas) if (Math.hypot(o.x - C.x, o.z - C.z) < 14) some(o.m); if (Math.hypot(j.tes.position.x - C.x, j.tes.position.z - C.z) < 60) some(j.tes);
  const r = j.r3, k = Math.min(1, r.domElement.width / W, r.domElement.height / H), w = W * k | 0, h = H * k | 0, pr = r.getPixelRatio(), fog = j.cena.fog, fa = [fog.near, fog.far]; fog.near = Math.max(fog.near, D * .9); fog.far = Math.max(fog.far, D * 3.2); j.mundo.ceu.position.copy(cam.position);
  r.setViewport(0, 0, w / pr, h / pr); r.setScissor(0, 0, w / pr, h / pr); r.setScissorTest(true); r.render(j.cena, cam); const o = document.createElement('canvas'); o.width = w; o.height = h; o.getContext('2d').drawImage(r.domElement, 0, r.domElement.height - h, w, h, 0, 0, w, h);
  r.setScissorTest(false); r.setViewport(0, 0, innerWidth, innerHeight); [fog.near, fog.far] = fa; for (const v of vis) v.visible = true; g.position.copy(ant[0]); g.rotation.copy(ant[1]); j.mundo.ceu.position.copy(j.cam.position); r.render(j.cena, j.cam); return o.toDataURL('image/jpeg', .88);
}
export function bateFoto(j) { const T = j.tur, q = T?.alvo; if (!q || q.foto) return null; q.foto = fotografa(j, q); T.n++; T.alvo = null; q.pl.material.map = placa()[1]; q.pl.scale.setScalar(2.4); return q; }

export function acena(j) { // buzinar perto do público: corações, festa e uma moeda
  const T = j.tur, c = j.eu; if (!T || c.fim || T.tA > 0) return; T.tA = 2.5; const l = j.gente.filter((g) => (g.x - c.x) ** 2 + (g.z - c.z) ** 2 < 900); for (const g of l.slice(0, 14)) j.solta(g.x, 2.4, g.z, 0, 1.6 + Math.random(), 0, .3, 1.5, 0xff5a8a, 0, 0, 5);
  if (l.length > 2) { som.fx.torcida(1); if (T.acenos < 10) { T.acenos++; c.moedas++; j.ui.pegou(c.moedas); } } const k = j.carros.find((q) => !q.eu && Math.hypot(q.x - c.x, q.z - c.z) < 34); if (k) setTimeout(() => { if (j.tur === T && !j.pausado) som.fx.buzina(['fonfom', 'carreta'][k.nome.length % 2]); }, 500);
}
export const buzina = () => { const b = usando('buzina'); return b === 'nenhuma' ? 'fonfom' : b; };
export const jaTem = (f, q) => SV.postais.includes(`${f.id}:${q.tipo}`);
export const temPostal = (f) => SV.postais.some((q) => q.startsWith(f.id + ':'));
