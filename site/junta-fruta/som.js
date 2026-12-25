// Som e música feitos na hora pelo aparelho, sem arquivo de áudio.
(function (G) {
'use strict';
let ctx = null, sai = null, mus = null, pista = null, veu = null, saida = null, bomba = null, eco = null, lead = null, ligS = true, ligM = true, relogio = 0, passo = 0, prox = 0, tom = 0, tempo = 0.19, ruidoB = null;
const hz = m => 440 * Math.pow(2, (m - 69) / 12);
function inicia() {
  if (ctx) { if (ctx.state !== 'running') ctx.resume().catch(() => {}); return; }
  const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
  ctx = new A();
  const comp = ctx.createDynamicsCompressor(); comp.connect(ctx.destination);
  sai = ctx.createGain(); sai.gain.value = .55; sai.connect(comp);
  mus = ctx.createGain(); mus.gain.value = .2; mus.connect(comp);
  saida = comp; via();
  ruidoB = ctx.createBuffer(1, ctx.sampleRate * 1.2, ctx.sampleRate); const d = ruidoB.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  ctx.resume().catch(() => {}); musica(ligM);
}
// Cada tentativa toca numa via nova: o que sobrou da anterior some junto com a via velha.
function via() {
  const t = ctx.currentTime; if (pista) { const v = pista; v.gain.cancelScheduledValues(t); v.gain.setTargetAtTime(.0001, t, .02); setTimeout(() => v.disconnect(), 200); }
  pista = ctx.createGain(); pista.gain.value = .34; veu = ctx.createBiquadFilter(); veu.type = 'lowpass'; veu.frequency.value = 16000; { const alto = ctx.createBiquadFilter(); alto.type = 'highshelf'; alto.frequency.value = 2600; alto.gain.value = 6; veu.connect(alto); alto.connect(pista); }   // brilho: em alto-falante de celular o grave some, e a melodia tem de aparecer
  pista.connect(saida);
  bomba = ctx.createGain(); bomba.connect(veu); lead = ctx.createGain(); lead.connect(veu);   // bomba: baixo e acordes, que abaixam a cada batida; lead: melodia, com eco
  eco = ctx.createDelay(1); const volta = ctx.createGain(), manda = ctx.createGain(); volta.gain.value = .32; manda.gain.value = .22; eco.delayTime.value = .3; lead.connect(manda); manda.connect(eco); eco.connect(volta); volta.connect(eco); eco.connect(veu);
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
  jato: t => { nota(sai, t, 620, .2, .2, 'sawtooth', 150, 2200); chia(sai, t, .14, .22, 1800); },
  vira: t => { nota(sai, t, 180, .34, .3, 'triangle', 1300); nota(sai, t + .05, 1300, .4, .12, 'sawtooth', 160, 2600); chia(sai, t, .3, .3, 3200); },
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
// Cada fase tem a sua canção: um refrão e uma estrofe de dois compassos, harmonia, batida, timbre e tom próprios.
// Melodia em graus da escala de cinco notas do tom (0 = tônica, 5 = tônica de cima). Ponto = silêncio ou nota que continua.
const MODO = { M: [0, 2, 4, 5, 7, 9, 11], 7: [0, 2, 4, 5, 7, 9, 10], m: [0, 2, 3, 5, 7, 9, 10], d: [0, 2, 3, 5, 6, 8, 9] };
const CINCO = [[0, 2, 4, 7, 9], [0, 3, 5, 7, 10]];
// Harmonias de quatro compassos: raiz (em semitons, hexadecimal) e tipo do acorde. Maiúscula = tom maior, minúscula = tom menor.
const HARM = {
  A: '0M 77 9m 5M', B: '5M 77 0M 9m', C: '9m 5M 0M 77', D: '0M 5M 9m 77', E: '0M aM 5M 0M', F: '2m 77 0M 9m', G: '5M 0M 77 0M', H: '0M 0M 5M 77',
  a: '0m 8M 3M a7', b: '0m aM 8M 77', c: '0m 5m 8M 77', d: '0m 3M aM 5M', e: '8M aM 0m 0m', f: '5m 0m 77 0m', g: '0m 0m 8M a7',
};
/* Batidas. b bumbo, k caixa ou palma, x chique fechado, X chique aberto, p percussão do lugar (tipo em P), g baixo em graus do acorde, h acordes curtos. */
const BATIDA = {
  casa:   { b: '9... 9... 9... 9...', k: '.... 8... .... 8...', x: '5.25 5.25 5.25 5.25', X: '..6. ..6. ..6. ..6.', p: '6.6. .6.6 .6.6 .66.', P: 'tamborim', g: '..00 ..0. ..00 ..4.', h: '..7. .7.. ..7. .7..' },
  samba:  { b: '6..5 9..5 6..5 9..5', k: '5.35 .53. 5.35 .57.', x: '6345 6345 6345 6345', X: '.... ..5. .... ..5.', p: '6.6. .6.6 6.6. 6.6.', P: 'agogo', g: '0..0 4..4 0..0 4..7', h: '7..7 ..7. .7.. 7.7.' },
  frevo:  { b: '9... 8... 9... 8..6', k: '6337 3373 6337 3777', x: '..6. ..6. ..6. ..6.', X: '.... .... .... ....', p: '7... 7... 7... 7.7.', P: 'agogo', g: '0.0. 4.4. 0.0. 4.2.', h: '..8. ..8. ..8. .88.' },
  baile:  { b: '9..9 ..9. ...9 ....', k: '.... 7..8 ..7. 8...', x: '4.4. 4.4. 4.4. 4.4.', X: '.... .... .... ..5.', p: '7..7 .7.. 7..7 .77.', P: 'conga', g: '0..0 ..0. ...0 ..0.', h: '.... 7... .... 7.7.' },
  carimbo:{ b: '9... 9... 9... 9...', k: '..6. ..67 ..6. ..67', x: '7355 7355 7355 7355', X: '.... ..5. .... ..5.', p: '8..5 7.7. 8..5 7.7.', P: 'conga', g: '0..0 4.0. 0..0 4.2.', h: '..7. ..7. ..7. ..7.' },
  baiao:  { b: '9..8 ..5. 9..8 ..5.', k: '.... 7..5 .... 7.5.', x: '3383 3383 3383 3383', X: '.... .... .... ....', p: '4484 4484 4484 4484', P: 'triangulo', g: '0..0 ..4. 0..0 ..6.', h: '..7. .7.. ..7. .7.7' },
  disco:  { b: '9... 9... 9... 9...', k: '.... 9... .... 9...', x: '4.25 4.25 4.25 4.25', X: '..8. ..8. ..8. ..8.', p: '..5. .5.. 5... 5.5.', P: 'agogo', g: '0.7. 0.7. 0.7. 0.77', h: '7... ..7. ..7. ....' },
  bloco:  { b: '9..9 ..9. 8..8 ..86', k: '..7. ..7. ..7. 7777', x: '5454 5454 5454 5454', X: '.... .... .... ....', p: '..7. 7... ..7. 7.7.', P: 'surdo', g: '0..0 ..0. 4..4 ..4.', h: '.7.. 7..7 .7.. 7...' },
  quebra: { b: '9... ..9. ..9. ....', k: '.... 9..4 .4.. 9..5', x: '6363 6363 6363 6363', X: '.... .... .... ..6.', p: '.... .... .... ....', P: 'tamborim', g: '0... ..0. ..0. 4.7.', h: '7... .... ..7. ....' },
  neon:   { b: '9... 9... 9... 9...', k: '.... 9... .... 9...', x: '..5. ..5. ..5. ..55', X: '..5. ..5. ..5. ..5.', p: '.... ..5. .... .5..', P: 'surdo', g: '0000 0000 0000 0077', h: '7... .... ...7 ....' },
  praia:  { b: '9... 9... 9... 9...', k: '...7 ..7. ...7 ..7.', x: '5.5. 5.5. 5.5. 5.5.', X: '.... ..4. .... ..4.', p: '6..6 ..6. 6..6 ..6.', P: 'conga', g: '0..0 ..0. 0..4 ..7.', h: '7..7 ..7. 7..7 ..7.' },
};
/* As canções: tom, harmonia da estrofe e do refrão, timbre, batida, refrão, estrofe. Uma por fase, na ordem do mapa.
   Timbres: 0 cavaquinho, 1 metais, 2 sanfona, 3 flauta, 4 marimba, 5 sintetizador largo, 6 eletrônico seco, 7 assobio. */
const CANCOES = [
  // Feira
  [0, 'D', 'A', 0, 'casa', '5.53 .5.7 .5.3 2...', '5.53 .5.7 8.7. 5...', '0.2. 3..3 .2.0 ....', '0.2. 3..4 .3.. ....'],
  [-2, 'H', 'D', 1, 'samba', '7..7 ..5. 7..8 ..7.', '5..5 ..3. 5... ....', '2..2 ..3. 4.3. 2...', '0..0 ..2. 3... ....'],
  [2, 'C', 'B', 4, 'disco', '3.5. 3.5. 7.75 .3..', '4.5. 4.5. 8.87 .5..', '5... 4... 3..2 ..3.', '5... 4... 3... ....'],
  [-3, 'A', 'E', 6, 'praia', '5.6. 7... ..7. 7.6.', '5.6. 3... ..3. 3.4.', '0..2 ..0. 3... ....', '0..2 ..0. 4... 3...'],
  [3, 'G', 'D', 0, 'disco', '0.5. 2.7. 3.8. 7.5.', '0.5. 2.7. 8.7. 5...', '3..2 ..3. 5... ....', '3..2 ..3. 0... ....'],
  [-1, 'E', 'H', 1, 'baile', '5555 ..7. 5..3 ..4.', '5555 ..7. 8... 7...', '0.0. ..2. 0... ....', '0.0. ..3. 2... ....'],
  [1, 'D', 'C', 4, 'samba', '8.75 .7.5 3.53 .2..', '8.75 .7.5 7... 8...', '5..3 ..2. 3... ....', '5..3 ..2. 0... ....'],
  [-4, 'B', 'A', 7, 'casa', '5.5. ..7. 7... 8.8.', '..7. 7... 5.3. 5...', '2.3. ..2. 3... ....', '2.3. ..5. 3... ....'],
  [4, 'F', 'H', 1, 'frevo', '7875 7875 3535 7...', '7875 7875 8.8. 8...', '3.33 .5.3 2... ....', '3.33 .5.3 5... ....'],
  [-3, 'g', 'b', 5, 'quebra', '5..5 ..5. 6..5 ..4.', '5..5 ..5. 8... 7.6.', '0..0 ..0. 1... 0...', '0..0 ..0. 4... 3...'],
  // Praia
  [2, 'A', 'D', 4, 'praia', '7..5 ..7. 8..7 ..5.', '4..5 ..7. 5... ....', '3... ..2. 3..5 ....', '3... ..2. 0... ....'],
  [-1, 'H', 'B', 7, 'samba', '5.7. 8..8 .7.5 7...', '5.7. 8..9 .8.7 5...', '3..5 .... 3..2 ....', '3..5 .... 7... ....'],
  [0, 'C', 'A', 0, 'bloco', '8.8. 7.5. .7.. 5...', '8.8. 7.5. .3.. 5...', '2.2. 3... 2.0. ....', '2.2. 3... 5... ....'],
  [-3, 'G', 'C', 6, 'baile', '7.77 .7.5 .... 5.7.', '8.88 .8.7 .... 7.5.', '0..3 ..3. 2..2 ..0.', '0..3 ..3. 4... 3...'],
  [3, 'D', 'B', 5, 'casa', '5... 7... 8..7 ..5.', '4... 5... 7... ..8.', '3... 5... 4..3 ....', '2... 3... 5... ....'],
  [1, 'F', 'E', 1, 'praia', '5.35 .5.7 5.35 .5..', '5.35 .5.7 9.87 .5..', '0.0. 2.0. 3... ....', '0.0. 2.0. 4... ....'],
  [-2, 'B', 'D', 4, 'disco', '7.8. ..7. 5... 3.5.', '7.8. ..9. 8... 7...', '3.2. ..3. 0... ....', '3.2. ..3. 5... ....'],
  [4, 'A', 'H', 6, 'carimbo', '5..7 ..5. 8.7. 5.3.', '5..7 ..8. 7.5. 5...', '2..3 ..2. 0... 2...', '2..3 ..5. 3... ....'],
  [0, 'E', 'A', 7, 'bloco', '3.5. 7.8. 7... 5.7.', '3.5. 7.8. 9... 8...', '5..5 .4.3 ..2. ....', '5..5 .4.3 ..5. ....'],
  [-4, 'c', 'e', 5, 'quebra', '8..7 ..5. 8..7 ..5.', '6.7. 8.9. 8... 5...', '3..3 ..1. 0... ....', '3..3 ..4. 5... ....'],
  // Olinda
  [0, 'c', 'a', 1, 'frevo', '5.78 .7.5 8.75 7...', '5.78 .7.5 6.54 5...', '0.13 .1.0 3... ....', '0.13 .1.0 4.3. ....'],
  [-3, 'A', 'B', 7, 'bloco', '8... 7.5. 7..8 ....', '9... 8.7. 8... 5...', '5... 3.2. 3... ....', '5... 3.2. 0... ....'],
  [2, 'f', 'd', 6, 'baile', '5..5 ..4. 5..6 ..5.', '3..3 ..4. 5... ....', '0..0 1..1 3... ....', '0..0 1..1 0... ....'],
  [-2, 'D', 'H', 1, 'frevo', '3535 7... 5757 8...', '7875 3.5. 7... 5...', '0.2. 3.2. 0.2. 3...', '0.2. 3.2. 5... ....'],
  [3, 'b', 'e', 0, 'casa', '7.65 .6.7 .8.7 ....', '7.65 .6.5 .4.5 ....', '3.1. ..3. 4... 3...', '3.1. ..0. 1... ....'],
  [-1, 'C', 'A', 5, 'disco', '5.7. 5.8. 5.7. 5.3.', '4.7. 4.8. 7... 5...', '3... 2... 3... 5...', '4... 3... 2... ....'],
  [1, 'a', 'c', 1, 'bloco', '8.88 .7.8 .... 5.7.', '8.88 .7.5 .... 5...', '3.33 .1.0 .... ....', '3.33 .4.5 .... ....'],
  [4, 'H', 'D', 4, 'frevo', '9875 9875 7.5. 7...', '9875 9875 3.5. 5...', '5..3 ..5. 4... ....', '5..3 ..2. 0... ....'],
  [-4, 'd', 'a', 6, 'bloco', '5.5. 6.5. 8.8. 7.5.', '5.5. 6.5. 4... 5...', '0.0. 1.0. 3... ....', '0.0. 1.0. 4... 5...'],
  [-2, 'g', 'b', 5, 'neon', '5.5. 5.6. 5.4. 3...', '5.5. 5.6. 8.7. 5...', '0... 0.1. 0... z...', '0... 0.1. 3... 1...'],
  // Amazônia
  [2, 'H', 'G', 3, 'carimbo', '7.7. 5.7. 8.7. 5...', '7.7. 5.7. 3.4. 5...', '0.0. 2.3. 3.2. 0...', '0.0. 2.3. 5... ....'],
  [-2, 'D', 'A', 4, 'carimbo', '5..5 7..7 8.7. 5...', '4..4 5..5 7.5. 3...', '3... 5... 3.2. ....', '2... 3... 0... ....'],
  [0, 'B', 'C', 7, 'praia', '8..8 ..9. 8..7 ..5.', '7..7 ..8. 7... 5...', '5... ..4. 3... ....', '5... ..4. 5... ....'],
  [-4, 'c', 'g', 6, 'baile', '5.55 .4.5 7.5. ....', '5.55 .4.5 3.1. ....', '0..0 ..1. 0..z ....', '0..0 ..1. 3... ....'],
  [3, 'G', 'H', 2, 'carimbo', '5.75 .7.8 .7.5 7...', '5.75 .7.8 .9.8 8...', '3.3. 2.0. 2... ....', '3.3. 2.0. 3... ....'],
  [-1, 'e', 'a', 3, 'casa', '5... 6.7. 8... 7.6.', '5... 4.3. 5... ....', '3... ..4. 5... ....', '3... ..1. 0... ....'],
  [1, 'A', 'E', 4, 'bloco', '7.5. 7.8. ..7. 5...', '7.5. 7.8. ..9. 8...', '2.0. 2.3. .... 2...', '2.0. 2.3. .... 5...'],
  [-3, 'b', 'd', 6, 'quebra', '8.7. 5..5 ..7. 5...', '8.7. 5..5 ..4. 5...', '3... 1... 0..1 ....', '3... 4... 5... ....'],
  [4, 'C', 'D', 5, 'carimbo', '5.7. 8.8. 9.8. 7...', '5.7. 8.8. 7.5. 5...', '3..3 ..2. 3... 5...', '3..3 ..2. 0... ....'],
  [-3, 'c', 'f', 5, 'neon', '8... 7... 6.7. 5...', '8... 7... 9... 8...', '0.0. 3.0. 4.0. 3...', '0.0. 3.0. 1.0. z...'],
  // São João
  [0, 'E', 'H', 2, 'baiao', '5.5. 7.5. 8.7. 5...', '4.4. 5.4. 3... 5...', '3.3. .3.4 3.2. 0...', '3.3. .3.4 5... ....'],
  [-2, 'G', 'E', 2, 'baiao', '8..8 ..7. 5..7 ....', '8..8 ..7. 9... 8...', '0..2 ..3. 4..3 ....', '0..2 ..3. 0... ....'],
  [3, 'H', 'D', 1, 'frevo', '5.7. 8.7. 5.7. 5...', '3.5. 7.5. 3.4. 5...', '3... 2.3. 5... 3...', '3... 2.3. 0... ....'],
  [-4, 'D', 'A', 0, 'baiao', '7.8. 7.5. .5.7 ....', '7.8. 7.5. .3.5 ....', '2.3. 2.0. .... 0.2.', '2.3. 5.3. .... ....'],
  [1, 'A', 'G', 2, 'casa', '5.75 .5.7 8.98 .7..', '5.75 .5.7 5.43 .5..', '0..0 2..2 3... ....', '0..0 2..2 5... ....'],
  [-1, 'f', 'a', 3, 'baiao', '8.76 .5.. 6.7. 8...', '8.76 .5.. 4.3. 5...', '3... 4.3. 1... ....', '3... 4.3. 5... ....'],
  [4, 'B', 'H', 2, 'bloco', '7..7 .8.7 ..5. 7...', '7..7 .8.7 ..3. 5...', '3..3 .4.3 .... 2...', '3..3 .4.3 .... 0...'],
  [-3, 'E', 'E', 6, 'baile', '5..7 .5.4 5... 5...', '5..7 .8.7 5... 5...', '0.0. .2.0 3... ....', '0.0. .2.0 z... ....'],
  [2, 'C', 'D', 2, 'baiao', '5.57 .7.8 .8.9 .8..', '5.57 .7.8 .7.5 .5..', '3... 3.2. 3.5. ....', '3... 3.2. 0... ....'],
  [-4, 'g', 'c', 5, 'neon', '5.55 6.55 7.55 6.5.', '5.55 6.55 9.87 8...', '0..0 ..1. 3..1 ..0.', '0..0 ..1. 4... 5...'],
  // Mundo Avesso
  [0, 'a', 'b', 5, 'neon', '5..8 ..7. 5..6 ..5.', '5..8 ..9. 8... 7...', '0.3. 5.3. 0.3. 5...', '0.3. 5.3. 4.3. 1...'],
  [3, 'e', 'a', 6, 'casa', '8.5. 8.5. 7.5. 6.5.', '8.5. 8.5. 9.8. 7...', '3... 0... 1... 3...', '3... 0... 4... ....'],
  [-2, 'c', 'g', 4, 'quebra', '5.6. 8... 7.5. ....', '5.6. 8... 9.8. ....', '0..1 ..3. ..1. 0...', '0..1 ..3. ..4. 5...'],
  [1, 'd', 'e', 5, 'disco', '7.7. 6.5. ..6. 7...', '8.8. 7.6. ..7. 5...', '3.1. 0... 3.1. 0...', '3.1. 0... 4.5. ....'],
  [-4, 'g', 'd', 6, 'baile', '5.5. .5.6 ..5. 3.4.', '5.5. .5.6 ..8. 7...', '0... .0.1 ..0. ....', '0... .0.1 ..3. ....'],
  [2, 'b', 'c', 7, 'neon', '8..7 .5.. 8..7 .9..', '8..7 .5.. 6..7 .5..', '5... 3... 4... 1...', '5... 3... 0... ....'],
  [-1, 'f', 'a', 5, 'bloco', '5678 .8.7 5... 5...', '5678 .8.9 8... 8...', '0.1. 3... 1.0. ....', '0.1. 3... 5... ....'],
  [4, 'e', 'b', 1, 'casa', '5.5. 8.8. 7.7. 6.5.', '4.4. 7.7. 6.6. 5...', '0... 3.3. .... 1.1.', '0... 3.3. .... 5...'],
  [-3, 'a', 'd', 4, 'frevo', '8785 8785 6.7. 8...', '8785 8785 9.7. 8...', '3.13 .1.0 .... 0...', '3.13 .1.0 .... 5...'],
  [0, 'c', 'e', 5, 'quebra', '9..8 ..7. 5.7. 8...', '9..8 ..7. 8.6. 5...', '0.0. 3.3. 4.4. 3...', '0.0. 3.3. 1.1. 0...'],
  // Pomar de Néon
  [2, 'A', 'B', 6, 'disco', '5.5. 7.8. 8.7. 5.7.', '5.5. 7.8. 9.8. 8...', '0.2. 3... 5.3. 2...', '0.2. 3... 5.7. 5...'],
  [-3, 'a', 'b', 5, 'neon', '8.8. 7.8. 5... 6.7.', '8.8. 7.8. 9.8. 8...', '3.3. 1.3. 0... ....', '3.3. 1.3. 5... 4...'],
  [1, 'e', 'c', 6, 'quebra', '5678 8... 7.6. 5...', '5678 9... 8.7. 8...', '0123 3... 1... 0...', '0123 3... 4... 5...'],
  [4, 'C', 'A', 1, 'disco', '7... 7.8. 5.7. 3.5.', '7... 7.8. 9.8. 7...', '2... 2.3. 0.2. ....', '2... 2.3. 5.3. 2...'],
  [-1, 'd', 'a', 6, 'casa', '5.8. 5.8. 5.7. 5.6.', '5.8. 5.8. 9.9. 8...', '0.3. 0.3. 0.1. 0...', '0.3. 0.3. 4.4. 3...'],
  [3, 'B', 'D', 4, 'neon', '8.7. 5... 7.5. 3...', '8.7. 5... 7.8. 9...', '3... 5... 2... 3...', '3... 5... 7.5. 3...'],
  [-4, 'g', 'e', 5, 'baile', '5..5 ..8. 7..6 ..5.', '5..5 ..8. 9..8 ..8.', '0..0 ..3. 1..0 ....', '0..0 ..3. 4..5 ....'],
  [0, 'b', 'd', 6, 'frevo', '8.98 7.87 5.65 8...', '8.98 7.87 6.78 9...', '3.43 1.31 0... ....', '3.43 1.31 5... ....'],
  [2, 'E', 'H', 5, 'neon', '5.7. 8... 9.8. 7...', '5.7. 8... 7.5. 8...', '0.2. 3... 5.3. 2...', '0.2. 3... 7.5. 5...'],
  [-2, 'c', 'b', 1, 'casa', '8.8. 9.8. 7.7. 8.7.', '8.8. 9.8. 6.7. 8...', '3.3. 5.3. 1.1. 3...', '3.3. 5.3. 4.5. 5...'],
];
const junta = s => s.replace(/ /g, '');
for (const q in HARM) HARM[q] = HARM[q].split(' ');
for (const n in BATIDA) for (const q in BATIDA[n]) if (q !== 'P') BATIDA[n][q] = junta(BATIDA[n][q]);
const FECHOS = ['7.5.3.5.5...5...', '5.7.8.7.5...5.7.', '8.8.7.7.5.5.7.8.'];   // como a frase termina na quarta vez
function cancao(k) { const [tom, he, hr, voz, bat, a, b, c, d] = CANCOES[k]; return { tom, he: HARM[he], hr: HARM[hr], menor: hr > 'Z' ? 1 : 0, voz, B: BATIDA[bat], r: [junta(a), junta(b)], e: [junta(c), junta(d)], fecho: FECHOS[k % 3] }; }
let R = null, ultima = null, fraco = false;   // fraco: aparelho simples, a banda toca com menos camadas
// R é a corrida que está tocando; ultima, a batida que o chão desenha
function altura(ac, g) { const raiz = parseInt(ac[0], 16), E = MODO[ac[1]], o = Math.floor(g / 7); return (raiz > 6 ? raiz - 12 : raiz) + o * 12 + E[g - o * 7]; }
const nota5 = (menor, ch) => { const g = ch === 'z' ? -1 : ch === 'y' ? -2 : +ch, o = Math.floor(g / 5); return o * 12 + CINCO[menor][g - o * 5]; };
/* A forma: estrofe, um compasso de subida e refrão, quantas vezes couber. Até o ponto salvo ela é medida de trás para a frente,
   para a subida cair no último compasso e a fase voltar já no refrão. */
function forma(m) {
  const L = [], bloco = (q, n, v) => { for (let i = 0; i < n; i++) L.push({ q, i: q === 'r' ? i % 8 : i, v }); };
  if (!(m > 5 && m < 200)) return L; const voltas = Math.max(1, Math.floor((m - 4) / 13)), R8 = Math.min(16, Math.max(4, Math.floor((m - 4 - 4 * voltas) / voltas / 4) * 4)); let e = m - voltas * R8 - voltas - 1;
  for (let v = 0; v <= voltas; v++) { const n = Math.floor(e / (voltas + 1 - v)); e -= n; bloco('e', n, v); bloco('s', 1, v); if (v < voltas) bloco('r', R8, v); } return L;
}
function parte(comp) {
  if (comp < R.forma.length) return R.forma[Math.max(0, comp)]; const m = R.marco / 16, depois = comp >= m, c = depois ? comp - m + 4 : comp, i = c % 12, v = Math.floor(c / 12) + (depois ? 1 : 0);
  return i < 3 ? { q: 'e', i, v } : i === 3 ? { q: 's', i: 0, v } : { q: 'r', i: i - 4, v };
}
function acorde(passo) { const comp = Math.floor(passo / 16), P = parte(comp); return P.q === 'r' ? R.C.hr[P.i % 4] : R.C.he[P.q === 's' ? 3 : P.i % 4]; }
function corre(w, p, chefe, marco, k) {        // prepara a música de uma fase; na Corrida do Dia, a data escolhe a canção
  if (typeof k !== 'number') { let s = 0; for (const c of String(k || '')) s = (s * 31 + c.charCodeAt(0)) >>> 0; k = k ? s % 60 : w * 10 + p; if (k % 10 === 9) k -= 1; if (chefe) k = w * 10 + 9; }
  const C = cancao(k); R = { C, k, w, p, chefe, marco: marco / 40, medo: false, tom: C.tom, passo: 0, xs: null, ta: 0, forma: forma(marco / 640) }; ultima = C.B;
  if (ctx) via();
}
const FORCA = q => { if (!ultima || q < 0) return 0; const s = q % 16; return Math.max(+ultima.b[s] || 0, (+ultima.k[s] || 0) * .8, (+ultima.h[s] || 0) * .55) / 9; };
function guia(x, v, nivel, voo, medo) {       // chamada a cada quadro: agenda o que vem logo à frente da frutinha
  if (!R || !ctx || ctx.state !== 'running') return; const t = ctx.currentTime;
  if (R.xs === null || x < R.ult - 40 || Math.abs(x - R.xs - v * (t - R.ta)) > v * .09) { const novo = R.xs === null || x < R.ult - 40, q = Math.ceil(x / 40); R.xs = x; R.passo = novo ? q : Math.max(R.passo, q); } else { R.xs += v * (t - R.ta); R.xs += (x - R.xs) * .08; }
  R.ta = t; R.ult = x; if (!ligM) return;
  if (medo !== R.medo) { R.medo = medo; veu.frequency.setTargetAtTime(medo ? 1500 : 16000, t, .12); }
  const atraso = Math.min(.12, ctx.outputLatency || ctx.baseLatency || 0), limite = R.xs + v * (.12 + atraso);
  while (R.passo * 40 < limite) { const q = t + (R.passo * 40 - R.xs) / v - atraso; if (q > t - .02) compasso(R.passo, Math.max(t + .002, q), 40 / v, nivel, voo); R.passo++; }
}
// Nota sustentada: sobe rápido, segura e solta. det abre duas vozes, uma de cada lado da afinação.
function longa(dest, t, f, d, vol, tipo, filtro, det, vibra) {
  const g = ctx.createGain(), q = ctx.createBiquadFilter(); q.type = 'lowpass'; q.frequency.setValueAtTime(filtro, t); q.frequency.exponentialRampToValueAtTime(filtro * .55, t + d); q.Q.value = 1.2;
  g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.setValueAtTime(vol, t + Math.max(.013, d * .5)); g.gain.exponentialRampToValueAtTime(.0001, t + d + .05); q.connect(g); g.connect(dest);
  for (const s of det && !fraco ? [1 + det, 1 - det] : [1]) { const o = ctx.createOscillator(); o.type = tipo; o.frequency.setValueAtTime(f * s, t); if (vibra && d > .2) for (let i = 1; i * .045 < d; i++) o.frequency.linearRampToValueAtTime(f * s * (1 + (i % 2 ? vibra : -vibra) * Math.min(1, i / 4)), t + i * .045); o.connect(q); o.start(t); o.stop(t + d + .07); }
}
function canta5(voz, t, f, d, v) {            // a voz que canta a melodia
  const L = lead; if (voz !== 3 && voz !== 7) v *= 1.5;
  if (voz === 0) { nota(L, t, f, Math.min(.5, d + .16), v * .62, 'sawtooth', 0, 5200); nota(L, t, f * 2, .12, v * .22, 'square', 0, 5200); }
  else if (voz === 1) { longa(L, t, f, d, v * .4, 'sawtooth', 3400, .004); nota(L, t, f * 1.5, .05, v * .12, 'square', 0, 3000); }
  else if (voz === 2) { longa(L, t, f, d, v * .32, 'square', 2600, .007); longa(L, t, f * 2, d, v * .13, 'sawtooth', 4200, .005); }
  else if (voz === 3) { longa(L, t, f, d, v * .8, 'triangle', 5200, 0, .012); chia(L, t, .05, v * .16, 4200); }
  else if (voz === 4) { nota(L, t, f, .34, v * .95, 'sine'); nota(L, t, f * 4, .07, v * .32, 'sine'); nota(L, t, f * 2, .16, v * .25, 'triangle'); }
  else if (voz === 5) { longa(L, t, f, d, v * .27, 'sawtooth', 5200, .009); longa(L, t, f / 2, d, v * .15, 'square', 2000, .003); }
  else if (voz === 6) nota(L, t, f, Math.max(.16, d * .9), v * .52, 'square', 0, 4600);
  else longa(L, t, f, d, v * .85, 'sine', 9000, 0, .016);
}
function bate(tipo, t, v) {                   // a percussão de cada lugar
  if (tipo === 'tamborim') { nota(veu, t, 760, .05, v * .2, 'triangle', 560); chia(veu, t, .03, v * .14, 3600); }
  else if (tipo === 'agogo') { nota(veu, t, v > .7 ? 830 : 620, .11, v * .13, 'square', 0, 3400); }
  else if (tipo === 'conga') nota(veu, t, v > .7 ? 210 : 300, .13, v * .34, 'sine', v > .7 ? 150 : 230);
  else if (tipo === 'triangulo') { chia(veu, t, v > .7 ? .16 : .04, v * .1, 9000); nota(veu, t, 5200, v > .7 ? .2 : .04, v * .035, 'sine'); }
  else nota(veu, t, 92, .24, v * .5, 'sine', 58);
}
// A melodia cede à harmonia: nota longa que raspa numa nota do acorde (meio tom) desliza para ela.
function afina(ac, m, u) { for (const z of [0, 2, 4]) { const d = ((m - altura(ac, z)) % 12 + 12) % 12; if (d === 0) return m; } for (const z of [0, 2, 4]) { const d = ((m - altura(ac, z)) % 12 + 12) % 12; if (z === 0 && d === 11) continue; if ((d === 1 || d === 11) && (u > 2 || z === 2)) return d === 1 ? m - 1 : m + 1; } return m; }
function coro(t, f, v) { for (const [m, z] of [[620, 1], [1150, .7], [2500, .25]]) { const g = ctx.createGain(), q = ctx.createBiquadFilter(); q.type = 'bandpass'; q.frequency.value = m; q.Q.value = 5; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v * z, t + .03); g.gain.exponentialRampToValueAtTime(.0001, t + .24); q.connect(g); g.connect(lead); for (const s of [1, 1.013, .494]) { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f * s * .94, t); o.frequency.linearRampToValueAtTime(f * s, t + .06); o.connect(q); o.start(t); o.stop(t + .27); } } }   // "ei!" da torcida
function compasso(n, t, dur, nivel, voo) {
  const C = R.C, M = C.B, s = n % 16, comp = Math.floor(n / 16), P = parte(comp), ref = P.q === 'r', sobe = P.q === 's', ac = acorde(n), b = 48 + R.tom, vol = q => (+q || 0) / 9, vira = ref && P.i % 4 === 3 && s >= 12;
  eco.delayTime.setTargetAtTime(Math.min(.9, dur * 3), t, .05);
  // a virada antes do ponto salvo: a banda para um tempo, a caixa rufa e tudo volta junto
  const falta = R.marco - n; if (falta > 0 && falta <= 4) { for (const q of [0, .5]) chia(veu, t + dur * q, .05, .2 + (4 - falta) * .08, 1900); return; }
  if (falta === 0 || (ref && P.i === 0 && s === 0)) { chia(veu, t, 1.1, .34, 6200); nota(veu, t, 120, .55, .9, 'sine', 34); }
  // batucada
  const q = sobe ? (s < 8 ? (s % 4 ? 0 : 1) : s % 2 ? 0 : 1) * .8 : vol(M.b[s]);
  if (q && !(voo && s % 8)) {
    nota(veu, t, 168, .2, q, 'sine', 44); nota(veu, t, 900, .018, q * .18, 'square', 200);
    bomba.gain.cancelScheduledValues(t); bomba.gain.setValueAtTime(1 - .62 * q, t); bomba.gain.linearRampToValueAtTime(1, t + dur * 3.2);   // tudo respira com o bumbo
  }
  if (sobe) { const z = s / 16; if (s < 8 ? s % 2 === 0 : 1) { chia(veu, t, .06, .16 + z * .3, 1700 + z * 1500); nota(veu, t, 200 + z * 160, .05, .1 + z * .1, 'triangle', 140); } if (s === 0) sopro(t, dur * 16); }
  else {
    const k = vol(M.k[s]) * (P.q === 'e' && !P.v && !P.i ? .6 : 1); if (k && !voo) { chia(veu, t, k > .7 ? .13 : .06, k * .46, 1750); if (k > .7) { chia(veu, t + .011, .09, k * .24, 2600); nota(veu, t, 210, .08, k * .3, 'triangle', 130); } }
    if (vira) nota(veu, t, 260 - (s - 12) * 34, .13, .42, 'sine', 90);
  }
  const x = vol(M.x[s]); if (x && (dur > .1 || s % 2 === 0)) chia(veu, t, .03, x * (ref ? .4 : .28), 9500); const X = vol(M.X[s]); if (X && ref && !voo) chia(veu, t, dur * 1.3, X * .34, 8200);
  const pq = vol(M.p[s]); if (pq && (nivel > 0 || ref || comp > 1) && !sobe) bate(M.P, t, pq * (voo ? .6 : 1));
  // baixo: corpo com brilho e um grave puro por baixo
  const g = M.g[s], peso = ref ? 1 : .78; if (g !== '.' && !(sobe && s > 11)) { const f = hz(b - 12 + altura(ac, +g)); let u = 1; while (u < 4 && s + u < 16 && M.g[s + u] === '.') u++; const d = dur * Math.min(3, u) * .92; nota(bomba, t, f, d, .62 * peso, 'sine'); longa(bomba, t, f, d, ref ? .19 : .14, 'sawtooth', ref ? 1300 : 760); }
  // harmonia: cama longa, acordes curtos e o arpejo do refrão
  if (s === 0 || (ref && s === 8)) for (const z of [0, 2, 4]) longa(bomba, t, hz(b + 12 + altura(ac, z) % 12), dur * (ref ? 7.6 : 15), ref || voo ? .055 : .035, 'sawtooth', ref ? 2200 : 1300, .006);
  const h = vol(M.h[s]); if (h && !voo && !sobe && (ref || comp > 0)) for (const z of ref ? [0, 2, 4, 7] : [2, 4]) nota(bomba, t, hz(b + 12 + altura(ac, z)), dur * 1.7, h * (ref ? .13 : .1), 'sawtooth', 0, ref ? 3200 : 1900);
  if (voo || sobe && !fraco || (ref && !fraco && (nivel > 0 || P.v))) { const z = [0, 2, 4, 7, 9, 7, 4, 2, 0, 4, 7, 9, 11, 9, 7, 4][s]; nota(lead, t, hz(b + 24 + altura(ac, z)), dur * 1.4, voo ? .15 : .075, 'square', 0, voo ? 2400 : 1500 + (sobe ? s * 160 : 900)); }
  // melodia
  let l, i = s, voz = C.voz, v = .34;
  if (ref) { l = P.i % 4 === 3 && P.i > 3 ? C.fecho : C.r[P.i % 2]; v = .42; }
  else if (sobe) { l = C.r[0].slice(0, 4).repeat(4); v = .2 + s * .013; }
  else { l = comp < 1 && nivel < 1 ? C.r[0] : C.e[P.i % 2]; if (P.v % 2) voz = voz === 4 ? 7 : 4; v = .34; }
  const m = l[i]; if (m !== '.') {
    let u = i + 1; while (u < 16 && l[u] === '.') u++; const d = dur * Math.min(5, u - i) * .92, f = hz(b + 12 + afina(ac, nota5(C.menor, m), u - i)); canta5(voz, t, f, d, v);
    if (ref && !fraco) { if (P.i > 3 || nivel > 1) canta5(voz === 4 ? 0 : 4, t, f * 2, d, .13); if (nivel > 1 || P.v) nota(lead, t, hz(b + 12 + afina(ac, nota5(C.menor, String(Math.max(0, (m === 'z' ? -1 : +m) - 2))), 9)), d, .1, 'triangle'); }
  }
  if (ref && P.i % 2 === 1 && (s === 12 || (nivel > 1 && s === 14)) && !voo) coro(t, hz(b + 12 + altura(ac, 0) % 12), .3);
}
function sopro(t, d) { const s = ctx.createBufferSource(), g = ctx.createGain(), q = ctx.createBiquadFilter(); s.buffer = ruidoB; s.loop = true; q.type = 'bandpass'; q.Q.value = 1.4; q.frequency.setValueAtTime(400, t); q.frequency.exponentialRampToValueAtTime(7500, t + d); g.gain.setValueAtTime(.001, t); g.gain.exponentialRampToValueAtTime(.2, t + d * .95); g.gain.linearRampToValueAtTime(.0001, t + d); s.connect(q); q.connect(g); g.connect(veu); s.start(t); s.stop(t + d); }   // vento que sobe antes do refrão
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
G.Som = { inicia, toca, musica, corre, guia, canta, silencia, retoma, fimCorrida, leve: l => { fraco = l; }, sons: l => { ligS = l; }, clima: (t, v) => { tom = t; tempo = v; },
  pausa: () => { if (ctx && ctx.state === 'running') ctx.suspend().catch(() => {}); }, volta: () => { if (ctx) ctx.resume().catch(() => {}); }, _ctx: () => ctx, _R: () => R, forca: FORCA, _CANCOES: CANCOES };
})(window);
