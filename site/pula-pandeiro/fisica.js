// Regras do Pula Pandeiro, sem tela. Tudo é medido em batidas da música: a fase vale em qualquer andamento.
(function (raiz) {
'use strict';
const PASSOS = 64;            // passos de conta por batida
const ALTO = 9;               // linhas da fase (0 a 8); o teto dos trechos fechados fica em 9
const DT = 1 / PASSOS;
const T_PULO = 0.92, H_PULO = 2.2;
const G = 8 * H_PULO / (T_PULO * T_PULO), V_PULO = 4 * H_PULO / T_PULO, V_MAX = 15;
const V_ZABUMBA = V_PULO * 1.4;
const INV = 26, INV_FOLEGO = 14; // cabeçada do boi e descanso depois dela, em passos
const CARGA = 48;             // passos para o sapo encher de vez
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
  // versão 3
  { id: 'cerca', grupo: 'perigo', nome: 'Cerca' },                       // o boi quebra com a cabeçada; para os outros é parede que derruba
  { id: 'pilao', grupo: 'perigo', nome: 'Pilão', anda: [3, 2], vira: 1 }, // anda: [casas, batidas da volta]; virado = no contratempo
  { id: 'rodaAnda', grupo: 'perigo', nome: 'Roda que sobe', anda: [3, 4], vira: 1 },
  { id: 'balsa', grupo: 'chao', nome: 'Balsa', solido: 1, anda: [2, 4], vira: 1 },
  { id: 'notaAlta', grupo: 'ajuda', nome: 'Nota aguda' },
  { id: 'notaVira', grupo: 'ajuda', nome: 'Nota do avesso' },
  { id: 'tamborim', grupo: 'ajuda', nome: 'Tamborim', vira: 1 },
  { id: 'mPerna', grupo: 'portal', nome: 'Perna de pau', modo: 'perna' },
  { id: 'mBoi', grupo: 'portal', nome: 'Boi', modo: 'boi' },
  { id: 'mSapo', grupo: 'portal', nome: 'Sapo', modo: 'sapo' },
  { id: 'mBoto', grupo: 'portal', nome: 'Boto', modo: 'boto' },
  { id: 'zPerto', grupo: 'efeito', nome: 'Câmera perto', zoom: 1.25 },
  { id: 'zLonge', grupo: 'efeito', nome: 'Câmera longe', zoom: 0.8 },
  { id: 'zNormal', grupo: 'efeito', nome: 'Câmera normal', zoom: 1 },
  { id: 'cen0', grupo: 'efeito', nome: 'Muda cenário', cena: 0 },
  { id: 'cen1', grupo: 'efeito', nome: 'Muda cenário', cena: 1 },
  { id: 'cen2', grupo: 'efeito', nome: 'Muda cenário', cena: 2 },
  { id: 'cen3', grupo: 'efeito', nome: 'Muda cenário', cena: 3 },
  { id: 'cen4', grupo: 'efeito', nome: 'Muda cenário', cena: 4 },
  { id: 'cen5', grupo: 'efeito', nome: 'Muda cenário', cena: 5 },
  { id: 'cen6', grupo: 'efeito', nome: 'Muda cenário', cena: 6 },
  { id: 'cen7', grupo: 'efeito', nome: 'Muda cenário', cena: 7 },
  { id: 'cen8', grupo: 'efeito', nome: 'Muda cenário', cena: 8 },
  { id: 'cen9', grupo: 'efeito', nome: 'Muda cenário', cena: 9 },
  { id: 'cen10', grupo: 'efeito', nome: 'Muda cenário', cena: 10 },
  { id: 'cen11', grupo: 'efeito', nome: 'Muda cenário', cena: 11 },
  { id: 'cen12', grupo: 'efeito', nome: 'Muda cenário', cena: 12 },
  { id: 'cen13', grupo: 'efeito', nome: 'Muda cenário', cena: 13 },
  { id: 'cen14', grupo: 'efeito', nome: 'Muda cenário', cena: 14 },
  { id: 'cen15', grupo: 'efeito', nome: 'Muda cenário', cena: 15 },
  { id: 'cConfete', grupo: 'efeito', nome: 'Confete', clima: 'confete' },
  { id: 'cChuva', grupo: 'efeito', nome: 'Chuva', clima: 'chuva' },
  { id: 'cVagalume', grupo: 'efeito', nome: 'Vaga-lumes', clima: 'vagalume' },
  { id: 'cLimpo', grupo: 'efeito', nome: 'Tempo limpo', clima: '' },
  { id: 'barraca', grupo: 'enfeite', nome: 'Barraca' },
  { id: 'igreja', grupo: 'enfeite', nome: 'Igrejinha' },
  { id: 'balao', grupo: 'enfeite', nome: 'Balão de papel' },
  { id: 'palmeira', grupo: 'enfeite', nome: 'Buriti' },
  // versão 6: Outro Mundo
  { id: 'mPrisma', grupo: 'portal', nome: 'Prisma', modo: 'prisma' },
  { id: 'mGemeos', grupo: 'portal', nome: 'Gêmeos', modo: 'gemeos' },
  { id: 'mSatelite', grupo: 'portal', nome: 'Satélite', modo: 'satelite' },
  { id: 'mDobra', grupo: 'portal', nome: 'Dobra', modo: 'dobra' },
  { id: 'luzA', grupo: 'perigo', nome: 'Luz dourada' }, // só o prisma da mesma cor atravessa; as outras formas passam direto
  { id: 'luzB', grupo: 'perigo', nome: 'Luz azul' },
  { id: 'cen16', grupo: 'efeito', nome: 'Muda cenário', cena: 16 },
  { id: 'cen17', grupo: 'efeito', nome: 'Muda cenário', cena: 17 },
  { id: 'cen18', grupo: 'efeito', nome: 'Muda cenário', cena: 18 },
  { id: 'cen19', grupo: 'efeito', nome: 'Muda cenário', cena: 19 },
];
const T = {}; TIPOS.forEach((t, i) => { t.i = i; T[t.id] = i; });
const deco = (t) => TIPOS[t].grupo === 'enfeite' || TIPOS[t].grupo === 'efeito', efeito = (t) => TIPOS[t].grupo === 'efeito', portal = (t) => TIPOS[t].grupo === 'portal';

// Peças que andam: quanto estão acima da casa delas na batida b. Batida par: embaixo; no meio da volta: lá em cima. Viradas: o contrário.
const altura = (o, b) => { const a = TIPOS[o.t].anda; return a ? a[0] / 2 * (1 - Math.cos((b / a[1] + (o.f ? 0.5 : 0)) * Math.PI * 2)) : 0; };
const NIVEL_AGUA = 4.5;       // onde o boto boia (altura do meio dele)
const PERNA = 3;              // quanto a perna de pau cresce
// Formas do Outro Mundo. Gêmeos: dois pandeiros espelhados na linha do meio (o de cima está em s.y, o de baixo em 8 - s.y). Satélite: sobe e desce em órbita, uma volta a cada 4 batidas; o toque inverte o rumo.
// Dobra: três trilhos de luz; o toque salta para o de cima, e do último volta ao primeiro. Prisma: cada toque troca a cor, e no chão também pula.
const MEIO = 4, ORBITA = 3.4, VOLTA = PASSOS * 4, TRILHOS = [1, 4, 7];
const orbita = (fi) => MEIO + ORBITA * Math.sin(fi / VOLTA * Math.PI * 2), voa = (modo) => modo === 'gemeos' || modo === 'satelite' || modo === 'dobra';
const fechado = (modo, g) => voa(modo) || modo === 'pipa' || modo === 'peteca' || modo === 'piao' || modo === 'boto' || g < 0; // trecho com teto
const solto = (modo) => voa(modo) || modo === 'pipa' || modo === 'peteca' || modo === 'boto' || modo === 'perna'; // formas que não viram de cabeça para baixo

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
  const s = { cx: cx || 0, y: 0, vy: 0, g: 1, modo: 'pandeiro', vel: 4, chao: true, longe: 0, segura: false, novo: 0, pi: 0, ult: -1, n: 0, morto: false, fim: false, ev: 0, est: 0, b: batidaDe(F, cx || 0), inv: 0, car: 0, qx: -9, cor: 0, fi: 0, rumo: 1, tri: 1, de: 4, dn: -99 };
  while (s.pi < F.portais.length && F.portais[s.pi].x + 0.5 <= s.cx) aplica(s, F.portais[s.pi++]);
  if (s.modo === 'pipa' || s.modo === 'peteca' || s.modo === 'boto' || voa(s.modo)) { s.y = MEIO; s.fi = 0; s.tri = 1; s.chao = false; }
  else if (s.g < 0) s.y = ALTO - 1;
  // se nascer dentro de algo, procura o primeiro lugar livre
  if (s.modo === 'dobra' && cx > 0) { for (const k of [1, 0, 2]) { const t = { ...s, y: TRILHOS[k] }; colide(F, t); if (!t.morto && !perto(F, cx, TRILHOS[k])) { s.tri = k; s.y = TRILHOS[k]; break; } } }
  else if (cx > 0 && !voa(s.modo)) { const cabe = (y) => { const t = { ...s, y, vy: 0 }; colide(F, t); return !t.morto && !perto(F, s.cx, y); };
    if (!cabe(s.y)) for (let k = 1; k < ALTO * 2; k++) { const y = s.y + s.g * k * 0.5; if (y >= 0 && y <= ALTO - 1 && cabe(y)) { s.y = y; s.chao = false; break; } } }
  return s;
}
function perto(F, cx, y) { const c = Math.floor(cx); for (let k = c - 1; k <= c + 2; k++) for (const i of F.cols[k] || []) { const o = F.objs[i]; if (TIPOS[o.t].grupo === 'perigo' && Math.abs(o.x + 0.5 - cx) < 1.6 && Math.abs(o.y - y) < 1.3) return true; } return false; }
function aplica(s, p) {
  const t = TIPOS[p.t];
  if (t.modo && t.modo !== s.modo) { s.modo = t.modo; s.novo = 0; s.inv = s.car = 0; s.vy *= 0.5; if (solto(t.modo)) s.g = 1; if (s.y > ALTO - 1) s.y = ALTO - 1; s.ev |= 16; if (voa(t.modo)) entra(s); }
  if (t.grav && t.grav !== s.g && !(t.grav < 0 && solto(s.modo))) { s.g = t.grav; s.vy *= 0.5; s.chao = false; if (s.y > ALTO - 1) s.y = ALTO - 1; s.ev |= 16; }
  if (t.vel) s.vel = t.vel;
}
// chegada numa forma que voa: começa de onde o jogador está
function entra(s) {
  if (s.modo === 'gemeos') { s.y = Math.max(MEIO, s.y); s.vy = 0; } else if (s.modo === 'dobra') { let m = 0; TRILHOS.forEach((y, k) => { if (Math.abs(y - s.y) < Math.abs(TRILHOS[m] - s.y)) m = k; }); s.de = s.y; s.dn = s.n; s.tri = m; s.y = TRILHOS[m]; s.vy = 0; }
  else { s.fi = Math.round(Math.asin(Math.max(-1, Math.min(1, (s.y - MEIO) / ORBITA))) / (Math.PI * 2) * VOLTA); s.rumo = 1; s.y = orbita(s.fi); }
}
// eventos do passo (s.ev): 1 pulou, 2 pousou, 4 zabumba ou tamborim, 8 nota, 16 portal, 32 estrela, 64 morreu, 128 chegou, 256 quebrou cerca (s.qx diz a coluna), 512 sapo começou a encher, 1024 prisma trocou de cor
function colide(F, s) {
  if (s.modo !== 'gemeos') return toca(F, s);
  toca(F, s); if (s.y < MEIO) { s.y = MEIO; if (s.vy < 0) s.vy = 0; } // o de cima
  const m = { ...s, y: 2 * MEIO - s.y, vy: -s.vy }; toca(F, m); s.est = m.est; s.ev = m.ev; s.ult = m.ult; if (m.morto) { s.morto = true; s.culpa = m.culpa; } // o de baixo, no espelho
  const y = 2 * MEIO - m.y; if (Math.abs(y - s.y) > 1e-6) { s.y = Math.max(MEIO, y); s.vy = 0; } return false;
}
function toca(F, s) {
  const livre = solto(s.modo);
  let chao = false;
  if (s.y <= 0) { s.y = 0; if (s.vy < 0) s.vy = 0; if (s.g > 0) chao = true; }
  if (fechado(s.modo, s.g) && s.y >= ALTO - 1) { s.y = ALTO - 1; if (s.vy > 0) s.vy = 0; if (s.g < 0) chao = true; }
  const l = s.cx - 0.4, r = s.cx + 0.4, lista = F.cols[Math.floor(s.cx)];
  if (lista) {
    if (s.modo !== 'satelite' && s.modo !== 'dobra') for (const i of lista) {
      const o = F.objs[i]; if (!TIPOS[o.t].solido) continue;
      if (o.x >= r || o.x + 1 <= l) continue;
      const bal = o.t === T.balsa, tab = o.t === T.tabua || bal, oy = bal ? o.y + altura(o, s.b) : o.y, topo = oy + 1, base = tab ? oy + 0.65 : oy;
      if (bal && s.chao && s.vy <= 0 && s.g > 0 && s.ev === 0 && Math.abs(topo - s.y) < 0.12) { s.y = topo; s.vy = 0; chao = true; continue; }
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
        case 5: if (!voa(s.modo) && s.ult !== i && dx > -0.3 && dx < 1.3 && (o.f ? dy + 1 > 0.65 && dy < 0.9 : dy < 0.35 && dy > -0.9)) { s.ult = i; s.vy = (o.f ? -1 : 1) * V_ZABUMBA; chao = false; s.longe = 99; s.salto = 1; s.ev |= 4; } break;
        case 6: if (!voa(s.modo) && s.novo && s.ult !== i && !s.chao && dx > -0.75 && dx < 1.75 && Math.abs(dy) < 1.25) { s.ult = i; s.vy = s.g * V_PULO; s.novo = 0; chao = false; s.longe = 99; s.ev |= 8; } break;
        case 28: if (!voa(s.modo) && s.novo && s.ult !== i && !s.chao && dx > -0.75 && dx < 1.75 && Math.abs(dy) < 1.25) { s.ult = i; s.vy = s.g * V_PULO * 1.32; s.novo = 0; chao = false; s.longe = 99; s.ev |= 8; } break;
        case 29: if (s.novo && s.ult !== i && !s.chao && !livre && dx > -0.75 && dx < 1.75 && Math.abs(dy) < 1.25) { s.ult = i; s.g = -s.g; s.vy = s.g * -4; s.novo = 0; chao = false; s.longe = 99; s.ev |= 8; } break;
        case 30: if (!voa(s.modo) && s.ult !== i && dx > -0.3 && dx < 1.3 && (o.f ? dy + 1 > 0.65 && dy < 0.9 : dy < 0.35 && dy > -0.9)) { s.ult = i; s.vy = (o.f ? -1 : 1) * V_PULO * 0.76; chao = false; s.longe = 99; s.salto = 1; s.ev |= 4; } break;
        case 24: if (dx > -0.25 && dx < 1.25 && dy > -0.8 && dy < 0.8) { if (o.x === s.qx) break; if (s.modo === 'boi' && s.inv > 0) { s.qx = o.x; s.ev |= 256; } else { s.morto = true; s.culpa = i; } } break;
        case 25: { const d = dy - altura(o, s.b); if (dx > -0.2 && dx < 1.2 && d > -0.78 && d < 0.78) { s.morto = true; s.culpa = i; } break; }
        case 26: { const ex = dx - 0.5, d = dy - altura(o, s.b); if (ex * ex + d * d < 0.92 * 0.92) { s.morto = true; s.culpa = i; } break; }
        case 66: case 67: if (s.modo === 'prisma' && s.cor !== o.t - 66 && dx > 0.05 && dx < 0.95 && dy > -0.85 && dy < 0.85) { s.morto = true; s.culpa = i; } break;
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
  s.cx += s.vel * DT; s.b += DT; s.n++;
  while (s.pi < F.portais.length && F.portais[s.pi].x + 0.5 <= s.cx) aplica(s, F.portais[s.pi++]);
  const pisa = s.chao || s.longe < COIOTE;
  if (s.modo === 'pandeiro') { if (pisa && (aperta || s.novo)) { s.vy = s.g * V_PULO; s.chao = false; s.longe = 99; s.novo = 0; s.ev |= 1; } }
  else if (s.modo === 'prisma') { if (s.novo === FOLGA) { s.cor = 1 - s.cor; s.ev |= 1024; s.novo--; } if (pisa && s.novo) { s.vy = s.g * V_PULO; s.chao = false; s.longe = 99; s.novo = 0; s.ev |= 1; } }
  else if (s.modo === 'satelite') { if (s.novo) { s.rumo = -s.rumo; s.novo = 0; s.ev |= 1; } }
  else if (s.modo === 'dobra') { if (s.novo) { s.de = s.y; s.dn = s.n; s.tri = (s.tri + 1) % 3; s.novo = 0; s.ev |= 1; } }
  else if (s.modo === 'gemeos') { if (s.novo) { s.novo = 0; s.ev |= 1; } }
  else if (s.modo === 'piao') { if (pisa && s.novo) { s.g = -s.g; s.vy = s.g * -5; s.chao = false; s.longe = 99; s.novo = 0; s.ev |= 1; } }
  else if (s.modo === 'peteca') { if (s.novo) { s.vy = 7.4; s.chao = false; s.novo = 0; s.ev |= 1; } }
  else if (s.modo === 'boi') { if (s.inv > -INV_FOLEGO) s.inv--; if (s.novo && s.inv <= -INV_FOLEGO) { s.inv = INV; s.novo = 0; s.ev |= 1; if (pisa) { s.vy = s.g * 5; s.chao = false; s.longe = 99; } } }
  else if (s.modo === 'sapo') { // segura para encher, solta para saltar; toque curto dá um pulinho
    if (pisa && aperta && s.vy * s.g <= 0) { if (!s.car) s.ev |= 512; if (s.car < CARGA) s.car++; }
    else if (pisa && (s.car || s.novo) && !aperta) { s.vy = s.g * V_PULO * (0.66 + 0.68 * s.car / CARGA); s.car = 0; s.novo = 0; s.chao = false; s.longe = 99; s.ev |= 1; }
    else if (!pisa) s.car = 0; }
  if (s.modo === 'perna') { const sobe = aperta && s.y < PERNA; if (sobe && s.chao) s.ev |= 1; if (aperta) { s.vy = sobe ? Math.min(14, (PERNA - s.y) * PASSOS) : 0; if (sobe) s.chao = false; } else s.vy = -14; }
  else if (s.modo === 'boto') { const c = s.y + 0.5, fundo = NIVEL_AGUA - c, a = aperta && fundo > -0.3 ? -26 : Math.max(-20, Math.min(20, fundo * 15)); s.vy += a * DT; if (fundo > 0) s.vy *= 0.985; if (s.vy > 7.5) s.vy = 7.5; if (s.vy < -6.5) s.vy = -6.5; if (aperta && s.novo === FOLGA) { s.novo--; s.ev |= 1; } }
  else if (s.modo === 'gemeos') { s.vy = Math.max(-9, Math.min(9, s.vy + (aperta ? 36 : -36) * DT)); }
  else if (s.modo === 'satelite') { s.fi = (s.fi + s.rumo + VOLTA) % VOLTA; const y = orbita(s.fi); s.vy = (y - s.y) * PASSOS; }
  else if (s.modo === 'dobra') { s.vy = 0; s.y = TRILHOS[s.tri]; }
  else if (s.modo === 'pipa') { s.vy += (aperta ? 17 : -15) * DT; if (s.vy > 5) s.vy = 5; if (s.vy < -5) s.vy = -5; }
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
      const fino = s.modo === 'pipa' || s.modo === 'boto' ? 5 : 8;
      const c = (Math.round(s.y * fino) + 20) * 4096 + (Math.round(s.vy * 1.5) + 40) * 16 + (a ? 1 : 0) + (s.chao ? 2 : 0) + (s.g > 0 ? 4 : 0) + (s.novo ? 8 : 0) + (s.modo === 'boi' ? (s.inv + INV_FOLEGO >> 2) * 8e6 : s.modo === 'sapo' ? (s.car >> 2) * 8e6 : s.modo === 'prisma' ? s.cor * 8e6 : s.modo === 'satelite' ? ((s.rumo > 0 ? s.fi : (VOLTA * 1.5 - s.fi) % VOLTA) >> 2) * 8e6 : 0) + (s.est || 0) * 1e9;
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
  const os = [...f.objs].sort((a, b) => a.x - b.x || a.y - b.y || a.t - b.t); let x = 0, t = '', tres = 0; // PP3: tem peça do Outro Mundo
  for (const o of os) { let d = o.x - x; while (d > 62) { t += '_'; d -= 62; } if (o.t > 61) tres = 1; t += A[d] + A[o.t & 63] + A[o.y + (o.f ? 16 : 0) + (o.t > 63 ? 32 : 0)]; x = o.x; }
  return (tres ? 'PP3.' : 'PP2.') + b64(JSON.stringify([f.nome, f.musica, f.bpm, f.papel, f.autor || ''])) + '.' + t;
}
function le(txt) {
  const m = /PP([123])\.([\w-]+)\.([\w-]*)/.exec(txt || ''); if (!m) return null; const ver = +m.splice(1, 1)[0], dois = ver > 1; // PP1: código da versão 1, continua valendo
  try {
    const [nome, musica, bpm, papel, autor] = JSON.parse(d64(m[1])), objs = []; let x = 0, est = 0;
    for (let i = 0; i < m[2].length;) { if (m[2][i] === '_') { x += 62; i++; continue; } const a = A.indexOf(m[2][i + 1]), c = A.indexOf(m[2][i + 2]), k = a < 0 || c < 0 ? -1 : dois ? (a + (ver > 2 && c & 32 ? 64 : 0)) * 2 + (c >> 4 & 1) : a, y = dois ? c & 15 : c; x += A.indexOf(m[2][i]); i += 3;
      if (k < 0 || !TIPOS[k >> 1] || y < 0 || y >= ALTO || x > LARGO || objs.length >= MAX) return null; if (k >> 1 === T.estrela && ++est > 3) continue; objs.push({ t: k >> 1, x, y, f: k & 1 }); }
    return { nome: String(nome || 'Fase sem nome').slice(0, 40), musica: Math.max(0, Math.min(26, musica | 0)), bpm: Math.max(80, Math.min(170, bpm | 0 || 120)), papel: Math.max(0, Math.min(19, papel | 0)), autor: String(autor || '').slice(0, 20), objs };
  } catch (e) { return null; }
}
const LARGO = 12000, MAX = 20000; // cerca de 15 minutos de mapa
const API = { PASSOS, ALTO, TIPOS, T, G, V_PULO, T_PULO, LARGO, MAX, PERNA, CARGA, INV, NIVEL_AGUA, MEIO, TRILHOS, VOLTA, orbita, voa, altura, fechado, solto, efeito, deco, portal, monta, velEm, batidaDe, xDaBatida, nasce, passo, resolve, caminho, escreve, le };
if (typeof module !== 'undefined') module.exports = API; else raiz.Fis = API;
})(typeof self !== 'undefined' ? self : this);
