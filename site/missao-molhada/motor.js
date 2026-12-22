// As regras do jogo, sem tela: dá para rodar partidas inteiras em teste. L x H é o tamanho da área; o topo é y=0.
(function (G) {
'use strict';
const { FASES, MINUTO, ESTRELAS } = G.Fases, L = 390, rnd = (a, b) => a + Math.random() * (b - a), sorte = l => l[Math.floor(Math.random() * l.length)];
const VEL = 235, TANQUE = { toque: 8, segura: 45, volta: 36, acerto: 4 }, MEGA = 24, MEGAT = 4.5;
const PONTOS = { agua: 10, grande: 40, peixe: 30, relogio: 20, bomba: 25, gelo: 20, balde: 30, fogo: 15 }, RAIO = { agua: 31, grande: 47, peixe: 29, relogio: 31, bomba: 33, gelo: 32, pimenta: 33, balde: 34, fogo: 24 }, GOTAS = { agua: 1, grande: 3, peixe: 1, relogio: 1, bomba: 2, gelo: 1, balde: 2 };
let J = null, aviso = () => {};
const diz = (q, a, b, c) => aviso(q, a, b, c);
function peso(k) { let s = 0; for (const q in k) s += k[q]; let r = Math.random() * s; for (const q in k) if ((r -= k[q]) < 0) return q; return 'agua'; }

function novo(o) { // {fase} ou {minuto:true}; H altura; base folga de baixo
  const F = o.minuto ? MINUTO(0) : FASES[o.fase], n = F.g.length, ajuda = o.ajuda || 0;
  J = { F, fase: o.fase, minuto: !!o.minuto, H: o.H, base: o.base || 0, topo: o.topo || 60, t: 0, total: F.t * (1 + ajuda * .15), resta: 0, baloes: [], quedas: [], fila: [], leva: .4, agua: 1, solto: 9, seco: false, combo: 0, comboT: 0, maior: 0, mega: 0, megaT: 0, gelo: 0, pontos: 0, estourados: 0, toques: 0, fogoT: F.fogo || 0, dedo: null, fim: null, fimT: 0, cor: 0, refrescados: 0, chefe: null, forma: 0, ajuda };
  J.resta = J.total; J.chao = J.H - 116 - J.base;
  J.turma = F.g.map((tipo, i) => ({ tipo, x: n === 1 ? 195 : 195 + (i - (n - 1) / 2) * (n === 2 ? 170 : n === 3 ? 124 : 94), x0: 0, cheio: 0, n: o.minuto ? 5 : F.n, feliz: false, pulo: 0, susto: 0, q: 1, vindo: 0 }));
  for (const a of J.turma) a.x0 = a.x;
  if (F.chefe) { const h = F.chefe.hp * (1 - ajuda * .12); J.chefe = { x: 195, y: -120, r: 58, hp: h, max: h, est: 'entra', tt: 1.5, pisca: 0, golpe: 0, vira: 0, furia: 0, alvo: 0 }; }
  return J;
}
function balao(k, x, y, vx, vy, o) { const b = Object.assign({ k, x, y, vx, vy, r: RAIO[k], hp: k === 'grande' ? 3 : k === 'balde' ? 2 : 1, cor: J.cor++, t: rnd(0, 6), amp: 0, f: 0, treme: 0, id: J.cor, px: 0, fora: false }, o); J.baloes.push(b); return b; }
function lanca() {
  const F = J.minuto ? MINUTO(J.t) : J.F, v = VEL * F.v * (J.H / 844) * rnd(.94, 1.08), n = Math.round(rnd(F.q[0], F.q[1])), baixo = J.H + 40, forma = F.f[J.forma++ % F.f.length], cor = J.cor;
  // de vez em quando a leva passa bem em cima de quem ainda está torrando
  const quentes = J.turma.filter(a => !a.feliz), alvo = quentes.length && Math.random() < .5 ? sorte(quentes).x : rnd(70, 320), em = (d, k, x, y, vx, vy, o) => J.fila.push({ d, k, x: Math.max(34, Math.min(356, x)), y, vx, vy, o });
  const tipo = i => { if (J.F.novo && !J.mostrou && J.forma > 2) { J.mostrou = true; return J.F.novo; } const k = peso(F.k); return k === 'peixe' && forma !== 'onda' && forma !== 'solto' ? 'agua' : k; };
  const mesmaCor = { cor };
  if (forma === 'linha') { const p = Math.min(78, 300 / Math.max(1, n - 1)), x0 = Math.max(44, Math.min(346 - p * (n - 1), alvo - p * (n - 1) / 2)); for (let i = 0; i < n; i++) em(0, tipo(), x0 + i * p, baixo, 0, -v, mesmaCor); }
  else if (forma === 'escada') { const s = Math.random() < .5 ? 1 : -1; for (let i = 0; i < n; i++) em(i * .16, tipo(), 195 + s * (i - (n - 1) / 2) * 74, baixo, 0, -v, mesmaCor); }
  else if (forma === 'v') for (let i = 0; i < n; i++) em(Math.abs(i - (n - 1) / 2) * .17, tipo(), Math.max(120, Math.min(270, alvo)) + (i - (n - 1) / 2) * 62, baixo, 0, -v, mesmaCor);
  else if (forma === 'coluna') for (let i = 0; i < n; i++) em(i * .24, tipo(), alvo, baixo, 0, -v, mesmaCor);
  else if (forma === 'cacho') for (let i = 0; i < n; i++) { const a = i * 2.4; em(0, i === 0 && F.k.bomba ? 'bomba' : tipo(), Math.max(95, Math.min(295, alvo)) + Math.cos(a) * (i ? 62 : 0), baixo + 60 + Math.sin(a) * (i ? 62 : 0), 0, -v, i ? mesmaCor : null); }
  else if (forma === 'onda') for (let i = 0; i < n; i++) em(i * .2, tipo(), 195, baixo, 0, -v * .95, { amp: 115, f: 2.4, base: 195, t: 0, cor });
  else if (forma === 'lado') { const s = Math.random() < .5 ? 1 : -1, y = rnd(J.H * .42, J.H * .56); for (let i = 0; i < n; i++) J.fila.push({ d: i * .22, k: tipo(), x: s > 0 ? -40 : 430, y: y + (i % 2) * 40, vx: s * v * .72, vy: -v * .42, o: mesmaCor }); }
  else if (forma === 'chuva') { const ini = alvo; for (let i = 0; i < n; i++) em(i * .18, tipo(), i ? rnd(44, 346) : ini, -40, 0, v * .78, {}); }
  else for (let i = 0; i < n; i++) { const k = tipo(); em(i * rnd(.14, .3), k, i ? rnd(44, 346) : alvo, baixo, k === 'peixe' ? 0 : rnd(-14, 14), -v * rnd(.85, 1.1), { amp: k === 'peixe' ? 0 : 9, f: 2.2 }); }
}
function fogo(x, y, alvo, v) { const T = Math.max(.4, (J.chao - 40 - y) / v); balao('fogo', x, y, (alvo - x) / T, v, { t: 0 }); }

// ---------- acertos
function soma(b, x) { J.combo++; J.maior = Math.max(J.maior, J.combo); J.comboT = 1.6; const m = Math.min(5, 1 + Math.floor(J.combo / 6)), p = PONTOS[b.k] * m; J.pontos += p; J.agua = Math.min(1, J.agua + TANQUE.acerto / 100); if (J.agua > .2) J.seco = false; if (J.megaT <= 0) { J.mega = Math.min(1, J.mega + 1 / MEGA); if (J.mega >= 1) { J.mega = 0; J.megaT = MEGAT; J.agua = 1; J.seco = false; diz('mega'); } } return p; }
function molha(x, y, g) { for (let i = 0; i < g; i++) { let m = null, d = J.chefe ? 0 : J.F.m > 1 && !J.minuto ? 64 : 86; for (const a of J.turma) { if (a.feliz || a.cheio + a.vindo >= a.n) continue; const k = Math.abs(a.x - x); if (k < d) { d = k; m = a; } } if (m) m.vindo++; J.quedas.push({ x: x + (g > 1 ? rnd(-16, 16) : 0), y: y - i * 22, vy: 60, m }); } }
function estoura(b) {
  b.morto = true; J.estourados++;
  if (b.k === 'pimenta') { J.combo = 0; J.comboT = 0; perdeTempo(3); diz('ruim', b, 3); return; }
  const p = soma(b); diz('estoura', b, p);
  if (b.k === 'fogo') return; molha(b.x, b.y, GOTAS[b.k]);
  if (b.k === 'relogio') { J.resta = Math.min(J.total + 3, J.resta + 3); diz('tempo', b); }
  if (b.k === 'gelo') { J.gelo = 3; diz('gelo', b); }
  if (b.k === 'bomba') { diz('bomba', b); for (const o of J.baloes) if (!o.morto && o.k !== 'pimenta' && Math.hypot(o.x - b.x, o.y - b.y) < 118 + o.r * .5) { o.hp = 0; estoura(o); } if (J.chefe) fere(6, true); for (const o of J.baloes) if (!o.morto && o.k === 'pimenta' && Math.hypot(o.x - b.x, o.y - b.y) < 118) { o.morto = true; diz('estoura', o, 0); } }
  if (J.chefe && b.k !== 'bomba' && Math.hypot(b.x - J.chefe.x, b.y - J.chefe.y) < 150) fere(3, true);
}
function atinge(b) { if (b.morto) return false; b.hp--; b.toque = J.t; if (b.hp > 0) { b.treme = .25; J.agua = Math.min(1, J.agua + .05); J.comboT = Math.max(J.comboT, 1); diz(b.k === 'balde' ? 'lata' : 'amassa', b); } else estoura(b); return true; }
function perdeTempo(s) { if (!J.fim) J.resta = Math.max(0, J.resta - s); }
function fere(d, livre) {
  const c = J.chefe; if (!c || c.est === 'entra' || c.hp <= 0) return false; if (!livre) d *= c.est === 'aberta' ? 3 : c.est === 'zonzo' ? 1 : .3;
  const f0 = Math.ceil(c.hp / c.max * 3); c.hp -= d; if (c.pisca < -.25) c.pisca = .09; J.pontos += Math.round(d * 2); if (c.est === 'aberta') J.agua = Math.min(1, J.agua + d * .012);
  if (c.hp <= 0) { c.hp = 0; c.est = 'cai'; c.tt = 0; J.baloes.forEach(b => { if (!b.morto) { b.morto = true; diz('estoura', b, 0); } }); J.fila = []; vence(); }
  else if (Math.ceil(c.hp / c.max * 3) < f0) { c.est = 'zonzo'; c.tt = 1.5; c.furia++; J.mega = Math.min(.999, J.mega + .25); for (const b of J.baloes) if (b.k === 'fogo') b.morto = true; diz('zonzo'); }
  return true;
}
// o toque perdoa a mira: pega o balão mais perto do dedo; a pimenta só conta se o dedo estiver em cima dela
const perto = (b, x, y) => Math.hypot(b.x - x, (b.y - y) * .92), alcance = (b, f) => b.k === 'pimenta' ? (f > 10 ? .82 : .62) * b.r : b.r + f + (J.megaT > 0 ? 30 : 0);
function toque(x, y) {
  if (J.fim) return; J.toques++; J.dedo = { x, y, nx: x, ny: y, ini: J.t };
  if (J.megaT <= 0) { if (J.seco || J.agua < TANQUE.toque / 100) { J.seco = true; J.dedo.vazio = true; diz('seco'); return; } J.agua -= TANQUE.toque / 100; } J.solto = 0; diz('jato', x, y);
  const C = J.chefe; if (C && C.est === 'aberta' && Math.hypot(C.x - x, C.y - y) < C.r + 6) { fere(1); J.agua = Math.min(1, J.agua + .045); diz('soco', x, y); return; }
  let m = null, d = 1e9; for (const b of J.baloes) { if (b.morto || (J.megaT > 0 && b.k === 'pimenta')) continue; const k = perto(b, x, y); if (k <= alcance(b, 17) && k - (b.k === 'pimenta' ? 0 : b.r * .3) < d) { d = k - (b.k === 'pimenta' ? 0 : b.r * .3); m = b; } }
  if (m) atinge(m); else if (J.chefe && Math.hypot(J.chefe.x - x, J.chefe.y - y) < J.chefe.r + 26) { if (fere(1)) { J.agua = Math.min(1, J.agua + .045); diz('soco', x, y); } } else diz('erra', x, y);
}
function arrasta(x, y) { if (J.dedo) { J.dedo.nx = x; J.dedo.ny = y; } }
function segura(x, y) { if (J && !J.fim) J.dedo = { x, y, nx: x, ny: y, ini: J.t }; }
function solta() { J.dedo = null; diz('solta'); }
function varre(dt) {
  const D = J.dedo; if (!D) return; if (D.vazio) { if (J.agua > .3) { D.vazio = false; J.seco = false; } else { D.x = D.nx; D.y = D.ny; return; } }
  if (J.t - D.ini < .13 && Math.hypot(D.nx - D.x, D.ny - D.y) < 5) return; // toque curto não gasta como jato
  J.solto = 0; if (J.megaT <= 0) { J.agua -= TANQUE.segura / 100 * dt; if (J.agua <= 0) { J.agua = 0; J.seco = true; D.vazio = true; diz('seco'); return; } }
  const ax = D.x, ay = D.y, bx = D.nx, by = D.ny, l2 = (bx - ax) ** 2 + (by - ay) ** 2;
  for (const b of J.baloes) { if (b.morto || (J.megaT > 0 && b.k === 'pimenta')) continue; const u = l2 ? Math.max(0, Math.min(1, ((b.x - ax) * (bx - ax) + (b.y - ay) * (by - ay)) / l2)) : 0; if (perto(b, ax + (bx - ax) * u, ay + (by - ay) * u) <= alcance(b, 5) && (b.toque === undefined || J.t - b.toque > .16)) atinge(b); }
  if (J.chefe && Math.hypot(J.chefe.x - bx, J.chefe.y - by) < J.chefe.r + 16) { J.chefe.golpe -= dt; if (J.chefe.golpe <= 0) { J.chefe.golpe = .17; if (fere(1)) diz('soco', bx, by); } }
  D.x = bx; D.y = by;
}
function estrelas() { const k = J.resta / J.total; return k >= ESTRELAS[0] ? 3 : k >= ESTRELAS[1] ? 2 : 1; }
function vence() { if (J.fim) return; J.fim = 'vence'; J.fimT = 0; J.estrelas = estrelas(); J.bonus = Math.round(J.resta * 10); J.pontos += J.bonus; J.dedo = null; for (const a of J.turma) { a.feliz = true; a.cheio = a.n; } for (const b of J.baloes) if (!b.morto) { b.morto = true; diz('estoura', b, 0); } J.fila = []; diz('vence'); }

function chefe(dt) {
  const c = J.chefe, P = J.F.chefe, R = 1 + c.furia * .22; c.tt -= dt; c.pisca -= dt; const yb = J.topo + 145;
  if (c.est === 'entra') { c.y += (yb - c.y) * Math.min(1, dt * 4); if (c.tt <= 0) { c.est = 'anda'; c.tt = 1.8; } return; }
  if (c.est === 'cai') { c.y += (yb + 60 - c.y) * dt * 2; return; }
  if (c.est === 'zonzo') { if (c.tt <= 0) { c.est = 'anda'; c.tt = 1.2; } return; }
  if (c.est !== 'mergulha') { const f = c.est === 'aberta' ? .35 : 1; c.vira += dt * f * R * 1.15; c.x += (195 + Math.sin(c.vira) * 108 - c.x) * Math.min(1, dt * 5); c.y += (yb + Math.sin(c.vira * 2.1) * 22 - c.y) * Math.min(1, dt * 5); }
  if (c.est === 'anda' && c.tt <= 0) { c.pad = P.padroes[c.alvo++ % P.padroes.length]; c.est = c.pad === 'mergulho' ? 'mergulha' : 'ataca'; c.meio = false; c.resto = P.n + Math.min(2, c.furia); c.tt = .55; c.conta = c.resto; diz('prepara'); }
  else if (c.est === 'ataca' && c.tt <= 0) {
    const v = P.vel * (J.H / 844) * (1 + c.furia * .1);
    if (c.pad === 'leque') { for (let i = 0; i < c.conta; i++) fogo(c.x, c.y + 40, 40 + 310 * (i + .5) / c.conta, v); c.resto = 0; } else if (c.pad === 'fila') { c.resto--; fogo(c.x, c.y + 40, sorte(J.turma).x, v * 1.12); c.tt = .3 / R; } else { c.resto--; fogo(c.x, c.y + 40, J.turma[(c.conta - c.resto) % J.turma.length].x, v); c.tt = .62 / R; }
    diz('cospe'); if (c.resto <= 0) { c.est = 'espera'; c.tt = .7; }
  } else if (c.est === 'espera' && c.tt <= 0) { c.est = 'aberta'; c.tt = 2.1; diz('aberta'); }
  else if (c.est === 'aberta' && c.tt <= 0) { c.est = 'anda'; c.tt = 1.7 / R; }
  else if (c.est === 'mergulha') { if (c.tt > 0) c.y -= dt * 60; else { const k = -c.tt / 1.7; if (k >= 1) { c.est = 'aberta'; c.tt = 2.3; diz('aberta'); } else { if (!c.meio && k > .5) { c.meio = true; diz('cospe'); for (const a of J.turma) if (Math.abs(a.x - 195) > 60) fogo(c.x, c.y, a.x, P.vel); } c.x = 195 + Math.sin(k * Math.PI * 2) * 130; c.y = yb + Math.sin(k * Math.PI) * (J.chao - yb - 170); } } if (c.est === 'aberta') c.meio = false; }
}

function passo(dt) {
  if (!J) return; const G0 = J.gelo > 0 ? .38 : 1; J.t += dt;
  if (J.fim) J.fimT += dt; else {
    if (!(J.espera > 0)) J.resta -= dt; J.gelo -= dt; J.comboT -= dt; if (J.comboT <= 0 && J.combo) { J.combo = 0; diz('fimcombo'); } if (J.megaT > 0) { J.megaT -= dt; J.agua = 1; if (J.megaT <= 0) diz('fimmega'); }
    J.solto += dt; if (J.solto > .16) J.agua = Math.min(1, J.agua + TANQUE.volta / 100 * dt); if (J.seco && J.agua > .3) J.seco = false;
    const F = J.minuto ? MINUTO(J.t) : J.F; J.leva -= dt * G0; if (J.leva <= 0 && !(J.espera > 0) && !(J.chefe && J.chefe.est === 'entra')) { lanca(); J.leva = F.i * rnd(.9, 1.1); }
    // nunca deixa o céu vazio
    if (!J.chefe && J.leva > .3 && !J.fila.length && J.baloes.filter(b => b.k !== 'pimenta' && b.k !== 'fogo' && b.y > J.H * .2).length < 2 && !(J.espera > 0)) J.leva = .1;
    for (const f of J.fila) f.d -= dt * G0; for (const f of J.fila.filter(f => f.d <= 0)) balao(f.k, f.x, f.y, f.vx, f.vy, f.o); J.fila = J.fila.filter(f => f.d > 0);
    if (J.F.fogo && !J.minuto) { J.fogoT -= dt * G0; if (J.fogoT <= 0) { J.fogoT = J.F.fogo * rnd(.85, 1.15); const a = sorte(J.turma.filter(a => !a.feliz)) || J.turma[0]; fogo(rnd(60, 330), -30, a.x, 215 * J.F.v * J.H / 844 * .8); diz('cospe'); } }
    if (J.chefe) chefe(dt * (J.gelo > 0 ? .5 : 1)); varre(dt);
    if (J.resta <= 0 && !J.fim) { J.resta = 0; if (!J.minuto && !J.chefe && J.turma.every(a => a.feliz || a.cheio + a.vindo >= a.n - .01)) { /* a última gota já está caindo: vale */ } else if (J.minuto) { J.fim = 'minuto'; J.fimT = 0; J.dedo = null; diz('acabou'); } else { J.fim = 'perde'; J.fimT = 0; J.dedo = null; diz('perde'); } }
  }
  for (const b of J.baloes) {
    const d = dt * G0; b.t += d; b.treme -= dt; const x0 = b.x; if (b.k === 'peixe' && !b.base) { b.x += (b.lado || (b.lado = b.x < 195 ? 1 : -1)) * 170 * d; if (b.x < 40) b.lado = 1; if (b.x > 350) b.lado = -1; } else if (b.base) b.x = b.base + Math.sin(b.t * b.f) * b.amp; else b.x += b.vx * d + Math.cos(b.t * b.f) * b.amp * b.f * d; b.y += b.vy * d; b.px = (b.x - x0) / Math.max(d, .001);
    if (b.k === 'fogo' && b.y > J.chao - 46 && !b.morto) { b.morto = true; let a = J.turma[0]; for (const o of J.turma) if (Math.abs(o.x - b.x) < Math.abs(a.x - b.x)) a = o; perdeTempo(3); if (!a.feliz && a.cheio >= 1) a.cheio -= 1; a.susto = .7; J.combo = 0; diz('queima', b, a); }
    if (b.vy < 0 && b.y < -60 || b.vy > 0 && b.y > J.H + 60 || b.x < -90 || b.x > 480) b.fora = true;
  }
  J.baloes = J.baloes.filter(b => !b.morto && !b.fora);
  for (const g of J.quedas) { g.vy += 1700 * dt; g.y += g.vy * dt; const y1 = J.chao - 78; if (g.m) g.x += (g.m.x - g.x) * Math.min(1, dt * 7);
    if (g.y >= (g.m ? y1 : J.chao + 6)) { g.fim = true; const a = g.m; if (a) { a.vindo--; if (!a.feliz) { a.cheio = Math.min(a.n, a.cheio + 1); a.pulo = 1; if (a.cheio >= a.n - .001) { a.feliz = true; J.refrescados++; J.pontos += 100; diz('refresca', a); } else diz('banho', a, g); if (!J.fim && !J.minuto && !J.chefe && J.turma.every(a => a.feliz)) vence(); } else diz('chao', g); } else diz('chao', g); } }
  J.quedas = J.quedas.filter(g => !g.fim);
  for (const a of J.turma) {
    if (J.F.corre && !a.feliz && !J.fim) { a.passo = (a.passo || 0) + dt * (J.gelo > 0 ? .4 : 1); const x = a.x0 + Math.sin(a.passo * J.F.ritmo) * J.F.corre; a.anda = x - a.x; a.x = x; } else a.anda = 0;
    a.pulo = Math.max(0, a.pulo - dt * 3); a.susto = Math.max(0, a.susto - dt); if (J.F.seca && !a.feliz && !J.fim && !J.minuto) a.cheio = Math.max(0, a.cheio - J.F.seca * dt);
    const alvo = J.chefe && !J.fim ? .35 + .65 * J.chefe.hp / J.chefe.max : a.feliz ? 0 : 1 - .75 * a.cheio / a.n; a.q += (alvo - a.q) * Math.min(1, dt * 5);
    if (J.minuto && a.feliz && !J.fim) { a.troca = (a.troca || 0) + dt; if (a.troca > 1.3) { const usados = J.turma.map(o => o.tipo), l = G.Arte ? G.Arte.BICHOS.filter(k => !usados.includes(k)) : [a.tipo]; a.tipo = sorte(l); a.feliz = false; a.cheio = 0; a.troca = 0; a.q = 1; a.n = Math.min(9, 5 + Math.floor(J.refrescados / 4)); diz('chega', a); } }
  }
}
const progresso = () => J.chefe ? 1 - J.chefe.hp / J.chefe.max : J.minuto ? 0 : J.turma.reduce((s, a) => s + a.cheio, 0) / J.turma.reduce((s, a) => s + a.n, 0);
G.Motor = { novo, passo, toque, arrasta, segura, solta, progresso, estrelas, avisa: f => { aviso = f; }, get J() { return J; }, MEGAT, L };
})(typeof window !== 'undefined' ? window : globalThis);
