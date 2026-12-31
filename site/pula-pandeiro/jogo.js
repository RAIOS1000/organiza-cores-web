// Telas, corrida e progresso do Pula Pandeiro.
(function () {
'use strict';
const { TIPOS, T } = Fis, { PAPEIS, PELES } = Arte, $ = (i) => document.getElementById(i), FASES = Fases.FASES;
const CHAVE = 'pulapandeiro.v1';
const lePuro = (c) => { try { return localStorage.getItem(c); } catch (e) { return null; } }, objeto = (t) => { try { const o = JSON.parse(t); return o && typeof o === 'object' && !Array.isArray(o) ? o : null; } catch (e) { return null; } };
// nunca perder progresso: cópia por dia, volta da cópia se o principal estragar, e o estragado fica guardado
const salvo = (() => {
  const puro = lePuro(CHAVE), o0 = objeto(puro), cop = objeto(lePuro(CHAVE + '.copia')), dia = new Date().toDateString(), velho = cop && objeto(cop.dados), o = o0 && velho && !objeto(JSON.stringify(o0.prog)) ? null : o0;
  try { if (o && Object.keys(o).length && (!cop || cop.dia !== dia)) localStorage.setItem(CHAVE + '.copia', JSON.stringify({ dia, dados: puro })); if (puro && !o) localStorage.setItem(CHAVE + '.estragado', puro); } catch (e) { /* sem espaço para a cópia */ }
  return o || velho || {};
})();
const PADRAO = { prog: {}, pele: 0, chapeu: 0, rastro: 0, queda: 0, musica: 0.9, efeitos: 0.9, atraso: 0, minhas: [], visto: {}, autor: '', calmo: false, contraste: false, vol: 3, abertos: {}, grafico: 'auto' };
const S = Object.assign(JSON.parse(JSON.stringify(PADRAO)), salvo);
for (const k in PADRAO) if (S[k] == null || typeof S[k] !== typeof PADRAO[k] || Array.isArray(S[k]) !== Array.isArray(PADRAO[k])) S[k] = JSON.parse(JSON.stringify(PADRAO[k]));
// o que vier estragado (ou de uma cópia de outra pessoa) não pode travar o jogo nem virar código na tela
function limpa() {
  const n = (v, a, b) => (Number.isFinite(+v) ? Math.max(a, Math.min(b, +v)) : a), dic = (o) => o && typeof o === 'object' && !Array.isArray(o), ids = new Set();
  for (const i of Object.keys(S.prog)) { const p = S.prog[i]; if (!/^\d+$/.test(i) || !dic(p)) { delete S.prog[i]; continue; } if (p.melhor != null) p.melhor = Math.floor(n(p.melhor, 0, 100)); if (p.est != null) p.est &= 7; }
  S.minhas = S.minhas.filter((m) => dic(m) && typeof m.codigo === 'string'); S.minhas.forEach((m, i) => { if (!/^\w+$/.test(m.id) || ids.has(String(m.id))) m.id = Date.now().toString(36) + 'r' + i; m.id = String(m.id); ids.add(m.id); m.melhor = Math.floor(n(m.melhor, 0, 100)); if (m.versoes && !(Array.isArray(m.versoes) && m.versoes.every(dic))) delete m.versoes; });
  const V = window.Visual || {}; for (const [k, l] of [['pele', PELES], ['chapeu', V.CHAPEUS], ['rastro', V.RASTROS], ['queda', V.QUEDAS]]) if (!Number.isInteger(S[k]) || S[k] < 0 || (l && S[k] >= l.length)) S[k] = 0;
  S.musica = n(S.musica, 0, 1); S.efeitos = n(S.efeitos, 0, 1); S.atraso = n(S.atraso, 0, 300); S.vol = Math.floor(n(S.vol, 0, 3)); S.autor = S.autor.slice(0, 20);
}
limpa(); if (!S.visto.v6) { S.visto.v6 = 1; S.vol = 3; } // o jogo agora abre no Outro Mundo
Futuro.nivel = () => Luz.nivel(S.grafico);
let cheio = false, ultTxt = lePuro(CHAVE);
const grava = () => { const t = JSON.stringify(S); try { localStorage.setItem(CHAVE, t); } catch (e) { for (const k of ['.antes', '.estragado']) localStorage.removeItem(CHAVE + k); localStorage.setItem(CHAVE, t); } ultTxt = t; }; // sem espaço: solta as cópias velhas e tenta de novo
const guarda = () => { try { grava(); cheio = false; return true; } catch (e) { if (!cheio) avisa('Este aparelho não deixou salvar. Copie o código da fase para não perder.'); cheio = true; return false; } };
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ST = (sim) => `<svg class="st${sim ? ' sim' : ''}" viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.2 6.6.8-4.9 4.6 1.3 6.7L12 17.5l-5.9 3.3 1.3-6.7L2.5 9.5l6.6-.8z"/></svg>`;
const bits = (n) => { let c = 0; n >>>= 0; while (n) { c += n & 1; n >>>= 1; } return c; };
const totalEstrelas = () => Object.keys(S.prog).reduce((a, i) => a + (+i < 32 ? bits((S.prog[i] || {}).est || 0) : 0), 0);
const cheia = (i) => (S.prog[i] || {}).melhor >= 100, papelDe = (k) => (PAPEIS[k] ? k : (k | 0) % 8), somDe = (f) => Mus.SONGS[f.musica] || Mus.SONGS[0];
const prefere = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)'), calmo = () => !!(S.calmo || (prefere && prefere.matches)), veste = () => { document.body.classList.toggle('calmo', calmo()); };
// guardar e trazer o progresso inteiro em texto (a tela de ajuda usa)
const b64 = (s) => btoa(unescape(encodeURIComponent(s))), d64 = (s) => decodeURIComponent(escape(atob(s)));
const exporta = () => 'PPS1.' + b64(JSON.stringify(S)) + '.';
function importa(txt) { // junta com o que já existe: fica sempre o melhor dos dois
  const m = /PPS1\.([\w+/=]+)/.exec(String(txt || '').replace(/\s+/g, '')); if (!m) return false; let o; try { o = objeto(d64(m[1])); } catch (e) { return false; } if (!o || !objeto(JSON.stringify(o.prog))) return false;
  try { localStorage.setItem(CHAVE + '.antes', JSON.stringify(S)); } catch (e) { /* sem espaço */ }
  const { prog, minhas, visto, abertos, ...resto } = o;
  for (const i in prog) { if (!/^\d+$/.test(i)) continue; const a = S.prog[i] || (S.prog[i] = {}), b = prog[i] || {}; for (const k of ['melhor', 'est', 'passou', 'brincou']) if (k in b) a[k] = k === 'est' ? (a.est || 0) | (b.est | 0) : k === 'melhor' ? Math.max(a.melhor || 0, +b.melhor || 0) : a[k] || b[k]; }
  for (const f of Array.isArray(minhas) ? minhas : []) if (f && Fis.le(f.codigo) && !S.minhas.some((x) => x.codigo === f.codigo)) S.minhas.push({ ...f, id: S.minhas.some((x) => x.id === f.id) || !/^\w+$/.test(f.id) ? Date.now().toString(36) + S.minhas.length : f.id });
  Object.assign(S.visto, objeto(JSON.stringify(visto)) || {}); Object.assign(S.abertos, objeto(JSON.stringify(abertos)) || {});
  const mescla = (x, y) => { if (typeof x === 'number' && typeof y === 'number') return Math.max(x, y); if (x && y && typeof x === 'object' && typeof y === 'object' && !Array.isArray(x) && !Array.isArray(y)) { for (const k of Object.keys(y)) if (k !== '__proto__') x[k] = mescla(x[k], y[k]); return x; } return x ?? y; };
  for (const r of ['desafios', 'ajuda']) if (resto[r]) { S[r] = mescla(S[r], resto[r]); delete resto[r]; }
  for (const k in resto) if (k !== '__proto__') if (!(k in PADRAO) || typeof resto[k] === typeof PADRAO[k]) S[k] = resto[k];
  limpa();
  Mus.cfg.musica = S.musica; Mus.cfg.efeitos = S.efeitos; Mus.volumes(); veste(); guarda(); atualiza(); return true;
}
// jogo aberto em duas abas: o que a outra guardou entra aqui, para uma não apagar o progresso da outra
function daOutra() {
  const t = lePuro(CHAVE); if (!t || t === ultTxt) return; const o = objeto(t); if (!o || !objeto(JSON.stringify(o.prog))) return; ultTxt = t; const dic = (x) => x && typeof x === 'object' && !Array.isArray(x);
  const copia = (a, b) => { for (const k of Object.keys(a)) if (!(k in b)) delete a[k]; for (const k of Object.keys(b)) if (dic(a[k]) && dic(b[k])) copia(a[k], b[k]); else if (Array.isArray(a[k]) && Array.isArray(b[k])) a[k].splice(0, a[k].length, ...b[k]); else a[k] = b[k]; };
  for (const i in o.prog) { const a = S.prog[i] || (S.prog[i] = {}), b = o.prog[i]; if (!dic(b)) continue; a.est = (a.est || 0) | (b.est | 0); a.melhor = Math.max(a.melhor || 0, +b.melhor || 0); if (b.passou) a.passou = true; if (b.brincou) a.brincou = 1; }
  for (const f of Array.isArray(o.minhas) ? o.minhas : []) { if (!dic(f)) continue; const m = S.minhas.find((x) => x.id === f.id); if (!m) S.minhas.push(f); else if (!(cena === 'editor' && window.Editor && Editor.E && Editor.E.m === m)) { const mesma = m.codigo === f.codigo, melhor = m.melhor || 0, passou = m.passou; Object.assign(m, f); if (mesma) { m.melhor = Math.max(melhor, f.melhor || 0); m.passou = passou || f.passou; } } }
  const des = JSON.parse(JSON.stringify(S.desafios || {})); for (const k of ['visto', 'abertos', 'premios', 'desafios', 'ajuda']) if (dic(o[k])) { if (dic(S[k])) copia(S[k], o[k]); else S[k] = o[k]; } if (window.Desafios) Desafios.junta(des);
  for (const k in PADRAO) if (typeof PADRAO[k] !== 'object' && typeof o[k] === typeof PADRAO[k]) S[k] = o[k];
  limpa(); Mus.cfg.musica = S.musica; Mus.cfg.efeitos = S.efeitos; Mus.volumes(); veste(); atualiza(); if (cena === 'minhas') minhas();
}
window.addEventListener('storage', (e) => { if (e.key === CHAVE) daOutra(); }); window.addEventListener('pageshow', (e) => { if (e.persisted) daOutra(); });
Mus.cfg.musica = S.musica; Mus.cfg.efeitos = S.efeitos;

// ---------- telas e painéis ----------
let cena = 'casa';
function vai(n) { { const f = n === 'jogo' && J ? J.f.papel > 15 : (S.vol | 0) === 3, fora = n !== 'casa' && n !== 'jogo'; document.body.classList.toggle('futuro', f && !fora); document.body.classList.toggle('iris', f && fora); } if (n !== 'jogo') { acordado(false); if (Mus.brilho) Mus.brilho(0); } cena = n; for (const c of document.querySelectorAll('.cena')) c.hidden = c.id !== n; if (n === 'casa') casa(); if (n === 'minhas') minhas(); if (telas[n]) telas[n](); if (n !== 'jogo' && n !== 'editor') Mus.para(); }
// ---------- encaixe dos módulos (prêmios, desafios, ajuda) ----------
const ouve = [], resumos = [], atalhos = [], telas = {};
const on = (fn) => { ouve.push(fn); };
let ultCriou = 0; // a mesma criação pode ser avisada aqui e no editor: conta uma vez só
const emite = (tipo, d) => { if (tipo === 'criou') { const t = Date.now(); if (t - ultCriou < 1500) return; ultCriou = t; } for (const f of ouve) try { f(tipo, d || {}); } catch (e) { console.error(e); } };
const resumo = (fn) => { resumos.push(fn); };
function novaTela(id, titulo, aoAbrir) {
  const m = document.createElement('main'); m.className = 'cena tela'; m.id = id; m.hidden = true;
  m.innerHTML = `<header><button class="redondo" aria-label="Voltar"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><h2>${esc(titulo)}</h2></header><div class="rola"></div>`;
  m.querySelector('button').onclick = () => vai('casa'); document.body.insertBefore(m, $('veu')); const r = m.lastElementChild; telas[id] = () => aoAbrir && aoAbrir(r); return r;
}
function atalho(a) { const i = atalhos.findIndex((x) => x.id === a.id); if (i >= 0) atalhos[i] = a; else atalhos.push(a); poeAtalhos(); }
function poeAtalhos() { const l = atalhos.filter((a) => (a.onde || 'casa') === 'casa'); $('atalhos').classList.toggle('muitos', l.length > 5); $('atalhos').innerHTML = l.map((a, i) => { let s = ''; try { s = (a.selo && a.selo()) || ''; } catch (e) { /* módulo ainda sem dados */ } return `<button data-k="${i}">${a.svg || ''}<span>${a.nome}</span>${s ? `<em>${s}</em>` : ''}</button>`; }).join(''); for (const b of $('atalhos').children) b.onclick = () => l[+b.dataset.k].ao(); }
const atualiza = () => { if (cena === 'casa') casa(); };
let fechaCom = null;
function painel(html, liga, aoFechar) {
  $('painel').innerHTML = (aoFechar === false ? '' : '<button class="fecha" aria-label="Fechar"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>') + html; $('veu').hidden = false; $('painel').scrollTop = 0; fechaCom = aoFechar; $('painel').classList.remove('firme');
  const f = $('painel').querySelector('.fecha'); if (f) f.onclick = () => fecha(true); for (const b of $('painel').querySelectorAll('[data-a]')) b.onclick = () => liga[b.dataset.a](b);
  if (!veioDe) veioDe = document.activeElement; for (const c of document.querySelectorAll('.cena')) c.inert = true;
  const p = $('painel').querySelector('.principal') || $('painel').querySelector('button'); if (p) p.focus({ preventScroll: true });
}
let veioDe = null;
function fecha(x) { $('veu').hidden = true; for (const c of document.querySelectorAll('.cena')) c.inert = false; if (veioDe && veioDe.isConnected && cena !== 'jogo') veioDe.focus({ preventScroll: true }); veioDe = null; const f = fechaCom; fechaCom = null; if (x && f) f(); }
$('veu').onclick = (e) => { if (e.target === $('veu') && fechaCom !== false) fecha(true); };
let tAv; function avisa(t, s) { $('aviso').textContent = t; $('aviso').hidden = false; clearTimeout(tAv); tAv = setTimeout(() => ($('aviso').hidden = true), (s || 3.2) * 1000); }
document.querySelectorAll('[data-ir]').forEach((b) => (b.onclick = () => vai(b.dataset.ir)));

let nit = 2, conta = 0, soma = 0; // nitidez: baixa sozinha, entre uma tentativa e outra, se o aparelho não acompanhar
const dprDe = () => Math.min(nit, window.devicePixelRatio || 1);
const folego = (dt) => { soma += dt; conta++; }, respira = () => { const m = soma / conta; if (conta > 150 && ((m > 0.0205 && m < 0.031) || m > 0.037) && nit > 1.3) nit = nit > 1.6 ? 1.5 : 1.25; soma = conta = 0; };
function ajusta(c) { const r = c.getBoundingClientRect(), d = dprDe(), w = Math.round(r.width * d), h = Math.round(r.height * d); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return { g, W: r.width, H: r.height, dpr: d }; }
// segura a tela acesa enquanto joga
let vigia = null, querVigia = false; async function acordado(sim) { querVigia = sim; try { if (sim && !vigia && navigator.wakeLock) { const w = await navigator.wakeLock.request('screen'); vigia = w; w.addEventListener('release', () => { if (vigia === w) vigia = null; }); if (!querVigia) w.release(); } else if (!sim && vigia) { const w = vigia; vigia = null; w.release(); } } catch (e) { /* aparelho não deixa */ } }
let pediuGuarda = false; const pedeGuarda = () => { if (pediuGuarda) return; pediuGuarda = true; try { navigator.storage && navigator.storage.persist && navigator.storage.persist().catch(() => {}); } catch (e) { /* sem suporte */ } };
const prontas = new Map(); // fase pronta para jogar
const pronta = (f) => Arte.prepara(Fis.monta(f.objs), f.papel);
function capa(c, f, cx, u) { const F = f.id ? pronta(f) : prontas.get(f) || (prontas.set(f, pronta(f)), prontas.get(f)); const d = 2, W = 168, H = 150; c.width = W * d; c.height = H * d; const g = c.getContext('2d'); g.scale(d, d); const k = papelDe(F.kEm ? F.kEm(cx) : f.papel), v = { W, H, u: u || 21, dpr: d, ox: 52, chaoY: H - 20, camX: cx, camY: 0, k, bat: 0.4, calmo: true, contraste: S.contraste }; Arte.mundo(g, F, v);
  const s = { modo: 'pandeiro', g: 1, vy: 0, y: 1.9 }; for (const p of F.portais) if (p.x <= cx) { const t = TIPOS[p.t]; if (t.modo) s.modo = t.modo; if (t.grav) s.g = t.grav; } if (s.modo !== 'pandeiro' && s.modo !== 'prisma') s.y = s.modo === 'gemeos' ? 5.4 : 4; Arte.jogador(g, s, v.ox, v.chaoY - (s.y + 0.5) * v.u, v.u * 1.25, PELES[S.pele], k, 1, -0.2, { boca: 'canta', chapeu: S.chapeu }); }
// tela inicial viva: a feira com o pandeiro pulando em cima do nome do jogo
let quadroCasa = 0, ultCasa = 0;
function festa(t) {
  if (cena !== 'casa') return; const parado = calmo(); if (!parado) quadroCasa = requestAnimationFrame(festa); if (t && t - ultCasa < 30) return; ultCasa = t;
  const { g, W, H, dpr } = ajusta($('casaFundo')), seg = (performance.now() / 1000) % 3600, fut = S.vol === 3, kc = fut ? 16 : 0, P = PAPEIS[kc], deit = W > H && H < 561, cy = Math.round(H * (deit ? 0.88 : 0.8)), u = 36, camX = parado ? 3 : seg * 0.55;
  Arte.fundo(g, kc, W, H, cy, camX, u, dpr, seg, false, deit ? 0 : Math.min(cy, W * 1.75)); const s = Cen.solo(kc, Math.round(u * dpr)), LL = Cen.SOLO_L * u; let x = -((camX * u) % LL); for (; x < W; x += LL) g.drawImage(s, x, cy, LL + 0.7, Cen.SOLO_H * u);
  const nome = document.querySelectorAll('#casa h1 span'), a = nome[0].getBoundingClientRect(), b = nome[1].getBoundingClientRect(), R = Math.min(a.height * 0.46, 46), emLinha = Math.abs(a.top - b.top) < 8; if (emLinha) return;
  const bt = parado ? 0.5 : seg * 1.8, passo = Math.floor(bt), f = bt - passo, lado = [0, 1, 2, 1][passo % 4], prox = [0, 1, 2, 1][(passo + 1) % 4], xs = [b.left + b.width * 0.1, (b.left + b.right) / 2, b.right - b.width * 0.1], topoDe = (i) => (i === 1 ? a.top + a.height * 0.12 : b.top + b.height * 0.14), pos = (q) => { const i = Math.floor(q), fr = q - i, l = [0, 1, 2, 1][((i % 4) + 4) % 4], p = [0, 1, 2, 1][((i + 1) % 4 + 4) % 4], y0 = topoDe(l), y1 = topoDe(p); return [xs[l] + (xs[p] - xs[l]) * fr, y0 + (y1 - y0) * fr - R - 4 * fr * (1 - fr) * R * 1.35]; };
  const [px, py] = pos(bt), dir = Math.sign(xs[prox] - xs[lado]) || 1, q = []; if (!parado) for (let i = 11; i >= 0; i--) q.push(...pos(bt - i * 0.045)); Arte.fitas(g, q, R / 0.62, P, seg);
  const amassa = f < 0.12 ? 1 - f / 0.12 : f > 0.92 ? (f - 0.92) / 0.08 : 0, st = { modo: 'pandeiro', g: 1, vy: 0, chao: 1 }; Arte.jogador(g, st, px, py, R / 0.47, PELES[S.pele], kc, seg, dir * bt * 2, { sx: 1 + amassa * 0.14 - (1 - amassa) * 0.03, sy: 1 - amassa * 0.16 + (1 - amassa) * 0.03, chapeu: S.chapeu, boca: f > 0.12 && f < 0.8 ? 'canta' : 'riso', olho: passo % 9 === 5 && f < 0.3 ? 0 : 1 });
  const n = Math.min(1, Luz.nivel(S.grafico)); if (n) Luz.frente(g, $('casaFundo'), cy * dpr, { n, t: seg, u: u * dpr, cor: fut ? Futuro.luzDe(0, 16) : ['#5d2038', '#e8737c', '#ffe2a8'], calmo: parado, forca: 0.5, anda: camX * u * dpr });
}
const CAPAS = [9.6, 49, 124, 40, 80, 142, 62, 175], DIF = [1, 2, 3, 3, 4, 5, 6, 7], VOLUMES = ['Cordel 1', 'Cordel 2', 'Cordel 3', 'Outro Mundo'], ORDEM = [3, 0, 1, 2];
const difDe = (i) => FASES[i].dif || DIF[i] || 5, doVol = (v) => Array.from({ length: 8 }, (_, j) => v * 8 + j).filter((i) => FASES[i]), feitas = (v) => doVol(v).filter(cheia).length;
const faltaPara = (v) => Math.max(0, Math.min(4, doVol(v - 1).length) - feitas(v - 1)), estrelasPara = (v) => (v === 2 ? 20 : 12);
const aberto = (v) => !v || v > 2 || !!S.abertos[v] || faltaPara(v) === 0 || totalEstrelas() >= estrelasPara(v) || doVol(v).some((i) => S.prog[i]);
const mini = (q) => `<svg viewBox="0 0 16 16" class="mp"><circle cx="8" cy="8" r="6.4"/>${q ? `<path d="${q > 1 ? 'M8 1.6a6.4 6.4 0 110 12.8a6.4 6.4 0 010-12.8z' : 'M8 1.6a6.4 6.4 0 000 12.8z'}" class="c"/>` : ''}</svg>`;
const dificuldade = (d) => `<span class="dif" role="img" aria-label="Dificuldade ${d} de 10">${[0, 1, 2, 3, 4].map((k) => mini(Math.max(0, Math.min(2, d - k * 2)))).join('')}</span>`;
function capaDe(i) { const f = FASES[i]; if (CAPAS[i]) return CAPAS[i]; const n = f.objs.filter((o) => TIPOS[o.t].modo && TIPOS[o.t].modo !== 'pandeiro').sort((a, b) => a.x - b.x)[0]; return n ? n.x + 7 : 44; }
const capas = new Map(), veste2 = () => S.pele + '_' + S.chapeu + '_' + S.contraste; let filaCapas = 0; // as capas nascem uma por quadro, para a tela abrir na hora
function pintaCapas(l) { const vez = ++filaCapas; (function uma() { if (vez !== filaCapas || cena !== 'casa' || !l.length) return; const [i, b] = l.shift(); let c = capas.get(i); if (!c || c.dataset.v !== veste2()) { c = document.createElement('canvas'); try { capa(c, FASES[i], capaDe(i)); } catch (e) { console.error(e); } c.dataset.v = veste2(); capas.set(i, c); b.querySelector('canvas').replaceWith(c); return requestAnimationFrame(uma); } b.querySelector('canvas').replaceWith(c); uma(); })(); }
// a próxima fase que vale jogar: a que ficou pela metade, ou a seguinte
function proxima() { const l = [...FASES.keys()].filter((i) => FASES[i] && aberto(i >> 3) && (i >> 3) === S.vol), u = S.ultima; if (l.every(cheia)) return l.includes(u) ? u : l[0]; if (l.includes(u) && !cheia(u)) return u; const d = l.filter((i) => !cheia(i)); return d.find((i) => i > u) ?? d[0] ?? (l.includes(u) ? u : l[0]); }
let volVisto = -1;
function casa() {
  cancelAnimationFrame(quadroCasa); festa(0);
  const vol = Math.max(0, Math.min(3, S.vol | 0)), lista = doVol(vol), ab = aberto(vol), v = $('varal'), pos = v.scrollLeft, novo = volVisto !== vol; volVisto = vol; document.body.classList.toggle('futuro', vol === 3); if (novo && calmo()) requestAnimationFrame(festa);
  $('volumes').innerHTML = ORDEM.map((k) => [VOLUMES[k], k]).map(([n, k]) => `<button role="tab" data-v="${k}" aria-selected="${k === vol}">${aberto(k) ? '' : '<svg viewBox="0 0 24 24" aria-label="Fechado"><rect x="5" y="11" width="14" height="9" rx="1.5"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>'}${n}</button>`).join('');
  for (const b of $('volumes').children) b.onclick = () => { S.vol = +b.dataset.v; guarda(); casa(); };
  v.innerHTML = lista.map((i, j) => { const fa = FASES[i], p = S.prog[i] || {}, P = PAPEIS[papelDe(fa.papel)]; return `<button class="folheto${P.escuro ? ' escuro' : ''}${ab ? '' : ' fechado'}" data-i="${i}" style="--p:${P.papel};--i:${j}"><span><b>${fa.nome}</b><canvas></canvas><i>${dificuldade(difDe(i))}<u>${p.melhor >= 100 ? 'Completo' : p.melhor ? p.melhor + '%' : p.brincou ? 'Brincou' : 'Novo'}</u></i><em>${[0, 1, 2].map((k) => ST((p.est || 0) >> k & 1)).join('')}</em></span></button>`; }).join('') || '<p class="nada">Este volume ainda está na gráfica.</p>';
  pintaCapas([...v.querySelectorAll('.folheto')].map((b) => { b.onclick = () => abreFolheto(+b.dataset.i); return [+b.dataset.i, b]; }));
  const px = proxima(); if (novo) v.scrollLeft = Math.max(0, lista.indexOf(px)) * 190; else v.scrollLeft = pos;
  if (px != null) { const p = S.prog[px] || {}; $('bJogar').innerHTML = `<b>${p.melhor && !cheia(px) ? 'Continuar' : 'Jogar'}</b><small>${FASES[px].nome}${p.melhor && !cheia(px) ? ', ' + p.melhor + '%' : ''}</small>`; $('bJogar').onclick = () => entra(px); }
  poeAtalhos();
}
const MODOS = { mGemeos: 'Gêmeos: segure para separar os dois, solte para juntar.', mPrisma: 'Prisma: cada toque troca a cor, e no chão também pula. Só passa na luz da sua cor.', mSatelite: 'Satélite: ele sobe e desce sozinho. O toque inverte o rumo.', mDobra: 'Dobra: cada toque salta para o trilho de cima. Do último, volta para o primeiro.', mPipa: 'Pipa: segure para subir, solte para descer.', mPiao: 'Pião: cada toque troca o chão pelo teto.', mPeteca: 'Peteca: cada toque é uma palmada para cima.', mSapo: 'Sapo: segure para encher, solte para saltar. Mais tempo, mais alto.', mPerna: 'Perna de pau: segure para ficar alto e passar por cima.', mBoi: 'Boi: toque para dar a cabeçada que quebra a cerca.', mBoto: 'Boto: segure para mergulhar, solte para saltar da água.', gVira: 'De cabeça para baixo: o pulo vale igual.', zabumba: 'Zabumba: pisou, voou alto.', nota: 'Nota no ar: toque de novo em cima dela.', notaAlta: 'Nota aguda: toque nela e suba mais.', notaVira: 'Nota do avesso: toque nela e o chão vira teto.', tamborim: 'Tamborim: pisou, dá um pulinho.', pilao: 'Pilão: sobe e desce no compasso. Passe quando ele estiver longe.', rodaAnda: 'Roda que sobe: espere a vez dela no compasso.', balsa: 'Balsa: suba nela e vá junto.' };
const NA_HORA = { gemeos: 'Segure: separa. Solte: junta', prisma: 'Toque: pula e troca de cor', satelite: 'Toque: inverte o rumo', dobra: 'Toque: salta de trilho', pipa: 'Segure para subir', piao: 'Toque para trocar de chão', peteca: 'Toque, toque, toque', sapo: 'Segure para encher, solte para saltar', perna: 'Segure para ficar alto', boi: 'Toque: cabeçada na cerca!', boto: 'Segure para mergulhar' };
const temDe = (f) => new Set(f.objs.map((o) => TIPOS[o.t].id));
function novidades(i) { if (!i) return ['Toque em qualquer lugar para pular. Segure para pular em toda batida.']; const antes = new Set(); for (let k = 0; k < i; k++) if (FASES[k]) for (const x of temDe(FASES[k])) antes.add(x); const l = Object.keys(MODOS).filter((k) => temDe(FASES[i]).has(k)); return [...l.filter((k) => !antes.has(k)), ...l.filter((k) => antes.has(k))].slice(0, 3).map((k) => MODOS[k]); }
let entrando = 0; function entra(i, op) { // aquece os sons antes, mas nunca faz esperar muito
  const f = FASES[i], vez = ++entrando, onde = cena; Mus.liga(); S.ultima = i; S.vol = i >> 3; pedeGuarda(); if (!cheia(i) && !S.prog[i]) avisa('Afinando os instrumentos…', 0.9);
  const md = medida(innerWidth, innerHeight); (function aos() { if (vez === entrando && !Arte.aquece(papelDe(f.papel), innerWidth, innerHeight, Math.round(md.chaoY), md.u, dprDe(), 120)) requestAnimationFrame(aos); })();
  const vamos = () => { if (vez === entrando) { entrando++; if (cena === onde && $('veu').hidden) comeca(f, { i, ...op }); } }; Promise.resolve(Mus.aquece(f.musica)).then(vamos, vamos); setTimeout(vamos, 900);
}
function fechado(v, depois) { const n = faltaPara(v); painel(`<h2 id="pT">${VOLUMES[v]} fechado</h2><p>Ele abre quando você terminar mais ${n === 1 ? 'um folheto' : n + ' folhetos'} do ${VOLUMES[v - 1]}, ou quando juntar ${estrelasPara(v)} estrelas. Você tem ${totalEstrelas()}.</p><div class="acoes"><button class="principal" data-a="vol"><b>Voltar ao ${VOLUMES[v - 1]}</b></button><button data-a="abre">Abrir assim mesmo</button></div>`, { vol: () => { S.vol = v - 1; guarda(); fecha(); casa(); }, abre: () => { S.abertos[v] = 1; S.vol = v; guarda(); fecha(); casa(); depois && depois(); } }); }
function abreFolheto(i) {
  if (!aberto(i >> 3)) return fechado(i >> 3, () => abreFolheto(i));
  const f = FASES[i], p = S.prog[i] || {}, so = somDe(f); S.vol = i >> 3; Mus.liga(); Mus.aquece(f.musica); if (Mus.previa) Mus.previa(f.musica); const some = (fn) => () => { fecha(); Mus.para(); fn(); };
  painel(`<h2 id="pT">${f.nome}</h2><p class="verso" style="--p:${PAPEIS[papelDe(f.papel)].perto}">${f.verso.join('<br>')}</p><p class="ficha">${dificuldade(difDe(i))} <b>${so.ritmo[0].toUpperCase() + so.ritmo.slice(1)}</b>, ${f.bpm} batidas por minuto.${p.melhor ? ' Seu melhor: ' + p.melhor + '%.' : ''}</p>${novidades(i).map((n) => `<p>${n}</p>`).join('')}
  <div class="acoes"><button class="principal" data-a="joga"><b>Jogar</b></button><div class="dupla"><button data-a="treina">Treinar</button><button data-a="brinca">Brincar</button></div><button data-a="copia">Abrir no editor</button></div>`,
  { joga: some(() => entra(i)), treina: some(() => treinar((r) => entra(i, { treino: true, ritmo: r }))), brinca: some(() => brincar(() => entra(i, { brinca: true }))), copia: some(() => { emite('criou', { jeito: 'mesa' }); Editor.abre(nova({ ...f, nome: ('Meu ' + f.nome).slice(0, 30) })); }) }, () => Mus.para());
}
// treino com escolha de andamento; brincadeira explicada só na primeira vez
function treinar(ok, volta) { painel(`<h2 id="pT">Treinar</h2><p>Caiu, volta de pertinho. A bandeira marca de onde você recomeça. Quer a música mais devagar?</p><div class="acoes"><button class="principal" data-a="n"><b>Andamento normal</b></button><div class="dupla"><button data-a="m">Mais devagar</button><button data-a="d">Bem devagar</button></div></div>`, { n: () => { fecha(); ok(1); }, m: () => { fecha(); ok(0.85); }, d: () => { fecha(); ok(0.7); } }, volta); }
function brincar(ok, volta) { if (S.visto.brinca) return ok(); painel(`<h2 id="pT">Modo Brincadeira</h2><p>Aqui ninguém cai: bateu, pisca e segue até o fim. Bom para conhecer a fase ou para os pequenos. Não vale estrela nem recorde.</p><div class="acoes"><button class="principal" data-a="ok"><b>Vamos brincar</b></button></div>`, { ok: () => { S.visto.brinca = 1; guarda(); fecha(); ok(); } }, volta); }

// ---------- fases do jogador ----------
function nova(f) { const m = { id: Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36), codigo: Fis.escreve({ autor: S.autor, ...f }), passou: false, melhor: 0 }; S.minhas.unshift(m); guarda(); return m; }
const abreMinha = (m) => ({ ...Fis.le(m.codigo), id: m.id });
const duracao = (seg) => (seg < 90 ? seg + ' segundos' : Math.floor(seg / 60) + ' min' + (seg % 60 ? ' e ' + seg % 60 + ' s' : ''));
function minhas() {
  $('lista').innerHTML = S.minhas.length ? S.minhas.map((m) => { const f = Fis.le(m.codigo); if (!f) return ''; const Fm = Fis.monta(f.objs), seg = Math.round(Fis.batidaDe(Fm, Fm.fim) * 60 / f.bpm); return `<section class="minha" data-id="${m.id}" style="--p:${PAPEIS[papelDe(f.papel)].perto}"><h3>${esc(f.nome)}</h3><p>${f.autor && !m.minha && m.veio ? 'De ' + esc(f.autor) + '. ' : ''}${(Mus.SONGS[f.musica] || Mus.SONGS[0]).nome}, ${duracao(seg)}. ${m.passou ? 'Você já passou.' : m.melhor ? 'Melhor: ' + m.melhor + '%.' : 'Ninguém passou ainda.'}</p><div><button class="principal" data-b="joga">${m.parada && m.parada.c === marcaDe(m) ? 'Continuar' : 'Jogar'}</button><button data-b="edita">Editar</button><button data-b="manda">Mandar</button><button data-b="mais" aria-label="Copiar ou apagar">Mais</button></div></section>`; }).join('') : '<p class="nada">Nenhuma fase ainda. Toque em Nova fase: dá para montar peça por peça ou só batucar no ritmo e deixar a fase nascer.</p>';
  for (const b of $('lista').querySelectorAll('[data-b]')) b.onclick = () => { const m = S.minhas.find((x) => x.id === b.closest('section').dataset.id); ({ joga: () => { const f = abreMinha(m); Mus.liga(); Mus.aquece(f.musica); comeca(f, { minha: m }); }, edita: () => Editor.abre(m), manda: () => manda(m), mais: () => mais(m) })[b.dataset.b](); };
}
function mais(m) { const f = Fis.le(m.codigo); painel(`<h2 id="pT">${esc(f.nome)}</h2><div class="acoes"><button data-a="treina">Treinar</button><button data-a="dup">Fazer uma cópia</button><button data-a="apaga">Apagar</button></div>`, { treina: () => { fecha(); comeca(abreMinha(m), { minha: m, treino: true }); }, dup: () => { fecha(); nova({ ...f, nome: ('Cópia de ' + f.nome).slice(0, 30) }); minhas(); }, apaga: () => painel(`<h2 id="pT">Apagar esta fase?</h2><p>${esc(f.nome)} some deste aparelho e não dá para voltar atrás.</p><div class="acoes"><button data-a="nao">Não, guardar</button><button class="principal" data-a="sim">Apagar de vez</button></div>`, { nao: () => fecha(), sim: () => { S.minhas = S.minhas.filter((x) => x !== m); guarda(); fecha(); minhas(); } }) }); }
const linkDe = (m) => location.origin + location.pathname.replace(/index\.html$/, '') + '#' + m.codigo;
function manda(m) {
  const f = Fis.le(m.codigo), l = linkDe(m); if (m.codigo.length > 3000) return mandaArquivo(m, f);
  painel(`<h2 id="pT">Mandar “${esc(f.nome)}”</h2>${m.passou ? '<p>Você já passou nesta fase: ela é possível, pode desafiar quem quiser.</p>' : '<p>Você ainda não passou nesta fase. Dá para mandar assim mesmo, mas o desafio é mais justo depois que você chega ao fim.</p>'}<label class="linha">Feita por <input type="text" id="autor" maxlength="20" placeholder="Seu apelido" value="${esc(S.autor)}" style="max-width:210px"></label><p>Quem receber precisa da senha da Vitrine para abrir. Se o link não abrir direto no jogo, a pessoa cola tudo em “Tenho um código”.</p>
  <div class="acoes"><button class="principal" data-a="env"><b>Mandar o link</b></button><button data-a="cop">Copiar o link</button></div>`, { env: async () => { const u = assina(m); if (navigator.share) { try { await navigator.share({ title: 'Pula Pandeiro', text: 'Duvido você passar na minha fase “' + f.nome + '”:', url: u }); emite('mandou', { m }); } catch (e) { /* desistiu */ } } else { copia(u); emite('mandou', { m }); } }, cop: () => { copia(assina(m)); emite('mandou', { m }); } });
}
// mapa grande não cabe num link: vai como arquivo de texto
function mandaArquivo(m, f) {
  painel(`<h2 id="pT">Mandar “${esc(f.nome)}”</h2><p>Este mapa é grande demais para um link. Ele vai como um arquivo pequeno.</p><label class="linha">Feita por <input type="text" id="autor" maxlength="20" placeholder="Seu apelido" value="${esc(S.autor)}" style="max-width:210px"></label><p>Quem receber abre o jogo, vai em Minhas fases, Tenho um código, e escolhe o arquivo.</p>
  <div class="acoes"><button class="principal" data-a="env"><b>Mandar o arquivo</b></button><button data-a="cop">Copiar o código</button></div>`, {
    env: async () => { assina(m); const nome = (f.nome.normalize('NFD').replace(/[^\w ]/g, '').trim().replace(/ +/g, '-').toLowerCase() || 'mapa') + '.txt', a = new File(['Mapa do Pula Pandeiro: ' + f.nome + '\n\n' + m.codigo + '\n'], nome, { type: 'text/plain' }); if (navigator.canShare && navigator.canShare({ files: [a] })) { try { await navigator.share({ files: [a], title: 'Pula Pandeiro' }); emite('mandou', { m }); } catch (e) { /* desistiu */ } return; } const u = URL.createObjectURL(a), l = document.createElement('a'); l.href = u; l.download = nome; l.click(); setTimeout(() => URL.revokeObjectURL(u), 4000); emite('mandou', { m }); },
    cop: () => { assina(m); copia(m.codigo, 'Código copiado.'); emite('mandou', { m }); } });
}
function assina(m) { S.autor = $('autor').value.trim().slice(0, 20); const f = Fis.le(m.codigo); if (!m.veio) { f.autor = S.autor; m.codigo = Fis.escreve(f); } guarda(); return linkDe(m); }
async function copia(t, diga) { try { await navigator.clipboard.writeText(t); avisa(diga || 'Link copiado. Agora é só colar na conversa.'); } catch (e) { painel('<h2 id="pT">Copie o texto</h2><textarea readonly id="tx"></textarea>', {}); $('tx').value = t; $('tx').select(); } }
function colar(t) {
  painel('<h2 id="pT">Tenho um código</h2><p>Cole aqui o link ou o código que mandaram para você.</p><textarea id="tx" aria-label="Link ou código da fase"></textarea><div class="acoes"><button class="principal" data-a="ok"><b>Abrir a fase</b></button><button data-a="arq">Escolher um arquivo</button></div><input type="file" id="cArq" accept=".txt,text/plain" hidden>', { arq: () => { const i = $('cArq'); i.onchange = async () => { const a = i.files[0]; if (!a) return; const t = a.size < 400000 ? await a.text() : ''; recebe(t) || avisa('Não achei uma fase nesse arquivo.'); }; i.click(); }, ok: () => recebe($('tx').value) || avisa('Não achei uma fase aí. Confira se copiou o link inteiro.') }); if (t) $('tx').value = t;
}
function recebe(t) {
  const f = Fis.le(t); if (!f || !f.objs.length) return false; const cod = Fis.escreve(f); let m = S.minhas.find((x) => x.codigo === cod);
  painel(`<h2 id="pT">${esc(f.nome)}</h2><p>${f.autor ? 'Fase feita por ' + esc(f.autor) + '. ' : 'Fase que mandaram para você. '}${(Mus.SONGS[f.musica] || Mus.SONGS[0]).nome}, ${f.bpm} batidas por minuto.</p><div class="acoes"><button class="principal" data-a="joga"><b>Jogar</b></button><button data-a="so">Só guardar</button></div>`, { joga: () => { poe(); fecha(); Mus.liga(); Mus.aquece(f.musica); comeca(abreMinha(m), { minha: m }); }, so: () => { poe(); fecha(); vai('minhas'); } });
  const poe = () => { if (!m) { m = { id: Date.now().toString(36), codigo: cod, veio: 1, passou: false, melhor: 0 }; S.minhas.unshift(m); guarda(); } }; return true;
}
function criar() {
  painel(`<h2 id="pT">Como quer começar?</h2><div class="acoes"><button class="principal op" data-a="ritmo"><b>Batucar a fase</b><small>A música toca, você bate o dedo no ritmo e os obstáculos nascem onde você bateu.</small></button><button class="op" data-a="grande"><b>Mapa gigante</b><small>Um caminho pronto de até 15 minutos, para jogar ou mudar como quiser.</small></button><button class="op" data-a="zero"><b>Montar do zero</b><small>Escolha as peças e coloque uma por uma.</small></button><button class="op" data-a="modelo"><b>Mexer numa fase pronta</b><small>Abra um folheto do jogo e mude o que quiser.</small></button></div>`, {
    ritmo: () => escolheMusica((k) => { fecha(); Editor.batuca({ nome: 'Meu batuque', musica: k, bpm: Mus.SONGS[k].bpm, papel: k % PAPEIS.length }); }),
    grande: gigante,
    zero: () => { fecha(); emite('criou', { jeito: 'mesa' }); Editor.abre(nova({ nome: 'Minha fase ' + (S.minhas.length + 1), musica: 0, bpm: 108, papel: 0, objs: [{ t: T.cacto, x: 9, y: 0, f: 0 }] })); },
    modelo: () => painel(`<h2 id="pT">Qual folheto?</h2><div class="acoes">${FASES.map((f, i) => `<button data-a="${i}">${f.nome}</button>`).join('')}</div>`, Object.fromEntries(FASES.map((f, i) => [i, () => { fecha(); emite('criou', { jeito: 'mesa' }); Editor.abre(nova({ ...f, nome: ('Meu ' + f.nome).slice(0, 30) })); }]))) });
}
// tamanho e dureza de um mapa grande, ou do pedaço que entra no fim de um mapa
const DUREZA = [['Moleza', 2, 3], ['No ponto', 4, 6], ['Valente', 5, 7]]; let gT = 1, gD = 1, gM = 0;
function tamanho(titulo, texto, minutos, botoes, mundos) {
  gT = Math.min(gT, minutos.length - 1); const chips = (g, l, v) => `<div class="escolha${l.length === 3 ? ' tres' : ''}" role="group">${l.map((n, i) => `<button data-a="${g}${i}" aria-pressed="${i === v}">${n}</button>`).join('')}</div>`, marca = (g, i) => (b) => { if (g === 't') gT = i; else if (g === 'm') gM = i; else gD = i; for (const x of b.parentNode.children) x.setAttribute('aria-pressed', x === b); };
  painel(`<h2 id="pT">${titulo}</h2><p>${texto}</p>${mundos ? '<b>Mundo</b>' + chips('m', mundos, gM) : ''}<b>Tamanho</b>${chips('t', minutos.map((n) => n + (n === 1 ? ' minuto' : ' minutos')), gT)}<b>Dificuldade</b>${chips('d', DUREZA.map((d) => d[0]), gD)}<div class="acoes">${botoes.map(([n], i) => `<button data-a="b${i}"${i ? '' : ' class="principal"'}><b>${n}</b></button>`).join('')}</div>`, { ...Object.fromEntries(minutos.map((_, i) => ['t' + i, marca('t', i)])), ...Object.fromEntries(DUREZA.map((_, i) => ['d' + i, marca('d', i)])), m0: marca('m', 0), m1: marca('m', 1), ...Object.fromEntries(botoes.map(([, fn], i) => ['b' + i, () => fn(minutos[gT], DUREZA[gD])])) });
}
function gigante() {
  const faz = (depois) => (min, [, de, ate]) => { avisa('Desenhando o caminho…', 1.2); setTimeout(() => { let f = null; const s = 'mapa' + Date.now(); for (let i = 0; i < 4 && !f; i++) { const bpm = gM ? Gera.capa(Gera.sorteio(s + i), Math.min(6, de + 3)).bpm : 138; f = Gera.fase(s + i, de, Math.round(min * bpm), { sobe: ate, futuro: !gM }); } if (!f) return avisa('Não consegui desenhar este mapa. Tente de novo.'); fecha(); emite('criou', { jeito: 'mesa' }); const m = nova({ nome: f.nome, musica: f.musica, bpm: f.bpm, papel: f.papel, objs: f.objs }); depois(m); }, 60); };
  tamanho('Mapa gigante', 'O jogo desenha um caminho comprido, no ritmo da música e que dá para passar. Depois você muda o que quiser. No meio há paradas: caiu, volta da última.', [3, 6, 10, 15], [['Criar e jogar', faz((m) => { const f = abreMinha(m); Mus.liga(); Mus.aquece(f.musica); comeca(f, { minha: m }); })], ['Criar e abrir no editor', faz((m) => Editor.abre(m))]], ['Outro Mundo', 'Cordel']);
}
function escolheMusica(ok, atual) { painel(`<h2 id="pT">Qual música?</h2><div class="musicas">${Mus.SONGS.map((s, i) => `<button data-a="${i}" aria-pressed="${i === atual}">${s.nome}<small>${s.ritmo}, ${s.bpm}</small></button>`).join('')}</div>`, Object.fromEntries(Mus.SONGS.map((s, i) => [i, () => { Mus.liga(); Mus.aquece(i); ok(i); }]))); }
$('bCriar').onclick = criar; $('bNova').onclick = criar; $('bColar').onclick = () => colar();

function ajustes(volta) {
  const ext = cena === 'jogo' ? [] : atalhos.filter((a) => a.onde === 'ajustes');
  painel(`<h2 id="pT">Ajustes</h2><label class="linha">Música <input type="range" id="aM" min="0" max="1" step=".05" value="${S.musica}"></label><label class="linha">Batidas do pandeiro <input type="range" id="aE" min="0" max="1" step=".05" value="${S.efeitos}"></label><label class="linha">Atraso do som <input type="range" id="aA" min="0" max="300" step="10" value="${S.atraso}"></label><p id="aT"></p><p>Fone sem fio atrasa o som. Se a música parecer correr atrás do jogo, aumente aqui.</p>
  <label class="linha chave">Menos movimento <input type="checkbox" role="switch" id="aC" ${S.calmo ? 'checked' : ''}></label><label class="linha chave">Paisagem mais apagada <input type="checkbox" role="switch" id="aP" ${S.contraste ? 'checked' : ''}></label>
  <label class="linha chave">Caiu, volta do começo <input type="checkbox" role="switch" id="aD" ${S.direto ? 'checked' : ''}></label><p>Desligado, a fase tem paradas e você volta de perto. Ligue se quiser um desafio maior.</p><div class="linha" style="display:block"><b id="aGt">Gráficos</b><div class="escolha" role="group" aria-labelledby="aGt">${[['auto', 'Automático'], ['0', 'Leve'], ['1', 'Bonito'], ['2', 'Máximo']].map(([k, n]) => `<button data-a="g${k}" aria-pressed="${S.grafico === k}">${n}</button>`).join('')}</div></div><p>No automático o jogo escolhe sozinho. Se travar, use Leve.</p>
  <div class="acoes">${ext.map((a, i) => `<button data-a="x${i}" class="comIco">${a.svg || ''}${a.nome}</button>`).join('')}<button class="principal" data-a="ok"><b>Pronto</b></button></div>`, { ok: () => fecha(true), ...Object.fromEntries(['auto', '0', '1', '2'].map((k) => ['g' + k, (b) => { S.grafico = k; if (k === 'auto') Luz.teto = 2; for (const x of b.parentNode.children) x.setAttribute('aria-pressed', x === b); guarda(); }])), ...Object.fromEntries(ext.map((a, i) => ['x' + i, () => { fecha(); atualiza(); a.ao(); }])) }, volta);
  const m = () => { S.musica = Mus.cfg.musica = +$('aM').value; S.efeitos = Mus.cfg.efeitos = +$('aE').value; S.atraso = +$('aA').value; S.calmo = $('aC').checked; S.contraste = $('aP').checked; S.direto = $('aD').checked; $('aT').textContent = S.atraso ? 'Atraso de ' + S.atraso + ' milésimos.' : 'Sem atraso.'; Mus.volumes(); veste(); guarda(); }; for (const i of ['aM', 'aE', 'aA', 'aC', 'aP', 'aD']) $(i).oninput = m; m();
}
$('bAjustes').onclick = () => ajustes(() => { atualiza(); });
// troca simples de pandeiro; a loja dos prêmios assume este botão quando registra o atalho "peles"
function peles() { const n = totalEstrelas(), L = PELES.map((p, i) => [p, i]).filter(([p]) => !p.tostoes); painel(`<h2 id="pT">Meu pandeiro</h2><p>Você tem ${n} estrelas dos folhetos.</p><div class="grade">${L.map(([p, i]) => `<button data-a="${i}" aria-pressed="${i === S.pele}" ${n < p.preco ? 'disabled' : ''}><canvas></canvas>${n < p.preco ? p.preco + ' estrelas' : p.nome}</button>`).join('')}</div>`, Object.fromEntries(L.map(([, i]) => [i, () => { S.pele = i; guarda(); Mus.liga(); Mus.efeito('pele', 0, 0.8); casa(); peles(); }]))); [...$('painel').querySelectorAll('.grade canvas')].forEach((c, j) => { c.width = c.height = 116; const g = c.getContext('2d'); g.translate(58, 58); Arte.pandeiro(g, 48, 0, PELES[L[j][1]], PAPEIS[0]); }); }
const icone = (d) => `<svg viewBox="0 0 24 24">${d}</svg>`;
atalhos.push({ id: 'minhas', nome: 'Minhas fases', svg: icone('<path d="M4 5h11l5 5v9H4z"/><path d="M8 13h8M8 9h4"/>'), ao: () => vai('minhas') }, { id: 'peles', nome: 'Meu pandeiro', svg: icone('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><path d="M12 3.5v4M12 16.5v4M3.5 12h4M16.5 12h4"/>'), ao: peles });

// ---------- corrida ----------
let J = null, quadro = 0;
function comeca(f, op) {
  const F = op.F || (f.id ? pronta(f) : prontas.get(f) || pronta(f)); if (!f.id && !op.F) prontas.set(f, F);
  op = { ...op }; if (op.de && !op.livre) op.de = comFolga(F, op.de); if (op.treino) op.brinca = false; const ritmo = op.treino && op.ritmo ? Math.max(0.5, Math.min(1, op.ritmo)) : 1, alvo = alvoDe(op);
  if (!F.zooms) { F.zooms = F.objs.filter((o) => TIPOS[o.t].zoom).sort((a, b) => a.x - b.x); F.modos = F.portais.filter((p) => TIPOS[p.t].modo || TIPOS[p.t].grav); }
  J = { f, F, op, bpm: f.bpm * ritmo, ritmo, tent: 1, quedas: 0, bate: 0, marcas: [], quebrou: new Set(), zoom: 1, pontos: [], parts: [], aneis: [], mola: 0, molaV: 0, seg: 0, traco: [], est: 0, fim: 0, morte: 0, pausa: false, treme: 0, rec: alvo && !op.treino && !op.brinca && !op.de ? alvo.melhor || 0 : 0 };
  const dura = Fis.batidaDe(F, F.fim); J.longo = !!op.minha && !op.treino && !op.brinca && !op.de && dura > 250; J.leve = op.i != null && !op.treino && !op.brinca && !op.de && !op.livre && !S.direto ? (op.i % 8 < 3 ? 12 : 16) : 0; /* paradas nas fases do jogo: caiu, volta de perto; o número é de quantas em quantas batidas */ J.roda = op.minha ? Mus.roda(f.musica, f.bpm, dura) : null; J.temRoda = 0;
  const par = J.longo && op.minha.parada; if (op.doZero || (par && par.c !== marcaDe(op.minha))) { if (op.minha) delete op.minha.parada; } else if (par) { J.pontos = [{ s: { ...par.s }, b: par.b }]; J.quedas = par.q || 0; J.tent = J.quedas + 1; J.est = par.s.est || 0; } delete op.doZero;
  if (op.brinca && !F.manso) { const tira = (fn) => F.cols.map((l) => l && l.filter((i) => fn(TIPOS[F.objs[i].t]))); F.manso = { ...F, cols: tira((t) => t.grupo !== 'perigo'), exige: 0 }; F.oco = { ...F, cols: tira((t) => t.grupo === 'ajuda'), exige: 0 }; }
  vai('jogo'); acordado(true); $('barraE').innerHTML = F.estrelas.slice(0, 3).map((i) => ST(0).replace('<svg', `<svg style="left:${F.objs[i].x / F.fim * 100}%"`)).join(''); $('barraM').classList.remove('foi'); $('barraM').innerHTML = J.rec > 3 && J.rec < 100 ? `<b style="left:${J.rec}%"></b>` : ''; $('bPausa').innerHTML = op.aoPausar ? '<svg viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="1.5" fill="currentColor"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M8.5 5.5v13M15.5 5.5v13"/></svg>'; $('bPausa').setAttribute('aria-label', op.aoPausar ? 'Parar e voltar ao editor' : 'Pausar'); $('barra').style.visibility = $('pct').style.visibility = op.livre ? 'hidden' : ''; $('pontos').hidden = !op.treino;
  J.pct = J.estV = -1; J.pontos.length ? poeNo(0, J.pontos[0]) : poeNo(op.de || 0); if (J.longo) diz(J.pontos.length ? 'Continuando da última parada' : 'Mapa grande: tem paradas pelo caminho', 3); if (op.treino) diz(ritmo < 1 ? 'Treino devagar: caiu, volta de perto' : 'Treino: caiu, volta de perto', 2.5); else if (op.brinca) diz('Brincadeira: bateu, pisca e segue', 2.5); else if (op.dica) diz(op.dica, 4); else if (!(op.i === 0 && J.rec <= 12)) $('dica').hidden = true;
  cancelAnimationFrame(quadro); ult = 0; quadro = requestAnimationFrame(gira); emite('comecou', { i: op.i, minha: op.minha, op });
}
// ponto de partida do treino: tem de dar para viver uma batida inteira sem tocar (pipa e peteca só se mantêm na altura)
function seguro(s0, passos) {
  if (s0.morto || s0.fim || s0.car) return false; const s = { ...s0, segura: false, novo: 0 }, y0 = Math.max(1, Math.min(7, s.y));
  for (let i = 0; i < (passos || Fis.PASSOS) && !s.fim; i++) { Fis.passo(J.F, s, s.modo === 'pipa' ? s.y + s.vy * 0.2 < y0 : s.modo === 'peteca' && i % 8 === 0 && s.y + s.vy * 0.12 < y0 - 0.4); if (s.morto) return false; }
  return true;
}
function comFolga(F, de) { const velho = J; J = { F }; try { for (let x = de; x > 0 && x > de - 32; x--) if (seguro(Fis.nasce(F, x))) return x; return de <= 32 ? 0 : de; } finally { J = velho; } }
const alvoDe = (op) => op.minha || (op.i != null ? S.prog[op.i] || null : null);
function poeNo(cx, ponto) {
  if (conta > 150) respira();
  J.s = ponto ? { ...ponto.s } : Fis.nasce(J.F, cx); J.s.segura = ap; J.s.novo = 0; J.n0 = J.s.n; J.b0 = Fis.batidaDe(J.F, J.s.cx); const antes = ponto ? 1 : 0.4; J.b = J.b0 - antes; J.firme = 0; J.morte = 0; J.giro = 0; J.camY = ponto && J.camY || 0; J.ultPonto = J.limpo = J.b0; J.cand = null; J.hist = []; J.volta = false; J.traco = []; J.fant = 0; J.zoom = zoomEm(J.s.cx); for (const c of J.quebrou) if (c > J.s.cx - 1) J.quebrou.delete(c); if (!ponto) J.est = 0; J.s.est = J.est; pinga(); if (J.op.i === 0 && !J.op.treino && !J.op.brinca && !(J.rec > 12)) diz('Toque para pular o cacto', 4);
  brilha(0); Mus.toca(J.f.musica, J.bpm, J.b0, antes * 60 / J.bpm, true, J.roda); J.sec = Math.floor(J.b0 / 16); compasso(0); pend = false;
}
// câmera: cada peça de efeito manda a partir da casa dela
function zoomEm(x) { let z = 1; for (const o of J.F.zooms) { if (o.x > x) break; z = TIPOS[o.t].zoom; } return z; }
function brilha(v) { if (Mus.brilho && J.bri !== v) { J.bri = v; Mus.brilho(v); } }
let ap = false, pend = false, ult = 0; const dedos = new Set();
const aperta = () => { ap = true; pend = true; if (J && J.op.robo) return; if (J && J.op.aoToque && !J.pausa && !J.morte) J.op.aoToque(J); }, solta = () => { ap = dedos.size > 0; };
$('tela').addEventListener('pointerdown', (e) => { e.preventDefault(); Mus.liga(); dedos.add(e.pointerId); aperta(); });
for (const t of ['pointerup', 'pointercancel']) window.addEventListener(t, (e) => { if (dedos.delete(e.pointerId)) solta(); });
document.addEventListener('touchstart', (e) => { if (['tela', 'mesa', 'mapa'].includes(e.target.id)) e.preventDefault(); }, { passive: false });
document.addEventListener('gesturestart', (e) => e.preventDefault()); document.addEventListener('contextmenu', (e) => { if (e.target.tagName !== 'TEXTAREA' && e.target.tagName !== 'INPUT') e.preventDefault(); });
window.addEventListener('keydown', (e) => { if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return; if (e.key === 'Escape' && !$('veu').hidden && fechaCom !== false) return fecha(true); if (cena !== 'jogo' || !$('veu').hidden) return; if (e.code === 'Space' || e.code === 'ArrowUp') { e.preventDefault(); if (!e.repeat) { dedos.add('k'); aperta(); } } if (e.key === 'Escape' || e.key === 'p') pausa(); if (e.key === 'z') poePonto(); if (e.key === 'x') tiraPonto(); });
window.addEventListener('blur', () => { dedos.clear(); ap = false; }); // tecla solta fora da janela não fica presa
window.addEventListener('keyup', (e) => { if (e.code === 'Space' || e.code === 'ArrowUp') { dedos.delete('k'); solta(); } });
let tDica; function diz(t, s) { $('dica').textContent = t; $('dica').hidden = false; clearTimeout(tDica); tDica = setTimeout(() => ($('dica').hidden = true), s * 1000); }
function pinga() { const k = Math.min(100, Math.floor(J.s.cx / J.F.fim * 100)); if (k !== J.pct) { J.pct = k; $('pct').textContent = k + '%'; $('barra').firstElementChild.style.width = k + '%'; if (J.rec > 5 && k > J.rec && !J.passouRec) { J.passouRec = true; $('barraM').classList.add('foi'); diz('Passou do seu recorde!', 1.6); } } if (J.estV !== J.s.est) { J.estV = J.s.est; [...$('barraE').children].forEach((e, i) => e.classList.toggle('sim', !!(J.s.est >> i & 1))); } }
// bandeiras do treino
function poePonto() { if (!J || !J.op.treino || J.morte || J.fim || J.pausa || J.s.morto) return; const p = [{ s: { ...J.s }, b: J.b }, ...[...J.hist].reverse()], q = p.slice(0, 14).find((x) => seguro(x.s)) || p.find((x) => seguro(x.s, 32)); if (!q) return diz('Aqui é apertado. Ponha um pouco antes', 1.6); J.manual = true; J.pontos.push({ ...q, mao: 1 }); if (J.pontos.length > 60) J.pontos.shift(); J.cand = null; Mus.efeito('triAberto', 0, 0.3); anel(q.s.cx, q.s.y + 0.5, 1.4, '#8fd0c4'); }
function tiraPonto() { if (!J || !J.op.treino || J.pausa) return; J.pontos.pop(); if (!J.pontos.some((p) => p.mao)) J.manual = false; diz(J.pontos.length ? 'Bandeira tirada' : 'Sem bandeira: volta do começo', 1.2); }
$('bPonto').onclick = poePonto; $('bTira').onclick = tiraPonto;
const poeira = (n, x, y, cor, g) => { for (let i = 0; i < n; i++) J.parts.push({ f: 'p', x: x - Math.random() * 0.3, y, vx: (Math.random() - 0.75) * 3, vy: Math.random() * 1.4 * g, r: 0.1 + Math.random() * 0.14, c: cor, t: 0, d: 0.35 + Math.random() * 0.25, a: 0 }); };
const anel = (x, y, r, c, chato) => J.aneis.push({ x, y, r, c, chato, t: 0 }); // onda que se abre
const solfa = (n, x, y) => { const C = ['#f3b935', Arte.CREME, '#f0957a', '#8fd0c4']; for (let i = 0; i < n; i++) J.parts.push({ f: 'n', x, y, vx: (Math.random() - 0.5) * 4, vy: 3 + Math.random() * 3, r: 0.3 + Math.random() * 0.12, c: C[i % 4], t: 0, d: 0.9, a: (Math.random() - 0.5) * 0.6 }); };
function lasca(n, x, y, cores, f) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = (0.4 + Math.random()) * f; J.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v + f * 0.5, r: 0.06 + Math.random() * 0.13, c: cores[i % cores.length], t: 0, d: 0.4 + Math.random() * 0.4, a }); } if (J.parts.length > 90) J.parts.splice(0, J.parts.length - 90); }
// toque no tempo da música (até 55 ms de erro) soma na sequência; fora do tempo só recomeça a conta, sem castigo
function compasso(n) { J.seq = n; J.seqMax = Math.max(J.seqMax || 0, n); const e = $('ritmo'); if (n < 3) { e.hidden = true; return; } e.hidden = false; e.textContent = 'No ritmo ' + n; if (!calmo()) { e.classList.remove('pula'); void e.offsetWidth; e.classList.add('pula'); } }
function noRitmo() { if (J.op.livre) return; const x = J.b * 2, e = Math.abs(x - Math.round(x)) / 2 * 60 / J.bpm; if (e <= 0.055) { compasso((J.seq || 0) + 1); if (J.seq >= 3) anel(J.s.cx, J.s.y + 0.5, 1.3, '#ffd866'); } else compasso(0); }
const papelEm = (x) => papelDe(J.F.kEm ? J.F.kEm(x) : J.f.papel);
function trata(ev) {
  const s = J.s, P = PAPEIS[papelEm(s.cx)], pe = s.g > 0 ? s.y : s.y + 1;
  if (ev & 9 && s.modo !== 'pipa') noRitmo();
  if (ev & 1) { Mus.efeito('pele', 0, 0.55); Mus.efeito('jingle', 0, 0.3); Mus.solo(1.5); anel(s.cx, pe, 1.1, Arte.CREME, 1); poeira(6, s.cx, pe, Arte.CREME, s.g); J.molaV = 7; emite('pulo'); }
  if (ev & 1024) { const c = Futuro.COR[s.cor]; Mus.efeito('agogo', s.cor ? 81 : 76, 0.4, 0.3); anel(s.cx, s.y + 0.5, 1.5, c); lasca(5, s.cx, s.y + 0.5, [c, Arte.CREME], 4); if (!(ev & 1)) noRitmo(); }
  if (ev & 1 && Fis.voa(s.modo)) { const c = s.modo === 'dobra' ? '#8ff7e0' : s.modo === 'satelite' ? '#ffd98a' : '#ff9ecb'; Mus.efeito('agogo', s.modo === 'dobra' ? 74 + s.tri * 5 : s.rumo > 0 ? 81 : 74, 0.35, 0.3); anel(s.cx, s.y + 0.5, 1.4, c); lasca(5, s.cx, s.y + 0.5, [c, '#ffffff'], 4); }
  if (ev & 2 && (s.modo === 'pandeiro' || s.modo === 'sapo' || s.modo === 'prisma')) { Mus.efeito('jingle', 0, 0.3); poeira(4, s.cx, pe, Arte.CREME, s.g); anel(s.cx, pe, 0.8, Arte.CREME, 1); J.molaV = -7; }
  if (ev & 4) { Mus.efeito('grave', 0, 0.9); Mus.efeito('jingle', 0, 0.5); solfa(3, s.cx, pe); anel(s.cx, pe, 1.6, '#f3b935', 1); lasca(6, s.cx, pe, ['#d8452c', Arte.CREME], 4); J.molaV = 11; }
  if (ev & 8) { Mus.solo(2); Mus.efeito('pele', 0, 0.4); solfa(4, s.cx, s.y + 0.5); anel(s.cx, s.y + 0.5, 1.7, '#ffd866'); J.molaV = 9; emite('nota'); }
  if (ev & 16) { Mus.efeito('triAberto', 0, 0.3); lasca(12, s.cx, s.y + 0.5, ['#d8452c', '#f3b935', '#2f9a92', Arte.CREME], 5); anel(s.cx, s.y + 0.5, 2.4, Arte.CREME); }
  if (ev & 32) { Mus.efeito('viola', 79, 0.6, 0.5); Mus.efeito('viola', 86, 0.6, 0.6, 0.08); lasca(14, s.cx, s.y + 0.5, ['#f3b935', '#ffe08a', Arte.CREME], 5); anel(s.cx, s.y + 0.5, 2.2, '#ffe08a'); emite('estrela', { i: J.op.i }); }
  if (ev & 256) { J.quebrou.add(s.qx); Mus.efeito('caixa', 0, 0.8); Mus.efeito('grave', 0, 0.7); lasca(16, s.cx + 0.6, s.y + 0.6, ['#b97a42', '#f0c68a', '#8a5228'], 8); poeira(6, s.cx, s.y, Arte.CREME, 1); J.treme = Math.max(J.treme, calmo() ? 0 : 0.5); J.molaV = 9; emite('quebra'); }
  if (ev & 512) Mus.efeito('jingle', 0, 0.25);
}
// a dica de cada forma aparece um pouco antes de ela chegar, só nas duas primeiras vezes
function avisaForma() { const s = J.s, p = J.F.portais[s.pi]; if (!p || p === J.avisou || p.x - s.cx > s.vel * 1.6) return; J.avisou = p; const t = TIPOS[p.t], c = t.modo ? t.modo + '1' : t.grav < 0 ? 'pandeiro-1' : ''; if (!c || t.modo === s.modo || J.op.livre || J.op.robo || (S.visto[c] || 0) >= 2) return; const d = t.modo ? NA_HORA[t.modo] : 'De cabeça para baixo'; if (d) { diz(d, 2.4); S.visto[c] = (S.visto[c] || 0) + 1; } }
function estoura() {
  const s = J.s, P = PAPEIS[papelEm(s.cx)], Q = window.Visual && S.queda ? Visual.queda(S.queda) : null, l = Q ? Q(s.cx, s.y + 0.5, PELES[S.pele], P, calmo()) : null;
  if (l && l.length) J.parts.push(...l.slice(0, 60)); else { lasca(30, s.cx, s.y + 0.5, [P.tinta, Arte.CREME, PELES[S.pele].aro, PELES[S.pele].pele], 8); solfa(3, s.cx, s.y + 0.5); } anel(s.cx, s.y + 0.5, 2, Arte.CREME);
}
function morre() {
  const op = J.op, tinha = J.rec, k = Math.min(99, J.pct || 0); Mus.para(); Mus.efeito('grave', 0, 1); Mus.efeito('caixa', 0, 0.7); estoura(); J.morte = 0.3; J.treme = calmo() ? 0 : 1; J.quedas++; $('dica').hidden = true; anota();
  J.marcas.push([J.s.cx, J.s.y]); if (J.marcas.length > 12) J.marcas.shift(); if (!op.livre && !op.treino) { const m = document.createElement('i'); m.style.left = k + '%'; $('barraM').appendChild(m); const v = $('barraM').querySelectorAll('i'); if (v.length > 8) v[0].remove(); const f = $('barraM').querySelector('b'); if (f && k > tinha) f.style.left = k + '%'; if (!f && k > 3 && alvoDe(op) && !op.de) $('barraM').insertAdjacentHTML('afterbegin', `<b style="left:${k}%"></b>`); J.passouRec = false; $('barraM').classList.remove('foi'); J.rec = alvoDe(op) && !op.de ? Math.max(J.rec, k) : 0; }
  if (!op.livre && !op.treino && !op.de && !op.aoCair && k >= 70) diz(k === 99 ? 'Faltou só 1%!' : 'Faltaram só ' + (100 - k) + '%!', 1.8);
  emite('queda', { pct: k, i: op.i, minha: op.minha, op, treino: !!op.treino });
  if (op.aoCair) op.aoCair(J); else if (J.quedas === 5 && !op.treino && !op.desafio && !op.robo) { const c = 'aj' + (op.i != null ? op.i : 'm' + (op.minha || {}).id); if (!S.visto[c]) { S.visto[c] = 1; guarda(); setTimeout(() => J && !J.fim && cena === 'jogo' && diz('Difícil? Na pausa dá para treinar devagar', 4), 700); } }
}
function anota() { // guarda o melhor resultado
  const op = J.op; J.novas = 0; J.primeira = false; if (op.brinca && J.s.fim && op.i != null && !op.robo) { (S.prog[op.i] || (S.prog[op.i] = {})).brincou = 1; guarda(); }
  if (op.treino || op.livre || op.de || op.brinca || (op.robo && !op.conta)) return; const k = J.s.fim ? 100 : Math.min(99, J.pct || 0), alvo = op.minha || (op.i != null ? S.prog[op.i] || (S.prog[op.i] = {}) : null); if (!alvo) return;
  J.primeira = J.s.fim && !(alvo.melhor >= 100); J.recorde = k > (alvo.melhor || 0) && k > 5; if (k > (alvo.melhor || 0)) alvo.melhor = k; if (J.s.fim) { J.novas = bits(J.s.est & ~(alvo.est || 0)); alvo.passou = true; alvo.est = (alvo.est || 0) | J.s.est; } if (J.longo) { const p = J.pontos[0]; if (J.s.fim) delete alvo.parada; else if (p) alvo.parada = { c: marcaDe(alvo), s: p.s, b: p.b, q: J.quedas + (J.s.morto ? 1 : 0) }; } guarda();
}
// Modo Brincadeira: bateu, volta um passo, fica uma batida atravessando os perigos e só sai do pisca num lugar em que dá para viver
function passoManso(s, p) {
  const F = J.F, antes = { ...s }; if (J.fant > 0) { J.fant--; if (!J.fant && J.extra < 128) { const t = { ...s }; for (let i = 0; i < 10 && !t.morto && !t.fim; i++) Fis.passo(F, t, p); if (t.morto) { J.fant = 8; J.extra += 8; } } }
  Fis.passo(J.fant > 0 ? F.manso : F, s, p); if (!s.morto) return;
  if (!J.fant) { J.fant = Fis.PASSOS; J.extra = 0; J.bate++; J.limpo = J.b; brilha(0); Mus.efeito('caixa', 0, 0.5); Mus.efeito('jingle', 0, 0.6); lasca(10, s.cx, s.y + 0.5, ['#f3b935', Arte.CREME], 5); J.molaV = -9; J.treme = calmo() ? 0 : 0.4; }
  const tenta = (y, q) => { const t = { ...antes, y, vy: q ? antes.vy : 0, culpa: undefined }; Fis.passo(F.manso, t, p); return t.morto ? null : t; };
  let bom = Fis.voa(s.modo) ? null : tenta(antes.y, 1); for (; Fis.voa(s.modo);) { Object.assign(bom = { ...antes }, {}); Fis.passo(F.oco, bom, p); bom.morto = false; break; } for (let k = 1; !bom && k < 36; k++) { const d = Math.ceil(k / 2) * 0.25 * (k % 2 ? antes.g : -antes.g) * 1, y = antes.y + d; if (y >= 0 && y <= Fis.ALTO - 1) bom = tenta(y); }
  if (!bom) { bom = { ...antes }; Fis.passo(F.oco, bom, p); bom.morto = false; } Object.assign(s, bom); s.morto = false;
}
function chega() {
  Mus.efeito('triAberto', 0, 0.4); [67, 72, 76, 79].forEach((m, i) => Mus.efeito('viola', m, 0.6, 0.7, i * 0.1)); setTimeout(() => J === j && J.fim && Mus.para(), 500); J.fim = 1; const op = J.op, j = J, vale = !op.treino && !op.brinca; anota(); lasca(60, J.s.cx, J.s.y + 0.5, ['#f3b935', '#d8452c', '#2f9a92', '#c65f86', Arte.CREME], 10); solfa(6, J.s.cx, J.s.y + 0.5); acordado(false);
  const d = { i: op.i, minha: op.minha, desafio: op.desafio, est: vale ? bits(J.s.est) : 0, tent: J.tent, treino: !!op.treino, brinca: !!op.brinca, primeira: J.primeira, novas: J.novas, bate: J.bate, op }; if (!op.aoChegar && !op.livre && !(op.robo && !op.conta)) emite('fim', d);
  setTimeout(() => { if (J !== j || cena !== 'jogo') return; if (op.aoChegar) return op.aoChegar(j); const n = Math.min(3, J.F.estrelas.length), prox = op.i != null && op.i < 32 ? FASES.findIndex((f, k) => f && k > op.i && (k < 24 || op.i > 23)) : -1, extra = resumos.map((f) => { try { return f(d) || ''; } catch (e) { console.error(e); return ''; } }).join('');
    painel(`<h2 id="pT">${op.treino ? 'Treino completo!' : op.brinca ? 'Chegou brincando!' : 'Chegou ao fim!'}</h2>${n && vale ? `<p class="estr grande">${Array.from({ length: n }, (_, k) => ST(J.s.est >> k & 1)).join('')}</p>` : ''}<p>${op.treino ? 'Agora tente de uma vez só, sem voltar de perto.' : op.brinca ? (j.bate ? 'Esbarrou ' + (j.bate === 1 ? 'uma vez' : j.bate + ' vezes') + '. Quando quiser, jogue valendo.' : 'Sem esbarrar nenhuma vez! Já pode jogar valendo.') : J.tent === 1 ? 'De primeira! Isso é tocador de respeito.' : j.longo ? `Mapa inteiro! ${j.quedas === 1 ? 'Uma queda' : j.quedas + ' quedas'} pelo caminho.` : j.leve ? (j.quedas === 1 ? 'Uma queda' : j.quedas + ' quedas') + ' pelo caminho.' : 'Foram ' + J.tent + ' tentativas.'}${vale && n && bits(J.s.est) < n && !(op.i != null && bits((S.prog[op.i] || {}).est) >= n) ? ' Ainda falta estrela.' : ''}${J.seqMax >= 5 && !op.brinca ? ` Maior sequência no ritmo: ${J.seqMax}.` : ''}</p>${extra}
    <div class="acoes">${!vale ? '<button class="principal" data-a="vale"><b>Jogar valendo</b></button>' : prox >= 0 ? '<button class="principal" data-a="prox"><b>Próxim' + (op.i > 23 ? 'a fase' : 'o folheto') + '</b></button>' : op.minha ? '<button class="principal" data-a="manda"><b>Mandar esta fase</b></button>' : ''}<div class="dupla"><button data-a="denovo">Jogar de novo</button><button data-a="sai">Sair</button></div></div>`, { vale: () => { fecha(); comeca(j.f, { ...op, treino: false, brinca: false }); }, prox: () => { fecha(); if (aberto(prox >> 3)) return entra(prox); vai('casa'); abreFolheto(prox); }, manda: () => { fecha(); vai('minhas'); manda(op.minha); }, denovo: () => { fecha(); comeca(j.f, op); }, sai: () => { fecha(); sai(op); } }, false); $('painel').classList.add('firme'); setTimeout(() => $('painel').classList.remove('firme'), 450); }, 900);
}
const marcaDe = (m) => { let h = m.codigo.length; for (let i = 0; i < m.codigo.length; i++) h = (h * 31 + m.codigo.charCodeAt(i)) | 0; return h; }; // muda se a fase mudar: parada velha não vale
const sai = (op) => (op.aoSair ? op.aoSair() : vai(op.minha ? 'minhas' : 'casa'));
function pausa() {
  if (!J || J.pausa || J.fim || cena !== 'jogo') return; if (J.op.aoPausar) return J.op.aoPausar(J); if (!J.s.morto) anota(); J.pausa = true; Mus.para(); acordado(false); const op = J.op, de = (o) => () => { fecha(); comeca(J.f, { ...op, treino: false, brinca: false, ritmo: 1, ...o }); }, denovo = () => { J.pausa = false; pausa(); };
  const modos = op.desafio ? '' : op.treino ? '<div class="dupla"><button data-a="and">Andamento</button><button data-a="vale">Jogar valendo</button></div>' : op.brinca ? '<div class="dupla"><button data-a="treina">Treinar</button><button data-a="vale">Jogar valendo</button></div>' : '<div class="dupla"><button data-a="treina">Treinar</button><button data-a="brinca">Brincar</button></div>';
  painel(`<h2 id="pT">Pausa</h2><p>${J.f.nome ? esc(J.f.nome) + ', ' : ''}${op.treino ? 'treino' : op.brinca ? 'brincadeira' : 'tentativa ' + J.tent}. Você está em ${Math.max(0, J.pct || 0)}%.</p><div class="acoes"><button class="principal" data-a="segue"><b>Continuar</b></button>${modos}<div class="dupla"><button data-a="zero">Do começo</button><button data-a="aj">Ajustes</button></div><button data-a="sai">Sair da fase</button></div>`, { segue: () => { fecha(); segue(); }, zero: () => { fecha(); comeca(J.f, { ...op, doZero: true }); }, treina: () => treinar((x) => de({ treino: true, ritmo: x })(), denovo), and: () => treinar((x) => de({ treino: true, ritmo: x })(), denovo), brinca: () => brincar(de({ brinca: true }), denovo), vale: de({}), aj: () => ajustes(denovo), sai: () => { fecha(); sai(op); } }, false);
}
function segue() { if (!J) return; J.pausa = false; ult = 0; acordado(true); if (J.morte) return; const s = J.s; J.b0 = Fis.batidaDe(J.F, s.cx); J.n0 = s.n; J.b = J.b0 - 1.5; J.firme = 0; J.volta = true; pend = false; Mus.toca(J.f.musica, J.bpm, J.b0, 1.5 * 60 / J.bpm, true, J.roda); const v = J.bri || 0; J.bri = -1; brilha(v); }
$('bPausa').onclick = () => pausa();
document.addEventListener('visibilitychange', () => { if (document.hidden) { dedos.clear(); ap = false; if (cena === 'jogo') { if (J && J.op.livre) J.op.aoPausar(J); else pausa(); } else Mus.para(); } else { daOutra(); if (querVigia) acordado(true); } });

function gira(t) {
  if (cena !== 'jogo' || !J) return; quadro = requestAnimationFrame(gira); const dt = Math.min(0.05, ult ? (t - ult) / 1000 : 0.016); ult = t; if (!J.pausa && !J.morte) { folego(dt); if (S.grafico === 'auto') Luz.mede(dt); } const s = J.s, bps = J.bpm / 60;
  if (!J.pausa) {
    J.seg += dt; J.molaV += (-J.mola * 420 - J.molaV * 17) * dt; J.mola = Math.max(-0.28, Math.min(0.28, J.mola + J.molaV * dt)); for (const a of J.aneis) a.t += dt * 2.6; J.aneis = J.aneis.filter((a) => a.t < 1);
    if (J.morte) { J.morte -= dt; if (J.morte <= 0) { if ((J.op.treino || J.longo || J.leve) && J.pontos.length) { let p = J.pontos[J.pontos.length - 1]; p.q = (p.q || 0) + (J.b - J.b0 < 4 ? 1 : 0); if (p.q > 4 && !J.longo && (!J.leve || J.pontos.length > 1)) { J.pontos.pop(); p = J.pontos[J.pontos.length - 1]; J.manual = J.pontos.some((x) => x.mao); } J.tent++; p ? (J.est = p.s.est, poeNo(0, p)) : poeNo(J.op.de || 0); } else { J.tent++; poeNo(J.op.de || 0); } } }
    else if (!J.fim) {
      J.b += dt * bps; const a = Mus.batida(); if (a != null) { const at = a - S.atraso / 1000 * bps, e = at - J.b; if (J.firme < 6) { if (Math.abs(e) < 1.6 && J.b < J.b0) J.b = at; J.firme++; } else if (Math.abs(e) > 0.4) { Mus.toca(J.f.musica, J.bpm, Math.max(0, J.b + (0.05 + S.atraso / 1000) * bps), 0.05, true, J.roda); } /* conta o atraso do fone, senão recomeçaria sem parar */ else J.b += Math.max(-0.012, Math.min(0.012, e * 0.08)); }
      if (J.volta && J.b < J.b0 - 0.2) pend = false; // toque durante a contagem da volta não vira pulo atrasado
      const quer = J.n0 + Math.floor((J.b - J.b0) * Fis.PASSOS); let n = 0;
      while (s.n < quer && n++ < 60) { const p = J.op.robo ? J.op.robo(s) : ap || pend; J.op.brinca ? passoManso(s, p) : Fis.passo(J.F, s, p); pend = false; if (s.ev) trata(s.ev); if (J.op.livre) J.op.livre(J, p); if (s.n % 6 === 0) { J.traco.push(s.cx, s.y); if (J.traco.length > 6000) J.traco.splice(0, 1000); } if (J.op.treino && s.n % 16 === 0) { J.hist.push({ s: { ...s }, b: J.b }); if (J.hist.length > 48) J.hist.shift(); } if (s.morto) { morre(); break; } if (s.fim) { chega(); break; } }
      J.giro += dt * bps * s.vel * (s.chao || s.modo !== 'pandeiro' ? 1.05 : 1.75) * s.g; { const c = Math.floor(J.b / 16); if (c !== J.sec) { if (c > J.sec && c > 0 && !calmo()) { anel(s.cx, s.y + 0.5, 11, '#ffe08a'); anel(s.cx, s.y + 0.5, 6, Arte.CREME); lasca(14, s.cx, s.y + 0.5, ['#f3b935', '#e8487c', '#2f9a92', Arte.CREME], 9); J.molaV = 10; } J.sec = c; } } pinga(); avisaForma(); if (!J.morte && !J.fim) brilha(Math.floor(Math.max(0, Math.min(1, (J.b - J.limpo - 8) / 56)) * 16) / 16); const zq = zoomEm(s.cx); if (zq !== J.zoom) { J.zoom += (zq - J.zoom) * (1 - Math.exp(-dt * 2.6)); if (Math.abs(zq - J.zoom) < 0.002) J.zoom = zq; }
      if ((J.op.treino && !J.manual || J.longo || J.leve) && !s.morto && !J.fim) { const b = J.b, L = J.longo ? 48 : J.leve; if (J.cand && b - J.cand.b > 2.5) { if (L) { J.pontos = J.leve ? [...J.pontos.slice(-3), J.cand] : [J.cand]; anel(J.cand.s.cx, J.cand.s.y + 0.5, 3, '#8fd0c4'); Mus.efeito('triAberto', 0, 0.35); if (J.longo || (S.visto.parada | 0) < 4) { if (J.leve) { S.visto.parada = (S.visto.parada | 0) + 1; guarda(); } diz('Parada! Se cair, volta daqui', 1.6); } } else J.pontos.push(J.cand); J.cand = null; } if (!J.cand && b - J.ultPonto > (L || 6) && (s.chao || Fis.voa(s.modo) || s.modo === 'pipa' || s.modo === 'peteca' || s.modo === 'boto') && !s.car && !(s.modo === 'boi' && s.inv > -14) && seguro(s, b - J.ultPonto > (L ? L + 6 : 10) ? 32 : 64)) { J.cand = { s: { ...s }, b }; J.ultPonto = b; } }
      if (J.roda && J.b % Mus.TROCA > 90) { const n = Math.floor(J.b / Mus.TROCA) + 1; if (J.temRoda !== n) { J.temRoda = n; Mus.aquece(J.roda[n % J.roda.length], 0, 512, true); } } // a próxima música do mapa grande fica pronta antes
    } else { J.fimT = (J.fimT || 0) + dt; }
    J.treme = Math.max(0, J.treme - dt * 4); for (const p of J.parts) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy -= (p.gr != null ? p.gr : p.f === 'p' ? 0 : p.f === 'n' ? 3 : 16) * dt; if (p.f) p.vx *= 1 - 3 * dt; } J.parts = J.parts.filter((p) => p.t < p.d);
  }
  if (cena === 'jogo') desenha(dt);
}
function medida(W, H) { const deit = W > H, u = deit ? Math.min(H * 0.86 / 9.7, W / 15) : Math.min(W / 11.2, H * 0.6 / 9.6); return { u, ox: deit ? Math.min(W * 0.3, u * 7) : u * 2.7, chaoY: deit ? H - u * 1.15 : H * 0.7 }; }
// a paisagem não aproxima junto: volta ao tamanho da tela e aproveita o que já está desenhado
let lente = 1; const fundo0 = Cen.fundo; Cen.fundo = function (g, k, W, H, cy, camX, u, ...resto) { if (lente === 1) return fundo0(g, k, W, H, cy, camX, u, ...resto); g.save(); g.scale(1 / lente, 1 / lente); try { fundo0(g, k, Math.round(W * lente), Math.round(H * lente), Math.round(cy * lente), camX, u, ...resto); } finally { g.restore(); } };
function desenha(dt) {
  const parado0 = calmo();
  const { g, W, H, dpr } = ajusta($('tela')), m = medida(W, H), s = J.s, z = J.zoom, k = papelEm(J.s.cx), bat = Math.max(0, J.b), fr = J.morte || J.fim || J.pausa || J.b < J.b0 ? 0 : Math.max(0, Math.min(1.5, J.n0 + (J.b - J.b0) * Fis.PASSOS - s.n)), cx = s.cx + fr * s.vel / Fis.PASSOS + (J.fim ? (J.fimT || 0) * 7 : 0), y = s.y + (s.chao ? 0 : fr * s.vy / Fis.PASSOS), lim = (m.chaoY - 70) / (m.u * z) - 2;
  const alvo = !Fis.fechado(s.modo, s.g) ? Math.max(0, y - lim) : 0; J.camY += (alvo - J.camY) * Math.min(1, dt * 7); const tr = J.treme * J.treme * 4, camX = J.fim ? s.cx : cx;
  m.chaoY = Math.max(m.chaoY, H - Cen.SOLO_H * m.u * z + 2); // de longe, o chão desce um pouco para a gravura cobrir a tela toda
  // zoom: o mundo inteiro é desenhado do mesmo tamanho e a tela aproxima, assim nenhum carimbo precisa nascer de novo no meio da corrida
  g.setTransform(dpr * z, 0, 0, dpr * z, 0, 0); lente = z;
  const v = { W: W / z, H: H / z, u: m.u, dpr, ox: (m.ox + (Math.random() - 0.5) * tr) / z, chaoY: (m.chaoY + (Math.random() - 0.5) * tr) / z, camX, camY: J.camY, k: papelDe(J.f.papel), bat: J.b, t: J.seg, pego: (i) => s.est >> J.F.estrelas.indexOf(i) & 1, semFim: !!J.op.livre, quebrou: J.quebrou, contraste: S.contraste, calmo: calmo(), show: J.op.livre ? 0 : Mus.energia(Math.max(0, J.b)), cor: s.modo === 'prisma' ? s.cor : null, clima: J.F.climaEm ? J.F.climaEm(cx) : '' };
  const nl = J.op.livre ? 0 : Luz.nivel(S.grafico), luz = nl ? { n: nl, t: J.seg, cor: Arte.luzDe(Math.max(0, J.b), k), forca: v.show * (parado0 ? 0.5 : 0.35 + 0.65 * Math.pow(1 - (bat - Math.floor(bat)), 2)), calmo: parado0, limpo: S.contraste } : null; v.luz = luz;
  v.antes = (X, Y) => { if (!J.op.de && !J.op.livre && camX < 30) { const x = X(4.5), P = Arte.PAPEIS[k]; if (x > -200) { g.font = `900 ${Math.round(m.u * 1.05)}px Londrina`; g.textAlign = 'center'; g.lineJoin = 'round'; g.strokeStyle = P.tinta; g.lineWidth = m.u * 0.26; const tx = J.op.brinca ? 'Brincadeira' : J.op.treino ? 'Treino' : 'Tentativa ' + J.tent; g.strokeText(tx, x, Y(5)); g.fillStyle = Arte.CREME; g.fillText(tx, x, Y(5)); } } };
  const { X, Y } = Arte.mundo(g, J.F, v); lente = 1;
  if (!J.op.livre) for (const [mx, my] of J.marcas) { const x = X(mx), y = Y(my + 0.5), q = m.u * 0.16; if (x < -20 || x > W / z + 20) continue; g.globalAlpha = 0.7; g.lineCap = 'round'; for (const [c, w] of [[PAPEIS[k].tinta, 6], [Arte.CREME, 2.6]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x - q, y - q); g.lineTo(x + q, y + q); g.moveTo(x + q, y - q); g.lineTo(x - q, y + q); g.stroke(); } g.globalAlpha = 1; }
  if (J.op.antes) J.op.antes(g, X, Y, v);
  if (J.op.treino || J.longo || J.leve) for (const p of J.pontos.slice(J.manual ? -4 : -1)) { const x = X(p.s.cx), yy = Y(p.s.y); g.fillStyle = '#2f7a78'; g.strokeStyle = Arte.CREME; g.lineWidth = 3; g.beginPath(); g.moveTo(x, yy); g.lineTo(x, yy - m.u * 1.3); g.lineTo(x + m.u * 0.7, yy - m.u); g.lineTo(x, yy - m.u * 0.7); g.stroke(); g.fill(); }
  const P = PAPEIS[k], parado = calmo();
  for (const a of J.aneis) { const r = a.r * m.u * (0.25 + 0.75 * (1 - (1 - a.t) ** 2)); g.globalAlpha = 0.75 * (1 - a.t); g.strokeStyle = a.c; g.lineWidth = m.u * 0.13 * (1 - a.t) + 0.5; g.beginPath(); g.ellipse(X(a.x), Y(a.y), r, a.chato ? r * 0.26 : r, 0, 0, 7); g.stroke(); } g.globalAlpha = 1;
  if (!J.morte) {
    const px = X(cx), py = Y(y + 0.5), q = J.traco, pts = []; for (let i = Math.max(0, q.length - 24); i < q.length; i += 2) if (cx - q[i] < 6 && cx - q[i] > 0.12) pts.push(X(q[i]), Y(q[i + 1] + 0.5)); pts.push(px, py); (window.Visual && S.rastro ? Visual.rastro(g, S.rastro, pts, m.u, P, J.seg) : Arte.fitas(g, pts, m.u, P, J.seg));
    if ((s.modo === 'pandeiro' || s.modo === 'sapo') && !s.chao) { const alt = s.g > 0 ? y : 8 - y, f = Math.max(0.25, 1 - alt * 0.16); g.fillStyle = P.tinta; g.globalAlpha = 0.3 * f; g.beginPath(); g.ellipse(px, s.g > 0 ? Y(0) + 3 : Y(9) - 3, m.u * 0.46 * f, m.u * 0.1, 0, 0, 7); g.fill(); g.globalAlpha = 1; }
    const cheio2 = s.car ? s.car / Fis.CARGA : 0, mo = (parado ? 0 : J.mola) - cheio2 * 0.24, pisca = (J.seg % 3.1) < 0.13, cara = { chapeu: S.chapeu, sx: 1 - mo * 0.8, sy: 1 + mo, olho: pisca ? 0 : 1, boca: J.fim || !s.chao && s.vy * s.g > 0 || J.molaV > 4 ? 'canta' : 'riso' };
    if (cheio2) { g.strokeStyle = cheio2 >= 1 ? '#ffd866' : Arte.CREME; g.lineWidth = m.u * 0.12; g.beginPath(); g.arc(px, py, m.u * 0.85, -Math.PI / 2, -Math.PI / 2 + cheio2 * Math.PI * 2); g.stroke(); }
    if (J.fant) g.globalAlpha = 0.45 + 0.2 * Math.cos(J.seg * 15); const maior = s.modo === 'pandeiro' || s.modo === 'piao' || s.modo === 'peteca'; if (luz) Luz.heroi(g, px, py, Y(0), m.u, luz); Arte.jogador(g, s, px, maior ? py - s.g * m.u * 0.07 : py, maior ? m.u * 1.17 : m.u, PELES[S.pele], k, J.b, J.giro, cara); g.globalAlpha = 1;
  }
  for (const p of J.parts) { const vida = 1 - p.t / p.d, r = p.r * m.u; g.globalAlpha = Math.max(0, p.f === 'p' ? vida * 0.6 : Math.min(1, vida * 2)); g.save(); g.translate(X(p.x), Y(p.y)); if (window.Visual && Visual.parte && Visual.parte(g, p, r, P)) { g.restore(); continue; }
    if (p.f === 'p') { g.fillStyle = p.c; g.beginPath(); g.arc(0, 0, r * (1.5 - vida * 0.7), 0, 7); g.fill(); }
    else if (p.f === 'n') { g.rotate(p.a + Math.sin(p.t * 6) * 0.2); for (const [c, w] of [[P.tinta, r * 0.34], [p.c, 0]]) { g.fillStyle = g.strokeStyle = c; g.lineJoin = g.lineCap = 'round'; g.beginPath(); g.ellipse(-r * 0.2, r * 0.5, r * 0.32 + w / 2, r * 0.24 + w / 2, -0.4, 0, 7); g.fill(); g.lineWidth = r * 0.16 + w; g.beginPath(); g.moveTo(r * 0.06, r * 0.45); g.lineTo(r * 0.06, -r * 0.7); g.lineTo(r * 0.5, -r * 0.45); g.stroke(); } }
    else { g.rotate(p.a + p.t * 6); g.fillStyle = p.c; g.fillRect(-r, -r * 0.6, r * 2, r * 1.2); }
    g.restore(); } g.globalAlpha = 1;
  if (luz) Luz.frente(g, $('tela'), Y(0) * z * dpr, { ...luz, u: m.u * z * dpr, anda: camX * m.u * z * dpr });
}
window.addEventListener('resize', () => { if (cena === 'casa') casa(); });

window.Jogo = { tamanho, passoManso, exporta, importa, entra, abreFolheto, ajustes, totalEstrelas, aberto, dificuldade, difDe, calmo, veste, novidades, on, emite, novaTela, atalho, atualiza, resumo, S, vai, comeca, painel, fecha, avisa, guarda, manda, ajusta, dprDe, pronta, escolheMusica, nova, esc, diz, medida, get J() { return J; }, get cena() { return cena; }, segue, pausa };
const ini = () => { vai('casa'); if (/PP[123]\./.test(location.hash)) { const h = location.hash; history.replaceState(null, '', location.pathname); if (!recebe(h)) avisa('Este link de fase veio incompleto. Peça para mandarem de novo.', 5); } };
window.addEventListener('hashchange', () => { if (/PP[123]\./.test(location.hash)) { const h = location.hash; history.replaceState(null, '', location.pathname); if (cena === 'jogo' || cena === 'editor') vai('casa'); if (!recebe(h)) avisa('Este link de fase veio incompleto. Peça para mandarem de novo.', 5); } });
window.addEventListener('DOMContentLoaded', () => { veste(); ini(); if (document.fonts) document.fonts.ready.then(() => cena === 'casa' && casa()); });
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
