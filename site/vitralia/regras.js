// Vitrália: regras puras do jogo, sem tela. Também roda no Node (ferramentas/testa-vitralia.cjs).
(function (G) {
'use strict';
const L = 8, A = 15, TOPO = 2;           // 8 colunas, 15 linhas (as 2 de cima ficam no arco da janela)
const PEDRA = 6, GROSSO = 10;            // 1 a 5 = cores; 6 = pedra; 11 a 15 = vidro grosso (precisa de dois golpes)
const FOLGA = 4;                         // peças sem quebrar que o embalo aguenta
const LUZ_CHEIA = 45;                    // vidros quebrados para encher o prisma
// Conjunto próprio de peças: de 2 a 5 vidros.
const FORMAS = {
  par: [[0, 0], [1, 0]],
  trio: [[0, 0], [1, 0], [2, 0]],
  canto: [[0, 0], [0, 1], [1, 1]],
  quadro: [[0, 0], [1, 0], [0, 1], [1, 1]],
  asa: [[0, 0], [1, 0], [2, 0], [1, 1]],
  gancho: [[0, 0], [0, 1], [1, 1], [2, 1]],
  anzol: [[2, 0], [0, 1], [1, 1], [2, 1]],
  raio: [[0, 0], [1, 0], [1, 1], [2, 1]],
  onda: [[1, 0], [2, 0], [0, 1], [1, 1]],
  taca: [[0, 0], [2, 0], [0, 1], [1, 1], [2, 1]],
  bota: [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2]],
};
const SACO = ['par', 'trio', 'trio', 'canto', 'canto', 'quadro', 'asa', 'gancho', 'anzol', 'raio', 'onda'];
const SACO2 = SACO.concat(['taca', 'bota']);
function gira(cs) { const m = Math.max(...cs.map(c => c[1])); return cs.map(([x, y]) => [m - y, x]); }
const GIROS = {}; for (const k in FORMAS) { GIROS[k] = [FORMAS[k]]; for (let i = 0; i < 3; i++) GIROS[k].push(gira(GIROS[k][i])); }
GIROS.prisma = [0, 0, 0, 0].map(() => [[0, 0]]);

function sorteio(s) { let a = s >>> 0; const f = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; f.estado = () => a >>> 0; return f; }
function embaralha(v, r) { v = v.slice(); for (let i = v.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [v[i], v[j]] = [v[j], v[i]]; } return v; }
const cor = v => v > GROSSO ? 0 : v < PEDRA ? v : 0;   // só vidro comum tem cor que funde

class Partida {
  // op: cores, semente, sobe (nova linha a cada N peças), mapa (linhas de texto, de baixo para cima no fim), fila (peças iniciais fixas), calma
  constructor(op) {
    this.op = Object.assign({ cores: 3, semente: 1, sobe: 0, mapa: [], calma: false, grandes: false }, op);
    this.r = sorteio(this.op.semente); this.rs = sorteio(this.op.semente ^ 0x5bd1e995);
    this.g = Array.from({ length: A }, () => new Array(L).fill(0));
    const m = this.op.mapa; m.forEach((t, i) => { [...t].forEach((ch, x) => { this.g[A - m.length + i][x] = le(ch); }); });
    this.assenta([]);
    this.saco = []; this.sacoC = []; this.fila = (this.op.fila || []).map(([f, c]) => ({ f, c }));
    this.luz = 0; this.prismas = this.op.prismas || 0; this.pontos = 0; this.pecas = 0; this.quebrados = 0; this.porCor = [0, 0, 0, 0, 0, 0]; this.pedras = 0;
    this.linhas = 0; this.maiorPlaca = 0; this.maiorCascata = 0; this.cascatas = 0; this.embalo = 0; this.maiorEmbalo = 0; this.folga = 0; this.fim = false; this.trocou = false; this.cairam = 0;
    this.prox = this.tira(); this.nova();
  }
  tira() {
    if (this.fila.length) return this.fila.shift();
    if (!this.saco.length) this.saco = embaralha(this.op.grandes ? SACO2 : SACO, this.r);
    if (!this.sacoC.length) { const v = []; for (let i = 1; i <= this.op.cores; i++) v.push(i, i); this.sacoC = embaralha(v, this.r); }
    return { f: this.saco.pop(), c: this.sacoC.pop() };
  }
  poe(p) {
    const cs = GIROS[p.f][0], larg = Math.max(...cs.map(c => c[0])) + 1, alt = Math.max(...cs.map(c => c[1])) + 1;
    this.at = { f: p.f, c: p.c, r: 0, x: Math.floor((L - larg) / 2), y: Math.max(0, TOPO - alt) };
    while (this.bate(this.at) && this.at.y > 0) this.at.y--;
    if (this.bate(this.at)) { this.at = null; this.fim = true; return false; }
    return true;
  }
  nova() { const p = this.prox; this.prox = this.tira(); this.trocou = false; return this.poe(p); }
  celulas(p) { p = p || this.at; return GIROS[p.f][p.r].map(([x, y]) => [x + p.x, y + p.y]); }
  bate(p) { return this.celulas(p).some(([x, y]) => x < 0 || x >= L || y >= A || (y >= 0 && this.g[y][x])); }
  move(dx) { if (!this.at) return false; const n = { ...this.at, x: this.at.x + dx }; if (this.bate(n)) return false; this.at = n; return true; }
  gira(s) {
    if (!this.at || this.at.f === 'prisma' || this.at.f === 'quadro') return false;
    const n = { ...this.at, r: (this.at.r + (s || 1) + 4) % 4 };
    for (const [dx, dy] of [[0, 0], [-1, 0], [1, 0], [0, -1], [-1, -1], [1, -1], [-2, 0], [2, 0]]) {
      const t = { ...n, x: n.x + dx, y: n.y + dy }; if (t.y >= 0 && !this.bate(t)) { this.at = t; return true; }
    }
    return false;
  }
  desce() { if (!this.at) return false; const n = { ...this.at, y: this.at.y + 1 }; if (this.bate(n)) return false; this.at = n; return true; }
  pouso() { const n = { ...this.at }; while (!this.bate({ ...n, y: n.y + 1 })) n.y++; return n; }
  troca() { if (!this.at || this.trocou || this.at.f === 'prisma') return false; const a = { f: this.at.f, c: this.at.c }, b = this.prox; const y = this.at; if (!this.poe(b)) { this.fim = false; this.at = y; return false; } this.prox = a; this.trocou = true; return true; }
  usaPrisma() {
    if (!this.at || !this.prismas || this.at.f === 'prisma') return false;
    this.guardada = { f: this.at.f, c: this.at.c }; const v = this.at;
    if (!this.poe({ f: 'prisma', c: 0 })) { this.fim = false; this.at = v; return false; }
    this.prismas--; return true;
  }
  // O que o prisma vai quebrar se cair onde está.
  alvoPrisma() {
    const p = this.pouso(), v = p.y + 1 < A ? this.g[p.y + 1][p.x] : (this.g[p.y][p.x - 1] || this.g[p.y][p.x + 1] || 0);
    if (!v) return []; const igual = w => v === PEDRA ? w === PEDRA : w && w !== PEDRA && w % GROSSO === v % GROSSO;
    const s = []; for (let y = 0; y < A; y++) for (let x = 0; x < L; x++) if (igual(this.g[y][x])) s.push([x, y]);
    return s;
  }
  // Fixa a peça e devolve a história do que aconteceu, passo a passo, para a tela animar.
  fixa() {
    const passos = [], p = this.at; let k = 0; this.pecas++;
    if (p.f === 'prisma') {
      const al = this.alvoPrisma(); this.at = p;
      const q = this.quebra(al); k = 1; const pts = q.saiu.length * 10; this.pontos += pts; this.conta(q);
      passos.push({ t: 'prisma', em: [p.x, p.y], ...q, pts, k: 1 });
      this.assenta(passos); this.pecas--;
    } else {
      this.celulas(p).forEach(([x, y]) => { if (y >= 0) this.g[y][x] = p.c; });
      passos.push({ t: 'fixa', cs: this.celulas(p), c: p.c });
    }
    this.at = null; k = this.rodaLinhas(passos, k);
    if (p.f !== 'prisma' && !k && this.embalo && --this.folga < 0) { this.embalo = 0; this.folga = 0; passos.push({ t: 'esfriou' }); }
    if (this.op.sobe && p.f !== 'prisma' && this.pecas % this.op.sobe === 0) { this.sobeLinha(passos); this.rodaLinhas(passos, 0); }
    while (this.luz >= LUZ_CHEIA) { if (this.prismas >= 3) { this.luz = LUZ_CHEIA; break; } this.luz -= LUZ_CHEIA; this.prismas++; passos.push({ t: 'ganhaPrisma' }); }
    if (passos.some(x => x.saiu && x.saiu.length) && this.g.every(l => l.every(v => !v))) { this.pontos += 500; passos.push({ t: 'limpa', pts: 500 }); }
    if (this.fora()) {
      if (this.op.calma) { const s = []; for (let y = A - 7; y < A; y++) for (let x = 0; x < L; x++) if (this.g[y][x]) { s.push([x, y, this.g[y][x]]); this.g[y][x] = 0; } passos.push({ t: 'alivio', saiu: s, trinca: [] }); this.assenta(passos); this.rodaLinhas(passos, 0); while (this.fora()) this.g.unshift(new Array(L).fill(0)), this.g.pop(); }
      else { this.fim = true; }
    }
    if (!this.fim) { if (this.guardada) { const g = this.guardada; this.guardada = null; this.poe(g); } else this.nova(); }
    return passos;
  }
  fora() { return this.g[0].some(v => v) || this.g[1].some(v => v); }
  rodaLinhas(passos, k) {
    for (let guarda = 0; guarda < 60; guarda++) {
      const ls = []; for (let y = 0; y < A; y++) if (this.g[y].every(v => v)) ls.push(y);
      if (!ls.length) break;
      k++; if (k > 1) this.cascatas++; const pl = this.placas(), alvo = new Set(); let maior = 0, base = 0;
      this.embalo++; this.folga = FOLGA; this.maiorEmbalo = Math.max(this.maiorEmbalo, this.embalo);
      ls.forEach(y => { for (let x = 0; x < L; x++) { const id = pl.de[y][x]; if (!alvo.has(id)) { alvo.add(id); if (pl.lista[id].cor) maior = Math.max(maior, pl.lista[id].cs.length); } } });
      const cs = []; alvo.forEach(id => { const c = pl.lista[id].cs; cs.push(...c); base += c.length * c.length; });
      const q = this.quebra(cs), mult = Math.min(5, 1 + (this.embalo - 1) * .5), pts = Math.round((q.saiu.length * 5 + base * 2) * ls.length * mult);
      this.pontos += pts; this.linhas += ls.length; this.maiorPlaca = Math.max(this.maiorPlaca, maior); this.maiorCascata = Math.max(this.maiorCascata, k); this.conta(q);
      passos.push({ t: 'quebra', linhas: ls, ...q, pts, k, maior, embalo: this.embalo, mult }); this.assenta(passos);
    }
    return k;
  }
  conta(q) { q.saiu.forEach(([, , v]) => { this.quebrados++; if (v === PEDRA) this.pedras++; else this.porCor[v]++; }); this.luz += q.saiu.length; }
  quebra(cs) {
    const saiu = [], trinca = [];
    cs.forEach(([x, y]) => { const v = this.g[y][x]; if (v > GROSSO) { this.g[y][x] = v - GROSSO; trinca.push([x, y, v]); } else { this.g[y][x] = 0; saiu.push([x, y, v]); } });
    return { saiu, trinca };
  }
  // Placas: vidros vizinhos da mesma cor são uma peça só. Pedra e vidro grosso ficam sozinhos.
  placas() {
    const de = this.g.map(l => l.map(() => -1)), lista = [];
    for (let y = 0; y < A; y++) for (let x = 0; x < L; x++) {
      const v = this.g[y][x]; if (!v || de[y][x] >= 0) continue;
      const id = lista.length, cs = [], c = cor(v); de[y][x] = id; const f = [[x, y]];
      while (f.length) { const [a, b] = f.pop(); cs.push([a, b]); if (!c) continue;
        for (const [i, j] of [[a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]]) if (i >= 0 && i < L && j >= 0 && j < A && de[j][i] < 0 && this.g[j][i] === v) { de[j][i] = id; f.push([i, j]); } }
      lista.push({ v, cor: c, cs });
    }
    return { de, lista };
  }
  // Cada placa cai inteira até apoiar no chão ou em outra placa apoiada.
  assenta(passos) {
    const { lista } = this.placas(), q = lista.map(() => 0); let mexeu = false;
    for (;;) {
      const m = this.g.map(l => l.map(() => -1)); lista.forEach((p, i) => p.cs.forEach(([x, y]) => { m[y + q[i]][x] = i; }));
      const ok = lista.map(() => false), em = lista.map(() => new Set()), f = [];
      lista.forEach((p, i) => p.cs.forEach(([x, y]) => { const b = y + q[i] + 1; if (b >= A) { if (!ok[i]) { ok[i] = true; f.push(i); } } else if (m[b][x] >= 0 && m[b][x] !== i) em[m[b][x]].add(i); }));
      while (f.length) { const i = f.pop(); em[i].forEach(j => { if (!ok[j]) { ok[j] = true; f.push(j); } }); }
      let n = 0; ok.forEach((o, i) => { if (!o) { q[i]++; n++; } }); if (!n) break; mexeu = true;
    }
    if (!mexeu) return; this.g = this.g.map(l => l.map(() => 0));
    lista.forEach((p, i) => p.cs.forEach(([x, y]) => { this.g[y + q[i]][x] = p.v; }));
    passos.push({ t: 'cai', placas: lista.map((p, i) => ({ v: p.v, cs: p.cs, d: q[i] })) });
  }
  sobeLinha(passos) {
    const b = Math.floor(this.rs() * L), l = []; let c = 1 + Math.floor(this.rs() * this.op.cores);
    for (let x = 0; x < L; x++) { if (x && this.rs() < .45) c = 1 + Math.floor(this.rs() * this.op.cores); l.push(x === b ? 0 : c); }
    const perdeu = this.g[0].some(v => v); this.g.shift(); this.g.push(l); if (perdeu) this.fim = true; passos.push({ t: 'sobe', linha: l }); this.assenta(passos);
  }
  // Fotografia da partida, para continuar depois.
  foto() { const o = {}; for (const k in this) if (k !== 'r' && k !== 'rs') o[k] = this[k]; o.s1 = this.r.estado(); o.s2 = this.rs.estado(); return JSON.stringify(o); }
  static revela(t) { const o = JSON.parse(t), p = Object.create(Partida.prototype); if (!Array.isArray(o.g) || o.g.length !== A || o.g.some(l => l.length !== L) || !o.at || !GIROS[o.at.f] || !o.prox) throw Error('foto estragada'); Object.assign(p, o); p.r = sorteio(o.s1); p.rs = sorteio(o.s2); return p; }
  altura() { for (let y = 0; y < A; y++) if (this.g[y].some(v => v)) return A - y; return 0; }
  copia() { const o = Object.create(Partida.prototype); Object.assign(o, this); o.g = this.g.map(l => l.slice()); o.porCor = this.porCor.slice(); o.saco = this.saco.slice(); o.sacoC = this.sacoC.slice(); o.fila = this.fila.slice(); o.at = this.at && { ...this.at }; const e = o; o.r = () => .5; o.rs = () => .5; return e; }
}
const LETRAS = { r: 1, a: 2, m: 3, v: 4, x: 5, '#': PEDRA }; // rubi, azul, âmbar, verde, violeta
function le(ch) { const b = LETRAS[ch.toLowerCase()] || 0; return b && b < PEDRA && ch !== ch.toLowerCase() ? b + GROSSO : b; }

// Metas: vidro (quebrar N), cor (N de uma cor), placa (uma placa com N vidros), embalo (N quebras sem deixar esfriar), pedra (todas), linha (N linhas)
const F = [];
const fase = (meta, n, o) => F.push(Object.assign({ meta, n, cores: 3, vel: 900 }, o));
// Mundo 1: ipê ao amanhecer. Ensina tudo.
fase('linha', 2, { vel: 1300, fila: [['trio', 3], ['par', 2], ['canto', 1], ['quadro', 3]], mapa: ['rrr...aa'], dica: 'mover' });
fase('vidro', 50, { vel: 1200, fila: [['trio', 2], ['quadro', 1], ['canto', 3]], mapa: ['rrr...mm', 'rrrr.mmm', 'rrrr.mmm', 'rrr...mm'], dica: 'placa' });
fase('vidro', 45, { vel: 1100, dica: 'girar' });
fase('cor', 18, { c: 1, vel: 1050 });
fase('embalo', 3, { vel: 1000, fila: [['trio', 1], ['par', 2], ['trio', 3]], mapa: ['mm.mm.aa', 'r.aaa.mm', '.mmrr.aa'], dica: 'embalo' });
fase('pedra', 4, { vel: 1000, mapa: ['#......#', 'mm#..#aa'], dica: 'pedra' });
fase('vidro', 70, { vel: 950, prismas: 1, dica: 'prisma' });
fase('placa', 12, { vel: 900, chefe: 1 });
// Mundo 2: a baleia. Quatro cores.
fase('vidro', 70, { cores: 4, vel: 950 });
fase('cor', 22, { cores: 4, c: 2, vel: 900 });
fase('linha', 10, { cores: 4, vel: 850, mapa: ['aa.vv.rr', 'a.vv.rr.'] });
fase('pedra', 6, { cores: 4, vel: 850, mapa: ['#..a...#', 'a#.vv.#m', '#aa.rr.#', 'vv#.m#aa'] });
fase('embalo', 3, { cores: 3, vel: 900 });
fase('vidro', 80, { cores: 4, vel: 850, sobe: 9, dica: 'mare' });
fase('placa', 11, { cores: 4, vel: 850 });
fase('vidro', 120, { cores: 4, vel: 800, sobe: 8, chefe: 1 });
// Mundo 3: a arara. Vidro grosso e peças de cinco.
fase('vidro', 70, { cores: 4, vel: 850, mapa: ['RR.VV.MM', 'RRAA.VMM'], dica: 'grosso' });
fase('cor', 26, { cores: 4, c: 4, vel: 800, grandes: 1 });
fase('linha', 14, { cores: 4, vel: 800, grandes: 1, mapa: ['A..RR..A', 'AA.RR.AA', 'VV.MM.VV'] });
fase('pedra', 8, { cores: 4, vel: 800, mapa: ['#..#...#', 'aa.vv.#r', '#mm.rr#.', 'r#.aa.vv', '.vv#mm.#', '##mm.vvv'] });
fase('placa', 12, { cores: 4, vel: 800, grandes: 1 });
fase('embalo', 4, { cores: 4, vel: 800 });
fase('vidro', 130, { cores: 4, vel: 750, grandes: 1, mapa: ['M......M', 'MM.VV.MM', 'RR.VV.AA'] });
fase('vidro', 160, { cores: 4, vel: 700, sobe: 9, grandes: 1, chefe: 1 });
// Mundo 4: o lobo e a lua. Cinco cores.
fase('vidro', 80, { cores: 5, vel: 800 });
fase('cor', 24, { cores: 5, c: 5, vel: 750 });
fase('placa', 10, { cores: 5, vel: 750 });
fase('pedra', 10, { cores: 4, vel: 750, mapa: ['#...#..#', 'm.aa.r#.', '#rr.vv.m', 'a#.mm.#a', '#vv.aa#.', '.m#rr.vv', 'mm#.m#vv'] });
fase('linha', 18, { cores: 4, vel: 700, sobe: 9 });
fase('embalo', 4, { cores: 4, vel: 700, grandes: 1 });
fase('vidro', 140, { cores: 5, vel: 700, mapa: ['X.AA.V.R', 'XX.AAVRR'] });
fase('vidro', 180, { cores: 5, vel: 650, sobe: 9, chefe: 1 });
// Mundo 5: o beija-flor na rosácea. Tudo junto.
fase('cor', 30, { cores: 5, c: 3, vel: 700, grandes: 1 });
fase('placa', 13, { cores: 4, vel: 650, grandes: 1 });
fase('pedra', 12, { cores: 4, vel: 700, mapa: ['#..#..#.', 'r#.aa.v#', '#mm.rr.#', 'aa#.vv#.', '#.rr.mm#', 'v#aa.r.a', '.mm#vv.#', '#vvv.rr#'] });
fase('embalo', 5, { cores: 4, vel: 700 });
fase('linha', 22, { cores: 5, vel: 600, grandes: 1 });
fase('vidro', 180, { cores: 5, vel: 600, sobe: 8, mapa: ['RR.XX.VV', 'AAMM.XVV'] });
fase('placa', 11, { cores: 5, vel: 600, grandes: 1 });
fase('vidro', 250, { cores: 5, vel: 520, sobe: 8, grandes: 1, chefe: 1 });
F.forEach((f, i) => { f.i = i; f.mapa = f.mapa || []; f.semente = 7001 + i * 97; if (f.meta === 'pedra') f.n = f.mapa.join('').split('#').length - 1; });
// Peças para 3 e 2 estrelas; gerado por ferramentas/testa-vitralia.cjs
const PAR = [[8,20],[13,26],[21,36],[25,40],[13,32],[7,19],[29,46],[38,62],[29,46],[34,51],[49,71],[10,22],[29,46],[28,44],[46,75],[39,58],[25,40],[38,57],[54,79],[14,27],[46,75],[34,71],[41,60],[45,66],[31,48],[45,66],[55,85],[16,33],[76,113],[28,60],[48,70],[54,79],[54,79],[60,95],[21,41],[49,100],[104,162],[49,71],[55,90],[68,98]];
function feito(p, f) { return f.meta === 'vidro' ? p.quebrados : f.meta === 'cor' ? p.porCor[f.c] : f.meta === 'placa' ? p.maiorPlaca : f.meta === 'embalo' ? p.maiorEmbalo : f.meta === 'pedra' ? p.pedras : p.linhas; }
function estrelas(i, pecas) { const [a, b] = PAR[i] || [30, 50]; return pecas <= a ? 3 : pecas <= b ? 2 : 1; }
// Velocidade do modo sem fim: ms por linha conforme as peças jogadas.
const nivel = pecas => 1 + Math.floor(pecas / 20);
const velocidade = n => Math.max(95, Math.round(900 * Math.pow(.86, n - 1)));
const coresDoNivel = n => n < 3 ? 3 : n < 7 ? 4 : 5;
G.Regras = { L, A, TOPO, PEDRA, GROSSO, LUZ_CHEIA, FOLGA, GIROS, SACO, Partida, FASES: F, PAR, feito, estrelas, nivel, velocidade, coresDoNivel, sorteio, cor };
if (typeof module !== 'undefined') module.exports = G.Regras;
})(typeof window !== 'undefined' ? window : globalThis);
