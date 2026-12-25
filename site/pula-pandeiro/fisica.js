// Regras do Pula Pandeiro, sem tela. Tudo é medido em batidas da música: a fase vale em qualquer andamento.
(function (raiz) {
'use strict';
const PASSOS = 64;            // passos de conta por batida
const ALTO = 9;               // linhas da fase (0 a 8); o teto dos trechos fechados fica em 9
const DT = 1 / PASSOS;
const T_PULO = 0.92, H_PULO = 2.2;
const G = 8 * H_PULO / (T_PULO * T_PULO), V_PULO = 4 * H_PULO / T_PULO, V_MAX = 15;
const V_ZABUMBA = V_PULO * 1.4;
const FOLGA = 9, COIOTE = 6;  // toque adiantado e toque atrasado que o jogo perdoa, em passos

// A ordem desta lista entra no código das fases compartilhadas: só acrescente no fim.
const TIPOS = [
  { id: 'bloco', grupo: 'chao', nome: 'Bloco', solido: 1 },
  { id: 'tabua', grupo: 'chao', nome: 'Tábua', solido: 1 },
  { id: 'cacto', grupo: 'perigo', nome: 'Mandacaru', vira: 1 },
  { id: 'cactinho', grupo: 'perigo', nome: 'Cactinho', vira: 1 },
  { id: 'roda', grupo: 'perigo', nome: 'Roda de espinho' },
  { id: 'zabumba', grupo: 'ajuda', nome: 'Zabumba', vira: 1 },
  { id: 'nota', grupo: 'ajuda', nome: 'Nota no ar' },
  { id: 'estrela', grupo: 'ajuda', nome: 'Estrela' },
  { id: 'mPandeiro', grupo: 'portal', nome: 'Pandeiro', modo: 'pandeiro' },
  { id: 'mPipa', grupo: 'portal', nome: 'Pipa', modo: 'pipa' },
  { id: 'mPiao', grupo: 'portal', nome: 'Pião', modo: 'piao' },
  { id: 'mPeteca', grupo: 'portal', nome: 'Peteca', modo: 'peteca' },
  { id: 'gVira', grupo: 'portal', nome: 'Cabeça para baixo', grav: -1 },
  { id: 'gNormal', grupo: 'portal', nome: 'Volta ao chão', grav: 1 },
  { id: 'vLento', grupo: 'portal', nome: 'Devagar', vel: 3 },
  { id: 'vNormal', grupo: 'portal', nome: 'Normal', vel: 4 },
  { id: 'vRapido', grupo: 'portal', nome: 'Rápido', vel: 5 },
  { id: 'tijolo', grupo: 'chao', nome: 'Tijolo', solido: 1 },
  { id: 'fogueira', grupo: 'perigo', nome: 'Fogueira', vira: 1 },
  { id: 'coqueiro', grupo: 'enfeite', nome: 'Coqueiro' },
  { id: 'casa', grupo: 'enfeite', nome: 'Casinha' },
  { id: 'bandeira', grupo: 'enfeite', nome: 'Bandeirinhas' },
  { id: 'flor', grupo: 'enfeite', nome: 'Flor' },
  { id: 'passaro', grupo: 'enfeite', nome: 'Passarinho' },
];
const T = {}; TIPOS.forEach((t, i) => { t.i = i; T[t.id] = i; });
const deco = (t) => TIPOS[t].grupo === 'enfeite', portal = (t) => TIPOS[t].grupo === 'portal';

// objs: [{t, x, y, f}]. Devolve a fase pronta para a conta.
function monta(objs) {
  const cols = [], portais = [], estrelas = [];
  let mx = 0;
  objs.forEach((o, i) => {
    if (o.x > mx) mx = o.x;
    if (deco(o.t)) return;
    if (portal(o.t)) { portais.push(o); return; }
    if (o.t === T.estrela) estrelas.push(i);
    for (let c = o.x - 1; c <= o.x + 1; c++) if (c >= 0) (cols[c] || (cols[c] = [])).push(i);
  });
  portais.sort((a, b) => a.x - b.x);
  const fim = Math.max(32, Math.ceil((mx + 5) / 4) * 4);
  return { objs, cols, portais, estrelas, fim };
}

// Posição do centro do jogador em cada batida, contando os portais de velocidade.
function velEm(F, cx) { let v = 4; for (const p of F.portais) { if (p.x + 0.5 > cx) break; if (TIPOS[p.t].vel) v = TIPOS[p.t].vel; } return v; }
function batidaDe(F, cx) {
  let b = 0, x = 0, v = 4;
  for (const p of F.portais) { const u = TIPOS[p.t].vel; if (!u) continue; const px = p.x + 0.5; if (px >= cx) break; b += (px - x) / v; x = px; v = u; }
  return b + (cx - x) / v;
}
function xDaBatida(F, bat) {
  let b = 0, x = 0, v = 4;
  for (const p of F.portais) { const u = TIPOS[p.t].vel; if (!u) continue; const px = p.x + 0.5, d = (px - x) / v; if (b + d >= bat) break; b += d; x = px; v = u; }
  return x + (bat - b) * v;
}

function nasce(F, cx) {
  const s = { cx: cx || 0, y: 0, vy: 0, g: 1, modo: 'pandeiro', vel: 4, chao: true, longe: 0, segura: false, novo: 0, pi: 0, ult: -1, n: 0, morto: false, fim: false, ev: 0, est: 0 };
  while (s.pi < F.portais.length && F.portais[s.pi].x + 0.5 <= s.cx) aplica(s, F.portais[s.pi++]);
  if (s.modo === 'pipa' || s.modo === 'peteca') { s.y = 4; s.chao = false; }
  else if (s.g < 0) s.y = ALTO - 1;
  // se nascer dentro de algo, procura o primeiro lugar livre
  if (cx > 0) { const cabe = (y) => { const t = { ...s, y, vy: 0 }; colide(F, t); return !t.morto && !perto(F, s.cx, y); };
    if (!cabe(s.y)) for (let k = 1; k < ALTO * 2; k++) { const y = s.y + s.g * k * 0.5; if (y >= 0 && y <= ALTO - 1 && cabe(y)) { s.y = y; s.chao = false; break; } } }
  return s;
}
function perto(F, cx, y) { const c = Math.floor(cx); for (let k = c - 1; k <= c + 2; k++) for (const i of F.cols[k] || []) { const o = F.objs[i]; if (TIPOS[o.t].grupo === 'perigo' && Math.abs(o.x + 0.5 - cx) < 1.6 && Math.abs(o.y - y) < 1.3) return true; } return false; }
function aplica(s, p) {
  const t = TIPOS[p.t];
  if (t.modo && t.modo !== s.modo) { s.modo = t.modo; s.novo = 0; s.vy *= 0.5; if (t.modo === 'pipa' || t.modo === 'peteca') s.g = 1; if (s.y > ALTO - 1) s.y = ALTO - 1; s.ev |= 16; }
  if (t.grav && t.grav !== s.g) { s.g = t.grav; s.vy *= 0.5; s.chao = false; if (s.y > ALTO - 1) s.y = ALTO - 1; s.ev |= 16; }
  if (t.vel) s.vel = t.vel;
}
// eventos do passo (s.ev): 1 pulou, 2 pousou, 4 zabumba, 8 nota, 16 portal, 32 estrela, 64 morreu, 128 chegou
function colide(F, s) {
  const livre = s.modo === 'pipa' || s.modo === 'peteca', fechado = s.modo !== 'pandeiro' || s.g < 0;
  let chao = false;
  if (s.y <= 0) { s.y = 0; if (s.vy < 0) s.vy = 0; if (s.g > 0) chao = true; }
  if (fechado && s.y >= ALTO - 1) { s.y = ALTO - 1; if (s.vy > 0) s.vy = 0; if (s.g < 0) chao = true; }
  const l = s.cx - 0.4, r = s.cx + 0.4, lista = F.cols[Math.floor(s.cx)];
  if (lista) {
    for (const i of lista) {
      const o = F.objs[i]; if (!TIPOS[o.t].solido) continue;
      if (o.x >= r || o.x + 1 <= l) continue;
      const tab = o.t === T.tabua, topo = o.y + 1, base = tab ? o.y + 0.65 : o.y;
      if (s.g > 0) { const pen = topo - s.y; if (pen >= 0 && pen < 0.45 && s.vy <= 0) { s.y = topo; s.vy = 0; chao = true; continue; } }
      else { const pen = s.y + 1 - base; if (pen >= 0 && pen < 0.45 && s.vy >= 0) { s.y = base - 1; s.vy = 0; chao = true; continue; } }
      if (tab) continue;
      if (s.g > 0 || livre) { const pen = s.y + 1 - o.y; if (pen > 0 && pen < 0.45 && s.vy > 0) { s.y = o.y - 1; s.vy = 0; continue; } }
      if (s.g < 0) { const pen = topo - s.y; if (pen > 0 && pen < 0.45 && s.vy < 0) { s.y = topo; s.vy = 0; continue; } }
    }
    for (const i of lista) {
      const o = F.objs[i], dx = s.cx - o.x, dy = s.y - o.y; // dx: centro do jogador dentro da casa
      switch (o.t) {
        case 0: case 17: if (dx > -0.25 && dx < 1.25 && dy > -0.75 && dy < 0.75) { s.morto = true; s.culpa = i; } break;
        case 2: case 3: case 18: {
          const h = o.t === 2 ? 0.62 : o.t === 3 ? 0.34 : 0.5, m = o.t === 18 ? 0.3 : 0.18;
          if (dx + 0.32 > 0.5 - m && dx - 0.32 < 0.5 + m) { const a = o.f ? 1 - h : 0, b = o.f ? 1 : h; if (dy + 0.88 > a && dy + 0.12 < b) { s.morto = true; s.culpa = i; } } break; }
        case 4: { const ex = dx - 0.5, d2 = ex * ex + dy * dy; if (d2 < 0.92 * 0.92) { s.morto = true; s.culpa = i; } break; }
        case 5: if (s.ult !== i && dx > -0.3 && dx < 1.3 && (o.f ? dy + 1 > 0.65 && dy < 0.9 : dy < 0.35 && dy > -0.9)) { s.ult = i; s.vy = (o.f ? -1 : 1) * V_ZABUMBA; chao = false; s.longe = 99; s.salto = 1; s.ev |= 4; } break;
        case 6: if (s.novo && s.ult !== i && !s.chao && dx > -0.75 && dx < 1.75 && Math.abs(dy) < 1.25) { s.ult = i; s.vy = s.g * V_PULO; s.novo = 0; chao = false; s.longe = 99; s.ev |= 8; } break;
        case 7: { const bit = 1 << F.estrelas.indexOf(i); if (dx > -0.6 && dx < 1.6 && Math.abs(dy) < 1.1 && !(s.est & bit)) { s.est |= bit; s.ev |= 32; } break; }
      }
    }
  }
  return chao;
}
function passo(F, s, aperta) {
  s.ev = 0;
  if (s.morto || s.fim) return s;
  if (aperta && !s.segura) s.novo = FOLGA; else if (!aperta && s.novo) s.novo--;
  s.segura = aperta;
  s.cx += s.vel * DT; s.n++;
  while (s.pi < F.portais.length && F.portais[s.pi].x + 0.5 <= s.cx) aplica(s, F.portais[s.pi++]);
  const pisa = s.chao || s.longe < COIOTE;
  if (s.modo === 'pandeiro') { if (pisa && (aperta || s.novo)) { s.vy = s.g * V_PULO; s.chao = false; s.longe = 99; s.novo = 0; s.ev |= 1; } }
  else if (s.modo === 'piao') { if (pisa && s.novo) { s.g = -s.g; s.vy = s.g * -5; s.chao = false; s.longe = 99; s.novo = 0; s.ev |= 1; } }
  else if (s.modo === 'peteca') { if (s.novo) { s.vy = 7.4; s.chao = false; s.novo = 0; s.ev |= 1; } }
  if (s.modo === 'pipa') { s.vy += (aperta ? 17 : -15) * DT; if (s.vy > 5) s.vy = 5; if (s.vy < -5) s.vy = -5; }
  else { s.vy -= s.g * (s.modo === 'peteca' ? 17 : s.modo === 'piao' ? 24 : G) * DT; if (s.vy > V_MAX) s.vy = V_MAX; if (s.vy < -V_MAX) s.vy = -V_MAX; }
  s.y += s.vy * DT;
  const c = colide(F, s);
  if (c) { if (!s.chao) s.ev |= 2; s.chao = true; s.longe = 0; } else { s.chao = false; if (s.longe < 99) s.longe++; }
  if (F.exige) for (let k = 0; k < F.estrelas.length; k++) if (s.cx > F.objs[F.estrelas[k]].x + 1.7 && !(s.est >> k & 1)) s.morto = true; // só nos testes
  if (s.morto) s.ev |= 64; else if (s.cx >= F.fim) { s.fim = true; s.ev |= 128; }
  return s;
}

// Procura um caminho até o fim. É um gerador: cada next() anda um pedaço, para não travar a tela.
function* resolve(F, de, maxEstados) {
  const PAC = 4, LIM = maxEstados || 420;
  let onda = [{ s: nasce(F, de || 0), pai: null, a: false }], longe = 0, melhor = onda[0], k = 0;
  while (onda.length) {
    const prox = new Map();
    for (const n of onda) for (const a of n.a ? [true, false] : [false, true]) {
      const s = { ...n.s }; for (let i = 0; i < PAC && !s.morto && !s.fim; i++) passo(F, s, a);
      if (s.morto) { if (s.cx > longe) { longe = s.cx; melhor = { s, pai: n, a }; } continue; }
      const m = { s, pai: n, a };
      if (s.fim) return { ok: true, no: m, longe: s.cx };
      const fino = s.modo === 'pipa' ? 5 : 8;
      const c = (Math.round(s.y * fino) + 20) * 4096 + (Math.round(s.vy * 1.5) + 40) * 16 + (a ? 1 : 0) + (s.chao ? 2 : 0) + (s.g > 0 ? 4 : 0) + (s.novo ? 8 : 0) + (s.est || 0) * 1e8;
      if (!prox.has(c)) prox.set(c, m);
    }
    onda = [...prox.values()];
    if (onda.length > LIM) { const p = onda.length / LIM, o2 = []; for (let i = 0; i < LIM; i++) o2.push(onda[Math.floor(i * p)]); onda = o2; }
    if (onda.length && onda[0].s.cx > longe) { longe = onda[0].s.cx; melhor = onda[0]; }
    if (++k % 16 === 0) yield longe / F.fim;
  }
  return { ok: false, no: melhor, longe };
}
function caminho(no) { const p = []; for (let n = no; n; n = n.pai) p.push([n.s.cx, n.s.y, n.a ? 1 : 0]); return p.reverse(); }

// Código de compartilhar: cabeçalho e objetos em texto curto.
const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const b64 = (t) => btoa(unescape(encodeURIComponent(t))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const d64 = (t) => decodeURIComponent(escape(atob(t.replace(/-/g, '+').replace(/_/g, '/'))));
function escreve(f) {
  const os = [...f.objs].sort((a, b) => a.x - b.x || a.y - b.y || a.t - b.t); let x = 0, t = '';
  for (const o of os) { let d = o.x - x; while (d > 62) { t += '_'; d -= 62; } t += A[d] + A[o.t * 2 + (o.f ? 1 : 0)] + A[o.y]; x = o.x; }
  return 'PP1.' + b64(JSON.stringify([f.nome, f.musica, f.bpm, f.papel, f.autor || ''])) + '.' + t;
}
function le(txt) {
  const m = /PP1\.([\w-]+)\.([\w-]*)/.exec(txt || ''); if (!m) return null;
  try {
    const [nome, musica, bpm, papel, autor] = JSON.parse(d64(m[1])), objs = []; let x = 0;
    for (let i = 0; i < m[2].length;) { if (m[2][i] === '_') { x += 62; i++; continue; } const k = A.indexOf(m[2][i + 1]), y = A.indexOf(m[2][i + 2]); x += A.indexOf(m[2][i]); i += 3;
      if (k < 0 || !TIPOS[k >> 1] || y < 0 || y >= ALTO || x > LARGO || objs.length >= MAX) return null; objs.push({ t: k >> 1, x, y, f: k & 1 }); }
    return { nome: String(nome || 'Fase sem nome').slice(0, 30), musica: Math.max(0, Math.min(6, musica | 0)), bpm: Math.max(80, Math.min(160, bpm | 0 || 120)), papel: Math.max(0, Math.min(7, papel | 0)), autor: String(autor || '').slice(0, 20), objs };
  } catch (e) { return null; }
}
const LARGO = 1200, MAX = 2500;
const API = { PASSOS, ALTO, TIPOS, T, G, V_PULO, T_PULO, LARGO, MAX, deco, portal, monta, velEm, batidaDe, xDaBatida, nasce, passo, resolve, caminho, escreve, le };
if (typeof module !== 'undefined') module.exports = API; else raiz.Fis = API;
})(typeof self !== 'undefined' ? self : this);
