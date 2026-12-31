// Os folhetos que vêm com o jogo. Cada linha de texto é uma linha da fase; cada letra é uma casa; 4 casas = 1 batida.
// A última linha marca com x onde o toque cai (só para conferir a fase nos testes).
(function (raiz) {
'use strict';
const { T, ALTO, monta } = raiz.Fis;
const LETRA = { '#': 'bloco', '=': 'tijolo', '-': 'tabua', '^': 'cacto', v: 'cacto!', ',': 'cactinho', ';': 'cactinho!', w: 'fogueira', o: 'roda', z: 'zabumba', n: 'nota', '*': 'estrela', P: 'mPipa', D: 'mPandeiro', I: 'mPiao', T: 'mPeteca', V: 'gVira', N: 'gNormal', 1: 'vLento', 2: 'vNormal', 3: 'vRapido',
  c: 'cerca', p: 'pilao', b: 'pilao!', O: 'rodaAnda', Q: 'rodaAnda!', '~': 'balsa', '%': 'balsa!', m: 'notaAlta', u: 'notaVira', t: 'tamborim', A: 'mPerna', B: 'mBoi', S: 'mSapo', G: 'mBoto', '+': 'zPerto', '/': 'zLonge', 0: 'zNormal' };
// Linha de toques: x = toque curto no começo da casa; X = dedo segurando durante a casa inteira (XXXX segura uma batida).
const q = (s) => { const l = s.split('\n').map((x) => x.trim()).filter(Boolean), toque = l.pop(); return { l: l.map((x) => x.padEnd(32, '.')).reverse(), toque: toque.padEnd(32, '.') }; };
const Q = {
um: q(`..^.......^.......^.......^.....
       x.......x.......x.......x.......`),
dois: q(`..^......^^.......^......^^.....
         x.......x.......x.......x.......`),
tres: q(`..^...^...^.......^...^...^.....
         x...x...x.......x...x...x.......`),
fogo: q(`..w...w......^^...w...w......^^.
         x...x.......x...x...x.......x...`),
escada: q(`...........*....................
            ..........#####.................
            ......####=====.................
            ..####=========.......^...^.....
            x...x...x...........x...x.......`),
mesa: q(`..#######...#######.............
         ..=======^^^=======......^^.....
         x.......x...............x.......`),
tabuas: q(`..---.---.---.---...............
           ...^^^^^^^^^^^^^^.........^.....
           x...x...x...x...x.......x.......`),
zab: q(`......#######...................
        ......=======...................
        ...z..=======.........^...^.....
        ....................x...x.......`),
zab2: q(`.....o...............o..........
         ................................
         ................................
         ................................
         ................................
         ................................
         ...z.^^.......^....z.^^.......^.
         ............x...............x...`),
notas: q(`...n.......n.......n.......n....
          ..^^^^....^^^^....^^^^....^^^^..
          x..x....x..x....x..x....x..x....`),
sinco: q(`..^..^....^..^....^..^....^..^..
          x...x...x...x...x...x...x...x...`),
muro: q(`..........###...................
         ......###.===...................
         ..###^===^===^^######.^.......^.
         x...x...x...x.......x.......x...`),
rodas: q(`................................
          ................................
          ..o.......o.......o.......o.....
          x.......x.......x.......x.......`),
tuneis: q(`........####............####....
           ........====............====....
           ................................
           ................................
           .^^......,....^..^^......,....^.
           x.......x...x...x.......x...x...`),
};
// as mesmas frases com mais folga, para o primeiro volume perdoar quem está começando
const L = {
dois: q(`..^.......^.......^......^^.....
         x.......x.......x.......x.......`),
fogo: q(`..w...w.......^...w...w.......^.
         x...x.......x...x...x.......x...`),
mesa: q(`..#######...#######.............
         ..=======.^.=======.......^.....
         x.......x...............x.......`),
notas: q(`...........n...............n....
          ..^........^^^....^........^^^..
          x.......x..x....x.......x..x....`),
sinco: q(`..^..^....^.......^..^....^.....
          x...x...x.......x...x...x.......`),
rodas: q(`..^.......o.......^.......o.....
          x.......x.......x.......x.......`),
};
// vira a frase de cabeça para baixo
const TROCA = { '^': 'v', ',': ';' };
const avesso = (f) => { const l = []; for (let y = 0; y < ALTO; y++) l.push('.'.repeat(32)); f.l.forEach((s, y) => { l[ALTO - 1 - y] = s.replace(/[\^,]/g, (c) => TROCA[c]).replace(/w/g, 'v'); }); return { l, toque: f.toque }; };
const vazio = (n) => ({ l: [''.padEnd(n, '.')], toque: '.'.repeat(n), n });
const porta = (c, n, x) => { const l = []; for (let y = 0; y < 5; y++) l.push('.'.repeat(n)); l[4] = '.'.repeat(x || 0) + c + '.'.repeat(n - 1 - (x || 0)); return { l, toque: '.'.repeat(n), n }; };
// corredor da pipa: pontos [coluna, altura do meio], vão e estrelas
function corredor(n, pts, vao, est, cheio) {
  const g = Array.from({ length: ALTO }, () => Array(n).fill('.'));
  for (let c = 0; c < n; c++) { let i = 0; while (i < pts.length - 2 && c >= pts[i + 1][0]) i++; const [a, ya] = pts[i], [b, yb] = pts[i + 1], k = Math.max(0, Math.min(1, (c - a) / (b - a))), m = ya + (yb - ya) * k;
    for (let y = 0; y < ALTO; y++) if (y + 1 <= m - vao / 2 + 0.01 || y >= m + vao / 2 - 0.01) if (!cheio || c % cheio < 2) g[y][c] = '='; }
  for (const [x, y] of est || []) g[y][x] = '*';
  return { l: g.map((r) => r.join('')), toque: '.'.repeat(n), n };
}
// colunas da peteca: uma a cada passo, com o vão na altura pedida
function colunas(passo, ys, vao, est) { const n = passo * ys.length, g = Array.from({ length: ALTO }, () => Array(n).fill('.'));
  ys.forEach((m, i) => { const c = i * passo + passo - 2; for (let y = 0; y < ALTO; y++) if (y + 1 <= m - vao / 2 + 0.01 || y >= m + vao / 2 - 0.01) g[y][c] = '#'; });
  for (const [x, y] of est || []) g[y][x] = '*'; return { l: g.map((r) => r.join('')), toque: '.'.repeat(n), n }; }
const juntaL = (baixo, cima) => ({ l: Array.from({ length: ALTO }, (_, y) => (y === 0 ? baixo : y === ALTO - 1 ? cima : '.'.repeat(32))), toque: '' });
Q.piao1 = { ...juntaL('...^^^^^...........^^^^^........', '...........vvvvv...........vvvvv'), toque: 'x.......x.......x.......x.......' };
Q.piao2 = { ...juntaL('...^.......^.......^.......^....', '.......v.......v.......v.......v'), toque: 'x...x...x...x...x...x...x...x...' };
Q.piao3 = { ...juntaL('...^^^^^^^.........^^^^^^^......', '.............vvv...........vv...'), toque: 'x.......' + '..x.....x.......' + '..x.....' }; Q.piao3.toque = 'x.........x.....x.........x.....';

function fase(meta, partes) {
  const objs = [], toques = [], segura = []; let x = 0;
  for (const p of partes) { const n = p.n || 32; p.l.forEach((s, y) => { for (let c = 0; c < n; c++) { const k = LETRA[s[c]]; if (k) { const f = k.endsWith('!'); objs.push({ t: T[f ? k.slice(0, -1) : k], x: x + c, y, f: f ? 1 : 0 }); } } }); [...p.toque].forEach((c, i) => { if (c === 'x') toques.push(x + i); if (c === 'X') { const u = segura[segura.length - 1]; if (u && u[1] === x + i) u[1]++; else segura.push([x + i, x + i + 1]); } }); x += n; }
  for (const [px, id] of meta.efeitos || []) objs.push({ t: T[id], x: px, y: 8, f: 0 }); // [casa, 'cen9' ou 'cChuva' ou 'zLonge']
  enfeita(objs, x, meta.papel + 1); return { vol: 1, ...meta, objs, toques, segura };
}
function enfeita(objs, fim, sem) { // enfeites no chão livre
  let r = sem * 7919; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647; const oc = new Set(objs.map((o) => o.x)); const lista = [T.coqueiro, T.flor, T.casa, T.flor, T.passaro];
  for (let x = 3; x < fim - 2; x += 3 + Math.floor(rnd() * 5)) { const t = lista[Math.floor(rnd() * lista.length)]; let ok = true; for (let c = x - 1; c <= x + 1; c++) if (oc.has(c)) ok = false; if (ok) objs.push({ t, x, y: t === T.passaro ? 5 : 0, f: 0 }); }
}
const V8 = porta('V', 8), N8 = porta('N', 8), P8 = porta('P', 8), D8 = porta('D', 8), I8 = porta('I', 4), T8 = porta('T', 8), ini = vazio(8);
const est = (f, x, y) => { const l = f.l.slice(); while (l.length <= y) l.push('.'.repeat(32)); if (l[y][x] !== '.') throw new Error('estrela em cima de algo'); l[y] = l[y].slice(0, x) + '*' + l[y].slice(x + 1); return { ...f, l }; };

const FASES = [
  fase({ nome: 'A Chegada do Pandeiro', musica: 0, bpm: 108, papel: 0, efeitos: [[104, 'cVagalume'], [168, 'cen6'], [296, 'cConfete'], [328, 'zPerto'], [360, 'zNormal']], verso: ['Lá na feira de Caruaru', 'um pandeiro se soltou,', 'rolou ladeira, pulou cacto', 'e no compasso ficou.'] },
    [ini, Q.um, est(L.dois, 10, 3), Q.tres, P8, corredor(32, [[0, 4.5], [10, 4.5], [20, 6], [31, 4.5]], 7, [[20, 6]]), D8, L.mesa, L.notas, Q.escada, I8, Q.piao1, D8, Q.zab, Q.tres]),
  fase({ nome: 'O Mandacaru Invocado', musica: 1, bpm: 110, papel: 1, efeitos: [[168, 'cen0'], [232, 'cConfete']], verso: ['Mandacaru quando invoca', 'fecha a estrada e não dá fé:', 'só passa quem bate zabumba', 'na pontinha do seu pé.'] },
    [ini, L.dois, est(Q.zab, 7, 5), Q.tres, est(Q.tabuas, 12, 3), Q.zab, L.fogo, L.sinco, Q.tabuas, est(Q.zab2, 22, 3)]),
  fase({ nome: 'A Pipa que Enganou o Vento', musica: 2, bpm: 112, papel: 2, efeitos: [[146, 'cen9'], [250, 'cConfete']], verso: ['O vento quis dar um nó', 'na linha da pipa esperta;', 'ela subiu de mansinho', 'e achou a janela aberta.'] },
    [ini, L.dois, Q.tabuas, P8, corredor(32, [[0, 4.5], [8, 4.5], [18, 6], [31, 3.5]], 6, [[18, 6]]), corredor(32, [[0, 3.5], [10, 5.5], [20, 3], [31, 4.5]], 6, [[20, 2]]), D8, Q.escada, L.sinco, P8, corredor(32, [[0, 4.5], [8, 6.5], [16, 3], [24, 6], [31, 4.5]], 5.8, []), D8, Q.dois]),
  fase({ nome: 'Forró na Casa do Avesso', musica: 3, bpm: 116, papel: 3, efeitos: [[200, 'cen13'], [330, 'cConfete']], verso: ['Na casa que fica ao avesso', 'o telhado vira chão,', 'a sanfona toca de ponta', 'e quem dança é o pião.'] },
    [ini, Q.tres, V8, avesso(Q.um), avesso(est(Q.tres, 18, 3)), N8, Q.escada, I8, Q.piao1, est(Q.piao1, 9, 4), D8, Q.zab, V8, avesso(L.mesa), N8, L.sinco]),
  fase({ nome: 'A Peteca e o Gavião', musica: 4, bpm: 118, papel: 4, efeitos: [[150, 'cen12'], [230, 'cConfete']], verso: ['O gavião viu a peteca', 'e pensou: é passarinho!', 'Levou foi uma palmada', 'e voltou para o ninho.'] },
    [ini, est(L.dois, 10, 3), L.rodas, T8, colunas(8, [4.5, 4.5, 5.5, 4.5], 5, [[22, 5]]), colunas(8, [3.5, 5.5, 4.5, 3], 5, []), D8, Q.zab2, L.notas, T8, colunas(8, [4, 6, 4, 5.5], 4.4, [[14, 5]]), D8, L.fogo]),
  fase({ nome: 'Samba da Cobra-Grande', musica: 6, bpm: 124, papel: 5, efeitos: [[180, 'cen4'], [300, 'cVagalume']], verso: ['Dorme debaixo da cidade', 'a cobra-grande encantada;', 'quem pisar fora do samba', 'acorda a bicha danada.'] },
    [ini, Q.sinco, est(Q.muro, 10, 4), L.notas, I8, Q.piao2, Q.piao1, D8, est(Q.tuneis, 10, 2), P8, corredor(32, [[0, 4.5], [8, 3], [16, 6], [24, 3], [31, 4.5]], 4.6, [[16, 6]]), D8, Q.zab2, Q.tabuas]),
  fase({ nome: 'Frevo no Fio da Navalha', musica: 5, bpm: 136, papel: 6, efeitos: [[200, 'cen10'], [360, 'cConfete']], verso: ['No Recife a sombrinha', 'ferve o passo e não descansa;', 'o frevo não pede licença:', 'quem piscar perde a dança.'] },
    [ini, Q.tres, est(Q.fogo, 6, 3), L.notas, Q.muro, V8, avesso(Q.sinco), avesso(Q.fogo), N8, T8, colunas(8, [4.5, 3, 5, 3.5], 4, [[14, 3]]), colunas(8, [5, 4, 6, 4.5], 4, []), D8, est(Q.zab2, 7, 3), Q.tuneis, Q.sinco]),
  fase({ nome: 'O Último Folheto', musica: 3, bpm: 138, papel: 7, efeitos: [[180, 'cen13'], [340, 'cen10'], [440, 'cConfete']], verso: ['Aqui se encerra o cordel', 'que o poeta pendurou;', 'quem chegar no fim da linha', 'conta que o tempo parou.'] },
    [ini, Q.muro, Q.tuneis, I8, Q.piao2, est(Q.piao3, 13, 4), D8, est(L.notas, 19, 3), P8, corredor(32, [[0, 4.5], [6, 6.5], [13, 2.5], [20, 6.5], [26, 3], [31, 4.5]], 4.4, []), D8, V8, avesso(Q.sinco), avesso(Q.dois), N8, T8, colunas(8, [4.5, 6, 3, 5.5], 3.8, []), D8, Q.zab2, est(Q.tabuas, 12, 3), Q.fogo]),
];
raiz.Fases = { FASES, Q, fase, vazio, enfeita, q, est, avesso, porta, corredor, colunas, juntaL };
})(typeof self !== 'undefined' ? self : this);
