// Mesa de montagem: criar fases com o dedo, testar de qualquer ponto e batucar para a fase nascer.
(function () {
'use strict';
const { TIPOS, T, ALTO, deco, portal } = Fis, { PAPEIS } = Arte, $ = (i) => document.getElementById(i), { S, painel, fecha, avisa, esc } = Jogo;
const GRUPOS = [['chao', 'Chão'], ['perigo', 'Perigo'], ['ajuda', 'Ajuda'], ['portal', 'Portais'], ['enfeite', 'Enfeites']];
const FERR = [['por', 'Pôr', 'M12 5v14M5 12h14'], ['apagar', 'Tirar', 'M4 15l9-9 7 7-6 6H8zM9 10l7 7'], ['sel', 'Escolher', 'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4'], ['mao', 'Andar', 'M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4']];
const CURTO = { gVira: 'Avesso', gNormal: 'Chão', roda: 'Roda', nota: 'Nota' };
let E = null, sujo = false, tSalva = 0;
const chave = (o) => o.x * 32 + o.y + (deco(o.t) ? 16 : 0);

function abre(m, trilha) {
  const f = Fis.le(m.codigo); E = { m, f, objs: f.objs, camX: 0, camY: 0, z: 1, ferr: 'por', grupo: 'chao', peca: T.bloco, sel: null, des: [], ref: [], trilha: null, toques: [], queda: null, rota: null, ...(trilha || {}) };
  Jogo.vai('editor'); refaz(); monta(); Mus.aquece(f.musica); if ((S.visto.mesa || 0) < 3) { dica('Escolha uma peça e toque na mesa. Com dois dedos você anda e aproxima.', 6); S.visto.mesa = (S.visto.mesa || 0) + 1; } else $('edDica').hidden = true;
}
let tD; function dica(t, s) { $('edDica').textContent = t; $('edDica').hidden = false; clearTimeout(tD); tD = setTimeout(() => ($('edDica').hidden = true), (s || 3) * 1000); }
function refaz() { E.F = Arte.prepara(Fis.monta(E.objs)); E.em = new Map(E.objs.map((o) => [chave(o), o])); suja(); }
function suja() { if (!sujo) { sujo = true; requestAnimationFrame(desenha); } }
function salva() { clearTimeout(tSalva); if (!E) return; E.m.codigo = Fis.escreve({ ...E.f, objs: E.objs }); Jogo.guarda(); }
function mudou() { E.m.passou = false; E.m.melhor = 0; E.rota = null; refaz(); botoes(); clearTimeout(tSalva); tSalva = setTimeout(salva, 500); }
function lembra() { E.des.push(E.objs); if (E.des.length > 80) E.des.shift(); E.ref = []; }
const poeLista = (objs) => { lembra(); E.objs = objs; mudou(); };
function botoes() { $('eDes').disabled = !E.des.length; $('eRef').disabled = !E.ref.length; }

// ---------- painel de baixo ----------
function monta() {
  $('edFerr').innerHTML = FERR.map(([k, n, d]) => `<button data-f="${k}" aria-pressed="${E.ferr === k}" aria-label="${n}"><svg viewBox="0 0 24 24"><path d="${d}"/></svg>${n}</button>`).join('');
  $('edAbas').innerHTML = GRUPOS.map(([k, n]) => `<button role="tab" data-g="${k}" aria-selected="${E.grupo === k}">${n}</button>`).join('');
  $('edPecas').replaceChildren(...TIPOS.map((t, i) => [t, i]).filter(([t]) => t.grupo === E.grupo).map(([t, i]) => { const b = document.createElement('button'); b.append(Arte.icone(i, E.f.papel, 44, 2), CURTO[t.id] || t.nome); b.setAttribute('aria-pressed', E.peca === i && E.ferr === 'por'); b.onclick = () => { E.peca = i; E.ferr = 'por'; E.sel = null; monta(); if (EXPL[t.id] && !(S.visto['p' + i] > 1)) { dica(EXPL[t.id], 3.5); S.visto['p' + i] = (S.visto['p' + i] || 0) + 1; } suja(); }; return b; }));
  for (const b of $('edFerr').children) b.onclick = () => { E.ferr = b.dataset.f; if (E.ferr !== 'sel') E.sel = null; if (E.ferr === 'sel') dica('Arraste em volta do trecho que quer repetir, mover ou tirar.', 3.5); monta(); suja(); };
  for (const b of $('edAbas').children) b.onclick = () => { E.grupo = b.dataset.g; E.ferr = 'por'; E.sel = null; E.peca = TIPOS.findIndex((t) => t.grupo === E.grupo); $('edPecas').scrollLeft = 0; monta(); suja(); };
  barraSel(); botoes();
}
const EXPL = { tabua: 'Dá para subir na tábua por baixo.', cacto: 'Toque de novo na peça para pendurar no teto.', roda: 'A roda é maior que uma casa: deixe espaço em volta.', zabumba: 'Pisou, voa alto. Cai cinco casas depois.', nota: 'O jogador toca na tela em cima dela e pula no ar.', estrela: 'Até três por fase, em lugares difíceis.', mPipa: 'Daqui para a frente: segurar sobe, soltar desce.', mPiao: 'Daqui para a frente: cada toque troca chão e teto.', mPeteca: 'Daqui para a frente: cada toque dá um impulso para cima.', mPandeiro: 'Volta a ser pandeiro.', gVira: 'O jogador passa a correr no teto.', gNormal: 'O jogador volta para o chão.', vLento: 'Três casas por batida.', vNormal: 'Quatro casas por batida.', vRapido: 'Cinco casas por batida.' };
function barraSel() {
  const b = $('edSel'); b.hidden = !E.sel || !E.sel.pronto; if (b.hidden) return; b.style.bottom = $('edBaixo').offsetHeight + 10 + 'px';
  b.innerHTML = '<button data-a="rep">Repetir</button><button data-a="e" aria-label="Mover para a esquerda">←</button><button data-a="d" aria-label="Mover para a direita">→</button><button data-a="c" aria-label="Mover para cima">↑</button><button data-a="b" aria-label="Mover para baixo">↓</button><button data-a="v">Virar</button><button data-a="t">Tirar</button>';
  const A = { rep: repete, e: () => move(-1, 0), d: () => move(1, 0), c: () => move(0, 1), b: () => move(0, -1), v: vira, t: () => { const d = dentro(); poeLista(E.objs.filter((o) => !d.has(o))); E.sel = null; barraSel(); } }; for (const x of b.children) x.onclick = () => A[x.dataset.a]();
}
const dentro = () => { const s = E.sel; return new Set(E.objs.filter((o) => o.x >= s.x0 && o.x <= s.x1 && o.y >= s.y0 && o.y <= s.y1)); };
function junta(base, novos) { // os novos tomam o lugar do que estiver na mesma casa
  const k = new Set(novos.map(chave)), px = new Set(novos.filter((o) => portal(o.t)).map((o) => o.x)); let e = 0; const r = base.filter((o) => !k.has(chave(o)) && !(portal(o.t) && px.has(o.x))).concat(novos).filter((o) => o.t !== T.estrela || ++e <= 3);
  if (r.length > Fis.MAX) { avisa('A fase chegou ao limite de peças.'); return null; } return r; }
function move(dx, dy) { const s = E.sel, d = dentro(); if (!d.size || s.x0 + dx < 0 || s.y0 + dy < 0 || s.y1 + dy >= ALTO || s.x1 + dx > Fis.LARGO) return; const r = junta(E.objs.filter((o) => !d.has(o)), [...d].map((o) => ({ ...o, x: o.x + dx, y: o.y + dy }))); if (!r) return; s.x0 += dx; s.x1 += dx; s.y0 += dy; s.y1 += dy; poeLista(r); }
function vira() { const s = E.sel, d = dentro(); poeLista(E.objs.filter((o) => !d.has(o)).concat([...d].map((o) => ({ ...o, y: s.y0 + s.y1 - o.y, f: TIPOS[o.t].vira ? 1 - o.f : o.f })))); }
function repete() { const s = E.sel, d = dentro(); if (!d.size) return; const w = Math.ceil((s.x1 - s.x0 + 1) / 4) * 4; if (s.x1 + w > Fis.LARGO) return avisa('A fase chegou ao tamanho máximo.'); const r = junta(E.objs, [...d].map((o) => ({ ...o, x: o.x + w }))); if (!r) return; poeLista(r); s.x0 += w; s.x1 += w; const m = medida(); if (s.x1 > E.camX + (m.W - m.ox) / m.u - 1) E.camX = Math.max(0, s.x1 - (m.W - m.ox) / m.u + 3); suja(); }

// ---------- mesa ----------
function medida() { const r = $('mesa').getBoundingClientRect(), cima = $('mapa').getBoundingClientRect().bottom, baixo = r.height - $('edBaixo').offsetHeight, h = baixo - cima, u = Math.max(16, Math.min(38, h / 9.8)) * E.z, sobra = h - u * 9.8; return { W: r.width, H: r.height, u, ox: 14, chaoY: baixo - u * 0.55 - Math.max(0, sobra) * 0.4, cima, baixo, camMax: Math.max(0, -sobra / u) }; }
const bandeira = () => (E.camX < 1 ? 0 : Math.round(E.camX + 1.5));
function desenha() {
  sujo = false; if (!E || Jogo.cena !== 'editor') return; const { g, W, H, dpr } = Jogo.ajusta($('mesa')), m = medida(), k = E.f.papel, P = PAPEIS[k]; E.camY = Math.max(0, Math.min(m.camMax, E.camY)); E.camX = Math.max(0, Math.min(Math.max(E.F.fim + 12, 40), E.camX));
  const v = { W, H, u: m.u, dpr, ox: m.ox, chaoY: m.chaoY, camX: E.camX, camY: E.camY, k, bat: null };
  v.antes = (X, Y) => {
    const a = Math.floor(E.camX) - 1, b = Math.ceil(E.camX + W / m.u) + 1, t = Y(ALTO), c = Y(0); g.fillStyle = P.escuro ? 'rgba(255,244,220,.13)' : 'rgba(38,22,19,.13)'; for (let x = a; x < b; x++) g.fillRect(Math.round(X(x)), t, 1, c - t); for (let y = 0; y <= ALTO; y++) g.fillRect(0, Math.round(Y(y)), W, 1);
    const b0 = Math.max(0, Math.floor(Fis.batidaDe(E.F, Math.max(0, a)))); g.textAlign = 'left'; g.font = '900 17px Londrina'; for (let n = b0; ; n++) { const x = Fis.xDaBatida(E.F, n); if (x > b) break; const forte = n % 4 === 0; g.fillStyle = P.escuro ? Arte.CREME : P.tinta; g.globalAlpha = forte ? 0.75 : 0.35; g.fillRect(Math.round(X(x)) - 1, t - (forte ? 16 : 0), forte ? 3 : 2, c - t + (forte ? 16 : 0)); if (forte) { g.globalAlpha = 0.9; g.fillText(n / 4 + 1, X(x) + 6, t - 4); } g.globalAlpha = 1; }
  };
  const { X, Y } = Arte.mundo(g, E.F, v);
  const linha = (p, cor, passo) => { if (!p || p.length < 4) return; for (const [c, w] of [[P.tinta, 7], [cor, 3.5]]) { g.strokeStyle = c; g.lineWidth = w; g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i < p.length; i += passo) { const x = X(p[i]), y = Y(p[i + 1] + 0.5); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } };
  linha(E.rota, '#8fd0a8', 2); linha(E.trilha, '#f0b93e', 2);
  for (const [x, y] of E.toques) { g.fillStyle = P.tinta; g.beginPath(); g.arc(X(x), Y(y + 0.5), 8, 0, 7); g.fill(); g.fillStyle = Arte.CREME; g.beginPath(); g.arc(X(x), Y(y + 0.5), 5, 0, 7); g.fill(); }
  if (E.queda) { const x = X(E.queda[0]), y = Y(E.queda[1] + 0.5); for (const [c, w] of [[Arte.CREME, 10], ['#c8402b', 5]]) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 10, y - 10); g.lineTo(x + 10, y + 10); g.moveTo(x + 10, y - 10); g.lineTo(x - 10, y + 10); g.stroke(); } }
  { const x = X(bandeira()); g.fillStyle = '#2f7a78'; g.strokeStyle = Arte.CREME; g.lineWidth = 2; g.beginPath(); g.moveTo(x, Y(0)); g.lineTo(x, Y(0) - m.u * 1.5); g.lineTo(x + m.u * 0.9, Y(0) - m.u * 1.15); g.lineTo(x + 3, Y(0) - m.u * 0.8); g.lineTo(x + 3, Y(0)); g.closePath(); g.stroke(); g.fill(); }
  if (E.sel) { const s = E.sel, x = X(s.x0), y = Y(s.y1 + 1), w = (s.x1 - s.x0 + 1) * m.u, h = (s.y1 - s.y0 + 1) * m.u; g.fillStyle = 'rgba(240,185,62,.25)'; g.fillRect(x, y, w, h); g.strokeStyle = P.tinta; g.lineWidth = 5; g.strokeRect(x, y, w, h); g.strokeStyle = '#f0b93e'; g.lineWidth = 2.5; g.strokeRect(x, y, w, h); }
  desenhaMapa();
}
const escala = (W) => W / Math.max(120, E.F.fim + 24);
function desenhaMapa() { const { g, W, H } = Jogo.ajusta($('mapa')), P = PAPEIS[E.f.papel], e = escala(W), h = (H - 6) / ALTO; g.fillStyle = P.papel; g.fillRect(0, 0, W, H); for (const o of E.objs) { if (deco(o.t)) continue; if (portal(o.t)) { g.fillStyle = P.escuro ? '#f0b93e' : '#8a4a1c'; g.fillRect(o.x * e, 0, Math.max(2, e), H); continue; } const t = TIPOS[o.t]; g.fillStyle = t.solido ? (P.escuro ? Arte.CREME : P.perto) : t.grupo === 'perigo' ? (P.escuro ? '#f0957a' : P.tinta) : '#f0b93e'; g.fillRect(o.x * e, H - 3 - (o.y + 1) * h, Math.max(1.6, e), h + 0.5); } if (E.queda) { g.fillStyle = '#c8402b'; g.fillRect(E.queda[0] * e - 1.5, 0, 3, H); } const m = medida(), a = E.camX * e, w = (m.W / m.u) * e; g.strokeStyle = Arte.CREME; g.lineWidth = 6; g.strokeRect(a + 2, 2, w, H - 5); g.strokeStyle = P.tinta; g.lineWidth = 2.5; g.strokeRect(a + 2, 2, w, H - 5); }

// ---------- dedos ----------
const ded = new Map(); let gesto = null;
const casaEm = (x, y) => { const m = medida(), r = $('mesa').getBoundingClientRect(); return [Math.floor(E.camX + (x - r.left - m.ox) / m.u), Math.floor(E.camY + (m.chaoY - (y - r.top)) / m.u)]; };
function poe(x, y) {
  if (y < 0 || y >= ALTO || x > Fis.LARGO) return; const t = E.peca; if (x < 4 && !deco(t)) { dica('As quatro primeiras casas ficam livres para o jogador largar.', 2.5); return; }
  const o = { t, x, y, f: 0 }, tem = E.em.get(chave(o)); if (tem && tem.t === t) return; if (t === T.estrela && E.F.estrelas.length >= 3) { avisa('Cada fase tem no máximo três estrelas.'); return; }
  if (TIPOS[t].vira) { const so = (yy) => { const q = E.em.get(x * 32 + yy); return q && TIPOS[q.t].solido; }; if ((y === ALTO - 1 || so(y + 1)) && y > 0 && !so(y - 1)) o.f = 1; }
  const r = junta(E.objs, [o]); if (r) { E.objs = r; gesto.fez = true; mudou(); Mus.efeito(TIPOS[t].grupo === 'perigo' ? 'tamborim' : 'vara', 0, 0.3); }
}
function tira(x, y) { const o = E.em.get(x * 32 + y) || E.objs.find((p) => portal(p.t) && p.x === x) || E.em.get(x * 32 + y + 16); if (o) { E.objs = E.objs.filter((p) => p !== o); gesto.fez = true; mudou(); } }
function age(x, y) { if (E.ferr === 'por') poe(x, y); else if (E.ferr === 'apagar') tira(x, y); }
$('mesa').addEventListener('pointerdown', (e) => {
  if (!E) return; Mus.liga(); $('mesa').setPointerCapture(e.pointerId); ded.set(e.pointerId, [e.clientX, e.clientY]); const [x, y] = casaEm(e.clientX, e.clientY);
  if (ded.size === 2) { if (gesto && gesto.antes && gesto.fez) { E.objs = gesto.antes; mudou(); } if (gesto && gesto.tipo === 'sel') E.sel = gesto.selA; const [a, b] = [...ded.values()]; gesto = { tipo: 'pinca', d: Math.hypot(a[0] - b[0], a[1] - b[1]), z: E.z, mx: (a[0] + b[0]) / 2, my: (a[1] + b[1]) / 2, camX: E.camX, camY: E.camY }; barraSel(); suja(); return; }
  if (ded.size > 2) return;
  if (E.ferr === 'mao') { gesto = { tipo: 'mao', x: e.clientX, y: e.clientY, camX: E.camX, camY: E.camY }; return; }
  if (E.ferr === 'sel') { const s = E.sel; if (s && s.pronto && x >= s.x0 && x <= s.x1 && y >= s.y0 && y <= s.y1) gesto = { tipo: 'leva', x, y }; else { gesto = { tipo: 'sel', x, y, selA: s }; E.sel = { x0: Math.max(0, x), x1: Math.max(0, x), y0: lim(y), y1: lim(y) }; } barraSel(); suja(); return; }
  gesto = { tipo: 'risco', x, y, antes: E.objs, fez: false }; const o = E.em.get(x * 32 + y + (deco(E.peca) ? 16 : 0)); if (E.ferr === 'por' && o && o.t === E.peca) gesto.mesmo = o; else age(x, y);
});
const lim = (y) => Math.max(0, Math.min(ALTO - 1, y));
$('mesa').addEventListener('pointermove', (e) => {
  if (!ded.has(e.pointerId) || !gesto) return; ded.set(e.pointerId, [e.clientX, e.clientY]); const m = medida();
  if (gesto.tipo === 'pinca') { if (ded.size < 2) return; const [a, b] = [...ded.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, u0 = m.u / E.z * gesto.z, foco = gesto.camX + (gesto.mx - m.ox) / u0; E.z = Math.max(0.5, Math.min(1.7, gesto.z * d / gesto.d)); const u = medida().u; E.camX = foco - (mx - m.ox) / u; E.camY = gesto.camY + (my - gesto.my) / u; suja(); return; }
  if (gesto.tipo === 'mao') { E.camX = gesto.camX - (e.clientX - gesto.x) / m.u; E.camY = gesto.camY + (e.clientY - gesto.y) / m.u; suja(); return; }
  const [x, y] = casaEm(e.clientX, e.clientY); if (x === gesto.x && y === gesto.y) return;
  if (gesto.tipo === 'sel') { E.sel = { x0: Math.max(0, Math.min(x, gesto.x)), x1: Math.max(0, x, gesto.x), y0: lim(Math.min(y, gesto.y)), y1: lim(Math.max(y, gesto.y)) }; suja(); return; }
  if (gesto.tipo === 'leva') { const ax = E.sel.x0; move(x - gesto.x, 0); if (E.sel.x0 !== ax) gesto.x = x; const ay = E.sel.y0; move(0, y - gesto.y); if (E.sel.y0 !== ay) gesto.y = y; return; }
  if (gesto.tipo === 'risco') { gesto.mesmo = null; if (E.ferr === 'por' && portal(E.peca)) return; const n = Math.max(Math.abs(x - gesto.x), Math.abs(y - gesto.y)), ax = gesto.x, ay = gesto.y; for (let i = 1; i <= n; i++) age(Math.round(ax + (x - ax) * i / n), Math.round(ay + (y - ay) * i / n)); gesto.x = x; gesto.y = y; }
});
function larga(e) {
  if (!ded.delete(e.pointerId) || !gesto) return;
  if (gesto.tipo === 'pinca') { if (!ded.size) gesto = null; return; }
  if (gesto.tipo === 'risco') { const o = gesto.mesmo; if (o) { E.objs = E.objs.filter((p) => p !== o); if (TIPOS[o.t].vira && !o.f) E.objs.push({ ...o, f: 1 }); gesto.fez = true; mudou(); } if (gesto.fez) { E.des.push(gesto.antes); if (E.des.length > 80) E.des.shift(); E.ref = []; botoes(); $('edDica').hidden = true; } }
  if (gesto.tipo === 'sel') { E.sel.pronto = true; if (!dentro().size) { E.sel = null; dica('Não tem peça nesse pedaço.', 2); } barraSel(); suja(); }
  gesto = null;
}
$('mesa').addEventListener('pointerup', larga); $('mesa').addEventListener('pointercancel', larga);
$('mesa').addEventListener('wheel', (e) => { e.preventDefault(); if (e.ctrlKey) E.z = Math.max(0.5, Math.min(1.7, E.z * (1 - e.deltaY * 0.01))); else E.camX += (e.deltaX + e.deltaY) / 30; suja(); }, { passive: false });
let mapaDedo = false; const mapaVai = (e) => { const r = $('mapa').getBoundingClientRect(), m = medida(); E.camX = (e.clientX - r.left) / escala(r.width) - m.W / m.u / 2; suja(); };
$('mapa').addEventListener('pointerdown', (e) => { mapaDedo = true; $('mapa').setPointerCapture(e.pointerId); mapaVai(e); }); $('mapa').addEventListener('pointermove', (e) => mapaDedo && mapaVai(e)); for (const t of ['pointerup', 'pointercancel']) $('mapa').addEventListener(t, () => (mapaDedo = false));
$('eDes').onclick = () => { if (!E.des.length) return; E.ref.push(E.objs); E.objs = E.des.pop(); E.sel = null; mudou(); barraSel(); }; $('eRef').onclick = () => { if (!E.ref.length) return; E.des.push(E.objs); E.objs = E.ref.pop(); E.sel = null; mudou(); barraSel(); };
$('eSair').onclick = () => { salva(); Jogo.vai('minhas'); };
window.addEventListener('keydown', (e) => { if (Jogo.cena !== 'editor' || !$('veu').hidden) return; if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); $(e.shiftKey ? 'eRef' : 'eDes').click(); } if (e.key === 'ArrowRight') { E.camX += 4; suja(); } if (e.key === 'ArrowLeft') { E.camX -= 4; suja(); } });
window.addEventListener('resize', () => { if (Jogo.cena === 'editor') { barraSel(); suja(); } });

// ---------- testar ----------
function testa() {
  if (!E.objs.some((o) => !deco(o.t))) return avisa('Coloque pelo menos um obstáculo antes de testar.'); salva(); E.sel = null; Mus.liga(); const de = bandeira(), X = E, cam = E.camX; let toques = [];
  const volta = (j, limpo) => { if (!limpo) { X.trilha = j.traco.slice(); X.toques = toques; } const v = { ...X }; Jogo.vai('editor'); E = v; if (X.queda && !limpo) { const m = medida(), larg = m.W / m.u; if (X.queda[0] < cam || X.queda[0] > cam + larg - 2) E.camX = Math.max(0, X.queda[0] - larg * 0.6); } refaz(); monta(); };
  X.queda = null; X.trilha = null; X.toques = [];
  Jogo.comeca({ ...E.f, objs: E.objs }, { F: E.F, de, dica: de ? 'Testando a partir da bandeira' : 'Testando do começo', aoToque: (j) => { toques.push([j.s.cx, j.s.y]); }, aoCair: (j) => { X.trilha = j.traco.slice(); X.queda = [j.s.cx, j.s.y]; X.toques = toques; toques = []; }, aoPausar: (j) => { if (!j.morte && j.traco.length > 30) { X.queda = null; volta(j); } else volta(j, true); },
    aoChegar: (j) => { X.trilha = j.traco.slice(); X.toques = toques; X.queda = null; if (!de) { X.m.passou = true; X.m.melhor = 100; Jogo.guarda(); } volta(j); painel(`<h2 id="pT">Você passou!</h2><p>${de ? 'Agora teste do começo: leve o mapa para o início e toque em Testar.' : 'A fase está pronta para desafiar alguém.'}</p><div class="acoes">${de ? '' : '<button class="principal" data-a="m"><b>Mandar a fase</b></button>'}<button data-a="c">Continuar montando</button></div>`, { m: () => { fecha(); Jogo.manda(X.m); }, c: () => fecha() }); } });
}
$('eTesta').onclick = testa;

// ---------- mais ----------
$('eMais').onclick = function mais() {
  const f = E.f; painel(`<h2 id="pT">Sua fase</h2><label class="linha" style="display:block">Nome <input type="text" id="mN" maxlength="30" value="${esc(f.nome)}"></label><div class="acoes" style="margin-top:0"><button data-a="mus">Música: ${Mus.SONGS[f.musica].nome}</button></div><label class="linha">Andamento <input type="range" id="mB" min="90" max="150" step="2" value="${f.bpm}"><span id="mBt" style="min-width:2.6em;text-align:right">${f.bpm}</span></label><b>Papel do folheto</b><div class="grade">${PAPEIS.map((p, i) => `<button data-a="p${i}" aria-pressed="${i === f.papel}"><span class="cor" style="background:${p.papel}"></span>${p.nome}</button>`).join('')}</div>
  <div class="acoes"><button class="principal op" data-a="da"><b>Dá para passar?</b><small>Um robô joga a sua fase e mostra o caminho, ou onde ela trava.</small></button><div class="dupla"><button data-a="abre">Abrir 1 batida</button><button data-a="tira">Fechar 1 batida</button></div><p>Abrir e fechar valem na bandeira verde, onde o teste começa.</p><button data-a="enf">Espalhar enfeites</button><button data-a="manda">Mandar para alguém</button></div>`, {
    mus: () => Jogo.escolheMusica((k) => { f.musica = k; f.bpm = Mus.SONGS[k].bpm; salva(); mais(); }, f.musica), da: () => { fecha(true); robo(); }, manda: () => { fecha(true); salva(); Jogo.manda(E.m); },
    abre: () => { const b = Math.max(4, bandeira()); fecha(true); poeLista(E.objs.map((o) => (o.x >= b ? { ...o, x: o.x + 4 } : o)).filter((o) => o.x <= Fis.LARGO)); dica('Abri quatro casas na bandeira.'); }, tira: () => { const b = Math.max(4, bandeira()); fecha(true); poeLista(E.objs.filter((o) => o.x < b || o.x >= b + 4).map((o) => (o.x >= b + 4 ? { ...o, x: o.x - 4 } : o))); dica('Fechei quatro casas na bandeira.'); },
    enf: () => { fecha(true); const n = E.objs.filter((o) => !deco(o.t)); lembra(); Fases.enfeita(n, E.F.fim - 4, 1 + Math.floor(Math.random() * 900)); E.objs = n; mudou(); },
    ...Object.fromEntries(PAPEIS.map((_, i) => ['p' + i, () => { f.papel = i; salva(); monta(); suja(); for (const [j, b] of [...$('painel').querySelectorAll('.grade button')].entries()) b.setAttribute('aria-pressed', i === j); }])) }, () => salva());
  $('mN').oninput = () => { f.nome = $('mN').value.trim() || 'Fase sem nome'; salva(); }; $('mB').oninput = () => { f.bpm = +$('mB').value; $('mBt').textContent = f.bpm; salva(); };
};
function robo() {
  const X = E, it = Fis.resolve(E.F, 0, 420), F = E.F; E.rota = null; (function f() {
    if (E !== X || X.F !== F || Jogo.cena !== 'editor') return; const t = performance.now(); let r; do r = it.next(); while (!r.done && performance.now() - t < 24);
    if (!r.done) { dica('O robô está jogando: ' + Math.round(r.value * 100) + '%', 5); return setTimeout(f, 0); }
    const c = Fis.caminho(r.value.no); X.rota = c.flatMap((p) => [p[0], p[1]]); X.trilha = null; X.toques = []; X.queda = null;
    if (r.value.ok) { dica('Dá para passar! A linha verde é um caminho possível.', 5); } else { const u = c[c.length - 1]; X.queda = [u[0], u[1]]; const m = medida(); X.camX = Math.max(0, u[0] - m.W / m.u * 0.6); dica('O robô não achou caminho: travou no X vermelho. Mude as peças ali.', 6); } suja(); })();
}

// ---------- batucar: a fase nasce do ritmo ----------
function batuca(meta) {
  const F = Arte.prepara(Fis.monta([])); F.fim = 4 * 96; const pulos = [];
  const acaba = () => { if (pulos.length < 4) { Jogo.vai('minhas'); return avisa('Batuque pelo menos quatro vezes para a fase nascer.', 4); } const objs = nasce(pulos); const m = Jogo.nova({ ...meta, objs }); abre(m); dica(`Sua fase nasceu com ${pulos.length} batidas. Toque em Testar!`, 6); };
  Jogo.comeca({ ...meta, objs: [] }, { F, livre: (j) => { if (j.s.ev & 1) pulos.push(j.s.cx); }, dica: 'Bata o dedo no ritmo! Toque no quadrado quando quiser acabar.', aoPausar: acaba, aoChegar: acaba, antes: (g, X, Y, v) => { for (const p of pulos) { const x = X(p); if (x < -30) continue; g.fillStyle = PAPEIS[v.k].cor; g.strokeStyle = Arte.CREME; g.lineWidth = 3; g.beginPath(); g.arc(x, Y(0) - 2, v.u * 0.3, 0, 7); g.stroke(); g.fill(); } } });
}
const semFim = (l) => { const F = Fis.monta(l); F.fim = 1e6; return F; };
function nasce(pulos) {
  const q = []; for (const p of pulos) { let c = Math.round(p / 2) * 2; if (q.length && c < q[q.length - 1] + 4) c = q[q.length - 1] + 4; if (c >= 4) q.push(c); }
  let sem = Math.floor(pulos.reduce((a, b) => a + b * 97, 7)) % 99991 + 1; const rnd = () => (sem = (sem * 16807) % 2147483647) / 2147483647; const b = T.bloco, ti = T.tijolo, objs = []; let alt = 0, antes = null; const P = (t, x, y) => ({ t, x, y, f: 0 });
  const col = (x, h) => Array.from({ length: h }, (_, y) => P(y === h - 1 ? b : ti, x, y));
  let s = Fis.nasce(semFim([]), 0); const estado = [];
  const vale = (lista, i) => { const F = semFim(lista), t = { ...estado[i] }, prox = q[i + 1] == null ? q[i] + 7 : q[i + 1]; while (!t.morto && t.cx < prox - 0.05) Fis.passo(F, t, t.cx >= q[i] && t.cx <= q[i] + 0.3); return !t.morto && t.chao ? t : null; };
  for (let i = 0; i < q.length; i++) {
    const t = q[i], gap = (q[i + 1] || t + 8) - t; if (i === 0) { const F = semFim([]); while (s.cx < t - 0.05) Fis.passo(F, s, false); } estado[i] = { ...s };
    const perigo = [[P(T.cacto, t + 1, 0)], [P(T.cacto, t + 1, 0), P(T.cacto, t + 2, 0)], [P(T.fogueira, t + 1, 0), P(T.cactinho, t + 2, 0)], [P(T.cactinho, t + 1, 0), P(T.cacto, t + 2, 0)]].sort(() => rnd() - 0.5);
    const sobe = (h) => { const l = []; for (let x = t + 2; x <= t + gap; x++) l.push(...col(x, h)); if (alt) l.push(P(T.cacto, t + 1, 0)); return l; }; const ponte = (h) => { const l = []; for (let x = t + 1; x <= t + gap; x++) { if (x > t + 1) l.push(P(T.tabua, x, h - 1)); if (h > 1) l.push(P(T.cacto, x, 0)); } return l; };
    const op = []; if (gap <= 8 && rnd() < 0.55) { if (alt < 3) op.push([sobe(alt + 1), alt + 1]); if (alt) op.push([sobe(alt), alt]); op.push([ponte(2), 2]); if (rnd() < 0.5) op.reverse(); } if (alt) op.push([[P(T.cacto, t + 1, 0), P(T.cacto, t + 2, 0)], 0]); for (const p of perigo) op.push([p, 0]);
    if (rnd() < 0.4) op.push(op.shift()); let ok = null; for (const [l, h] of op) { const oc = new Set(objs.map((o) => o.x * 16 + o.y)), n = l.filter((o) => !oc.has(o.x * 16 + o.y)), r = vale(objs.concat(n), i); if (r) { ok = r; objs.push(...n); alt = h; break; } }
    if (!ok) { ok = vale(objs, i); alt = 0; } if (ok) s = ok; else { const F = semFim(objs); s = Fis.nasce(F, (q[i + 1] || t + 8) - 0.05); }
  }
  for (const k of [0.25, 0.55, 0.85]) { const t = q[Math.floor(q.length * k)]; const y = 3; if (!objs.some((o) => o.x === t + 2 && o.y >= y - 1)) { const e = P(T.estrela, t + 2, y); objs.push(e); } }
  Fases.enfeita(objs, q[q.length - 1] + 8, sem % 900 + 1); return objs;
}
window.Editor = { abre, batuca, nasce, get E() { return E; }, desenha };
})();
