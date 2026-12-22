// Som e música feitos na hora pelo aparelho, sem arquivo de áudio.
(function (G) {
'use strict';
let ctx = null, sai = null, mus = null, ligS = true, ligM = true, relogio = 0, passo = 0, prox = 0, ruido = null, chiado = null, tema = -1, pressa = 1;
const hz = m => 440 * Math.pow(2, (m - 69) / 12);
function inicia() {
  if (ctx) { if (ctx.state !== 'running') ctx.resume().catch(() => {}); return; }
  const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
  try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch (e) {}
  ctx = new A(); const comp = ctx.createDynamicsCompressor(); comp.connect(ctx.destination);
  sai = ctx.createGain(); sai.gain.value = .6; sai.connect(comp); mus = ctx.createGain(); mus.gain.value = .17; mus.connect(comp);
  ruido = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = ruido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  // o chiado do jato fica sempre ligado, mudo, e abre quando o dedo está na tela
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(); chiado = ctx.createGain(); s.buffer = ruido; s.loop = true; f.type = 'bandpass'; f.frequency.value = 2100; f.Q.value = .7; chiado.gain.value = 0; s.connect(f); f.connect(chiado); chiado.connect(sai); s.start();
  ctx.resume().catch(() => {}); musica(ligM);
}
function nota(dest, t, f, dur, vol, tipo, f2, filtro) {
  const o = ctx.createOscillator(), g = ctx.createGain(); o.type = tipo || 'sine'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
  g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  let x = o; if (filtro) { const q = ctx.createBiquadFilter(); q.type = 'lowpass'; q.frequency.setValueAtTime(filtro, t); q.frequency.exponentialRampToValueAtTime(filtro * .4, t + dur); o.connect(q); x = q; }
  x.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + .03);
}
function chia(dest, t, dur, vol, freq, q) { const s = ctx.createBufferSource(), g = ctx.createGain(), f = ctx.createBiquadFilter(); s.buffer = ruido; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q || .8; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur); s.connect(f); f.connect(g); g.connect(dest); s.start(t, Math.random() * .5); s.stop(t + dur); }
const ESC = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
const S = {
  estoura: (t, n) => { chia(sai, t, .05, .5, 3400); const m = 72 + ESC[Math.min(10, n)]; nota(sai, t, hz(m) * .6, .13, .34, 'sine', hz(m) * 1.3); chia(sai, t + .03, .16, .22, 1100); },
  pinga: t => nota(sai, t, 500 + Math.random() * 300, .09, .12, 'sine', 1300),
  banho: t => { chia(sai, t, .22, .26, 1500); nota(sai, t, 300, .12, .14, 'sine', 760); },
  pof: t => nota(sai, t, 190, .12, .3, 'triangle', 90, 900),
  lata: t => { nota(sai, t, 830, .22, .16, 'square', 780, 5000); nota(sai, t, 1270, .16, .1, 'square', 0, 6000); },
  alegre: t => [0, 4, 7, 12].forEach((d, i) => nota(sai, t + i * .055, hz(76 + d), .2, .2, 'triangle')),
  tempo: t => [84, 88, 91].forEach((m, i) => nota(sai, t + i * .06, hz(m), .2, .16, 'square', 0, 3800)),
  gelo: t => [96, 91, 103, 98].forEach((m, i) => nota(sai, t + i * .05, hz(m), .4, .1, 'sine')),
  bomba: t => { nota(sai, t, 170, .5, .6, 'sine', 36); chia(sai, t, .4, .6, 700); chia(sai, t + .06, .5, .3, 2600); },
  ruim: t => { nota(sai, t, 220, .34, .3, 'sawtooth', 70, 1400); nota(sai, t + .02, 233, .34, .2, 'sawtooth', 74, 1400); },
  apaga: t => chia(sai, t, .35, .34, 5200, .5),
  seco: t => { nota(sai, t, 150, .07, .2, 'square', 120, 700); nota(sai, t + .09, 130, .08, .2, 'square', 100, 700); },
  mega: t => { [0, 3, 7, 10, 12, 15, 19].forEach((d, i) => nota(sai, t + i * .045, hz(64 + d), .26, .2, 'sawtooth', 0, 3000)); chia(sai, t, .8, .4, 1800); },
  soco: t => { nota(sai, t, 260, .12, .3, 'triangle', 110); chia(sai, t, .07, .24, 1800); },
  zonzo: t => { for (let i = 0; i < 5; i++) nota(sai, t + i * .09, hz(80 - i * 3), .14, .18, 'triangle', hz(83 - i * 3)); },
  vence: t => [[60, 0], [64, .12], [67, .24], [72, .36], [67, .5], [72, .62], [76, .74]].forEach(([m, d]) => { nota(sai, t + d, hz(m + 7), .3, .2, 'sawtooth', 0, 2600); nota(sai, t + d, hz(m), .3, .18, 'triangle'); }),
  perde: t => [67, 66, 65, 60].forEach((m, i) => nota(sai, t + i * .2, hz(m), i === 3 ? .7 : .24, .22, 'sawtooth', i === 3 ? hz(56) : 0, 1300)),
  estrela: (t, n) => [0, 7, 12].forEach((d, i) => nota(sai, t + i * .05, hz(79 + n * 3 + d), .3, .18, 'triangle')),
  toque: t => nota(sai, t, 620, .06, .12, 'sine', 980),
  alarme: t => nota(sai, t, 990, .07, .1, 'square', 0, 3000),
};
function toca(q, a) { if (!ctx || !ligS || ctx.state !== 'running') return; S[q](ctx.currentTime + .003, a); }
function jato(l) { if (ctx && chiado) chiado.gain.setTargetAtTime(l && ligS ? .11 * l : 0, ctx.currentTime, .03); }

// ---------- música: um ritmo brasileiro por lugar, 8 compassos de 8 passos
// melodia em graus da escala (0 = tônica, 7 = oitava, a = 10); ponto = nota segue; - = silêncio
const MA = [0, 2, 4, 5, 7, 9, 11], ME = [0, 2, 3, 5, 7, 8, 10], MI = [0, 2, 4, 5, 7, 9, 10];
const T = [
  { tom: 60, esc: MA, bpm: 126, ac: [0, 0, 4, 4, 4, 4, 0, 0, 0, 0, 3, 3, 0, 4, 0, 0], mel: ['4.4.5.4.', '2.0.2.4.', '3.3.4.3.', '1.....-.', '3.3.4.3.', '1.z.1.3.', '2.2.3.2.', '0.....-.', '4.4.5.4.', '2.4.7.6.', '5.5.7.5.', '3.....5.', '4.7.6.5.', '4.3.2.1.', '0.2.4.2.', '0.....-.'], bumbo: '5...9...', caixa: '3.527.52', chique: '........', harm: '..6...6.', baixo: '0...4...', voz: ['sawtooth', 1900] }, // marchinha
  { tom: 62, esc: MA, bpm: 104, ac: [0, 5, 3, 4, 0, 5, 3, 4], mel: ['4..2..0.', '2.....4.', '5..4..3.', '1.....2.', '4..7..6.', '5.4...2.', '3..2..1.', '0.....-.'], bumbo: '8..4..8.', caixa: '....7...', chique: '5252525.', harm: '..7...7.', baixo: '0..0..4.', voz: ['triangle', 0] }, // reggae de praia
  { tom: 57, esc: MI, bpm: 112, ac: [0, 0, 6, 0, 0, 3, 6, 0], mel: ['4.4.2.4.', '6.4.2.0.', '1.1.3.1.', '0.....-.', '4.6.7.6.', '5.3.5.3.', '1.3.1.z.', '0.....-.'], bumbo: '9..7....', caixa: '......7.', chique: '3.7.3.7.', harm: '..4..4..', baixo: '0..0..4.', voz: ['square', 1700] }, // baião
  { tom: 64, esc: ME, bpm: 132, ac: [0, 5, 2, 6, 0, 5, 3, 4], mel: ['0-0-2.0.', '4..2..0.', '2-2-4.2.', '6..4..1.', '7-7-6.4.', '5..4..2.', '3.4.5.3.', '4.....-.'], bumbo: '9..9..7.', caixa: '..6..6.4', chique: '4343434.', harm: '6..6..6.', baixo: '0..0..0.', voz: ['square', 2300] }, // batida de laje
  { tom: 57, esc: ME, bpm: 140, ac: [0, 0, 5, 6, 0, 0, 3, 4], mel: ['0.2.4.2.', '0.2.4.7.', '5.4.2.4.', '6.4.1.4.', '7.6.4.2.', '4.2.0.2.', '3.5.7.5.', '4.....-.'], bumbo: '9.6.9.6.', caixa: '..8...83', chique: '5353535.', harm: '5.5.5.5.', baixo: '0.0.4.0.', voz: ['sawtooth', 2400] }, // vulcão, galope
];
const grau = (k, g) => k.tom + k.esc[((g % 7) + 7) % 7] + 12 * Math.floor(g / 7);
function agenda() {
  if (!ctx || ctx.state !== 'running') return; const k = T[Math.max(0, tema)]; if (prox < ctx.currentTime) prox = ctx.currentTime + .05;
  while (prox < ctx.currentTime + .32) {
    const N = k.ac.length, p = passo % 8, c = Math.floor(passo / 8) % N, volta = Math.floor(passo / 8 / N) % 4, seg = 60 / k.bpm / 4 / pressa, a = k.ac[c], v = (s, i) => s[i] === '.' ? 0 : +s[i] / 9;
    let x; if (x = v(k.bumbo, p)) nota(mus, prox, 120, .16, x * 1.1, 'sine', 45); if (x = v(k.caixa, p)) chia(mus, prox, .08, x * .42, 2400); if (x = v(k.chique, p)) chia(mus, prox, .03, x * .3, 8000, 2);
    if (k.baixo[p] !== '.') nota(mus, prox, hz(grau(k, a + +k.baixo[p]) - 24), seg * 2.6, .85, 'triangle', 0, 650);
    if (x = v(k.harm, p)) for (const d of [0, 2, 4]) nota(mus, prox, hz(grau(k, a + d)), seg * 1.5, x * .2, 'sawtooth', 0, 1500);
    if (volta !== 3) { const s = k.mel[c], h = s[p]; if (h !== '.' && h !== '-') { let d = 1; while (p + d < 8 && s[p + d] === '.') d++; const g = h === 'z' ? -1 : parseInt(h, 16), f = hz(grau(k, g) + 12); nota(mus, prox, f, seg * d * .95 + .05, .3, k.voz[0], 0, k.voz[1]); if (volta === 2) nota(mus, prox, f * 2, seg * d * .8, .08, 'sine'); } }
    passo++; prox += seg;
  }
}
function musica(l, qual, ritmo) { ligM = l; if (qual !== undefined && qual !== tema) { tema = qual; passo = 0; } if (ritmo) pressa = ritmo; clearInterval(relogio); relogio = 0; if (l && ctx) relogio = setInterval(agenda, 90); }
G.Som = { inicia, toca, jato, musica, som: l => { ligS = l; if (!l) jato(0); }, para: () => { clearInterval(relogio); relogio = 0; jato(0); }, volta: () => { if (ctx && ctx.state !== 'running') ctx.resume().catch(() => {}); musica(ligM); } };
})(window);
