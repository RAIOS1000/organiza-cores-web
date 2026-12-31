// Rei da Pipa: linhas que se cruzam desgastam; quem passa mais rápido corta.
(function () {
'use strict';
const { W, clamp, lerp, rnd, som, treme, fx, escreve, sprite, poe, sorteio, degrade, luz, nuvem, vinheta, calmo } = K;
// cada rival tem cara, pipa, fala e jeito de voar (vel: rapidez, fome: espera entre ataques, res: linha, ginga: rebolado no ar)
const GENTE = [
  { nome: 'Dedé', cor: ['#e8344e', '#fff3d6'], m: 1, forma: 0, pele: '#8d5a3a', cab: 'bone', vel: 1, fome: .85, res: .95, ginga: 0, oi: 'Hoje eu te corto!', ai: 'Ah, não valeu!' },
  { nome: 'Bia', cor: ['#12a07a', '#eafff2'], m: 2, forma: 1, pele: '#e6b48e', cab: 'rabo', vel: 1.1, fome: 1, res: .95, ginga: 10, oi: 'Duvido me pegar!', ai: 'Boa, hein?' },
  { nome: 'Juca', cor: ['#8a48dc', '#ffb0d0'], m: 3, forma: 0, pele: '#6b3f26', cab: 'black', vel: 1.02, fome: 1.15, res: .9, ginga: 26, oi: 'Opa, cheguei!', ai: 'Eita, embolou tudo!' },
  { nome: 'Seu Nilo', cor: ['#f0632b', '#22304f'], m: 4, forma: 2, pele: '#a56c45', cab: 'chapeu', vel: .86, fome: 1.05, res: 1.2, ginga: 0, oi: 'Solto pipa há 50 anos.', ai: 'Essa foi bonita!' },
  { nome: 'Lara', cor: ['#e84a9c', '#fff'], m: 5, forma: 1, pele: '#4d2c1b', cab: 'trancas', vel: 1, fome: 1, res: 1, ginga: 34, oi: 'Olha só o meu voo!', ai: 'Perdi o ritmo!' },
  { nome: 'Tonho', cor: ['#d8343c', '#2a2f45'], m: 1, forma: 2, pele: '#c98f66', cab: 'barba', vel: .84, fome: .95, res: 1.28, ginga: 0, forte: 1, oi: 'Minha linha é forte!', ai: 'Puxa vida!' },
  { nome: 'Mel', cor: ['#ff8a3c', '#fff'], m: 2, forma: 3, pele: '#a56c45', cab: 'faixa', vel: 1.18, fome: .95, res: .82, ginga: 8, peq: 1, oi: 'Sou a mais rápida!', ai: 'Não acredito!' },
  { nome: 'Caju', cor: ['#b9385f', '#ffd9a0'], m: 3, forma: 0, pele: '#6b3f26', cab: 'balde', vel: 1.05, fome: .8, res: .95, ginga: 14, oi: 'Bora, bora, bora!', ai: 'Lá se foi ela…' },
  { nome: 'Dona Zefa', cor: ['#7b3fd0', '#e9dcff'], m: 5, forma: 2, pele: '#8d5a3a', cab: 'coque', vel: .95, fome: .85, res: 1.15, ginga: 0, oi: 'Cuidado comigo, viu?', ai: 'Ô, minha pipa!' },
  { nome: 'Ravi', cor: ['#20bfa9', '#262a44'], m: 4, forma: 3, pele: '#4d2c1b', cab: 'fone', vel: 1.12, fome: .85, res: 1.05, ginga: 6, oi: 'Vim pra ganhar!', ai: 'Quero revanche!' }];
const EU = { nome: 'Você', cor: ['#ffd23e', '#1b57c4'], m: 0, forma: 0, pele: '#8d5a3a', cab: 'bone' };
let eu, riv, caidas, tempo, cortes, pontos, combo, nivel, vento, t, dedo, espera, fagulha, lento, sai, cordas, papeis, ondas, voando, trofeus, pegou, avisou, TOPO = 118, LETRA = 15;
const nova = (x, y, ax, q) => ({ q, x, y, vx: 0, vy: 0, ax, lado: ax > W / 2 ? -1 : 1, giro: 0, humor: '', festa: 0, ang: 0, linha: 1, forca: 1, cor: q.cor, rab: Array.from({ length: q.forma === 2 ? 6 : 9 }, (_, i) => [x, y + 12 + i * 9]), alvo: [x, y] });
function novo() { eu = nova(W * .3, K.H * .5, W * .28, EU); eu.entrou = 1; riv = []; caidas = []; sai = []; cordas = []; papeis = []; ondas = []; voando = []; trofeus = []; tempo = 60; cortes = pontos = combo = nivel = vento = t = fagulha = lento = pegou = avisou = 0; dedo = null; espera = 1.2; }
// aviso perto da pipa sem cobrir o desenho dela: em cima ou, no alto da tela, ao lado
const aviso = (q, s, cor, tam) => q.y > TOPO + 58 ? fx.texto(q.x, q.y - 72, s, cor, tam) : fx.texto(q.x + (q.x > W / 2 ? -165 : 165), q.y - 6, s, cor, tam);
const fala = (p, s, d = 2) => { p.fala = s; p.falaT = d; };
function chamaRival() {
  const d = Math.min(1, nivel / 12); let lado = riv.length ? (riv[0].ax > W / 2 ? .1 : .86) : (nivel % 3 === 2 ? .1 : .8); const q = GENTE[nivel % GENTE.length], livre = x => ![...sai, ...riv].some(s => Math.abs(s.ax - W * x) < 60); lado = [lado, .86, .6, .1].find(livre) || lado; const r = nova(W * lado, -40, lado > .5 ? W + 40 : -40, q);
  Object.assign(r, { casa: W * lado, nome: q.nome, vel: lerp(190, 390, d) * q.vel, fome: lerp(2.6, .9, d) * q.fome, plano: 'chega', rel: 1.2, dor: lerp(.4, .85, d), resist: lerp(.75, 1.5, d) * q.res, vant: 0, sinal: 0, mostra: 0 }); r.alvo = [W * rnd(.55, .8), K.H * rnd(.25, .4)]; for (const s of sai) s.falaT = Math.min(s.falaT, .2); fala(r, q.oi, 2.3); riv.push(r); nivel++;
}
// linha com barriga, em pontos; começa sempre no carretel
const pe = () => K.H - 64, chao = () => K.H - 106;
const puxao = p => p.linha > 0 ? clamp(rap(p) / 500, 0, 1) : 0, pulo = p => p.festa > 0 && !calmo ? Math.abs(Math.sin(p.festa * 9)) * 11 : 0;
const mao = p => [p.ax + p.lado * 19, chao() - puxao(p) * 5 - pulo(p)];
function pontosLinha(p) { const o = [], [x0, y0] = mao(p), mx = (x0 + p.x) / 2 - p.vx * .05, my = (y0 + p.y) / 2 + 34; for (let i = 0; i <= 14; i++) { const u = i / 14, v = 1 - u; o.push([v * v * x0 + 2 * v * u * mx + u * u * p.x, v * v * y0 + 2 * v * u * my + u * u * p.y]); } return o; }
function cruza(A, B) { for (let i = 0; i < A.length - 1; i++) for (let j = 0; j < B.length - 1; j++) { const [ax, ay] = A[i], [bx, by] = A[i + 1], [cx, cy] = B[j], [dx, dy] = B[j + 1], d = (bx - ax) * (dy - cy) - (by - ay) * (dx - cx); if (Math.abs(d) < 1e-6) continue; const u = ((cx - ax) * (dy - cy) - (cy - ay) * (dx - cx)) / d, v = ((cx - ax) * (by - ay) - (cy - ay) * (bx - ax)) / d; if (u >= 0 && u <= 1 && v >= 0 && v <= 1) return [ax + (bx - ax) * u, ay + (by - ay) * u, i, j]; } return null; }
// controle de um dedo só: a pipa voa para onde o dedo está (um pouco acima, para não ficar escondida) e soltar o dedo dá o puxão.
// O puxão recarrega em 1 s e vale o quadrado da carga: bater o dedo sem parar corta menos do que esperar encher.
const ACIMA = 58, IMA = 95, CARGA = 1, GOLPE = f => .46 * f * f;
function guia(x, y) { const c = caidas.find(q => Math.hypot(q.x - x, q.y - y) < IMA); eu.ima = c && !c.pega ? c : null; eu.alvo = [clamp(x, BORDA, W - BORDA), clamp(y - ACIMA, TOPO, chao() - 76)]; }
// ficar no mesmo lugar muito tempo gasta a linha: puxa menos e apanha mais
const preso = () => eu.fixo > 4.5;
function puxa(alvos) {
  const f = eu.forca, [hx, hy] = mao(eu), d = Math.hypot(eu.x - hx, eu.y - hy) || 1; eu.quer = 0; eu.forca = 0; if (f > .6) eu.guarda = .45; eu.vx += (hx - eu.x) / d * 420 * f; eu.vy += (hy - eu.y) / d * 420 * f;
  for (const r of alvos) { r.linha -= GOLPE(f) * (preso() ? .4 : 1) / r.resist; r.mostra = .5; fx.solta(r.cruz[0], r.cruz[1], 5 + f * 14 | 0, ['#fff', '#ffd23e'], 120 + 180 * f, { r: .7 }); if (f > .8) ondas.push({ x: r.cruz[0], y: r.cruz[1], t: 0, cor: '#ffd23e' }); }
  som.chia(2600 + 2200 * f, .12, .12 + .16 * f); treme(f > .8 ? 25 : 10);
}
const rap = p => Math.hypot(p.vx, p.vy);
const BORDA = 37, FOLGA = 84; // o rival descansa longe da parede: sempre sobra espaço para cruzar a linha dele
function voa(p, dt, max) {
  const s = rap(p); p.forca = clamp(p.forca + dt / CARGA, 0, 1);
  const lim = max, dx = p.alvo[0] - p.x, dy = p.alvo[1] - p.y, d = Math.hypot(dx, dy) || 1, q = Math.min(lim, d * 7);
  p.vx += (dx / d * q - p.vx) * Math.min(1, dt * 9); p.vy += (dy / d * q - p.vy) * Math.min(1, dt * 9);
  if (p.y >= TOPO) p.entrou = 1; p.x += (p.vx + vento * 26) * dt; p.y += p.vy * dt; p.x = clamp(p.x, BORDA, W - BORDA); p.y = clamp(p.y, p.entrou ? TOPO : -99, chao() - 76);
  p.ang += (clamp(p.vx / 520, -.55, .55) + (p.prep > 0 ? Math.sin(t * 38) * .22 : 0) - p.ang) * Math.min(1, dt * 10); p.lado += ((p.x < p.ax ? -1 : 1) - p.lado) * Math.min(1, dt * 7); p.giro += (2 + s * .05) * dt; rabiola(p, dt); anima(p, dt);
}
function anima(p, dt) { if (p.festa > 0) p.festa -= dt; if (p.falaT > 0) p.falaT -= dt; }
function rabiola(p, dt) { let ax = p.x - Math.sin(p.ang) * 20, ay = p.y + Math.cos(p.ang) * 20; p.rab.forEach((r, i) => { r[1] += 90 * dt; r[0] += (vento * 30 + Math.sin(t * 7 + i) * 14) * dt; const dx = r[0] - ax, dy = r[1] - ay, d = Math.hypot(dx, dy) || 1; if (d > 9) { r[0] = ax + dx / d * 9; r[1] = ay + dy / d * 9; } ax = r[0]; ay = r[1]; }); }
function pensa(r, dt) {
  r.rel -= dt; r.medo = (r.medo || 0) - dt; if (r.prep > 0) r.prep -= dt; const meu = eu.x, dentro = [clamp(r.casa + (r.casa > W / 2 ? -40 : 40), 40, W - 40), K.H * .3];
  if (r.linha < .35 && r.medo <= 0) { r.medo = 5; r.plano = 'foge'; r.prep = 0; r.rel = 1.3; r.alvo = [r.casa > W / 2 ? W - FOLGA : FOLGA, rnd(TOPO, Math.max(TOPO + 20, K.H * .3))]; }
  if (r.q.ginga && r.plano !== 'ataca') r.alvo[0] = clamp(r.alvo[0] + Math.cos(t * 4 + r.casa) * r.q.ginga * 4 * dt, FOLGA, W - FOLGA);
  if (r.rel > 0) return;
  if (r.plano === 'mira') { r.plano = 'ataca'; r.tent = (r.tent || 0) + 1; r.golpes = Math.min(4, (nivel / 9 | 0) + Math.max(0, r.tent - 2)); r.rel = rnd(.7, 1); r.alvo = [clamp((r.casa > eu.ax ? Math.min(meu, eu.ax) - rnd(50, 110) : Math.max(meu, eu.ax) + rnd(50, 110)), BORDA, W - BORDA), clamp(eu.y + rnd(-90, 50), TOPO, chao() - 106)]; }
  else if (r.plano === 'ataca' && r.golpes-- > 0) { r.rel = .42; r.alvo = [r.alvo[0], clamp(eu.y + (r.golpes % 2 ? 95 : -95) + rnd(-25, 25), TOPO, chao() - 106)]; } // insiste, serrando a linha
  else if (r.plano === 'ataca' || r.plano === 'foge') { r.plano = 'passeia'; r.rel = rnd(.6, 1) * r.fome; r.alvo = [clamp(dentro[0] + rnd(-50, 50), FOLGA, W - FOLGA), K.H * rnd(.2, .45)]; }
  else { r.plano = 'mira'; r.prep = r.rel = .3; } // treme antes de atacar: dá tempo de reagir
}
function passo(dt) {
  t += dt; const antes = tempo; tempo -= dt; if (lento > 0 && (lento -= dt) <= 0) J.vagar(1); vento = Math.sin(t * .35) * Math.min(1, .3 + nivel * .06) + Math.sin(t * .13) * .3;
  if (tempo < 10 && Math.ceil(antes) !== Math.ceil(tempo) && tempo > 0) { som.nota(880, .06, .08, 'sine'); if (antes >= 10) fx.texto(W / 2, K.H * .3, 'O sol está se pondo!', '#fff', 22); }
  if (eu.ima) { if (eu.ima.pega || !caidas.includes(eu.ima)) eu.ima = null; else eu.alvo = [eu.ima.x, clamp(eu.ima.y, TOPO, chao() - 76)]; } voa(eu, dt, 700); eu.quer = (eu.quer || 0) - dt; eu.guarda = (eu.guarda || 0) - dt; if (!eu.onde || Math.hypot(eu.alvo[0] - eu.onde[0], eu.alvo[1] - eu.onde[1]) > 55) { eu.onde = [...eu.alvo]; eu.fixo = 0; } else if (riv.some(r => r.cruz)) eu.fixo += dt; espera -= dt; const max = nivel > 5 ? 2 : 1; if (riv.length < max && espera <= 0) { chamaRival(); espera = riv.length ? 4 : 1; }
  const L = pontosLinha(eu); let pegando = false;
  for (const r of riv) {
    r.ax += (r.casa - r.ax) * Math.min(1, dt * 5); pensa(r, dt); voa(r, dt, r.vel); const p = r.entrou ? cruza(L, pontosLinha(r)) : null; r.cruz = p;
    if (p) { pegando = true; const me = rap(eu), e = rap(r), dr = .04 / r.resist, de = eu.guarda > 0 ? 0 : clamp((e - 50) / 420, 0, 1) * r.dor * (preso() ? 1.7 : 1); r.linha -= dr * dt; eu.linha -= de * dt;
      // quem está levando a melhor, sem ficar piscando
      r.vant += (clamp((eu.linha - r.linha) * 1.6, -1, 1) - r.vant) * Math.min(1, dt * 9); r.mostra = .4; r.onde = p; const s = Math.abs(r.vant) > .22 ? Math.sign(r.vant) : 0; r.neutro = s ? 0 : (r.neutro || 0) + dt;
      if ((r.trava = (r.trava || 0) - dt) <= 0) { if (s && s !== r.sinal) { r.sinal = s; r.trava = .5; } else if (r.neutro > .5 && r.sinal !== 2) { r.sinal = 2; r.trava = .5; } }
      if ((fagulha -= dt) <= 0 && me + e > 160) { fagulha = .045; fx.solta(p[0], p[1], 3, dr > de ? ['#fff', '#ffd23e'] : ['#fff', '#ff5a5a'], 150, { r: .6, d: .5 }); som.chia(dr > de ? 4200 : 2200, .05, .16); } }
    else { r.linha = Math.min(1, r.linha + .05 * dt); if ((r.mostra -= dt) <= 0) r.vant = r.sinal = r.trava = r.neutro = 0; }
  }
  if (eu.quer > 0) { const a = riv.filter(r => r.cruz); if (a.length) puxa(a); }
  for (const r of [...riv]) if (r.linha <= 0) corta(r, L);
  riv = riv.filter(r => r.linha > 0); if (!pegando) eu.linha = Math.min(1, eu.linha + .085 * dt);
  if (eu.linha < .35 && !avisou) { avisou = 1; fx.texto(clamp(eu.x, 150, W - 150), Math.max(TOPO + 40, eu.y - 60), 'Linha fraca! Recue!', '#ff9a8f', 20); som.nota(300, .16, .16, 'square', 200); treme(40); } else if (eu.linha > .6) avisou = 0;
  for (const q of caidas) { q.vy = Math.min(105, q.vy + 60 * dt); q.vx = lerp(q.vx, vento * 60 + Math.sin(t * 3 + q.f) * 55, dt * 2); q.x = clamp(q.x + q.vx * dt, BORDA, W - BORDA); q.y += q.vy * dt; q.ang = Math.sin(t * 3 + q.f) * 1.1; rabiola(q, dt); if (Math.hypot(q.x - eu.x, q.y - eu.y) < 58) apara(q); }
  caidas = caidas.filter(q => !q.pega && q.y < K.H + 60); efeitos(dt);
  if (eu.linha <= 0) { fx.limpa(); eu.festa = 0; const p = riv.find(r => r.cruz); J.vagar(1); if (p) { arrebenta(eu, L, p.cruz[2], p.cruz); fala(p, 'Cortei!', 3); p.festa = 2; } eu.humor = 'triste'; eu.vy = -40; fx.texto(W / 2, eu.y < K.H * .42 ? K.H * .56 : TOPO + 60, 'Cortaram você!', '#ff9a8f', 26); som.erro(); treme([60, 40, 90]); fx.treme(9); J.fim(pontos, frase('Sua linha foi cortada.')); }
  else if (tempo <= 0) { tempo = 0; fx.limpa(); J.vagar(1); J.fim(pontos, frase('O sol se pôs.')); }
}
const frase = s => `${s} Você cortou ${cortes} ${cortes === 1 ? 'pipa' : 'pipas'}${pegou ? ` e aparou ${pegou}` : ''}.`;
function apara(q) { q.pega = 1; const g = 50 * combo; pegou++; pontos += g; tempo = Math.min(75, tempo + 1); eu.festa = .7; voando.push({ q, x: q.x, y: q.y, t: 0 }); fx.texto(q.x, q.y + 82, 'Aparou! +' + g, '#7ef0c0', 24); fx.solta(q.x, q.y, 14, ['#7ef0c0', '#fff', q.cor[0]], 190); ondas.push({ x: q.x, y: q.y, t: 0, cor: '#7ef0c0' }); som.ponto(7); treme(20); }
function corta(r, L) {
  const p = r.cruz || [r.x, r.y, 0, 7], ganho = 100 + (nivel - 1) * 10; arrebenta(r, pontosLinha(r), p[3], p); cortes++; combo = Math.min(5, combo + 1); pontos += ganho; tempo = Math.min(75, tempo + lerp(6, 1.5, clamp(cortes / 12, 0, 1))); eu.linha = Math.min(1, eu.linha + .25); eu.forca = 1; eu.festa = 1.05;
  sai.push({ q: r.q, ax: r.ax, casa: r.casa, lado: r.lado, giro: r.giro, linha: 0, humor: 'triste', festa: 0, x: r.x, vx: 0, vy: 0, t: 0, fala: r.q.ai, falaT: 1.7 });
  caidas.push(Object.assign(r, { linha: 0, prep: 0, f: rnd(6), vy: -40, vx: 0 })); aviso(r, 'Cortou ' + r.nome + '!', '#ffd23e', 24); som.festa(); som.nota(1900, .12, .16, 'square', 260); som.chia(3000, .2, .3); treme([30, 20, 50]); fx.treme(6); J.congela(.08); if (!calmo) { lento = .13; J.vagar(.4); } espera = 1;
}
// a linha arrebenta: um pedaço chicoteia para a laje, o outro vai embora com a pipa
function arrebenta(p, L, i, [x, y]) {
  const baixo = [...L.slice(0, i + 1), [x, y]], cima = [...L.slice(i + 1).reverse(), [x, y]], C = (n, preso, vx, vy, vida) => { if (n.length < 2) return; const N = 11, o = []; for (let k = 0; k < N; k++) { const u = k / (N - 1) * (n.length - 1), a = Math.min(n.length - 2, u | 0), f = u - a, X = lerp(n[a][0], n[a + 1][0], f), Y = lerp(n[a][1], n[a + 1][1], f), w = k / (N - 1); o.push([X, Y, X - vx * w / 60, Y - vy * w / 60]); } cordas.push({ o, preso, cor: p.cor[0], t: 0, vida, seg: Math.hypot(o[1][0] - o[0][0], o[1][1] - o[0][1]) }); };
  C(baixo, () => p === eu ? mao(eu) : null, (p.x > p.ax ? -1 : 1) * 260, 160, 1.5); C(cima, () => [p.x - Math.sin(p.ang) * 10, p.y + Math.cos(p.ang) * 10], rnd(-160, 160), -120, 2.4);
  ondas.push({ x, y, t: 0, cor: p === eu ? '#ff9a8f' : '#ffd23e' }); fx.solta(x, y, 18, ['#fff', '#ffd23e', p.cor[0]], 260, { r: .7 });
  for (let k = calmo ? 6 : 24; k--;) { const a = rnd(6.283), v = rnd(40, 210); papeis.push({ x: p.x, y: p.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, a: rnd(6), va: rnd(-5, 5), f: rnd(6), r: rnd(3.5, 7), cor: p.cor[k % 2], t: 0, d: rnd(1.1, 2.1) }); }
}
function efeitos(dt) {
  for (const o of ondas) o.t += dt; ondas = ondas.filter(o => o.t < .5);
  for (const p of papeis) { p.t += dt; const k = Math.max(0, 1 - 2.6 * dt); p.vx = p.vx * k + vento * 40 * dt; p.vy = p.vy * k + 130 * dt; p.x += (p.vx + Math.sin(p.f + p.t * 5) * 26) * dt; p.y += p.vy * dt; p.a += p.va * dt; } papeis = papeis.filter(p => p.t < p.d);
  for (const c of cordas) { c.t += dt; for (const q of c.o) { const vx = (q[0] - q[2]) * .97, vy = (q[1] - q[3]) * .97; q[2] = q[0]; q[3] = q[1]; q[0] += vx; q[1] += vy + 620 * dt * dt; } for (let k = 0; k < 4; k++) { const m = c.preso(); if (m) { c.o[0][0] = m[0]; c.o[0][1] = m[1]; } else if (!k) { c.o[0][0] = c.o[0][2]; c.o[0][1] = c.o[0][3]; } for (let i = 1; i < c.o.length; i++) { const a = c.o[i - 1], b = c.o[i], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, e = (d - c.seg) / d; b[0] -= dx * e; b[1] -= dy * e; } } } cordas = cordas.filter(c => c.t < c.vida);
  for (const s of sai) { s.t += dt; anima(s, dt); s.giro += Math.max(0, 1 - s.t) * 34 * dt; if (s.t > 1.5) { const d = s.casa > W / 2 ? 1 : -1; s.lado = d; s.ax += d * 95 * dt; } } sai = sai.filter(s => s.ax > -40 && s.ax < W + 40);
  for (const v of voando) if ((v.t += dt * 1.7) >= 1) { trofeus.push(v.q); if (trofeus.length > 11) trofeus.shift(); som.nota(1200, .08, .1, 'sine', 1500); } voando = voando.filter(v => v.t < 1);
}
// papel de seda com varetas, vincos e luz por trás; cada forma tem sua silhueta
const FORMA = [[[0, -26], [24, -3], [0, 27], [-24, -3]], [[-13, -24], [13, -24], [25, 0], [13, 24], [-13, 24], [-25, 0]], [[0, -21], [30, 1], [0, 23], [-30, 1]], [[0, -26], [27, 10], [11, 9], [0, 26], [-11, 9], [-27, 10]]];
function pipaArte(cor, m, forma, minha) { return sprite(72, 66, c => {
  c.translate(36, 32); const D = () => { c.beginPath(); FORMA[forma].forEach(q => c.lineTo(...q)); c.closePath(); }; c.lineJoin = 'round';
  c.strokeStyle = minha ? '#fff' : 'rgba(26,18,48,.85)'; c.lineWidth = minha ? 7 : 4.4; D(); c.stroke(); if (minha) { c.strokeStyle = '#17306e'; c.lineWidth = 2.6; D(); c.stroke(); }
  c.save(); D(); c.clip(); c.fillStyle = cor[0]; c.fillRect(-40, -40, 80, 80); c.fillStyle = cor[1]; const P = f => { c.beginPath(); f(); c.fill(); };
  if (m === 0) { P(() => { c.moveTo(0, -3); c.lineTo(0, -30); c.lineTo(-30, -3); }); P(() => { c.moveTo(0, -3); c.lineTo(30, -3); c.lineTo(0, 32); }); }
  if (m === 1) for (let i = -30; i < 32; i += 14) P(() => { c.moveTo(-34, i); c.lineTo(0, i + 13); c.lineTo(34, i); c.lineTo(34, i + 7); c.lineTo(0, i + 20); c.lineTo(-34, i + 7); });
  if (m === 2) P(() => { for (let i = 0; i < 10; i++) { const a = i * .6283 - 1.571, r = i % 2 ? 6 : 14.5; c.lineTo(Math.cos(a) * r, Math.sin(a) * r - 1); } });
  if (m === 3) { P(() => c.arc(0, -1, 14, 0, 7)); c.fillStyle = cor[0]; P(() => c.arc(0, -1, 7, 0, 7)); }
  if (m === 4) { c.fillRect(-34, -8, 68, 13); c.fillRect(-6, -32, 12, 64); }
  if (m === 5) for (let y = -24; y < 30; y += 9) for (let x = -34 + (y / 9 & 1) * 6; x < 36; x += 12) P(() => c.arc(x, y, 4.6, 0, Math.PI));
  c.fillStyle = degrade(c, -20, -24, 18, 26, 'rgba(255,255,255,.42)', 'rgba(255,255,255,.04)', 'rgba(30,10,60,.3)'); c.fillRect(-40, -40, 80, 80); c.strokeStyle = 'rgba(255,255,255,.28)'; c.lineWidth = .8; c.beginPath(); [[-14, -14, 6, 14], [12, -14, -8, 12], [-18, 0, -4, 18]].forEach(([a, b, d, e]) => { c.moveTo(a, b); c.lineTo(d, e); }); c.stroke();
  c.strokeStyle = 'rgba(110,64,28,.9)'; c.lineWidth = 1.7; c.beginPath(); c.moveTo(0, -27); c.lineTo(0, 27); c.moveTo(-30, forma === 3 ? 10 : -2); c.quadraticCurveTo(0, forma === 3 ? -14 : -9, 30, forma === 3 ? 10 : -2); c.stroke(); c.restore();
  c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 1.2; D(); c.stroke();
  if (minha) { c.fillStyle = '#fff'; c.strokeStyle = '#17306e'; c.lineWidth = 2; c.beginPath(); [[-9, 5], [-10, -7], [-4.5, -2], [0, -10], [4.5, -2], [10, -7], [9, 5]].forEach(q => c.lineTo(...q)); c.closePath(); c.stroke(); c.fill(); } }, 3); }
const arte = p => p.arte || (p.arte = p.q.arte = p.q.arte || pipaArte(p.cor, p.q.m, p.q.forma, p.q === EU));
function pipa(c, p, tam = 1) {
  const x0 = p.x - Math.sin(p.ang) * 24, y0 = p.y + Math.cos(p.ang) * 24;
  c.lineWidth = 1.5; c.strokeStyle = 'rgba(40,24,70,.55)'; c.beginPath(); c.moveTo(x0, y0); p.rab.forEach(r => c.lineTo(r[0], r[1])); c.stroke();
  p.rab.forEach((r, i) => { const q = p.rab[i - 1] || [x0, y0], a = Math.atan2(r[1] - q[1], r[0] - q[0]), f = Math.sin(t * 13 + i * 1.3) * 2; c.save(); c.translate(r[0], r[1]); c.rotate(a); c.fillStyle = p.cor[i % 2]; c.beginPath(); c.moveTo(-3, 0); c.lineTo(-1, -9 + i * .4 + f); c.lineTo(3, -7 + i * .4 + f); c.lineTo(2, 0); c.lineTo(3, 7 - i * .4 + f); c.lineTo(-1, 9 - i * .4 + f); c.closePath(); c.fill(); c.restore(); });
  c.save(); c.translate(p.x, p.y); c.rotate(p.ang); poe(c, arte(p), -36 * tam, -32 * tam, tam); c.restore();
}
// linha de luz: contorno escuro fino para aparecer sobre o céu claro
function linha(c, p) {
  const L = pontosLinha(p), T = () => { c.beginPath(); L.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); }, fraca = p.linha < .35, minha = p === eu, cor = fraca ? '#ff4040' : p.cor[0]; c.lineCap = c.lineJoin = 'round'; T();
  c.globalAlpha = .2; c.strokeStyle = cor; c.lineWidth = minha ? 13 : 10; c.stroke(); c.globalAlpha = .5; c.strokeStyle = '#1d1c4c'; c.lineWidth = minha ? 5.6 : 4.6; c.stroke(); c.globalAlpha = 1; c.strokeStyle = cor; c.lineWidth = minha ? 3.8 : 3; c.stroke(); c.strokeStyle = '#fffdf0'; c.lineWidth = fraca ? .8 : 1.4; c.stroke();
}
function barra(c, x, y, w, v, cor, h = 5) { c.fillStyle = 'rgba(10,14,34,.85)'; c.beginPath(); c.roundRect(x - w / 2 - 2, y - 2, w + 4, h + 4, h / 2 + 2); c.fill(); if (v > .03) { c.fillStyle = cor; c.beginPath(); c.roundRect(x - w / 2, y, Math.max(h, w * clamp(v, 0, 1)), h, h / 2); c.fill(); } }
let dia, noite, nuvens, sol, brilho, disco;
const ALT = 360;
function cidade(esc) { return sprite(W, ALT, c => {
  const R = sorteio(77), jan = (x, y, w, h) => { const on = R() < (esc ? .62 : .16); c.fillStyle = '#4a2b3c'; c.fillRect(x - 1, y - 1, w + 2, h + 2); c.fillStyle = on ? '#ffdc7c' : esc ? '#2c2547' : '#7fb0cf'; c.fillRect(x, y, w, h); c.fillStyle = on ? 'rgba(255,255,255,.4)' : 'rgba(255,255,255,.22)'; c.fillRect(x, y, w * .4, h); };
  // morro ao fundo, com as casinhas empilhadas
  // serra distante, já meio sumida na bruma
  [[128, 40, .012, 1.2, esc ? '#7c4f86' : '#b7b9c4'], [146, 30, .019, 3.6, esc ? '#653f78' : '#94a9ad']].forEach(([b, h, f, o, k]) => { c.fillStyle = k; c.beginPath(); c.moveTo(0, ALT); for (let x = 0; x <= W; x += 5) c.lineTo(x, b - Math.pow(Math.abs(Math.sin(x * f + o)), 1.6) * h - Math.sin(x * .06 + o) * 3); c.lineTo(W, ALT); c.fill(); });
  const topo = x => 146 - Math.sin(x * .011 + .4) * 44 - Math.sin(x * .031) * 11; c.fillStyle = esc ? '#4a3564' : '#6f8f8a'; c.beginPath(); c.moveTo(0, ALT); for (let x = 0; x <= W; x += 6) c.lineTo(x, topo(x) - 16); c.lineTo(W, ALT); c.fill();
  c.fillStyle = esc ? '#3a3a5e' : '#4d7a62'; for (let i = 0; i < 46; i++) { const x = R() * W; c.beginPath(); c.arc(x, topo(x) - 14 + R() * 8, 5 + R() * 8, 0, 7); c.fill(); }
  const CASA = esc ? ['#8a4a63', '#96596a', '#6d4a78', '#a5665f', '#5f5480', '#7d4a55'] : ['#d98a5f', '#e6b06a', '#cf6f5a', '#7fb3a6', '#e8d2a4', '#b97f9a']; for (let y = 0; y < 9; y++) for (let x = -10; x < W; x += 21) { const X = x + R() * 9, w = 19 + R() * 9, h = 20 + R() * 9, Y = topo(X + 9) + y * 15 + R() * 5; c.fillStyle = CASA[R() * 6 | 0]; c.fillRect(X, Y, w, h + 22); c.fillStyle = 'rgba(20,8,40,.2)'; c.fillRect(X + w * .72, Y, w * .28, h + 22); c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(X, Y, w, 1.6); jan(X + 4, Y + 6, 4.5, 5.5); if (w > 22) jan(X + 13, Y + 6, 4.5, 5.5); }
  c.fillStyle = degrade(c, 0, 114, 0, 269, esc ? 'rgba(120,60,110,.1)' : 'rgba(255,214,150,.12)', esc ? 'rgba(255,130,90,.45)' : 'rgba(255,200,130,.62)'); c.beginPath(); c.moveTo(0, ALT); for (let x = 0; x <= W; x += 6) c.lineTo(x, topo(x) - 4); c.lineTo(W, ALT); c.fill();
  // casas da frente, com laje e caixa d'água
  [[-6, 74, 92, '#c4604f'], [66, 58, 118, '#d99a4e'], [122, 78, 86, '#5f9c93'], [198, 62, 126, '#b8566c'], [258, 76, 96, '#d6b45e'], [332, 70, 114, '#c26a48']].forEach(([x, w, h, k], i) => { const y = ALT - h - 42; c.fillStyle = k; c.fillRect(x, y, w, h + 42); if (i % 2 === 0) { c.fillStyle = 'rgba(90,30,20,.22)'; for (let b = 0; b < h; b += 7) for (let a = (b / 7 & 1) * 7; a < w; a += 14) c.fillRect(x + a, y + b, 13, 1); } c.fillStyle = esc ? 'rgba(40,14,74,.55)' : 'rgba(40,14,74,.12)'; c.fillRect(x, y, w, h + 42); c.fillStyle = 'rgba(20,6,40,.24)'; c.fillRect(x + w - 13, y, 13, h + 28); c.fillStyle = esc ? '#7b6a86' : '#d8cdbd'; c.fillRect(x - 3, y - 5, w + 6, 7); c.fillStyle = 'rgba(0,0,0,.22)'; c.fillRect(x, y + 2, w, 4); for (let a = x + 9; a < x + w - 22; a += 22) for (let b = y + 16; b < ALT - 74; b += 30) jan(a, b, 12, 14);
    if (i % 2) { const a = x + w * .3; c.fillStyle = esc ? '#2b5688' : '#3b86cf'; c.beginPath(); c.moveTo(a, y - 25); c.lineTo(a + 28, y - 25); c.lineTo(a + 25, y - 5); c.lineTo(a + 3, y - 5); c.fill(); c.fillStyle = esc ? '#3d6da3' : '#6bb0ec'; c.beginPath(); c.ellipse(a + 14, y - 25, 15.5, 4.5, 0, 0, 7); c.fill(); } else { c.strokeStyle = esc ? '#cbb8d8' : '#6a5560'; c.lineWidth = 1.3; const a = x + w * .62; c.beginPath(); c.moveTo(a, y - 5); c.lineTo(a, y - 34); [-30, -25, -20].forEach((q, j) => { c.moveTo(a - 9 + j * 2, y + q); c.lineTo(a + 9 - j * 2, y + q); }); c.stroke(); } });
  // laje de onde se solta pipa
  const y = ALT - 66; c.fillStyle = degrade(c, 0, y, 0, ALT, esc ? '#6b5877' : '#b9a79c', esc ? '#392c4c' : '#7d6a6b'); c.fillRect(0, y, W, 66); c.fillStyle = esc ? '#8f7a9c' : '#e2d5c5'; c.fillRect(0, y - 4, W, 6); c.fillStyle = 'rgba(30,10,40,.16)'; for (let a = 0; a < W; a += 28) for (let b = 0; b < 4; b++) c.fillRect(a + (b % 2) * 14, y + 14 + b * 13, 27, 1.4); [[166, '#d9574a'], [214, '#4c9be0'], [262, '#d9574a']].forEach(([x, k]) => { c.fillStyle = k; c.beginPath(); c.moveTo(x, y - 15); c.lineTo(x + 18, y - 15); c.lineTo(x + 15, y - 3); c.lineTo(x + 3, y - 3); c.fill(); c.fillStyle = esc ? '#3b7a5a' : '#4faa62'; for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(x + 9 + (i - 2.5) * 4, y - 22 - (i % 3) * 3, 3, 9, (i - 2.5) * .32, 0, 7); c.fill(); } });
}); }
let fundo, bairro, fundoF = -1, tarde = 0;
const ESTRELAS = (R => Array.from({ length: 30 }, () => [R() * W, R(), 1 + R() * 1.3]))(sorteio(12));
function ceu(c) {
  const H = K.H, alvoF = clamp(1 - tempo / 60, 0, 1); tarde = Math.abs(alvoF - tarde) > .5 ? alvoF : tarde + (alvoF - tarde) * .04; const f = tarde;
  if (!dia) { dia = cidade(0); noite = cidade(1); nuvens = [[3, '#fff8ee', '#ecc3ae', '#c493bd', '#77508f'], [8, '#fffbf4', '#dfc0c8', '#b487b8', '#6c4a8a'], [21, '#fff3e4', '#eab9a4', '#d79aae', '#8d5788']].map(([s, a, b, d, e]) => [nuvem(s, a, b), nuvem(s, d, e)]); sol = luz(190, '255,236,184', .85); brilho = luz(230, '255,140,84', .8);
    disco = sprite(80, 80, c => { const g = c.createRadialGradient(40, 40, 20, 40, 40, 40); g.addColorStop(0, 'rgba(255,244,205,.6)'); g.addColorStop(1, 'rgba(255,240,190,0)'); c.fillStyle = g; c.fillRect(0, 0, 80, 80); c.fillStyle = degrade(c, 0, 12, 0, 68, '#fffbe6', '#ffe596'); c.beginPath(); c.arc(40, 40, 27, 0, 7); c.fill(); }); }
  const sx = W * .66, sy = lerp(H * .5, H - 262, f);
  if (!fundo || fundo.h !== H + 24 || Math.abs(f - fundoF) > .008) { fundoF = f; if (!fundo || fundo.h !== H + 24) fundo = sprite(W + 24, H + 24, c => c.translate(12, 12), 1.25); const g2 = fundo.getContext('2d');
  const g = g2.createLinearGradient(0, 0, 0, H - 150); g.addColorStop(0, `hsl(${lerp(212, 250, f)} ${lerp(68, 48, f)}% ${lerp(44, 23, f)}%)`); g.addColorStop(.42, `hsl(${lerp(199, 300, f)} ${lerp(66, 36, f)}% ${lerp(62, 42, f)}%)`); g.addColorStop(.74, `hsl(${lerp(36, 12, f)} ${lerp(74, 82, f)}% ${lerp(78, 60, f)}%)`); g.addColorStop(1, f > .5 ? '#ffa65c' : '#ffc27c'); g2.fillStyle = g; g2.fillRect(-12, -12, W + 24, H + 24);
    if (f > .02) { g2.globalAlpha = f; poe(g2, brilho, sx - 230, sy - 230); } g2.globalAlpha = lerp(.8, .5, f); poe(g2, sol, sx - 190, sy - 190); g2.globalAlpha = 1;
    // mistura do bairro de dia com o de noite, guardada junto com o céu
    bairro = bairro || sprite(W, ALT, () => {}); const g3 = bairro.getContext('2d'); g3.clearRect(0, 0, W, ALT); poe(g3, dia, 0, 0); g3.globalAlpha = f; poe(g3, noite, 0, 0); g3.globalAlpha = 1; }
  poe(c, fundo, -12, -12);
  if (f > .5) { c.fillStyle = '#fff'; ESTRELAS.forEach(([x, y, r], i) => { c.globalAlpha = (f - .5) * 1.5 * (.7 + .3 * Math.sin((calmo ? 0 : t) * .9 + i * 2)); c.beginPath(); c.arc(x, 20 + y * H * .32, r, 0, 7); c.fill(); }); c.globalAlpha = 1; }
  poe(c, disco, sx - 40, sy - 40);
  const vt = calmo ? 0 : t; nuvens.forEach((n, i) => { const x = ((i * 190 + 40 + vt * (4 + i * 3)) % 620) - 200, y = 118 + i * 92 + (i % 2) * 30, k = 1.15 - i * .2; c.globalAlpha = .96; if (f < .9) poe(c, n[0], x, y, k); c.globalAlpha = .96 * clamp(f * 1.12, 0, 1); if (f > .02) poe(c, n[1], x, y, k); }); c.globalAlpha = 1;
  c.strokeStyle = 'rgba(40,24,60,.55)'; c.lineWidth = 1.8; for (let i = 0; i < 5; i++) { const x = ((vt * 15 + i * 21) % 520) - 60, y = H * .38 + i * 9 + Math.sin(vt + i) * 5, b = Math.sin(vt * 8 + i) * 3; c.beginPath(); c.moveTo(x - 6, y - b); c.quadraticCurveTo(x - 2, y - 3, x, y); c.quadraticCurveTo(x + 2, y - 3, x + 6, y - b); c.stroke(); }
  c.drawImage(bairro, -12, H - ALT, W + 24, ALT); c.fillStyle = '#392c4c'; c.fillRect(-12, H, W + 24, 14);
}
// quem segura a linha: corpo inclina, braços vão ao carretel, rosto muda com o duelo
function gente(c, p) {
  const q = p.q, E = q.peq ? 1.14 : q.forte ? 1.42 : 1.3, larg = q.forte ? 11 : 8, l = p.lado < 0 ? -1 : 1, pux = puxao(p), y = pe(), triste = p.humor === 'triste', x = p.ax, cam = p.t > 1.5 ? Math.sin(p.t * 11) * 4 : 0, bravo = p.prep > 0 || p.plano === 'ataca', feliz = p.festa > 0 || !triste && !bravo;
  c.fillStyle = 'rgba(20,8,40,.32)'; c.beginPath(); c.ellipse(x, y + 1, 20, 4.4, 0, 0, 7); c.fill(); c.save(); c.translate(x, y - pulo(p)); c.scale(E, E); c.lineCap = c.lineJoin = 'round';
  const L = (w, k, ...a) => { c.strokeStyle = k; c.lineWidth = w; c.beginPath(); c.moveTo(a[0], a[1]); for (let i = 2; i < a.length; i += 2) c.lineTo(a[i], a[i + 1]); c.stroke(); }, B = (k, X, Y, r, r2 = r, a0 = 0, a1 = 7) => { c.fillStyle = k; c.beginPath(); c.ellipse(X, Y, r, r2, 0, a0, a1); c.fill(); }, R = (k, X, Y, w, h, r) => { c.fillStyle = k; c.beginPath(); c.roundRect(X, Y, w, h, r); c.fill(); };
  const e1 = -5 - l * pux * 3 + cam, e2 = 5 - l * pux * 3 - cam; L(5, q.pele, -4, -14, e1, -3); L(5, q.pele, 4, -14, e2, -3); L(4.6, '#fff', e1 - 1, -1.6, e1 + l * 3, -1.6); L(4.6, '#fff', e2 - 1, -1.6, e2 + l * 3, -1.6);
  if (q.cab === 'coque') { c.fillStyle = q.cor[0]; c.beginPath(); c.moveTo(-7, -22); c.lineTo(7, -22); c.lineTo(11, -7); c.lineTo(-11, -7); c.fill(); } else { L(8.6, '#2b3a67', -3, -19, -4, -12.5); L(8.6, '#2b3a67', 3, -19, 4, -12.5); }
  const inc = triste ? 0 : clamp((p.x - x) / 260, -.3, .3) * .5 - l * pux * .2, ox = Math.sin(inc) * 17, oy = -17 - Math.cos(inc) * 16;
  const M = mao(p), mx = triste ? l * 10 : (M[0] - x) / E, my = triste ? -20 : (M[1] - y + pulo(p)) / E;
  c.save(); c.translate(0, -17); c.rotate(inc); c.translate(0, 17);
  R(p === eu ? '#ffd23e' : q.cor[0], -larg, -36, larg * 2, 19, 5); R('rgba(30,8,50,.18)', l > 0 ? -larg : larg - 5, -36, 5, 19, 4); if (p === eu) { c.fillStyle = '#1b57c4'; c.fillRect(-larg, -29, larg * 2, 4); } else if (q.m === 1 || q.m === 4) { c.fillStyle = q.cor[1]; c.fillRect(-larg, -30, larg * 2, 3.4); } if (q.cab === 'coque') R('#fff3e2', -5, -31, 10, 20, 3);
  c.translate(0, triste ? -43 : -44.5); c.scale(l, 1); if (triste) c.rotate(.22);
  const CAB = '#2a1720', c0 = q.cor[0];
  if (q.cab === 'rabo') { B(CAB, -9, 1, 4, 8.5); } if (q.cab === 'trancas') { L(4, CAB, -7, 0, -9, 7, -8, 15); L(4, CAB, -2, 2, -4, 9, -3, 16); B(q.cor[0], -8, 16, 2.4); B(q.cor[0], -3, 17, 2.4); } if (q.cab === 'black') B(CAB, -1, -4, 13, 12); if (q.cab === 'coque') { B('#a99bb0', -8, -9, 5.4); B('#cfc6d2', -8.500, -9.500, 4.4); }
  B(q.pele, 0, 0, 9); B(q.pele, -5, 1.5, 2.4, 3);
  if (q.cab === 'bone') { B(p === eu ? '#1b57c4' : c0, 0, -2, 9.4, 9, Math.PI, 0); R(p === eu ? '#1b57c4' : c0, 2, -5, 13, 3.6, 1.8); if (p === eu) B('#ffd23e', 2, -7, 2.2); }
  if (q.cab === 'rabo') { B(CAB, -1, -2, 9.4, 8.6, Math.PI, 0); L(3.4, c0, -8, -6, -6, -1); } if (q.cab === 'trancas') { B(CAB, -1, -2, 9.4, 8.6, Math.PI, 0); }
  if (q.cab === 'chapeu') { R('#d9b36b', -14, -5.500, 28, 3.6, 1.8); R('#e8c684', -8, -13, 16, 9, 4); c.fillStyle = '#7a3b2a'; c.fillRect(-8, -7.6, 16, 2.4); L(3, '#efe9ea', 3, 4, 8, 4.4); }
  if (q.cab === 'barba') { B(CAB, 1, 4, 8.4, 6, 0, Math.PI); B(CAB, 0, -3, 9.4, 7, Math.PI, 0); } if (q.cab === 'faixa') { B(CAB, -1, -1, 10.4, 10, Math.PI, 0); B(CAB, -8, 3, 4, 6); L(3.2, '#fff', -9, -3.4, 8.4, -3.4); }
  if (q.cab === 'balde') { R(c0, -8, -12, 16, 9, 4); c.fillStyle = c0; c.beginPath(); c.moveTo(-8, -6); c.lineTo(8, -6); c.lineTo(13, 0); c.lineTo(-13, 0); c.fill(); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(-8, -6.6, 16, 1.6); }
  if (q.cab === 'coque') { B('#cfc6d2', -1, -2, 9.6, 8.6, Math.PI, 0); } if (q.cab === 'fone') { B(CAB, 0, -2, 9.2, 7.4, Math.PI, 0); c.strokeStyle = c0; c.lineWidth = 2.8; c.beginPath(); c.arc(-1, 0, 10.4, 3.5, 5.9); c.stroke(); B(c0, -3.5, 1.5, 3.8, 4.8); }
  // rosto
  const T = '#1c1018', oy2 = q.cab === 'balde' ? 2 : .4; B('#fff', 3.2, oy2, 2, 2.3); B('#fff', 7.2, oy2, 1.5, 2.1); B(T, 3.9, oy2 + (triste ? .7 : -.4), 1.1, 1.3); B(T, 7.5, oy2 + (triste ? .7 : -.4), .9, 1.2);
  if (bravo && !triste) { L(1.5, T, 1, -3.4, 4.8, -1.8); L(1.5, T, 9, -3.4, 6.6, -1.8); } if (q.cab === 'coque') { c.strokeStyle = '#3b2a55'; c.lineWidth = 1; c.beginPath(); c.arc(3.2, .4, 3, 0, 7); c.moveTo(9.6, .4); c.arc(7.3, .4, 2.4, 0, 7); c.stroke(); }
  c.strokeStyle = c.fillStyle = q.cab === 'barba' ? '#fff' : T; c.lineWidth = 1.4; c.beginPath(); if (triste) c.arc(5, 7, 2.2, 3.5, 5.9); else if (p.festa > 0) c.arc(5, 3.6, 2.8, 0, Math.PI); else if (feliz) c.arc(4.8, 2.8, 2.4, .5, 2.7); else { c.moveTo(3, 5); c.lineTo(7, 4.6); } p.festa > 0 && !triste ? c.fill() : c.stroke(); c.restore();
  // braços e carretel
  const s1 = ox - larg * .7, s2 = ox + larg * .7, D = q.pele; if (triste && !(p.t > 1.5)) { L(4.6, D, s1, oy, s1 - 6, oy - 8, -6, -51); L(4.6, D, s2, oy, s2 + 6, oy - 8, 6, -51); } else { if (p.festa > 0) L(4.6, D, l > 0 ? s1 : s2, oy, -l * 13, oy - 9, -l * 12, oy - 21); else L(4.6, D, l > 0 ? s1 : s2, oy, l * 3, oy + 9, mx - l * 3, my + 3); L(4.6, D, l > 0 ? s2 : s1, oy, l * 11, oy + 8, mx, my + 2); }
  c.translate(triste ? l * 13 : mx, triste ? -4 : my); if (triste) { c.fillStyle = 'rgba(20,8,40,.2)'; } B('#7a4a22', 0, 0, 6); B('#e9bf74', 0, 0, 4.8); c.rotate(p.giro * l); L(1.5, '#8f5a2a', -4, 0, 4, 0); L(1.5, '#8f5a2a', 0, -4, 0, 4); B(q.cor[0], 0, 0, 1.8); c.restore();
}
function balao(c, p) {
  if (!(p.falaT > 0)) return; const some = [eu, ...caidas].some(q => q.y > pe() - 185 && Math.abs(q.x - p.ax) < 130) || riv.some(r => r.cruz && r.cruz[1] > pe() - 185); p.ba = clamp((p.ba || 0) + (some ? -.12 : .12), 0, 1); const a = clamp(p.falaT * 5, 0, 1) * p.ba; if (a < .02) return; c.font = `700 ${LETRA}px Gabarito,sans-serif`; const w = c.measureText(p.fala).width + 20, x = clamp(p.ax, w / 2 + 8, W - w / 2 - 8), y = pe() - 106, bx = clamp(p.ax, x - w / 2 + 14, x + w / 2 - 14); c.globalAlpha = a; c.fillStyle = '#fff'; c.strokeStyle = '#241a3c'; c.lineWidth = 2; c.beginPath(); c.roundRect(x - w / 2, y - 14, w, 28, 11); c.stroke(); c.fill(); c.beginPath(); c.moveTo(bx - 7, y + 13); c.lineTo(bx, y + 23); c.lineTo(bx + 7, y + 13); c.stroke(); c.fill(); c.fillStyle = '#241a3c'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(p.fala, x, y + .5); c.globalAlpha = 1;
}
// cabo de guerra no cruzamento: dourado é você, a outra cor é o rival
let ouro, brasa;
function faisca(c, r) { const [x, y] = r.cruz; ouro = ouro || luz(46, '255,226,120', .95); brasa = brasa || luz(46, '255,84,84', .95); poe(c, r.sinal < 0 ? brasa : ouro, x - 46, y - 46); c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill(); }
// em cima da pipa, onde o dedo não tapa
const rotulo = () => eu.y > TOPO + 40 ? [clamp(eu.x, 84, W - 84), eu.y - 70] : [eu.x > W / 2 ? eu.x - 130 : eu.x + 130, eu.y];
function duelo(c, r) {
  const [x, y] = r.onde; c.globalAlpha = clamp(r.mostra * 6, 0, 1);
  const w = 92, X = clamp(x, 72, W - 72), Y = y > chao() - 130 ? y - 62 : y + 30, u = clamp(.5 + r.vant * .42, .06, .94); c.fillStyle = 'rgba(10,14,34,.92)'; c.beginPath(); c.roundRect(X - w / 2 - 4, Y - 4, w + 8, 18, 9); c.fill(); c.save(); c.beginPath(); c.roundRect(X - w / 2, Y, w, 10, 5); c.clip(); c.fillStyle = '#ffd23e'; c.fillRect(X - w / 2, Y, w * u, 10); c.fillStyle = '#ff5d5d'; c.fillRect(X - w / 2 + w * u, Y, w, 10); c.restore(); c.fillStyle = '#fff'; c.strokeStyle = '#0a0e22'; c.lineWidth = 2; c.beginPath(); c.roundRect(X - w / 2 + w * u - 3, Y - 5, 6, 20, 3); c.fill(); c.stroke();
  if (r.cruz) { const ok = eu.forca > .85; escreve(c, preso() ? 'Mude de lugar!' : ok ? (dedo ? 'Solte!' : 'Toque e solte!') : 'Espere…', ...rotulo(), ok ? LETRA + 9 : LETRA + 2, ok ? '#ffd23e' : '#fff'); }; c.globalAlpha = 1;
}
function dica(c, s, cor = '#fff') { c.font = `${LETRA + 2}px Bungee,Gabarito,sans-serif`; const w = Math.min(W - 16, c.measureText(s).width + 28), y = K.H - 36; c.fillStyle = 'rgba(10,14,34,.86)'; c.beginPath(); c.roundRect(W / 2 - w / 2, y - 15, w, 30, 12); c.fill(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = cor; c.fillText(s, W / 2, y + 1, W - 40); }
const vaga = i => [28 + i * 33.4, K.H - 34];
function varal(c) { if (!trofeus.length && !voando.length) return; c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(0, K.H - 50); c.quadraticCurveTo(W / 2, K.H - 42, W, K.H - 50); c.stroke(); trofeus.forEach((q, i) => { const [x, y] = vaga(i); c.save(); c.translate(x, y - 12); c.rotate(calmo ? 0 : Math.sin(t * 2 + i) * .08); poe(c, arte(q), -36 * .46, -2, .46); c.fillStyle = '#e9bf74'; c.fillRect(-1.6, -3, 3.2, 7); c.restore(); }); }
function desenha(c) {
  ceu(c); varal(c); for (const s of sai) gente(c, s); for (const r of riv) gente(c, r); gente(c, eu);
  for (const q of caidas) { c.strokeStyle = 'rgba(12,40,50,.5)'; c.lineWidth = 5; c.setLineDash([9, 8.6]); c.lineDashOffset = calmo ? 0 : -t * 14; c.beginPath(); c.arc(q.x, q.y, 42, 0, 6.2832); c.stroke(); c.strokeStyle = '#8dffd0'; c.lineWidth = 2.8; c.stroke(); c.setLineDash([]); pipa(c, q); }
  const jogo = J && J.estado() === 'jogo'; for (const r of riv) linha(c, r); if (eu.linha > 0) linha(c, eu); if (jogo) for (const r of riv) if (r.cruz) faisca(c, r);
  for (const k of cordas) { c.globalAlpha = clamp((k.vida - k.t) * 1.6, 0, 1); c.beginPath(); c.moveTo(k.o[0][0], k.o[0][1]); for (let i = 1; i < k.o.length - 1; i++) { const a = k.o[i], b = k.o[i + 1]; c.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } c.strokeStyle = k.cor; c.lineWidth = 3.4; c.stroke(); c.strokeStyle = '#fffdf0'; c.lineWidth = 1.3; c.stroke(); c.globalAlpha = 1; }
  for (const r of riv) { pipa(c, r, r.q.peq ? .92 : r.q.forte ? 1.12 : 1); if (r.y > TOPO - 20) { c.font = `700 ${LETRA}px Gabarito,sans-serif`; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.lineJoin = 'round'; const w = c.measureText(r.nome).width / 2 + 6, x = clamp(r.x, w, W - w), y = r.y - 45; c.lineWidth = 4; c.strokeStyle = 'rgba(10,14,34,.9)'; c.strokeText(r.nome, x, y); c.fillStyle = '#fff'; c.fillText(r.nome, x, y); barra(c, clamp(r.x, 27, W - 27), r.y - 39, 46, r.linha, '#ff7a6a'); if (r.prep > 0) escreve(c, '!', r.x + (r.x > W - 60 ? -40 : 40), r.y - 14, 26, '#ff9a8f'); } }
  if (jogo && dedo && !eu.ima && Math.hypot(eu.alvo[0] - eu.x, eu.alvo[1] - eu.y) > 46) { c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2.4; c.beginPath(); c.arc(eu.alvo[0], eu.alvo[1], 15, 0, 7); c.stroke(); }
  pipa(c, eu, 1.16); if (eu.linha > 0) { barra(c, eu.x, eu.y - 48, 56, eu.linha, eu.linha < .35 ? '#ff5d5d' : '#7ef0c0', 6); if (eu.forca < .96) barra(c, eu.x, eu.y - 38, 44, eu.forca, '#ffd23e', 3.5); }
  if (jogo) for (const r of riv) if (r.mostra > 0) duelo(c, r);
  vinheta(c, .24);
  for (const p of papeis) { c.save(); c.globalAlpha = clamp((p.d - p.t) * 2.5, 0, 1); c.translate(p.x, p.y); c.rotate(p.a); c.scale(1, Math.cos(p.f + p.t * 7)); c.fillStyle = p.cor; c.beginPath(); c.moveTo(-p.r, -p.r * .7); c.lineTo(p.r, -p.r * .3); c.lineTo(p.r * .1, p.r); c.fill(); c.restore(); }
  for (const o of ondas) { const u = o.t / .5, r = 12 + 60 * (1 - (1 - u) * (1 - u)); c.globalAlpha = 1 - u; c.strokeStyle = o.cor; c.lineWidth = 6 * (1 - u) + 1; c.beginPath(); c.arc(o.x, o.y, r, 0, 7); c.stroke(); } c.globalAlpha = 1;
  for (const v of voando) { const u = v.t * v.t * (3 - 2 * v.t), [X, Y] = vaga(Math.min(10, trofeus.length)), k = lerp(1, .46, u); c.save(); c.translate(lerp(v.x, X, u), lerp(v.y, Y, u) - Math.sin(u * Math.PI) * 60); c.rotate(calmo ? 0 : u * 6.283); poe(c, arte(v.q), -36 * k, -32 * k, k); c.restore(); }
  for (const s of sai) balao(c, s); for (const r of riv) balao(c, r); fx.parts(c); fx.textos(c);
  if (jogo) { if (cortes === 0 && t < 20) dica(c, riv.some(r => r.cruz) ? 'Solte o dedo para puxar!' : riv.some(r => r.entrou) ? 'Leve a pipa até cruzar as linhas' : 'A pipa vai para onde está seu dedo'); else if (!pegou && caidas.length) dica(c, 'Toque na pipa que cai!', '#8dffd0'); }
}
function ocioso(dt) {
  t += dt; for (const r of riv) { r.ax += (r.casa - r.ax) * Math.min(1, dt * 5); voa(r, dt, 160); r.cruz = null; r.prep = r.mostra = 0; } for (const q of caidas) { q.y += 90 * dt; rabiola(q, dt); } efeitos(dt);
  if (eu.linha <= 0) { eu.vy = Math.min(80, eu.vy + 60 * dt); eu.x = clamp(eu.x + Math.sin(t * 3) * 50 * dt, BORDA, W - BORDA); eu.y += eu.vy * dt; eu.ang = Math.sin(t * 3) * .9; rabiola(eu, dt); return; }
  eu.alvo = [W * (.5 + .28 * Math.sin(t * .8)), K.H * .28 + Math.sin(t * 1.7) * 36]; voa(eu, dt, 300);
}
// a pipa nunca sobe para trás do placar, nem com o recorte do iPhone
function mede() { LETRA = Math.max(15, 12.2 * W / Math.min(innerWidth, innerHeight * .64)); const h = document.getElementById('hud'); if (h) { const r = h.querySelector('.ic').getBoundingClientRect(); TOPO = Math.max(112, r.bottom * K.H / innerHeight + 62); } }
var J = null;
J = K.Jogo({ id: 'pipa', nome: 'Rei da Pipa', espera: 1250, unidade: 'Pontos', ultimoDedo: 1, como: 'A pipa vai para onde está seu dedo. Cruze a linha do rival e solte o dedo para puxar. Depois toque na pipa que cai.', novo, passo, desenha, ocioso, mede,
  titulos: ['Aprendiz de laje', 'Boa de linha', 'Terror do bairro', 'Rei da Pipa'], metas: [
    { t: 'Corte 1 pipa', n: 1, v: () => cortes }, { t: 'Pegue 1 pipa que cai', n: 1, v: () => pegou }, { t: 'Corte 4 pipas numa partida', n: 4, v: () => cortes },
    { t: 'Pegue 4 pipas numa partida', n: 4, v: () => pegou }, { t: 'Faça 2.500 pontos', n: 2500, v: () => pontos }, { t: 'Corte 8 pipas numa partida', n: 8, v: () => cortes },
    { t: 'Pegue 8 pipas numa partida', n: 8, v: () => pegou }, { t: 'Faça 5.000 pontos', n: 5000, v: () => pontos }, { t: 'Corte 14 pipas numa partida', n: 14, v: () => cortes }, { t: 'Faça 10.000 pontos', n: 10000, v: () => pontos }],
  hud: () => [['tempo', Math.ceil(tempo)], ['pontos', pontos]],
desce: (x, y) => { dedo = [x, y]; guia(x, y); }, move: (x, y) => { if (!dedo) return; dedo = [x, y]; guia(x, y); }, sobe: () => { if (dedo && J.estado() === 'jogo') eu.quer = .4; dedo = null; } });
J.t = () => ({ eu, riv, caidas, tempo, cortes, pontos, nivel });
})();
