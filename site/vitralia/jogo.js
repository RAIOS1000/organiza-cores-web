// Vitrália: telas, desenho e toque.
(function () {
'use strict';
const R = window.Regras, V = window.Vitrais, S = window.Som, { L, A, TOPO, PEDRA, GROSSO, FAISCA } = R, $ = id => document.getElementById(id), TAU = Math.PI * 2;
const CHUMBO = V.CHUMBO, CORES = ['', '#d3203b', '#2456d6', '#f7ab1e', '#149c61', '#8c46cc'], NOMES = ['', 'rubi', 'azuis', 'âmbar', 'verdes', 'violeta'];
const UM = ['', 'rubi', 'azul', 'âmbar', 'verde', 'violeta'];
const FV = V.PARTES, NF = R.FASES.length, NM = V.CENAS.length; // fases por vitral, fases e vitrais
// ---------- progresso ----------
const K = 'vitralia_v1', NOVO = { est: [], rec: { fim: 0, calma: 0, dia: null }, op: { som: true, mus: true, vib: true, mov: true, marcas: false, livre: false }, meios: {}, vistas: {} };
let G;
try { const s = JSON.parse(localStorage.getItem(K)) || {}; G = { ...NOVO, ...s, rec: { ...NOVO.rec, ...s.rec }, op: { ...NOVO.op, ...s.op }, vistas: { ...s.vistas }, meios: { ...s.meios } }; if (!Array.isArray(G.est)) G.est = []; G.est = G.est.slice(0, NF).map(v => v === null ? null : Math.max(0, Math.min(3, v | 0))); } catch (e) { G = JSON.parse(JSON.stringify(NOVO)); }
if (matchMedia('(prefers-reduced-motion:reduce)').matches && !localStorage.getItem(K)) G.op.mov = false;
const guarda = () => { try { localStorage.setItem(K, JSON.stringify(G)); } catch (e) {} };
const passou = i => G.est[i] !== undefined && G.est[i] !== null; // pular conta como passar, com 0 estrela
const abertaAte = () => { let i = 0; while (i < NF && i < G.est.length && passou(i)) i++; return Math.min(i, NF - 1); };
const aberta = i => G.op.livre || i <= abertaAte();
const tudo = () => R.FASES.every((f, i) => passou(i));
const total = () => G.est.reduce((a, b) => a + (b || 0), 0);
const hoje = () => { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
const mil = n => n.toLocaleString('pt-BR');
const vibra = p => { if (G.op.vib && navigator.vibrate) try { navigator.vibrate(p); } catch (e) {} };
let dpr = Math.min(2, window.devicePixelRatio || 1);
function folha(c, w, h) { const a = Math.round(w * dpr), b = Math.round(h * dpr); if (c.width !== a || c.height !== b) { c.width = a; c.height = b; } const x = c.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); return x; }

// ---------- ambiente ----------
let mundoCor = -1;
function ambiente(m) { if (m === mundoCor) return; mundoCor = m; const c = V.CENAS[m], s = document.documentElement.style; s.setProperty('--pa', c.parede[0]); s.setProperty('--pb', c.parede[1]); s.setProperty('--tinta', c.tinta); document.querySelector('meta[name=theme-color]').content = V.mistura(c.parede[0], c.parede[1], .5); }
function luz(m) { const c = $('luz'); if (m === null) { c.hidden = true; return; } c.hidden = false; c.width = 90; c.height = 180; const x = c.getContext('2d'); x.drawImage(V.monta(m).acesa, 0, 20, 90, 130); }
const partes = m => k => passou(m * FV + k) ? 1 : 0;
function vitral(c, m, quanto) { const r = c.getBoundingClientRect(), w = r.width || 200, e = Math.min(1.5, Math.max(.5, Math.round(w * dpr / V.W * 2) / 2)); c.width = Math.round(w * dpr); c.height = Math.round(w * dpr * V.H / V.W); const x = c.getContext('2d'); x.setTransform(c.width / V.W, 0, 0, c.height / V.H, 0, 0); V.desenha(x, m, e, quanto); }

// ---------- telas ----------
let tela = 'menu', mundo = 0;
function vai(t) {
  tela = t; ['menu', 'mapa', 'jogo', 'fim'].forEach(k => { $(k).hidden = k !== t; }); fecha(); luz(null); $('obra').hidden = true;
  if (t === 'menu') { mundo = Math.floor(abertaAte() / FV); ambiente(mundo); luz(mundo); pintaMenu(); S.musica(V.CENAS[mundo].mus); S.forca(0); }
  if (t === 'mapa') pintaMapa();
}
function pintaMenu() {
  const jb = $('janelaBt').getBoundingClientRect(), jh = Math.max(60, Math.min(jb.height, jb.width * V.H / V.W)); $('janela').style.cssText = `height:${jh}px;width:${jh * V.W / V.H}px`;
  const i = abertaAte(); vitral($('janela'), mundo, G.est.length ? partes(mundo) : () => 1); // na primeira visita mostra o vitral pronto, que é o prêmio
  const b = $('bJogar'); b.children[0].textContent = tudo() ? 'Jogar de novo' : i ? 'Continuar' : 'Jogar'; b.children[1].textContent = tudo() ? 'Escolha um vitral' : `Fase ${i + 1}: ${V.CENAS[mundo].nome}` + (meio('fase', i) ? ', do ponto em que parou' : '');
  $('sCalma').textContent = meio('calma') ? 'continuar' : 'nunca perde';
  $('sFim').textContent = meio('fim') ? 'continuar' : G.rec.fim ? 'recorde ' + mil(G.rec.fim) : 'até encher'; const d = G.rec.dia; $('sDia').textContent = meio('dia') ? 'continuar' : d && d.d === hoje() ? 'hoje: ' + mil(d.p) : '60 peças';
}
// Partida parada de cada modo; a do dia só vale no mesmo dia e a de fase só na mesma fase.
const meio = (m, i) => { const o = G.meios[m]; return o && (m !== 'fase' || o.i === i) && (m !== 'dia' || o.d === hoje()) ? o.foto : null; };
const nomeModo = (m, i) => m === 'fase' ? 'fase ' + (i + 1) : m === 'fim' ? 'Sem fim' : m === 'dia' ? 'Do dia' : 'Sem pressa';
function est(n, t) { let h = '<span class="est">'; for (let i = 0; i < 3; i++) h += `<i class="${i < n ? 'on' : ''}"></i>`; return h + '</span>'; }
const pronto = m => [...Array(FV).keys()].every(k => passou(m * FV + k));
const historia = m => { const c = V.CENAS[m]; return `${c.texto}<small>${c.fonte} · ${c.festa}</small>`; };
function pintaMapa() {
  ambiente(mundo); luz(mundo); const c = V.CENAS[mundo]; $('mapaNome').textContent = c.nome; $('mapaTot').textContent = total() + ' de ' + NF * 3; $('mapaTot').setAttribute('aria-label', total() + ' de ' + NF * 3 + ' estrelas');
  $('mAnt').disabled = mundo === 0; $('mProx').disabled = mundo === NM - 1; 
  let n = 0; for (let k = 0; k < FV; k++) if (passou(mundo * FV + k)) n++;
  const cheio = n === FV; $('mapaV').classList.toggle('pronto', cheio); $('mapaV').disabled = !cheio; $('mapaV').setAttribute('aria-label', cheio ? `Ver ${c.nome} grande` : c.nome); $('contas').innerHTML = V.CENAS.map((_, m) => `<i class="${m === mundo ? 'aqui' : ''} ${pronto(m) ? 'on' : ''}"></i>`).join('');
  if (cheio) $('mapaTxt').innerHTML = historia(mundo); else $('mapaTxt').textContent = !aberta(mundo * FV) ? `Termine "${V.CENAS[mundo - 1].nome}" para abrir.` : `Acenda as ${FV} partes para ler a história. ${n} de ${FV}.`;
  const f = $('fases'); f.textContent = ''; for (let k = 0; k < FV; k++) { const i = mundo * FV + k, b = document.createElement('button'), ab = aberta(i); b.className = !ab ? 'fechada' : i === abertaAte() && !passou(i) ? 'agora' : ''; b.disabled = !ab; b.innerHTML = `<b>${i + 1}</b>` + est(G.est[i] || 0); b.setAttribute('aria-label', `Fase ${i + 1}: ${textoMeta(R.FASES[i])}` + (ab ? `, ${G.est[i] || 0} estrelas` : ', fechada')); b.onclick = () => { S.toca('toque'); comeca('fase', i, true); }; f.append(b); }
  const q = $('mapaV').getBoundingClientRect(), qh = Math.max(60, Math.min(q.height, q.width * V.H / V.W)); $('mapaC').style.cssText = `height:${qh}px;width:${qh * V.W / V.H}px`; vitral($('mapaC'), mundo, partes(mundo)); // por último: o texto muda a altura que sobra
}
function painel(h) { $('painel').innerHTML = h; $('veu').hidden = false; const b = $('painel').querySelector('button'); if (b) b.focus({ preventScroll: true }); $('painel').scrollTop = 0; }
function fecha() { $('veu').hidden = true; $('painel').textContent = ''; }
function ajustes(volta) {
  const o = G.op, l = (k, t) => `<label>${t}<input type="checkbox" data-op="${k}" ${o[k] ? 'checked' : ''}></label>`;
  painel(`<h2 id="pT">Ajustes</h2>${l('mus', 'Música')}${l('som', 'Sons')}${navigator.vibrate ? l('vib', 'Vibração') : ''}${l('mov', 'Tremor da tela')}${l('marcas', 'Marcas fortes nas cores')}${l('livre', 'Abrir todas as fases (teste)')}<div class="acoes"><button class="principal" id="pOk"><b>Pronto</b></button></div>`);
  $('painel').querySelectorAll('input').forEach(i => { i.onchange = () => { o[i.dataset.op] = i.checked; guarda(); S.inicia(); S.ajusta(o.som, o.mus); S.toca('toque'); tiles = null; if (J) J.suja = true; }; });
  $('pOk').onclick = () => { S.toca('toque'); fecha(); if (volta) volta(); else if (tela === 'menu') pintaMenu(); };
}
function regras() {
  painel(`<h2 id="pT">Como jogar</h2><dl><div><dt>Arraste, toque, deslize</dt><dd>Arraste para mover, toque para girar, deslize rápido para baixo para soltar.</dd></div><div><dt>Junte a mesma cor</dt><dd>Vidros vizinhos da mesma cor viram uma placa só.</dd></div><div><dt>Complete uma linha</dt><dd>Todas as placas que encostam nela se estilhaçam inteiras. Placa maior vale muito mais.</dd></div><div><dt>Mantenha o embalo</dt><dd>Quebre de novo em até 5 peças e os pontos multiplicam.</dd></div><div><dt>Procure as faíscas</dt><dd>O vidro com estrela explode e leva as placas em volta. O contorno branco mostra o que vai quebrar.</dd></div><div><dt>Pedra e vidro grosso</dt><dd>Pedra não junta com nada. Vidro grosso precisa de dois golpes.</dd></div><div><dt>Use o prisma</dt><dd>Ele quebra todos os vidros da cor em que cair. Enche conforme você quebra.</dd></div></dl><div class="acoes"><button class="principal" id="pOk"><b>Entendi</b></button></div>`);
  $('pOk').onclick = () => { S.toca('toque'); fecha(); };
}

// ---------- vidro ----------
let geo = { c: 40, x: 0, y: 0, w: 0, h: 0 }, tiles = null, fundoC = null;
// Contorno de um grupo de casas, com cantos arredondados.
function contorno(cs, c, rr) {
  const s = new Set(cs.map(([x, y]) => x + ',' + y)), t = (x, y) => s.has(x + ',' + y), de = new Map(), poe = (a, b, d, e) => { const k = a + ',' + b; if (!de.has(k)) de.set(k, []); de.get(k).push([d, e]); };
  cs.forEach(([x, y]) => { if (!t(x, y - 1)) poe(x, y, x + 1, y); if (!t(x + 1, y)) poe(x + 1, y, x + 1, y + 1); if (!t(x, y + 1)) poe(x + 1, y + 1, x, y + 1); if (!t(x - 1, y)) poe(x, y + 1, x, y); });
  const p = new Path2D(), r = (rr || .2) * c;
  while (de.size) {
    const k0 = de.keys().next().value; let [x, y] = k0.split(',').map(Number), dx = 0, dy = 0; const pts = [];
    for (;;) { const v = de.get(x + ',' + y); if (!v) break; let i = 0; if (v.length > 1 && (dx || dy)) i = v.findIndex(([a, b]) => a - x === -dy && b - y === dx); if (i < 0) i = 0; const [nx, ny] = v.splice(i, 1)[0]; if (!v.length) de.delete(x + ',' + y); const ex = nx - x, ey = ny - y; if (ex !== dx || ey !== dy) pts.push([x * c, y * c]); dx = ex; dy = ey; x = nx; y = ny; }
    const n = pts.length; if (n < 3) continue; const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], q = m(pts[n - 1], pts[0]); p.moveTo(q[0], q[1]);
    for (let i = 0; i < n; i++) { const b = m(pts[i], pts[(i + 1) % n]); p.arcTo(pts[i][0], pts[i][1], b[0], b[1], r); p.lineTo(b[0], b[1]); } p.closePath();
  }
  return p;
}
// Uma folha de vidro por cor: ondas do sopro e a marca gravada em cada casa.
function marca(x, v, c) { // desenho centrado em 0,0
  const r = c * .17; x.beginPath();
  if (v === 1) { x.moveTo(0, -r * 1.2); x.lineTo(r, 0); x.lineTo(0, r * 1.2); x.lineTo(-r, 0); x.closePath(); }
  else if (v === 2) for (const k of [-.55, .35]) { x.moveTo(-r * 1.2, k * r); x.quadraticCurveTo(-r * .6, k * r - r * .8, 0, k * r); x.quadraticCurveTo(r * .6, k * r + r * .8, r * 1.2, k * r); }
  else if (v === 3) { x.arc(0, 0, r * .55, 0, TAU); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; x.moveTo(Math.cos(a) * r * .85, Math.sin(a) * r * .85); x.lineTo(Math.cos(a) * r * 1.25, Math.sin(a) * r * 1.25); } }
  else if (v === 4) { x.moveTo(-r, r); x.quadraticCurveTo(-r, -r, r, -r); x.quadraticCurveTo(r, r, -r, r); x.lineTo(r * .4, -r * .4); }
  else { for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI + .52; x.moveTo(Math.cos(a) * r * 1.15, Math.sin(a) * r * 1.15); x.lineTo(-Math.cos(a) * r * 1.15, -Math.sin(a) * r * 1.15); } }
  x.stroke();
}
function prepara() {
  const c = geo.c, r = R.sorteio(9); tiles = { c, v: [] };
  for (let v = 1; v <= 5; v++) {
    const t = V.tela(Math.ceil(L * c * dpr), Math.ceil(A * c * dpr)), x = t.getContext('2d'); x.scale(dpr, dpr); x.fillStyle = CORES[v]; x.fillRect(0, 0, L * c, A * c);
    x.globalAlpha = .55; x.imageSmoothingEnabled = true; x.save(); x.translate(L * c / 2, A * c / 2); x.rotate((v - 3) * .5); x.drawImage(V.textura(), -L * c * 1.1, -A * c * .75, L * c * 2.2, A * c * 1.5); x.restore(); x.globalAlpha = 1;
    for (let i = 0; i < 90; i++) { x.fillStyle = 'rgba(255,255,255,' + (.1 + r() * .16) + ')'; x.beginPath(); x.ellipse(r() * L * c, r() * A * c, c * (.02 + r() * .04), c * (.015 + r() * .03), r() * 3, 0, TAU); x.fill(); }
    x.lineCap = x.lineJoin = 'round'; for (let j = 0; j < A; j++) for (let i = 0; i < L; i++) { x.save(); x.translate((i + .5) * c, (j + .5) * c); x.lineWidth = Math.max(1.3, c * (G.op.marcas ? .075 : .042)); if (G.op.marcas) { x.save(); x.translate(0, c * .03); x.strokeStyle = 'rgba(20,8,30,.45)'; marca(x, v, c * 1.15); x.restore(); } x.strokeStyle = `rgba(255,255,255,${G.op.marcas ? .95 : .34})`; marca(x, v, G.op.marcas ? c * 1.15 : c); x.restore(); }
    tiles.v[v] = t;
  }
}
// Desenha uma placa. (ox, oy) em casas é o deslocamento durante a queda.
function placa(x, cs, v, ox, oy, brilho, vs, num) {
  const c = geo.c; x.save(); x.translate((ox || 0) * c, (oy || 0) * c);
  if (v === PEDRA) { cs.forEach(([i, j]) => pedra(x, i * c, j * c, c, i * 7 + 3)); x.restore(); return; }
  if (v > GROSSO) { cs.forEach(([i, j]) => grosso(x, i * c, j * c, c, v - GROSSO)); x.restore(); return; }
  const p = contorno(cs, c); let x0 = 99, y0 = 99, x1 = 0, y1 = 0; cs.forEach(([i, j]) => { x0 = Math.min(x0, i); y0 = Math.min(y0, j); x1 = Math.max(x1, i + 1); y1 = Math.max(y1, j + 1); });
  x.save(); x.clip(p); x.globalAlpha = .95; const px = x0 * c, py = y0 * c, w = (x1 - x0) * c, h = (y1 - y0) * c, sx = Math.max(0, x0), sy = Math.max(0, y0);
  { const T0 = tiles.v[v], e = T0.width / (L * c); x.drawImage(T0, sx * c * e, sy * c * e, Math.min(L - sx, x1 - sx) * c * e, Math.min(A - sy, y1 - sy) * c * e, sx * c, sy * c, Math.min(L - sx, x1 - sx) * c, Math.min(A - sy, y1 - sy) * c); } x.globalAlpha = 1;
  const g = x.createLinearGradient(px, py, px + w * .5, py + h); g.addColorStop(0, 'rgba(255,255,255,.42)'); g.addColorStop(.35, 'rgba(255,255,255,.08)'); g.addColorStop(.7, 'rgba(20,0,50,0)'); g.addColorStop(1, 'rgba(20,0,50,.26)'); x.fillStyle = g; x.fillRect(px, py, w, h);
  x.lineJoin = 'round'; x.strokeStyle = 'rgba(255,255,255,.38)'; x.lineWidth = c * .24; x.stroke(p);
  if (brilho) { x.fillStyle = `rgba(255,255,255,${brilho})`; x.fillRect(px, py, w, h); }
  x.restore(); chumbo(x, p, c); if (vs) cs.forEach(([i, j], n) => { if (vs[n] > FAISCA) faisca(x, (i + .5) * c, (j + .5) * c, c * .43); });
  if (num && cs.length >= 6) numero(x, cs, cs.length, vs); x.restore();
}
function faisca(x, a, b, r) { x.save(); x.translate(a, b); const e = (k, q) => { x.beginPath(); for (let i = 0; i < 8; i++) { const g = i / 8 * TAU, z = i % 2 ? r * q : r * k; x.lineTo(Math.cos(g) * z, Math.sin(g) * z); } x.closePath(); }; x.lineJoin = 'round'; e(1, .42); x.fillStyle = '#fff'; x.strokeStyle = CHUMBO; x.lineWidth = Math.max(2, r * .2); x.stroke(); x.fill(); e(.62, .26); x.fillStyle = '#ff8a1f'; x.fill(); x.restore(); }
function numero(x, cs, n, vs) { // tamanho da placa, na casa mais central
  const c = geo.c, mx = cs.reduce((s, p) => s + p[0], 0) / n, my = cs.reduce((s, p) => s + p[1], 0) / n; let m = null, d = 99; cs.forEach(([i, j], k) => { const q = Math.hypot(i - mx, j - my) + (vs && vs[k] > FAISCA ? 9 : 0); if (q < d) { d = q; m = [i, j]; } });
  x.font = `800 ${c * .62}px Alegreya, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.lineWidth = c * .2; x.strokeStyle = CHUMBO; x.strokeText(n, (m[0] + .5) * c, (m[1] + .53) * c); x.fillStyle = '#fff'; x.fillText(n, (m[0] + .5) * c, (m[1] + .53) * c);
}
function chumbo(x, p, c) { x.lineJoin = 'round'; x.strokeStyle = CHUMBO; x.lineWidth = Math.max(3, c * .115); x.stroke(p); x.save(); x.translate(-c * .012, -c * .018); x.strokeStyle = 'rgba(205,200,230,.5)'; x.lineWidth = Math.max(.8, c * .022); x.stroke(p); x.restore(); }
function quad(x, a, b, c, r) { const p = new Path2D(); if (p.roundRect) p.roundRect(a, b, c, c, r); else p.rect(a, b, c, c); return p; }
function pedra(x, a, b, c, s) {
  const p = quad(x, a, b, c, c * .14); x.fillStyle = '#a79fa8'; x.fill(p); x.save(); x.clip(p); x.fillStyle = '#c9c2c6'; x.beginPath(); x.moveTo(a, b + c); x.lineTo(a, b); x.lineTo(a + c, b); x.lineTo(a + c * .82, b + c * .18); x.lineTo(a + c * .18, b + c * .18); x.lineTo(a + c * .18, b + c * .82); x.fill(); x.fillStyle = '#7d7583'; x.beginPath(); x.moveTo(a + c, b); x.lineTo(a + c, b + c); x.lineTo(a, b + c); x.lineTo(a + c * .18, b + c * .82); x.lineTo(a + c * .82, b + c * .82); x.lineTo(a + c * .82, b + c * .18); x.fill();
  const r = R.sorteio(s); x.fillStyle = 'rgba(70,60,80,.4)'; for (let i = 0; i < 6; i++) { x.beginPath(); x.arc(a + c * (.25 + r() * .5), b + c * (.25 + r() * .5), c * (.02 + r() * .035), 0, TAU); x.fill(); } x.restore(); chumbo(x, p, c);
}
function grosso(x, a, b, c, v) {
  const p = quad(x, a, b, c, c * .14), m = c * .27; x.save(); x.clip(p); const f = [[V.mistura(CORES[v], '#ffffff', .55), 0], [V.mistura(CORES[v], '#ffffff', .18), 1], [V.mistura(CORES[v], '#1c1033', .38), 2], [V.mistura(CORES[v], '#1c1033', .12), 3]], q = [[a, b], [a + c, b], [a + c, b + c], [a, b + c]], n = [[a + m, b + m], [a + c - m, b + m], [a + c - m, b + c - m], [a + m, b + c - m]];
  f.forEach(([k, i]) => { const j = (i + 1) % 4; x.fillStyle = k; x.beginPath(); x.moveTo(...q[i]); x.lineTo(...q[j]); x.lineTo(...n[j]); x.lineTo(...n[i]); x.fill(); });
  x.fillStyle = CORES[v]; x.fillRect(a + m, b + m, c - m * 2, c - m * 2); x.lineCap = 'round'; x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = Math.max(1.4, c * .05); x.save(); x.translate(a + c / 2, b + c / 2); marca(x, v, c * .8); x.restore(); x.strokeStyle = CHUMBO; x.lineWidth = Math.max(1.5, c * .05); x.strokeRect(a + m, b + m, c - m * 2, c - m * 2); x.restore(); chumbo(x, p, c);
}
function joia(x, a, b, c, t) { t = G.op.mov ? t : 0; // prisma
  const r = c * .47, n = 8, cs = ['#fff', '#ff9db0', '#ffd98a', '#a6f0c0', '#9fd0ff', '#d3b4ff', '#fff', '#ffe9c0']; x.save(); x.translate(a + c / 2, b + c / 2); x.rotate(t * .7); for (let i = 0; i < n; i++) { const p = i / n * TAU + .39, q = p + TAU / n; x.fillStyle = cs[i]; x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(p) * r, Math.sin(p) * r); x.lineTo(Math.cos(q) * r, Math.sin(q) * r); x.fill(); }
  x.lineJoin = 'round'; x.strokeStyle = CHUMBO; x.lineWidth = Math.max(2, c * .07); x.beginPath(); for (let i = 0; i < n; i++) { const p = i / n * TAU + .39; x.lineTo(Math.cos(p) * r, Math.sin(p) * r); } x.closePath(); x.stroke(); x.fillStyle = '#fff'; x.beginPath(); for (let i = 0; i < n; i++) { const p = i / n * TAU; x.lineTo(Math.cos(p) * r * .5, Math.sin(p) * r * .5); } x.closePath(); x.fill(); x.lineWidth = Math.max(1, c * .03); x.stroke(); x.restore();
}
// Janela vazia: céu do vitral, arco e moldura.
function janela() {
  const { c, w, h, x: bx, y: by } = geo, ce = V.CENAS[J.mundo].ceu; fundoC = V.tela(Math.ceil(w * dpr), Math.ceil(h * dpr)); const x = fundoC.getContext('2d'); x.scale(dpr, dpr); x.translate(bx, by);
  { const l = V.tela(20, 30), y = l.getContext('2d'); y.imageSmoothingQuality = 'high'; y.drawImage(V.monta(J.mundo).acesa, 0, 0, 20, 30); x.save(); x.globalAlpha = .34; x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(l, -bx - w * .1, -by - h * .05, w * 1.2, h * 1.1); x.restore(); }
  const p = arcoJ(0), W = L * c, H = A * c; x.shadowColor = V.CENAS[J.mundo].ceu[1]; x.shadowBlur = 60; x.fillStyle = ce[1]; x.fill(p); x.shadowBlur = 0;
  x.save(); x.clip(p); const g = x.createLinearGradient(0, 0, 0, H); ce.forEach((k, i) => g.addColorStop(i / (ce.length - 1), k)); x.fillStyle = g; x.fillRect(0, -c, W, H + c); x.globalAlpha = .5; x.drawImage(V.textura(), -W * .2, -c, W * 1.5, H + c); x.globalAlpha = 1;
  x.strokeStyle = 'rgba(60,40,90,.1)'; x.lineWidth = 1.2; x.beginPath(); for (let i = 1; i < L; i++) { x.moveTo(i * c, TOPO * c); x.lineTo(i * c, H); } for (let j = TOPO; j < A; j++) { x.moveTo(0, j * c); x.lineTo(W, j * c); } x.stroke();
  x.setLineDash([c * .22, c * .22]); x.strokeStyle = 'rgba(120,40,70,.5)'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, TOPO * c); x.lineTo(W, TOPO * c); x.stroke(); x.setLineDash([]); x.restore();
  const q = arcoJ(c * .16); x.lineJoin = 'round'; x.strokeStyle = V.mistura(V.CENAS[J.mundo].parede[0], '#ffffff', .3); x.lineWidth = c * .34; x.stroke(arcoJ(c * .3)); x.strokeStyle = CHUMBO; x.lineWidth = c * .3; x.stroke(q); x.strokeStyle = 'rgba(205,200,230,.45)'; x.lineWidth = 1.5; x.stroke(q);
}
function arcoJ(f) { const c = geo.c, W = L * c, H = A * c, p = new Path2D(); p.moveTo(-f, H + f); p.lineTo(-f, c * 1.5); p.bezierCurveTo(-f, c * .55, W * .22, -c * .1 - f, W / 2, -c * .45 - f); p.bezierCurveTo(W * .78, -c * .1 - f, W + f, c * .55, W + f, c * 1.5); p.lineTo(W + f, H + f); p.closePath(); return p; }

// ---------- partida ----------
let J = null, ult = 0, quadro = 0;
function textoMeta(f) { const n = f.n; return f.meta === 'vidro' ? `Quebre ${n} vidros` : f.meta === 'cor' ? `Quebre ${n} vidros ${f.c === 1 || f.c === 3 ? 'cor de ' + UM[f.c] : NOMES[f.c]}` : f.meta === 'placa' ? `Quebre uma placa de ${n} vidros` : f.meta === 'embalo' ? `Chegue ao embalo ${n}` : f.meta === 'pedra' ? `Quebre as ${n} pedras` : `Complete ${n} linhas`; }
const DICAS = {
  mover: [['Arraste até o vão marcado', 'Linha completa se quebra. Essa é a meta.', 'vao'], ['Deslize rápido para baixo', 'O vidro cai e fecha a linha.', 'larga'], ['Toque para girar', 'Em qualquer lugar da tela.', 'gira'], ['Agora feche mais uma linha', 'Encha de um lado ao outro, sem vão.', 'fixa']],
  placa: [['Gire e encaixe no vão do meio', 'A linha pronta estilhaça todas as placas que encostam nela.', 'fixa']],
  girar: [['Junte vidros da mesma cor', 'Eles viram uma placa só. Quanto maior, mais pontos.', 'fixa']],
  embalo: [['Quebre de novo antes de esfriar', 'Cada quebra em até 5 peças aumenta o embalo.', 'fixa']],
  pedra: [['Pedra não tem cor', 'Ela só quebra quando a linha dela fica completa.', 'fixa']],
  prisma: [['Você ganhou um prisma', 'Toque em Prisma: ele quebra todos os vidros da cor em que cair.', 'fixa']],
  mare: [['A janela sobe', 'A cada 9 peças entra uma linha nova por baixo.', 'fixa']],
  faisca: [['Vidro com faísca explode', 'Quando se quebra, leva junto as placas em volta.', 'fixa']],
  grosso: [['Vidro grosso aguenta um golpe', 'O primeiro trinca, o segundo quebra.', 'fixa']],
  dia: [['As mesmas 60 peças para todo mundo', 'Faça o máximo de pontos.', 'fixa']],
  calma: [['Aqui nada cai sozinho', 'Se a janela encher, a parte de baixo se quebra.', 'fixa']],
};
function comeca(modo, i, foto) {
  if (foto === true) foto = meio(modo, i);
  S.inicia(); const f = modo === 'fase' ? R.FASES[i] : null, m = f ? Math.floor(i / FV) : modo === 'dia' ? hoje() % NM : modo === 'fim' ? 10 : 9; let p = null;
  if (foto) try { p = R.Partida.revela(foto); } catch (e) { p = null; foto = null; delete G.meios[modo]; }
  if (!p) p = new R.Partida(f ? f : modo === 'dia' ? { cores: 4, semente: hoje(), grandes: true } : modo === 'fim' ? { cores: 3, semente: (Date.now() ^ (Math.random() * 1e9)) >>> 0, grandes: true } : { cores: 4, semente: (Date.now() ^ (Math.random() * 1e9)) >>> 0, calma: true });
  const tent = J && J.modo === modo && J.i === i ? J.tent + 1 : 1;
  J = { modo, i, f, mundo: m, p, gd: p.g.map(l => l.slice()), fila: [], anima: null, cacos: [], luzes: [], textos: [], t: 0, queda: 0, trava: 0, resets: 0, treme: 0, suja: true, pausa: false, acabou: false, tent, vx: p.at ? p.at.x : 0, vy: p.at ? p.at.y : 0, dicas: null, d: 0, espera: false, brilhos: [], pts: p.pontos, subiu: 0, dia: hoje(), recAntes: modo === 'dia' ? (G.rec.dia && G.rec.dia.d === hoje() ? G.rec.dia.p : 0) : G.rec[modo] || 0, prev: null };
  const di = f ? f.dica : modo === 'dia' || modo === 'calma' ? modo : null; if (di && !foto && (f || !G.vistas[modo])) { J.dicas = DICAS[di]; J.espera = true; if (!f) { G.vistas[modo] = 1; guarda(); } }
  mundo = m; vai('jogo'); ambiente(m); S.musica(V.CENAS[m].mus); S.forca(0); mede(); hud(true); mostraDica(); ult = 0; toque = null; if (foto && J.f && R.feito(p, J.f) >= J.f.n) depois();
}
function mostraDica() { const d = $('dica'), t = J.dicas && J.dicas[J.d]; d.hidden = !t; if (t) { d.innerHTML = t[0] + `<span>${t[1]}</span>`; d.style.top = geo.y + geo.c * (J.f && J.f.dica !== 'mover' && J.f.mapa.length > 3 ? 4.2 : 5) + 'px'; } }
function fez(q) { if (!J.dicas) return; const t = J.dicas[J.d]; if (!t) return; if (t[2] === q || (t[2] === 'vao' && q === 'larga')) { J.d++; if (t[2] === 'vao' && q === 'larga') J.d++; if (!J.dicas[J.d]) { J.dicas = null; J.espera = false; } mostraDica(); } }
function mede() {
  dpr = Math.min(2, window.devicePixelRatio || 1); const w = innerWidth, h = innerHeight, cs = getComputedStyle($('mapa')), t = parseFloat(cs.paddingTop) - 14 || 0, b = parseFloat(cs.paddingBottom) - 14 || 0;
  const alto = t + 72, baixo = b + 96, c = Math.floor(Math.min((w - 30) / L, (h - alto - baixo) / (A + 1), 58) * 2) / 2;
  geo = { c, w, h, x: Math.round((w - L * c) / 2), y: Math.round(alto + c * .5 + (h - alto - baixo - (A + 1) * c) / 2) }; tiles = null; if (J) { J.suja = true; J.cache = null; janela(); iconeProx(); } folha($('tela'), w, h); if (J && J.f) vitral($('mini'), J.mundo, k => k === J.i % FV ? prog() : passou(J.mundo * FV + k) && k !== J.i % FV ? 1 : 0);
}
const prog = () => J.f ? Math.min(1, R.feito(J.p, J.f) / J.f.n) : 0;
let ultProg = -1;
function hud(tudoN) {
  const p = J.p, n = tudoN || J.feito === undefined ? (J.f ? R.feito(p, J.f) : 0) : J.feito;
  $('mini').hidden = !J.f; if (J.f) { $('metaT').textContent = textoMeta(J.f); mare(); $('metaN').textContent = `${Math.min(n, J.f.n)} de ${J.f.n}`; $('barra').firstChild.style.width = Math.min(1, n / J.f.n) * 100 + '%'; if (tudoN || n !== ultProg) { vitral($('mini'), J.mundo, k => k === J.i % FV ? Math.min(1, n / J.f.n) : passou(J.mundo * FV + k) ? 1 : 0); ultProg = n; } }
  else if (J.modo === 'dia') { $('metaT').textContent = 'Desafio do dia'; $('metaN').textContent = `faltam ${Math.max(0, 60 - p.pecas)}`; $('barra').firstChild.style.width = Math.min(1, p.pecas / 60) * 100 + '%'; }
  else if (J.modo === 'fim') { const v = R.nivel(p.pecas); $('metaT').textContent = 'Sem fim, nível ' + v; mare(); $('metaN').textContent = 'recorde ' + mil(Math.max(G.rec.fim, J.pts)); $('barra').firstChild.style.width = (p.pecas % 20) / 20 * 100 + '%'; }
  else { $('metaT').textContent = 'Sem pressa'; $('metaN').textContent = 'melhor ' + mil(Math.max(G.rec.calma, J.pts)); $('barra').firstChild.style.width = '100%'; }
  $('pontos').textContent = mil(J.pts); const e = J.emb === undefined ? p.embalo : J.emb, fo = J.fol === undefined ? p.folga : J.fol; $('embalo').className = e >= 1 ? 'on' : ''; $('embalo').firstChild.textContent = 'Embalo ' + e; $('embalo').querySelectorAll('i').forEach((k, i) => { k.className = i < fo ? 'on' : ''; });
  $('nPrisma').textContent = p.prismas || ''; $('bPrisma').classList.toggle('pronto', p.prismas > 0); $('bTroca').classList.toggle('nao', p.trocou); iconeProx(); iconePrisma();
}
function mare() { const o = J.p.op.sobe; if (!o) return; const s = document.createElement('small'), n = o - J.p.pecas % o; s.textContent = n === 1 ? 'sobe agora' : 'sobe em ' + n; $('metaT').append(s); }
function iconeProx() { const q = J.p.prox, x = folha($('prox'), 64, 46); x.clearRect(0, 0, 64, 46); if (!q) return; if (!tiles) prepara(); const cs = R.GIROS[q.f][0], w = Math.max(...cs.map(c => c[0])) + 1, h = Math.max(...cs.map(c => c[1])) + 1, k = Math.min(18, 60 / w, 42 / h) / geo.c; x.translate(32 - w * geo.c * k / 2, 23 - h * geo.c * k / 2); x.scale(k, k); placa(x, cs, q.c, 0, 0, 0, vals(q)); }
const vals = p => R.GIROS[p.f][0].map((_, i) => i + 1 === p.s ? p.c + FAISCA : p.c);
function iconePrisma() { const x = folha($('prisma'), 64, 46), p = J.p, q = p.prismas ? 1 : p.luz / R.LUZ_CHEIA; x.clearRect(0, 0, 64, 46); x.save(); x.globalAlpha = .28; joia(x, 9, 0, 46, 0); x.restore(); x.save(); x.beginPath(); x.rect(0, 46 * (1 - q), 64, 46); x.clip(); joia(x, 9, 0, 46, 0); x.restore(); }
function guardaMeio() { if (!J || J.acabou || J.p.fim || tela !== 'jogo') return; if (J.p.pecas) G.meios[J.modo] = { i: J.i, d: J.modo === 'dia' ? J.dia : 0, foto: J.p.foto() }; recorde(); guarda(); }
function recorde() { if (J.modo === 'fim' || J.modo === 'calma') G.rec[J.modo] = Math.max(G.rec[J.modo], J.p.pontos); if (J.modo === 'dia' && J.dia === hoje()) { const d = G.rec.dia; G.rec.dia = { d: J.dia, p: d && d.d === J.dia ? Math.max(d.p, J.p.pontos) : J.p.pontos }; } }

// ---------- passo a passo da quebra ----------
const DUR = { fixa: 80, quebra: 210, prisma: 330, alivio: 260, sobe: 240 };
function larga() { // solta de uma vez
  const p = J.p; if (!p.at || J.anima || J.fila.length) return; const de = p.at.y; p.at = p.pouso(); const n = p.at.y - de; J.rastro = { cs: p.celulas(), n, c: p.at.c, t: 0 }; S.toca('larga'); vibra(12); J.treme = Math.min(5, 1.5 + n * .25); fixa(true);
}
function fixa(caiu) {
  const p = J.p, eraPrisma = p.at.f === 'prisma', cs = p.celulas(); if (!caiu) S.toca('pousa'); J.antesEmb = p.embalo; const antes = { pts: p.pontos, feito: J.f ? R.feito(p, J.f) : 0 };
  fez('larga'); J.pts = antes.pts; J.feito = antes.feito; J.emb = p.embalo; J.fol = p.folga; J.fila = p.fixa(); fez('fixa'); J.tocou = false; J.trava = 0; J.resets = 0; J.queda = 0;
  if (!eraPrisma) { J.brilhos.push({ cs, t: 0 }); const b = J.fila[0]; if (!J.fila.some(q => q.t === 'quebra')) { // placa cresceu?
    J.gd = J.gd.map(l => l.slice()); b.cs.forEach(([x, y]) => { if (y >= 0) J.gd[y][x] = b.c; }); if (b.s) { const [x, y] = b.cs[b.s - 1]; J.gd[y][x] = b.c + FAISCA; } const n = tam(J.gd, b.cs[0]); if (n > b.cs.length) S.toca('funde', n); if (n >= 8 && n > (J.maiorFunde || 0)) { J.maiorFunde = n; diz(`Placa de ${n}`, .8); } J.suja = true; } }
  prox();
}
function tam(g, [x, y]) { if (!g[y]) return 0; const v = R.cor(g[y][x]), s = new Set([x + ',' + y]), f = [[x, y]]; while (f.length) { const [a, b] = f.pop(); for (const [i, j] of [[a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]]) if (g[j] && R.cor(g[j][i]) === v && !s.has(i + ',' + j)) { s.add(i + ',' + j); f.push([i, j]); } } return s.size; }
function prox() {
  const q = J.fila.shift(); J.anima = null;
  if (!q) { J.emb = J.fol = J.feito = undefined; J.pts = J.p.pontos; J.gd = J.p.g.map(l => l.slice()); J.suja = true; if (J.p.at) { J.vx = J.p.at.x; J.vy = J.p.at.y; } hud(); depois(); return; }
  if (q.t === 'fixa') q.cs.forEach(([x, y], i) => { if (y >= 0) J.gd[y][x] = i + 1 === q.s ? q.c + FAISCA : q.c; });
  if (q.t === 'devolve') { diz('O prisma voltou', .9); prox(); return; }
  if (q.t === 'quebra') { S.toca('brilha'); }
  if (q.t === 'prisma') { S.toca('prisma'); }
  if (q.t === 'cai') { J.gd = R_vazio(); q.mx = 0; q.placas.forEach(p => { q.mx = Math.max(q.mx, p.d); if (!p.d) p.cs.forEach(([x, y], n) => { J.gd[y][x] = p.vs[n]; }); }); }
  if (q.t === 'sobe') { S.toca('sobe'); J.gd.shift(); J.gd.push(q.linha.slice()); }
  if (q.t === 'ganhaPrisma') { S.toca('ganha'); diz('Prisma pronto', .9); prox(); return; }
  if (q.t === 'limpa') { J.pts += q.pts; diz('Janela limpa! +500', 1.15); prox(); return; }
  if (q.t === 'esfriou') { if (J.antesEmb > 1) S.toca('esfria'); J.emb = 0; prox(); return; }
  J.suja = true; J.anima = { ...q, tt: 0, dur: q.t === 'cai' ? 90 + 95 * Math.sqrt(Math.max(...q.placas.map(p => p.d))) : DUR[q.t] };
}
const R_vazio = () => Array.from({ length: A }, () => new Array(L).fill(0));
function acabaPasso(q) {
  if (q.t === 'quebra' || q.t === 'prisma' || q.t === 'alivio') {
    const n = q.saiu.length; q.saiu.forEach(([x, y, v]) => { J.gd[y][x] = 0; estilhaca(x, y, v === PEDRA ? v : R.cor(v), q, n); }); q.trinca.forEach(([x, y, v]) => { J.gd[y][x] = v - GROSSO; for (let i = 0; i < 3; i++) caco(x, y, v - GROSSO, .5); });
    if (q.t !== 'alivio') J.pts += q.pts; J.emb = q.embalo !== undefined ? q.embalo : J.emb; if (q.t === 'quebra') J.fol = R.FOLGA;
    if (J.f) { const m = J.f.meta; J.feito += m === 'vidro' ? n : m === 'cor' ? q.saiu.filter(s => R.cor(s[2]) === J.f.c).length : m === 'pedra' ? q.saiu.filter(s => s[2] === PEDRA).length : m === 'linha' ? (q.linhas || []).length : 0; if (m === 'placa') J.feito = Math.max(J.feito, q.maior || 0); if (m === 'embalo') J.feito = Math.max(J.feito, q.embalo || 0); }
    S.toca('quebra', n, q.embalo || 1); vibra(n > 18 ? [18, 30, 40] : 22); J.treme = Math.min(9, 3 + n * .18); J.para = n > 14 ? 60 : 25;
    if (q.t === 'quebra') { const ex = q.k > 2 ? `Cadeia de ${q.k}!` : q.k > 1 ? 'Em cadeia!' : q.maior >= 8 ? `Placa de ${q.maior}!` : q.linhas.length > 1 ? `${q.linhas.length} linhas!` : ''; if (ex) diz(ex, 1.1 + Math.min(.35, q.maior * .012 + q.k * .05)); diz('+' + mil(q.pts) + (q.mult > 1 ? `  x${String(q.mult).replace('.', ',')}` : ''), .72, q.linhas.length ? q.linhas[0] : q.de[0][1]); } else if (q.t === 'prisma' && q.pts) diz('+' + mil(q.pts), .8, q.em[1]);
    hud();
  }
  if (q.t === 'cai') { q.placas.forEach(p => p.cs.forEach(([x, y], n) => { J.gd[y + p.d][x] = p.vs[n]; })); S.toca('cai', Math.min(5, Math.max(...q.placas.map(p => p.d)))); J.treme = Math.max(J.treme, 2.5); }
  J.suja = true; prox();
}
function depois() {
  const p = J.p, ok = J.f && R.feito(p, J.f) >= J.f.n;
  if (ok || p.fim || (J.modo === 'dia' && p.pecas >= 60)) { J.acabou = true; J.ok = ok; J.fimT = 0; recorde(); delete G.meios[J.modo]; J.gd = p.g.map(l => l.slice()); S.toca(ok || !p.fim ? 'ganha' : 'perde'); if (!ok && p.fim) diz('A janela encheu', 1.1); guarda(); return; }
  if (J.modo === 'fim') { const n = R.nivel(p.pecas); const o = R.regrasDoNivel(n); if (J.nv && n > J.nv) { const a = o.sobe && !p.op.sobe ? ['Agora a janela sobe', 'uma linha a cada 12 peças'] : o.faisca && !p.op.faisca ? ['Chegaram as faíscas', 'quebre a estrela e ela explode'] : ['Nível ' + n]; diz(a[0], 1, undefined, a[1] ? .4 : 1); if (a[1]) diz(a[1], .66, undefined, .4); } J.nv = n; Object.assign(p.op, o); hud(); }
  guardaMeio(); S.forca(Math.max(0, Math.min(1, (p.altura() - 3) / 8 + p.embalo * .08))); if (toque) { toque.x0 = toque.x; toque.y0 = toque.y; toque.px = p.at.x; if (toque.mexeu) toque.livre = false; }
  if (J.giro) { const g = J.giro; J.giro = 0; if (g === 1) roda(1); else if (g === 2) troca(); else prisma(); }
}

// ---------- cacos e textos ----------
function caco(x, y, v, k) { if (J.cacos.length > 260) return; const c = geo.c, a = Math.random() * TAU, s = c * (.16 + Math.random() * .24); J.cacos.push({ x: (x + .5) * c, y: (y + .5) * c, vx: Math.cos(a) * 130 * k, vy: Math.sin(a) * 130 * k - 80, r: a, vr: (Math.random() - .5) * 14, p: [[-s, -s * .3], [s * .5, -s], [s * .7, s * .8]], c: v === PEDRA ? '#a79fa8' : CORES[v], t: 0, d: .7 }); }
function estilhaca(x, y, v, q, n) {
  const c = geo.c, cor = v === PEDRA ? '#b3abb4' : CORES[v], mx = .3 + Math.random() * .4, my = .3 + Math.random() * .4, b = [[0, 0], [.55, 0], [1, 0], [1, .5], [1, 1], [.45, 1], [0, 1], [0, .5]], m = n > 12 ? 2 : 1; if (J.cacos.length > 260) return;
  for (let i = 0; i < 8; i += m) { const p = [[mx, my], b[i], b[(i + m) % 8]], gx = (p[0][0] + p[1][0] + p[2][0]) / 3, gy = (p[0][1] + p[1][1] + p[2][1]) / 3, fx = gx - .5 + (x + .5 - L / 2) * .16, f = 170 + Math.random() * 260;
    J.cacos.push({ x: (x + gx) * c, y: (y + gy) * c, vx: fx * f + (Math.random() - .5) * 120, vy: (gy - .9) * f - 60 - Math.random() * 120, r: 0, vr: (Math.random() - .5) * 13, p: p.map(([a, d]) => [(a - gx) * c * .96, (d - gy) * c * .96]), c: cor, t: 0, d: .75 + Math.random() * .4, g: Math.random() < .3 }); }
  if (J.f && Math.random() < 12 / n && $('mini').getBoundingClientRect().width) { const r = $('mini').getBoundingClientRect(); J.luzes.push({ x: geo.x + (x + .5) * c, y: geo.y + (y + .5) * c, a: r.left + r.width / 2, b: r.top + r.height / 2, t: -Math.random() * .2, c: cor, k: (Math.random() - .5) * 160 }); }
}
function diz(t, k, linha, vel) { const n = J.textos.filter(o => o.t < .5 && o.l === undefined).length; J.textos.push({ s: t, k, t: 0, v: vel || 1, l: linha, y: linha === undefined ? n : 0 }); if (J.textos.length > 5) J.textos.shift(); }

// ---------- desenho de cada quadro ----------
function cacheia() {
  const { c } = geo; if (!tiles) prepara(); if (!J.cache) { J.cache = V.tela(Math.ceil((L * c + 12) * dpr), Math.ceil((A * c + 12) * dpr)); } const x = J.cache.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, J.cache.width, J.cache.height); x.setTransform(dpr, 0, 0, dpr, 6 * dpr, 6 * dpr);
  const pl = R.Partida.prototype.placas.call({ g: J.gd }); pl.lista.forEach(p => placa(x, p.cs, p.v, 0, 0, 0, p.vs, true)); J.suja = false;
}
function desenha() {
  const { c, w, h } = geo, x = $('tela').getContext('2d'), p = J.p; x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, w, h);
  let tx = 0, ty = 0; if (G.op.mov && J.treme > .2) { tx = Math.sin(J.t * 71) * J.treme; ty = Math.cos(J.t * 83) * J.treme * .7; } x.drawImage(fundoC, tx, ty, w, h); x.save(); x.translate(geo.x + tx, geo.y + ty);
  const q = J.anima; if (J.suja) cacheia();
  const at = p.at && !q && !J.fila.length && !J.acabou ? p.at : null;
  if (at) { // luz colorida que a peça projeta até onde vai cair
    const po = p.pouso(), cor = at.f === 'prisma' ? '#ffffff' : CORES[at.c], cs = p.celulas(po), cols = {}; p.celulas().forEach(([a, b]) => { cols[a] = Math.max(cols[a] === undefined ? -1 : cols[a], b + 1); }); const fim = {}; cs.forEach(([a, b]) => { fim[a] = Math.max(fim[a] || 0, b + 1); });
    for (const k in cols) { const y0 = cols[k] * c, y1 = fim[k] * c; if (y1 <= y0) continue; const g = x.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, cor + '14'); g.addColorStop(1, cor + '66'); x.fillStyle = g; x.fillRect(k * c, y0, c, y1 - y0); }
    if (J.dicas && J.dicas[J.d] && J.dicas[J.d][2] === 'vao') { const v = contorno([[3, A - 1], [4, A - 1], [5, A - 1]], c); x.fillStyle = 'rgba(255,255,255,.75)'; x.fill(v); x.strokeStyle = '#5a2f4f'; x.lineWidth = 3; x.stroke(v); }
    const o = contorno(cs, c); x.fillStyle = cor + '59'; x.fill(o); x.setLineDash([c * .2, c * .14]); x.strokeStyle = at.f === 'prisma' ? '#5a4a80' : V.mistura(CORES[at.c], '#1c1033', .35); x.lineWidth = Math.max(2, c * .07); x.stroke(o); x.setLineDash([]);
  }
  const sob = q && q.t === 'sobe' ? (1 - suave(q.tt / q.dur)) * c : 0; if (sob) { x.save(); x.beginPath(); x.rect(-6, -c, L * c + 12, A * c + c + 4); x.clip(); } x.drawImage(J.cache, -6, -6 + sob, J.cache.width / dpr, J.cache.height / dpr); if (sob) x.restore();
  if (at && at.f !== 'prisma') { // o que esta peça vai quebrar, ou o tamanho da placa que vai formar
    const pv = previa(at); if (pv.vai.length) { x.save(); const o = contorno(pv.vai, c); x.fillStyle = 'rgba(255,255,255,.3)'; x.fill(o); x.strokeStyle = '#fff'; x.lineWidth = Math.max(2.5, c * .09); x.lineJoin = 'round'; x.stroke(o); if (pv.extra.length) { const e = contorno(pv.extra, c); x.fillStyle = 'rgba(255,255,255,.16)'; x.fill(e); x.setLineDash([c * .16, c * .14]); x.stroke(e); } x.restore(); } else if (pv.n >= 6 && pv.n > pv.cs.length) numero(x, pv.cs, pv.n); }
  if (at && at.f === 'prisma') { const al = p.alvoPrisma(); if (al.length) { x.fillStyle = `rgba(255,255,255,${.3 + .16 * Math.sin(J.t * 8)})`; al.forEach(([a, b]) => { x.fill(quad(x, a * c + 2, b * c + 2, c - 4, c * .16)); }); } }
  if (q && q.t === 'cai') { const k = q.tt / q.dur, e = k * k; q.placas.forEach(o => { if (o.d) placa(x, o.cs, o.v, 0, Math.min(o.d, q.mx * e), 0, o.vs); }); }
  if (q && q.t === 'quebra') { const k = q.tt / q.dur; x.save(); x.fillStyle = `rgba(255,255,255,${.5 * Math.min(1, k * 1.6)})`; const fr = k * L * 1.25; q.linhas.forEach(y => { x.fillRect(0, y * c, Math.min(L, fr) * c, c); }); x.strokeStyle = `rgba(255,255,255,${Math.min(1, k * 1.4)})`; x.lineWidth = 2; x.beginPath(); q.saiu.concat(q.trinca).forEach(([a, b]) => { if (a > fr) return; const s = a * 13 + b * 7; x.moveTo((a + .5) * c, (b + .5) * c); for (let i = 0; i < 3; i++) { const g = s + i * 2.2; x.moveTo((a + .5) * c, (b + .5) * c); x.lineTo((a + .5 + Math.cos(g) * .5 * k) * c, (b + .5 + Math.sin(g) * .5 * k) * c); } }); x.stroke(); x.restore(); }
  if (q && q.t === 'prisma') { const k = q.tt / q.dur, ex = (q.em[0] + .5) * c, ey = (q.em[1] + .5) * c; joia(x, q.em[0] * c, q.em[1] * c, c, J.t); x.lineWidth = 3; x.lineCap = 'round'; q.saiu.concat(q.trinca).forEach(([a, b, v], i) => { const z = Math.min(1, k * 1.7 - i / (q.saiu.length + 1) * .5); if (z <= 0) return; x.strokeStyle = 'rgba(255,255,255,.75)'; x.beginPath(); x.moveTo(ex, ey); x.lineTo(ex + ((a + .5) * c - ex) * z, ey + ((b + .5) * c - ey) * z); x.stroke(); if (z >= 1) { x.fillStyle = 'rgba(255,255,255,.45)'; x.fillRect(a * c, b * c, c, c); } }); }
  if (J.rastro) { const r = J.rastro, k = 1 - r.t / .22; const al = {}; r.cs.forEach(([a, b]) => { al[a] = Math.min(al[a] === undefined ? 99 : al[a], b); }); for (const a in al) { const y1 = al[a] * c, y0 = y1 - Math.min(r.n, 7) * c, g = x.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, `rgba(255,255,255,${.6 * k})`); x.fillStyle = g; x.fillRect(+a * c + c * .12, y0, c * .76, y1 - y0); } }
  J.brilhos.forEach(b => { const k = b.t / .26; if (q && q.t !== 'fixa') return; x.fillStyle = `rgba(255,255,255,${.5 * (1 - k)})`; x.fill(contorno(b.cs, c)); });
  if (at) { const cs = R.GIROS[at.f][at.r]; if (at.f === 'prisma') joia(x, J.vx * c, J.vy * c, c, J.t); else { x.save(); x.shadowColor = 'rgba(30,10,50,.35)'; x.shadowBlur = c * .25; x.shadowOffsetY = c * .12; x.fillStyle = CORES[at.c]; x.translate(J.vx * c, J.vy * c); x.fill(contorno(cs, c)); x.restore(); placa(x, cs, at.c, J.vx, J.vy, J.tocou ? .1 : 0, vals(at)); } }
  J.cacos.forEach(o => { const k = o.t / o.d; const cr = Math.cos(o.r), sr = Math.sin(o.r), z = .55 + .45 * Math.cos(o.r * 1.7); x.globalAlpha = k > .6 ? (1 - k) / .4 : 1; x.beginPath(); o.p.forEach(([a, b]) => { b *= z; x.lineTo(o.x + a * cr - b * sr, o.y + a * sr + b * cr); }); x.closePath(); x.fillStyle = o.c; x.fill(); if (o.g) { x.fillStyle = 'rgba(255,255,255,.55)'; x.fill(); } }); x.globalAlpha = 1;
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
  J.textos.forEach(o => { const k = Math.min(1, o.t / .14), z = (k < 1 ? .5 + k * .62 : 1 + .12 * Math.max(0, 1 - (o.t - .14) / .1)), s = c * 1.02 * o.k; x.save(); x.globalAlpha = o.t > 1.05 ? Math.max(0, 1 - (o.t - 1.05) / .3) : 1; const y = o.l === undefined ? (3.4 + o.y * 1.25) * c : Math.max(4.6, Math.min(13.5, o.l + .5)) * c - o.t * c * .35; x.translate(L * c / 2, y); let f = `800 ${s * .9}px Alegreya, serif`; if (o.l !== undefined) f = `800 ${s}px Alegreya, sans-serif`; x.font = f; const lar = x.measureText(o.s).width, e = Math.min(z, (L * c - 12) / lar); x.scale(e, e); x.lineWidth = s * .26; x.strokeStyle = CHUMBO; x.strokeText(o.s, 0, 0); x.fillStyle = o.l === undefined ? V.CENAS[J.mundo].tinta : '#fff'; x.fillText(o.s, 0, 0); x.restore(); });
  x.restore();
  J.luzes.forEach(o => { if (o.t < 0) return; const k = o.t / .55, e = k * k * (3 - 2 * k), px = o.x + (o.a - o.x) * e + Math.sin(k * Math.PI) * o.k, py = o.y + (o.b - o.y) * e; x.fillStyle = '#fff'; x.beginPath(); x.arc(px, py, 4.6 * (1 - k * .4), 0, TAU); x.fill(); x.fillStyle = o.c; x.beginPath(); x.arc(px, py, 3.2 * (1 - k * .4), 0, TAU); x.fill(); });
  if (J.dicas && J.dicas[J.d] && at && J.f && J.f.dica === 'mover') mao(x);
}
function previa(at) {
  const k = J.p.pecas + '/' + at.f + at.r + at.x + '/' + J.p.pouso().y + '/' + J.p.pontos; if (J.prev && J.prev.k === k) return J.prev; const cs = J.p.celulas(J.p.pouso()), g = J.p.g.map(l => l.slice()); cs.forEach(([x, y]) => { g[y][x] = at.c; });
  const n = tam(g, cs[0]), ls = g.map((l, y) => l.every(v => v) ? y : -1).filter(y => y >= 0), vai = []; if (ls.length) { const pl = R.Partida.prototype.placas.call({ g }), ids = new Set(); ls.forEach(y => pl.de[y].forEach(i => ids.add(i))); ids.forEach(i => vai.push(...pl.lista[i].cs)); }
  const extra = []; if (vai.length && (at.s || J.p.g.some(l => l.some(v => v > FAISCA)))) { const c = J.p.copia(); c.at = c.pouso(); const ps = c.fixa(); let i = ps.findIndex(q => q.t === 'quebra') + 1; while (ps[i] && ps[i].t === 'quebra' && !ps[i].linhas.length) { extra.push(...ps[i].saiu.concat(ps[i].trinca).map(q => [q[0], q[1]])); i++; } }
  return J.prev = { k, n, cs, vai, extra };
}
const suave = k => 1 - Math.pow(1 - Math.min(1, k), 3);
function mao(x) { const q = J.dicas[J.d][2], { c } = geo, k = (J.t % 1.5) / 1.5; let px = geo.x + L * c / 2, py = geo.y + 10.4 * c, a = 1; if (q === 'vao') px += (suave(k * 1.5) - .5) * 3.4 * c; else if (q === 'larga') { py += (suave(Math.max(0, k * 2.4 - .5)) - .6) * 3 * c; } const ap = q === 'gira' ? (k > .3 && k < .6 ? 1 : 0) : k > .1 && k < .8 ? 1 : 0; if (k > .85) a = (1 - k) / .15; x.save(); x.globalAlpha = a; x.translate(px, py); if (ap) { x.fillStyle = 'rgba(35,29,44,.28)'; x.beginPath(); x.arc(0, 0, c * .75, 0, TAU); x.fill(); } x.scale(c / 40, c / 40); x.lineJoin = x.lineCap = 'round'; x.fillStyle = '#fff8ec'; x.strokeStyle = CHUMBO; x.lineWidth = 3.5; const p = new Path2D('M-7 4V-2C-7 -11 7 -11 7 -2V20L22 24C30 27 31 33 29 41L24 58H-4L-20 34C-24 27 -16 22 -11 28L-7 32Z'); x.fill(p); x.stroke(p); x.restore(); }
function anda(dt) {
  const s = dt / 1000, p = J.p; J.t += s; if (J.para > 0) { J.para -= dt; return; }
  J.treme *= Math.pow(.0008, s); J.brilhos = J.brilhos.filter(b => (b.t += s) < .26); if (J.rastro && (J.rastro.t += s) > .22) J.rastro = null; J.textos = J.textos.filter(o => (o.t += o.t > .3 ? s * o.v : s) < 1.35);
  J.cacos = J.cacos.filter(o => { o.t += s; o.vy += 1500 * s; o.x += o.vx * s; o.y += o.vy * s; o.r += o.vr * s; return o.t < o.d; }); J.luzes = J.luzes.filter(o => (o.t += s) < .55);
  if (J.anima) { J.anima.tt += dt; if (J.anima.tt >= J.anima.dur) acabaPasso(J.anima); return; }
  if (J.acabou) { J.fimT += dt; if (J.fimT > (J.ok ? 750 : 1300)) termina(); return; }
  if (!p.at) return;
  const kx = 1 - Math.pow(1e-9, s * 1.6); J.vx += (p.at.x - J.vx) * kx; J.vy += (p.at.y - J.vy) * kx; if (Math.abs(p.at.y - J.vy) > 1.6) J.vy = p.at.y - 1.6;
  const apoiado = p.bate({ ...p.at, y: p.at.y + 1 }); if (J.espera && !(apoiado && J.dicas && J.dicas[J.d][2] === 'larga')) return;
  if (apoiado) { if (!J.tocou) { J.tocou = true; J.trava = 0; } if (J.modo === 'calma') return; J.trava += dt; if (J.trava > 520) fixa(); return; }
  J.tocou = false; if (J.modo === 'calma') return; J.queda += dt; const v = J.f ? Math.max(110, J.f.vel) : J.modo === 'dia' ? Math.max(260, 850 - p.pecas * 9) : R.velocidade(R.nivel(p.pecas)); while (J.queda > v) { J.queda -= v; if (!p.desce()) break; }
}
function laco(t) {
  requestAnimationFrame(laco); const dt = ult ? Math.min(50, t - ult) : 16; ult = t; quadro++;
  if (tela === 'jogo' && J) { if (!J.pausa) anda(dt); if (tela === 'jogo') desenha(); } else if (tela === 'fim' && FI) andaFim(dt);
}

// ---------- toque ----------
let toque = null;
function mexe(d) { const p = J.p; if (!pode()) return false; if (!p.move(d)) return false; S.toca('move'); renova(); if (J.p.at.x === 3) fez('vao'); return true; }
const pode = () => tela === 'jogo' && J && !J.pausa && !J.acabou && !J.anima && !J.fila.length && J.p.at && $('veu').hidden;
function renova() { if (J.tocou && J.resets < 12) { J.trava = 0; J.resets++; } }
function roda(s) { if (pode() && J.p.gira(s)) { S.toca('gira'); vibra(6); renova(); fez('gira'); } else if (pode()) fez('gira'); }
const T = $('tela');
T.addEventListener('pointerdown', e => { if (toque) return; S.inicia(); try { T.setPointerCapture(e.pointerId); } catch (_) {} toque = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, ix: e.clientX, iy: e.clientY, px: J && J.p.at ? J.p.at.x : 0, t: performance.now(), h: [[performance.now(), e.clientY, e.clientX]], livre: true, eixo: '', py: 0 }; if (J && J.dicas && J.dicas[J.d] && J.dicas[J.d][2] === 'fixa') J.espera = false; });
T.addEventListener('pointermove', e => {
  if (!toque || e.pointerId !== toque.id) return; const o = toque; o.x = e.clientX; o.y = e.clientY; const n = performance.now(); o.h.push([n, o.y, o.x]); while (o.h.length > 2 && n - o.h[0][0] > 90) o.h.shift(); if (!pode()) return; const c = geo.c, dx = o.x - o.x0, dy = o.y - o.y0;
  if (Math.hypot(o.x - o.ix, o.y - o.iy) > 12) o.mexeu = true; { const v = velY(); if (v > (o.v || 0) || n - o.vt > 90) { o.v = v; o.vt = n; } }
  if (!o.eixo && (Math.abs(dx) > c * .38 || Math.abs(dy) > c * .5)) o.eixo = Math.abs(dx) > Math.abs(dy) * .8 ? 'x' : 'y';
  if (o.eixo === 'x') { const al = o.px + Math.round(dx / (c * .86)); let g = 12; while (J.p.at.x !== al && g--) if (!mexe(Math.sign(al - J.p.at.x))) { o.px = J.p.at.x; o.x0 = o.x; break; } if (Math.abs(dy) > c * 1.6 && dy > 0 && velY() < .5) { o.eixo = 'y'; o.y0 = o.y; o.py = 0; } }
  else if (o.eixo === 'y') { const v = velY(); if (dy > 0 && v < .3 && n - o.t > 180) { const al = Math.floor(dy / (c * .8)); while (o.py < al) { o.py++; if (J.p.desce()) { J.queda = 0; S.toca('move'); if (J.dicas && J.dicas[J.d] && J.dicas[J.d][2] !== 'larga') J.espera = J.espera; } } } if (Math.abs(dx) > c * .95 && Math.abs(dx) > Math.abs(dy) * .6 && v < .6) { o.eixo = 'x'; o.x0 = o.x; o.px = J.p.at.x; } }
});
function velY() { const h = toque.h, a = h[0], b = h[h.length - 1]; return (b[1] - a[1]) / Math.max(8, b[0] - a[0]); }
function solta(e) {
  if (!toque || e.pointerId !== toque.id) return; const o = toque, dt = performance.now() - o.t; o.h.push([performance.now(), e.clientY, e.clientX]); const v = Math.max(velY(), performance.now() - o.vt < 110 ? o.v : 0), dx = e.clientX - o.ix, dy = e.clientY - o.iy; toque = null; if (e.type === 'pointercancel') return; if (!pode()) { if (!o.mexeu && dt < 350 && J && !J.pausa && !J.acabou && (J.anima || J.fila.length)) J.giro = 1; return; }
  if (!o.mexeu && dt < 350) { if (o.livre) roda(1); return; }
  if (o.livre && o.eixo !== 'x' && v > .28 && dy > geo.c * .8 && dy > Math.abs(dx) * 1.3) larga(); else if (o.eixo === 'y' && J.modo === 'calma' && J.tocou && dy > 0) fixa();
}
T.addEventListener('pointerup', solta); T.addEventListener('pointercancel', solta);
document.addEventListener('touchmove', e => { if (!e.target.closest || !e.target.closest('#painel')) e.preventDefault(); }, { passive: false }); document.addEventListener('gesturestart', e => e.preventDefault()); document.addEventListener('dblclick', e => e.preventDefault()); document.addEventListener('contextmenu', e => e.preventDefault());
addEventListener('keydown', e => {
  if (tela !== 'jogo' || !J) return; const k = e.key; if (k === 'Escape' || k === 'p' || k === 'P') { if (J.pausa) continua(); else pausa(); return; } if (!pode()) return;
  if (k === 'ArrowLeft') mexe(-1); else if (k === 'ArrowRight') mexe(1); else if (k === 'ArrowUp') { if (!e.repeat) roda(1); } else if (k === 'z' || k === 'Z') roda(-1); else if (k === 'ArrowDown') { if (J.p.desce()) J.queda = 0; } else if (k === ' ') { if (e.repeat) return; larga(); } else if (k === 'c' || k === 'C') troca(); else if (k === 'x' || k === 'X') prisma(); else return; e.preventDefault();
});
const ocupado = () => J && !J.pausa && !J.acabou && (J.anima || J.fila.length);
function troca() { if (ocupado()) { J.giro = 2; return; } if (pode() && J.p.troca()) { S.toca('gira'); J.vx = J.p.at.x; J.vy = J.p.at.y; J.queda = J.trava = 0; J.tocou = false; hud(); } }
function prisma() { if (ocupado()) { J.giro = 3; return; } if (!pode()) return; if (!J.p.prismas) { diz(`Quebre mais ${R.LUZ_CHEIA - J.p.luz}`, .8); return; } if (J.p.usaPrisma()) { S.toca('ganha'); J.vx = J.p.at.x; J.vy = J.p.at.y; J.queda = J.trava = 0; J.tocou = false; hud(); } }
$('bTroca').onclick = () => { S.inicia(); troca(); $('bTroca').blur(); }; $('bPrisma').onclick = () => { S.inicia(); prisma(); $('bPrisma').blur(); };
function pausa() {
  if (!J || J.acabou || J.pausa) return; J.pausa = true; toque = null; guardaMeio(); S.musica(V.CENAS[J.mundo].mus, false);
  painel(`<h2 id="pT">Pausa</h2><p>${J.f ? `Fase ${J.i + 1}: ${textoMeta(J.f).toLowerCase()}.<br>3 estrelas com até ${R.PAR[J.i][0]} peças. Você usou ${J.p.pecas}.` : nomeModo(J.modo)}</p><div class="acoes"><button class="principal" id="pC"><b>Continuar</b></button><button class="linha" id="pR">Recomeçar</button><button class="linha" id="pA">Ajustes</button><button class="linha" id="pS">Sair</button></div>`);
  $('pC').onclick = continua; $('pR').onclick = () => { delete G.meios[J.modo]; guarda(); comeca(J.modo, J.i); }; $('pA').onclick = () => ajustes(() => { J.pausa = false; pausa(); }); $('pS').onclick = () => { S.toca('toque'); vai(J.f ? 'mapa' : 'menu'); };
}
function continua() { if (!J) return; fecha(); J.pausa = false; ult = 0; S.inicia(); S.toca('toque'); S.musica(V.CENAS[J.mundo].mus); }
$('bPausa').onclick = pausa;
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (tela === 'jogo') pausa(); S.dorme(); } else S.acorda(); });

// ---------- fim da partida ----------
let FI = null;
function termina() {
  const p = J.p, i = J.i; let q = 0, novo = false; const antes = J.f ? partes(J.mundo) : null;
  if (J.ok) { q = R.estrelas(i, p.pecas); novo = !passou(i); G.est[i] = Math.max(q, G.est[i] || 0); }
  const rec = !J.f && p.pontos > J.recAntes; guarda(); const cheio = J.ok && [...Array(FV).keys()].every(k => passou(J.mundo * FV + k));
  vai('fim'); FI = { t: 0, parte: J.ok ? i % FV : -1, m: J.mundo, q: J.ok ? 0 : 1, n: -1, cheio };
  $('fimP').style.visibility = J.ok ? 'hidden' : 'visible'; const T2 = $('fimT'), X = $('fimX'), B = $('fimB'); B.textContent = ''; $('fimE').innerHTML = '';
  const bt = (t, cl, f, s) => { const b = document.createElement('button'); b.className = cl; b.innerHTML = cl === 'principal' ? `<b>${t}</b>` : t; b.onclick = () => { S.toca('toque'); f(); }; B.append(b); };
  if (J.ok) {
    T2.textContent = cheio && novo ? 'Vitral completo' : `Fase ${i + 1} acesa`; FI.est = q; const a = R.PAR[i]; X.textContent = `Você usou ${p.pecas} ${p.pecas === 1 ? 'peça' : 'peças'}. ` + (q === 3 ? 'Encaixe de mestre.' : `Para ${q + 1} estrelas, use até ${a[q === 1 ? 1 : 0]}.`); if (cheio && novo) { T2.textContent = V.CENAS[J.mundo].nome; X.innerHTML = (tudo() ? '<b>Você acendeu os doze vitrais!</b><br>' : '') + historia(J.mundo); } $('fim').classList.toggle('obra', !!(cheio && novo));
    if (i < NF - 1) bt(cheio && novo ? 'Próximo vitral' : 'Próxima fase', 'principal', () => comeca('fase', i + 1)); else bt('Ver os vitrais', 'principal', () => vai('mapa')); if (q < 3) bt('Jogar esta de novo', 'linha', () => comeca('fase', i)); if (i < NF - 1) bt('Vitrais', 'linha', () => vai('mapa')); else bt('Início', 'linha', () => vai('menu'));
  } else if (J.f) {
    T2.textContent = 'A janela encheu'; const f = R.feito(p, J.f); X.textContent = `Você fez ${f} de ${J.f.n}. ` + (J.f.meta === 'placa' ? 'Reserve um canto só para uma cor.' : J.f.meta === 'embalo' ? 'Deixe duas linhas quase prontas antes da primeira quebra.' : J.f.meta === 'pedra' ? 'Limpe primeiro o que está em cima das pedras.' : 'Deixe a janela baixa e solte a peça onde a luz dela encaixa.');
    bt('Tentar de novo', 'principal', () => comeca('fase', i)); if (J.tent >= 3 && !passou(i) && i < NF - 1) bt('Pular esta fase', 'linha', () => { G.est[i] = 0; guarda(); comeca('fase', i + 1); }); bt('Vitrais', 'linha', () => vai('mapa'));
  } else {
    T2.textContent = mil(p.pontos) + ' pontos'; X.textContent = (J.modo === 'dia' && p.fim && p.pecas < 60 ? `A janela encheu na peça ${p.pecas} de 60. ` : '') + (J.modo === 'dia' && J.dia !== hoje() ? 'Este desafio era de ontem. ' : rec ? (J.modo === 'dia' ? 'Seu melhor de hoje. ' : 'Novo recorde. ') : `Seu melhor: ${mil(Math.max(J.recAntes, p.pontos))}. `) + `Maior placa quebrada: ${p.maiorPlaca} vidros. Maior embalo: ${p.maiorEmbalo}.`;
    bt('Jogar de novo', 'principal', () => comeca(J.modo)); if (J.modo === 'dia') bt('Desafiar um amigo', 'linha', desafia); bt('Início', 'linha', () => vai('menu'));
  }
  S.musica(V.CENAS[J.mundo].mus); S.forca(0); FI.w = 0; pintaFim(k => J.ok && k === i % FV && novo ? 0 : passou(J.mundo * FV + k) ? 1 : 0); FI.novo = novo;
}
function pintaFim(f) { vitral($('fimC'), FI.m, f); }
function andaFim(dt) {
  if (FI.q) return; FI.t += dt; const n = V.monta(FI.m).cacos.filter(c => c.parte === FI.parte).length, k = FI.novo ? Math.min(n, Math.floor(Math.max(0, FI.t - 350) / 62)) : n;
  if (k !== FI.n) { FI.n = k; if (FI.novo && k) S.toca('acende', k); pintaFim(j => j === FI.parte ? k / n : passou(FI.m * FV + j) ? 1 : 0); }
  if (k >= n && FI.t > (FI.novo ? 700 + n * 62 : 200)) { FI.q = 1; $('fimE').innerHTML = est(FI.est); $('fimE').setAttribute('aria-label', FI.est + ' de 3 estrelas'); $('fimP').style.visibility = 'visible'; S.toca('vence'); vibra([20, 40, 60]); }
}
function desafia() { const t = `Fiz ${mil(J.p.pontos)} pontos no desafio de hoje da Vitrália. As peças são as mesmas para todo mundo. Passa essa?`, u = location.origin + location.pathname; if (navigator.share) navigator.share({ text: t, url: u }).catch(() => {}); else location.href = 'https://wa.me/?text=' + encodeURIComponent(t + ' ' + u); }

// ---------- botões ----------
$('bJogar').onclick = () => { S.inicia(); S.toca('toque'); if (tudo()) { vai('mapa'); return; } comeca('fase', abertaAte(), true); };
$('janelaBt').onclick = () => { S.inicia(); S.toca('toque'); vai('mapa'); };
document.querySelectorAll('[data-modo]').forEach(b => { b.onclick = () => comeca(b.dataset.modo, undefined, true); });
document.querySelectorAll('[data-ir]').forEach(b => { b.onclick = () => { S.inicia(); S.toca('toque'); vai(b.dataset.ir); }; });
document.querySelectorAll('[data-painel]').forEach(b => { b.onclick = () => { S.inicia(); S.toca('toque'); b.dataset.painel === 'regras' ? regras() : ajustes(); }; });
const viraMapa = d => { const m = mundo + d; if (m < 0 || m >= NM) return; mundo = m; S.toca('toque'); pintaMapa(); S.musica(V.CENAS[mundo].mus); };
$('mAnt').onclick = () => viraMapa(-1); $('mProx').onclick = () => viraMapa(1);
let arr = null; const VI = document.querySelector('.vitrine'); VI.addEventListener('pointerdown', e => { arr = { x: e.clientX, y: e.clientY }; }); addEventListener('pointerup', e => { if (!arr || tela !== 'mapa') { arr = null; return; } const d = e.clientX - arr.x, v = e.clientY - arr.y; arr = null; if (Math.abs(d) > 44 && Math.abs(d) > Math.abs(v) * 1.4) { viraMapa(d < 0 ? 1 : -1); deslizou = performance.now(); } }); let deslizou = -999;
$('mapaV').onclick = () => { if (performance.now() - deslizou < 350) return; S.inicia(); S.toca('toque'); $('obra').hidden = false; vitral($('obraC'), mundo, () => 1); $('obraF').focus({ preventScroll: true }); };
$('obra').onclick = () => { $('obra').hidden = true; $('mapaV').focus({ preventScroll: true }); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('obra').hidden) $('obra').click(); });
let rz = 0; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (tela === 'jogo') { mede(); hud(true); mostraDica(); } else if (tela === 'fim') { if (FI) { const f = FI; pintaFim(j => j === f.parte && !f.q ? 0 : passou(f.m * FV + j) ? 1 : 0); } } else if (tela === 'menu') pintaMenu(); else { pintaMapa(); if (!$('obra').hidden) vitral($('obraC'), mundo, () => 1); } }, 120); });
S.ajusta(G.op.som, G.op.mus); if (/[?&]liberar=1/.test(location.search)) G.op.livre = true;
window.VIT = { get J() { return J; }, get G() { return G; }, comeca, vai, larga, mexe, roda, prisma, guarda, get tela() { return tela; } };
vai('menu'); requestAnimationFrame(laco); if (document.fonts) document.fonts.ready.then(() => { if (tela === 'menu') pintaMenu(); });
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
