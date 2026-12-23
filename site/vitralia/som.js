// Sons e música feitos na hora pelo aparelho: tudo com timbre de vidro.
(function (G) {
'use strict';
let ctx = null, sai = null, mus = null, eco = null, ruido = null, ligS = true, ligM = true, relogio = 0, prox = 0, passo = 0, mundo = 0, forca = 0, tocando = false;
const hz = m => 440 * Math.pow(2, (m - 69) / 12);
function inicia() {
  if (ctx) { if (ctx.state !== 'running') ctx.resume().catch(() => {}); return; }
  const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
  try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch (e) {}
  arma(new A()); ctx.resume().catch(() => {}); if (ligM && tocando) liga();
}
function arma(c) {
  ctx = c; const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 5; comp.connect(ctx.destination);
  sai = ctx.createGain(); sai.gain.value = 1.05; sai.connect(comp); mus = ctx.createGain(); mus.gain.value = .4; mus.connect(comp);
  const n = Math.floor(ctx.sampleRate * 1.8), b = ctx.createBuffer(2, n, ctx.sampleRate); // eco de nave de igreja
  for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2); }
  const v = ctx.createConvolver(); v.buffer = b; const g = ctx.createGain(); g.gain.value = .22; eco = ctx.createGain(); eco.gain.value = 1; eco.connect(v); v.connect(g); g.connect(comp);
  ruido = ctx.createBuffer(1, ctx.sampleRate * .5, ctx.sampleRate); const d = ruido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
}
// Vidro: nota pura com parciais desafinados que somem depressa.
function vidro(dest, t, m, vol, dur, molhado) {
  const f = hz(m), g = ctx.createGain(); g.connect(dest); if (molhado) g.connect(eco);
  [[1, 1, 1], [2.76, .32, .45], [5.4, .13, .2]].forEach(([k, v, q]) => { if (f * k > 15000) return; const o = ctx.createOscillator(), a = ctx.createGain(); o.frequency.value = f * k; a.gain.setValueAtTime(.0001, t); a.gain.linearRampToValueAtTime(vol * v, t + .004); a.gain.exponentialRampToValueAtTime(.0001, t + dur * q); o.connect(a); a.connect(g); o.start(t); o.stop(t + dur * q + .02); });
}
function tom(dest, t, f, f2, dur, vol, tipo) { const o = ctx.createOscillator(), a = ctx.createGain(); o.type = tipo || 'sine'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur); a.gain.setValueAtTime(.0001, t); a.gain.linearRampToValueAtTime(vol, t + .005); a.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(a); a.connect(dest); o.start(t); o.stop(t + dur + .02); }
function chia(dest, t, dur, vol, freq, q) { const s = ctx.createBufferSource(), a = ctx.createGain(), f = ctx.createBiquadFilter(); s.buffer = ruido; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q || .7; a.gain.setValueAtTime(vol, t); a.gain.exponentialRampToValueAtTime(.0001, t + dur); s.connect(f); f.connect(a); a.connect(dest); s.start(t, Math.random() * .2); s.stop(t + dur); }
// Músicas próprias (0 a 4): acordes (graus em semitons), andamento e desenho do dedilhado.
const MUS = [
  { base: 60, bpm: 92, ac: [[0, 4, 7, 11], [9, 12, 16, 19], [5, 9, 12, 16], [7, 11, 14, 17]], des: [0, 2, 1, 3, 2, 1, 3, 2] },
  { base: 57, bpm: 84, ac: [[0, 3, 7, 10], [8, 12, 15, 19], [3, 7, 10, 14], [10, 14, 17, 20]], des: [0, 1, 2, 3, 3, 2, 1, 2] },
  { base: 62, bpm: 100, ac: [[0, 4, 7, 9], [2, 5, 9, 12], [7, 11, 14, 16], [0, 4, 7, 11]], des: [0, 3, 1, 2, 0, 3, 2, 1] },
  { base: 58, bpm: 76, ac: [[0, 3, 7, 14], [5, 8, 12, 15], [8, 12, 15, 19], [7, 11, 14, 17]], des: [0, 2, 3, 2, 1, 2, 3, 1] },
  { base: 60, bpm: 104, ac: [[0, 4, 7, 14], [4, 7, 11, 14], [5, 9, 12, 16], [7, 12, 14, 19]], des: [0, 1, 3, 2, 3, 1, 2, 3] },
  // Melodias sacras de domínio público (5 a 9). "|X" troca o acorde; "F4.3" é a nota fá 4 durante 3 passos; "-.2" é pausa.
  { base: 58, passo: .155, arp: 2, pulso: 6, tom: 'Noite Feliz, Gruber, 1818', mel: '|Bb F4.3 G4.1 F4.2 D4.6 F4.3 G4.1 F4.2 D4.6 |F C5.4 C5.2 A4.6 |Bb B4.4 B4.2 F4.6 |Eb G4.4 G4.2 B4.3 A4.1 G4.2 |Bb F4.3 G4.1 F4.2 D4.6 |Eb G4.4 G4.2 B4.3 A4.1 G4.2 |Bb F4.3 G4.1 F4.2 D4.6 |F C5.4 C5.2 E5.3 C5.1 A4.2 |Bb B4.6 D5.6 |Bb B4.3 F4.1 D4.2 |F F4.3 E4.1 C4.2 |Bb B3.12', bem: 'BE' },
  { base: 57, passo: .2, arp: 2, pulso: 4, tom: 'Ó fronte ensanguentada, Hassler, 1601', mel: '|Am -.12 E4.4 |Am A4.4 |C G4.4 |Dm F4.4 |Am E4.4 |Dm D4.8 |Am E4.4 |E B4.4 |Am C5.4 C5.4 |E B4.4 B4.4 |Am A4.12 E4.4 |F A4.4 |C G4.4 |Dm F4.4 |Am E4.4 |Dm D4.8 |C E4.4 |G B4.4 |Am C5.4 |F C5.4 |E B4.4 B4.4 |Am A4.12 -.4 |F -.16 |C -.16 |Dm -.16 |E -.16' },
  { base: 55, passo: .245, arp: 3, pulso: 3, tom: 'Jesus, alegria dos homens, Bach, 1723', mel: '|G -.1 G4.1 A4.1 B4.1 D5.1 C5.1 |C C5.1 E5.1 D5.1 |G D5.1 G5.1 F#5.1 G5.1 D5.1 B4.1 G4.1 A4.1 B4.1 |C C5.1 D5.1 E5.1 |G D5.1 C5.1 B4.1 |Am A4.1 B4.1 G4.1 |D F#4.1 G4.1 A4.1 D4.1 F#4.1 A4.1 C5.1 B4.1 A4.1 |G B4.1 G4.1 A4.1 B4.1 D5.1 C5.1 |C C5.1 E5.1 D5.1 |G D5.1 G5.1 F#5.1 |Em G5.1 D5.1 B4.1 G4.1 A4.1 B4.1 |C E5.1 D5.1 C5.1 |G B4.1 A4.1 G4.1 |D D4.1 G4.1 F#4.1 |G G4.9' },
  { base: 62, passo: .24, arp: 1, pulso: 2, tom: 'Hino à alegria, Beethoven, 1824', mel: '|D F#4.2 F#4.2 G4.2 A4.2 |A A4.2 G4.2 F#4.2 E4.2 |D D4.2 D4.2 E4.2 F#4.2 |A F#4.3 E4.1 E4.4 |D F#4.2 F#4.2 G4.2 A4.2 |A A4.2 G4.2 F#4.2 E4.2 |D D4.2 D4.2 E4.2 F#4.2 |A E4.3 D4.1 |D D4.4 |A E4.2 E4.2 |D F#4.2 D4.2 |A E4.2 F#4.1 G4.1 |D F#4.2 D4.2 |A E4.2 F#4.1 G4.1 |Bm F#4.2 E4.2 |Em D4.2 E4.2 |A A3.4 |D F#4.2 F#4.2 G4.2 A4.2 |A A4.2 G4.2 F#4.2 E4.2 |D D4.2 D4.2 E4.2 F#4.2 |A E4.3 D4.1 |D D4.4' },
  { base: 55, passo: .23, arp: 2, pulso: 0, tom: 'Veni Creator Spiritus, canto gregoriano', mel: '|G G4.2 A4.2 G4.1 F4.1 G4.2 |Am A4.1 G4.1 |C C5.2 D5.2 C5.6 |C C5.2 |G G4.2 |Am A4.2 C5.2 |G D5.1 C5.1 D5.2 |C E5.2 |G D5.6 |Am C5.2 D5.1 E5.1 |C C5.1 B4.1 |Am A4.1 G4.1 |C C5.1 D5.1 G4.2 |F A4.2 |C C5.6 |G B4.1 C5.1 |Am A4.2 |C G4.1 F4.1 |F A4.2 C5.2 |C G4.2 |F F4.2 |G G4.8 -.4' },
];
const MEL = [[4, -1, -1, 5, -1, -1, 3, -1], [5, -1, 4, -1, -1, 3, -1, -1], [6, -1, -1, -1, 5, -1, 4, -1], [4, -1, 5, -1, 6, -1, -1, -1]];
const NOTA = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
for (const M of MUS) if (M.mel) { // prepara a melodia: nota e acorde de cada passo
  M.n = []; M.c = []; let ac = null, ini = 0; for (const x of M.mel.split(' ')) { if (x[0] === '|') { const r = NOTA[x[1]] + (x[2] === 'b' ? -1 : x[2] === '#' ? 1 : 0), m = x.endsWith('m'), b = 48 + r + (r < 7 ? 12 : 0); ac = [b, b + (m ? 3 : 4), b + 7, b + 12]; ini = M.c.length; continue; }
    const [n, d] = x.split('.'); if (n !== '-') M.n[M.c.length] = [NOTA[n[0]] - (M.bem && M.bem.includes(n[0]) ? 1 : 0) + (n[1] === '#' ? 1 : 0) + 12 * (+n.slice(-1) + 1), +d]; for (let i = 0; i < +d; i++) M.c.push([ac, M.c.length - ini]); }
}
const passoS = M => M.passo || 60 / M.bpm / 4;
function canta(t, M) { // toca um passo de uma melodia pronta
  const s = passo % M.c.length, volta = Math.floor(passo / M.c.length) % 2, [a, k] = M.c[s], n = M.n[s]; let d = 1; while (s + d < M.c.length && M.c[s + d][0] === a) d++;
  if (n) { const q = n[1] * M.passo; vidro(mus, t, n[0] + 12, .3, Math.max(.9, q * 1.5), true); if (volta) vidro(mus, t, n[0] + 24, .06, .8, true); if (n[1] > 1) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.value = hz(n[0]); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.075, t + Math.min(.12, q * .4)); g.gain.linearRampToValueAtTime(.0001, t + q); o.connect(g); g.connect(mus); g.connect(eco); o.start(t); o.stop(t + q + .05); } }
  if (k === 0) { tom(mus, t, hz(a[0] - 12), 0, Math.min(2.2, d * M.passo + .4), .3); a.slice(0, 3).forEach(m => { const o = ctx.createOscillator(), g = ctx.createGain(), l = d * M.passo; o.type = 'triangle'; o.frequency.value = hz(m); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.04, t + l * .3); g.gain.linearRampToValueAtTime(.0001, t + l * 1.05); o.connect(g); g.connect(mus); g.connect(eco); o.start(t); o.stop(t + l * 1.1); }); }
  if (k % M.arp === 0 && (k || !n)) vidro(mus, t, a[[0, 2, 1, 3, 2, 1][(k / M.arp) % 6]] + 12, .07, .7, true);
  if (M.pulso) { if (forca > .35 && s % M.pulso === M.pulso - 1) chia(mus, t, .05, .12 * forca, 7200, 1.2); if (forca > .6 && s % M.pulso === 0) tom(mus, t, 110, 46, .16, .4 * forca); }
  if (forca > .75) vidro(mus, t + M.passo / 2, a[s % 4] + 24, .035, .3);
}
function acorde() { if (MUS[mundo].mel) return MUS[mundo].c[passo % MUS[mundo].c.length][0]; const M = MUS[mundo], a = M.ac[Math.floor(passo / 16) % 4]; return a.map(n => M.base + n); }
function nota16(t) {
  if (MUS[mundo].mel) { canta(t, MUS[mundo]); return; }
  const M = MUS[mundo], c = Math.floor(passo / 16), s = passo % 16, a = M.ac[c % 4].map(n => M.base + n);
  if (s % 2 === 0) { const n = a[M.des[s / 2]]; vidro(mus, t, n + 12, .16 + (s % 8 === 0 ? .05 : 0), .9, true); }
  if (s === 0) { tom(mus, t, hz(a[0] - 24), 0, 1.5, .34); a.slice(0, 3).forEach(n => { const o = ctx.createOscillator(), g = ctx.createGain(), d = 60 / M.bpm * 4; o.type = 'triangle'; o.frequency.value = hz(n); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.05, t + d * .4); g.gain.linearRampToValueAtTime(.0001, t + d * 1.05); o.connect(g); g.connect(mus); g.connect(eco); o.start(t); o.stop(t + d * 1.1); }); }
  if (s === 8) tom(mus, t, hz(a[2] - 24), 0, .8, .2);
  if (Math.floor(c / 4) % 2 && s % 2 === 0) { const m = MEL[c % 4][s / 2]; if (m >= 0) { const e = a.concat(a.map(n => n + 12)); vidro(mus, t, e[m] + 12, .2, 1.4, true); } } // melodia entra a cada 4 compassos
  if (forca > .35) { if (s % 4 === 2) chia(mus, t, .05, .16 * forca, 7200, 1.2); if (s % 8 === 4) chia(mus, t, .1, .2 * forca, 2100, .9); }
  if (forca > .6 && s % 8 === 0) tom(mus, t, 110, 46, .16, .5 * forca);
  if (forca > .75 && s % 2) vidro(mus, t, a[(s >> 1) % 4] + 24, .06, .3);
}
function agenda() { if (!ctx || ctx.state !== 'running') return; const d = passoS(MUS[mundo]); if (prox < ctx.currentTime) prox = ctx.currentTime + .06; while (prox < ctx.currentTime + .22) { nota16(prox); prox += d; passo++; } }
function liga() { if (!relogio) { relogio = setInterval(agenda, 60); if (ctx) prox = ctx.currentTime + .1; } }
function desliga() { clearInterval(relogio); relogio = 0; }
const PENTA = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
const S = {
  move: t => vidro(sai, t, 93, .06, .08),
  gira: t => { vidro(sai, t, 86, .1, .12); vidro(sai, t + .03, 91, .08, .1); },
  pousa: t => { tom(sai, t, 170, 70, .1, .35); vidro(sai, t, 79, .1, .2); },
  larga: t => { tom(sai, t, 220, 55, .15, .55); chia(sai, t, .06, .18, 1200); vidro(sai, t, 74, .13, .25); },
  funde: (t, n) => { const m = MUS[mundo].base + 12 + PENTA[Math.min(10, Math.floor(n / 2))]; vidro(sai, t, m, .15, .5, true); vidro(sai, t + .06, m + 7, .1, .5, true); },
  brilha: t => { for (let i = 0; i < 5; i++) vidro(sai, t + i * .028, 88 + PENTA[i], .05, .2); },
  quebra: (t, n, e) => { // n = vidros, e = embalo
    const a = acorde(), k = Math.min(1, n / 30); chia(sai, t, .28 + k * .3, .5 + k * .3, 5200, .5); chia(sai, t, .12, .5, 1800); tom(sai, t, 130, 42, .25 + k * .2, .4 + k * .35);
    for (let i = 0; i < 6 + k * 12; i++) vidro(sai, t + .02 + Math.random() * (.35 + k * .4), 84 + Math.random() * 22, .05 + Math.random() * .05, .25, true);
    const r = a.concat(a.map(x => x + 12), a.map(x => x + 24)); for (let i = 0; i < 4; i++) vidro(sai, t + .05 + i * .07, r[Math.min(11, i + Math.min(7, e - 1))] + 12, .2, .9, true); },
  cai: (t, d) => { tom(sai, t, 140, 60, .12, .3 + d * .05); vidro(sai, t, 76, .08, .2); },
  prisma: t => { for (let i = 0; i < 12; i++) vidro(sai, t + i * .035, 72 + PENTA[i % 11] + (i > 10 ? 12 : 0), .1, .5, true); },
  ganha: t => [0, 4, 7, 12].forEach((n, i) => vidro(sai, t + i * .07, 79 + n, .14, .6, true)),
  sobe: t => { chia(sai, t, .22, .25, 420, 1.2); tom(sai, t, 80, 120, .2, .3); },
  esfria: t => { vidro(sai, t, 67, .1, .3); vidro(sai, t + .1, 62, .08, .4); },
  acende: (t, i) => vidro(sai, t, MUS[mundo].base + 12 + PENTA[i % 11], .12, .8, true),
  vence: t => { const b = MUS[mundo].base; [0, 4, 7, 12, 16, 19, 24].forEach((n, i) => vidro(sai, t + i * .09, b + 12 + n, .2, 1.4, true)); [0, 7, 12, 16].forEach(n => vidro(sai, t + .7, b + n, .16, 2.2, true)); },
  perde: t => [64, 60, 57, 52].forEach((m, i) => vidro(sai, t + i * .2, m, .2, .9, true)),
  toque: t => vidro(sai, t, 88, .08, .12),
};
function toca(q, a, b) { if (!ctx || !ligS || ctx.state !== 'running') return; S[q](ctx.currentTime + .004, a, b); }
G.Som = { MUS, inicia, toca, S,
  ajusta(s, m) { ligS = s; ligM = m; if (m && tocando) liga(); else desliga(); },
  musica(m, on) { if (m !== mundo) { mundo = m; passo = 0; } tocando = on !== false; if (tocando && ligM) liga(); else desliga(); },
  forca(v) { forca += (v - forca) * .3; },
  dorme() { desliga(); if (ctx) ctx.suspend().catch(() => {}); }, acorda() { if (!ctx) return; ctx.resume().catch(() => {}); if (tocando && ligM) liga(); },
  // Para medir a música sem ouvir: renderiza segundos em memória.
  async mede(m, seg, f) { const g = [ctx, sai, mus, eco, ruido, mundo, passo, forca]; const o = new OfflineAudioContext(1, 44100 * seg, 44100); arma(o); mundo = m; passo = 0; forca = f || 0; const d = passoS(MUS[m]); for (let t = .05; t < seg - .2; t += d) { nota16(t); passo++; } const r = o.startRendering(); [ctx, sai, mus, eco, ruido, mundo, passo, forca] = g; return (await r).getChannelData(0); },
  async medeS(q, a, b) { const g = [ctx, sai, mus, eco, ruido]; const o = new OfflineAudioContext(1, 44100 * 2, 44100); arma(o); S[q](.01, a, b); const r = o.startRendering(); [ctx, sai, mus, eco, ruido] = g; return (await r).getChannelData(0); } };
})(window);
