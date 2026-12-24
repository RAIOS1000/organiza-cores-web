// Lugares livres de uma cidade: node vagos.mjs arquivo id [raio mínimo]
import { pathToFileURL } from 'url'; import path from 'path';
const L = (await import(pathToFileURL(path.resolve(process.argv[2])))).default, f = L.find((x) => x.id === process.argv[3]);
const seg = []; const add = (p, fecha) => { for (let i = 0; i < p.length - (fecha ? 0 : 1); i++) seg.push([p[i], p[(i + 1) % p.length]]); };
add(f.pista.pontos, true); (f.atalhos || []).forEach((a) => add(a.pontos)); (f.aguas || []).filter((a) => a.pontos).forEach((a) => add(a.pontos));
const d = (x, z) => Math.min(...seg.map(([a, b]) => { const ux = b[0] - a[0], uz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * ux + (z - a[1]) * uz) / (ux * ux + uz * uz || 1))); return Math.hypot(x - a[0] - ux * t, z - a[1] - uz * t); }));
const r = []; for (let x = -190; x <= 160; x += 6) for (let z = -180; z <= 160; z += 6) r.push([d(x, z), x, z]);
r.sort((a, b) => b[0] - a[0]); const o = []; for (const c of r) { if (c[0] < +(process.argv[4] || 20)) break; if (o.every((q) => Math.hypot(q[1] - c[1], q[2] - c[2]) > 40)) o.push(c.map(Math.round)); }
console.log(o.map((c) => c.join(',')).join('  '));
