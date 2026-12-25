// Cada compasso precisa ter o número certo de passos: node confere-musicas.mjs
import { build } from 'esbuild'; await build({ entryPoints: ['src/musicas.js'], bundle: true, format: 'esm', outfile: '/tmp/f/mus.mjs', logLevel: 'error' }); const { MUSICAS2 } = await import('/tmp/f/mus.mjs'); let n = 0;
for (const [k, m] of Object.entries(MUSICAS2)) { const D = m.div || 8, e = (t) => { n++; console.log(k, t); }; for (const p of ['a', 'b']) { if (m[p].length !== m.acordes.length) e(`${p}: ${m[p].length} compassos e ${m.acordes.length} acordes`); m[p].forEach((c, i) => { if (c.split(' ').length !== D) e(`${p}${i}: ${c}`); }); } if (D % m.base.length || D % m.acomp.length) e('base ou acompanhamento'); for (const [b, v] of Object.entries(m.bat)) if (D % v.length) e(b); }
console.log(n ? n + ' erros' : 'músicas ok');
// Cor com id repetido faz um carro aparecer com a cor de outro
{ const { readFileSync } = await import('node:fs'); const l = [...readFileSync('src/carros.js', 'utf8').matchAll(/\{ id: '([\w-]+)'/g)].map((q) => q[1]), r = l.filter((q, i) => l.indexOf(q) !== i); console.log(r.length ? 'ids repetidos em carros.js: ' + r : 'cores e carros sem id repetido'); }
