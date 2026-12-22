// Falta de Craque: a bola segue o traço do dedo. O goleiro lê só o começo da curva.
(function () {
'use strict';
const { W, clamp, lerp, rnd, som, treme, fx, escreve } = K;
let fase, gols, erros, pontos, seguida, t, traco, voo, gol, bola, barreira, alvo, goleiro, espera, msg, torc, vento;
const hor = () => K.H * .235, bolaY = () => K.H - 118;
const esc = y => (y - hor()) / (bolaY() - hor());
function novo() { fase = 0; gols = erros = pontos = seguida = 0; t = 0; torc = 0; monta(); }
function monta() {
  const d = Math.min(1, fase / 14), y = K.H * lerp(.385, .35, d), s = esc(y), g = { y, s, x: W / 2 + (fase > 2 ? rnd(-26, 26) : 0), w: 930 * s, h: 365 * s }; gol = g;
  bola = { x: fase < 2 ? W / 2 : rnd(.24, .76) * W, y: bolaY() }; traco = []; voo = null; espera = 0; msg = null; vento = 0;
  const n = fase < 1 ? 0 : Math.min(5, 1 + Math.ceil(fase / 2.4)), by = lerp(bola.y, y, .56), bs = esc(by), pw = 58 * bs, cx = lerp(bola.x, g.x + rnd(-40, 40), .56);
  barreira = { y: by, s: bs, pw, h: 215 * bs, pula: fase > 7 ? 46 * bs : fase > 4 ? 22 * bs : 0, j: Array.from({ length: n }, (_, i) => cx + (i - (n - 1) / 2) * pw), alt: 0 };
  const lados = [[-.36, .74], [.36, .74], [-.37, .26], [.37, .26], [.3, .5], [-.3, .5]], a = lados[Math.random() * lados.length | 0]; alvo = { x: g.x + a[0] * g.w, y: g.y - a[1] * g.h, r: lerp(31, 22, d), move: fase > 9 ? 1 : 0, bx: g.x + a[0] * g.w };
  goleiro = { x: g.x, y: 0, dx: 0, vel: lerp(34, 170, d), alc: lerp(19, 33, d), reac: lerp(.5, .24, d), ang: 0, pulo: 0 };
}
function chuta(dur) {
  // traço: tira o começo parado, alisa e mede
  let p = [[bola.x, bola.y]]; for (const q of traco) { const u = p[p.length - 1]; if (Math.hypot(q[0] - u[0], q[1] - u[1]) > 5) p.push(q); }
  const f = p[p.length - 1]; if (p.length < 3 || bola.y - f[1] < 120) { traco = []; msg = ['Puxe até o gol', '#fff']; espera = 0; return; }
  for (let k = 0; k < 3; k++) p = p.map((q, i) => i && i < p.length - 1 ? [(p[i - 1][0] + q[0] * 2 + p[i + 1][0]) / 4, (p[i - 1][1] + q[1] * 2 + p[i + 1][1]) / 4] : q);
  // passou do gol: continua; parou antes: segue na mesma direção até o gol
  const topo = gol.y - gol.h * 1.5; if (f[1] > gol.y - 2) { const a = p[Math.max(0, p.length - 5)], dy = f[1] - a[1]; if (dy >= -2) { traco = []; msg = ['Puxe até o gol', '#fff']; return; } const k = (gol.y - gol.h * .3 - f[1]) / dy; p.push([f[0] + (f[0] - a[0]) * k, gol.y - gol.h * .3]); }
  const ult = p[p.length - 1]; if (ult[1] < topo) ult[1] = topo;
  const ac = [0]; for (let i = 1; i < p.length; i++) ac.push(ac[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
  const forca = clamp(ac[ac.length - 1] / Math.max(.12, dur) / 1500, 0, 1); voo = { p, ac, tot: ac[ac.length - 1], q: 0, dur: lerp(1.25, .66, forca), forca, u: 0, bateu: 0, rot: 0 };
  const erro = Math.max(0, forca - .72) * 46; if (erro) { const ex = rnd(-erro, erro), ey = rnd(-erro, erro) * .6; p.forEach((q, i) => { const k = (ac[i] / voo.tot) ** 2; q[0] += ex * k; q[1] += ey * k; }); }
  const c0 = em(.12), c1 = em(.4), k = (gol.y - c0[1]) / Math.min(-1, c1[1] - c0[1]); voo.le = c0[0] + (c1[0] - c0[0]) * Math.min(k, 3); 
  som.baque(); som.chia(1800, .12, .3); treme(25); fx.solta(bola.x, bola.y + 12, 10, ['#6fbf4d', '#3c7a2c'], 130); fx.treme(3 + forca * 4); barreira.alt = 0;
}
function em(u) { const d = u * voo.tot; let i = 1; while (i < voo.ac.length - 1 && voo.ac[i] < d) i++; const a = voo.ac[i - 1], b = voo.ac[i], k = b > a ? clamp((d - a) / (b - a), 0, 1) : 1; return [lerp(voo.p[i - 1][0], voo.p[i][0], k), lerp(voo.p[i - 1][1], voo.p[i][1], k)]; }
// profundidade: tempo constante em 3D vira escala na tela
const escala = q => 1 / (1 + (1 / gol.s - 1) * q);
const chaoDe = s => hor() + (bolaY() - hor()) * s;
function posBola() { const s = escala(voo.q), u = clamp((bola.y - chaoDe(s)) / (bola.y - gol.y), 0, 1), [x, y] = em(u); return { x, y: Math.min(y, chaoDe(s)), s, chao: chaoDe(s) }; }
function passo(dt) {
  t += dt; torc = Math.max(0, torc - dt); if (alvo.move) alvo.x = alvo.bx + Math.sin(t * 1.4) * 22;
  if (!voo) { goleiro.x = gol.x + Math.sin(t * 1.6) * 9; if (msg && (espera += dt) > 1.3) { msg = null; espera = 0; } return; }
  if (voo.fim) { espera -= dt; voo.cai && (voo.vy += 700 * dt, voo.cai.x += voo.vx * dt, voo.cai.y = Math.min(voo.cai.y + voo.vy * dt, voo.piso)); if (espera <= 0) { J.vagar(1); if (erros >= 3) { espera = 9; return J.fim(pontos, `Você fez ${gols} ${gols === 1 ? 'gol' : 'gols'}. Três erros encerram a partida.`); } monta(); } return; }
  const antes = escala(voo.q); voo.q = Math.min(1, voo.q + dt / voo.dur); voo.rot += dt * 14; const b = posBola(); voo.b = b; (voo.rastro = voo.rastro || []).push([b.x, b.y, b.s]); if (voo.rastro.length > 16) voo.rastro.shift();
  const tq = voo.q * voo.dur; barreira.alt = barreira.pula * Math.sin(clamp(voo.q / .75, 0, 1) * Math.PI);
  if (tq > goleiro.reac) { const pre = voo.q > .72 ? lerp(voo.le, em(1)[0], .45) : voo.le, lx = gol.w / 2 - 6, ax = clamp(pre, gol.x - lx, gol.x + lx), dx = clamp(ax - goleiro.x, -goleiro.vel * dt, goleiro.vel * dt); goleiro.x += dx; goleiro.dx = dx / dt; goleiro.pulo = Math.min(1, goleiro.pulo + dt * 2.6); goleiro.ang += (clamp(goleiro.dx / 150, -1, 1) * 1.15 - goleiro.ang) * dt * 7; }
  if (antes > barreira.s && b.s <= barreira.s && barreira.j.some(x => Math.abs(b.x - x) < barreira.pw * .5 + 5) && b.y > barreira.y - barreira.h - barreira.alt) return acaba('Na barreira!', 0, b, 1);
  const alto = voo.q > .7 && em(1)[0]; if (alto && Math.abs(em(1)[0] - gol.x) < gol.w / 2 && em(1)[1] > gol.y - gol.h) J.vagar(.45);
  if (voo.q >= 1) {
    const x = b.x, y = b.y, gx = Math.abs(x - gol.x), hw = gol.w / 2, mx = goleiro.x + Math.sin(goleiro.ang) * 40, my = gol.y - 22 - Math.cos(goleiro.ang) * 40 - goleiro.pulo * (1 - Math.abs(goleiro.ang) / 1.3) * 10;
    const trave = (Math.abs(gx - hw) < 4.5 && y > gol.y - gol.h - 4) || (Math.abs(y - (gol.y - gol.h)) < 4.5 && gx < hw + 4);
    if (trave) return acaba('Na trave!', 0, b, 2); if (gx > hw || y < gol.y - gol.h) return acaba('Pra fora!', 0, b, 3);
    if (Math.hypot(x - mx, (y - my) * .9) < goleiro.alc || Math.hypot(x - goleiro.x, y - (gol.y - 28)) < goleiro.alc * .75) return acaba('Defendeu!', 0, b, 4);
    const no = Math.hypot(x - alvo.x, y - alvo.y) < alvo.r + 5, gav = !no && gx > hw * .74 && y < gol.y - gol.h * .7; acaba(no ? 'Na mosca!' : gav ? 'Na gaveta!' : 'Gol!', no ? 3 : gav ? 2 : 1, b);
  }
}
function acaba(s, g, b, tipo) {
  voo.fim = true; voo.cai = { x: b.x, y: b.y, s: b.s }; voo.piso = b.chao; J.vagar(1);
  if (g) { seguida++; gols++; const p = g * 100 * Math.min(5, seguida); pontos += p; torc = 1.6; espera = 1.7; voo.vx = 0; voo.vy = -20; voo.rede = 1; msg = [s, '#ffe14a']; fx.texto(W / 2, gol.y + 58, '+' + p + (seguida > 1 ? '  x' + Math.min(5, seguida) : ''), '#fff', 26); fx.solta(b.x, b.y, 34, ['#ffe14a', '#fff', '#35d07f', '#3aa0ff'], 260); som.festa(); for (let i = 0; i < 5; i++) som.chia(900 + i * 130, .48, .16, i * .16); treme([30, 30, 70]); fx.treme(6); fase++; }
  else { seguida = 0; erros++; espera = 1.35; voo.vx = tipo === 1 ? rnd(-70, 70) : tipo === 2 ? rnd(-90, 90) : tipo === 4 ? goleiro.dx * .5 : 0; voo.vy = tipo === 3 ? -60 : -90; msg = [s, '#ff9c8a']; tipo === 2 ? som.nota(880, .5, .3, 'square', 860) : som.baque(); som.erro(); treme(60); fx.treme(4); }
}
function boneco(c, x, y, h, cor, o = {}) { c.save(); c.translate(x, y); c.rotate(o.ang || 0); const u = h / 10; c.fillStyle = '#1d2030'; c.fillRect(-1.5 * u, -4.6 * u, 1.2 * u, 4.6 * u); c.fillRect(.3 * u, -4.6 * u, 1.2 * u, 4.6 * u); c.fillStyle = cor; c.beginPath(); c.roundRect(-1.9 * u, -8 * u, 3.8 * u, 4 * u, u * .7); c.fill(); if (o.bracos) { c.fillRect(-2.5 * u, -11.2 * u, 1 * u, 4 * u); c.fillRect(1.5 * u, -11.2 * u, 1 * u, 4 * u); c.fillStyle = '#fff'; c.fillRect(-2.8 * u, -12.2 * u, 1.6 * u, 1.5 * u); c.fillRect(1.2 * u, -12.2 * u, 1.6 * u, 1.5 * u); } else { c.fillStyle = '#7a4a2e'; c.fillRect(-1.1 * u, -4.6 * u, 2.2 * u, 1.1 * u); } c.fillStyle = o.pele || '#8a5434'; c.beginPath(); c.arc(0, -9 * u, 1.15 * u, 0, 7); c.fill(); c.fillStyle = '#241812'; c.beginPath(); c.arc(0, -9.3 * u, 1.15 * u, Math.PI, 0); c.fill(); c.restore(); }
function bolaD(c, x, y, r, a) { c.save(); c.translate(x, y); c.fillStyle = '#fff'; c.strokeStyle = '#1c2030'; c.lineWidth = Math.max(1, r * .1); c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.stroke(); c.rotate(a); c.fillStyle = '#1c2030'; c.beginPath(); for (let i = 0; i < 5; i++) c.lineTo(Math.cos(i * 1.257) * r * .38, Math.sin(i * 1.257) * r * .38); c.fill(); for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(Math.cos(i * 1.257) * r * .85, Math.sin(i * 1.257) * r * .85, r * .19, 0, 7); c.fill(); } c.restore(); }
function desenha(c) {
  const H = K.H, h = hor(), g = gol; let q = c.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#0b1535'); q.addColorStop(1, '#233f7c'); c.fillStyle = q; c.fillRect(-12, -12, W + 24, h + 24);
  // arquibancada
  c.fillStyle = '#18254d'; c.fillRect(-12, h - 92, W + 24, 104); for (let r = 0; r < 7; r++) for (let i = 0; i < 34; i++) { const k = (i * 31 + r * 17) % 7, pulo = torc > 0 ? Math.abs(Math.sin(t * 13 + i * 1.7 + r)) * 7 : Math.sin(t * 2 + i + r) * .8; c.fillStyle = ['#e8c23a', '#2fa866', '#f4f4f4', '#e8c23a', '#3a7fd6', '#d95040', '#2fa866'][k]; c.beginPath(); c.arc(i * 12 + (r % 2) * 6 - 4, h - 84 + r * 12.5 - pulo, 4.3, 0, 7); c.fill(); }
  c.fillStyle = '#0d1a3c'; c.fillRect(-12, h - 5, W + 24, 9); [[34, -1], [W - 34, 1]].forEach(([x]) => { c.fillStyle = '#c9d4ee'; c.fillRect(x - 2, h - 112, 4, 26); c.fillStyle = '#fffbe0'; c.fillRect(x - 24, h - 118, 48, 15); });
  q = c.createLinearGradient(0, h, 0, H); q.addColorStop(0, '#2b8a45'); q.addColorStop(1, '#1f6d35'); c.fillStyle = q; c.fillRect(-12, h + 3, W + 24, H - h + 12); c.fillStyle = 'rgba(255,255,255,.055)'; for (let i = 0; i < 9; i += 2) { const a = chaoDe(1.35 / (1 + i * .42)), b = chaoDe(1.35 / (1.42 + i * .42)); c.fillRect(-12, b, W + 24, a - b); }
  c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-12, g.y); c.lineTo(W + 12, g.y); const ay = chaoDe(g.s * 1.75), aw = g.w * .82; c.moveTo(g.x - aw, g.y); c.lineTo(g.x - aw * 1.5, ay); c.lineTo(g.x + aw * 1.5, ay); c.lineTo(g.x + aw, g.y); c.stroke();
  // gol e rede
  const x0 = g.x - g.w / 2, x1 = g.x + g.w / 2, y0 = g.y - g.h; c.fillStyle = 'rgba(8,14,34,.35)'; c.fillRect(x0, y0, g.w, g.h); c.strokeStyle = 'rgba(255,255,255,.34)'; c.lineWidth = 1; c.beginPath(); const inc = voo && voo.rede ? voo.cai : null, est = (x, y) => { if (!inc) return [x, y]; const d = Math.hypot(x - inc.x, y - inc.y), k = Math.max(0, 1 - d / 60) * 9 * clamp(espera, 0, 1); return [x, y - k]; }; for (let x = x0; x <= x1 + 1; x += 11) for (let y = y0; y < g.y; y += 10) { c.moveTo(...est(x, y)); c.lineTo(...est(x, Math.min(g.y, y + 10))); } for (let y = y0 + 10; y < g.y; y += 10) for (let x = x0; x < x1 - 2; x += 11) { c.moveTo(...est(x, y)); c.lineTo(...est(Math.min(x1, x + 11), y)); } c.stroke();
  const atras = voo && voo.rede; if (!(atras)) { c.strokeStyle = '#ffe14a'; c.lineWidth = 3; c.beginPath(); c.arc(alvo.x, alvo.y, alvo.r + Math.sin(t * 5), 0, 7); c.stroke(); c.fillStyle = 'rgba(255,225,74,.38)'; c.beginPath(); c.arc(alvo.x, alvo.y, alvo.r * .5, 0, 7); c.fill(); }
  const rBola = s => Math.max(5.5, 19 * s), bola2 = () => { const b = voo && (voo.cai || voo.b) || { x: bola.x, y: bola.y, s: 1, chao: bola.y }, s = b.s, ch = voo && voo.cai ? voo.piso : b.chao; c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(b.x, ch + 14 * s, 19 * s, 6 * s, 0, 0, 7); c.fill(); if (voo && voo.rastro && !voo.cai) voo.rastro.forEach((r, i) => { c.globalAlpha = i / 34; c.fillStyle = '#fff'; c.beginPath(); c.arc(r[0], r[1], 15 * r[2], 0, 7); c.fill(); }); c.globalAlpha = 1; bolaD(c, b.x, b.y, rBola(s), voo ? voo.rot : 0); };
  if (atras) bola2();
  const hg = 365 * g.s * .8; boneco(c, goleiro.x, g.y + 1 - goleiro.pulo * Math.abs(goleiro.ang) * 9, hg * .82, '#ff7a1f', { ang: goleiro.ang, bracos: 1 });
  c.strokeStyle = '#fff'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, g.y); c.lineTo(x0, y0); c.lineTo(x1, y0); c.lineTo(x1, g.y); c.stroke();
  const bs = voo && (voo.cai || voo.b) ? (voo.cai || voo.b).s : 1, wall = () => barreira.j.forEach((x, i) => { c.fillStyle = 'rgba(0,0,0,.28)'; c.beginPath(); c.ellipse(x, barreira.y + 2, barreira.pw * .5, 5, 0, 0, 7); c.fill(); boneco(c, x, barreira.y - barreira.alt, barreira.h, '#d23b48', { pele: ['#8a5434', '#d6a077', '#5d3520'][i % 3] }); });
  if (!atras && bs < barreira.s) { bola2(); wall(); } else { wall(); if (!atras) bola2(); }
  if (traco.length > 1 && !voo) { c.strokeStyle = '#ffe14a'; c.lineWidth = 6; c.lineCap = c.lineJoin = 'round'; c.setLineDash([2, 13]); c.beginPath(); c.moveTo(bola.x, bola.y); traco.forEach(p => c.lineTo(...p)); c.stroke(); c.setLineDash([]); }
  if (!voo && !traco.length && fase < 2) { const k = (t * .7) % 1.25, y = lerp(bola.y, alvo.y, Math.min(1, k)), x = lerp(bola.x, alvo.x, Math.min(1, k)) + Math.sin(Math.min(1, k) * Math.PI) * (alvo.x > bola.x ? -58 : 58) * (fase ? 1 : .5); c.globalAlpha = .9; c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, 13, 0, 7); c.fill(); c.globalAlpha = 1; }
  fx.parts(c); fx.textos(c); if (msg) escreve(c, msg[0], W / 2, g.y + 104, voo ? 38 : 24, msg[1]); else if (!voo && J && J.estado() === 'jogo' && fase < 5) escreve(c, ['Risque da bola até o alvo', 'Faça a curva por fora da barreira', 'O goleiro lê o começo: engane!', 'Risco rápido, chute forte', 'Acertos seguidos valem mais'][fase], W / 2, H - 58, 17);
}
var J = null;
J = K.Jogo({ id: 'falta', nome: 'Falta de Craque', unidade: 'Pontos', como: 'Risque com o dedo o caminho da bola até o gol. Ela faz a curva que você desenhar. Drible a barreira e engane o goleiro.', novo, passo, desenha, ocioso: dt => { t += dt; }, mede: () => { if (gol && !voo) monta(); },
  hud: () => [['gols', gols], ['pontos', pontos], ['erros', erros + ' de 3']],
  desce: (x, y) => { if (voo || y < K.H * .5) return; traco = [[x, y]]; traco.t = performance.now(); traco.off = [x - bola.x, y - bola.y]; if (Math.hypot(...traco.off) > 95) traco = []; else { traco[0] = [bola.x, bola.y]; msg = null; } },
  move: (x, y) => { if (voo || !traco.length) return; const k = clamp((bola.y - y) / 160, 0, 1); traco.push([x - traco.off[0] * (1 - k), y - traco.off[1] * (1 - k)]); if (y < gol.y - gol.h * 1.4) { chuta((performance.now() - traco.t) / 1000); } },
  sobe: () => { if (!voo && traco.length) chuta((performance.now() - traco.t) / 1000); } });
J.t = () => ({ fase, gols, erros, pontos, bola, gol, alvo, barreira, goleiro, voo, livre: !voo });
J.risca = (pts, dur) => { traco = pts; traco.t = 0; chuta(dur); };
})();
