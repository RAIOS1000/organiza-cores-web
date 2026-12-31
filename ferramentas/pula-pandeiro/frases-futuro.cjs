// Frases prontas das quatro formas do Outro Mundo para o editor: node frases-futuro.cjs. Imprime as linhas que moram em FUTURAS, no editor.js.
const { Fis: F, Gera: G } = require('./carrega.cjs')('fisica.js', 'fases.js', 'gera.js'), T = F.T;
const N = { prisma: ['Janela dourada', 'Duas cores', 'Vitral ligeiro'], gemeos: ['Mãos dadas', 'Abre e fecha', 'Espelho bravo'], satelite: ['Volta mansa', 'Meia-lua', 'Órbita ligeira'], dobra: ['Três andares', 'Sobe e desce', 'Dobra ligeira'] }, D = [1, 3, 6];
for (const f in N) N[f].forEach((nome, k) => { for (let t = 0; t < 400; t++) {
  const R = G.sorteio(nome + t), L = G.Costura(); L.vaga(16); L.vaga(8, [{ t: T[G.NOVAS[f][0]], x: L.x, y: 4, f: 0 }]); const s0 = L.s, x0 = L.x, n = L.F.objs.length, s = G.escolhe(R, f, D[k], 4, false, L.s, { jeito: f === 'prisma' ? null : (k + 'gsd'.indexOf(f[0]) + 3) % 3 });
  if (f === 'prisma' && s.plano.length % 2) continue; // termina na cor em que começou, para emendar com outra igual
  if (!L.frase(s, D[k], 130)) continue; const objs = L.F.objs.slice(n).map((o) => ({ ...o, x: o.x - x0 })); if (objs.some((o) => o.x < 0 || o.x > 31)) continue;
  console.log(`  ['${nome}', '${f}', ${k + 1}, '${F.escreve({ nome: 'a', musica: 0, bpm: 120, papel: 16, objs: objs.concat({ t: T.mPrisma, x: 60, y: 4, f: 0 }) }).split('.').slice(1).join('.')}'],`); return; } throw new Error(nome); });
