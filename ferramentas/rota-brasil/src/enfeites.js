// Enfeites comprados com moedas de prata: rastro do turbo, festa da vitória e buzina. Não mudam o desempenho do carro.
import { SV, salva } from './salvo.js';
const I = (id, nome, preco) => ({ id, nome, preco });
export const ENFEITES = [
  { id: 'rastro', nome: 'Rastro', d: 'Aparece atrás do carro no turbo e no nitro.', itens: [I('nenhum', 'Só o fogo', 0), I('petalas', 'Pétalas', 250), I('bolhas', 'Bolhas', 300), I('neve', 'Flocos de neve', 300), I('estrelas', 'Estrelas', 400), I('coracoes', 'Corações', 400), I('arcoiris', 'Arco-íris', 800)] },
  { id: 'festa', nome: 'Festa da vitória', d: 'Acontece quando você cruza a chegada no pódio.', itens: [I('confete', 'Confete', 0), I('petalas', 'Chuva de pétalas', 300), I('baloes', 'Balões', 400), I('coracoes', 'Corações', 400), I('estrelas', 'Chuva de estrelas', 600), I('fogos', 'Fogos de artifício', 900)] },
  { id: 'buzina', nome: 'Buzina', d: 'Toca na largada, na chegada e no botão de buzina da corrida.', itens: [I('nenhuma', 'Sem buzina', 0), I('fonfom', 'Fom-fom', 100), I('carreta', 'Carreta', 200), I('navio', 'Navio', 250), I('trem', 'Trem', 300), I('pato', 'Patinho', 300), I('melodia', 'Musical', 500)] },
];
export const lista = (g) => ENFEITES.find((q) => q.id === g)?.itens || [], enfeite = (g, id) => lista(g).find((q) => q.id === id);
export const temEnfeite = (g, id) => { const q = enfeite(g, id); return !!q && (!q.preco || SV.prata.includes(g + ':' + id)); };
export const usando = (g) => (temEnfeite(g, SV.enfeite[g]) ? SV.enfeite[g] : lista(g)[0].id);
export function usa(g, id) { if (!temEnfeite(g, id)) return; SV.enfeite[g] = id; salva(); }
export function compra(g, id) { const q = enfeite(g, id); if (!q || temEnfeite(g, id) || SV.moedas < q.preco) return false; SV.moedas -= q.preco; SV.prata.push(g + ':' + id); usa(g, id); return true; }

const R = (a = 1) => (Math.random() - .5) * 2 * a, um = (l) => l[Math.random() * l.length | 0];
const ROSA = [0xf49ac0, 0xfbc4d8, 0xffffff, 0xf07aa8], ESTRELA = [0xffc629, 0xffe08c, 0xff9f43], CORACAO = [0xf0386b, 0xff7aa2, 0xe0245a], BALAO = [0xe8382f, 0xffc629, 0x2f8fe0, 0x2ea85a, 0xf07ab0, 0x9a5ad0], ARCO = [0xe83a34, 0xf58a26, 0xf8d030, 0x3cae58, 0x2f86e0, 0x8a4fd0];
// tipos de partícula: 2 pedacinho, 4 estrela, 5 coração, 6 balão, 7 bolha, 8 traço liso
export function rastro(j, id, x, z, fx, fz, vx = 0, vz = 0) { // chamado a cada quadro enquanto o turbo empurra
  const p = (s) => [x - fz * s, z + fx * s], q = .3;
  if (id === 'arcoiris') { ARCO.forEach((c, i) => { const [a, b] = p((i - 2.5) * .34); for (const w of [0, .5]) j.solta(a - vx * w / 60, .55, b - vz * w / 60, 0, .25, 0, .36, .75, c, 0, 0, 8); }); return; }
  if (Math.random() > .75) return; const [a, b] = p(R(1)), v = [vx * q + R(2.4), 1.4 + Math.random() * 2.6, vz * q + R(2.4)];
  if (id === 'petalas') j.solta(a, .6, b, ...v, .3, 1.3, um(ROSA), 1.6, 0, 2); else if (id === 'neve') j.solta(a, .8, b, ...v, .34, 1.4, um([0xffffff, 0xdcefff, 0xb8dcff]), 1.2, 0, 4);
  else if (id === 'bolhas') j.solta(a, .5, b, v[0], 1.6 + Math.random(), v[2], .4 + Math.random() * .4, 1.5, um([0x8fd8ff, 0xb8f0ff, 0xd8c8ff]), 0, 0, 7); else if (id === 'estrelas') j.solta(a, .6, b, ...v, .52, 1.1, um(ESTRELA), 1.4, 0, 4); else if (id === 'coracoes') j.solta(a, .6, b, ...v, .5, 1.2, um(CORACAO), .8, 0, 5);
}
export function festa(j, f, dt) { // f: { id, q, t, raio }. Em volta de um carro, acompanha a corrida e fica na frente da câmera
  f.t -= dt; f.prox = (f.prox || 0) - dt; const q = f.q, carro = q.vel > 1, k = f.raio || (carro ? 7 : 11), c = j.cam.position, d = Math.hypot(q.x - c.x, q.z - c.z) || 1, dx = (q.x - c.x) / d, dz = (q.z - c.z) / d, V = carro ? .96 : 0, vx = (q.vx || 0) * V, vz = (q.vz || 0) * V, fr = carro ? 5 : 0;
  const x = q.x + dx * fr, z = q.z + dz * fr, sol = (X, Y, Z, a, b, e, ...r) => j.solta(X, Y, Z, a + vx, b, e + vz, ...r), topo = f.raio ? 4 : carro ? 7 : 16;
  if (f.id === 'fogos') { if (f.prox > 0) return; f.prox = .3; const P = f.raio ? 0 : carro ? 11 : 4, X = x + dx * P + R(k * 1.3), Z = z + dz * P + R(k * 1.3), Y = f.raio ? 3 + Math.random() * 1.5 : carro ? 3.5 + Math.random() * 4.5 : 13 + Math.random() * 9, v = f.raio ? 4 : carro ? 6 : 10, T = f.raio ? .3 : carro ? .5 : .85, a = um(BALAO), b = um([0xffffff, 0xffe08c, a]); for (let i = 0; i < 40; i++) { const t = i * 2.4, h = 1 - 2 * (i + .5) / 40, s = Math.sqrt(1 - h * h); sol(X, Y, Z, Math.cos(t) * s * v, h * v + 1.5, Math.sin(t) * s * v, i % 3 ? T * .7 : T, 1.2, i % 3 ? a : b, 5, 0, i % 3 ? 2 : 4); } return; }
  if (f.prox > 0) return; f.prox = .03; const X = x + R(k), Z = z + R(k);
  if (f.id === 'petalas') for (let i = 0; i < 2; i++) sol(X + R(2), topo * (.5 + Math.random() * .6), Z + R(2), R(2), -1, R(2), .36, 2.6, um(ROSA), .9, 0, 2);
  else if (f.id === 'estrelas') sol(X, topo * (.6 + Math.random() * .5), Z, R(1), -1.5, R(1), .75, 1.9, um(ESTRELA), 1.6, 0, 4);
  else if (f.id === 'coracoes') sol(X, .6 + Math.random() * 2, Z, R(1), 2.5 + Math.random() * 2, R(1), .75, 2.4, um(CORACAO), 0, 0, 5);
  else if (f.id === 'baloes') { f.prox = .08; sol(X, .6, Z, R(.8), 2.6 + Math.random() * 1.6, R(.8), 1.2, 3, um(BALAO), 0, 0, 6); }
}
