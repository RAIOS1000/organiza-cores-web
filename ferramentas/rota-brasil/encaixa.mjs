// Acha lugar livre para os monumentos de uma cidade: node encaixa.mjs <id>. Mostra só os que precisam mudar.
import { build } from 'esbuild'; for (const [a, b] of [['fases', 'fases'], ['completa', 'completa'], ['marcos', 'marcos'], ['pista', 'pista']]) await build({ entryPoints: [`src/${a}.js`], bundle: true, format: 'esm', outfile: `/tmp/f/${b}.mjs`, logLevel: 'error' });
const { FASES } = await import('/tmp/f/fases.mjs'), { completa } = await import('/tmp/f/completa.mjs'), M = await import('/tmp/f/marcos.mjs'), { Pista } = await import('/tmp/f/pista.mjs');
for (const id of process.argv.slice(2)) {
  const f = FASES.find((q) => q.id === id); completa(f); const p = new Pista(f), W = p.meia; console.log(id);
  const cantos = (x, z, rot, w, d, n = 4) => { const t = rot * Math.PI / 180, r = []; for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j += 2) { const u = i / n * w / 2, v = j / n * d / 2; r.push([x + Math.cos(t) * u - Math.sin(t) * v, z + Math.sin(t) * u + Math.cos(t) * v]); } return r; };
  const livre = (c) => c.every(([x, z]) => p.perto(x, z).d >= W + 4 && !p.atalhos.some((a) => p.perto(x, z, a).d < a.larg / 2 + 2) && !(p.aguas.length && p.agua(x, z) > -2) && Math.abs(x) < 236 && Math.abs(z) < 236);
  const pos = f.marcos.map((m) => { const q = M.MARCOS2[m.tipo], [w, d] = q.base; return { ...m, w, d, fixo: q.agua || w > 80 }; });
  const dentro = (a, b) => { const t = b.rot * Math.PI / 180; return cantos(a.x, a.z, a.rot, a.w, a.d).some(([x, z]) => { const X = x - b.x, Z = z - b.z, u = X * Math.cos(t) + Z * Math.sin(t), v = -X * Math.sin(t) + Z * Math.cos(t); return Math.abs(u) < b.w / 2 + 2 && Math.abs(v) < b.d / 2 + 2; }); };
  const briga = (a, i) => pos.some((b, j) => j !== i && !(b.fixo && b.w < 5) && (dentro(a, b) || dentro(b, a)));
  pos.forEach((m, i) => { if (m.fixo) return; const c = cantos(m.x, m.z, m.rot, m.w, m.d); if (livre(c) && !briga(m, i)) return; let best = null;
    for (let x = -220; x <= 220; x += 6) for (let z = -220; z <= 220; z += 6) { const s = p.em(p.perto(x, z).s), base = Math.atan2(x - s.x, s.z - z) * 57.2958; for (const g of [0, -20, 20, -40, 40]) { const rot = base + g, a = { ...m, x, z, rot }, nota = Math.hypot(x - m.x, z - m.z) + Math.abs(g) * .5 + Math.max(0, p.perto(x, z).d - 34) * 1.5; if ((!best || nota < best.nota) && livre(cantos(x, z, rot, m.w, m.d)) && !briga(a, i)) best = { x, z, rot: Math.round(rot), nota }; } }
    if (best) { Object.assign(m, best); console.log(`  ${m.tipo} x: ${best.x}, z: ${best.z}, rot: ${best.rot}`); } else console.log('  ' + m.tipo + ' SEM LUGAR'); });
}
