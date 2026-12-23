// Regras do Pack Rush, sem tela nem som: o jogo e as partidas automáticas usam o mesmo código.
(function (raiz) {
  'use strict';
  const LARG = 360, LINHA = 220, NMAX = 5;
  const VIZ = Array.from({ length: 25 }, (_, i) => {
    const l = Math.floor(i / 5), c = i % 5, r = [];
    if (l > 0) r.push(i - 5); if (l < 4) r.push(i + 5); if (c > 0) r.push(i - 1); if (c < 4) r.push(i + 1);
    return r;
  });
  const ITENS = {
    cafe: { dano: 12, cresce: 1.85, espera: 0.72, preco: 18 },
    chinelo: { dano: 14, cresce: 1.85, espera: 1.15, preco: 22 },
    escudo: { dano: 9, cresce: 1.8, espera: 2.4, preco: 20 },
    cristal: { dano: 29, cresce: 1.88, espera: 1.5, preco: 25 }
  };
  const FAMILIAS = Object.keys(ITENS);
  // vida em relação à do papel; v = velocidade; bate = dano no posto; ouro = moedas
  const BICHOS = {
    papel: { vida: 1, r: 14, v: 23, bate: 12, ouro: 2 },
    sino: { vida: 0.6, r: 12, v: 34, bate: 8, ouro: 2 },
    pasta: { vida: 2.6, r: 18, v: 15, bate: 24, ouro: 4 },
    envelope: { vida: 1.3, r: 15, v: 20, bate: 14, ouro: 3 },
    carimbo: { vida: 8, r: 32, v: 11, bate: 40, ouro: 25, chefe: true },
    dragao: { vida: 15, r: 36, v: 10, bate: 45, ouro: 50, chefe: true }
  };
  const PODERES = { bomba: 18, gelo: 14, barreira: 20 };
  const TREINOS = { escudo: [8, 16, 28, 45, 65], apito: [8, 16, 28, 45, 65], moedas: [8, 16, 28, 45, 65], faro: [8, 16, 28, 45, 65] };
  const ABERTOS = [1, 2, 3, 6, 7, 8, 11, 12, 13, 16, 17, 18];
  const ULTIMA = 10;
  const inteiro = (n) => Math.floor(Math.random() * n);
  const sorteia = (a) => a[inteiro(a.length)];
  const item = (f, n) => ({ f, n: n || 1 });

  // aprende: primeira partida da vida, só com um café; o resto chega uma novidade por onda
  function novaPartida(treinos, aprende) {
    const t = treinos || {};
    const p = {
      onda: 1, moedas: 60 + 12 * (t.moedas || 0), extra: false, chance: true, reforco: 0,
      aberto: Array.from({ length: 25 }, (_, i) => ABERTOS.includes(i)),
      grade: new Array(25).fill(null), loja: [], trocas: 0, carga: { bomba: 0, gelo: 0, barreira: 0 }, premios: null
    };
    p.grade[6] = item('cafe'); if (!aprende) { p.grade[8] = item('cafe'); p.grade[17] = item('chinelo'); }
    p.loja = sorteiaLoja(p);
    return p;
  }

  function sorteiaLoja(p) {
    const fams = FAMILIAS.slice().sort(() => Math.random() - 0.5).slice(0, 3);
    // uma das três ofertas costuma combinar com algo que já está na mochila
    const tenho = p.grade.filter((x) => x && x.n <= 2).map((x) => x.f);
    if (tenho.length && !fams.some((f) => tenho.includes(f))) fams[0] = sorteia(tenho);
    return fams.map((f) => {
      const n = p.onda >= 7 && Math.random() < 0.3 ? 3 : p.onda >= 3 && Math.random() < 0.35 ? 2 : 1;
      return { f, n, preco: Math.round(ITENS[f].preco * Math.pow(1.9, n - 1)), vendido: false };
    });
  }
  const precoTroca = (p) => 6 + 4 * p.trocas;
  const precoBolso = (p) => 30 + 12 * (p.aberto.filter(Boolean).length - ABERTOS.length);
  const valorVenda = (x) => Math.round(ITENS[x.f].preco * Math.pow(1.9, x.n - 1) * 0.6);
  const podeAbrir = (p, i) => !p.aberto[i] && VIZ[i].some((v) => p.aberto[v]);
  const junta = (a, b) => !!(a && b && a.f === b.f && a.n === b.n && a.n < NMAX);

  // Move, junta ou troca de lugar. Devolve o que aconteceu.
  function move(p, de, para) {
    if (de === para || !p.aberto[para] || !p.grade[de]) return null;
    const a = p.grade[de], b = p.grade[para];
    if (!b) { p.grade[para] = a; p.grade[de] = null; return 'moveu'; }
    if (junta(a, b)) { p.grade[para] = item(b.f, b.n + 1); p.grade[de] = null; return 'juntou'; }
    p.grade[para] = a; p.grade[de] = b; return 'trocou';
  }
  // Lugar de um item novo: espaço livre ou, com a mochila cheia, em cima de um igual.
  function guarda(p, novo) {
    let i = p.aberto.findIndex((a, k) => a && !p.grade[k]);
    if (i >= 0) { p.grade[i] = novo; return i; }
    i = p.grade.findIndex((x) => junta(x, novo));
    if (i >= 0) p.grade[i] = item(novo.f, novo.n + 1);
    return i;
  }
  function compra(p, k) {
    const o = p.loja[k];
    if (!o || o.vendido) return { erro: 'vendido' };
    if (p.moedas < o.preco) return { erro: 'moedas' };
    const i = guarda(p, item(o.f, o.n));
    if (i < 0) return { erro: 'cheia' };
    p.moedas -= o.preco; o.vendido = true;
    return { lugar: i };
  }

  function bonus(p, treinos) {
    const t = treinos || {};
    const b = Array.from({ length: 25 }, () => ({ vel: 1, dano: 1, crit: 0.05 + 0.03 * (t.faro || 0) }));
    let escudo = 100 + 15 * (t.escudo || 0) + p.reforco, cura = 0, poder = 0;
    p.grade.forEach((x, i) => {
      if (!x) return;
      if (x.f === 'escudo') { escudo += Math.round(22 * Math.pow(1.6, x.n - 1)); cura += 0.5 * x.n; }
      for (const v of VIZ[i]) {
        if (!p.grade[v]) continue;
        if (x.f === 'cafe') b[v].vel += 0.12 * x.n;
        if (x.f === 'escudo') b[v].dano += 0.12 * x.n;
        if (x.f === 'cristal') b[v].crit += 0.08 * x.n;
      }
    });
    p.grade.forEach((x, i) => {
      if (!x) return;
      const d = ITENS[x.f];
      b[i].crit = Math.min(0.8, b[i].crit);
      poder += d.dano * Math.pow(d.cresce, x.n - 1) * b[i].dano / d.espera * b[i].vel * (1 + b[i].crit) * (x.f === 'chinelo' ? 1 + 0.35 * (1 + x.n) : 1);
    });
    return { b, escudo, cura, poder: Math.round(poder) };
  }

  const V = { ini: 75, sobe: 1.6, extra: 1.35 };
  const vidaBase = (o) => V.ini * Math.pow(V.sobe, Math.min(o, ULTIMA) - 1) * Math.pow(V.extra, Math.max(0, o - ULTIMA));
  // A lista é sempre a mesma para cada onda: dá para mostrar antes e se preparar.
  function listaDaOnda(o) {
    const l = [], n = o === 1 ? 7 : Math.min(34, 8 + 2 * o);
    for (let i = 0; i < n; i++) {
      if (o >= 6 && i % 5 === 4) l.push('envelope');
      else if (o >= 4 && i % 4 === 3) l.push('pasta');
      else if (o >= 3 && i % 3 === 1) l.push('sino');
      else l.push('papel');
    }
    if (o % 10 === 0) l.splice(Math.floor(n * 0.5), 0, 'dragao');
    else if (o % 5 === 0) l.splice(Math.floor(n * 0.5), 0, 'carimbo');
    return l;
  }
  const premioOnda = (o) => 16 + 5 * o;
  const gemasOnda = (o) => (o % 5 === 0 ? 10 : 2);
  function sorteiaPremios(p) {
    const n = Math.min(4, 1 + Math.floor((p.onda + 1) / 3));
    const op = [{ t: 'item', f: sorteia(FAMILIAS), n }, { t: 'moedas', q: 20 + 6 * p.onda }, { t: 'reforco', q: 15 + 4 * p.onda }, { t: 'poderes' }];
    if (p.aberto.includes(false)) op.push({ t: 'bolso' }, { t: 'bolso' });
    const r = [op[0]], resto = op.slice(1).sort(() => Math.random() - 0.5);
    for (const x of resto) if (r.length < 3 && !r.some((y) => y.t === x.t)) r.push(x);
    return r;
  }
  function aplicaPremio(p, x) {
    if (x.t === 'item') { const i = guarda(p, item(x.f, x.n)); if (i < 0) p.moedas += valorVenda(x); return i; }
    if (x.t === 'moedas') p.moedas += x.q;
    if (x.t === 'reforco') p.reforco += x.q;
    if (x.t === 'poderes') Object.assign(p.carga, PODERES);
    if (x.t === 'bolso') { const i = [7, 12, 2, 17, 5, 10, 9, 14, 0, 4, 15, 19, 22, 21, 23, 20, 24].concat([...Array(25).keys()]).find((k) => podeAbrir(p, k)); if (i >= 0) p.aberto[i] = true; return i; }
    return -1;
  }

  function novaBatalha(p, treinos, avisa) {
    const g = {
      p, t: treinos || {}, avisa: avisa || (() => {}), lista: listaDaOnda(p.onda), nasceu: 0, espera: 0.4, base: vidaBase(p.onda),
      bichos: [], tiros: [], esperas: new Array(25).fill(0).map(() => Math.random() * 0.4), gelo: 0, barreira: 0, apito: 0, tempo: 0, fim: null, ganhou: 0
    };
    recalcula(g); g.vida = g.max;
    return g;
  }
  function recalcula(g) {
    const r = bonus(g.p, g.t), antes = g.max || r.escudo;
    g.b = r.b; g.max = r.escudo; g.cura = r.cura; g.poder = r.poder;
    if (g.vida !== undefined) g.vida = Math.min(g.max, g.vida + Math.max(0, g.max - antes));
  }
  function nasce(g, tipo, x, y) {
    const d = BICHOS[tipo], v = Math.round(g.base * d.vida);
    const b = { tipo, d, vida: v, max: v, x: x === undefined ? 40 + Math.random() * (LARG - 80) : x, y: y === undefined ? -d.r : y, fase: Math.random() * 6, dor: 0, firme: 0, chama: 3, vivo: true };
    b.x0 = b.x; g.bichos.push(b); return b;
  }
  function alvo(g, forte, fora) {
    let m = null, nota = -1e9;
    for (const b of g.bichos) {
      if (!b.vivo || b === fora || b.y < -4) continue;
      const s = forte ? b.vida : b.y;
      if (s > nota) { nota = s; m = b; }
    }
    return m;
  }
  function fere(g, b, dano, o) {
    if (!b.vivo) return;
    o = o || {};
    // pasta é grossa: café e chinelo fazem metade. Chinelo pega sino em dobro.
    let fator = 1;
    if (b.tipo === 'pasta' && (o.f === 'cafe' || o.f === 'chinelo')) fator = 0.5;
    if (b.tipo === 'sino' && o.f === 'chinelo') fator = 2;
    const d = Math.max(1, Math.round(dano * fator));
    b.vida -= d; b.dor = 0.12;
    // empurrão tem descanso por inimigo: sem isso, muitas armas prendiam a fila para sempre
    if (o.empurra && !b.d.chefe && (o.forca || b.firme <= 0)) { b.y = Math.max(-b.d.r, b.y - o.empurra); b.firme = 1.6; }
    g.avisa('dano', { b, d, crit: o.crit, fator });
    if (b.vida > 0) return;
    b.vivo = false; g.p.moedas += b.d.ouro; g.ganhou += b.d.ouro;
    if (!o.semCarga) for (const k in PODERES) {
      const antes = g.p.carga[k];
      g.p.carga[k] = Math.min(PODERES[k], antes + (b.d.chefe ? 4 : 1));
      if (antes < PODERES[k] && g.p.carga[k] === PODERES[k]) g.avisa('carregou', k);
    }
    g.avisa('morreu', b);
    if (b.tipo === 'envelope') { nasce(g, 'papel', Math.max(20, b.x - 18), b.y - 6).vida *= 0.6; nasce(g, 'papel', Math.min(LARG - 20, b.x + 18), b.y - 6).vida *= 0.6; }
  }
  function atira(g, dt) {
    for (let i = 0; i < 25; i++) {
      const x = g.p.grade[i]; if (!x) continue;
      g.esperas[i] -= dt * g.b[i].vel;
      if (g.esperas[i] > 0) continue;
      const a = alvo(g, x.f === 'cristal'); if (!a) { g.esperas[i] = 0.05; continue; }
      const d = ITENS[x.f], crit = Math.random() < g.b[i].crit;
      const dano = d.dano * Math.pow(d.cresce, x.n - 1) * g.b[i].dano * (crit ? 2 : 1);
      if (x.f === 'escudo') {
        const perto = g.bichos.filter((b) => b.vivo && b.y > LINHA * 0.42);
        if (!perto.length) { g.esperas[i] = 0.05; continue; }
        g.avisa('onda', {}, i); perto.forEach((b) => fere(g, b, dano, { crit, empurra: 10 + 2 * x.n, f: x.f }));
      } else if (x.f === 'cristal') { g.avisa('raio', { x: a.x, y: a.y, crit }, i); fere(g, a, dano, { crit, f: x.f }); }
      else { g.tiros.push({ f: x.f, x: LARG / 2 + (i % 5 - 2) * 9, y: LINHA + 14, alvo: a, dano, crit, pulos: x.f === 'chinelo' ? 1 + x.n : 0, v: x.f === 'cafe' ? 330 : 270, vivo: true }); g.avisa('tiro', x.f, i); }
      g.esperas[i] = d.espera;
    }
  }
  function passo(g, dt) {
    if (g.fim) return;
    g.tempo += dt; g.gelo = Math.max(0, g.gelo - dt); g.barreira = Math.max(0, g.barreira - dt); g.apito = Math.max(0, g.apito - dt);
    if (g.cura) g.vida = Math.min(g.max, g.vida + g.cura * dt);
    if (g.nasceu < g.lista.length && g.gelo <= 0 && (g.espera -= dt) <= 0) {
      const tipo = g.lista[g.nasceu++];
      nasce(g, tipo, BICHOS[tipo].chefe ? LARG / 2 : undefined); if (BICHOS[tipo].chefe) g.avisa('chefe', tipo);
      g.espera = Math.max(0.5, 1.25 - g.p.onda * 0.055);
    }
    atira(g, dt);
    for (const t of g.tiros) {
      if (!t.alvo.vivo) { t.alvo = alvo(g, false); if (!t.alvo) { t.vivo = false; continue; } }
      const dx = t.alvo.x - t.x, dy = t.alvo.y - t.y, d = Math.hypot(dx, dy), anda = t.v * dt;
      if (d > anda + t.alvo.d.r * 0.6) { t.x += dx / d * anda; t.y += dy / d * anda; continue; }
      const b = t.alvo; fere(g, b, t.dano, { crit: t.crit, empurra: t.f === 'chinelo' ? 5 : 0, f: t.f });
      const prox = t.pulos-- > 0 ? alvo(g, false, b) : null;
      if (prox) { t.alvo = prox; t.dano *= 0.8; } else t.vivo = false;
    }
    g.tiros = g.tiros.filter((t) => t.vivo);
    for (const b of g.bichos.slice()) {
      if (!b.vivo) continue;
      b.dor = Math.max(0, b.dor - dt); b.firme = Math.max(0, b.firme - dt);
      if (g.gelo > 0) continue;
      b.fase += dt; b.y += b.d.v * dt * (1 + Math.min(g.p.onda, 14) * 0.02);
      if (b.tipo === 'sino') b.x = Math.max(16, Math.min(LARG - 16, b.x0 + Math.sin(b.fase * 3) * 34));
      if (b.d.chefe && (b.chama -= dt) <= 0 && b.y > 20) { b.chama = 4.5; const q = b.tipo === 'dragao' ? ['sino', 'papel'] : ['papel']; q.forEach((k, n) => nasce(g, k, b.x + (n ? 40 : -40), b.y)); g.avisa('chamou', b); }
      if (b.y + b.d.r * 0.6 < LINHA) continue;
      const barrou = g.barreira > 0;
      if (!barrou) g.vida = Math.max(0, g.vida - b.d.bate);
      g.avisa('bateu', { b, barrou });
      if (b.d.chefe) b.y = LINHA * 0.4; else if (barrou) b.y -= 60; else b.vivo = false;
      if (g.vida <= 0) { g.fim = 'perdeu'; g.avisa('perdeu'); return; }
    }
    g.bichos = g.bichos.filter((b) => b.vivo);
    if (g.nasceu >= g.lista.length && !g.bichos.length) { g.fim = 'venceu'; g.avisa('venceu'); }
  }
  function apita(g, x, y) {
    if (g.fim || g.apito > 0) return null;
    g.apito = 0.22;
    let m = null, perto = 44;
    for (const b of g.bichos) { if (!b.vivo) continue; const d = Math.hypot(b.x - x, b.y - y) - b.d.r; if (d < perto) { perto = d; m = b; } }
    if (m) fere(g, m, g.base * 0.16 * (1 + 0.25 * (g.t.apito || 0)), { empurra: 7, f: 'apito' });
    return m;
  }
  function usaPoder(g, k) {
    if (g.fim || g.p.carga[k] < PODERES[k]) return false;
    g.p.carga[k] = 0;
    if (k === 'bomba') g.bichos.slice().forEach((b) => fere(g, b, b.d.chefe ? b.max * 0.18 : b.max * 0.6, { crit: true, empurra: 14, forca: true, semCarga: true }));
    if (k === 'gelo') g.gelo = 3.5;
    if (k === 'barreira') { g.vida = Math.min(g.max, g.vida + g.max * 0.3); g.barreira = 3.5; }
    return true;
  }
  function segundaChance(g) {
    g.p.chance = false; g.fim = null; g.vida = g.max; g.barreira = 2;
    g.bichos.slice().forEach((b) => fere(g, b, b.max * (b.d.chefe ? 0.2 : 0.7), { crit: true, empurra: 40, forca: true, semCarga: true }));
  }

  const R = { V, LARG, LINHA, NMAX, VIZ, ITENS, FAMILIAS, BICHOS, PODERES, TREINOS, ULTIMA, novaPartida, sorteiaLoja, precoTroca, precoBolso, valorVenda, podeAbrir, junta, move, guarda, compra, bonus, listaDaOnda, premioOnda, gemasOnda, sorteiaPremios, aplicaPremio, novaBatalha, recalcula, passo, apita, usaPoder, segundaChance, item };
  if (typeof module !== 'undefined' && module.exports) module.exports = R; else raiz.R = R;
})(this);
