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
  viola: (m) => { const b = novo(1.1), n = Math.max(2, Math.round(SR / hz(m) - 0.5)), a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = rnd(); for (let i = 1; i < n; i++) a[i] = a[i] * 0.6 + a[i - 1] * 0.4; let md = 0; for (const x of a) md += x / n; for (let i = 0; i < n; i++) a[i] -= md; let j = 0; for (let i = 0; i < b.length; i++) { b[i] = a[j]; const q = (j + 1) % n; a[j] = (a[j] + a[q]) * 0.4985; j = q; } for (let i = 0; i < b.length; i++) b[i] *= some(i / SR, 1.1) * 0.9; return b; },
  metal: (m) => { const p = []; for (let k = 1; k < 11; k++) p.push([k, 0.32 / Math.pow(k, 0.95), k > 3 ? 1.2 + k * 0.35 : 0]); return soma(hz(m), 1, p, (t, d) => Math.min(1, t * 90) * some(t, d) * (0.75 + 0.25 * Math.exp(-t * 9)), 0.003); },
};

// ---------- instrumentos novos (volume 2 e 3): onda pronta numa tabela em vez de somar senos, para nascer rápido no telefone ----------
const nivela = (b, alvo) => { let p = 0; for (const x of b) p = Math.max(p, Math.abs(x)); p = p ? (alvo || 0.8) / p : 0; for (let i = 0; i < b.length; i++) b[i] *= p; return b; };
const cresce = (b, a, d) => { const n = b.length, na = a * SR, nd = (d || 0.03) * SR; for (let i = 0; i < na && i < n; i++) b[i] *= i / na; for (let i = 0; i < nd && i < n; i++) b[n - 1 - i] *= i / nd; return b; };
function tabela(f, amps) { const T = new Float32Array(1025); amps.forEach((a, k) => { if (!a || f * (k + 1) > SR * 0.42) return; const w = 2 * Math.PI * (k + 1) / 1024, z = k * k * 0.7; for (let i = 0; i < 1025; i++) T[i] += Math.sin(w * i + z) * a; }); return T; }
const serie = (n, f) => Array.from({ length: n }, (_, k) => f(k + 1));
// vozes desafinadas lendo as tabelas; mist(t) passa da tabela escura (0) para a clara (1)
function sopra(m, dur, claro, escuro, desaf, mist, vib, sobe) {
  const f = hz(m), b = novo(dur), A = tabela(f, claro), E = escuro ? tabela(f, escuro) : null, n = b.length;
  for (const c of desaf) { let q = (rnd() + 1) * 511; const w0 = f * 1024 / SR * Math.pow(2, c / 1200); let w = w0, mx = 1; for (let i = 0; i < n; i++) { if (!(i & 31)) { const t = i / SR; w = w0 * (1 + (vib || 0) * Math.sin(33 * t + c) * Math.min(1, Math.max(0, t - 0.12) * 4) - (sobe || 0) * Math.exp(-t * 45)); if (E) mx = mist(t); } q += w; if (q >= 1024) q -= 1024; const j = q | 0, r = q - j, x = A[j] + (A[j + 1] - A[j]) * r; b[i] += E ? x * mx + (E[j] + (E[j + 1] - E[j]) * r) * (1 - mx) : x; } }
  return b;
}
// corda beliscada afinada: seg = quanto dura, som = quanto a corda abafa os agudos, lugar = onde belisca, palheta = brilho do ataque
function corda(m, dur, seg, som, lugar, palheta) {
  const f = hz(m), n = Math.max(8, Math.floor(SR / f - som)), a = new Float32Array(n), c = new Float32Array(n), g = Math.pow(10, -3 / (f * seg)), r = f * (n + som) / SR; let y = 0, md = 0;
  for (let i = 0; i < n; i++) { y += (rnd() - y) * palheta; a[i] = y; } const pl = Math.max(1, Math.round(n * lugar)); for (let i = 0; i < n; i++) { c[i] = a[i] - a[(i + pl) % n]; md += c[i] / n; } for (let i = 0; i < n; i++) c[i] -= md;
  const N = Math.floor(dur * SR), cru = new Float32Array(Math.ceil(N * r) + 3); let j = 0, ant = c[n - 1]; for (let i = 0; i < cru.length; i++) { const x = c[j]; cru[i] = x; c[j] = g * (x * (1 - som) + ant * som); ant = x; if (++j === n) j = 0; }
  const b = new Float32Array(N); for (let i = 0; i < N; i++) { const q = i * r, k = q | 0; b[i] = cru[k] + (cru[k + 1] - cru[k]) * (q - k); } return b;
}
// couro: tom que cai de f+df para f, mais estalo
function couro(dur, f, df, cai, seca, estalo, agudo) { const b = novo(dur), r = novo(Math.min(dur, 0.08)); for (let i = 0; i < r.length; i++) r[i] = rnd() * Math.exp(-i / SR * 90); filtro(r, agudo || 2500, 'baixa'); let q = 0; for (let i = 0; i < b.length; i++) { const t = i / SR; q += 2 * Math.PI * (f + df * Math.exp(-t * cai)) / SR; b[i] = (Math.sin(q) + 0.28 * Math.sin(q * 1.59) * Math.exp(-t * seca)) * Math.exp(-t * seca) + (i < r.length ? r[i] * estalo * 3 : 0); } return nivela(cresce(b, 0.0008)); }
function chia(dur, cai, corte, ataque) { const b = novo(dur); for (let i = 0; i < b.length; i++) b[i] = rnd() * Math.exp(-i / SR * cai); return nivela(cresce(filtro(b, corte, 'alta'), ataque || 0.001, 0.015)); }
const sino = (f, dur, parc) => nivela(cresce(soma(f, dur, parc, () => 1), 0.0006));
const VOGAL = (f) => (k) => { const h = f * k; return (Math.exp(-(((h - 620) / 210) ** 2)) + 0.6 * Math.exp(-(((h - 1050) / 260) ** 2)) + 0.16 * Math.exp(-(((h - 2700) / 500) ** 2)) + 0.12 / k); };
Object.assign(INST, {
  alfaia: () => couro(0.55, 58, 70, 26, 7, 0.3, 1800), alfaiaA: () => couro(0.3, 92, 60, 40, 13, 0.4, 2400), surdoA: () => couro(0.5, 82, 40, 30, 8, 0.12, 1500), curimbo: () => couro(0.45, 74, 60, 34, 8.5, 0.22, 1700), curimboA: () => couro(0.16, 168, 90, 70, 26, 0.6, 3600),
  pandeirao: () => couro(0.5, 66, 24, 20, 7, 0.16, 1400), timbalG: () => couro(0.3, 118, 60, 45, 13, 0.25, 2200), timbalA: () => couro(0.13, 330, 160, 90, 32, 0.7, 5200), repi: () => couro(0.16, 285, 140, 70, 24, 0.55, 4800), repiA: () => couro(0.09, 520, 200, 120, 48, 0.8, 7000), bumbo: () => couro(0.4, 49, 170, 36, 8, 0.18, 2600),
  caixaN: () => { const b = novo(0.17), r = novo(0.17); for (let i = 0; i < b.length; i++) { const t = i / SR; r[i] = rnd() * (Math.exp(-t * 30) + 0.5 * Math.exp(-t * 120)); b[i] = Math.sin(2 * Math.PI * 188 * t) * Math.exp(-t * 42) * 0.7 + Math.sin(2 * Math.PI * 331 * t) * Math.exp(-t * 55) * 0.35; } filtro(r, 1300, 'alta'); for (let i = 0; i < b.length; i++) b[i] += r[i] * 0.9; return nivela(cresce(b, 0.0005)); },
  palma: () => { const b = novo(0.16); for (let i = 0; i < b.length; i++) { const t = i / SR; let e = 0; for (const a of [0, 0.011, 0.023]) if (t >= a) e += Math.exp(-(t - a) * (a === 0.023 ? 34 : 190)); b[i] = rnd() * e; } filtro(b, 850, 'alta'); return nivela(cresce(filtro(b, 4200, 'baixa'), 0.0005)); },
  chocalho: () => { const b = novo(0.09); for (let i = 0; i < b.length; i++) { const t = i / SR; b[i] = rnd() * Math.exp(-(((t - 0.022) / 0.018) ** 2)); } return nivela(cresce(filtro(b, 4300, 'alta'), 0.002, 0.01)); },
  maraca: () => chia(0.05, 95, 5000, 0.004), chimbal: () => chia(0.05, 90, 7000), chimbalA: () => chia(0.22, 17, 6500), prato: () => { const b = chia(1.3, 3.6, 4200, 0.002), s = soma(3170, 1.3, [[1, 0.1, 5], [1.34, 0.1, 6], [1.79, 0.08, 7]], some); for (let i = 0; i < b.length; i++) b[i] += s[i]; return nivela(cresce(b, 0.001, 0.1)); },
  reco: () => { const b = novo(0.13); for (let i = 0; i < b.length; i++) { const t = i / SR; b[i] = rnd() * Math.pow(Math.max(0, Math.sin(2 * Math.PI * (75 + 260 * t) * t)), 4) * Math.exp(-t * 9); } return nivela(cresce(filtro(b, 2400, 'alta'), 0.002)); },
  tamanco: () => sino(870, 0.08, [[1, 0.8, 70], [1.62, 0.5, 90], [0.24, 0.6, 60], [3.1, 0.2, 150]]), matraca: () => sino(1480, 0.05, [[1, 0.8, 110], [1.47, 0.5, 130], [2.3, 0.2, 170]]), tambN: () => couro(0.07, 690, 160, 160, 62, 0.8, 7500),
  apito: () => { const b = novo(0.34); let q = 0; for (let i = 0; i < b.length; i++) { const t = i / SR, z = Math.sin(2 * Math.PI * 31 * t); q += 2 * Math.PI * (2150 + 90 * z) / SR; b[i] = Math.sin(q) * (0.75 + 0.25 * z) + rnd() * 0.07; } return nivela(cresce(b, 0.012, 0.05)); },
  // daqui para baixo recebem a nota
  agogo: (m) => sino(hz(m), 0.3, [[1, 0.8, 13], [2.71, 0.32, 20], [5.15, 0.14, 32], [1.006, 0.3, 12]]),
  berimbau: (m) => { const b = corda(m, 0.75, 1.5, 0.22, 0.12, 0.95), c = sino(hz(m), 0.75, [[1, 0.5, 5], [2, 0.2, 8]]); for (let i = 0; i < b.length; i++) b[i] = b[i] * 0.5 + c[i] * 0.55; return nivela(cresce(b, 0.0005)); },
  chiado: (m) => { const b = corda(m, 0.12, 0.16, 0.12, 0.09, 1); for (let i = 0; i < b.length; i++) b[i] = Math.tanh(b[i] * 3) + rnd() * 0.35 * Math.exp(-i / SR * 45); return nivela(cresce(filtro(b, 500, 'alta'), 0.0008)); },
  cuica: (m) => { const f = hz(m), b = novo(0.24); let q = 0; for (let i = 0; i < b.length; i++) { const t = i / SR; q += 2 * Math.PI * f * (1 + 0.42 * Math.min(1, t * 6.5)) / SR; b[i] = (Math.sin(q) + 0.45 * Math.sin(2 * q + 0.6) + 0.22 * Math.sin(3 * q)) * (0.8 + 0.2 * Math.sin(2 * Math.PI * 62 * t)); } return nivela(cresce(b, 0.018, 0.06)); },
  cavaco: (m) => { const b = corda(m, 0.6, 0.75, 0.28, 0.17, 0.9), c = corda(m + 0.05, 0.6, 0.6, 0.3, 0.23, 0.8); for (let i = 0; i < b.length; i++) b[i] += c[i] * 0.4; return nivela(cresce(b, 0.0008)); },
  bandolim: (m) => { const b = corda(m, 1, 1.5, 0.24, 0.13, 0.85), c = corda(m + 0.07, 1, 1.4, 0.26, 0.19, 0.85); for (let i = 0; i < b.length; i++) b[i] += c[i] * 0.9; return nivela(cresce(b, 0.0008)); },
  violao: (m) => nivela(cresce(corda(m, 1, 1.8, 0.42, 0.24, 0.5), 0.001)), sete: (m) => { const b = corda(m, 0.95, 2.1, 0.46, 0.2, 0.42), f = hz(m); for (let i = 0; i < b.length; i++) { const t = i / SR; b[i] = b[i] * 0.8 + 0.38 * Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 2.6) * Math.min(1, t * 200); } return nivela(cresce(b, 0.001)); },
  guitarra: (m) => { const b = corda(m, 1.05, 2.6, 0.32, 0.27, 0.75); nivela(b, 1); for (let i = 0; i < b.length; i++) { const t = i / SR; b[i] = Math.tanh(b[i] * 1.9) * (1 - 0.16 * (0.5 + 0.5 * Math.sin(2 * Math.PI * 6.2 * t)) * Math.min(1, t * 5)); } return nivela(cresce(filtro(b, 5200, 'baixa'), 0.001)); },
  flauta: (m) => { const b = sopra(m, 1.25, [1, 0.42, 0.16, 0.07, 0.03], [1, 0.2, 0.05], [0], (t) => 0.55 + 0.45 * Math.exp(-t * 8), 0.007, 0.03), s = novo(1.25); for (let i = 0; i < s.length; i++) s[i] = rnd() * (0.12 + 0.6 * Math.exp(-i / SR * 32)); filtro(s, 3000, 'baixa'); filtro(s, 700, 'alta'); for (let i = 0; i < b.length; i++) b[i] += s[i] * 0.6; return nivela(cresce(b, 0.022, 0.05)); },
  clarinete: (m) => nivela(cresce(sopra(m, 1.25, [1, 0.05, 0.55, 0.05, 0.3, 0.05, 0.17, 0.04, 0.09, 0.03, 0.05], [1, 0.03, 0.22, 0.02, 0.06], [0], (t) => 0.75 - 0.3 * Math.exp(-t * 14), 0.004, 0.012), 0.024, 0.05)),
  acordeon: (m) => { const b = sopra(m, 1.4, serie(16, (k) => (k % 2 ? 1 : 0.72) / Math.pow(k, 1.02)), serie(7, (k) => 1 / Math.pow(k, 1.5)), [-9, 0, 8], (t) => 0.5 + 0.4 * Math.min(1, t * 9), 0, 0.004); return nivela(cresce(b, 0.016, 0.05)); },
  rabeca: (m) => { const f = hz(m), b = sopra(m, 1.3, serie(16, (k) => (1 / k) * (0.5 + Math.exp(-(((f * k - 1100) / 600) ** 2)) + 0.8 * Math.exp(-(((f * k - 2900) / 700) ** 2)))), serie(8, (k) => 1 / Math.pow(k, 1.4)), [0, 4], (t) => 0.45 + 0.4 * Math.min(1, t * 7), 0.005, 0.02); return nivela(cresce(b, 0.03, 0.05)); },
  naipe: (m) => nivela(cresce(sopra(m, 1.2, serie(16, (k) => 1 / Math.pow(k, 0.85)), serie(6, (k) => 1 / Math.pow(k, 1.6)), [-5, 0, 5], (t) => 0.22 + 0.6 * Math.min(1, t * 22) * (0.55 + 0.45 * Math.exp(-t * 5)), 0.003, 0.018), 0.012, 0.05)),
  coro: (m) => { const f = hz(m); return nivela(cresce(sopra(m, 1.5, serie(22, VOGAL(f)), null, [-11, -3, 4, 12], null, 0.006, 0.02), 0.045, 0.07)); },
  sintet: (m) => nivela(cresce(sopra(m, 1, serie(18, (k) => 1 / k), serie(6, (k) => 1 / (k * k)), [-7, 7], (t) => 0.25 + 0.65 * Math.exp(-t * 7), 0.003), 0.004, 0.04)),
  // Outro Mundo: vidro que canta, corda de luz, nuvem de vozes, baixo fundo e batuque de laboratório
  vidro: (m) => { const f = hz(m), b = novo(1.1); for (let i = 0; i < b.length; i++) { const t = i / SR, w = 2 * Math.PI * f * t; b[i] = Math.sin(w + 1.7 * Math.exp(-t * 7) * Math.sin(w * 3) + 0.5 * Math.exp(-t * 3) * Math.sin(w * 2)) * Math.exp(-t * 2.6) + 0.22 * Math.sin(w * 2.004) * Math.exp(-t * 4); } return nivela(cresce(filtro(b, 9000, 'baixa'), 0.003, 0.06)); },
  laser: (m) => nivela(cresce(sopra(m, 0.9, serie(20, (k) => 1 / Math.pow(k, 0.92)), serie(5, (k) => 1 / (k * k)), [-9, 0, 9], (t) => 0.12 + 0.88 * Math.exp(-t * 11), 0.002), 0.003, 0.05)),
  cosmo: (m) => nivela(cresce(sopra(m, 1.7, serie(12, (k) => (k % 2 ? 1 : 0.5) / Math.pow(k, 1.35)), serie(4, (k) => 1 / (k * k)), [-12, -4, 5, 13], (t) => 0.3 + 0.35 * Math.sin(t * 2.2), 0.004), 0.09, 0.12)),
  fundo: (m) => { const f = hz(m), b = novo(0.8); for (let i = 0; i < b.length; i++) { const t = i / SR, w = 2 * Math.PI * f * t; b[i] = Math.tanh(1.9 * (Math.sin(w) + 0.42 * Math.sin(2 * w) * Math.exp(-t * 5) + 0.3 * Math.sin(3 * w) * Math.exp(-t * 9))) * Math.exp(-t * 1.5); } return nivela(cresce(b, 0.004, 0.04)); },
  soco: () => couro(0.34, 49, 150, 46, 9, 0.25, 3000), estalo: () => { const b = novo(0.2); for (let i = 0; i < b.length; i++) { const t = i / SR; let e = 0; for (const a of [0, 0.009, 0.019]) if (t >= a) e += Math.exp(-(t - a) * (a === 0.019 ? 26 : 210)); b[i] = rnd() * e + 0.35 * Math.sin(2 * Math.PI * 196 * t) * Math.exp(-t * 38); } filtro(b, 700, 'alta'); return nivela(cresce(b, 0.0008)); },
  bolha: (m) => { const f = hz(m), b = novo(0.14); let q = 0; for (let i = 0; i < b.length; i++) { const t = i / SR; q += 2 * Math.PI * f * (1 + 0.9 * t * 7 * Math.exp(-t * 3)) / SR; b[i] = Math.sin(q) * Math.exp(-t * 26); } return nivela(cresce(b, 0.002)); },
  tuba: (m) => nivela(cresce(sopra(m, 0.8, serie(9, (k) => 1 / Math.pow(k, 0.9)), serie(4, (k) => 1 / (k * k)), [0], (t) => 0.3 + 0.35 * Math.exp(-t * 9), 0, 0.03), 0.014, 0.05)),
  baixoE: (m) => { const b = corda(m, 0.9, 2.4, 0.44, 0.3, 0.35), f = hz(m); nivela(b, 0.6); for (let i = 0; i < b.length; i++) { const t = i / SR; b[i] += (0.6 * Math.sin(2 * Math.PI * f * t) + 0.16 * Math.sin(4 * Math.PI * f * t)) * Math.exp(-t * 2.2) * Math.min(1, t * 250); } return nivela(cresce(b, 0.0015)); },
});
// Os que recebem nota e são novos: um som serve para três notas vizinhas (muda a velocidade em 6%), assim cabem na memória
const GRADE = new Set('agogo berimbau chiado cuica cavaco bandolim violao sete guitarra flauta clarinete acordeon rabeca naipe coro sintet tuba baixoE vidro laser cosmo fundo bolha'.split(' '));
const molde = (i, m) => (GRADE.has(i) ? Math.round(m / 3) * 3 : m), passo = (i, m) => (GRADE.has(i) ? Math.pow(2, (m - molde(i, m)) / 12) : 1);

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
  for (const n of t.split(' ')) { const m = /^([#b]?)(r|[1-7])([+-]*):(\d+)$/.exec(n); if (!m) throw new Error('nota ' + n + ' em ' + t); if (m[2] !== 'r') v[p] = [+m[2] - 1 + (m[3][0] === '+' ? 7 : -7) * m[3].length, +m[4], m[1] === '#' ? 1 : m[1] ? -1 : 0]; p += +m[4]; }
  if (p !== 32) throw new Error('frase com ' + p + ': ' + t); lidas.set(t, v); return v;
}
const nota = (S, g) => S.tom + S.esc[((g % 7) + 7) % 7] + 12 * Math.floor(g / 7);
// O que toca na semicolcheia n desde o começo da fase: [instrumento, nota, volume, duração em semicolcheias]
function eventos(k, n, br) {
  const S = SONGS[k] || SONGS[0]; if (S.s) return eventosN(S, n, br || 0); const ev = eventosV(S, n); if (br > 0) enfeita(S, n, br, ev); return ev;
}
function eventosV(S, n) {
  const ev = [], sec = ORDEM[Math.floor(n / 64) % ORDEM.length], d = n % 64, meia = d >> 5, c = d % 16, p32 = d % 32;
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
// ---------- arranjo das músicas novas ----------
// S.s = { A: { m: [frase, frase], ac: '8 acordes', ... }, B, C... }; S.forma = 'Ai A A2c B! ...': letra da parte e jeitos de tocar:
//  i entrada  q respiro  p só batuque  2 outro solista  c contracanto  h segunda voz  d solista dobrado  o enfeitado  ^ sobe um tom  ! paradinha no fim
// Acorde: grau, e se quiser a qualidade (57 = quinto grau com sétima, 4m, 67); dois no mesmo compasso com barra: 2m/57
const QUAL = { M: [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], M7: [0, 4, 7, 11], o: [0, 3, 6, 9], m6: [0, 3, 7, 9], 6: [0, 4, 7, 9] };
function acorde(t, esc) { const m = /^([b#]?)([1-7])(.*)$/.exec(t), g = +m[2] - 1, r = esc[g] + (m[1] === 'b' ? -1 : m[1] ? 1 : 0), q = m[3]; if (q && !QUAL[q]) throw new Error('acorde ' + t); return { t, r, g, n: q ? QUAL[q].map((x) => r + x) : [0, 2, 4].map((x) => esc[(g + x) % 7] + (g + x > 6 ? 12 : 0)) }; }
const dobra = (m, lo, hi) => { while (m < lo) m += 12; while (m > hi) m -= 12; return m; };
const FUNDO = new Set('grave surdo surdoA alfaia alfaiaA curimbo pandeirao bumbo caixa caixaN timbalG soco'.split(' '));
// volume de cada som e o canal de onde sai: 0 centro seco, 1 centro com sala, 2 e 3 um pouco para os lados, 4 e 5 mais para os lados
const VN = { soco: 0.62, estalo: 0.3, bolha: 0.2, grave: 0.531, bumbo: 0.684, surdo: 0.422, surdoA: 0.437, alfaia: 0.716, alfaiaA: 0.537, curimbo: 0.631, curimboA: 0.468, pandeirao: 0.589, timbalG: 0.427, timbalA: 0.389, repi: 0.363, repiA: 0.305, caixa: 0.245, caixaN: 0.359, vara: 0.229, palma: 0.216, chocalho: 0.099, maraca: 0.141, chimbal: 0.158, chimbalA: 0.088, prato: 0.112, reco: 0.133, tamanco: 0.295, matraca: 0.234, tambN: 0.302, tamborim: 0.214, apito: 0.037, pele: 0.331, jingle: 0.266, tri: 0.065, triAberto: 0.068, gongueA: 0.14, gongueB: 0.117, agogo: 0.129, berimbau: 0.394, chiado: 0.172, cuica: 0.073 };
const CANAL = { soco: 0, estalo: 1, bolha: 4, grave: 0, bumbo: 0, surdo: 0, surdoA: 0, alfaia: 0, curimbo: 0, pandeirao: 0, caixa: 1, caixaN: 1, palma: 1, prato: 1, apito: 1, berimbau: 2, chiado: 2, alfaiaA: 3, timbalG: 2, timbalA: 3, repi: 3, repiA: 3, tamborim: 4, tambN: 4, chocalho: 5, maraca: 5, chimbal: 5, chimbalA: 5, jingle: 4, tri: 5, triAberto: 5, reco: 4, agogo: 5, gongueA: 4, gongueB: 4, cuica: 2, matraca: 4, tamanco: 3, vara: 3, pele: 2, curimboA: 3 };
const VSOLO = { vidro: 0.62, laser: 0.6, cosmo: 0.5, sanfona: 0.507, pife: 0.331, viola: 1.216, metal: 0.668, flauta: 0.403, clarinete: 0.412, acordeon: 0.624, rabeca: 0.692, naipe: 0.556, coro: 0.631, sintet: 0.589, guitarra: 0.661, bandolim: 1.05, cavaco: 1.15, violao: 1.012, berimbau: 1.047 };
const VFAZ = { vidro: 0.15, laser: 0.13, cosmo: 0.11, cavaco: 0.327, violao: 0.202, viola: 0.243, guitarra: 0.132, acordeon: 0.105, naipe: 0.093, sintet: 0.099, coro: 0.106, metal: 0.112, sanfona: 0.085, bandolim: 0.257, clarinete: 0.069, flauta: 0.068, rabeca: 0.116 };
const VBX = { fundo: 0.36, baixo: 0.32, sete: 0.603, baixoE: 0.519, tuba: 0.351 };
const FAIXA = { vidro: [67, 83], laser: [57, 72], cosmo: [55, 70], bolha: [72, 88], cavaco: [62, 78], violao: [52, 68], viola: [55, 71], guitarra: [57, 72], acordeon: [55, 71], naipe: [55, 72], sintet: [57, 72], coro: [55, 70], agogo: [74, 91], cuica: [62, 76], berimbau: [57, 72], chiado: [57, 72] }, faixa = (i) => FAIXA[i] || [55, 71];
const sorte = (a, b) => { const x = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return x - Math.floor(x); };
const cacheB = new Map(), bat = (t) => { let v = cacheB.get(t); if (!v) { v = B(t).map(([i, pad]) => { const [nome, g] = i.split('@'); return [nome, pad, g]; }); cacheB.set(t, v); } return v; };
const grau = (t, tom, esc) => { const m = /^([1-7])([+-]?)$/.exec(t); return tom + esc[+m[1] - 1] + (m[2] === '+' ? 12 : m[2] ? -12 : 0); };
const comprimento = (S) => { if (!S.partes) S.partes = S.forma.trim().split(/\s+/); return S.partes.length; };
function secao(S, n) { const L = comprimento(S); let i = Math.floor(n / 64); if (i >= L) i = 1 + (i - 1) % (L - 1); return i; } // na volta não repete a entrada
// monta uma parte inteira: 64 listas de [som, nota, volume, duração, canal, atraso, camada]; atraso e duração em semicolcheias
function compila(S, idx) {
  comprimento(S); const tk = S.partes[idx], P = S.s[tk[0]], J = new Set(tk.slice(1)), pega = (c, d) => (P[c] !== undefined ? P[c] : S[c] !== undefined ? S[c] : d);
  const esc = pega('esc'), tom = S.tom + (P.sobe || 0) + (J.has('^') ? 2 : 0), ev = Array.from({ length: 64 }, () => []), acs = [];
  P.ac.split(' ').forEach((t) => { const [a, b] = t.split('/').map((x) => acorde(x, esc)); acs.push(a, b || a); }); if (acs.length !== 16) throw new Error('acordes: ' + P.ac);
  const ac = (d) => acs[(d >> 2) & 15], seg = pega('suingue', 0), entra = J.has('i'), quieto = J.has('q'), batuque = J.has('p'), quebra = J.has('!'), forca = quieto ? 0.8 : 1;
  const poe = (d, i, m, v, dur, canal, atr, cam) => ev[d].push([i, m, v, dur, canal, (atr || 0) + (d & 1 ? seg : 0), cam || 0]);
  const toca1 = (d, i, g, v, cam) => poe(d, i, g ? dobra(grau(g, tom, esc), ...faixa(i)) : 0, v * VN[i] * (0.9 + 0.2 * sorte(d + idx * 64, i.length + i.charCodeAt(0))), g ? 4 : 0, CANAL[i], 0, cam);
  // batuque
  const bt = bat(pega('bat')), viras = pega('vira', ['pele=....xxXX']), vira = bat(viras[idx % viras.length]), naVira = new Set(vira.map((v) => v[0]));
  bt.forEach(([i, pad, g], ordem) => { for (let d = 0; d < 64; d++) { const v = pad[d % pad.length]; if (!v) continue;
    if (quebra && d >= 56) continue; if (!quebra && d >= 56 && naVira.has(i)) continue; if (entra && ordem >= Math.ceil(bt.length * ((d >> 4) + 1) / 3)) continue;
    if (quieto && d < 56 && FUNDO.has(i) && (d % 16 || i.startsWith('caixa'))) continue; toca1(d, i, g, v * forca * (batuque ? 1.4 : 1)); } });
  if (quebra) { for (const d of [56, 59]) { toca1(d, 'caixaN', 0, 1); toca1(d, bt.find((b) => FUNDO.has(b[0]))[0], 0, 1); } for (const d of [62, 63]) toca1(d, vira[0][0], vira[0][2], 0.6 + (d - 62) * 0.4); }
  else for (const [i, pad, g] of vira) { for (let j = 0; j < 8; j++) if (pad[j]) toca1(56 + j, i, g, pad[j] * (0.75 + j * 0.04)); if (!quieto && !entra) for (let j = 5; j < 8; j++) if (pad[j]) toca1(24 + j, i, g, pad[j] * 0.45); }
  if (batuque) for (const [i, pad, g] of bat(pega('solta', 'repi=....x.xx..xx.x.x....x.xxx.xxX.X.'))) for (let d = 0; d < 56; d++) if (pad[d % pad.length]) toca1(d, i, g, pad[d % pad.length] * (1.15 + 0.25 * sorte(d, idx)));
  if (idx && !quieto) toca1(0, 'prato', 0, 1);
  // baixo
  const bi = pega('baixo', 'baixoE'), vb = VBX[bi], lig = (v, d) => { const m = tom - 24 + ((v % 12) + 12) % 12; return dobra(m, 33, 49); }; let p = 0; const linha = pega('bx').split(' ').map((t) => { const [a, d] = t.split(':'); const r = [p, a, +d]; p += +d; return r; }); if (p !== 16) throw new Error('baixo com ' + p);
  for (let d0 = entra ? 32 : 0; d0 < 64; d0 += 16) for (const [q, a, dur] of linha) { const d = d0 + q; if (a === 'r' || (quebra && d >= 56) || (quieto && q % 8)) continue; if (S.corre && !quieto && !batuque && d % 32 >= 24) continue;
    const A = ac(d), r = lig(A.r), prox = lig(ac((d + dur) % 64).r); let m = r; if (a === '5') { m = r + (A.n[2] - A.r); if (m > 50) m -= 12; } else if (a === '3') m = r + (A.n[1] - A.r); else if (a === '8') m = r + 12 > 55 ? r : r + 12; else if (a === 'a') m = prox + (prox > r ? -1 : prox < r ? 1 : -5); if (m < 31) m += 12;
    poe(d, bi, m, vb * forca * (q ? 0.92 : 1), quieto ? 7 : dur * 0.94, 0); }
  if (S.corre && !quieto && !batuque) for (const d0 of [24, 56]) { if ((entra && d0 < 32) || (quebra && d0 === 56)) continue; const A = ac(d0), alvo = d0 === 24 ? ac(32) : acorde('1', esc), r = lig(A.r), z = lig(alvo.r), sobe = z >= r; poe(d0, bi, r, vb, 1.9, 0); // baixaria: caminha até o próximo acorde
    const serve = [...new Set([...A.n, ...esc].map((x) => ((x % 12) + 12) % 12))], cam = []; for (let m = z + (sobe ? -1 : 1); cam.length < 3; m += sobe ? -1 : 1) { const pc = (((m - tom) % 12) + 12) % 12; if (serve.includes(pc) && !(sobe && cam.length === 0 && z - m > 2)) cam.unshift(m); } cam.forEach((m, j) => poe(d0 + 2 + j * 2, bi, m < 31 ? m + 12 : m, vb * 0.95, 1.9, 0)); }
  // melodia
  const solo = J.has('2') ? pega('solo2') : pega('solo'), outro = J.has('2') ? pega('solo') : pega('solo2'), vs = VSOLO[solo] * (quieto ? 0.92 : 1), mel = [];
  P.m.forEach((t, h) => { const fr = frase(t); for (const q in fr) { const [g, dur, ad] = fr[q]; mel.push([h * 32 + +q, tom + esc[((g % 7) + 7) % 7] + 12 * Math.floor(g / 7) + ad, dur, g, ad]); } }); const oit = (P.oit || 0) * 12;
  const base = mel.map((x) => x.slice()); if (J.has('o')) for (let j = mel.length - 1; j >= 0; j--) { const [d, m, dur, g, ad] = mel[j]; if (dur < 4 || d % 4 || ad) continue; const viz = tom + esc[(((g + 1) % 7) + 7) % 7] + 12 * Math.floor((g + 1) / 7); mel.splice(j, 1, [d, m, 2, g, 0], [d + 2, viz, 1, g + 1, 0], [d + 3, m, dur - 3, g, 0]); }
  const canta = new Array(64).fill(0); for (const [d, m, dur] of mel) for (let q = d; q < d + dur && q < 64; q++) canta[q] = m;
  // notas do acorde sem a que raspa em semitom com a melodia; no maior com sétima o tom fica só no baixo
  const voz = (d, l) => { const A = ac(d); let ns = /M7/.test(A.t) ? A.n.slice(1) : A.n; if (!batuque) for (let q = d; q < d + l && q < 64; q++) if (canta[q]) { const r = ns.filter((x) => { const z = (((tom + x - canta[q]) % 12) + 12) % 12; return z !== 1 && z !== 11; }); if (r.length > 1) ns = r; } return ns; };
  // acompanhamento
  const fz = pega('faz'), pal = pega('pal', '..x...x...x...x.'); if (fz && !batuque) { const [lo, hi] = faixa(fz), dedo = /cavaco|viol|bandolim|guitarra/.test(fz); let ida = 0;
    for (let d = entra ? 16 : 0; d < 64; d++) { const v = { X: 1, x: 0.75 }[pal[d % pal.length]]; if (!v || (quebra && d > 56)) continue; if (quieto && d % 4) continue; let l = 1; while (l < 6 && !'Xx'.includes(pal[(d + l) % pal.length]) && ac(d + l).t === ac(d).t) l++; const ns = voz(d, quieto ? 4 : Math.min(l, 3)).map((x) => dobra(tom + x, lo, hi)).sort((a, b) => a - b); if (dedo && ns.length < 4 && ns[0] + 12 <= hi + 5) ns.push(ns[0] + 12); if (ida++ & 1) ns.reverse();
      ns.forEach((m, j) => poe(d, fz, m, VFAZ[fz] * v * forca * (dedo ? 1 - j * 0.06 : 1), quieto ? 3.6 : Math.min(l * 0.85, pega('solto', 3)), 2, dedo ? j * 0.07 : 0)); } }
  const trechos = []; for (let d = 0; d < 64;) { let l = 4; while (d + l < 64 && l < 16 && ac(d + l).t === ac(d).t && (d + l) % 16) l += 4; trechos.push([d, l]); d += l; }
  const cama = pega('cama'); if (cama && !batuque) for (const [d, l] of trechos) { if ((entra && d < 32) || (quebra && d >= 56)) continue; for (const x of voz(d, l).slice(0, 3)) poe(d, cama, dobra(tom + x, 55, 69), VFAZ[cama] * 0.75 * forca, l * 0.96, 3); }
  if (!batuque) for (const [d, m, dur] of mel) { if (entra && d < 32) continue; poe(d, solo, m + oit, vs * (d % 4 ? 0.94 : 1.04), dur * 0.93, 1); }
  // segunda voz: nota do acorde uma terça ou mais abaixo
  const abaixo = (d, m) => { const pcs = ac(d).n.map((x) => (((tom + x) % 12) + 12) % 12); for (let x = m - 3; x >= m - 9; x--) if (pcs.includes(((x % 12) + 12) % 12)) return x; return m - 12; };
  if (!batuque && !entra) for (const [d, m, dur] of base) { if (J.has('h')) poe(d, solo, abaixo(d, m) + oit, vs * 0.5, dur * 0.9, 3); else poe(d, outro, abaixo(d, m) + oit, VSOLO[outro] * 0.42, dur * 0.9, 3, 0, 0.6); if (J.has('d')) poe(d, outro, m + oit + (m + oit > 79 ? -12 : 12), VSOLO[outro] * 0.4, dur * 0.88, 2); }
  // contracanto: linha comprida que anda por notas vizinhas do acorde, embaixo do solista
  const ci = pega('contra', 'clarinete'), cv = VSOLO[ci] * 0.5; let ult = 60; if (!batuque && !entra) for (const [d, l] of trechos) { if (quebra && d >= 56) continue; const jun = base.filter((x) => x[0] < d + l && x[0] + x[2] > d).map((x) => x[1] % 12); let bom = 0, pt = 99; for (const x of ac(d).n) for (let m = tom + x - 24; m < 70; m += 12) { if (m < 54) continue; const c = Math.abs(m - ult) + (jun.includes(m % 12) ? 3 : 0) + (jun.some((j) => [1, 11].includes((m - j + 144) % 12)) ? 20 : 0) + (m === ult ? 2 : 0); if (c < pt) { pt = c; bom = m; } } ult = bom; const ini = l > 4 ? 2 : 0; poe(d + ini, ci, bom, cv, (l - ini) * 0.95, 3, 0, J.has('c') ? 0 : 0.3); }
  // camada de brilho 1: batuque extra
  if (!entra) for (const [i, pad, g] of bat(pega('mais', 'chocalho=x.xXx.xXx.xXx.xX'))) for (let d = 0; d < (quebra ? 56 : 64); d++) if (pad[d % pad.length]) toca1(d, i, g, pad[d % pad.length], 0.05);
  return ev;
}
const prontas = new Map(); let nPar = 0;
function eventosN(S, n, br) {
  const i = secao(S, n), k = S.nome + i; let c = prontas.get(k); if (!c) { if (prontas.size > 40) prontas.clear(); c = compila(S, i); prontas.set(k, c); }
  const v = []; for (const e of c[n % 64]) if (!e[6]) v.push(e); else if (br > e[6]) v.push([e[0], e[1], e[2] * Math.min(1, (br - e[6]) / 0.25), e[3], e[4], e[5], e[6]]); return v;
}
// brilho nas sete antigas: chocalho, palmas e uma flauta dobrando; em zero nada muda
function enfeita(S, n, br, ev) {
  const d = n % 64, sec = ORDEM[Math.floor(n / 64) % ORDEM.length]; if (sec === 'i') return; const f = (a) => Math.max(0, Math.min(1, (br - a) / 0.25)), c = f(0.05), p = f(0.3), s = f(0.6);
  if (c) ev.push(['chocalho', 0, VN.chocalho * c * (n % 4 === 2 ? 1 : 0.6), 0]); if (p && sec !== 'q' && d % 8 === 4) ev.push(['palma', 0, VN.palma * 0.8 * p, 0]);
  if (s) for (const e of ev.slice()) if (e[0] === S.solo && e[3] > 0.5 && e[2] >= 0.3) ev.push(['flauta', e[1] > 79 ? e[1] - 12 : e[1] + 12, 0.1 * s, e[3]]);
}
// a salinha: ruído que some em um terço de segundo, com poucos agudos e lados diferentes
function sala(sr) { const L = Math.floor(sr * 0.34), v = [new Float32Array(L), new Float32Array(L)]; for (const c of v) { let y = 0, e = 0; for (let i = 0; i < L; i++) { const t = i / sr; y += (rnd() - y) * (0.55 - 0.9 * t); c[i] = i < sr * 0.007 ? 0 : y * Math.exp(-t * 15) * Math.min(1, (L - i) / (sr * 0.05)); e += c[i] * c[i]; } e = 1 / Math.sqrt(e); for (let i = 0; i < L; i++) c[i] *= e; } return v; }
const M = { SONGS, INST, SR, eventos, hz, molde, passo, sala, lab: { B, MAIOR, MIXO, MENOR, DOR, compila, secao, comprimento } };
raiz.Mus = M;
if (typeof window === 'undefined') return;

// ---------- tocador ----------
let ac, mestre, vMus, vEfe, eco, relogio, tocando = null, alvo = 0, vez = 0, pesa = 0; const cache = new Map(), TETO = 26e6;
const cfg = { musica: 1, efeitos: 1 };
// saída: ganho, segurador de picos (só age no que passaria do limite) e folga no fim. Serve também para o teste fora do ar.
function saida(c) {
  const lim = c.createDynamicsCompressor(); lim.threshold.value = -3; lim.knee.value = 4; lim.ratio.value = 20; lim.attack.value = 0.002; lim.release.value = 0.09; const fim = c.createGain(); fim.gain.value = 0.88; lim.connect(fim); fim.connect(c.destination);
  const me = c.createGain(); me.gain.value = 0.7; me.connect(lim); const mu = c.createGain(), ef = c.createGain(); mu.connect(me); ef.connect(me);
  const cv = c.createConvolver(), ir = sala(c.sampleRate), b = c.createBuffer(2, ir[0].length, c.sampleRate); b.getChannelData(0).set(ir[0]); b.getChannelData(1).set(ir[1]); cv.normalize = false; cv.buffer = b; cv.connect(mu); return { me, mu, ef, cv };
}
function liga() {
  if (!ac) {
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* só no iPhone novo */ }
    ac = new C(); ac.onstatechange = () => { if (ac.state !== 'running') setTimeout(acorda, 300); }; const s = saida(ac); mestre = s.me; vMus = s.mu; vEfe = s.ef; eco = s.cv; volumes();
  }
  acorda(); return ac;
}
// ligação, alarme ou outro aplicativo podem calar o som: tenta de novo quando muda de estado, quando a tela volta e a cada toque
function acorda() { if (ac && ac.state !== 'running' && !document.hidden) try { const p = ac.resume(); if (p) p.catch(() => {}); } catch (e) { /* fica para o próximo toque */ } }
function volumes() { if (!ac) return; for (const [g, v] of [[vMus, cfg.musica], [vEfe, cfg.efeitos * 1.35]]) g.gain.setTargetAtTime(v, ac.currentTime, 0.015); }
const FICAM = new Set(['bumbo0', 'palma0', 'chimbal0', 'prato0', 'pele0', 'jingle0', 'triAberto0', 'grave0', 'tamborim0', 'caixa0', 'vara0']);
const chave = (i, m) => i + (m ? molde(i, m) : 0);
function buf(i, m, c) {
  const k = chave(i, m); let b = cache.get(k); if (b) { cache.delete(k); cache.set(k, b); return b; } // o mais usado vai para o fim da fila
  const d = INST[i](m ? molde(i, m) : 0); b = (c || ac).createBuffer(1, d.length, SR); b.getChannelData(0).set(d); cache.set(k, b); pesa += d.length * 4;
  if (pesa > TETO) for (const [q, v] of cache) { if (pesa <= TETO * 0.8) break; if (q !== k && !FICAM.has(q)) { cache.delete(q); pesa -= v.length * 4; } } return b;
}
function solta(saida, i, m, vol, quando, dur, c) {
  c = c || ac; const s = c.createBufferSource(), r = m ? passo(i, m) : 1; s.buffer = buf(i, m, c); if (r !== 1) s.playbackRate.value = r; const g = c.createGain(); g.gain.setValueAtTime(vol, quando);
  if (dur && dur < s.buffer.duration / r) { g.gain.setValueAtTime(vol, quando + dur * 0.85); g.gain.linearRampToValueAtTime(0, quando + dur + 0.03); }
  s.connect(g); g.connect(saida); s.start(quando); if (dur) s.stop(quando + dur + 0.05); return s;
}
// seis canais: centro seco, centro, meio de lado e bem de lado; todos menos o primeiro mandam um pouco para a sala
function mesa(c, canal, sopro, volume) {
  const LADO = [0, 0, -0.32, 0.32, -0.6, 0.6], SALA = [0, 0.2, 0.2, 0.24, 0.13, 0.13]; canal.gain.value = sopro.gain.value = volume;
  return LADO.map((l, j) => { const g = c.createGain(); let f = g; if (l && c.createStereoPanner) { f = c.createStereoPanner(); f.pan.value = l; g.connect(f); } f.connect(canal); if (SALA[j]) { const e = c.createGain(); e.gain.value = SALA[j]; g.connect(e); e.connect(sopro); } return g; });
}
// começa a música k na batida b; devolve quem conta o tempo
// roda: lista de músicas de um mapa comprido; troca sozinha a cada 192 batidas, sempre na volta do batidão
const TROCA = 192, qual = (m, n) => (m.roda ? [m.roda[Math.floor(n / (TROCA * 4)) % m.roda.length], n % (TROCA * 4)] : [m.k, n]);
function roda(k, bpm, batidas) { if (batidas <= 250) return null; const novo = !!SONGS[k].s; return [k, ...SONGS.map((s, i) => [Math.abs(s.bpm - bpm), i]).filter(([, i]) => i !== k && !!SONGS[i].s === novo).sort((a, b) => a[0] - b[0]).slice(0, 5).map((x) => x[1])]; }
function toca(k, bpm, b, espera, festa, lista) {
  para(); if (!liga()) return null; const S = SONGS[k] || SONGS[0];
  const canal = ac.createGain(), sopro = ac.createGain(); canal.gain.value = S.ganho || 1; const fole = ac.createGain(), bate = ac.createGain(); canal.connect(fole); fole.connect(vMus); bate.connect(vMus); fole.gain.value = festa ? 0.88 : 1; let canais = null; if (S.s) { sopro.connect(eco); canais = mesa(ac, canal, sopro, S.ganho || 1); }
  const seg = 60 / bpm, t0 = ac.currentTime + (espera || 0.06) - b * seg;
  const m = tocando = { k, bpm, canal, sopro, canais, t0, seg, prox: Math.ceil(b * 4 - 1e-6), br: alvo, festa, fole, bate, roda: lista || null, ini: k };
  agenda(); relogio = setInterval(agenda, 60); return m;
}
function vindos(m, t) { const [k, n] = qual(m, m.prox); if (k !== m.k) { m.k = k; m.canal.gain.setValueAtTime(SONGS[k].ganho || 1, t); if (m.canais) m.sopro.gain.setValueAtTime(SONGS[k].ganho || 1, t); } return eventos(k, n, m.br); }
function agenda() {
  const m = tocando; if (!m || ac.state !== 'running') return;
  const ate = ac.currentTime + 0.28;
  for (;;) { const t = m.t0 + m.prox * m.seg / 4; if (t > ate) break; if (m.prox % 8 === 0) m.br += Math.max(-0.25, Math.min(0.25, alvo - m.br)); if (t > ac.currentTime - 0.02) for (const [i, n, v, d, c, a] of vindos(m, t)) solta(m.canais ? m.canais[c || 0] : m.canal, i, n, v, Math.max(t + (a || 0) * m.seg / 4, ac.currentTime), d * m.seg / 4); if (m.festa && t > ac.currentTime - 0.02) batidao(m, m.prox, Math.max(t, ac.currentTime)); m.prox++; }
}
function para() { vez++; clearInterval(relogio); if (tocando) { const { canal, sopro, bate, fole } = tocando; try { for (const { gain: g } of [canal, sopro, bate]) { const t = ac.currentTime, v = g.value; if (g.cancelAndHoldAtTime) g.cancelAndHoldAtTime(t); else { g.cancelScheduledValues(t); g.setValueAtTime(v, t); } g.setTargetAtTime(0, t, 0.02); } setTimeout(() => { canal.disconnect(); sopro.disconnect(); bate.disconnect(); fole.disconnect(); }, 300); } catch (e) { /* já parou */ } } tocando = null; }
// quanto o som demora para sair do aparelho, em segundos
const latencia = () => (ac ? Math.min(0.12, ac.outputLatency || ac.baseLatency || 0) : 0);
// batida que está saindo no alto-falante agora: nunca anda para trás; null se o som parou ou travou
function batida() {
  const m = tocando; if (!m || ac.state !== 'running') return null; const t = ac.currentTime, p = performance.now();
  if (t !== m.ct) { m.ct = t; m.cp = p; } else if (p - m.cp > 400) { if (p - (m.tenta || 0) > 2000) { m.tenta = p; ac.suspend().then(acorda, acorda); } return null; } // relógio travado depois de uma ligação
  const l = latencia(); m.lat = m.lat == null ? l : m.lat + (l - m.lat) * 0.04; return (m.ult = Math.max(m.ult == null ? -1e9 : m.ult, (t - m.lat - m.t0) / m.seg));
}
function efeito(i, m, v, dur, dep) { if (!ac || ac.state !== 'running' || !cfg.efeitos) return; solta(vEfe, i, m || 0, v, ac.currentTime + (dep || 0), dur || 0); }
// Batidão da corrida: bumbo, palma e chimbal por cima da música. Guarda a força para a batida 16, some por duas batidas a cada 64 e volta com tudo.
const energia = (b) => (b < 14 ? 0.35 : b < 16 ? 0.15 : b % 64 >= 62 ? 0.2 : 1);
function batidao(m, n, t) {
  const b = n / 4, e = energia(b), s = (i, v) => solta(m.bate, i, 0, v, t);
  const pisa = (v) => { s('bumbo', v); const g = m.fole.gain; g.setTargetAtTime(0.5, t, 0.004); g.setTargetAtTime(0.88, t + 0.07, 0.07); };
  if (e < 0.3) { const k = n % 8; s('chimbal', 0.05 + k * 0.022); if (k >= 4) s('palma', 0.05 + (k - 4) * 0.045); return; }
  if (e < 1) { if (n % 8 === 0) pisa(0.45); return; }
  if (n % 4 === 0) pisa(0.85); if (n % 8 === 4) s('palma', 0.2); if (n % 4 === 2) s('chimbal', 0.13); if (n === 64 || n % 256 === 0) s('prato', 0.22);
}
// a nota do solista que está soando agora: o pulo toca junto e nunca desafina
function solo(v) {
  const m = tocando; if (!m || ac.state !== 'running') return; const n0 = Math.round((ac.currentTime - m.t0) / m.seg * 4); let bom = null;
  for (let n = n0 + 1; n > n0 - 14 && n >= 0 && !bom; n--) for (const e of eventos(...qual(m, n), m.br)) if (e[1] >= 64 && (!bom || e[2] > bom[2])) bom = e;
  if (bom) efeito(bom[0], bom[1], Math.min(0.9, bom[2] * v), 0.26);
}
// 0 = arranjo normal; perto de 1 entram batuque extra, contracanto e segunda voz, sempre na virada do compasso
function brilho(x) { alvo = Math.max(0, Math.min(1, +x || 0)); }
const inteira = (k) => { const S = SONGS[k] || SONGS[0]; return S.s ? comprimento(S) * 64 : 512; };
// faz os sons de uma música antes de jogar, aos poucos, na ordem em que aparecem
function aquece(k, de, ate, manso) { // manso: no meio da corrida, um som por vez, para não engasgar
  if (!liga()) return; const falta = [], ja = new Set(), quer = (i, m) => { const c = chave(i, m); if (ja.has(c)) return; ja.add(c); if (cache.has(c)) buf(i, m); else falta.push([i, m]); };
  ['pele', 'jingle', 'triAberto', 'grave', 'bumbo', 'palma', 'chimbal', 'prato'].forEach((i) => quer(i, 0)); const fim = ate || inteira(k); for (const b of [0, 1]) for (let n = de || 0; n < fim; n++) for (const [i, m] of eventos(k, n, b)) quer(i, m);
  let p = 0; return new Promise((ok) => { (function f() { if (manso) { if (p < falta.length) { buf(...falta[p++]); setTimeout(f, 60); } else ok(); return; } const t = performance.now(); while (p < falta.length && performance.now() - t < 12) buf(...falta[p++]); p < falta.length ? setTimeout(f, 0) : ok(); })(); });
}
// amostra no menu: oito compassos a partir da primeira parte cantada, com fim suave
function previa(k) {
  para(); if (!liga()) return; const S = SONGS[k] || SONGS[0], minha = vez, ini = 64; return Promise.resolve(aquece(k, ini, ini + 64)).then(() => {
    if (vez !== minha) return; const m = toca(k, S.bpm, ini / 4, 0.08); if (!m) return; m.previa = true; const fim = m.t0 + (ini + 64) / 4 * m.seg; for (const c of [m.canal, m.sopro]) { c.gain.setValueAtTime(S.ganho || 1, fim - 1.2); c.gain.linearRampToValueAtTime(0, fim); }
    setTimeout(() => { if (tocando === m) para(); }, (fim - ac.currentTime) * 1000); });
}
Object.assign(M, { roda, TROCA, energia, solo, cfg, liga, volumes, toca, para, batida, latencia, efeito, aquece, brilho, previa, saida, mesa, solta });
Object.defineProperties(M, { ac: { get: () => ac }, tocando: { get: () => tocando }, memoria: { get: () => pesa } });
document.addEventListener('visibilitychange', acorda); addEventListener('pageshow', acorda); addEventListener('focus', acorda);
for (const e of ['pointerup', 'touchend', 'click', 'keydown']) addEventListener(e, acorda, { capture: true, passive: true }); // no iPhone só o fim do toque vale como gesto
})(typeof self !== 'undefined' ? self : this);
