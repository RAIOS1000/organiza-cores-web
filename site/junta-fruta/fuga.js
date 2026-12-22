// A Grande Fuga: regras da corrida e as 50 fases. Sem nada de tela aqui, para o jogador automático conferir.
// Tudo o que se mexe depende só de quanto a frutinha já andou: a fase é sempre igual e dá para aprender.
(function (G) {
'use strict';
const C = 40, R = 15, GRAV = 2300, PULO = 760, PULO2 = 660, MOLA = 1010, DT = 1 / 120, INV = 1.1, EMBALO = 3.5, TOPO = 10;
// A corrida anda sempre 240 por segundo de música: 1 casa = 1/16, 4 casas = 1 tempo, e o pulo cheio dura 1 tempo.
// O que deixa a fase mais rápida é o andamento (ritmo), que acelera a música e a corrida juntas.
const V = 240;

/* Trechos, de cima para baixo; a última linha é o chão ("=" chão, " " buraco).
   # caixote   - tábua (só por cima)   ^ espinho   o fruta igual   x fruta diferente   c moeda   M mola
   B bicho (dá para pisar)   R rolando   P pula do buraco   F cai do alto   V sobe e desce   m tábua que se mexe   G portão */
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
const MUNDOS = [
  { id: 'feira', nome: 'Feira', v: [.96, 1.06], n: [9, 16], novos: [['igual1', 'caixa1'], ['buraco1', 'espinho1'], ['escolha1', 'buraco2'], ['portao1', 'caixa2'], ['mola1'], ['bicho1', 'escolha2'], ['tabua1', 'espinho2'], ['salto2', 'mola2'], ['ritmo1', 'bicho2'], []],
    fases: ['Fora do caixote', 'Olha o buraco', 'Igual ou diferente', 'O portão pergunta', 'Toldo que pula', 'Espremedor à solta', 'Corredor das bancas', 'Salto duplo', 'Hora do movimento', 'O Liquidificador'] },
  { id: 'praia', nome: 'Praia', v: [1.04, 1.14], n: [12, 18], novos: [['coco1'], ['ilhas1'], ['cobre1'], ['coco2'], ['ponte1', 'voo1'], ['ritmo2', 'passo1'], ['decide1'], ['portao2', 'voo2'], ['misto1'], []],
    fases: ['Coco na cabeça', 'Pranchas', 'Embaixo do quiosque', 'Chuva de coco', 'Asa-delta', 'Areia quente', 'Decida logo', 'Placa enganosa', 'Domingo de sol', 'Vitamina de praia'] },
  { id: 'olinda', nome: 'Olinda', v: [1.12, 1.24], n: [13, 19], novos: [['escada1'], ['pipa1'], ['tunel1'], ['escada2'], ['pipa2'], ['voo3'], ['misto2'], ['passo2'], ['rapido1'], []],
    fases: ['Ladeira acima', 'Pipa no caminho', 'Beco estreito', 'De telhado em telhado', 'Duas pipas', 'Voo de sombrinha', 'Janelas abertas', 'Ladeira abaixo', 'Bloco na rua', 'O Liquidificador volta'] },
  { id: 'amazonia', nome: 'Amazônia', v: [1.16, 1.3], n: [14, 20], novos: [['piranha1'], ['bote1'], ['voo4'], ['piranha2'], ['bote2'], ['passo3'], [], [], [], []],
    fases: ['Boca do rio', 'Vitória-régia', 'Carona da arara', 'Cardume', 'Travessia', 'Igarapé', 'Cheia do rio', 'Banzeiro', 'Encontro das águas', 'Tempestade no copo'] },
  { id: 'saojoao', nome: 'São João', v: [1.24, 1.42], n: [15, 22], novos: [['rola1'], ['misto3'], ['rola2'], ['voo5'], ['passo4'], ['sobe1'], [], [], [], []],
    fases: ['Barril ladeira abaixo', 'Pula a fogueira', 'Quadrilha', 'Chapéu voador', 'Balancê', 'Olha a chuva', 'É mentira', 'Caminho da roça', 'Grande roda', 'Tirar da tomada'] },
];
const TOTAL = 50;
function dado(s) { return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

const cache = {};
function fase(k) {
  if (cache[k]) return cache[k];
  if (typeof k === 'string') return cache[k] = doDia(k);
  const w = Math.floor(k / 10), p = k % 10, M = MUNDOS[w], u = dado(k * 7919 + 17 + (REFAZ[k] || 0) * 101);
  const ritmo = +(M.v[0] + (M.v[1] - M.v[0]) * p / 9).toFixed(3), n = Math.round(M.n[0] + (M.n[1] - M.n[0]) * p / 9) - (p === 9 ? 5 : 0);
  const velhos = [], novos = M.novos[p];
  for (let i = 0; i < w; i++) for (const l of MUNDOS[i].novos) velhos.push(...l);
  const desteMundo = []; for (let i = 0; i < p; i++) desteMundo.push(...M.novos[i]);
  const lista = []; let ant = '';
  const tira = l => l[Math.floor(u() * l.length)];
  // Cada fase é montada como uma canção: frases A B A C. O que volta é o que a pessoa aprende.
  const sorte = evita => { let c, g = 0; do { const a = u(); c = novos.length && a < .22 ? tira(novos) : desteMundo.length && a < .66 ? tira(desteMundo) : velhos.length ? tira(w > 1 ? velhos.slice(6) : velhos.slice(2)) : tira(desteMundo.length ? desteMundo : novos); } while ((evita.includes(c) || (c.startsWith('voo') && lista.includes(c))) && ++g < 25); return c; };
  while (lista.length < n) {
    const q = lista.length / 4, A = novos[q] && !novos[q].startsWith('voo') ? novos[q] : sorte([ant]), b = novos.find(x => !lista.includes(x) && x !== A) || sorte([A]), c = sorte([A, b]);
    lista.push(...(A.startsWith('voo') ? [A, b, c] : [A, b, A, c])); ant = c; if (lista.length % 4) while (lista.length % 4) lista.push(sorte([lista[lista.length - 1]]));
  }
  lista.length = n;
  if (p === 9) { const q = Math.floor(n / 5); for (let i = 4; i >= 0; i--) lista.splice(i * q + 2, 0, 'pimenta'); for (let i = 3; i < lista.length; i += 6) lista.splice(i, 0, 'gelo1'); }
  return cache[k] = Object.assign(monta(lista, w, u, 0), { k, w, p, v: V, ritmo, ritmo2: +(ritmo * 1.07).toFixed(3), chefe: p === 9, nome: M.fases[p] });
}
// Corrida do Dia: o mesmo percurso para todo mundo, cada vez mais rápido e misturado, sem ponto salvo.
function doDia(chave) {
  let s = 7; for (const c of chave) s = Math.imul(s ^ c.charCodeAt(0), 16777619) >>> 0;
  const u = dado(s), w = Math.floor(u() * 5), todos = MUNDOS.flatMap(M => M.novos.flat()), lista = []; let ant = '';
  for (let i = 0; i < 64; i++) { let c; const max = Math.min(todos.length, 12 + Math.floor(i * .9)); do c = todos[Math.floor(u() * max)]; while (c === ant); lista.push(c); ant = c; }
  return Object.assign(monta(lista, w, u, 1), { k: chave, w, p: 0, v: V, ritmo: 1, ritmo2: 1.5, dia: true, chefe: false, nome: 'Corrida do Dia' });
}
// Onde fica o meio do primeiro perigo do trecho: ele cai no contratempo, para o pulo sair na batida.
function centro(nome) {
  const L = T[nome]; let a = 1e9, g = 1;
  L.forEach((l, r) => { const chaoL = r === L.length - 1, i = chaoL ? l.indexOf(' ') : l.search(/[^ c\-m]/); if (i < 0 || i >= a) return; a = i; g = 1; while (l[i + g] === l[i]) g++; });
  return a > 1e8 ? 2 : a + Math.min(g, 4) / 2;
}
function monta(lista, w, u, semMarco) {
  const n = lista.length;
  const chao = [], E = [], plano = q => { for (let i = 0; i < q; i++) chao.push(1); }, ate = m => plano((m - chao.length % m) % m); let marco = 0;
  plano(12);
  lista.forEach((nome, i) => {
    if (!semMarco && i === Math.ceil(n / 2)) { plano(2); ate(16); marco = chao.length * C; plano(8); }
    else if (i && i % 4 === 0) plano(3);
    plano(((Math.floor(2 - centro(nome) - chao.length) % 4) + 4) % 4);
    const L = T[nome], x0 = chao.length, alt = L.length - 2;
    for (const ch of L[L.length - 1]) chao.push(ch === '=' ? 1 : 0);
    for (let r = 0; r <= alt; r++) for (let i2 = 0; i2 < L[r].length; i2++) {
      const ch = L[r][i2]; if (ch === ' ') continue;
      const lin = alt - r, e = { t: ch, x: (x0 + i2) * C + C / 2, y: lin * C + C / 2 };
      if (ch === 'V') e.f = u() < .5 ? 1 : -1;
      if (ch === 'x') e.d = 1 + Math.floor(u() * 3);
      if (ch === 'G') { const a = Math.floor(u() * 9), dif = w < 1 ? 3 : w < 3 ? 2 : 1; let b = a + (u() < .5 ? -1 : 1) * (dif + Math.floor(u() * 2)); if (b < 0) b = a + dif; if (b > TOPO) b = a - dif; e.cima = a; e.baixo = b; e.maior = u() < .5; e.certo = (a > b) === e.maior ? 1 : 0; }
      E.push(e);
    }
    plano(w < 1 ? 2 : 1);
  });
  plano(6); ate(16); const fim = chao.length * C; plano(20);
  E.sort((a, b) => a.x - b.x); E.forEach((e, i) => { e.i = i; });
  return { chao, E, marco: marco || 1e9, fim, iguais: E.filter(e => e.t === 'o').length, lista };
}
const REFAZ = {};                             // fases que precisaram de outro sorteio (conferido pelo jogador automático)

function lugar(e, px, v) {                    // onde está o que se mexe quando a frutinha está em px
  const d = e.x - px;
  switch (e.t) {
    case 'B': return [e.x + Math.max(-60, Math.min(560, d)) * 55 / v, 17];
    case 'R': return [e.x + Math.max(-60, Math.min(560, d)) * 170 / v, 18];
    case 'P': return [e.x, -45 + 175 * Math.abs(Math.sin(Math.PI * d / 330))];
    case 'V': return [e.x, 66 + 56 * Math.sin(e.f * Math.PI / 2 + d / v * 3.1)];
    case 'F': { const q = Math.max(0, (190 - d) / v); return [e.x, Math.max(16, 250 - 1500 * q * q)]; }
    case 'm': return [e.x, 40 + 26 * Math.sin(d / v * 2.6 + .6)];
  }
  return [e.x, e.y];
}

const andamento = (f, x) => f.dia ? f.ritmo + (f.ritmo2 - f.ritmo) * Math.min(1, x / f.fim) : x < f.marco ? f.ritmo : f.ritmo2;
class Corrida {
  constructor(k) { this.f = fase(k); this.ev = []; this.tentativas = 1; this.guarda = null; this.zera(); }
  zera() { Object.assign(this, { x: 60, y: R, vy: 0, chao: true, ar: 0, pulos: 1, preso: false, buf: 0, n: this.f.dia ? 3 : 1, inv: 0, emb: 0, seq: 0, voo: false, pim: 0, v: this.f.v, fora: new Set(), pegos: 0, moedas: 0, batidas: 0, t: 0, passou: false, morto: false, ganhou: false, raspou: -1, quase: null, de: 0 }); }
  deNovo() {                                  // volta do marco, ou do começo
    this.tentativas++; const g = this.guarda; this.zera();
    if (g) { Object.assign(this, g, { fora: new Set(g.fora) }); this.batidas = g.batidas; this.inv = .8; }
  }
  copia() { const c = Object.create(Corrida.prototype); Object.assign(c, this); c.fora = new Set(this.fora); c.ev = []; return c; }
  temChao(x) { return !!(this.f.chao[Math.floor((x - 9) / C)] || this.f.chao[Math.floor((x + 9) / C)]); }
  aperta() { this.buf = .12; this.preso = true; }
  larga() { this.preso = false; if (this.vy > 0 && this.corta) { this.vy *= .45; this.corta = false; } }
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
    if (this.voo) this.buf = 0;
    if (this.buf > 0) {
      this.buf -= DT;
      if (this.chao || this.ar < .09) { this.vy = PULO; this.pulos = 1; this.chao = false; this.ar = 1; this.buf = 0; this.corta = true; this.ev.push({ t: 'pulou' }); }
      else if (this.pulos > 0) { this.vy = PULO2; this.pulos--; this.buf = 0; this.corta = true; this.ev.push({ t: 'pulou', dois: 1 }); }
      if (!this.buf && !this.preso) { this.vy *= .6; this.corta = false; }
    }
    const ya = this.y;
    if (this.voo) { this.vy = Math.max(-270, Math.min(290, this.vy + (this.preso ? 1500 : -1250) * DT)); this.y += this.vy * DT; if (this.y < R) { this.y = R; this.vy = 0; } if (this.y > 235) { this.y = 235; this.vy = 0; } }
    else { this.vy = Math.max(-980, this.vy - GRAV * DT); this.y += this.vy * DT; }
    if (this.quase !== null && this.x > this.quaseX) { this.raspou = this.quase; this.quase = null; this.moedas++; this.ev.push({ t: 'triz', x: this.x, y: this.y }); }
    let piso = false; const x = this.x;
    if (this.temChao(x) && this.y < R && this.y > R - 14 && this.vy <= 0) { this.y = R; piso = true; }
    const E = f.E; let i = this.de || 0; while (i < E.length && E[i].x < x - 140) i++; this.de = i;
    for (; i < E.length && E[i].x < x + 330; i++) {
      const e = E[i]; if (this.fora.has(e.i)) continue;
      const [ex, ey] = lugar(e, x, this.v), dx = Math.abs(ex - x), dy = this.y - ey;
      switch (e.t) {
        case '#':
          if (dx > 20 + R - 5) break;
          if (this.vy <= 0 && ya - R >= ey + 20 - 11 && this.y - R <= ey + 20) { this.y = ey + 20 + R; piso = true; break; }
          if (Math.abs(dy) < 20 + R - 4 && dx < 20 + R - 7) {
            this.fora.add(e.i);
            if (this.vy > 0 && ya + R <= ey - 20 + 12) { this.vy = -60; this.moedas++; this.ev.push({ t: 'quebrou', x: ex, y: ey, moeda: 1 }); }
            else { this.ev.push({ t: 'quebrou', x: ex, y: ey }); this._bate('#'); }
          } break;
        case '-': case 'm': { const top = ey + (e.t === 'm' ? 8 : 20); if (dx <= 20 + 9 && this.vy <= 60 && ya - R >= top - 12 && this.y - R <= top + (piso ? 0 : 2)) { this.y = top + R; piso = true; } break; }
        case 'M': if (dx < 28 && this.y - R < 22 && this.vy <= 0) { this.vy = MOLA; this.pulos = 1; this.chao = false; this.ar = 1; piso = false; this.corta = false; this.ev.push({ t: 'mola', x: ex }); return this._resto(false); } break;
        case '^': if (dx < 11 + R - 5 && this.y - R < 24) this._some(e, ex, ey, '^'); else if (dx < 8 && this.y - R < 34) this._triz(e, ex, ey); break;
        case 'F': if (dx < 14 + R - 6 && Math.abs(dy) < 15 + R - 5) this._some(e, ex, ey, 'F'); break;
        case 'R': case 'V': case 'P': { const q = Math.hypot(dx, dy); if (q < 17 + R - 6) this._some(e, ex, ey, e.t); else if (q < 17 + R + 2) this._triz(e, ex, ey); break; }
        case 'B': if (dx < 17 + R - 4 && Math.abs(dy) < 15 + R - 2) {
          if (this.vy < 0 && this.y > ey + 8) { this.fora.add(e.i); this.vy = 600; this.pulos = 1; this.ar = 1; this.corta = false; this.moedas += 2; piso = false; this.ev.push({ t: 'pisou', x: ex, y: ey }); return this._resto(false); }
          this._some(e, ex, ey, 'B');
        } break;
        case 'o': if (Math.hypot(dx, dy) < 38) {
          this.fora.add(e.i); this.pegos++; this.seq++; if (this.n < TOPO) this.n++;
          this.ev.push({ t: 'cresceu', x: ex, y: ey, seq: this.seq });
          if (this.seq % 4 === 0) { this.emb = EMBALO; this.ev.push({ t: 'embalo' }); }
        } break;
        case 'x': if (Math.hypot(dx, dy) < 24) { this.fora.add(e.i); this.ev.push({ t: 'errada', x: ex, y: ey }); this._bate('x'); } break;
        case 'c': if (Math.hypot(dx, dy) < 34) { this.fora.add(e.i); this.moedas++; this.ev.push({ t: 'moeda', x: ex, y: ey }); } break;
        case 'p': if (Math.hypot(dx, dy) < 40) { this.fora.add(e.i); this.pim++; if (this.n < TOPO) this.n++; this.ev.push({ t: 'pimenta', x: ex, y: ey }); } break;
        case 'A': case 'Z': if (x >= ex) { this.fora.add(e.i); this.voo = e.t === 'A'; if (this.voo) this.vy = Math.max(this.vy, 120); else { this.pulos = 1; this.ar = 1; this.corta = false; } this.ev.push({ t: this.voo ? 'voou' : 'desceu' }); } break;
        case 'G': if (x >= ex) { this.fora.add(e.i); const certo = (this.y > 84 ? 1 : 0) === e.certo; this.ev.push({ t: 'portao', certo, x: ex }); if (certo) this.moedas += 3; else this._bate('G'); } break;
      }
      if (this.morto) return;
    }
    this._resto(piso);
  }
  _some(e, x, y, por) { if (this.inv > 0) return; if (this.emb > 0) { this.fora.add(e.i); this.moedas++; this.ev.push({ t: 'quebrou', x, y }); return; } this._bate(por); }
  // passou raspando: só vale depois que o perigo ficou para trás sem encostar
  _triz(e, x, y) { if (this.raspou === e.i || this.inv > 0 || this.emb > 0) return; this.quase = e.i; this.quaseX = this.x + 34; }
  _resto(piso) {
    const f = this.f;
    if (piso) { if (!this.chao && this.vy < -300) this.ev.push({ t: 'pousou' }); this.vy = 0; this.chao = true; this.ar = 0; this.pulos = 1; } else { if (this.chao) this.chao = false; this.ar += DT; }
    if (this.y < -110) { this.morto = true; this.ev.push({ t: 'morreu', por: ' ' }); return; }
    if (!this.passou && this.x >= f.marco) { this.passou = true; this.n = Math.max(1, this.n); const g = {}; for (const c of ['x', 'n', 'pegos', 'moedas', 'batidas', 't', 'passou', 'pim']) g[c] = this[c]; g.fora = [...this.fora]; this.guarda = g; this.ev.push({ t: 'marco' }); }
    if (this.x >= f.fim) { this.ganhou = true; this.ev.push({ t: 'ganhou' }); }
  }
  estrelas() { return 1 + ((this.f.chefe ? this.pim >= 4 : this.pegos >= Math.ceil(this.f.iguais * .7)) ? 1 : 0) + (this.batidas === 0 ? 1 : 0); }
}
const F = { V, andamento, C, R, DT, TOPO, EMBALO, MUNDOS, TOTAL, REFAZ, T, fase, lugar, Corrida, cache };
if (typeof module !== 'undefined') module.exports = F; else G.Fuga = F;
})(this);
