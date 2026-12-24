// Pista, física e adversários. Não desenha nada: também roda nos testes automáticos.
const TAU = Math.PI * 2;
export const lim = (v, a, b) => (v < a ? a : v > b ? b : v);
export const mist = (a, b, t) => a + (b - a) * t;
export const difAng = (a, b) => { let d = (a - b) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
export function sorteio(sem) { let s = sem >>> 0 || 1; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

function curva(pts, fechada, passo) {
  const n = pts.length, P = (i) => fechada ? pts[((i % n) + n) % n] : pts[lim(i, 0, n - 1)], fino = [];
  const seg = fechada ? n : n - 1;
  for (let i = 0; i < seg; i++) for (let k = 0; k < 40; k++) {
    const t = k / 40, a = P(i - 1), b = P(i), c = P(i + 1), d = P(i + 2);
    const f = (j) => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t);
    fino.push([f(0), f(1)]);
  }
  fino.push(fechada ? fino[0] : pts[n - 1]);
  const ac = [0]; for (let i = 1; i < fino.length; i++) ac.push(ac[i - 1] + Math.hypot(fino[i][0] - fino[i - 1][0], fino[i][1] - fino[i - 1][1]));
  const L = ac[ac.length - 1], N = Math.round(L / passo), am = []; let j = 0;
  for (let i = 0; i < (fechada ? N : N + 1); i++) {
    const alvo = i * L / N; while (j < ac.length - 2 && ac[j + 1] < alvo) j++;
    const t = (alvo - ac[j]) / (ac[j + 1] - ac[j] || 1);
    am.push({ x: mist(fino[j][0], fino[j + 1][0], t), z: mist(fino[j][1], fino[j + 1][1], t), s: alvo });
  }
  const M = am.length;
  for (let i = 0; i < M; i++) {
    const a = fechada ? am[(i + M - 1) % M] : am[Math.max(0, i - 1)], b = fechada ? am[(i + 1) % M] : am[Math.min(M - 1, i + 1)];
    const l = Math.hypot(b.x - a.x, b.z - a.z) || 1; am[i].tx = (b.x - a.x) / l; am[i].tz = (b.z - a.z) / l; am[i].h = Math.atan2(am[i].tx, -am[i].tz);
  }
  for (let i = 0; i < M; i++) { // curvatura suavizada, positiva para a direita
    let k = 0; for (let q = -4; q <= 4; q++) { const a = am[fechada ? (i + q + M) % M : lim(i + q, 0, M - 1)], b = am[fechada ? (i + q + 1 + M) % M : lim(i + q + 1, 0, M - 1)]; k += difAng(b.h, a.h); }
    am[i].k = k / 9 / (L / N);
  }
  return { am, L, N: M, passo: L / N, fechada };
}

export class Pista {
  constructor(fase) {
    this.morros = fase.morros || []; this.aguas = (fase.aguas || []).map((a) => a.tipo === 'rio' ? { ...a, c: curva(a.pontos, false, 6).am } : { ...a, nx: Math.sin(a.ang * Math.PI / 180), nz: -Math.cos(a.ang * Math.PI / 180) });
    this.fase = fase; this.larg = fase.pista.largura; this.meia = this.larg / 2;
    this.eixo = curva(fase.pista.pontos, true, 2); this.L = this.eixo.L;
    this.atalhos = (fase.atalhos || []).map((a) => { const c = curva(a.pontos, false, 2); c.larg = a.largura; c.piso = a.piso; c.nome = a.nome; c.s0 = this.perto(a.pontos[0][0], a.pontos[0][1]).s; const u = a.pontos[a.pontos.length - 1]; c.s1 = this.perto(u[0], u[1]).s; return c; });
    this.solidos = []; this.grade = new Map();
  }
  em(s) { const e = this.eixo, i = (((s / e.passo) % e.N) + e.N) % e.N, a = e.am[Math.floor(i)], b = e.am[(Math.floor(i) + 1) % e.N], t = i - Math.floor(i); return { x: mist(a.x, b.x, t), z: mist(a.z, b.z, t), h: a.h + difAng(b.h, a.h) * t, k: mist(a.k, b.k, t) }; }
  ponto(s, lado) { const p = this.em(s); return { x: p.x + Math.cos(p.h) * lado, z: p.z + Math.sin(p.h) * lado, h: p.h }; }
  perto(x, z, c = this.eixo) {
    let m = 1e9, mi = 0; for (let i = 0; i < c.N; i++) { const a = c.am[i], d = (a.x - x) ** 2 + (a.z - z) ** 2; if (d < m) { m = d; mi = i; } }
    const a = c.am[mi], dx = x - a.x, dz = z - a.z; return { i: mi, s: a.s + lim(dx * a.tx + dz * a.tz, -2, 2), d: Math.sqrt(m), lado: -dx * a.tz + dz * a.tx, h: a.h, k: a.k };
  }
  alt(x, z) { let h = 0; for (const m of this.morros) { const d = Math.hypot(x - m.x, z - m.z) / m.r; if (d < 1) { const q = 1 - d * d; h += m.h * q * q; } } return h; }
  agua(x, z) { // quantos metros para dentro da água (negativo = terra firme)
    let v = -999; for (const a of this.aguas) { let d; if (a.c) { let m = 1e9; const c = a.c; for (let i = 1; i < c.length; i++) { const A = c[i - 1], B = c[i], dx = B.x - A.x, dz = B.z - A.z, t = lim(((x - A.x) * dx + (z - A.z) * dz) / (dx * dx + dz * dz), 0, 1); m = Math.min(m, (x - A.x - dx * t) ** 2 + (z - A.z - dz * t) ** 2); } d = a.largura / 2 - Math.sqrt(m) + Math.sin(x * .07 + z * .05) * 1.2; } else if (a.tipo === 'ilha') d = -999; else d = x * a.nx + z * a.nz - a.dist + Math.sin((x * a.nz - z * a.nx) * .035 + (a.dist || 0)) * (a.onda ?? 6); if (d > v) v = d; } return v;
  }
  noAtalho(x, z) { for (const c of this.atalhos) { const p = this.perto(x, z, c); if (p.d < c.larg / 2) return c; } return null; }
  livre(x, z, r) { // pode pôr cenário aqui?
    if (this.perto(x, z).d < this.meia + 2.2 + r) return false;
    for (const c of this.atalhos) if (this.perto(x, z, c).d < c.larg / 2 + .6 + r) return false;
    const l = this.fase.lago; if (l && ((x - l.x) / (l.rx + r + 2)) ** 2 + ((z - l.z) / (l.rz + r + 2)) ** 2 < 1) return false;
    if (this.aguas.length && this.agua(x, z) > -3 - r - (this.fase.orla || 0)) return false;
    const t = this.fase.tesouro; if (t && Math.hypot(x - t.x, z - t.z) < r + 4) return false;
    for (const o of this.solidos) if (Math.hypot(x - o.x, z - o.z) < r + o.r) return false;
    if (this.reserva) for (const o of this.reserva) if (Math.hypot(x - o.x, z - o.z) < o.r) return false; // vista livre até o monumento
    return true;
  }
  solido(x, z, r, extra) { this.solidos.push({ x, z, r, ...extra }); }
  indexa() { for (const o of this.solidos) for (let i = Math.floor((o.x - o.r - 3) / 12); i <= Math.floor((o.x + o.r + 3) / 12); i++) for (let j = Math.floor((o.z - o.r - 3) / 12); j <= Math.floor((o.z + o.r + 3) / 12); j++) { const k = i * 1000 + j; if (!this.grade.has(k)) this.grade.set(k, []); this.grade.get(k).push(o); } }
  vizinhos(x, z) { return this.grade.get(Math.floor(x / 12) * 1000 + Math.floor(z / 12)) || []; }
}

export const FIS = { vmax: 35, freio: 34, re: 9, giro: 1.62, giroDerrapa: 2.02, aderencia: 15, aderenciaDerrapa: 4.6, turboV: 1.38, raio: 1.6 };

export class Carro {
  constructor(o = {}) {
    Object.assign(this, { x: 0, z: 0, y: 0, vy: 0, h: 0, vx: 0, vz: 0, dir: 0, st: { v: 1, g: 1, t: 1, terra: 1 }, fator: 1, turbo: 0, nitro: 0, tNitro: 0, impulso: 0, derrapa: 0, tDerrapa: 0, nivel: 0, tVira: 0, tSolta: 0, s: 0, prog: 0, voltaS: 0, moedas: 0, fora: 0, perdido: 0, fim: 0, batida: 0, usaTurbo: false, vel: 0, piso: 'pista', desvio: 0, nome: '', eu: false }, o);
  }
  zera(p, prog, lado) { const q = p.ponto(prog, lado); this.x = q.x; this.z = q.z; this.h = q.h; this.vx = this.vz = this.vy = this.y = 0; this.derrapa = this.tDerrapa = this.nivel = this.impulso = this.tNitro = this.dir = this.desvio = 0; this.prog = prog; this.s = ((prog % p.L) + p.L) % p.L; this.perdido = 0; }
  passo(c, p, dt, ev) { // c = {acel, freio, vira, turbo}
    const F = FIS, st = this.st; let fx = Math.sin(this.h), fz = -Math.cos(this.h), rx = -fz, rz = fx;
    let vf = this.vx * fx + this.vz * fz, vl = this.vx * rx + this.vz * rz;
    // piso
    const q = p.perto(this.x, this.z); let piso = 'pista', max = 1;
    if (q.d > p.meia + 1.6) { const a = p.noAtalho(this.x, this.z); if (a) { piso = a.piso; max = a.piso === 'terra' ? .9 * st.terra : 1; } else { piso = 'grama'; max = .52 * st.terra; } }
    this.piso = piso; this.lado = q.lado; const ar = this.y > .05;
    let vmax = F.vmax * st.v * this.fator * Math.min(1, max) * (this.arrasto || 1);
    if (p.morros.length) { const g = (p.alt(this.x + fx * 2, this.z + fz * 2) - p.alt(this.x - fx * 2, this.z - fz * 2)) / 4; this.rampa = g; vmax *= 1 - lim(g * 1.5, -.16, .2); }
    // turbo
    const quer = c.turbo && this.turbo > (this.usaTurbo ? 0 : .06) && !ar;
    if (quer && !this.usaTurbo) ev && ev('turbo', this);
    this.usaTurbo = quer; if (quer) this.turbo = Math.max(0, this.turbo - dt * .42 * (st.gasto || 1));
    if (c.nitro && !this.ndedo && this.nitro > 0 && this.tNitro <= 0 && !ar) { this.nitro--; this.tNitro = st.nd; ev && ev('nitro', this); } this.ndedo = c.nitro; if (this.tNitro > 0) this.tNitro -= dt;
    if (this.impulso > 0) this.impulso -= dt;
    const gas = this.tNitro > 0, forte = quer || gas || this.impulso > 0; if (forte) vmax *= Math.max(quer || this.impulso > 0 ? (F.turboV - 1) * (.7 + .3 * st.t) * st.t + 1 : 1, gas ? st.nf + (quer ? .04 : 0) : 1);
    // aceleração
    if (!ar) {
      if (c.freio) vf = vf > .5 ? Math.max(0, vf - F.freio * (st.fr || 1) * dt) : Math.max(-F.re, vf - 14 * dt);
      else if (c.acel) { if (vf < vmax) vf = Math.min(vmax, vf + ((gas || quer) && st.foguete ? 84 : gas ? 58 : forte ? 40 : 21) * (st.ac || 1) * (1.08 - .8 * Math.max(0, vf) / vmax) * dt); }
      else vf -= vf * .7 * dt;
      if (vf > vmax) vf = Math.max(vmax, vf - (piso === 'grama' ? 26 : 15) * dt);
    }
    // direção e derrapagem
    { const alvo = c.vira || 0, vai = Math.abs(alvo) > Math.abs(this.dir) && alvo * this.dir >= 0; this.dir += lim(alvo - this.dir, -dt * (vai ? 4.6 : 9), dt * (vai ? 4.6 : 9)); } // entra macio na curva, volta rápido ao centro
    const vira = c.vira || 0, forteV = Math.abs(vira) > .75, rap = vf > F.vmax * .5;
    this.tVira = forteV && rap ? this.tVira + dt : 0;
    if (!this.derrapa && !ar && rap && (this.tVira > .5 || (forteV && c.freio)) && piso !== 'grama') { this.derrapa = Math.sign(vira); this.tDerrapa = 0; this.nivel = 0; this.tSolta = 0; ev && ev('derrapa', this); }
    if (this.derrapa) {
      this.tDerrapa += dt; const g = (.15 + .15 * this.tDerrapa) * st.t; this.turbo = Math.min(1, this.turbo + g * dt);
      const nv = this.tDerrapa > 2 ? 3 : this.tDerrapa > 1.2 ? 2 : this.tDerrapa > .6 ? 1 : 0; if (nv > this.nivel) { this.nivel = nv; ev && ev('nivel', this); }
      this.tSolta = Math.sign(vira) === this.derrapa && Math.abs(vira) > .3 ? 0 : this.tSolta + dt;
      if (this.tSolta > .12 || vf < F.vmax * .36 || piso === 'grama') {
        if (this.nivel && piso !== 'grama') { this.impulso = Math.max(this.impulso, .28 * this.nivel); ev && ev('impulso', this); }
        this.derrapa = 0; this.nivel = 0;
      }
    }
    const fg = lim(vf / 8, -1, 1) * (1 - .18 * lim(vf / F.vmax, 0, 1.3));
    let w = this.dir * F.giro * st.g * fg * (ar ? .3 : 1);
    if (this.derrapa) { // a derrapagem acompanha o raio da curva: segurar mantém o arco, frear fecha mais
      const k = p.em(q.s + 7).k * this.derrapa, torto = lim(difAng(q.h, this.h) * this.derrapa, -.5, 1);
      const alvo = lim(Math.max(.72, k * vf * 1.12) + torto * 1.3 + (c.freio ? .7 : 0), .45, F.giroDerrapa) * st.g;
      w = mist(w, this.derrapa * alvo * (this.tSolta > 0 ? .4 : 1), Math.min(1, this.tDerrapa * 6));
    }
    // controle de estabilidade: solto o volante, o carro se alinha sozinho com a pista
    if (!vira && !this.derrapa && !ar && piso === 'pista' && vf > 8) { const d = difAng(p.em(q.s + 4).h, this.h); if (Math.abs(d) < .5) w += lim(d * 2.6, -.7, .7); }
    this.h += w * dt; this.desvio = mist(this.desvio, this.derrapa * .2, 1 - Math.exp(-dt * 7));
    // aderência: a velocidade vai virando para a frente do carro
    const vel0 = Math.hypot(vf, vl), ad = ar ? 0 : (this.derrapa ? F.aderenciaDerrapa : F.aderencia) * (st.ad || 1) * (piso === 'terra' || piso === 'grama' ? .7 : 1) * (this.liso || 1);
    this.vx = fx * vf + rx * vl; this.vz = fz * vf + rz * vl; fx = Math.sin(this.h); fz = -Math.cos(this.h); rx = -fz; rz = fx;
    vf = this.vx * fx + this.vz * fz; vl = this.vx * rx + this.vz * rz; vl *= Math.exp(-ad * dt);
    if (this.derrapa && vf > 0) vf = Math.min(Math.sqrt(Math.max(0, vel0 * vel0 - vl * vl)), vf + 14 * dt) * (1 - .035 * dt);
    this.vx = fx * vf + rx * vl; this.vz = fz * vf + rz * vl;
    this.x += this.vx * dt; this.z += this.vz * dt; this.vel = vf;
    // pulo
    if (this.y > 0 || this.vy > 0) { this.vy -= 30 * dt; this.y += this.vy * dt; if (this.y <= 0) { this.y = 0; if (this.vy < -5) ev && ev('pousa', this); this.vy = 0; } }
    // progresso
    let ds = q.s - this.s; if (ds > p.L / 2) ds -= p.L; if (ds < -p.L / 2) ds += p.L;
    const passa = Math.abs(ds) < p.L * .2; if (passa) { this.s = q.s; this.prog += ds; }
    const longe = q.d > p.meia + 22 && piso === 'grama';
    this.perdido = !passa || longe ? this.perdido + dt : 0;
    const contra = Math.cos(difAng(this.h, q.h)) < -.45 && vf > 3 && piso !== 'terra'; this.contra = contra ? (this.contra || 0) + dt : 0;
    this.batida = Math.max(0, this.batida - dt);
  }
  bate(p, ev) { // cenário fixo
    const R = FIS.raio, l = p.fase.lago;
    for (const o of p.vizinhos(this.x, this.z)) { const dx = this.x - o.x, dz = this.z - o.z, d = Math.hypot(dx, dz) || .01, m = R + o.r; if (d < m) this.empurra(dx / d, dz / d, m - d, ev); }
    if (p.aguas.length && !this.y) { const w = p.agua(this.x, this.z); if (w > -1.5 && p.perto(this.x, this.z).d > p.meia + 2.6 && !p.atalhos.some((a) => p.perto(this.x, this.z, a).d < a.larg / 2 + 1)) { const gx = p.agua(this.x + 1, this.z) - w, gz = p.agua(this.x, this.z + 1) - w, n = Math.hypot(gx, gz) || 1; this.empurra(-gx / n, -gz / n, Math.min(1.2, w + 1.5), ev); } }
    if (l) { const ex = (this.x - l.x) / (l.rx + 2.4), ez = (this.z - l.z) / (l.rz + 2.4), e = Math.hypot(ex, ez); if (e < 1) { let nx = ex / (l.rx + 2.4), nz = ez / (l.rz + 2.4); const n = Math.hypot(nx, nz) || 1; this.empurra(nx / n, nz / n, (1 - e) * l.rz, ev); } }
  }
  empurra(nx, nz, prof, ev) {
    this.x += nx * prof; this.z += nz * prof; const v = this.vx * nx + this.vz * nz;
    if (v < 0) { const forca = -v; this.vx -= nx * v * 1.35; this.vz -= nz * v * 1.35; const tg = 1 - lim(forca / 90, 0, .35); this.vx *= tg; this.vz *= tg; if (forca > 7 && !this.batida) { this.batida = .5; ev && ev('bate', this, forca); } 
      // gira de leve para sair da parede
      const tx = -nz, tz = nx, sg = Math.sign(Math.sin(this.h) * tx - Math.cos(this.h) * tz) || 1, alvo = Math.atan2(tx * sg + nx * .35, -(tz * sg + nz * .35)); this.h += lim(difAng(alvo, this.h), -.05, .05); if (forca > 9) this.derrapa = 0; }
  }
}

export function entreCarros(cs, ev) {
  for (let i = 0; i < cs.length; i++) for (let j = i + 1; j < cs.length; j++) {
    const a = cs[i], b = cs[j], dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz) || .01, m = FIS.raio * 2;
    if (d < m && Math.abs(a.y - b.y) < 1.5) {
      const nx = dx / d, nz = dz / d, p = (m - d) / 2; a.x -= nx * p; a.z -= nz * p; b.x += nx * p; b.z += nz * p;
      const v = (b.vx - a.vx) * nx + (b.vz - a.vz) * nz; if (v < 0) { const j2 = -v * .5; a.vx -= nx * j2; a.vz -= nz * j2; b.vx += nx * j2; b.vz += nz * j2; if (-v > 5 && (a.eu || b.eu)) ev && ev('esbarra', a, -v); }
    }
  }
}

// Piloto automático dos adversários (e dos robôs de teste)
export class Piloto {
  constructor(o) { Object.assign(this, { mira: 11, lado: 0, garra: 1, usaAtalho: 0, sem: 1, erro: 0 }, o); this.r = sorteio(this.sem * 977); this.t = this.r() * 9; this.cam = null; this.volta = -1; this.preso = 0; }
  comando(c, p, cs, dt) {
    this.t += dt; const L = p.L;
    const v = Math.floor(c.prog / L); if (v !== this.volta) { this.volta = v; this.decide = this.r() < this.usaAtalho; }
    let alvo; const at = p.atalhos[0];
    if (!this.cam && this.decide && at) { const d = ((at.s0 - c.s) % L + L) % L; if (d < 9) this.cam = at; }
    const ad = this.mira + Math.max(0, c.vel) * .3;
    if (this.cam) { const q = p.perto(c.x, c.z, this.cam), i = Math.min(this.cam.N - 1, q.i + Math.round(ad * .8 / 2)); if (q.i > this.cam.N - 5) { this.cam = null; this.decide = false; } else alvo = { ...this.cam.am[i] }; 
      if (alvo) for (const o of p.vizinhos(c.x + Math.sin(c.h) * 7, c.z - Math.cos(c.h) * 7)) { const dx = o.x - c.x, dz = o.z - c.z, f = dx * Math.sin(c.h) - dz * Math.cos(c.h), l = dx * Math.cos(c.h) + dz * Math.sin(c.h); if (f > 0 && f < 13 && Math.abs(l) < o.r + 2.3) { const s = l > 0 ? -1 : 1; alvo.x += Math.cos(c.h) * s * 3.2; alvo.z += Math.sin(c.h) * s * 3.2; } } }
    if (!alvo) {
      const e = p.em(c.s + ad), k = p.em(c.s + ad * 1.6).k; let lado = this.lado * (p.meia - 3) + lim(k * 110, -1, 1) * (p.meia - 3.4) * .6 + Math.sin(this.t * .5 + this.sem) * .9 + this.erro * Math.sin(this.t * 1.7 + this.sem * 3) * 5;
      for (const o of cs) if (o !== c) { const dx = o.x - c.x, dz = o.z - c.z, f = dx * Math.sin(c.h) - dz * Math.cos(c.h), l = dx * Math.cos(c.h) + dz * Math.sin(c.h); if (f > 0 && f < 11 && Math.abs(l) < 3) lado += (l > 0 ? -1 : 1) * 3.4 * (1 - f / 14); }
      for (const o of p.moveis || []) { const dx = o.x - c.x, dz = o.z - c.z, f = dx * Math.sin(c.h) - dz * Math.cos(c.h), l = dx * Math.cos(c.h) + dz * Math.sin(c.h); if (f > 0 && f < 26 && Math.abs(l) < 4.5) lado += (l > 0 ? -1 : 1) * 5; }
      lado = lim(lado, -p.meia + 1.8, p.meia - 1.8); alvo = { x: e.x + Math.cos(e.h) * lado, z: e.z + Math.sin(e.h) * lado };
    }
    const dh = difAng(Math.atan2(alvo.x - c.x, -(alvo.z - c.z)), c.h), vira = lim(dh * 2.3, -1, 1);
    let km = 0; for (let d = 6; d < 34; d += 7) km = Math.max(km, Math.abs(p.em(c.s + d).k));
    const vmaxC = Math.sqrt(46 / Math.max(.001, km)) * this.garra, freio = c.vel > vmaxC + 4 && c.vel > 14;
    this.preso = c.vel < 3 ? this.preso + dt : 0; if (this.preso > 1.2) this.re = .9; if (this.re > 0) { this.re -= dt; this.preso = 0; return { acel: false, freio: true, vira: -vira, turbo: false }; }
    return { acel: c.vel < vmaxC + 1.5, freio, vira, turbo: c.turbo > this.limT && km < .012 || (c.usaTurbo && km < .016) };
  }
}
