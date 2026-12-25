// Músicas do Pula Pandeiro: composições próprias, tocadas por instrumentos feitos de conta (nenhum arquivo de áudio).
(function (raiz) {
'use strict';
const SR = 32000;
const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
let sem = 7; const rnd = () => (sem = (sem * 16807) % 2147483647) / 2147483647 * 2 - 1;
const novo = (s) => new Float32Array(Math.floor(s * SR));
function filtro(b, corte, tipo) { // passa-baixa ou passa-alta de um polo, duas vezes
  const k = 1 - Math.exp(-2 * Math.PI * corte / SR);
  for (let v = 0; v < 2; v++) { let y = 0; for (let i = 0; i < b.length; i++) { y += (b[i] - y) * k; b[i] = tipo === 'alta' ? b[i] - y : y; } }
  return b;
}
function soma(f, dur, parc, env, vib) {
  const b = novo(dur), n = b.length;
  for (const [mult, amp, cai] of parc) {
    if (f * mult > SR * 0.45) continue;
    let fase = rnd() * 3; const w = 2 * Math.PI * f * mult / SR;
    for (let i = 0; i < n; i++) { const t = i / SR; fase += vib ? w * (1 + vib * Math.sin(2 * Math.PI * 5.4 * t) * Math.min(1, t * 4)) : w; b[i] += Math.sin(fase) * amp * (cai ? Math.exp(-t * cai) : 1); }
  }
  for (let i = 0; i < n; i++) b[i] *= env(i / SR, dur);
  return b;
}
const some = (t, d) => Math.min(1, (d - t) * 60);
const INST = {
  // percussão
  grave: () => { const b = novo(0.42); let f = 0; for (let i = 0; i < b.length; i++) { const t = i / SR; f += 2 * Math.PI * (52 + 95 * Math.exp(-t * 38)) / SR; b[i] = Math.sin(f) * Math.exp(-t * 9) * some(t, 0.42) + rnd() * 0.12 * Math.exp(-t * 220); } return b; },
  surdo: () => { const b = novo(0.6); let f = 0; for (let i = 0; i < b.length; i++) { const t = i / SR; f += 2 * Math.PI * (62 + 45 * Math.exp(-t * 30)) / SR; b[i] = Math.sin(f) * Math.exp(-t * 6) * some(t, 0.6); } return b; },
  vara: () => { const b = novo(0.09); for (let i = 0; i < b.length; i++) b[i] = rnd() * Math.exp(-i / SR * 70); filtro(b, 1500, 'alta'); return b; },
  caixa: () => { const b = novo(0.16); for (let i = 0; i < b.length; i++) { const t = i / SR; b[i] = rnd() * Math.exp(-t * 32) * 0.8 + Math.sin(2 * Math.PI * 205 * t) * Math.exp(-t * 40) * 0.5; } return filtro(b, 7000, 'baixa'); },
  tri: () => soma(5150, 0.07, [[1, 0.5, 40], [1.51, 0.3, 50], [2.27, 0.2, 60]], some),
  triAberto: () => soma(5150, 0.45, [[1, 0.5, 9], [1.51, 0.3, 11], [2.27, 0.2, 14]], some),
  jingle: () => { const b = novo(0.1); for (let i = 0; i < b.length; i++) b[i] = rnd() * Math.exp(-i / SR * 48); filtro(b, 5200, 'alta'); return b; },
  pele: () => { const b = novo(0.2); let f = 0; for (let i = 0; i < b.length; i++) { const t = i / SR; f += 2 * Math.PI * (175 + 120 * Math.exp(-t * 60)) / SR; b[i] = Math.sin(f) * Math.exp(-t * 22) * some(t, 0.2) + rnd() * 0.18 * Math.exp(-t * 60); } return b; },
  gongueA: () => soma(620, 0.22, [[1, 0.7, 18], [2.72, 0.35, 26], [4.1, 0.15, 40]], some),
  gongueB: () => soma(910, 0.22, [[1, 0.7, 18], [2.72, 0.35, 26], [4.1, 0.15, 40]], some),
  tamborim: () => { const b = novo(0.07); for (let i = 0; i < b.length; i++) { const t = i / SR; b[i] = Math.sin(2 * Math.PI * 780 * t) * Math.exp(-t * 85) + rnd() * 0.5 * Math.exp(-t * 130); } return b; },
  // melodia: cada um recebe a nota
  baixo: (m) => soma(hz(m), 0.8, [[1, 0.6, 1.6], [2, 0.42, 3], [3, 0.24, 5], [4, 0.1, 8]], (t, d) => Math.min(1, t * 160) * some(t, d)),
  sanfona: (m) => { const p = []; for (let k = 1; k < 13; k++) { const a = 0.3 / Math.pow(k, 1.25); p.push([k, a], [k * 1.0045, a * 0.8], [k * 0.9962, a * 0.6]); } return soma(hz(m), 1.4, p, (t, d) => Math.min(1, t * 55) * some(t, d) * (0.9 + 0.1 * Math.sin(t * 34))); },
  pife: (m) => { const b = soma(hz(m), 1.2, [[1, 0.62], [2, 0.2], [3, 0.07], [4, 0.03]], (t, d) => Math.min(1, t * 45) * some(t, d), 0.006); const s = novo(1.2); for (let i = 0; i < s.length; i++) s[i] = rnd() * 0.12 * Math.min(1, i / SR * 60) * (0.35 + Math.exp(-i / SR * 25)); filtro(s, 2600, 'baixa'); for (let i = 0; i < b.length; i++) b[i] += s[i]; return b; },
  viola: (m) => { const b = novo(1.1), n = Math.max(2, Math.round(SR / hz(m) - 0.5)), a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = rnd(); for (let i = 1; i < n; i++) a[i] = a[i] * 0.6 + a[i - 1] * 0.4; let j = 0; for (let i = 0; i < b.length; i++) { b[i] = a[j]; const q = (j + 1) % n; a[j] = (a[j] + a[q]) * 0.4985; j = q; } for (let i = 0; i < b.length; i++) b[i] *= some(i / SR, 1.1) * 0.9; return b; },
  metal: (m) => { const p = []; for (let k = 1; k < 11; k++) p.push([k, 0.32 / Math.pow(k, 0.95), k > 3 ? 1.2 + k * 0.35 : 0]); return soma(hz(m), 1, p, (t, d) => Math.min(1, t * 90) * some(t, d) * (0.75 + 0.25 * Math.exp(-t * 9)), 0.003); },
};

// Cada música: tom, escala, acordes por compasso de 2 batidas e frases de 8 batidas (32 semicolcheias).
// Frase: "grau:duração ..." com grau 1 a 7, + ou - para trocar de oitava, r para pausa.
const MAIOR = [0, 2, 4, 5, 7, 9, 11], MIXO = [0, 2, 4, 5, 7, 9, 10], MENOR = [0, 2, 3, 5, 7, 8, 10], DOR = [0, 2, 3, 5, 7, 9, 10];
const B = (s) => { const v = []; for (const p of s.trim().split(/\s+/)) { const [i, pad] = p.split('='); v.push([i, [...pad].map((c) => (c === 'X' ? 1 : c === 'x' ? 0.6 : c === '.' ? 0 : c === 'o' ? 0.8 : 0))]); } return v; };
const SONGS = [
  { nome: 'Baião da Chegada', ritmo: 'baião', bpm: 108, tom: 55, esc: MIXO, solo: 'sanfona', faz: 'viola',
    bat: B('grave=X..X....X..X..x. vara=..x...X...x...X. tri=x.x.x.x.x.x.x.x. triAberto=..X...X...X...X.'), baixo: [[0, 0, 3], [3, 4, 3], [8, 0, 3], [11, 7, 3]],
    ac: [1, 1, 5, 1, 1, 7, 5, 1], acB: [4, 4, 1, 1, 7, 7, 5, 1],
    A: ['1:2 3:2 5:3 5:3 6:2 5:4 r:2 7:3 6:3 5:2 3:4 r:2', '5:2 4:2 3:3 3:3 2:2 1:4 r:2 7-:3 2:3 3:2 1:4 r:2'],
    B: ['6:3 6:3 5:2 4:4 6:4 5:3 5:3 3:2 1:4 r:4', '7:3 7:3 6:2 5:4 4:4 5:3 4:3 2:2 1:6 r:2'] },
  { nome: 'Xote do Mandacaru', ritmo: 'xote', bpm: 112, tom: 60, esc: MAIOR, solo: 'pife', faz: 'sanfona',
    bat: B('grave=X.....X.X...X... vara=....X.......X..x tri=x...x...x...x... triAberto=..X...X...X...X.'), baixo: [[0, 0, 4], [6, 4, 2], [8, 7, 4], [12, 4, 3]],
    ac: [1, 6, 2, 5, 1, 6, 5, 1], acB: [4, 1, 5, 1, 4, 1, 5, 1],
    A: ['3:2 4:2 5:4 5:2 6:2 1+:4 r:2 6:2 4:4 2:2 4:2 r:4', '3:2 4:2 5:4 5:2 3:2 6:4 5:2 4:2 2:4 1:6 r:2'],
    B: ['6:4 6:2 1+:2 5:4 3:4 4:2 5:2 4:2 2:2 1:4 r:4', '6:4 4:2 6:2 5:4 1:4 2:2 4:2 7-:2 2:2 1:6 r:2'] },
  { nome: 'Vento de Agosto', ritmo: 'ciranda', bpm: 116, tom: 62, esc: DOR, solo: 'pife', faz: 'viola',
    bat: B('surdo=X.......X..x.... caixa=x..xx.x.x..xx.x. jingle=..x...x...x...x. tri=X...x...X...x...'), baixo: [[0, 0, 6], [8, 4, 4], [12, 7, 4]],
    ac: [1, 1, 4, 4, 7, 7, 1, 1], acB: [3, 3, 7, 7, 4, 4, 1, 1],
    A: ['1+:4 7:2 5:2 1+:4 r:4 6:4 4:2 6:2 1+:4 r:4', '7:4 5:2 4:2 2:4 4:4 5:2 4:2 3:2 2:2 1:6 r:2'],
    B: ['3+:4 1+:4 5:4 1+:4 2+:4 7:4 5:6 r:2', '1+:4 6:4 4:4 6:4 5:4 3:2 2:2 1:6 r:2'] },
  { nome: 'Forró do Avesso', ritmo: 'forró', bpm: 122, tom: 57, esc: MENOR, solo: 'sanfona', faz: 'sanfona',
    bat: B('grave=X..x..X.X..x..X. vara=....X..x....X..x tri=x.xxx.xxx.xxx.xx triAberto=..X...X...X...X.'), baixo: [[0, 0, 3], [4, 4, 2], [6, 7, 2], [8, 0, 3], [12, 4, 3]],
    ac: [1, 1, 4, 1, 6, 7, 5, 1], acB: [4, 4, 1, 1, 7, 7, 1, 1],
    A: ['5:1 5:1 5:2 3:2 5:2 1+:2 7:2 5:4 4:2 6:2 4:2 3:2 1:4 r:4', '6:1 6:1 6:2 4:2 6:2 7:2 5:2 2:4 5:2 4:2 2:2 7-:2 1:6 r:2'],
    B: ['4:3 6:3 1+:2 6:4 4:4 3:3 5:3 1+:2 5:4 r:4', '2+:3 7:3 5:2 7:4 4:4 3:2 2:2 1:2 3:2 1:6 r:2'] },
  { nome: 'Maracatu da Peteca', ritmo: 'maracatu', bpm: 120, tom: 52, esc: MENOR, solo: 'metal', faz: 'viola',
    bat: B('grave=X..X..X...X.X... surdo=....X.......X..X caixa=x.xXx.xxx.xXx.xx gongueA=X..X....X..X.... gongueB=......X.X.....X.'), baixo: [[0, 0, 3], [3, 0, 3], [6, 4, 2], [10, 7, 2], [12, 4, 4]],
    ac: [1, 1, 7, 7, 6, 6, 5, 1], acB: [4, 4, 1, 1, 6, 7, 1, 1],
    A: ['1+:3 1+:3 7:2 5:4 r:4 7:3 7:3 5:2 2:4 r:4', '6:3 6:3 5:2 3:4 1:4 2:3 4:3 2:2 1:4 r:4'],
    B: ['4:2 6:2 1+:4 6:2 4:2 r:4 3:2 5:2 1+:4 5:2 3:2 r:4', '6:4 1+:4 7:4 2+:4 1+:8 r:8'] },
  { nome: 'Frevo Desembestado', ritmo: 'frevo', bpm: 138, tom: 58, esc: MENOR, solo: 'metal', faz: 'metal',
    bat: B('surdo=....X.......X... grave=X.......X....... caixa=X.xxX.xXx.xxX.xx jingle=x.X.x.X.x.X.x.X.'), baixo: [[0, 0, 3], [4, 4, 3], [8, 0, 3], [12, 4, 3]],
    ac: [1, 1, 5, 5, 5, 5, 1, 1], acB: [4, 4, 1, 1, 5, 5, 1, 1],
    A: ['1:2 3:2 5:2 1+:2 7:1 6:1 5:2 r:4 2:2 5:2 7:2 2+:2 1+:1 7:1 5:2 r:4', '4:2 2:2 5:2 7:2 6:1 5:1 4:2 r:2 2:2 3:2 5:2 3:2 2:2 1:4 r:4'],
    B: ['1+:2 r:2 1+:2 r:2 6:2 4:2 6:4 5:2 r:2 5:2 r:2 3:2 1:2 3:4', '2:2 4:2 5:2 7:2 2+:2 7:2 5:4 1+:2 5:2 3:2 5:2 1:4 r:4'] },
  { nome: 'Samba do Folheto', ritmo: 'samba', bpm: 126, tom: 60, esc: MAIOR, solo: 'viola', faz: 'viola',
    bat: B('surdo=x...X..xx...X... tamborim=X.X.XX.X.X.X.XX. jingle=x.xxx.xxx.xxx.xx gongueA=......X.......X.'), baixo: [[0, 0, 3], [4, 4, 3], [7, 4, 1], [8, 0, 3], [12, 4, 3]],
    ac: [1, 6, 2, 5, 3, 6, 5, 1], acB: [4, 4, 3, 6, 2, 5, 1, 1],
    A: ['5:3 3:3 5:2 6:3 1+:3 6:2 4:3 2:3 4:2 5:4 r:4', '5:3 7:3 5:2 6:3 1+:3 6:2 2:2 4:2 7-:2 2:2 1:4 r:4'],
    B: ['6:2 1+:2 6:4 4:4 r:4 5:2 7:2 5:4 1+:4 r:4', '6:2 4:2 2:4 5:2 7:2 2+:4 1+:6 5:2 1+:4 r:4'] },
];
const ORDEM = ['i', 'A', 'A', 'B', 'q', 'A', 'B', 'B']; // cada letra vale 16 batidas; i = entrada, q = respiro
const lidas = new Map();
function frase(t) {
  if (lidas.has(t)) return lidas.get(t); const v = {}; let p = 0;
  for (const n of t.split(' ')) { const m = /^(r|[1-7])([+-]?):(\d+)$/.exec(n); if (m[1] !== 'r') v[p] = [+m[1] - 1 + (m[2] === '+' ? 7 : m[2] === '-' ? -7 : 0), +m[3]]; p += +m[3]; }
  if (p !== 32) throw new Error('frase com ' + p + ': ' + t); lidas.set(t, v); return v;
}
const nota = (S, g) => S.tom + S.esc[((g % 7) + 7) % 7] + 12 * Math.floor(g / 7);
// O que toca na semicolcheia n desde o começo da fase: [instrumento, nota, volume, duração em semicolcheias]
function eventos(k, n) {
  const S = SONGS[k] || SONGS[0], ev = [], sec = ORDEM[Math.floor(n / 64) % ORDEM.length], d = n % 64, meia = d >> 5, c = d % 16, p32 = d % 32;
  const quieto = sec === 'q' && d < 48, ini = sec === 'i' && d < 32;
  for (const [i, pad] of S.bat) { const v = pad[c]; if (!v) continue; if (quieto && (i === 'grave' || i === 'surdo' || i === 'caixa')) { if (c) continue; } if (ini && (i === 'caixa' || i === 'tamborim')) continue; ev.push([i, 0, v * VOL[i], 0]); }
  if (d >= 60 && !quieto) ev.push(['pele', 0, 0.4 + (d - 60) * 0.06, 0]); // virada
  if (n % 128 === 0) ev.push(['triAberto', 0, 0.3, 0]);
  const ac = (sec === 'B' ? S.acB : S.ac)[d >> 3] - 1;
  for (const [q, g, dur] of S.baixo) if (q === c && !(quieto && q)) { let m = nota(S, ac) + g + (g === 4 ? 3 : g === 7 ? 5 : 0) - 24; while (m < 33) m += 12; while (m > 50) m -= 12; ev.push(['baixo', m, 0.34, dur]); }
  // acompanhamento no contratempo
  if (!ini && (c % 4 === 2 || (quieto && c % 8 === 0))) for (const g of [0, 2, 4]) { let m = nota(S, ac + g); while (m > 71) m -= 12; while (m < 57) m += 12; ev.push([S.faz, m, S.faz === 'viola' ? 0.24 : S.faz === 'metal' ? 0.1 : 0.11, quieto ? 5 : 1.5]); }
  const fr = frase((sec === 'B' ? S.B : S.A)[meia])[p32];
  if (fr && !(sec === 'i' && !meia)) { let m = nota(S, fr[0]); while (m < 60) m += 12; ev.push([quieto ? (S.solo === 'pife' ? 'viola' : 'pife') : S.solo, m, quieto ? 0.3 : SOLO[S.solo], fr[1] * 0.92]); }
  return ev;
}
const VOL = { grave: 0.6, surdo: 0.5, vara: 0.24, caixa: 0.2, tri: 0.07, triAberto: 0.09, jingle: 0.16, pele: 0.5, gongueA: 0.16, gongueB: 0.14, tamborim: 0.2 };
const SOLO = { sanfona: 0.36, pife: 0.36, viola: 0.6, metal: 0.34 };
const M = { SONGS, INST, SR, eventos, hz };
raiz.Mus = M;
if (typeof window === 'undefined') return;

// ---------- tocador ----------
let ac, mestre, vMus, vEfe, relogio, tocando = null; const cache = new Map();
const cfg = { musica: 1, efeitos: 1 };
function liga() {
  if (!ac) {
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* só no iPhone novo */ }
    ac = new C(); const comp = ac.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4; comp.connect(ac.destination);
    mestre = ac.createGain(); mestre.gain.value = 0.85; mestre.connect(comp);
    vMus = ac.createGain(); vEfe = ac.createGain(); vMus.connect(mestre); vEfe.connect(mestre); volumes();
  }
  if (ac.state !== 'running') ac.resume().catch(() => {});
  return ac;
}
function volumes() { if (!ac) return; vMus.gain.value = cfg.musica; vEfe.gain.value = cfg.efeitos; }
function buf(i, m) { const k = i + (m || ''); let b = cache.get(k); if (!b) { const d = INST[i](m); b = ac.createBuffer(1, d.length, SR); b.getChannelData(0).set(d); cache.set(k, b); } return b; }
function solta(saida, i, m, vol, quando, dur) {
  const s = ac.createBufferSource(); s.buffer = buf(i, m); const g = ac.createGain(); g.gain.setValueAtTime(vol, quando);
  if (dur && dur < s.buffer.duration) { g.gain.setValueAtTime(vol, quando + dur * 0.85); g.gain.linearRampToValueAtTime(0, quando + dur + 0.03); }
  s.connect(g); g.connect(saida); s.start(quando); if (dur) s.stop(quando + dur + 0.05); return s;
}
// começa a música k na batida b; devolve quem conta o tempo
function toca(k, bpm, b, espera) {
  para(); if (!liga()) return null;
  const canal = ac.createGain(); canal.connect(vMus);
  const seg = 60 / bpm, t0 = ac.currentTime + (espera || 0.06) - b * seg;
  const m = tocando = { k, bpm, canal, t0, seg, prox: Math.ceil(b * 4 - 1e-6) };
  agenda(); relogio = setInterval(agenda, 60); return m;
}
function agenda() {
  const m = tocando; if (!m || ac.state !== 'running') return;
  const ate = ac.currentTime + 0.28;
  for (;;) { const t = m.t0 + m.prox * m.seg / 4; if (t > ate) break; if (t > ac.currentTime - 0.02) for (const [i, n, v, d] of eventos(m.k, m.prox)) solta(m.canal, i, n, v, Math.max(t, ac.currentTime), d * m.seg / 4); m.prox++; }
}
function para() { clearInterval(relogio); if (tocando) { const c = tocando.canal; try { c.gain.setTargetAtTime(0, ac.currentTime, 0.02); setTimeout(() => c.disconnect(), 300); } catch (e) { /* já parou */ } } tocando = null; }
// batida que está saindo no alto-falante agora
function batida() { const m = tocando; if (!m || ac.state !== 'running') return null; const lat = Math.min(0.12, ac.outputLatency || ac.baseLatency || 0); return (ac.currentTime - lat - m.t0) / m.seg; }
function efeito(i, m, v, dur, dep) { if (!ac || ac.state !== 'running' || !cfg.efeitos) return; solta(vEfe, i, m || 0, v, ac.currentTime + (dep || 0), dur || 0); }
// faz os sons de uma música antes de jogar, aos poucos
function aquece(k) { if (!liga()) return; const falta = []; const ja = new Set(); for (let n = 0; n < 512; n++) for (const [i, m] of eventos(k, n)) { const c = i + (m || ''); if (!cache.has(c) && !ja.has(c)) { ja.add(c); falta.push([i, m]); } } ['pele', 'jingle', 'triAberto', 'grave'].forEach((i) => { if (!cache.has(i)) falta.push([i, 0]); });
  return new Promise((ok) => { (function f() { const t = performance.now(); while (falta.length && performance.now() - t < 12) buf(...falta.pop()); falta.length ? setTimeout(f, 0) : ok(); })(); }); }
Object.assign(M, { cfg, liga, volumes, toca, para, batida, efeito, aquece, get ac() { return ac; }, get tocando() { return tocando; } });
document.addEventListener('visibilitychange', () => { if (!document.hidden && ac) ac.resume().catch(() => {}); });
})(typeof self !== 'undefined' ? self : this);
