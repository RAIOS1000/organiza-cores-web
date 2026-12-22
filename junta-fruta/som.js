// Som e música feitos na hora pelo aparelho, sem arquivo de áudio.
(function (G) {
'use strict';
let ctx = null, sai = null, mus = null, ligS = true, ligM = true, relogio = 0, passo = 0, prox = 0, tom = 0, tempo = 0.19, ruidoB = null;
const hz = m => 440 * Math.pow(2, (m - 69) / 12);
function inicia() {
  if (ctx) { if (ctx.state !== 'running') ctx.resume().catch(() => {}); return; }
  const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
  try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch (e) {}
  ctx = new A();
  const comp = ctx.createDynamicsCompressor(); comp.connect(ctx.destination);
  sai = ctx.createGain(); sai.gain.value = .55; sai.connect(comp);
  mus = ctx.createGain(); mus.gain.value = .2; mus.connect(comp);
  ruidoB = ctx.createBuffer(1, ctx.sampleRate * .3, ctx.sampleRate); const d = ruidoB.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  ctx.resume().catch(() => {}); musica(ligM);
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
  if (!ctx || ctx.state !== 'running') return;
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
G.Som = { inicia, toca, musica, sons: l => { ligS = l; }, clima: (t, v) => { tom = t; tempo = v; },
  pausa: () => { if (ctx && ctx.state === 'running') ctx.suspend().catch(() => {}); }, volta: () => { if (ctx) ctx.resume().catch(() => {}); }, _ctx: () => ctx };
})(window);
