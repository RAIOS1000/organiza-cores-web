// A Grande Fuga: regras da corrida e as 50 fases. Sem nada de tela aqui, para o jogador automático conferir.
// Tudo o que se mexe depende só de quanto a frutinha já andou: a fase é sempre igual e dá para aprender.
(function (G) {
'use strict';
const C = 40, R = 15, GRAV = 2300, PULO = 760, PULO2 = 660, MOLA = 1010, CANHAO = 1400, DEGRAU = 20, DT = 1 / 120, INV = 1.1, EMBALO = 3.5, TOPO = 10, PUXA = 1500, JATO = 70;
// A corrida anda sempre 240 por segundo de música: 1 casa = 1/16, 4 casas = 1 tempo, e o pulo cheio dura 1 tempo.
// O que deixa a fase mais rápida é o andamento (ritmo), que acelera a música e a corrida juntas.
const V = 240;

/* Trechos, de cima para baixo; a última linha é o chão ("=" chão, " " buraco).
   # caixote   - tábua (só por cima)   ^ espinho   o fruta igual   x fruta diferente   c moeda   M mola
   B bicho (dá para pisar)   R rolando   P pula do buraco   F cai do alto   V sobe e desce   m tábua que se mexe   G portão
   T bloco firme (anda em cima, bate no teto, trava de lado)   z y corda da tirolesa, descendo   K canhão
   I e J começo e fim do corredor em que o toque troca o chão pelo teto; v espinho pendurado no teto; Q q jato do chefão pelo chão ou pelo teto   VIRA portal que vira o mundo de ponta-cabeça
   Na linha do chão, / sobe meia casa e > desce meia casa. */
const T = {
  reta:    ['   c c c  ', '==========',],
  igual1:  ['    o   ', '========'],
  caixa1:  ['      c     ', '     o      ', '      #     ', '============'],
  espinho1:['     o     ', '           ', '     ^     ', '==========='],
  buraco1: ['     c     ', '    c c    ', '           ', '=====  ===='],
  buraco2: ['     o      ', '            ', '            ', '====   ====='],
  escolha1:['      o      ', '             ', '             ', '      x      ', '============='],
  escolha2:['      x      ', '             ', '             ', '      o      ', '============='],
  caixa2:  ['       o       ', '               ', '       #       ', '      ##       ', '==============='],
  espinho2:['      c      ', '             ', '     ^^      ', '============='],
  tabua1:  ['       o      ', '     ----     ', '              ', '      ^^      ', '=============='],
  portao1: ['                 ', '                 ', '      ------     ', '           G     ', '================='],
  mola1:   ['       o        ', '      c c       ', '                ', '                ', '    M           ', '================'],
  mola2:   ['        o         ', '       c          ', '                  ', '        #         ', '     M  #         ', '=================='],
  bicho1:  ['        c     ', '              ', '       B      ', '=============='],
  bicho2:  ['        o        ', '                 ', '       B   B     ', '================='],
  ritmo1: ['     c       c    ', '                  ', '    ^       ^     ', '=================='],
  ritmo2: ['      o           c   ', '                      ', '    ^       #       ^ ', '======================'],
  salto2:  ['      o       ', '     c c      ', '              ', '              ', '====    ======'],
  ilhas1:  ['       o    c      ', '                   ', '      --   --      ', '                   ', '====           ===='],
  coco1:   ['      F        ', '               ', '               ', '===============',],
  coco2: ['      F       F      ', '                     ', '   c      o          ', '====================='],
  ponte1:  ['     x    o     ', '                ', '   ---------    ', '     ^    ^     ', '================'],
  cobre1:  ['     ####     ', '              ', '       o      ', '==============',],
  tunel1:  ['      #####      ', '      #####      ', '                 ', '   c  c o c      ', '================='],
  escada1: ['         o        ', '         #        ', '       ###   c    ', '     #####        ', '=================='],
  escada2: ['        x         ', '                  ', '     --   --      ', '   --       -- o  ', '      ^^^^        ', '=================='],
  pipa1:   ['               ', '               ', '               ', '       V       ', '===============',],
  pipa2: ['                 ', '                 ', '     o     c     ', '     V       V   ', '================='],
  piranha1:['     o      ', '            ', '            ', '     P      ', '====   ====='],
  piranha2: ['     c       o     ', '                   ', '                   ', '     P       P     ', '====   =====   ===='],
  bote1:   ['       o        ', '                ', '                ', '      mmm       ', '====        ===='],
  bote2:   ['       c     o        ', '                      ', '                      ', '      mmm  mmm        ', '====             ====='],
  rola1:   ['       o      ', '              ', '       R      ', '=============='],
  rola2: ['       c       o     ', '                     ', '       R       R     ', '====================='],
  rapido1: ['     o    x       ', '                  ', '    #   ^    #    ', '=========  ======='],
  misto1:  ['       o      c      ', '                     ', '     #     B     ^   ', '====================='],
  misto2:  ['      c      o      ', '     ---            ', '                    ', '      ^^    P       ', '===========   ======'],
  misto3:  ['        F     o     ', '                    ', '                    ', '    R          ^    ', '===================='],
  decide1: ['     o     x     o     ', '                       ', '                       ', '     x     o     x     ', '======================='],
  portao2: ['                    ', '                    ', '      ------        ', '    ^      G        ', '===================='],
  // no compasso: um pulo por tempo, cada pulo cai onde o próximo começa
  passo1:  [' c   c   c    ', '              ', ' ^   ^   ^    ', '=============='],
  passo2:  [' o       c        ', '                  ', ' ^   ^^  ^   ^^   ', '=================='],
  passo3:  ['     c   o   c     ', '                   ', '                   ', '                   ', '=  ==  ==  ==  ====', ],
  passo4:  ['      c   o     ', '                ', '     ##         ', ' ##  ##  ##  ^^ ', '================'],
  sobe1:   ['              o   ', '          ----    ', '      ----        ', '  ----            ', '    ^^  ^^  ^^    ', '=================='],
  // grandes: subir, descer, passar por dentro
  ladeira1: ['             c              ', '                            ', '             ^              ', '====////============>>>>===='],
  ladeira2: ['         c         c       o     ', '                                 ', '           R       ^             ', '====////////=========>>>>>>>>===='],
  ladeira3: ['      c    o         c      c       ', '                                    ', '           ^         ^              ', '====////========////====>>>>>>>>===='],
  lombo1:  ['      c         c       ', '                        ', '            o           ', '====/=>=========/=>====='],
  degrau1: ['       c         c      ', '              o         ', '                        ', '     TTTT      TTTT     ', '========================'],
  esc1:    ['              c       ', '              o       ', '            TTTT      ', '        TTTTTTTT      ', '    TTTTTTTTTTTT   c  ', '======================'],
  esc2: ['                  o c               ', '                                    ', '                TTTTTTT             ', '            TTTTTTTTTTT             ', '        TTTTTTTTTTTTTTT             ', '    TTTTTTTTTTTTTTTTTTT      ^      ', '===================================='],
  esc3: ['              c        o          ', '            TTTT    TTTT          ', '        TTTT    ^   ^   TTTT      ', '    TTTT        TTTT        TTTT  ', '    TTTT^^^^^^^^TTTT^^^^^^^^TTTT  ', '=================================='],
  muro1:   ['          c        ', '                   ', '        TT         ', '        TT         ', '    TTTTTT      o  ', '==================='],
  andar1:  ['           c c c            ', '                            ', '          TTTTTTT           ', '      -              o      ', '                            ', '    ^^^^^^^^^^^^^^^         ', '============================'],
  tun1:    ['    TTTTTTTTTTTTTTTTT    ', '                         ', '          o       c      ', '                         ', '          ^       ^      ', '========================='],
  tun2: ['           c   c   c        ', '           ^       ^        ', '       TTTTTTTTTTTTTTTT     ', '                            ', '    -      c       o        ', '    #      ^       ^        ', '============================'],
  tun3:    ['    TTTTTTTTTTTTTTTTTTTTT    ', '    T   T       T       T    ', '                             ', '          o       x     c    ', '      ^       #       ^      ', '============================='],
  tun4:    ['     TTTTTTTTTTTTTTTTTTT     ', '                             ', '        c   o   c            ', '                             ', '                             ', '=======  ==  ==  ==  ========'],
  tirol1:  ['              c                ', '                 c c           ', '            TTTTzy  c c        ', '        TTTT      zy   c       ', '    TTTT            zy     o   ', '================     =========='],
  tirol2: ['                    c             ', '                  c   c           ', '            TTTTzy  V             ', '        TTTT      zy    TTTTzy    ', '    TTTT            zyzy    ^ zy  ', '==================           ====='],
  canhao1: ['         c           ', '        c c          ', '                     ', '       c   c         ', '                     ', '                     ', '                     ', '                     ', '                     ', '                o    ', '                     ', '      K              ', '=========    ========'],
  canhao2: ['         cc                     ', '        c                       ', '                                ', '       c   c                    ', '                                ', '                                ', '                 o              ', '                                ', '                        c       ', '            TTTTTTTT            ', '            TTTTTTTTTT          ', '      K     TTTTTTTTTT     ^    ', '=========   ===================='],
  gelo1:   ['      F    F    ', '                ', '     o          ', '================'],
  pimenta: ['      p      ', '             ', '             ', '============='],
};
// Trechos de voo: segurar sobe, soltar desce. Montados com pedaços de 6 linhas de altura.
const VOO = {
  ini:   ['       ', '       ', '       ', '       ', '   A   ', '       ', '====   '],
  fim:   ['       ', '       ', '       ', '       ', '  Z    ', '       ', '  ====='],
  onda:  ['     c    ', '   c   c  ', '  c     c ', ' c       c', '          ', '          ', '          '],
  baixo: ['          ', '    c     ', '          ', '     #    ', '     #    ', '     #    ', '          '],
  alto:  ['     #    ', '     #    ', '     #    ', '          ', '     c    ', '          ', '          '],
  cima:  ['          ', '      o   ', '          ', '          ', '      x   ', '          ', '          '],
  desce: ['          ', '      x   ', '          ', '          ', '      o   ', '          ', '          '],
  pipa:  ['          ', '          ', '    c     ', '          ', '     V    ', '          ', '          '],
  fresta:['      #   ', '          ', '   o  c   ', '          ', '      #   ', '      #   ', '          '],
};
const voo = (...l) => ['ini', ...l, 'fim'].map(n => VOO[n]).reduce((a, b) => a.map((x, i) => x + b[i]));
Object.assign(T, { voo1: voo('onda', 'baixo', 'cima'), voo2: voo('cima', 'alto', 'baixo', 'desce'), voo3: voo('pipa', 'desce', 'fresta'), voo4: voo('baixo', 'alto', 'cima', 'pipa'), voo5: voo('fresta', 'desce', 'baixo', 'alto', 'cima') });
// Corredores do Mundo Avesso: cada toque troca o chão pelo teto. Duas linhas bastam, a de cima (teto) e a de baixo (chão), com 5 casas de altura.
const ALTO = 5;
const giro = (teto, chao, meio) => { const f = '        ', n = Math.ceil(Math.max(teto.length, chao.length) / 4) * 4, L = [f + teto.padEnd(n) + '           ', '', (f + (meio || '')).padEnd(n + 19), '', '  I     ' + chao.padEnd(n) + '  J        ']; L[1] = L[3] = ' '.repeat(n + 19); return [...L, '='.repeat(n + 19)]; };
Object.assign(T, {
  gira1: giro('   c      vv      o c   ', '  ^^      c c     ^^    '),
  gira2: giro('  c c     vv    c o     ', '  ^^^^      o     ^^^^  '),
  gira3: giro('   c c c     vvvv       c o c   ', '  ^^^^^^      o      ^^^^^^     '),
  gira4: giro('  c   v   c   v   o   v ', '  ^   c   ^   c   ^   c '),
  gira5: giro('   o c      x     vvv      c   c', '  ^^^       c      o      ^^    x'),
  gira6: giro('  c   vvvv      o c   vvvv  ', '  ^^    c c   ^^^^^^    c   ', '    c       c       c'),
  gira7: giro('  c c     vvvvvv      c o   ', '     R      c c       R     '),
  gira8: giro('  c   v   o   v   c   vv  c c v     ', '  ^   c   ^   c   ^      ^^^    o   '),
  gira9: giro('   c     vvv        o  c       x  vvv     c', '  ^^     c c      ^^^^^^^^        o      ^^^'),
  // corredores do chefão: Q e q são os jatos que ele cospe, rente ao chão ou ao teto
  chefe1: giro('      c       q       p       q', '      Q       c       Q       o'),
  chefe2: giro('      c        q  q        p      c      qq        o', '      Q  Q      c         Q     ^^^      p        Q'),
  chefe3: giro('      c     q     o     q        p        vvv      c    q     c     q               o', '      Q     c     Q     c      Q  Q       o       Q     c     Q     c     Q       QQQQQQ        p'),   // acaba num jatão comprido e na última pimenta
});
// Pomar de Néon. O: anel de laranja (toque no ar, dentro dele, e pule de novo). U e u: começo e fim do zigue-zague (segura sobe, solta desce). S: lâmina que gira no lugar.
const zigue = (a, b, c, d, e) => { const L = [a, b, c, d, e], n = Math.ceil(Math.max(...L.map(l => l.length)) / 4) * 4, f = '        '; return [...L.map((l, i) => (i === 4 ? '  U     ' : f) + l.padEnd(n) + (i === 4 ? '  u        ' : '           ')), '='.repeat(n + 19)]; };
Object.assign(T, {
  anel1: ['         c           ', '      O              ', '                o    ', '                     ', '=====     ==========='],
  anel2: ['        c   c            ', '      O   O              ', '                    o    ', '                         ', '=====          =========='],
  anel3: ['        c            ', '     O     c         ', '                     ', '                o    ', '   ^^^^^             ', '====================='],
  anel4: ['        c   c    o      ', '          O             ', '      O      TTTTTTT    ', '             TTTTTTT    ', '             TTTTTTT    ', '=====        ==========='],
  anel5: ['        c   c   c           ', '      O   O   O             ', '                        o   ', '                            ', '=====              ========='],
  anel6: ['            c               ', '          O   O      o      ', '                            ', '                            ', '     TTTT   S     TTTTTT    ', '     TTTT         TTTTTT    ', '=======            ========='],
  torre1: ['              c             ', '              o             ', '            TT              ', '            TT   c          ', '        TT  TT  TT          ', '        TT  TT  TT          ', '    TT^^TT^^TT^^TT^^TT      ', '============================'],
  torre2: ['                  c           ', '             c    TT          ', '             TT   TT   o      ', '        TT^^^TT^^^TT^^^TT     ', '   TT^^^TT^^^TT^^^TT^^^TT     ', '=============================='],
  salto3: [' c   c   o   c   c    ', '                      ', ' ^^  ^   ^^  ^   ^^   ', '======================'],
  lamina1: ['      c       o     ', '                    ', '                    ', '      S       S     ', '===================='],
  lamina2: ['      S       c        ', '                       ', '              S        ', '      o                ', '                    ^  ', '======================='],
  tunN1: ['    TTTTTTTTTTTTTTTTTTTT  ', '                          ', '                          ', '       c   o   c          ', '     ^   ^   ^   ^        ', '=========================='],
  zig1: zigue('             vvvv            ', '     c                  c    ', '   c   c    c  c       c     ', '          c      c   o       ', '   ^^^^             ^^^^     '),
  zig2: zigue('     vvv          vvvv          v', '     v     o                     ', '   c   c     S     c    S    c   ', '          c        c             ', '          ^^^^^        ^^^^      '),
  zig3: zigue('  vvvv     S    vvvv     S     ', '      c            c     c     ', '   c    c   o   c    c    o    ', '  c        c     c             ', '         ^^^^        ^^^^^     '),
  zig4: zigue(' vvv      vvvvvv      vvvvvv    ', '      S                         ', '   c     c    S  c   c    S  c  ', '      c             S           ', '    ^^^^^^     ^^^^    ^^^^     '),
});
const MUNDOS = [
  { id: 'feira', nome: 'Feira', v: [1.2, 1.34], n: [9, 16], novos: [['igual1', 'caixa1', 'espinho1'], ['ladeira1', 'buraco1', 'lombo1'], ['esc1', 'escolha1', 'buraco2', 'degrau1'], ['portao1', 'caixa2'], ['tun1', 'mola1'], ['bicho1', 'escolha2'], ['canhao1', 'tabua1', 'espinho2'], ['salto2', 'mola2', 'muro1'], ['tirol1', 'ritmo1', 'bicho2'], []],
    fases: ['Fora do caixote', 'Olha o buraco', 'Igual ou diferente', 'O portão pergunta', 'Toldo que pula', 'Espremedor à solta', 'Corredor das bancas', 'Salto duplo', 'Hora do movimento', 'O Liquidificador'] },
  { id: 'praia', nome: 'Praia', v: [1.32, 1.46], n: [12, 18], novos: [['coco1'], ['ilhas1'], ['cobre1'], ['coco2', 'tun2'], ['ponte1', 'voo1'], ['ritmo2', 'passo1', 'esc2'], ['decide1'], ['portao2', 'voo2'], ['misto1', 'andar1'], []],
    fases: ['Coco na cabeça', 'Pranchas', 'Embaixo do quiosque', 'Chuva de coco', 'Asa-delta', 'Areia quente', 'Decida logo', 'Placa enganosa', 'Domingo de sol', 'Vitamina de praia'] },
  { id: 'olinda', nome: 'Olinda', v: [1.4, 1.56], n: [13, 19], novos: [['escada1', 'ladeira2'], ['pipa1'], ['tunel1', 'tun4'], ['escada2', 'esc3'], ['pipa2'], ['voo3'], ['misto2'], ['passo2'], ['rapido1'], []],
    fases: ['Ladeira acima', 'Pipa no caminho', 'Beco estreito', 'De telhado em telhado', 'Duas pipas', 'Voo de sombrinha', 'Janelas abertas', 'Ladeira abaixo', 'Bloco na rua', 'O Liquidificador volta'] },
  { id: 'amazonia', nome: 'Amazônia', v: [1.46, 1.63], n: [14, 20], novos: [['piranha1'], ['bote1'], ['voo4'], ['piranha2'], ['bote2'], ['passo3'], ['tirol2'], ['tun3'], [], []],
    fases: ['Boca do rio', 'Vitória-régia', 'Carona da arara', 'Cardume', 'Travessia', 'Igarapé', 'Cheia do rio', 'Banzeiro', 'Encontro das águas', 'Tempestade no copo'] },
  { id: 'saojoao', nome: 'São João', v: [1.54, 1.76], n: [15, 22], novos: [['rola1'], ['misto3'], ['rola2'], ['voo5'], ['passo4'], ['sobe1'], ['ladeira3'], ['canhao2'], [], []],
    fases: ['Barril ladeira abaixo', 'Pula a fogueira', 'Quadrilha', 'Chapéu voador', 'Balancê', 'Olha a chuva', 'É mentira', 'Caminho da roça', 'Grande roda', 'Tirar da tomada'] },
];
const TOTAL = 50;
/* Níveis. vel: andamento da corrida (como tudo depende só da posição, o percurso continua possível). n: batidas que aguenta no começo.
   Fácil: percurso do Médio com menos perigos e três pontos salvos. Difícil: percurso próprio, mais longo e com os trechos de fases adiante. */
const NIVEIS = [{ nome: 'Fácil', vel: .78, n: 3 }, { nome: 'Médio', vel: 1, n: 1 }, { nome: 'Difícil', vel: 1.15, n: 0 }];
function dado(s) { return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

const cache = {};
function fase(k, nivel = 1) {
  const id = nivel === 1 || typeof k === 'string' ? k : k + 'n' + nivel, dif = nivel === 2;
  if (cache[id]) return cache[id];
  if (typeof k === 'string') return cache[k] = doDia(k);
  if (k >= TOTAL + 10) return cache[id] = doNeon(k, nivel);
  if (k >= TOTAL) return cache[id] = doAvesso(k, nivel);
  const w = Math.floor(k / 10), p = k % 10, M = MUNDOS[w], u = dado(k * 7919 + 17 + ((dif ? REFAZ2 : REFAZ)[k] || 0) * 101 + (dif ? 500009 : 0));
  const ritmo = +(M.v[0] + (M.v[1] - M.v[0]) * p / 9).toFixed(3), n = Math.round(M.n[0] + (M.n[1] - M.n[0]) * p / 9) - (p === 9 ? 5 : 0) + (dif ? 2 : 0);
  const velhos = [], novos = M.novos[p];
  for (let i = 0; i < w; i++) for (const l of MUNDOS[i].novos) velhos.push(...l);
  const desteMundo = []; for (let i = 0; i < Math.min(9, p + (dif ? 3 : 0)); i++) if (i !== p) desteMundo.push(...M.novos[i]);
  const lista = []; let ant = '';
  const tira = l => l[Math.floor(u() * l.length)];
  // Cada fase é montada como uma canção: frases A B A C. O que volta é o que a pessoa aprende.
  const sorte = evita => { let c, g = 0; do { const a = u(); c = novos.length && a < .22 ? tira(novos) : desteMundo.length && a < .66 ? tira(desteMundo) : velhos.length ? tira(w > 1 ? velhos.slice(6) : velhos.slice(2)) : tira(desteMundo.length ? desteMundo : novos); } while ((evita.includes(c) || (c.startsWith('voo') && lista.includes(c))) && ++g < 25); return c; };
  while (lista.length < n) {
    const q = lista.length / 4, A = novos[q] && !novos[q].startsWith('voo') ? novos[q] : sorte([ant]), b = novos.find(x => !lista.includes(x) && x !== A) || sorte([A]), c = sorte([A, b]);
    lista.push(...(A.startsWith('voo') ? [A, b, c] : [A, b, A, c])); ant = c; if (lista.length % 4) while (lista.length % 4) lista.push(sorte([lista[lista.length - 1]]));
  }
  lista.length = n;
  // em cada quarto da fase tem pelo menos uma peça grande, e nunca a mesma duas vezes seguidas
  const grandes = [...velhos, ...desteMundo, ...novos].filter(x => GRANDES.test(x)); let antes = '';
  if (grandes.length) for (let q = 0; q < 4; q++) { const i = Math.floor(n * q / 4) + 1, l = grandes.filter(x => x !== antes); if (i < n - 1 && !novos.includes(lista[i])) { const v = q === 1 && novos.find(x => GRANDES.test(x)); lista[i] = antes = v || tira(l.length ? l : grandes); } }
  // nenhum trecho aparece mais de duas vezes na mesma fase, enquanto houver outros para pôr no lugar
  const todos = [...new Set([...novos, ...desteMundo, ...(w > 1 ? velhos.slice(6) : velhos)])], vezes = x => lista.filter(y => y === x).length;
  lista.forEach((x, i) => { if (vezes(x) < 3 && x !== lista[i - 1]) return; const l = todos.filter(y => vezes(y) < 2 && y !== lista[i - 1] && y !== lista[i + 1] && !(y.startsWith('voo') && lista.some(z => z.startsWith('voo')))), g = l.filter(y => GRANDES.test(y)), m = GRANDES.test(x) && g.length ? g : l; if (m.length) lista[i] = tira(m); });
  if (p === 9) { const q = Math.floor(n / 5); for (let i = 4; i >= 0; i--) lista.splice(i * q + 2, 0, 'pimenta'); for (let i = 3; i < lista.length; i += 6) lista.splice(i, 0, 'gelo1'); }
  const N = NIVEIS[nivel], m = monta(lista, w, u, 0, p, p === 9, dif ? PULA_OURO2[k] : PULA_OURO[k]);
  if (nivel === 0) facil(m);
  return cache[id] = Object.assign(m, { k, w, p, nivel, v: V, ritmo: +(ritmo * N.vel).toFixed(3), ritmo2: +(ritmo * N.vel * 1.06).toFixed(3), chefe: p === 9, nome: M.fases[p] });
}
function facil(m) {
    let q = 0; m.E = m.E.filter((e, i) => !'^FRVPB'.includes(e.t) || m.E.some(o => o !== e && o.t === e.t && Math.abs(o.x - e.x) < 50) || q++ % 3 !== 1);   // tira um a cada três perigos isolados
    m.E.forEach((e, i) => { e.i = i; }); m.salvos = m.partes.slice(1).map(P => P.x).filter(x => Math.abs(x - m.marco) > 600);
}
/* Mundo Avesso: dez fases à parte (50 a 59), em que portais viram a tela e, nos corredores, o toque troca o chão pelo teto.
   As regras são as mesmas dos dois lados: só o desenho vira, e por isso o percurso continua possível. */
const AVESSO = { nome: 'Mundo Avesso', n: 10, fases: ['De ponta-cabeça', 'O teto é o chão', 'Maré ao contrário', 'Rio no céu', 'Fogueira pendurada', 'Feira do avesso', 'Queda para cima', 'Frevo no teto', 'Lua no chão', 'Chefão'] };
const REAVESSO = [{}, {}, {}], PULA_AVESSO = [{}, {}, {}];   // sorteio e moedas de cada nível, escolhidos pelo jogador automático
function doAvesso(k, nivel) {
  const p = k - TOTAL, w = p % 5, N = NIVEIS[nivel], dif = nivel === 2, u = dado(k * 7919 + 31 + (REAVESSO[nivel][p] || 0) * 101 + (dif ? 500009 : 0));
  const ordem = MUNDOS.flatMap(M => M.novos.flat()).filter(x => !/^(portao|ponte|cobre)/.test(x)), ate = Math.min(ordem.length, 11 + p * 5 + (dif ? 8 : 0)), pool = ordem.slice(Math.max(0, ate - 24), ate), giros = Object.keys(T).filter(x => /^gira/.test(x)).slice(p < 3 ? 0 : p < 6 ? 1 : 3, 2 + p + (dif ? 1 : 0));
  const lista = [], usado = {}, tira = l => { let c, g = 0; do c = l[Math.floor(u() * l.length)]; while ((usado[c] || c.startsWith('voo') && lista.some(x => x.startsWith('voo'))) && ++g < 30); usado[c] = 1; if (l === giros && giros.every(x => usado[x])) for (const x of giros) if (x !== c) usado[x] = 0; return c; };
  // Blocos: a de ponta-cabeça e corredor depois; b corredor antes; c corredor já com a tela virada; d portais em sequência.
  const T1 = () => tira(pool), BL = { a: () => ['VIRA', T1(), T1(), T1(), 'VIRA', tira(giros), T1()], b: () => [tira(giros), 'VIRA', T1(), T1(), T1(), 'VIRA', T1()], c: () => ['VIRA', T1(), tira(giros), T1(), 'VIRA', T1()], d: () => ['VIRA', 'reta', 'VIRA', 'reta', 'VIRA', T1(), T1(), 'VIRA', tira(giros)] };
  if (p === 0) { lista.push('igual1', 'espinho1'); usado.igual1 = usado.espinho1 = 1; } else lista.push(T1(), T1());   // a primeira fase começa ensinando a pular
  for (const q of ['aba', 'bac', 'adb', 'cbd', 'acbd', 'bdca', 'cadb', 'dcba', 'bcdc', ''][p]) lista.push(...BL[q]());
  if (p === 9) lista.push('chefe1', T1(), 'VIRA', T1(), T1(), 'chefe2', T1(), 'VIRA', tira(giros), T1(), T1(), 'VIRA', T1(), 'reta', 'VIRA', 'chefe3');   // o chefão aparece três vezes, a segunda com a tela virada
  const ritmo = 1.22 + p * .042, m = monta(lista, w, u, 0, p, p === 9, PULA_AVESSO[nivel][p]); if (nivel === 0) facil(m);
  return Object.assign(m, { k, w, p, nivel, v: V, ritmo: +(ritmo * N.vel).toFixed(3), ritmo2: +(ritmo * N.vel * 1.06).toFixed(3), chefe: p === 9, avesso: true, nome: AVESSO.fases[p] });
}
/* Pomar de Néon: mais dez fases à parte (60 a 69), todas de formas e luz, com anéis de pulo, zigue-zague e trechos em disparada. */
const NEON = { nome: 'Pomar de Néon', n: 10, fases: ['Acende a luz', 'Anel de laranja', 'Zigue-zague', 'Torre de som', 'Caroço turbo', 'Vaga-lumes', 'Suco cósmico', 'Lâminas no compasso', 'Supernova de pitanga', 'A grande colheita'] };
const RENEON = [{}, {}, {}], PULA_NEON = [{}, {}, {}];
const PECAS_NEON = [['espinho1', 'caixa1', 'passo1', 'degrau1', 'anel1'], ['anel1', 'anel3', 'esc1', 'mola1'], ['zig1', 'lamina1', 'salto3'], ['torre1', 'gira2', 'anel2'], ['tunN1', 'esc2', 'passo2'], ['zig2', 'lamina2', 'muro1'], ['anel4', 'gira4', 'passo3'], ['torre2', 'zig3', 'gira8'], ['anel5', 'esc3', 'tun4'], ['zig4', 'anel6', 'gira9']];
function doNeon(k, nivel) {
  const p = k - TOTAL - 10, dif = nivel === 2, N = NIVEIS[nivel], u = dado(k * 7919 + 53 + (RENEON[nivel][p] || 0) * 101 + (dif ? 500009 : 0));
  const novos = PECAS_NEON[p], antigos = PECAS_NEON.slice(Math.max(0, p - 5), p).flat(), lista = [], tira = l => { let c, g = 0; do c = l[Math.floor(u() * l.length)]; while (lista.slice(-3).includes(c) && ++g < 30); return c; };
  const base = antigos.length ? antigos : novos, n = 3 + Math.round(p / 3) + (dif ? 1 : 0);
  // frases como as de uma canção: peça nova, resposta, peça nova de novo; e a disparada no refrão
  if (p === 0) lista.push('espinho1', 'caixa1');
  for (let i = 0; i < n; i++) { const A = novos[i % novos.length], F1 = [A, tira(base), i % 2 ? tira(novos) : A, tira(base)]; if (p > 1 && i % 2 === 1) { lista.push('RAPIDO', ...F1.slice(0, 3), 'CALMO', F1[3]); } else lista.push(...F1); }
  const ritmo = 1.26 + p * .045, m = monta(lista, 0, u, 0, p, false, PULA_NEON[nivel][p], true); if (nivel === 0) facil(m);
  return Object.assign(m, { k, w: 0, p, nivel, v: V, ritmo: +(ritmo * N.vel).toFixed(3), ritmo2: +(ritmo * N.vel * 1.06).toFixed(3), chefe: false, neon: true, nome: NEON.fases[p] });
}
// Corrida do Dia: o mesmo percurso para todo mundo, cada vez mais rápido e misturado, sem ponto salvo.
function doDia(chave) {
  let s = 7; for (const c of chave) s = Math.imul(s ^ c.charCodeAt(0), 16777619) >>> 0;
  const u = dado(s), w = Math.floor(u() * 5), todos = MUNDOS.flatMap(M => M.novos.flat()), lista = []; let ant = '';
  for (let i = 0; i < 64; i++) { let c; const max = Math.min(todos.length, 12 + Math.floor(i * .9)); do c = todos[Math.floor(u() * max)]; while (c === ant); lista.push(c); ant = c; }
  return Object.assign(monta(lista, w, u, 1, 0, false), { k: chave, w, p: 0, v: V, ritmo: 1.2, ritmo2: 1.85, dia: true, chefe: false, nome: 'Corrida do Dia' });
}
// Onde fica o meio do primeiro perigo do trecho: ele cai no contratempo, para o pulo sair na batida.
function centro(nome) {
  const L = T[nome]; let a = 1e9, g = 1;
  L.forEach((l, r) => { const chaoL = r === L.length - 1, i = chaoL ? l.indexOf(' ') : l.search(/[^ c\-m]/); if (i < 0 || i >= a) return; a = i; g = 1; while (l[i + g] === l[i]) g++; });
  return a > 1e8 ? 2 : a + Math.min(g, 4) / 2;
}
/* Os cenários de cada lugar, na ordem em que aparecem. alto: quanto o chão sobe ali. Cada fase começa num cenário diferente. */
const AMBIENTES = [
  [['rua', 0], ['telhado', 160], ['mercado', 40], ['deposito', 0]],
  [['orla', 0], ['duna', 120], ['gruta', 0], ['porto', 40]],
  [['ladeira', 0], ['mirante', 160], ['casarao', 80], ['atelie', 0]],
  [['mata', 0], ['copa', 160], ['caverna', 0], ['palafita', 40]],
  [['arraial', 0], ['milharal', 80], ['parque', 0], ['baloes', 160]],
];
// Altura do chão no ponto x. Vale também em cima dos buracos.
function piso(alt, x) { const q = x / C, i = Math.max(0, Math.min(alt.length - 2, Math.floor(q))); return alt[i] + (alt[i + 1] - alt[i]) * Math.max(0, Math.min(1, q - i)); }
function monta(lista, w, u, semMarco, p, chefe, pula, neon) {
  const n = lista.length, chao = [], alt = [0], E = [], partes = [], tuneis = [], giros = [], corr = [], rapidos = []; let marco = 0, h = 0;
  const casa = (cheio, sobe) => { chao.push(cheio); h += (sobe || 0) * DEGRAU; alt.push(h); }, plano = q => { for (let i = 0; i < q; i++) casa(1); }, ate = m => plano((m - chao.length % m) % m);
  const quantas = semMarco ? 16 : 4, ambs = [];
  if (semMarco) { const l = AMBIENTES.flat(); while (ambs.length < quantas) { const a = l[Math.floor(u() * l.length)]; if (!ambs.length || ambs[ambs.length - 1] !== a) ambs.push(a); } }
  else if (neon) for (let i = 0; i < 4; i++) ambs.push(['neon' + p + i, [0, 80, 0, 120][i]]);
  else { const l = AMBIENTES[w]; for (let i = 0; i < 4; i++) ambs.push(l[(p + i * (p % 2 ? 1 : 3)) % 4]); if (chefe) ambs[3] = ['cozinha', 0]; }
  plano(12);
  lista.forEach((nome, i) => {
    const q = Math.floor(i * quantas / n), meio = !semMarco && i === Math.ceil(n / 2), muda = q >= partes.length;
    if (muda) { if (i) { plano(1); ate(4); } partes.push({ x: i ? chao.length * C : 0, amb: ambs[q][0] }); const falta = (ambs[q][1] - h) / DEGRAU; for (let z = 0; z < Math.abs(falta); z++) casa(1, Math.sign(falta)); if (i) plano(2); }
    if (meio) { plano(2); ate(16); marco = chao.length * C; plano(8); }
    else if (i && !muda && i % 4 === 0) plano(2);
    if (nome === 'VIRA') { plano(3); ate(4); const x = chao.length * C; giros.push(x); E.push({ t: 'W', x, y: h * DEGRAU, h: h * DEGRAU, alt }); plano(8); return; }
    if (nome === 'RAPIDO') { plano(1); ate(4); rapidos.push({ x: chao.length * C, x2: 1e9 }); return; }
    if (nome === 'CALMO') { ate(4); rapidos[rapidos.length - 1].x2 = chao.length * C; return; }
    plano(((Math.floor(2 - centro(nome) - chao.length) % 4) + 4) % 4);
    const L = T[nome], x0 = chao.length, lins = L.length - 2, h0 = h;
    for (const ch of L[L.length - 1]) casa(ch === ' ' ? 0 : 1, ch === '/' ? 1 : ch === '>' ? -1 : 0);
    if (h !== h0) throw new Error('trecho ' + nome + ' termina noutra altura');
    for (let r = 0; r <= lins; r++) for (let i2 = 0; i2 < L[r].length; i2++) {
      const ch = L[r][i2]; if (ch === ' ') continue;
      const lin = lins - r, x = (x0 + i2) * C + C / 2, base = piso(alt, x), e = { t: ch, x, y: base + lin * C + C / 2, h: base, alt };
      if (ch === 'V') e.f = u() < .5 ? 1 : -1;
      if (ch === 'x') e.d = 1 + Math.floor(u() * 3);
      if (ch === 'G') { const a = Math.floor(u() * 9), dif = w < 1 ? 3 : w < 3 ? 2 : 1; let b = a + (u() < .5 ? -1 : 1) * (dif + Math.floor(u() * 2)); if (b < 0) b = a + dif; if (b > TOPO) b = a - dif; e.cima = a; e.baixo = b; e.maior = u() < .5; e.certo = (a > b) === e.maior ? 1 : 0; }
      if (/^(gira|chefe|zig)/.test(nome)) e.corr = 1;
      E.push(e);
    }
    if (/^tunN?\d/.test(nome)) { const l = L.find(l => l.includes('T')), a = l.indexOf('T'), b = l.lastIndexOf('T') + 1; tuneis.push({ x: (x0 + a) * C, x2: (x0 + b) * C, h: h0, teto: (lins - L.indexOf(l)) * C }); }
    if (/^(gira|chefe)/.test(nome)) { const l = L[L.length - 2]; corr.push({ x: (x0 + l.indexOf('I')) * C, x2: (x0 + l.indexOf('J') + 1) * C, h: piso(alt, x0 * C), teto: ALTO * C, chefe: nome.startsWith('chefe') }); }
    if (/^zig/.test(nome)) { const l = L[L.length - 2]; corr.push({ x: (x0 + l.indexOf('U')) * C, x2: (x0 + l.indexOf('u') + 1) * C, h: piso(alt, x0 * C), teto: ALTO * C, onda: true }); }
    plano(w < 1 ? 2 : 1);
  });
  plano(6); ate(16); const fim = chao.length * C; plano(20);
  const arruma = () => { E.sort((a, b) => a.x - b.x); E.forEach((e, i) => { e.i = i; }); }; arruma();
  if (!semMarco) for (let q = 0; q < 3; q++) { // três moedas de ouro: em cada terço da fase, a moeda mais alta vira ouro
    let m = null; for (const e of E) if (e.t === 'c' && e.x >= fim * q / 3 && e.x < fim * (q + 1) / 3 && !(pula || []).includes(e.i) && (!m || e.y - e.h > m.y - m.h)) m = e;
    if (m) { m.t = 'D'; m.q = q; } else { const o = E.find(e => e.t === 'o' && e.x >= fim * q / 3 && e.x < fim * (q + 1) / 3); if (o) E.push({ t: 'D', q, x: o.x + 60, y: o.h + 110, h: o.h, alt }); }
  }
  arruma(); return { chao, alt, partes, tuneis, giros, corr, rapidos, E, marco: marco || 1e9, fim, iguais: E.filter(e => e.t === 'o').length, ouros: E.filter(e => e.t === 'D').length, lista };
}
const PULA_OURO = {};                         // moedas que o jogador automático não conseguiu pegar
const PULA_OURO2 = {}, REFAZ2 = {0:27,1:7,2:1,3:10,4:5,5:2,6:18,7:1,8:44,9:4,12:1,13:25,14:12,15:12,16:1,20:6,21:1,22:2,23:29,24:3,25:1,26:49,28:3,29:1,31:4,32:12,35:31,36:20,37:40,39:8,40:1,42:8,45:2,47:9,48:10};                     // o mesmo, para o percurso do Difícil
const GRANDES = /^(ladeira|esc[1-3]|muro|andar|tun[1-4]|tirol|canhao)/;
const REFAZ = {4:1,8:1,9:1,10:1,19:1};                             // fases que precisaram de outro sorteio (conferido pelo jogador automático)

function lugar(e, px, v) {                    // onde está o que se mexe quando a frutinha está em px
  const d = e.x - px, h = e.h;
  switch (e.t) {
    case 'B': { const x = e.x + Math.max(-60, Math.min(560, d)) * 55 / v; return [x, piso(e.alt, x) + 17]; }
    case 'R': { const x = e.x + Math.max(-60, Math.min(560, d)) * 110 / v; return [x, piso(e.alt, x) + 18]; }
    case 'Q': case 'q': return [e.x + Math.max(-90, Math.min(560, d)) * JATO / v, h + (e.t === 'Q' ? 20 : ALTO * C - 20)];
    case 'P': return [e.x, h - 45 + 175 * Math.abs(Math.sin(Math.PI * d / 330))];
    case 'V': return [e.x, h + 66 + 56 * Math.sin(e.f * Math.PI / 2 + d / v * 3.1)];
    case 'F': { const q = Math.max(0, (190 - d) / v); return [e.x, h + Math.max(16, 250 - 1500 * q * q)]; }
    case 'm': return [e.x, h + 40 + 26 * Math.sin(d / v * 2.6 + .6)];
  }
  return [e.x, e.y];
}
const corda = (e, x) => e.y + (e.t === 'z' ? 20 : 0) - (x - (e.x - C / 2)) * .5;   // altura da tirolesa em x

// o andamento sobe no ponto salvo e de novo na reta final; no embalo a frutinha dispara
const andamento = (f, x, emb) => (f.dia ? f.ritmo + (f.ritmo2 - f.ritmo) * Math.min(1, x / f.fim) : x < f.marco ? f.ritmo : x < f.fim * .85 ? f.ritmo2 : f.ritmo2 * 1.05) * (emb ? 1.1 : 1) * (f.neon && f.rapidos.some(q => x >= q.x && x < q.x2) ? 1.16 : 1);
class Corrida {
  constructor(k, nivel = 1) { this.f = fase(k, nivel); this.n0 = this.f.dia ? 3 : NIVEIS[nivel].n; this.ev = []; this.tentativas = 1; this.guarda = null; this.auto = true; this.zera(); }
  zera() { Object.assign(this, { x: 60, y: R, vy: 0, chao: true, ar: 0, pulos: 1, preso: false, buf: 0, n: this.n0, ns: 0, inv: 0, emb: 0, seq: 0, voo: false, pim: 0, v: this.f.v, fora: new Set(), pegos: 0, moedas: 0, batidas: 0, t: 0, passou: false, morto: false, ganhou: false, raspou: -1, quase: null, de: 0, tiro: -1, corda: false, ouro: 0, sozinho: false, podeAuto: false, desde: -1, onda: false, gira: false, cima: false }); }
  deNovo() {                                  // volta do marco, ou do começo
    this.tentativas++; const g = this.guarda; this.zera();
    if (g) { Object.assign(this, g, { fora: new Set(g.fora) }); this.batidas = g.batidas; this.inv = .8; }
  }
  copia() { const c = Object.create(Corrida.prototype); Object.assign(c, this); c.fora = new Set(this.fora); c.ev = []; return c; }
  temChao(x) { return !!(this.f.chao[Math.floor((x - 9) / C)] || this.f.chao[Math.floor((x + 9) / C)]); }
  aperta() { this.buf = .12; this.sozinho = false; this.podeAuto = true; this.preso = true; }
  larga() { this.preso = false; if (this.sozinho && this.vy > 0 && this.t - this.desde < .12) { this.vy = -260; this.corta = false; }   // soltou logo depois de pousar: não era para pular de novo
    if (this.vy > 0 && this.corta) { this.vy *= .45; this.corta = false; } }
  _bate(por) {
    if (this.inv > 0 || this.emb > 0) return; this.quase = null;
    this.seq = 0;
    if (this.n <= 0) { this.morto = true; this.ev.push({ t: 'morreu', por }); return; }
    this.n--; this.batidas++; this.inv = INV; this.ev.push({ t: 'bateu', por });
  }
  passo() {
    if (this.morto || this.ganhou) return;
    const f = this.f; this.t += DT; this.x += this.v * DT;
    if (this.inv > 0) this.inv -= DT; if (this.emb > 0) this.emb -= DT;
    if (this.gira) this._vira(); else if (this.voo || this.onda) this.buf = 0; else if (this.auto && this.podeAuto && this.preso && this.chao && this.buf <= 0) this.buf = .03, this.sozinho = true, this.desde = this.t;   // segurar: pula de novo ao pousar
    if (this.buf > 0 && !this.gira) {
      this.buf -= DT;
      const anel = f.neon && !this.chao && this.ar >= .02 ? this._anel() : null;
      if (anel && anel.perto) { this.fora.add(anel.e.i); this.vy = PULO; this.pulos = 1; this.ar = 1; this.buf = 0; this.corta = true; this.moedas++; this.ev.push({ t: 'anel', x: anel.e.x, y: anel.e.y }); }
      else if (anel) { /* o anel está logo ali: o toque espera por ele */ }
      else if (this.chao || this.ar < .09) { this.vy = PULO; this.pulos = 1; this.chao = false; this.ar = 1; this.buf = 0; this.corta = true; this.ev.push({ t: 'pulou', auto: this.sozinho }); }
      else if (this.pulos > 0) { this.vy = PULO2; this.pulos--; this.buf = 0; this.corta = true; this.ev.push({ t: 'pulou', dois: 1 }); }
      if (!this.buf && !this.preso) { this.vy *= .6; this.corta = false; }
    }
    const ya = this.y;
    let noChao = false;
    if (this.gira) { const b = piso(f.alt, this.x), teto = b + ALTO * C - R; this.vy = Math.max(-700, Math.min(700, this.vy + (this.cima ? PUXA : -PUXA) * DT)); this.y += this.vy * DT; const bate = Math.abs(this.vy) > 300; if (this.y <= b + R) { this.y = b + R; noChao = !this.cima; if (this.vy < 0) this.vy = 0; } if (this.y >= teto) { this.y = teto; noChao = this.cima; if (this.vy > 0) this.vy = 0; } if (noChao && !this.chao && bate) this.ev.push({ t: 'pousou' }); }
    else if (this.onda) { const b = piso(f.alt, this.x) + R, t = b + ALTO * C - 2 * R; this.vy = this.preso ? 250 : -250; this.y = Math.max(b, Math.min(t, this.y + this.vy * DT)); }
    else if (this.voo) { this.vy = Math.max(-270, Math.min(290, this.vy + (this.preso ? 1500 : -1250) * DT)); this.y += this.vy * DT; const b = piso(f.alt, this.x); if (this.y < b + R) { this.y = b + R; this.vy = 0; } if (this.y > b + 235) { this.y = b + 235; this.vy = 0; } }
    else { this.vy = Math.max(-980, this.vy - GRAV * DT); this.y += this.vy * DT; }
    if (this.quase !== null && this.x > this.quaseX) { this.raspou = this.quase; this.quase = null; this.moedas++; this.ev.push({ t: 'triz', x: this.x, y: this.y }); }
    const x = this.x;
    const base = piso(f.alt, x), colado = this.chao && this.vy <= 0;   // colado: acompanha ladeira e corda descendo, sem quicar
    if (!this.gira && !this.onda && this.temChao(x) && this.vy <= 0 && this.y < base + R + (colado ? 4 : 0) && this.y > base + R - 14) { this.y = base + R; noChao = true; } this.corda = false;
    const E = f.E; let i = this.de || 0; while (i < E.length && E[i].x < x - 140) i++; this.de = i;
    for (; i < E.length && E[i].x < x + 330; i++) {
      const e = E[i]; if (this.fora.has(e.i)) continue;
      const [ex, ey] = lugar(e, x, this.v), dx = Math.abs(ex - x), dy = this.y - ey, by = this.y - e.h - R;   // by: altura do pé acima do chão dali
      switch (e.t) {
        case '#':
          if (dx > 20 + R - 5) break;
          if (this.vy <= 0 && ya - R >= ey + 20 - 11 && this.y - R <= ey + 20) { this.y = ey + 20 + R; noChao = true; break; }
          if (Math.abs(dy) < 20 + R - 4 && dx < 20 + R - 7) {
            this.fora.add(e.i);
            if (this.vy > 0 && ya + R <= ey - 20 + 12) { this.vy = -60; this.moedas++; this.ev.push({ t: 'quebrou', x: ex, y: ey, moeda: 1 }); }
            else { this.ev.push({ t: 'quebrou', x: ex, y: ey }); this._bate('#'); }
          } break;
        case '-': case 'm': { const top = ey + (e.t === 'm' ? 8 : 20); if (dx <= 20 + 9 && this.vy <= 60 && ya - R >= top - 12 && this.y - R <= top + (noChao ? 0 : 2)) { this.y = top + R; noChao = true; } break; }
        case 'T': {
          if (dx > 20 + R - 6) break; const topo = ey + 20, fundo = ey - 20;
          if (this.vy <= 60 && ya - R >= topo - 12 && this.y - R <= topo) { this.y = topo + R; noChao = true; break; }
          if (this.vy > 0 && this.y + R > fundo && ya + R <= fundo + 10) { this.y = fundo - R; this.vy = -40; this.corta = false; this.ev.push({ t: 'teto', x: ex, y: fundo }); break; }
          if (Math.abs(dy) < 20 + R - 6 && dx < 20 + R - 10) { // errou o degrau: bate uma vez só e sobe na marra, para poder continuar
            let alto = topo; for (let z = 0; z < 6; z++) for (const q of E) if (q.t === 'T' && q.x === e.x && Math.abs(q.y - 20 - alto) < 1) alto = q.y + 20;
            let baixo = fundo; for (let z = 0; z < 6; z++) for (const q of E) if (q.t === 'T' && q.x === e.x && Math.abs(q.y + 20 - baixo) < 1) baixo = q.y - 20;
            this._bate('T'); if (this.morto) return;
            if (baixo - e.h >= 2 * R && f.tuneis.some(q => x > q.x && x < q.x2 && this.y < q.h + q.teto)) { this.y = Math.min(this.y, baixo - R); this.vy = -160; this.corta = false; this.ev.push({ t: 'teto', x: ex, y: baixo }); break; }   // bloco pendurado no túnel: empurra para baixo
            this.y = alto + R; this.vy = 260; this.pulos = 1; this.chao = false; this.ar = 1; this.corta = false; this.ev.push({ t: 'tropecou', x: ex, y: alto }); return this._resto(false);
          }
          break;
        }
        case 'z': case 'y': { const h = corda(e, x) + R; if (dx <= 20 && this.vy <= 0 && (ya >= h - 12 && this.y <= h || colado && this.y >= h && this.y < h + 5)) { this.y = h; noChao = true; this.corda = true; } break; }
        case 'K': if (dx < 24 && by < 130 && this.tiro !== e.i) { this.tiro = e.i; this.y = e.h + 50; this.vy = CANHAO; this.podeAuto = false; this.pulos = 1; this.chao = false; this.ar = 1; this.corta = false; this.ev.push({ t: 'canhao', x: ex, y: e.h + 40 }); return this._resto(false); } break;
        case 'D': if (Math.hypot(dx, dy) < 38) { this.fora.add(e.i); this.ouro |= 1 << e.q; this.moedas += 5; this.ev.push({ t: 'ouro', x: ex, y: ey }); } break;
        case 'M': if (dx < 28 && by < 22 && this.vy <= 0) { this.vy = MOLA; this.pulos = 1; this.chao = false; this.ar = 1; noChao = false; this.corta = false; this.ev.push({ t: 'mola', x: ex }); return this._resto(false); } break;
        case '^': { const q = this.y - R - (ey - 20); if (q < -30) break; if (dx < 11 + R - 5 && q < 24) this._some(e, ex, ey, '^'); else if (dx < 8 && q < 34) this._triz(e, ex, ey); break; }
        case 'v': { const q = ey + 20 - this.y - R; if (dx < 11 + R - 5 && q < 24) this._some(e, ex, ey, 'v'); else if (dx < 8 && q < 34) this._triz(e, ex, ey); break; }
        case 'F': if (dx < 14 + R - 6 && Math.abs(dy) < 15 + R - 5) this._some(e, ex, ey, 'F'); break;
        case 'R': case 'V': case 'P': case 'Q': case 'q': { const q = Math.hypot(dx, dy); if (q < 17 + R - 6) this._some(e, ex, ey, e.t); else if (q < 17 + R + 2) this._triz(e, ex, ey); break; }
        case 'B': if (dx < 17 + R - 4 && Math.abs(dy) < 15 + R - 2) {
          if (this.vy < 0 && this.y > ey + 8) { this.fora.add(e.i); this.vy = 600; this.pulos = 1; this.ar = 1; this.corta = false; this.moedas += 2; noChao = false; this.ev.push({ t: 'pisou', x: ex, y: ey }); return this._resto(false); }
          this._some(e, ex, ey, 'B');
        } break;
        case 'o': if (Math.hypot(dx, dy) < 38) {
          this.fora.add(e.i); this.pegos++; this.seq++; if (this.n < TOPO) this.n++;
          this.ev.push({ t: 'cresceu', x: ex, y: ey, seq: this.seq });
          if (this.seq % 4 === 0 && !this.onda) { this.emb = EMBALO; this.ev.push({ t: 'embalo' }); }
        } break;
        case 'x': if (Math.hypot(dx, dy) < 24) { this.fora.add(e.i); this.ev.push({ t: 'errada', x: ex, y: ey }); this._bate('x'); } break;
        case 'c': if (Math.hypot(dx, dy) < 34) { this.fora.add(e.i); this.moedas++; this.ev.push({ t: 'moeda', x: ex, y: ey }); } break;
        case 'p': if (Math.hypot(dx, dy) < 40) { this.fora.add(e.i); this.pim++; if (this.n < TOPO) this.n++; this.ev.push({ t: 'pimenta', x: ex, y: ey }); } break;
        case 'A': case 'Z': if (x >= ex) { this.fora.add(e.i); this.voo = e.t === 'A'; if (this.voo) this.vy = Math.max(this.vy, 120); else { this.pulos = 1; this.ar = 1; this.corta = false; this.podeAuto = false; } this.ev.push({ t: this.voo ? 'voou' : 'desceu' }); } break;
        case 'I': case 'J': if (x >= ex) { this.fora.add(e.i); this.gira = e.t === 'I'; this.cima = false; this.pulos = 1; this.corta = false; this.podeAuto = false; this.buf = 0; if (!this.gira) this.ar = 1; this.ev.push({ t: this.gira ? 'corredor' : 'saiu' }); } break;
        case 'S': { const q = Math.hypot(dx, dy); if (q < 17 + R - 7) this._some(e, ex, ey, 'S'); else if (q < 17 + R + 1) this._triz(e, ex, ey); break; }
        case 'U': case 'u': if (x >= ex) { this.fora.add(e.i); this.onda = e.t === 'U'; this.buf = 0; this.corta = false; this.podeAuto = false; this.pulos = 1; if (this.onda) { this.chao = false; this.emb = 0; } else { this.ar = 1; this.vy = Math.min(this.vy, 0); } this.ev.push({ t: this.onda ? 'zigue' : 'saiu' }); } break;
        case 'W': if (x >= ex) { this.fora.add(e.i); this.ev.push({ t: 'virou' }); } break;
        case 'G': if (x >= ex) { this.fora.add(e.i); const certo = (this.y - e.h > 84 ? 1 : 0) === e.certo; this.ev.push({ t: 'portao', certo, x: ex }); if (certo) this.moedas += 3; else this._bate('G'); } break;
      }
      if (this.morto) return;
    }
    this._resto(noChao);
  }
  // anel de laranja ao alcance do toque; perto = já dá para usar
  _anel() { const E = this.f.E; for (let i = this.de || 0; i < E.length && E[i].x < this.x + 90; i++) { const e = E[i]; if (e.t !== 'O' || this.fora.has(e.i)) continue; const dx = e.x - this.x, dy = Math.abs(e.y - this.y); if (Math.abs(dx) < 54 && dy < 60) return { e, perto: true }; if (dx > 0 && dx < 54 + this.buf * V && dy < 95) return { e, perto: false }; } return null; }
  // no corredor, o toque puxa a frutinha para o outro lado; só vale com ela encostada (o toque adiantado espera um instante)
  _vira() { if (this.buf <= 0) return; this.buf -= DT; if (!this.chao) return; this.buf = 0; this.cima = !this.cima; this.vy = this.cima ? 130 : -130; this.chao = false; this.ev.push({ t: 'girou', cima: this.cima }); }
  deCabeca(x = this.x) { let n = 0; for (const g of this.f.giros) if (x >= g) n++; return n % 2 === 1; }   // a tela está virada neste ponto?
  _some(e, x, y, por) { if (this.inv > 0) return; if (this.emb > 0) { this.fora.add(e.i); this.moedas++; this.ev.push({ t: 'quebrou', x, y }); return; } this._bate(por); }
  // passou raspando: só vale depois que o perigo ficou para trás sem encostar
  _triz(e, x, y) { if (this.raspou === e.i || this.inv > 0 || this.emb > 0) return; this.quase = e.i; this.quaseX = this.x + 34; }
  _resto(noChao) {
    const f = this.f;
    if (noChao) { if (!this.chao && this.vy < -300) this.ev.push({ t: 'pousou' }); this.vy = 0; this.chao = true; this.ar = 0; this.pulos = 1; } else { if (this.chao) this.chao = false; this.ar += DT; }
    if (this.y < piso(f.alt, this.x) - 110 && f.nivel === 0 && this.n > 0) {   // no Fácil, o tombo gasta uma proteção e a frutinha volta para antes do buraco
      this.n--; this.batidas++; this.seq = 0; this.inv = INV;
      const q = f.chao; let i = Math.floor(this.x / C); while (i > 3 && !(q[i] && q[i - 1] && q[i - 2])) i--;   // o último chão firme antes do buraco
      for (let z = 0; z < 2 && q[i - 3]; z++) i--;
      this.x = (i - 1.5) * C; this.y = piso(f.alt, this.x) + R; this.vy = 0; this.pulos = 1; this.ar = 0; this.buf = 0; this.podeAuto = false; this.corta = false; this.chao = true; this.de = 0; this.tiro = -1; this.ev.push({ t: 'voltou' });
    }
    if (this.y < piso(f.alt, this.x) - 110) { this.morto = true; this.ev.push({ t: 'morreu', por: ' ' }); return; }
    if (!this.passou && this.x >= f.marco) { this.passou = true; this._salva(); }
    const s = f.salvos && f.salvos[this.ns];
    if (s && this.x >= s) { if (this.x > s + 240) this.ns++; else if (this.chao && !this.voo && !this.gira && !this.onda && this.inv <= 0) { this.ns++; this._salva(); } }
    if (this.x >= f.fim) { this.ganhou = true; this.ev.push({ t: 'ganhou' }); }
  }
  _salva() { this.n = Math.max(Math.min(2, this.n0), this.n); const g = {}; for (const c of ['x', 'n', 'ns', 'pegos', 'moedas', 'batidas', 't', 'passou', 'pim', 'ouro', 'y']) g[c] = this[c]; g.fora = [...this.fora]; this.guarda = g; this.ev.push({ t: 'marco' }); }
  estrelas() { return 1 + ((this.f.chefe ? this.pim >= 4 : this.pegos >= Math.ceil(this.f.iguais * .7)) ? 1 : 0) + (this.batidas === 0 ? 1 : 0); }
}
const F = { JATO, NEON, RENEON, PULA_NEON, AVESSO, REAVESSO, PULA_AVESSO, ALTO, V, NIVEIS, REFAZ2, PULA_OURO2, andamento, piso, corda, GRANDES, PULA_OURO, AMBIENTES, C, R, DT, TOPO, EMBALO, MUNDOS, TOTAL, REFAZ, T, fase, lugar, Corrida, cache };
if (typeof module !== 'undefined') module.exports = F; else G.Fuga = F;
})(this);
