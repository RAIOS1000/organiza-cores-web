// Regras e raciocínio do Capivara Lógica. Usado pelo jogo (dicas) e pelo gerador de fases.
(function (G) {
'use strict';
function unidades(n, reg) { const u = []; for (let i = 0; i < n; i++) { u.push({ tipo: 'linha', i, c: Array.from({ length: n }, (_, k) => i * n + k) }); u.push({ tipo: 'coluna', i, c: Array.from({ length: n }, (_, k) => k * n + i) }); u.push({ tipo: 'cor', i, c: [...reg.keys()].filter(k => reg[k] === i) }); } return u; }
function ve(n, reg, a, b) { if (a === b) return false; const ax = a % n, ay = a / n | 0, bx = b % n, by = b / n | 0; return ax === bx || ay === by || reg[a] === reg[b] || (Math.abs(ax - bx) < 2 && Math.abs(ay - by) < 2); }
// cand: 1 = pode ter, 0 = não pode, 2 = capivara posta. Devolve um passo de raciocínio.
function passo(n, reg, cand, U = unidades(n, reg)) {
  const viva = u => !u.c.some(k => cand[k] === 2), abertos = U.filter(viva).map(u => Object.assign({}, u, { v: u.c.filter(k => cand[k] === 1) }));
  for (const u of abertos) if (u.v.length === 1) return { tipo: 'poe', onde: u.v[0], u };
  for (const u of abertos) { if (u.v.length < 2 || u.v.length > 7) continue; const fora = []; for (let k = 0; k < n * n; k++) if (cand[k] === 1 && !u.v.includes(k) && u.v.every(q => ve(n, reg, k, q))) fora.push(k); if (fora.length) return { tipo: 'tira', fora, u }; }
  const cores = abertos.filter(u => u.tipo === 'cor');
  for (const eixo of ['linha', 'coluna']) { const de = k => eixo === 'linha' ? k / n | 0 : k % n, L = abertos.filter(u => u.tipo === eixo);
    for (const t of [2, 3]) for (const [A, f, outro, g] of [[cores, de, L, k => reg[k]], [L, k => reg[k], cores, de]]) for (const s of combina(A.length, t)) { const g0 = s.map(i => A[i]), alvo = new Set(g0.flatMap(u => u.v.map(f))); if (alvo.size !== t) continue; const meus = new Set(g0.map(u => u.i)), fora = []; for (const u of outro) if (alvo.has(u.i)) for (const k of u.v) if (!meus.has(g(k))) fora.push(k); if (fora.length) return { tipo: 'grupo', fora, eixo, t, porCor: A === cores, u: { c: g0.flatMap(u => u.c), v: g0.flatMap(u => u.v) } }; } }
  return null;
}
function combina(n, t) { const o = []; const r = (a, s) => { if (s.length === t) return o.push(s); for (let i = a; i < n; i++) r(i + 1, [...s, i]); }; r(0, []); return o; }
function poe(n, reg, cand, k) { cand[k] = 2; for (let j = 0; j < n * n; j++) if (cand[j] === 1 && ve(n, reg, k, j)) cand[j] = 0; }
function resolve(n, reg) { const cand = new Array(n * n).fill(1), U = unidades(n, reg); let passos = 0, grupos = 0; while (passos++ < 300) { if (cand.filter(k => k === 2).length === n) return { ok: true, passos, grupos, sol: [...cand.keys()].filter(k => cand[k] === 2) }; const p = passo(n, reg, cand, U); if (!p) return { ok: false }; if (p.tipo === 'poe') poe(n, reg, cand, p.onde); else { if (p.tipo === 'grupo') grupos++; p.fora.forEach(k => { cand[k] = 0; }); } } return { ok: false }; }
G.Capi = { unidades, ve, passo, poe, resolve };
})(typeof window === 'undefined' ? globalThis : window);
