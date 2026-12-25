import { MUSICAS2 } from './musicas.js';
import { RADIO } from './radio.js';
// Som todo gerado na hora: nenhuma gravação, nenhuma melodia existente.
let ac, mestre, gMus, gFx, ruido, motor, derr, vento; const buf = {};
export const op = { som: true, musica: true };
const hz = (n) => 440 * 2 ** ((n - 69) / 12);
export function acorda() {
  if (!ac) {
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return; try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
    ac = new A(); mestre = ac.createGain(); const comp = ac.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 5; mestre.connect(comp).connect(ac.destination);
    gMus = ac.createGain(); gFx = ac.createGain(); gMus.connect(mestre); gFx.connect(mestre);
    ruido = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = ruido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; aplica();
  }
  if (ac.state !== 'running') ac.resume().catch(() => {});
}
export function aplica() { if (!ac) return; mestre.gain.value = op.som ? .85 : 0; gMus.gain.value = op.musica ? (baixo ? .1 : .5) : 0; gFx.gain.value = .8; }
let baixo = false; export function abaixa(v) { if (baixo !== v) { baixo = v; aplica(); } } // música baixinha enquanto a história é lida
export function dorme(s) { if (!ac) return; if (s) ac.suspend().catch(() => {}); else ac.resume().catch(() => {}); }
function env(g, t, a, v, d) { g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); }
function tom(f, t, d, v, tipo = 'triangle', para = 0, saida = gFx) { const o = ac.createOscillator(), g = ac.createGain(); o.type = tipo; o.frequency.setValueAtTime(f, t); if (para) o.frequency.exponentialRampToValueAtTime(para, t + d); env(g, t, .006, v, d); o.connect(g).connect(saida); o.start(t); o.stop(t + d + .05); }
function chiado(t, d, v, f, q = 1, tipo = 'bandpass', para = 0, saida = gFx) { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = ruido; b.type = tipo; b.Q.value = q; b.frequency.setValueAtTime(f, t); if (para) b.frequency.exponentialRampToValueAtTime(para, t + d); env(g, t, .008, v, d); s.connect(b).connect(g).connect(saida); s.start(t, Math.random()); s.stop(t + d + .05); }
// corda dedilhada (Karplus-Strong), em par levemente desafinado como na viola
function corda(n) { if (buf[n]) return buf[n]; const sr = ac.sampleRate, L = Math.floor(sr * 1.3), b = ac.createBuffer(1, L, sr), d = b.getChannelData(0); for (const [ce, am] of [[0, .55], [5, .45]]) { const P = Math.round(sr / (hz(n) * 2 ** (ce / 1200))), l = new Float32Array(P); let y = 0; for (let i = 0; i < P; i++) { y = .45 * y + .55 * (Math.random() * 2 - 1); l[i] = y; } let k = 0; for (let i = 0; i < L; i++) { const j = (k + 1) % P, v = l[k]; d[i] += v * am; l[k] = (v * .5 + l[j] * .5) * .9965; k = j; } } return buf[n] = b; }
function viola(n, t, v) { const s = ac.createBufferSource(), g = ac.createGain(), f = ac.createBiquadFilter(); s.buffer = corda(n); f.type = 'peaking'; f.frequency.value = 2400; f.gain.value = 5; g.gain.value = v; s.connect(f).connect(g).connect(gMus); s.start(t); }
function sanfona(n, t, d, v) { const f = ac.createBiquadFilter(), g = ac.createGain(); f.type = 'lowpass'; f.frequency.value = 1900; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .035); g.gain.setValueAtTime(v, t + d * .75); g.gain.linearRampToValueAtTime(.0001, t + d); for (const c of [-7, 7]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(n); o.detune.value = c; o.connect(f); o.start(t); o.stop(t + d + .02); } f.connect(g).connect(gMus); }

// ---- música: "Estrada Goiana", composta para o jogo. Graus da escala maior; - segura, . pausa ----
const MUSICAS = {
  viola: { tom: 57, bpm: 132, acordes: 'A A E E E E A A D D A A E E A A'.split(' '),
    a: ['5 5 6 5 8 - 5 -', '3 - 5 - 3 2 1 -', '2 2 3 2 5 - 2 -', '0 - 2 - 5 - - .', '2 3 4 3 2 - 4 -', '5 4 3 2 4 - 2 -', '3 - 5 - 8 - 5 -', '8 - - . 5 6 7 .', '8 8 9 8 6 - 8 -', '6 - 4 - 6 5 4 -', '5 5 6 5 3 - 5 -', '10 - 8 - 5 - - .', '9 - 8 7 6 - 5 -', '4 5 4 3 2 - 4 -', '3 - 2 - 1 - - .', '1 . 1 . 8 - - .'],
    b: ['3 . 5 . 8 . 10 .', '9 8 7 8 5 - - .', '7 . 5 . 2 . 5 .', '6 5 4 5 2 - - .', '4 . 5 . 7 . 9 .', '8 7 6 7 5 - - .', '8 5 6 5 3 5 6 7', '8 - - - . . 5 .', '6 . 8 . 11 . 10 .', '9 8 6 8 4 - - .', '8 5 6 5 10 - 8 -', '5 6 5 3 1 - - .', '2 3 4 5 7 - 5 -', '9 - 7 - 5 - 4 -', '3 5 8 5 6 5 3 2', '1 - . . 1 . . .'] },
};
const ESC = [0, 2, 4, 5, 7, 9, 11], grau = (g) => { const k = g - 1, o = Math.floor(k / 7); return o * 12 + ESC[k - o * 7]; };
const TRI = { A: [1, 3, 5], E: [5, 7, 2, 4], D: [4, 6, 1] }, RAIZ = { A: 0, E: -5, D: -7 };
let mus = null;
export function toca(nome) { if (mus && mus.nome === nome) return; mus = { nome, m: RADIO[nome]?.m || MUSICAS2[nome] || MUSICAS[nome] || MUSICAS.viola, i: 0, t: 0, rapido: 1, baixo: 1 }; }
export function paraMusica() { mus = null; }
export function ritmo(v) { if (mus) mus.rapido = v; }
const fortes = []; export function batida(t) { // 1 no tempo forte, desce até 0; sem música, um compasso calmo
  if (!ac || !mus || ac.state !== 'running' || !op.musica || !op.som) return Math.exp(-(t % .55) * 5); const n = ac.currentTime; while (fortes.length > 1 && fortes[1] <= n) fortes.shift(); return fortes[0] <= n ? Math.exp(-(n - fortes[0]) * 5) : 0;
}
// Um erro de som nunca pode parar o jogo: se uma música falhar, ela cala e a corrida continua.
export function quadro() { try { agenda(); } catch (e) { console.error('música', mus?.nome, e); mus = null; } }
function agenda() { // agenda um pouco à frente
  if (!ac || !mus || ac.state !== 'running') return; const c = mus.m; if (mus.t < ac.currentTime) mus.t = ac.currentTime + .06;
  while (mus.t < ac.currentTime + .22) { if (mus.i % 2 === 0) fortes.push(mus.t); if (fortes.length > 12) fortes.shift(); (c.bat ? nota2 : nota)(c, mus.i, mus.t, 30 / (c.bpm * mus.rapido)); mus.t += 30 / (c.bpm * mus.rapido) * (mus.i % 2 ? .96 : 1.04); mus.i++; }
}
function nota(c, i, t, d) {
  const passo = i % 8, comp = Math.floor(i / 8), bar = comp % 16, parte = Math.floor(comp / 16) % 4, ac0 = c.acordes[bar], tri = TRI[ac0], mel = (parte === 1 || parte === 3 ? c.b : c.a)[bar].split(' '), x = mel[passo];
  let dur = 1; while (passo + dur < 8 && mel[passo + dur] === '-') dur++;
  if (x !== '-' && x !== '.') { const g = +x; let g2 = g - 2; if (!tri.includes(((g2 - 1) % 7 + 7) % 7 + 1) && passo % 2 === 0) { g2 = g - 3; if (!tri.includes(((g2 - 1) % 7 + 7) % 7 + 1)) g2 = g - 2; }
    const n = c.tom + 12 + grau(g), n2 = c.tom + 12 + grau(g2); if (parte === 2) { sanfona(n, t, d * dur * .95, .05); sanfona(n2, t, d * dur * .95, .038); } else { viola(n, t, .5); viola(n2, t + .008, .36); } }
  const R = c.tom - 12 + RAIZ[ac0]; if (passo % 4 === 0) tom(hz(R + (passo === 4 ? (ac0 === 'A' ? -5 : 7) : 0)), t, d * 1.7, .42, 'triangle', 0, gMus); if (passo === 7) tom(hz(R + 4), t, d * .8, .2, 'triangle', 0, gMus);
  if (passo % 4 === 2 || passo === 5) tri.slice(0, 3).forEach((g, k) => { if (parte === 2 || passo === 5) viola(c.tom + grau(g) + (g > 4 ? 0 : 12), t + k * .012, .15); else sanfona(c.tom + grau(g) + (g > 4 ? 0 : 12), t, d * .7, .02); });
  chiado(t, .035, passo % 2 ? .05 : .025, 7500, .8, 'highpass', 0, gMus); if (passo % 4 === 0) tom(120, t, .13, .4, 'sine', 48, gMus); if (passo === 2 || passo === 6) { chiado(t, .07, .16, 1500, 1.4, 'bandpass', 0, gMus); chiado(t + .012, .06, .1, 1900, 1.4, 'bandpass', 0, gMus); } if (bar % 4 === 3 && passo === 7) chiado(t, .06, .14, 1700, 1.4, 'bandpass', 0, gMus);
}
// ---- os outros ritmos do Brasil, no mesmo formato de dados ----
const MEN = [0, 2, 3, 5, 7, 8, 11], graus = (g, menor) => { const k = g - 1, o = Math.floor(k / 7); return o * 12 + (menor ? MEN : ESC)[k - o * 7]; };
function sopro(n, t, d, v, tipo, f0, vib = 5) { const o = ac.createOscillator(), l = ac.createOscillator(), lg = ac.createGain(), f = ac.createBiquadFilter(), g = ac.createGain(); o.type = tipo; o.frequency.value = hz(n); l.frequency.value = vib; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(hz(n) * .006, t + Math.min(.25, d)); l.connect(lg).connect(o.frequency); f.type = 'lowpass'; f.frequency.setValueAtTime(f0 * .5, t); f.frequency.linearRampToValueAtTime(f0, t + .05); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .025); g.gain.setValueAtTime(v * .85, t + d * .7); g.gain.linearRampToValueAtTime(.0001, t + d); o.connect(f).connect(g).connect(gMus); o.start(t); l.start(t); o.stop(t + d + .02); l.stop(t + d + .02); }
// som de sintetizador: duas ondas quase iguais e um filtro que fecha devagar
function sinte(n, t, d, v, f0 = 3200, f1 = 700, ataque = .008, onda = 'sawtooth') { const f = ac.createBiquadFilter(), g = ac.createGain(); f.type = 'lowpass'; f.Q.value = 3; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + Math.max(.12, d * .8)); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + ataque); g.gain.setValueAtTime(v, t + Math.max(ataque, d * .6)); g.gain.linearRampToValueAtTime(.0001, t + d + .06); for (const c of [-9, 8]) { const o = ac.createOscillator(); o.type = onda; o.frequency.value = hz(n); o.detune.value = c; o.connect(f); o.start(t); o.stop(t + d + .08); } f.connect(g).connect(gMus); }
const INST = { sinte: (n, t, d, v) => sinte(n, t, d * .92, v * .13), nuvem: (n, t, d, v) => sinte(n, t, d * 3.6, v * .1, 900, 600, .12), cristal: (n, t, d, v) => { tom(hz(n), t, Math.max(.35, d), v * .26, 'triangle', 0, gMus); tom(hz(n + 12), t, .28, v * .1, 'sine', 0, gMus); tom(hz(n + 12) * 2.01, t, .12, v * .04, 'sine', 0, gMus); }, viola: (n, t, d, v) => viola(n, t, v), sanfona: (n, t, d, v) => sanfona(n, t, d * .95, v * .11), flauta: (n, t, d, v) => { sopro(n + 12, t, d * .95, v * .16, 'sine', 5000); sopro(n + 12, t, d * .95, v * .05, 'triangle', 4000); }, metal: (n, t, d, v) => { sopro(n, t, d * .85, v * .13, 'sawtooth', 2600, 5.5); sopro(n + .07, t, d * .85, v * .08, 'square', 1800, 5.5); }, marimba: (n, t, d, v) => { tom(hz(n), t, .3, v * .3, 'sine', 0, gMus); tom(hz(n + 24), t, .08, v * .09, 'sine', 0, gMus); }, guitarra: (n, t, d, v) => { viola(n, t, v * .8); sopro(n, t, Math.min(d, .22), v * .05, 'square', 1500, 0.1); }, rabeca: (n, t, d, v) => sopro(n, t, d * .98, v * .12, 'sawtooth', 2100, 6.2) };
const BAT = { bumbo: (t, v) => tom(118, t, .16, .46 * v, 'sine', 46, gMus), surdo: (t, v) => tom(82, t, .3, .5 * v, 'sine', 52, gMus), caixa: (t, v) => { chiado(t, .1, .15 * v, 1800, .7, 'bandpass', 0, gMus); tom(190, t, .06, .08 * v, 'triangle', 0, gMus); }, chim: (t, v) => chiado(t, .035, .055 * v, 7800, .8, 'highpass', 0, gMus), tambor: (t, v) => { tom(210, t, .14, .2 * v, 'sine', 120, gMus); chiado(t, .04, .05 * v, 900, 1, 'bandpass', 0, gMus); }, triangulo: (t, v) => tom(4200, t, v > .6 ? .2 : .05, .028 * v, 'sine', 0, gMus), agogo: (t, v) => tom(v > .6 ? 1180 : 880, t, .1, .06, 'square', 0, gMus), tamborim: (t, v) => tom(620, t, .06, .1 * v, 'triangle', 420, gMus), chocalho: (t, v) => chiado(t, .06, .07 * v, 5200, 1.1, 'bandpass', 0, gMus), palma: (t, v) => { chiado(t, .06, .16 * v, 1500, 1.4, 'bandpass', 0, gMus); chiado(t + .012, .05, .1 * v, 1900, 1.4, 'bandpass', 0, gMus); } };
function nota2(c, i, t, d) {
  const D = c.div || 8, passo = i % D, comp = Math.floor(i / D), n = c.acordes.length, bar = comp % n, parte = Math.floor(comp / n) % 4, r = c.acordes[bar], mel = (parte % 2 ? c.b : c.a)[bar].split(' '), x = mel[passo], N = (g) => c.tom + 12 + graus(g, c.menor);
  const tri = [r, r + 2, r + 4].map((g) => (g - 1) % 7 + 1); let dur = 1; while (passo + dur < D && mel[passo + dur] === '-') dur++;
  if (x !== '-' && x !== '.') { const g = +x, I = INST[parte >= 2 ? c.inst2 || c.inst : c.inst]; I(N(g), t, d * dur, .52); if (c.dueto) { let g2 = g - 2; if (passo % 2 === 0 && !tri.includes(((g2 - 1) % 7 + 7) % 7 + 1)) g2 = g - 3; I(N(g2), t + .008, d * dur, .34); } }
  const b = c.base[passo % c.base.length], bx = { R: r, 3: r + 2, 5: r + 4, 8: r + 7 }[b]; if (bx) { let k = c.tom - 12 + graus(bx, c.menor); while (k > 50) k -= 12; tom(hz(k), t, d * 1.6, .42, 'triangle', 0, gMus); }
  if (c.acomp[passo % c.acomp.length] !== '.') [r, r + 2, r + 4].forEach((g, k) => { let m = c.tom + graus(g, c.menor); while (m > c.tom + 11) m -= 12; const J = c.harm || 'viola'; INST[J](m + (J === 'marimba' ? 12 : 0), t + k * .01, d * .8, J === 'viola' ? .15 : .2); });
  for (const k in c.bat) { const q = c.bat[k][(k.length > 9 ? i : passo + (c.bat[k].length > D ? (comp % 2) * D : 0)) % c.bat[k].length]; if (q !== '.') BAT[k](t, q === 'x' ? 1 : .5); }
  if (bar % 8 === 7 && passo >= D - 2 && !c.calmo) BAT[c.bat.tambor ? 'tambor' : 'caixa'](t, .8);
}
// ---- efeitos ----
export const fx = {
  buzina(id) { // desenhadas aqui, sem gravação
    if (!ac || !id || id === 'nenhuma') return; const t = ac.currentTime + .02, h = (f, d, k, v, o = 'sawtooth', para = 0) => tom(f, t + d, k, v, o, para);
    if (id === 'fonfom') for (const d of [0, .26]) { h(392, d, .17, .12); h(494, d, .17, .12); }
    else if (id === 'carreta') { h(147, 0, .85, .2); h(185, 0, .85, .16); h(220, 0, .85, .12, 'square'); }
    else if (id === 'navio') { h(82, 0, 1.5, .34); h(110, 0, 1.5, .2); h(165, 0, 1.5, .09, 'square'); }
    else if (id === 'trem') for (const [d, k] of [[0, .3], [.4, .85]]) { h(622, d, k, .11, 'triangle'); h(740, d, k, .11, 'triangle'); h(932, d, k, .09, 'triangle'); chiado(t + d, k, .07, 2600, .8); }
    else if (id === 'pato') for (const d of [0, .2, .4]) h(520, d, .13, .17, 'sawtooth', 300);
    else if (id === 'melodia') [[67, 0], [72, .13], [76, .26], [74, .39], [79, .52], [84, .7]].forEach(([n, d]) => { h(hz(n), d, d > .6 ? .5 : .15, .13, 'square'); h(hz(n - 12), d, d > .6 ? .5 : .15, .09); });
  },
  moeda(k = 0) { if (!ac) return; const t = ac.currentTime, b = 988 * 2 ** ((k % 8) / 12); tom(b, t, .09, .1, 'square'); tom(b * 1.5, t + .05, .16, .09, 'square'); },
  especial() { if (!ac) return; const t = ac.currentTime;[72, 76, 79, 84].forEach((n, i) => tom(hz(n), t + i * .06, .2, .14, 'square')); },
  turbo() { if (!ac) return; const t = ac.currentTime; chiado(t, .8, .5, 500, .8, 'bandpass', 3200); tom(90, t, .5, .3, 'sawtooth', 240); },
  nitro() { if (!ac) return; const t = ac.currentTime; chiado(t, .12, .5, 3800, .9); chiado(t + .06, 1.5, .55, 380, .7, 'bandpass', 4200); tom(60, t + .05, .9, .34, 'sawtooth', 320); tom(1400, t, .1, .1, 'sine', 500); },
  foguete() { if (!ac) return; const t = ac.currentTime; chiado(t, .1, .55, 2600, .9); chiado(t + .04, 2.1, .6, 240, .6, 'bandpass', 2600); chiado(t + .2, 1.7, .3, 90, .8, 'bandpass', 160); tom(44, t + .02, 1.6, .4, 'sawtooth', 210); tom(88, t + .02, 1.3, .16, 'square', 420); },
  empina() { if (!ac) return; const t = ac.currentTime; chiado(t, .7, .4, 1700, 1.4, 'bandpass', 900); tom(70, t, .7, .3, 'sawtooth', 190); },
  impulso(n = 1) { if (!ac) return; chiado(ac.currentTime, .25 + n * .1, .28, 900, .8, 'bandpass', 2600); },
  nivel(n) { if (!ac) return; tom(hz(71 + n * 5), ac.currentTime, .14, .12, 'square'); },
  bate(f = 10) { if (!ac) return; const t = ac.currentTime, v = Math.min(.5, .12 + f / 60); tom(150, t, .18, v, 'sine', 50); chiado(t, .14, v, 600, .7); },
  foto() { if (!ac) return; const t = ac.currentTime; chiado(t, .03, .5, 3200, 1.5); chiado(t + .09, .05, .4, 2100, 1.5); [79, 84].forEach((n, i) => { const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = corda(n); g.gain.value = .3; s.connect(g).connect(gFx); s.start(t + .16 + i * .1); }); },
  caixa() { if (!ac) return; const t = ac.currentTime; for (let i = 0; i < 4; i++) chiado(t + i * .03, .07, .3, 700 + i * 380, 2.2); },
  agua() { if (!ac) return; const t = ac.currentTime; chiado(t, .45, .3, 2400, .6, 'bandpass', 700); },
  pousa() { if (!ac) return; const t = ac.currentTime; tom(95, t, .16, .32, 'sine', 45); chiado(t, .1, .12, 420); },
  conta() { if (ac) tom(523, ac.currentTime, .22, .24, 'square'); }, ja() { if (!ac) return; tom(1046, ac.currentTime, .6, .26, 'square'); fx.torcida(1.6); },
  toque() { if (ac) tom(660, ac.currentTime, .06, .1, 'triangle', 880); },
  certo() { if (!ac) return; const t = ac.currentTime;[76, 80, 83, 88].forEach((n, i) => tom(hz(n), t + i * .09, .3, .16)); }, errado() { if (!ac) return; const t = ac.currentTime; tom(hz(63), t, .22, .16); tom(hz(58), t + .16, .35, .16); },
  tesouro() { if (!ac) return; const t = ac.currentTime;[69, 73, 76, 81, 85, 88].forEach((n, i) => { const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = corda(n); g.gain.value = .7; s.connect(g).connect(gFx); s.start(t + i * .09); }); },
  pista(v) { if (!ac) return; const t = ac.currentTime;[81, 85].forEach((n, i) => { const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = corda(n); g.gain.value = .5 * v; s.connect(g).connect(gFx); s.start(t + i * .12); }); },
  vitoria() { if (!ac) return; const t = ac.currentTime;[[69, 0], [73, .14], [76, .28], [81, .42], [76, .62], [81, .76]].forEach(([n, d]) => { tom(hz(n), t + d, .34, .15, 'square'); tom(hz(n - 5), t + d, .34, .09, 'square'); }); fx.torcida(3); },
  torcida(d = 1.5) { if (!ac) return; const t = ac.currentTime; for (let i = 0; i < 3; i++) { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = ruido; f.type = 'bandpass'; f.frequency.value = 700 + i * 550; f.Q.value = 1.6; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.13, t + .25); g.gain.linearRampToValueAtTime(.08, t + d * .6); g.gain.linearRampToValueAtTime(.0001, t + d); s.connect(f).connect(g).connect(gFx); s.start(t, i * .3); s.stop(t + d); } for (let i = 0; i < 4; i++) tom(1500 + Math.random() * 700, t + .1 + Math.random() * d * .5, .22, .03, 'sine', 2600); },
};
export function carro(v, forte, derrapa, terra) { // sons contínuos do carrinho; v de 0 a 1.4, -1 desliga
  if (!ac) return; if (!motor) { motor = { a: ac.createOscillator(), b: ac.createOscillator(), f: ac.createBiquadFilter(), g: ac.createGain() }; motor.a.type = 'sawtooth'; motor.b.type = 'square'; motor.f.type = 'lowpass'; motor.g.gain.value = 0; motor.a.connect(motor.f); motor.b.connect(motor.f); motor.f.connect(motor.g).connect(gFx); motor.a.start(); motor.b.start();
    const c = (tipo, f, q) => { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = ruido; s.loop = true; b.type = tipo; b.frequency.value = f; b.Q.value = q; g.gain.value = 0; s.connect(b).connect(g).connect(gFx); s.start(); return { g, b }; }; derr = c('bandpass', 1250, 5); vento = c('lowpass', 480, .6); }
  const t = ac.currentTime, w = Math.max(0, v), marcha = w * 3.4 % 1, f = 52 + w * 62 + marcha * 26 + (forte ? 26 : 0);
  motor.a.frequency.setTargetAtTime(f, t, .05); motor.b.frequency.setTargetAtTime(f * .502, t, .05); motor.f.frequency.setTargetAtTime(260 + w * 620 + (forte ? 500 : 0), t, .06); motor.g.gain.setTargetAtTime(v < 0 ? 0 : .055 + w * .035, t, .08);
  derr.g.gain.setTargetAtTime(derrapa ? .2 : 0, t, .05); derr.b.frequency.setTargetAtTime(1050 + w * 350, t, .1); vento.g.gain.setTargetAtTime(terra ? .3 * w : 0, t, .06);
}
