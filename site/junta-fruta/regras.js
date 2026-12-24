// Regras e física do Junta Fruta. Sem nada de tela aqui, para poder testar com partidas automáticas.
(function (G) {
'use strict';
const W = 340, H = 380;                       // tamanho interno do caixote
const RAIO = [13, 17, 22, 27.5, 33.5, 40.5, 48, 57, 67, 78, 91];
const PONTOS = [1, 3, 6, 10, 15, 21, 28, 36, 45, 55, 66];
const ULTIMA = RAIO.length - 1;
const GRAV = 1500, SUB = 8, ATRITO = 0.32, QUIQUE = 0.12;
const TEMPO_LIMITE = 2.4;                     // segundos acima da borda até perder
const FREGUESES = 8;
const MAX_PODER = 3;
const FREGUESES_POR_DIA = 5;

// Sorteio com semente: na Feira do Dia todo mundo recebe a mesma sequência.
function sorteio(estado) {
  const s = { e: estado >>> 0 };
  s.n = () => {
    s.e = (s.e + 0x6D2B79F5) >>> 0;
    let t = s.e;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return s;
}
function pesoDaSolta(k) {                     // frutas que caem ficam maiores com o tempo
  if (k < 12) return [5, 4, 2];
  if (k < 45) return [4, 4, 3, 2];
  if (k < 110) return [3, 4, 4, 3, 1];
  return [3, 4, 4, 4, 4];
}
function faixaDoPedido(k) {                   // o que o freguês número k pode pedir
  if (k < 2) return [1, 2];
  if (k % 7 === 6) return [5, AJ.esp];        // encomenda grande, de vez em quando
  if (k < 8) return [2, 4];
  return [2, 5];
}

// Depois de atendido (ou de ir embora), o próximo freguês demora algumas soltas para chegar.
// Sem isso, vender esvazia o caixote e a partida nunca acaba (medido em partidas automáticas).
const AJ = { g0: 6, gk: 0.7, gmax: 36, esp: 7 };
// Níveis do caixote: ferramentas no começo, quantas soltas à frente começa o sorteio, paciência do freguês e tempo acima da borda.
const NIVEIS = [{ poder: 3, avanca: 0, pac: 1.4, limite: 4 }, { poder: 1, avanca: 0, pac: 1, limite: TEMPO_LIMITE }, { poder: 0, avanca: 45, pac: .7, limite: 1.6 }];
const demora = k => Math.min(AJ.gmax, Math.round(AJ.g0 + k * AJ.gk));

class Partida {
  constructor(op) {
    op = op || {};
    const sem = (op.semente == null ? (Math.random() * 4294967296) : op.semente) >>> 0;
    this.modo = op.modo || 'feira';           // feira | dia | calma | dois
    this.chave = op.chave || ''; this.nivel = this.modo === 'feira' && op.nivel != null ? op.nivel : 1;
    this.sF = sorteio(sem); this.sP = sorteio(sem ^ 0x9E3779B9);
    this.frutas = []; this.ev = [];
    this.id = 1; this.t = 0; this.soltas = 0; this.nPedidos = 0; this.vendidos = 0;
    this.pontos = 0; this.moedas = 0; this.seguidas = 0; this.dia = 1;
    this.combo = 0; this.tCombo = 0; this.espera = 0; this.maior = 0; this.jacas = 0;
    this.poder = { chacoalha: NIVEIS[this.nivel].poder, colher: NIVEIS[this.nivel].poder };
    this.vez = 0; this.placar = [0, 0]; this.dono = 0;
    this.fim = false; this.perigo = 0;
    this.atual = this._sorteiaFruta(); this.proxima = this._sorteiaFruta(1);
    this.fila = [this._pedido(), this._pedido()];
    this.fila[0].vem = 0; this.fila[1].vem = 6;
  }
  _sorteiaFruta(extra) {
    const p = pesoDaSolta(this.soltas + (extra || 0) + NIVEIS[this.nivel].avanca);
    let u = this.sF.n() * p.reduce((a, b) => a + b, 0);
    for (let i = 0; i < p.length; i++) { u -= p[i]; if (u < 0) return i; }
    return 0;
  }
  _pedido() {
    const k = this.nPedidos++, f = faixaDoPedido(k);
    let n = f[0] + Math.floor(this.sP.n() * (f[1] - f[0] + 1));
    let quem = Math.floor(this.sP.n() * FREGUESES);
    if (n === this.ultPedido) n = n === f[1] ? f[0] : n + 1;
    while (quem === this.ultQuem || quem === this.penQuem) quem = (quem + 1) % FREGUESES;
    this.penQuem = this.ultQuem; this.ultQuem = quem; this.ultPedido = n;
    const pac = Math.round((14 + n * 5) * NIVEIS[this.nivel].pac);
    return { k, n, quem, pac, max: pac, vem: demora(k) };
  }
  _pontua(v, quem) { this.pontos += v; if (this.modo === 'dois') this.placar[quem] += v; }

  podeSoltar() { return !this.fim && this.espera <= 0; }
  limita(x, n) { const r = RAIO[n] + 0.5; return Math.max(r, Math.min(W - r, x)); }
  solta(x) {
    if (!this.podeSoltar()) return null;
    const n = this.atual, r = RAIO[n];
    const f = this._nova(n, this.limita(x, n), -r - 6, r);
    f.vy = 120;
    this.frutas.push(f);
    this.dono = this.vez;
    if (this.modo === 'dois') this.vez = 1 - this.vez;
    this.soltas++;
    this.atual = this.proxima; this.proxima = this._sorteiaFruta(1);
    this.espera = 0.5;
    for (let i = 0; i < 2; i++) {
      const p = this.fila[i];
      if (p.vem > 0) { if (--p.vem === 0) this.ev.push({ t: 'chegou', i, quem: p.quem, n: p.n }); continue; }
      if (--p.pac <= 0) {
        this.seguidas = 0;
        this.ev.push({ t: 'desistiu', i, quem: p.quem });
        this.fila[i] = this._pedido();
      }
    }
    this.ev.push({ t: 'soltou', n });
    return f;
  }
  _nova(n, x, y, r) {
    return { id: this.id++, n, x, y, vx: 0, vy: 0, a: (this.id * 1.7) % 0.8 - 0.4, w: 0, r, idade: 0, acima: 0 };
  }
  achaPedido(i) {                             // a fruta certa mais alta do caixote, ou null
    if (this.fila[i].vem > 0) return null;
    const n = this.fila[i].n; let m = null;
    for (const f of this.frutas) if (f.n === n && f.idade > 0.25 && f.r >= RAIO[n] - 0.5 && (!m || f.y < m.y)) m = f;
    return m;
  }
  vende(i) {
    if (this.fim) return null;
    const f = this.achaPedido(i); if (!f) return null;
    const p = this.fila[i];
    this.frutas.splice(this.frutas.indexOf(f), 1);
    this.seguidas++; this.vendidos++;
    const mult = Math.min(4, 1 + (this.seguidas - 1) * 0.5);
    const pts = Math.round(PONTOS[p.n] * 3 * mult), moedas = p.n + Math.min(5, this.seguidas - 1);
    this._pontua(pts, this.vez); this.moedas += moedas;
    this.ev.push({ t: 'vendeu', i, n: p.n, quem: p.quem, pts, moedas, x: f.x, y: f.y, seguidas: this.seguidas });
    this.fila[i] = this._pedido();
    if (this.vendidos % FREGUESES_POR_DIA === 0) {
      this.dia++;
      const ganhou = this.dia % 2 ? 'colher' : 'chacoalha';
      this.poder[ganhou] = Math.min(MAX_PODER, this.poder[ganhou] + 1);
      this.ev.push({ t: 'dia', dia: this.dia, ganhou });
    }
    return p;
  }
  chacoalha() {
    if (this.fim || this.poder.chacoalha < 1 || !this.frutas.length) return false;
    this.poder.chacoalha--;
    for (const f of this.frutas) {
      const u = Math.sin(f.id * 12.9898 + this.t) * 43758.5453, s = (u - Math.floor(u)) * 2 - 1;
      f.vx += s * 420; f.vy -= 330 + Math.abs(s) * 160; f.acima = 0; f.idade = Math.min(f.idade, 0.3);
    }
    this.ev.push({ t: 'chacoalhou' });
    return true;
  }
  colhe(id) {
    if (this.fim || this.poder.colher < 1) return false;
    const k = this.frutas.findIndex(f => f.id === id); if (k < 0) return false;
    this.poder.colher--;
    const f = this.frutas.splice(k, 1)[0];
    this.ev.push({ t: 'colheu', n: f.n, x: f.x, y: f.y });
    return true;
  }
  frutaEm(x, y, folga) {
    let m = null, md = 1e9;
    for (const f of this.frutas) { const d = Math.hypot(f.x - x, f.y - y) - f.r; if (d < (folga || 0) && d < md) { md = d; m = f; } }
    return m;
  }

  passo(dt) {
    if (this.fim) return;
    this.t += dt;
    if (this.espera > 0) this.espera -= dt;
    if (this.tCombo > 0 && (this.tCombo -= dt) <= 0) this.combo = 0;
    const F = this.frutas;
    for (const f of F) {
      f.idade += dt;
      if (f.r < RAIO[f.n]) f.r = Math.min(RAIO[f.n], f.r + dt * 110);
    }
    const h = dt / SUB;
    for (let s = 0; s < SUB; s++) this._sub(h);
    this._junta();
    this._limite(dt);
  }
  _sub(h) {
    const F = this.frutas, N = F.length, C = [];
    for (const f of F) {
      f.vy += GRAV * h; f.ux = f.vx; f.uy = f.vy;
      f.px = f.x; f.py = f.y; f.x += f.vx * h; f.y += f.vy * h;
    }
    for (let i = 0; i < N; i++) {
      const a = F[i];
      for (let j = i + 1; j < N; j++) {
        const b = F[j], s = a.r + b.r, dx = b.x - a.x; if (dx > s || dx < -s) continue;
        const dy = b.y - a.y; if (dy > s || dy < -s) continue;
        const d2 = dx * dx + dy * dy; if (d2 >= s * s) continue;
        const d = Math.sqrt(d2) || 0.01, nx = d2 ? dx / d : 0, ny = d2 ? dy / d : 1;
        const wa = 1 / (a.r * a.r), wb = 1 / (b.r * b.r), c = (s - d) / (wa + wb);
        a.x -= nx * c * wa; a.y -= ny * c * wa; b.x += nx * c * wb; b.y += ny * c * wb;
        C.push([a, b, nx, ny, c, wa, wb]);
      }
      if (a.x < a.r) { C.push([a, null, -1, 0, (a.r - a.x) * a.r * a.r, 1 / (a.r * a.r), 0]); a.x = a.r; }
      if (a.x > W - a.r) { C.push([a, null, 1, 0, (a.x - W + a.r) * a.r * a.r, 1 / (a.r * a.r), 0]); a.x = W - a.r; }
      if (a.y > H - a.r) { C.push([a, null, 0, 1, (a.y - H + a.r) * a.r * a.r, 1 / (a.r * a.r), 0]); a.y = H - a.r; }
    }
    // o chão e as paredes têm a última palavra
    for (const f of F) {
      if (f.x < f.r) f.x = f.r; if (f.x > W - f.r) f.x = W - f.r; if (f.y > H - f.r) f.y = H - f.r;
      f.vx = (f.x - f.px) / h; f.vy = (f.y - f.py) / h;
    }
    for (const [a, b, nx, ny, c, wa, wb] of C) {
      const bvx = b ? b.vx : 0, bvy = b ? b.vy : 0, ws = wa + wb;
      const pre = ((b ? b.ux : 0) - a.ux) * nx + ((b ? b.uy : 0) - a.uy) * ny;
      const vn = (bvx - a.vx) * nx + (bvy - a.vy) * ny;
      const alvo = pre < -90 ? -pre * QUIQUE : 0;
      const jn = (alvo - vn) / ws;
      a.vx -= nx * jn * wa; a.vy -= ny * jn * wa;
      if (b) { b.vx += nx * jn * wb; b.vy += ny * jn * wb; }
      const tx = -ny, ty = nx;
      const vt = ((b ? b.vx : 0) - a.vx) * tx + ((b ? b.vy : 0) - a.vy) * ty - a.w * a.r - (b ? b.w * b.r : 0);
      const lim = ATRITO * Math.max(c / h, -pre / ws);
      const jt = Math.max(-lim, Math.min(lim, -vt / (3 * ws)));
      a.vx -= tx * jt * wa; a.vy -= ty * jt * wa; a.w -= 2 * jt * wa / a.r;
      if (b) { b.vx += tx * jt * wb; b.vy += ty * jt * wb; b.w -= 2 * jt * wb / b.r; }
    }
    for (const f of F) {
      f.vx *= 0.9995; f.vy *= 0.9995; f.w *= 0.998; f.a += f.w * h;
      const v = Math.hypot(f.vx, f.vy); if (v > 1500) { f.vx *= 1500 / v; f.vy *= 1500 / v; }
    }
  }
  _junta() {
    const F = this.frutas;
    for (let i = 0; i < F.length; i++) for (let j = i + 1; j < F.length; j++) {
      const a = F[i], b = F[j];
      if (a.n !== b.n || a.idade < 0.09 || b.idade < 0.09) continue;
      if (Math.hypot(a.x - b.x, a.y - b.y) > a.r + b.r + 0.6) continue;
      F.splice(j, 1); F.splice(i, 1);
      const x = (a.x + b.x) / 2, y = (a.y + b.y) / 2;
      this.combo++; this.tCombo = 1.3;
      const mult = Math.min(4, 1 + (this.combo - 1) * 0.5);
      if (a.n === ULTIMA) {                   // duas jacas: Pé na jaca!
        this.jacas++;
        this._pontua(500, this.dono); this.moedas += 25;
        for (let k = F.length - 1; k >= 0; k--) {
          const f = F[k];
          if (f.n <= 2) { this.ev.push({ t: 'sumiu', n: f.n, x: f.x, y: f.y }); F.splice(k, 1); continue; }
          const dx = f.x - x, dy = f.y - y, d = Math.hypot(dx, dy) || 1;
          f.vx += dx / d * 350; f.vy += dy / d * 350 - 120;
        }
        this.ev.push({ t: 'penajaca', x, y, pts: 500 });
      } else {
        const n = a.n + 1, f = this._nova(n, x, y, a.r);
        f.vx = (a.vx + b.vx) / 2; f.vy = (a.vy + b.vy) / 2; f.w = (a.w + b.w) / 2; f.a = a.a;
        F.push(f);
        const pts = Math.round(PONTOS[n] * mult);
        this._pontua(pts, this.dono);
        const nova = n > this.maior; if (nova) this.maior = n;
        this.ev.push({ t: 'juntou', n, x, y, pts, combo: this.combo, nova });
      }
      return this._junta();
    }
  }
  _limite(dt) {
    let pior = 0;
    for (const f of this.frutas) {
      if (f.idade > 1 && f.y - f.r < 0) f.acima += dt; else f.acima = Math.max(0, f.acima - dt * 3);
      if (f.acima > pior) pior = f.acima;
    }
    this.perigo = Math.min(1, pior / NIVEIS[this.nivel].limite);
    if (pior < NIVEIS[this.nivel].limite) return;
    if (this.modo === 'calma') {              // no Sem Pressa, a feirante abre espaço e o jogo segue
      const fora = this.frutas.slice().sort((a, b) => a.n - b.n).slice(0, Math.max(6, this.frutas.length >> 1));
      for (const f of fora) { this.ev.push({ t: 'sumiu', n: f.n, x: f.x, y: f.y }); this.frutas.splice(this.frutas.indexOf(f), 1); }
      for (const f of this.frutas) f.acima = 0;
      this.ev.push({ t: 'ajuda' });
    } else { this.fim = true; this.ev.push({ t: 'fim' }); }
  }

  guarda() {
    const o = {}, k = ['modo', 'nivel', 'chave', 'id', 't', 'soltas', 'nPedidos', 'vendidos', 'pontos', 'moedas', 'seguidas', 'dia', 'maior', 'jacas',
      'poder', 'vez', 'placar', 'dono', 'atual', 'proxima', 'fila', 'ultPedido', 'ultQuem', 'penQuem'];
    for (const c of k) o[c] = this[c];
    o.sF = this.sF.e; o.sP = this.sP.e;
    o.frutas = this.frutas.map(f => [f.id, f.n, +f.x.toFixed(2), +f.y.toFixed(2), +f.a.toFixed(3)]);
    return o;
  }
  static abre(o) {
    const p = new Partida({ modo: o.modo, semente: 1 });
    for (const c in o) if (c !== 'sF' && c !== 'sP' && c !== 'frutas') p[c] = o[c];
    p.sF = sorteio(o.sF); p.sP = sorteio(o.sP);
    p.frutas = o.frutas.map(([id, n, x, y, a]) => ({ id, n, x, y, a, vx: 0, vy: 0, w: 0, r: RAIO[n], idade: 0.5, acima: 0 }));
    p.ev = [];
    return p;
  }
}
const R = { NIVEIS, AJ, W, H, RAIO, PONTOS, ULTIMA, Partida, sorteio, FREGUESES, FREGUESES_POR_DIA, MAX_PODER };
if (typeof module !== 'undefined') module.exports = R; else G.Regras = R;
})(this);
