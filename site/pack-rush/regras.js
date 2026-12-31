// Pack Rush de ação: regras sem tela nem som. Mundo com 360 de largura; a altura muda com o celular.
(function (raiz) {
  'use strict';
  const W = 360, FASES = 10, RUSH = 30, NIVEL = 5;
  const TIPOS = {
    papel: { vida: 10, r: 15, ouro: 1 }, aviao: { vida: 10, r: 13, ouro: 1 }, sino: { vida: 26, r: 15, ouro: 1 }, pasta: { vida: 75, r: 21, ouro: 3 },
    envelope: { vida: 40, r: 17, ouro: 2 }, gaveta: { vida: 150, r: 24, ouro: 5 }, carimbo: { vida: 2000, r: 46, ouro: 25, chefe: true }, dragao: { vida: 3900, r: 48, ouro: 50, chefe: true }
  };
  const V = { vida: 0.055, ritmo: 1.25 };
  const MELHORAS = { coracao: [40, 120], tiro: [50, 150], ima: [30, 70, 140], rush: [40, 90, 160] };
  // sorteio com semente: a mesma fase vem sempre igual, dá para aprender
  function dado(s) { let a = s >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  // o que cada fase apresenta: sempre uma novidade por vez
  const CARDAPIO = [null, ['papel'], ['papel', 'papel', 'aviao'], ['papel', 'aviao', 'sino'], ['papel', 'sino', 'pasta'], ['papel', 'aviao', 'sino', 'pasta'],
    ['papel', 'envelope', 'aviao'], ['sino', 'envelope', 'pasta'], ['aviao', 'sino', 'gaveta', 'pasta'], ['papel', 'envelope', 'sino', 'pasta', 'aviao'], ['papel', 'aviao', 'envelope', 'sino', 'pasta']];
  // sementes escolhidas com os robôs, para a dificuldade subir sem degraus
  const SEMENTE = { 1: 2, 2: 1, 3: 52, 4: 21, 5: 1, 6: 29, 7: 12, 8: 40, 9: 10, 10: 4 };
  const NOVO = { 2: 'aviao', 3: 'sino', 4: 'pasta', 6: 'envelope', 8: 'gaveta' };
  const chefeDe = (f) => (f % 10 === 0 ? 'dragao' : f % 5 === 0 ? 'carimbo' : null);

  function bando(d, tipos, f) {
    const tipo = tipos[Math.floor(d() * tipos.length)], r = d(), x = 50 + d() * 260, l = [];
    const n = { papel: 5 + Math.min(4, f >> 1), aviao: 3 + Math.min(3, f >> 2), sino: 4, pasta: f > 6 ? 2 : 1, envelope: 2, gaveta: 2 }[tipo];
    for (let i = 0; i < n; i++) {
      if (tipo === 'papel') l.push(r < 0.3 ? { x: 36 + 288 * i / (n - 1), at: 0 } : r < 0.6 ? { x: 180 + (i - (n - 1) / 2) * 42, at: Math.abs(i - (n - 1) / 2) * 0.22 } : { x, at: i * 0.34, onda: 1 });
      else if (tipo === 'aviao') l.push({ x: (i % 2 ? 300 : 60) + d() * 20 - 10, at: i * 0.6 });
      else if (tipo === 'sino') l.push({ x: x < 180 ? 70 : 290, at: i * 0.42 });
      else l.push({ x: n === 1 ? 80 + d() * 200 : 90 + 180 * i / (n - 1), at: 0 });
    }
    return l.map((o) => Object.assign(o, { tipo }));
  }
  function roteiro(f, semFim) {
    const d = dado(7919 * f + (SEMENTE[f] || 0)), l = [], tipos = CARDAPIO[Math.min(FASES, f)], dur = semFim ? 17 : f === 1 ? 26 : 32 + Math.min(12, f * 1.3); let t = semFim ? 0.6 : f === 1 || NOVO[f] ? 2.4 : 1.2, k = 0;
    while (t < dur) {
      const novo = NOVO[f] && k === 0 && !semFim ? [NOVO[f]] : tipos;
      bando(d, novo, f).forEach((o) => l.push(Object.assign(o, { t: t + o.at })));
      k++; t += Math.max(1.1, (3.2 - f * 0.12) / V.ritmo);
    }
    const c = chefeDe(f); if (c) l.push({ t: dur + 2.5, tipo: c, x: 180 });
    return l.sort((a, b) => a.t - b.t);
  }

  const base = (f, m) => Math.min(NIVEL, 1 + (f > 3 ? 1 : 0) + (f > 7 ? 1 : 0) + (m.tiro || 0));
  // quem perde a mesma fase duas vezes ou mais ganha até 2 corações de ajuda; vencer zera
  const vidas = (m) => Math.min(6, 3 + (m.coracao || 0) + (m.ajuda || 0));
  function nova(f, H, m, avisa, semFim) {
    m = m || {};
    const g = {
      f, H, W, m, semFim: !!semFim, avisa: avisa || (() => {}), t: 0, tf: 0, fila: roteiro(f, semFim), i: 0, d: dado(f * 31 + 5), fim: null, espera: 0,
      p: { x: 180, y: H - 110, vx: 0, nivel: base(f, m), base: base(f, m), vida: vidas(m), max: vidas(m), escudo: false, chinelos: 0, laser: 0, inv: 1.2, tiro: 0, lanca: 0.5 },
      rush: 0, rushT: 0, ini: [], tiros: [], balas: [], itens: [], areas: [], mortos: 0, total: 0, ouro: 0, pontos: 0, combo: 0, comboT: 0, apanhou: 0, conta: 0, chefe: null, sorte: 0
    };
    g.escala = 1 + V.vida * (f - 1); return g;
  }
  function move(g, dx, dy) { const p = g.p; p.ax = Math.max(16, Math.min(W - 16, (p.ax === undefined ? p.x : p.ax) + dx)); p.ay = Math.max(g.H * 0.3, Math.min(g.H - 46, (p.ay === undefined ? p.y : p.ay) + dy)); }

  function cria(g, tipo, x, y, o) {
    const D = TIPOS[tipo], v = D.vida * (D.chefe ? 1 + 0.5 * Math.max(0, Math.floor((g.f - 1) / 10)) : g.escala);
    const e = Object.assign({ tipo, D, r: D.r, vida: v, max: v, x, y, x0: x, t: 0, dor: 0, recarga: 1.1 + g.d() * 0.8, vx: 0, vy: 0, vivo: true }, o || {});
    g.ini.push(e); g.total++; if (D.chefe) { g.chefe = e; g.avisa('chefe', tipo); } return e;
  }
  function bala(g, x, y, a, v, gr) { v *= Math.min(1.9, 1 + 0.05 * Math.max(0, g.f - 9)); if (g.balas.length < 110) g.balas.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: gr ? 9 : 6, vivo: true }); }
  const mira = (g, e) => Math.atan2(g.p.y - e.y, g.p.x - e.x);
  function solta(g, x, y, k) { g.itens.push({ k, x: Math.max(24, Math.min(W - 24, x)), y, vy: k === 'moeda' ? -110 - g.d() * 70 : -70, vx: k === 'moeda' ? (g.d() - 0.5) * 130 : 0, t: 0, vivo: true }); }
  function proximoItem(g) {
    const p = g.p, l = []; if (p.nivel < NIVEL) l.push('cafe', 'cafe', 'cafe'); if (p.chinelos < 3) l.push('chinelo', 'chinelo'); if (!p.escudo) l.push('escudo'); if (g.f > 2 || g.semFim) l.push('cristal'); if (p.vida < p.max) l.push('coracao');
    if (g.f === 1 && g.conta === 0) return 'cafe'; return l.length ? l[Math.floor(g.d() * l.length)] : 'cristal';
  }
  function fere(g, e, n, x, y) {
    if (!e.vivo || e.y < -e.r) return; e.vida -= n; e.dor = 0.07; g.avisa('acertou', { e, x, y });
    if (e.D.chefe && e.vida > 0 && e.vida < e.max * (0.75 - 0.25 * (e.deu || 0))) { e.deu = (e.deu || 0) + 1; solta(g, e.x, e.y + 30, e.deu === 2 && g.p.vida < g.p.max ? 'coracao' : proximoItem(g)); for (let i = 0; i < 4; i++) solta(g, e.x, e.y, 'moeda'); }
    if (e.vida > 0) return; e.vivo = false; g.mortos++; g.combo++; g.comboT = 1.8; g.pontos += (e.D.chefe ? 1000 : 10 * e.D.ouro) * Math.min(5, 1 + Math.floor(g.combo / 10));
    g.avisa('morreu', e); for (let i = 0; i < e.D.ouro; i++) solta(g, e.x, e.y, 'moeda');
    if (e.tipo === 'envelope') for (const s of [-1, 1]) cria(g, 'aviao', e.x + s * 14, e.y, { t: 0.35, vx: s * 90, vy: 40, abre: true });
    if (e.D.chefe) { g.balas.forEach((b) => { b.vivo = false; solta(g, b.x, b.y, 'moeda'); }); g.areas = []; g.ini.forEach((o) => { if (o !== e && o.vivo) fere(g, o, 1e6, o.x, o.y); }); g.chefe = null; solta(g, e.x, e.y, 'coracao'); }
    else if (++g.sorte >= 12 || e.tipo === 'gaveta') { g.sorte = 0; solta(g, e.x, e.y, proximoItem(g)); g.conta++; }
  }
  function apanha(g) {
    const p = g.p; if (p.inv > 0 || g.rushT > 0 || g.fim) return; g.apanhou++; g.combo = 0;
    if (p.escudo) { p.escudo = false; p.inv = 1.3; g.balas.forEach((b) => { if (Math.hypot(b.x - p.x, b.y - p.y) < 130) b.vivo = false; }); g.avisa('escudoQuebrou'); return; }
    p.vida--; p.inv = 2; p.nivel = Math.max(p.base, p.nivel - 1); g.balas.forEach((b) => { if (Math.hypot(b.x - p.x, b.y - p.y) < 110) b.vivo = false; }); g.avisa('apanhou');
    if (p.vida <= 0) { g.fim = 'perdeu'; g.avisa('perdeu'); }
  }
  function pega(g, it) {
    const p = g.p; it.vivo = false;
    if (it.k === 'moeda') { g.ouro++; g.pontos += 5; if (g.rushT <= 0 && ++g.rush >= RUSH) { g.rush = 0; g.rushT = 5 + (g.m.rush || 0); g.balas.forEach((b) => { b.vivo = false; }); g.avisa('rush'); } g.avisa('moeda', it); return; }
    if (it.k === 'cafe') p.nivel = Math.min(NIVEL, p.nivel + 1); if (it.k === 'chinelo') p.chinelos = Math.min(3, p.chinelos + 1); if (it.k === 'escudo') p.escudo = true; if (it.k === 'cristal') p.laser = 4; if (it.k === 'coracao') p.vida = Math.min(p.max, p.vida + 1);
    g.avisa('pegou', it);
  }
  const perto = (g, x, y) => { let m = null, q = 1e9; for (const e of g.ini) { if (!e.vivo || e.y < 0) continue; const d = Math.hypot(e.x - x, e.y - y); if (d < q) { q = d; m = e; } } return m; };

  const ANDA = {
    papel(g, e, dt) { e.y += (80 + Math.min(14, g.f) * 6) * dt; if (e.onda && g.f > 1 && e.y < g.H * 0.45) e.x0 += Math.max(-1, Math.min(1, (g.p.x - e.x0) / 20)) * (34 + g.f * 3) * dt; if (e.onda) e.x = e.x0 + Math.sin(e.t * 2.4) * 46; },
    aviao(g, e, dt) {
      if (e.abre && e.t < 0.9) { e.x += e.vx * dt; e.y += e.vy * dt; e.ang = Math.PI / 2; return; }
      if (e.t < 0.9) { e.y += 95 * dt; e.ang = mira(g, e); return; }
      if (!e.foi) { e.foi = true; const a = Math.max(0.5, Math.min(Math.PI - 0.5, mira(g, e))), v = 220 + Math.min(16, g.f) * 9; e.ang = a; e.vx = Math.cos(a) * v; e.vy = Math.sin(a) * v; } e.x += e.vx * dt; e.y += e.vy * dt;
    },
    sino(g, e, dt) { e.y += 62 * dt; e.x = 180 + Math.sin(e.t * 1.7 + (e.x0 < 180 ? 3.6 : 0.5)) * 140; if (g.f >= 5 && (e.recarga -= dt) <= 0 && e.y < g.H * 0.55) { e.recarga = 2.8; bala(g, e.x, e.y + 10, mira(g, e), 135); } },
    pasta(g, e, dt) { e.y += (e.y < g.H * 0.24 ? 80 : 26) * dt; if (e.y > 20 && e.y < g.H * 0.66 && (e.recarga -= dt) <= 0) { e.recarga = Math.max(1.5, 2.3 - g.f * 0.06); const a = mira(g, e); for (const s of g.f > 13 ? [-0.5, -0.25, 0, 0.25, 0.5] : g.f > 5 ? [-0.24, 0, 0.24] : [0]) bala(g, e.x, e.y + 8, a + s, 150); g.avisa('atirou'); } },
    envelope(g, e, dt) { e.y += 52 * dt; e.x += Math.sin(e.t * 2) * 26 * dt; },
    gaveta(g, e, dt) { e.y += 66 * dt; },
    carimbo(g, e, dt) {
      const casa = Math.max(96, g.H * 0.17), bravo = e.vida < e.max * 0.5;
      if (e.t < 1.6) { e.y += (casa - e.y) * 3 * dt; e.fase = 'anda'; e.rel = 1.6; return; } e.rel -= dt;
      if (e.fase === 'anda') { e.x = 180 + Math.sin(e.t * (bravo ? 1.5 : 1.1)) * 112; e.y += (casa - e.y) * 5 * dt; if ((e.recarga -= dt) <= 0) { e.recarga = bravo ? 1.15 : 1.6; const n = bravo ? 6 : 4; for (let i = 0; i < n; i++) bala(g, e.x, e.y + 30, Math.PI / 2 + (i - (n - 1) / 2) * 0.27, 145); g.avisa('atirou'); } if (e.rel <= 0) { e.fase = 'mira'; e.rel = 0.95; e.ax = g.p.x; g.areas.push({ x: e.ax, r: 54, t: 1.5, dura: 1.5 }); g.avisa('mira'); } }
      else if (e.fase === 'mira') { e.x += (e.ax - e.x) * 9 * dt; e.y -= 22 * dt; if (e.rel <= 0) { e.fase = 'cai'; } }
      else if (e.fase === 'cai') { e.y += 1050 * dt; if (e.y > g.H - 70) { e.y = g.H - 70; e.fase = 'chao'; e.rel = 0.45; for (let i = 0; i < 6; i++) bala(g, e.x, e.y - 10, -Math.PI * (0.12 + 0.152 * i), 150); g.avisa('caiu', e); } }
      else if (e.rel <= 0) { e.y -= 420 * dt; if (e.y <= casa) { e.fase = 'anda'; e.rel = bravo ? 3 : 4; e.t = Math.asin(Math.max(-1, Math.min(1, (e.x - 180) / 112))) / (bravo ? 1.5 : 1.1) + 1000 * 0; if (e.t < 1.7) e.t += 2 * Math.PI / (bravo ? 1.5 : 1.1); } }
    },
    dragao(g, e, dt) {
      const casa = Math.max(120, g.H * 0.22), pv = e.vida / e.max; e.y += (casa + Math.sin(e.t * 1.3) * 22 - e.y) * 2.4 * dt; e.x = 180 + Math.sin(e.t * 0.8) * 118; if (e.t < 1.6) return;
      const ciclo = (e.t - 1.6) % 9; e.recarga -= dt;
      if (ciclo < 3.4) { if (e.recarga <= 0) { e.recarga = pv < 0.4 ? 0.15 : 0.2; e.gira = (e.gira || 0) + 0.44; bala(g, e.x, e.y + 24, Math.PI / 2 + Math.sin(e.gira) * 1.05, 150); g.avisa('atirou'); } }
      else if (ciclo < 6) { if (e.recarga <= 0) { e.recarga = 0.85; const a = mira(g, e); for (const s of pv < 0.6 ? [-0.36, -0.18, 0, 0.18, 0.36] : [-0.22, 0, 0.22]) bala(g, e.x, e.y + 24, a + s, 175, true); g.avisa('atirou'); } }
      else if (e.recarga <= 0) { e.recarga = 1.3; cria(g, pv < 0.5 ? 'sino' : 'aviao', e.x < 180 ? 300 : 60, -14); }
    }
  };

  function passo(g, dt) {
    if (g.fim) return; const p = g.p; g.t += dt; if (!g.chefe) g.tf += dt;
    if (p.ax !== undefined) { const dx = p.ax - p.x, dy = p.ay - p.y, d = Math.hypot(dx, dy), k = d ? Math.min(1, 1500 * dt / d) : 0; p.vx += (dx * k / dt - p.vx) * Math.min(1, dt * 10); p.x += dx * k; p.y += dy * k; }
    for (const k of ['inv', 'laser']) p[k] = Math.max(0, p[k] - dt); if (g.rushT > 0) { g.rushT -= dt; if (g.rushT <= 0) { p.inv = Math.max(p.inv, 1.2); g.avisa('fimRush'); } } if ((g.comboT -= dt) <= 0) g.combo = 0;
    while (g.i < g.fila.length && g.fila[g.i].t <= g.tf) { const o = g.fila[g.i++]; cria(g, o.tipo, o.x, TIPOS[o.tipo].chefe ? -70 : -24, { onda: o.onda }); }
    // tiros do Caramelo
    if ((p.tiro -= dt) <= 0) {
      const r = g.rushT > 0, n = r ? NIVEL : p.nivel; p.tiro = r ? 0.085 : n >= 4 ? 0.135 : 0.165; const L = { 1: [[0, 0]], 2: [[-8, 0], [8, 0]], 3: [[0, 0], [-10, -0.13], [10, 0.13]], 4: [[0, 0], [-10, -0.11], [10, 0.11]], 5: [[0, 0], [-9, -0.08], [9, 0.08], [-15, -0.2], [15, 0.2]] }[n];
      for (const [x, a] of L) g.tiros.push({ k: 'cafe', x: p.x + x, y: p.y - 34, vx: Math.sin(a) * 640, vy: -Math.cos(a) * 640, n: 10, r: 6, vivo: true }); g.avisa('tiro');
    }
    if (p.chinelos && (p.lanca -= dt) <= 0) { p.lanca = 1 / p.chinelos; const a = perto(g, p.x, p.y); if (a) { g.tiros.push({ k: 'chinelo', x: p.x + (g.conta % 2 ? 16 : -16), y: p.y - 10, vx: 0, vy: -200, n: 24, r: 11, alvo: a, vida: 2.4, vivo: true }); g.avisa('chinelada'); } }
    if (p.laser > 0) for (const e of g.ini) if (e.vivo && e.y < p.y && Math.abs(e.x - p.x) < e.r + 17) fere(g, e, 330 * dt, p.x, e.y);
    for (const t of g.tiros) {
      if (t.k === 'chinelo') { if ((t.vida -= dt) <= 0) { t.vivo = false; continue; } if (!t.alvo.vivo) t.alvo = perto(g, t.x, t.y) || t.alvo; const a = Math.atan2(t.alvo.y - t.y, t.alvo.x - t.x), k = Math.min(1, dt * 9); t.vx += (Math.cos(a) * 430 - t.vx) * k; t.vy += (Math.sin(a) * 430 - t.vy) * k; }
      t.x += t.vx * dt; t.y += t.vy * dt; if (t.y < -20 || t.x < -20 || t.x > W + 20) { t.vivo = false; continue; }
      for (const e of g.ini) if (e.vivo && Math.abs(e.y - t.y) < e.r + t.r && Math.abs(e.x - t.x) < e.r + t.r) { fere(g, e, t.n, t.x, t.y); t.vivo = false; break; }
    }
    // inimigos
    for (const e of g.ini.slice()) {
      if (!e.vivo) continue; e.t += dt; e.dor = Math.max(0, e.dor - dt); ANDA[e.tipo](g, e, dt);
      const d = Math.hypot(e.x - p.x, e.y - p.y);
      if (g.rushT > 0 && d < e.r + 34) { fere(g, e, e.D.chefe ? 500 * dt : 1e6, e.x, e.y); continue; }
      if (d < e.r * 0.8 + 11) { if (p.inv <= 0) { apanha(g); if (!e.D.chefe && e.tipo !== 'gaveta') fere(g, e, 60, e.x, e.y); } if (g.fim) return; }
      if (e.y > g.H + 40 || e.x < -60 || e.x > W + 60) { e.vivo = false; if (!e.D.chefe) g.avisa('fugiu', e); }
    }
    for (const a of g.areas) a.t -= dt; g.areas = g.areas.filter((a) => a.t > 0);
    for (const b of g.balas) { b.x += b.vx * dt; b.y += b.vy * dt; if (b.y > g.H + 12 || b.y < -30 || b.x < -12 || b.x > W + 12) b.vivo = false; else if (b.vivo && Math.hypot(b.x - p.x, b.y - p.y) < b.r + 9) { b.vivo = false; apanha(g); if (g.fim) return; } }
    const ima = g.rushT > 0 ? 400 : 62 + 34 * (g.m.ima || 0);
    for (const it of g.itens) {
      it.t += dt; const dx = p.x - it.x, dy = p.y - it.y, d = Math.hypot(dx, dy) || 1;
      if (d < 26) { pega(g, it); continue; }
      if (it.t > 0.3 && d < (it.k === 'moeda' ? ima : 74) || g.acabando) { const v = 420; it.x += dx / d * v * dt; it.y += dy / d * v * dt; } else { it.vy = Math.min(it.k === 'moeda' ? 120 : 78, it.vy + 330 * dt); it.x += it.vx * dt; it.vx *= 1 - 2 * dt; it.y += it.vy * dt; if (it.x < 14 || it.x > W - 14) it.vx *= -1; }
      if (it.y > g.H + 20) it.vivo = false;
    }
    for (const k of ['ini', 'tiros', 'balas', 'itens']) g[k] = g[k].filter((o) => o.vivo);
    if (g.i >= g.fila.length && !g.ini.length) {
      if (g.semFim) { g.f++; g.escala = 1 + V.vida * (g.f - 1) + 0.02 * Math.max(0, g.f - 8) ** 2; g.fila = roteiro(g.f, true); g.i = 0; g.tf = 0; g.avisa('subiu', g.f); }
      else { g.acabando = true; g.balas = []; if ((g.espera += dt) > 1.3) { g.fim = 'venceu'; g.avisa('venceu'); } }
    }
  }
  const estrelas = (g) => 1 + (g.apanhou === 0 ? 1 : 0) + (g.mortos >= g.total * 0.85 ? 1 : 0);
  const andou = (g) => { const u = g.fila[g.fila.length - 1].t; return g.chefe ? 1 : Math.min(1, g.tf / u); };
  const R = { W, FASES, RUSH, NIVEL, SEMENTE, TIPOS, V, MELHORAS, NOVO, chefeDe, roteiro, nova, move, passo, estrelas, andou };
  if (typeof module !== 'undefined' && module.exports) module.exports = R; else raiz.R = R;
})(this);
