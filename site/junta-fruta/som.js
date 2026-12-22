// Som e música feitos na hora pelo aparelho, sem arquivo de áudio.
(function (G) {
'use strict';
let ctx = null, sai = null, mus = null, pista = null, veu = null, saida = null, ligS = true, ligM = true, relogio = 0, passo = 0, prox = 0, tom = 0, tempo = 0.19, ruidoB = null;
const hz = m => 440 * Math.pow(2, (m - 69) / 12);
function inicia() {
  if (ctx) { if (ctx.state !== 'running') ctx.resume().catch(() => {}); return; }
  const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
  try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch (e) {}
  ctx = new A();
  const comp = ctx.createDynamicsCompressor(); comp.connect(ctx.destination);
  sai = ctx.createGain(); sai.gain.value = .55; sai.connect(comp);
  mus = ctx.createGain(); mus.gain.value = .2; mus.connect(comp);
  saida = comp; via();
  ruidoB = ctx.createBuffer(1, ctx.sampleRate * .3, ctx.sampleRate); const d = ruidoB.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  ctx.resume().catch(() => {}); musica(ligM);
}
// Cada tentativa toca numa via nova: o que sobrou da anterior some junto com a via velha.
function via() {
  const t = ctx.currentTime; if (pista) { const v = pista; v.gain.cancelScheduledValues(t); v.gain.setTargetAtTime(.0001, t, .02); setTimeout(() => v.disconnect(), 200); }
  pista = ctx.createGain(); pista.gain.value = .34; veu = ctx.createBiquadFilter(); veu.type = 'lowpass'; veu.frequency.value = 16000; veu.connect(pista); pista.connect(saida);
}
function nota(dest, t, f, dur, vol, tipo, f2, filtro) {
  const o = ctx.createOscillator(), g = ctx.createGain(); o.type = tipo || 'sine'; o.frequency.setValueAtTime(f, t);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  let x = o; if (filtro) { const q = ctx.createBiquadFilter(); q.type = 'lowpass'; q.frequency.setValueAtTime(filtro, t); q.frequency.exponentialRampToValueAtTime(filtro * .35, t + dur); o.connect(q); x = q; }
  x.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + .03);
}
function chia(dest, t, dur, vol, freq) {
  const s = ctx.createBufferSource(), g = ctx.createGain(), q = ctx.createBiquadFilter(); s.buffer = ruidoB; q.type = 'bandpass'; q.frequency.value = freq; q.Q.value = .8;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur); s.connect(q); q.connect(g); g.connect(dest); s.start(t); s.stop(t + dur);
}
const ESC = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26, 28];
const S = {
  solta: t => nota(sai, t, 520, .09, .16, 'sine', 330),
  junta: (t, n, combo) => { const m = 84 - n * 3.2 + ESC[Math.min(6, combo - 1)]; nota(sai, t, hz(m) * .7, .12, .4, 'sine', hz(m) * 1.25); nota(sai, t + .05, hz(m + 7), .16, .14, 'triangle'); if (n > 6) nota(sai, t, 110, .3, .4, 'sine', 55); },
  vende: (t, k) => { chia(sai, t, .05, .3, 5200); [0, 4, 7].forEach((d, i) => nota(sai, t + .05 + i * .06, hz(79 + d + Math.min(5, k)), .22, .2, 'triangle')); nota(sai, t + .24, hz(96), .5, .1, 'sine'); },
  chega: t => { nota(sai, t, hz(76), .14, .1, 'triangle'); nota(sai, t + .1, hz(81), .2, .1, 'triangle'); },
  vaiembora: t => { nota(sai, t, hz(67), .16, .1, 'triangle'); nota(sai, t + .13, hz(63), .24, .1, 'triangle'); },
  dia: t => [0, 4, 7, 12, 7, 12, 16].forEach((d, i) => nota(sai, t + i * .09, hz(72 + d), .3, .2, 'triangle')),
  jaca: t => { nota(sai, t, 160, .6, .6, 'sine', 40); chia(sai, t, .28, .5, 900);[0, 4, 7, 12, 16, 19, 24].forEach((d, i) => nota(sai, t + .15 + i * .07, hz(67 + d), .5, .18, 'triangle')); },
  sacode: t => { for (let i = 0; i < 7; i++) chia(sai, t + i * .055, .05, .35, 2600 + (i % 2) * 900); },
  fim: t => [72, 69, 65, 60].forEach((m, i) => nota(sai, t + i * .17, hz(m), .4, .2, 'triangle')),
  pulo: (t, dois) => nota(sai, t, dois ? 420 : 300, .14, .16, 'triangle', dois ? 900 : 640),
  mola: t => nota(sai, t, 220, .28, .22, 'triangle', 1100),
  moeda: t => { nota(sai, t, hz(88), .06, .1, 'square', 0, 4000); nota(sai, t + .05, hz(93), .14, .1, 'square', 0, 4000); },
  cresce: (t, n, s) => [0, 4, 7].forEach((d, i) => nota(sai, t + i * .045, hz(67 + Math.min(12, n) + d + Math.min(6, s)), .16, .22, 'triangle')),
  quebra: t => { chia(sai, t, .12, .5, 1400); nota(sai, t, 180, .1, .3, 'sine', 70); },
  bate: t => { nota(sai, t, 240, .22, .3, 'sawtooth', 80, 1200); chia(sai, t, .08, .3, 900); },
  liquida: t => { nota(sai, t, 90, .7, .34, 'sawtooth', 320, 1600); chia(sai, t, .3, .5, 2400); },
  toque: t => nota(sai, t, 700, .05, .1, 'sine', 900),
};
function toca(q, a, b) { if (!ctx || !ligS || ctx.state !== 'running') return; S[q](ctx.currentTime + .005, a, b); }

// Um chorinho-bossa curto em 16 compassos: violão, baixo, cavaquinho e ganzá.
const ACORDES = [[0, 4, 7, 9], [0, 4, 7, 9], [9, 13, 16, 19], [9, 13, 16, 19], [2, 5, 9, 12], [2, 5, 9, 12], [7, 11, 14, 17], [7, 11, 14, 17],
  [4, 7, 11, 14], [9, 13, 16, 19], [2, 5, 9, 12], [7, 11, 14, 17], [5, 9, 12, 16], [6, 9, 12, 15], [0, 4, 7, 11], [7, 11, 14, 17]];
const MEL = ['4 . 7 9 . 7 4 .', '2 . 4 . 0 . . .', '1 . 4 7 . 9 7 .', '4 . . . . . . .', '5 . 9 12 . 9 5 .', '4 . 5 . 2 . . .', '-1 . 2 5 . 7 5 .', '2 . . . . . . .',
  '11 . 7 4 . 7 11 .', '13 . 9 . 7 . 4 .', '5 . 9 . 12 . 14 .', '11 . 7 . 5 . 2 .', '9 . 12 . 9 . 5 .', '6 . 9 . 12 . 9 .', '7 . 4 . 0 . . .', '. . . . . . . .'].map(x => x.split(' '));
function agenda() {
  if (!ctx || ctx.state !== 'running' || R) return;
  if (prox < ctx.currentTime) prox = ctx.currentTime + .05;
  while (prox < ctx.currentTime + .35) {
    const c = Math.floor(passo / 8) % 16, p = passo % 8, volta = Math.floor(passo / 128) % 3, a = ACORDES[c], b = 48 + tom;
    if (p === 0) nota(mus, prox, hz(b - 12 + a[0] % 12), .5, .8, 'triangle', 0, 500);
    if (p === 4) nota(mus, prox, hz(b - 12 + (a[2] % 12)), .4, .6, 'triangle', 0, 420);
    if (p === 2 || p === 3 || p === 5 || p === 7) for (const n of a.slice(1)) nota(mus, prox + Math.random() * .008, hz(b + 12 + n % 12), .22, p === 3 ? .1 : .16, 'sawtooth', 0, 1300);
    chia(mus, prox, .035, p % 2 ? .09 : .16, 7000);
    const m = MEL[c][p]; if (volta < 2 && m !== '.') nota(mus, prox, hz(b + 24 + (+m)), .34, .34, volta ? 'square' : 'triangle', 0, volta ? 1500 : 2600);
    passo++; prox += tempo * (p % 2 ? .94 : 1.06);
  }
}
function musica(l) { ligM = l; clearInterval(relogio); relogio = 0; if (l && ctx) { prox = 0; relogio = setInterval(agenda, 100); } }

// ---------- a música da corrida
// Quem manda no compasso é a posição da frutinha: 1 casa da pista = 1 semicolcheia, 4 casas = 1 tempo, 16 casas = 1 compasso.
// Cada lugar tem harmonia, melodia e batucada próprias. A melodia é escrita em graus da escala de cada acorde:
// 0 = nota do acorde, 2 = terça, 4 = quinta, 7 = oitava, z = um grau abaixo. Ponto = silêncio ou nota que continua.
const MODO = { M: [0, 2, 4, 5, 7, 9, 11], 7: [0, 2, 4, 5, 7, 9, 10], m: [0, 2, 3, 5, 7, 9, 10], d: [0, 2, 3, 5, 6, 8, 9] };
const junto = l => l.map(x => x.replace(/ /g, ''));
const MUSICAS = [
  { // Feira: choro
    A: ['0M', '97', '2m', '77', '0M', '97', '2m', '77'], B: ['5M', '6d', '0M', '97', '27', '77', '0M', '77'],
    a: ['.024 7.64 5.4. 2...', '.024 6.54 2.4. 2...', '7.54 2.42 0.2. 4...', '4.2. z.1. 2..z 0...'], b: ['7..7 .7.5 4..2 ....', '6..6 .5.4 2..0 ....', '4.5. 4.2. 4.5. 7...', '.z01 2.42 1.z. 0...'],
    baixo: '0... 4... 0..4 6.4.', harm: '..5. 53.5 ..5. 53.5', bumbo: '6... 8... 6... 8..5', caixa: '..3. ..3. ..3. ..35', chique: '7354 7354 7354 7354', sino: '.... ..5. .... .5..' },
  { // Praia: samba-canção de beira-mar
    A: ['0M', '9m', '2m', '77', '4m', '97', '2m', '77'], B: ['5M', '5m', '4m', '97', '2m', '77', '0M', '77'],
    a: ['4... ..2. 4..5 ..4.', '2... .... ..0. 2...', '4... ..2. 4..6 ..5.', '4... .... .4.2 .4..'], b: ['7..6 ..4. 5... 4...', '2... ..4. 2... ....', '6..5 ..4. 2..4 ....', '2... 1... 0... ....'],
    baixo: '0..4 4..0 0..4 4..0', harm: '5..5 ..5. ..5. .5..', bumbo: '4..4 8..4 4..4 8..4', caixa: '6..6 ..6. ..6. .6..', chique: '6352 6352 6352 6352', sino: '5.5. .5.5 .5.5 5.5.' },
  { // Olinda: frevo
    A: ['0m', '77', '0m', '77', '5m', '0m', '77', '0m'], B: ['3M', 'a7', '3M', 'a7', '5m', '0m', '77', '0m'],
    a: ['0.24 .420 2.4. 7...', '6.54 .424 2.1. z...', '0240 2402 4.7. 4...', '7654 3210 z.1. 0...'], b: ['4..4 ..4. 5.4. 2...', '2..2 ..2. 4.2. 0...', '7.6. 5.4. 5.4. 2.1.', '0.2. 4.2. 0... ....'],
    baixo: '0... 4... 0... 4.2.', harm: '..7. ..7. ..7. .77.', bumbo: '8... 6... 8... 6..6', caixa: '6337 3363 6337 3373', chique: '..5. ..5. ..5. ..5.', sino: '7... 7... 7... 7.7.' },
  { // Amazônia: carimbó
    A: ['0M', '77', '77', '0M', '0M', '5M', '77', '0M'], B: ['5M', '0M', '77', '0M', '5M', '0M', '77', '0M'],
    a: ['0.0. 2.4. 4.2. 0...', '.4.4 .2.0 2... ....', '4.4. 5.4. 2.0. 2...', '.2.2 .1.z 0... ....'], b: ['7... 7.5. 4... 4.2.', '5... 5.4. 2... ....', '4.5. 4.2. 4.5. 4.2.', '1.2. 1.z. 0... ....'],
    baixo: '0..0 4.4. 0..0 4.2.', harm: '..6. ..6. ..6. ..6.', bumbo: '8..5 6.6. 8..5 6.6.', caixa: '..5. 5..5 ..5. 5..5', chique: '7466 7466 7466 7466', sino: '5..5 ..5. 5..5 ..5.' },
  { // São João: baião
    A: ['07', '07', 'aM', '07', '57', '07', 'aM', '07'], B: ['5M', '07', '5M', '07', 'aM', '5M', '07', '07'],
    a: ['4.4. .4.5 6.5. 4...', '4.2. .2.4 2.0. 0...', '7.7. .6.5 4.5. 6...', '4.2. .0.z 0... ....'], b: ['0..2 ..4. 6..5 ..4.', '2..4 ..5. 4... ....', '7..6 ..5. 4..5 ..4.', '2.0. z.0. 0... ....'],
    baixo: '0..0 ..4. 0..0 ..4.', harm: '..6. .6.. ..6. .6..', bumbo: '9..7 .... 9..7 ....', caixa: '.... ..7. .... ..7.', chique: '4483 4483 4483 4483', sino: '.... 5... .... 5.5.' },
];
const CHEFE = { A: ['0m', '0m', '8M', '77', '0m', '3M', '5m', '77'], B: ['8M', 'aM', '0m', '0m', '5m', '0m', '27', '77'],
  a: ['0..0 ..0. 2..1 ..z.', '0..0 ..2. 4... ....', '4..4 ..4. 5..4 ..2.', '1... 2... 4... 6...'], b: ['7... 4... 2... 4...', '7.6. 5.4. 2... ....', '0.2. 4.2. 0.2. 4.7.', '6... 4... 2... 1...'], baixo: '0.0. 0.0. 0.0. 0.4.' };
for (const m of [...MUSICAS, CHEFE]) for (const q in m) m[q] = Array.isArray(m[q]) ? junto(m[q]) : junto([m[q]])[0];
const TONS = [0, -2, -3, 2, 0], VARIA = [0, 2, -1, 3, 1, -2, 4, 2, 5, 0];
let R = null;                                 // a corrida que está tocando
const grau = ch => ch === 'z' ? -1 : ch === 'y' ? -2 : parseInt(ch, 16);
function altura(ac, g) { const raiz = parseInt(ac[0], 16), E = MODO[ac[1]], o = Math.floor(g / 7); return (raiz > 6 ? raiz - 12 : raiz) + o * 12 + E[g - o * 7]; }
function acorde(passo) { const M = R.M, comp = Math.floor(passo / 16), parte = Math.floor(comp / 8) % 4; return (parte === (R.p % 2 ? 1 : 2) ? M.B : M.A)[comp % 8]; }
function corre(w, p, chefe, marco) {                 // prepara a música de uma fase
  R = { M: chefe ? { ...MUSICAS[w], ...CHEFE } : MUSICAS[w], w, p, chefe, marco: marco / 40, medo: false, tom: TONS[w] + VARIA[p] - (chefe ? 3 : 0), passo: 0, xs: null, ta: 0, voz: chefe ? 2 : (w + p) % 3 };
  if (ctx) via();
}
function guia(x, v, nivel, voo, medo) {       // chamada a cada quadro: agenda o que vem logo à frente da frutinha
  if (!R || !ctx || ctx.state !== 'running') return; const t = ctx.currentTime;
  if (R.xs === null || x < R.ult - 40 || Math.abs(x - R.xs - v * (t - R.ta)) > v * .09) { const novo = R.xs === null || x < R.ult - 40, q = Math.ceil(x / 40); R.xs = x; R.passo = novo ? q : Math.max(R.passo, q); } else { R.xs += v * (t - R.ta); R.xs += (x - R.xs) * .08; }
  R.ta = t; R.ult = x; if (!ligM) return;
  if (medo !== R.medo) { R.medo = medo; veu.frequency.setTargetAtTime(medo ? 1500 : 16000, t, .12); }
  const atraso = Math.min(.12, ctx.outputLatency || ctx.baseLatency || 0), limite = R.xs + v * (.12 + atraso);
  while (R.passo * 40 < limite) { const q = t + (R.passo * 40 - R.xs) / v - atraso; if (q > t - .02) compasso(R.passo, Math.max(t + .002, q), 40 / v, nivel, voo); R.passo++; }
}
function compasso(n, t, dur, nivel, voo) {
  const M = R.M, s = n % 16, comp = Math.floor(n / 16), ac = acorde(n), b = 48 + R.tom, vol = q => (+q || 0) / 9, sobe = R.voz, B = Math.floor(comp / 8) % 4 === (R.p % 2 ? 1 : 2), vira = comp % 8 === 7 && s >= 8;
  // a virada antes do ponto salvo: a banda para um tempo, a caixa rufa e tudo volta junto
  const falta = R.marco - n; if (falta > 0 && falta <= 4) { for (const q of [0, .5]) chia(veu, t + dur * q, .05, .16 + (4 - falta) * .07, 1900); return; }
  if (falta === 0) { chia(veu, t, .3, .5, 5200); nota(veu, t, 130, .5, 1, 'sine', 40); }
  // batucada
  if (!voo) {
    const q = vol(M.bumbo[s]); if (q) { nota(veu, t, 118, .2, q * .95, 'sine', 46); }
    const k = vol(M.caixa[s]) * (vira ? 1.3 : 1); if (k && (nivel > 0 || comp > 1)) { chia(veu, t, .07, k * .4, 1900); nota(veu, t, 230, .05, k * .22, 'triangle', 150); }
    if (vira && nivel > 0) nota(veu, t, 240 - (s - 8) * 14, .09, .2, 'sine', 120);
  }
  const c = vol(M.chique[s]); if (c && (dur > .122 || s % 2 === 0 || nivel > 2)) chia(veu, t, .035, c * (voo ? .12 : .2), 8200);
  if (nivel > 1) { const a = vol(M.sino[s]); if (a) nota(veu, t, hz(b + 36 + altura(ac, s % 8 < 4 ? 4 : 0) % 12), .1, a * .2, 'square', 0, 3400); }
  // baixo
  const g = M.baixo[s]; if (g !== '.') { const f = hz(b - 12 + altura(ac, grau(g))); nota(veu, t, f, dur * (voo ? 5 : 2.6), .6, 'triangle', 0, 900); if (nivel > 0 && !voo) nota(veu, t, f * 2, dur * 1.6, .12, 'sawtooth', 0, 700); }
  // harmonia
  if (voo) { const arp = [0, 2, 4, 7, 9, 7, 4, 2][s % 8]; nota(veu, t, hz(b + 12 + altura(ac, arp)), dur * 3, .17, 'triangle'); if (s === 0) for (const q of [0, 2, 4]) nota(veu, t, hz(b + altura(ac, q)), dur * 15, .09, 'sawtooth', 0, 1100); }
  else { const h = vol(M.harm[s]); if (h && comp > 0) for (const q of [2, 4, 6]) nota(veu, t, hz(b + 12 + altura(ac, q) % 12), dur * 1.5, h * .17, 'sawtooth', 0, 1500); }
  // melodia
  if (comp < 1) return; const l = (B ? M.b : M.a)[comp % 4], m = l[s]; if (m === '.') return;
  let u = s + 1; while (u < 16 && l[u] === '.') u++; const d = dur * Math.min(5, u - s) * .95, f = hz(b + 24 + altura(ac, grau(m)));
  if (sobe === 0) { nota(veu, t, f, d + .08, .3, 'triangle', 0, 4200); nota(veu, t, f * 2, .06, .07, 'square', 0, 5000); }
  else if (sobe === 1) nota(veu, t, f, d, .24, 'square', 0, 2300);
  else { nota(veu, t, f * 1.004, d, .16, 'sawtooth', 0, 2700); nota(veu, t, f * .996, d, .16, 'sawtooth', 0, 2700); }
  if (nivel > 2) nota(veu, t, f * 2, d * .8, .1, 'triangle');
}
// as frutas e moedas cantam dentro do acorde do momento, subindo conforme a sequência
function canta(tipo, seq, x) {
  if (!R || !ctx || !ligS || ctx.state !== 'running') return; const t = ctx.currentTime + .004, ac = acorde(Math.max(0, Math.round(x / 40))), b = 60 + R.tom, f = g => hz(b + altura(ac, g));
  if (tipo === 'moeda') { nota(sai, t, f([7, 9, 11, 14][seq % 4]), .12, .13, 'triangle'); nota(sai, t, f([7, 9, 11, 14][seq % 4]) * 2, .07, .05, 'sine'); }
  else if (tipo === 'fruta') [0, 2, 4].forEach((d, i) => nota(sai, t + i * .04, f(d + Math.min(8, seq * 2)), .2, .2, 'triangle'));
  else if (tipo === 'pulo') nota(sai, t, f(seq ? 4 : 0) * .5, .11, .12, 'triangle', f(seq ? 7 : 4) * .5);
  else if (tipo === 'ritmo') [7, 11].forEach((d, i) => nota(sai, t + i * .05, f(d), .16, .1, 'sine'));
  else if (tipo === 'fim') [0, 2, 4, 7, 9, 11, 14].forEach((d, i) => { nota(sai, t + i * .075, f(d), .5, .2, 'triangle'); if (i === 6) for (const q of [0, 2, 4]) nota(sai, t + .5, f(q), 1, .12, 'triangle'); });
}
function silencia(rapido) { if (pista) { const t = ctx.currentTime; pista.gain.cancelScheduledValues(t); pista.gain.setTargetAtTime(.0001, t, rapido ? .02 : .15); } if (R) { R.xs = null; } }
function retoma() { if (ctx) via(); if (R) { R.xs = null; R.medo = false; } }
function fimCorrida() { if (!R) return; R = null; if (pista) pista.gain.setTargetAtTime(.0001, ctx.currentTime, .12); prox = 0; passo = 0; }
G.Som = { inicia, toca, musica, corre, guia, canta, silencia, retoma, fimCorrida, sons: l => { ligS = l; }, clima: (t, v) => { tom = t; tempo = v; },
  pausa: () => { if (ctx && ctx.state === 'running') ctx.suspend().catch(() => {}); }, volta: () => { if (ctx) ctx.resume().catch(() => {}); }, _ctx: () => ctx, _R: () => R, _MUSICAS: MUSICAS, _CHEFE: CHEFE };
})(window);
