// Missões, trilha de prêmios, cesta do dia e rastros. Sem compra, sem sorteio, e quem falta um dia não perde nada.
(function (G) {
'use strict';
const $ = id => document.getElementById(id), fmt = n => Math.round(n).toLocaleString('pt-BR'), TAU = Math.PI * 2;
// t: o que conta; m: alvo nas três primeiras voltas; s: frase; quer: só aparece quando a pessoa já pode cumprir
const TIPOS = {
  fase:   { m: [2, 3, 5], s: n => `Vença ${n} fases da corrida` },
  moeda:  { m: [40, 80, 140], s: n => `Pegue ${n} moedas na pista` },
  igual:  { m: [12, 25, 40], s: n => `Pegue ${n} frutas iguais à sua` },
  ritmo:  { m: [15, 30, 50], s: n => `Pule ${n} vezes no ritmo da música` },
  triz:   { m: [4, 8, 12], s: n => `Escape ${n} vezes por um triz` },
  ouro:   { m: [2, 3, 5], s: n => `Pegue ${n} moedas de ouro` },
  limpa:  { m: [1, 2, 3], s: n => n > 1 ? `Vença ${n} fases sem bater em nada` : 'Vença uma fase sem bater em nada' },
  embalo: { m: [2, 4, 6], s: n => `Entre no embalo ${n} vezes: 4 frutas iguais seguidas` },
  anel:   { m: [5, 12, 20], s: n => `Pule em ${n} anéis de laranja no Pomar de Néon` },
  gira:   { m: [8, 16, 30], s: n => `Troque o chão pelo teto ${n} vezes no Mundo Avesso` },
  portao: { m: [2, 4, 6], s: n => `Acerte ${n} portões de MAIOR ou MENOR`, quer: f => f.aberta >= 5 },
  dia:    { m: [100, 250, 400], s: n => `Corra ${n} metros na Corrida do Dia` },
  vende:  { m: [4, 8, 12], s: n => `Venda para ${n} fregueses no Caixote` },
};
const PAGA = [40, 60, 80], CESTA = 40;
// n: selos que a pessoa precisa ter. Cada missão cumprida vale um selo.
const TRILHA = [
  { n: 1, moedas: 50 }, { n: 2, rastro: 'folhas' }, { n: 4, rastro: 'bolhas' }, { n: 6, moedas: 150 }, { n: 8, roupa: 'festa' }, { n: 10, rastro: 'notas' }, { n: 13, rastro: 'estrelas' },
  { n: 16, moedas: 300 }, { n: 19, rastro: 'fogo' }, { n: 22, roupa: 'astro' }, { n: 26, rastro: 'neon' }, { n: 30, moedas: 500 }, { n: 35, rastro: 'arco' }, { n: 40, roupa: 'halo' },
];
const RASTROS = { folhas: 'Folhas', bolhas: 'Bolhas', notas: 'Notas musicais', estrelas: 'Estrelas', fogo: 'Fogo de São João', neon: 'Raio de néon', arco: 'Arco-íris' };
const COR7 = ['#ff4f6d', '#ff9a2e', '#ffe14a', '#4fd86a', '#39b8ff', '#9a6bff'];
const obj = o => !!o && typeof o === 'object' && !Array.isArray(o);
function P() {                                 // o que está guardado, sempre consertado
  const s = JF.SV; if (!obj(s.premio)) s.premio = {}; const p = s.premio; p.selos = Math.max(0, p.selos | 0); p.volta = Math.max(0, p.volta | 0); if (!Array.isArray(p.pegos)) p.pegos = []; if (!Array.isArray(p.rastros)) p.rastros = []; if (typeof p.rastro !== 'string' || !p.rastros.includes(p.rastro)) p.rastro = ''; p.cestas = Math.max(0, p.cestas | 0);
  if (!Array.isArray(p.lista)) p.lista = []; p.lista = p.lista.filter(m => obj(m) && Object.prototype.hasOwnProperty.call(TIPOS, m.t) && m.alvo > 0).slice(0, 3); for (const m of p.lista) m.ja = Math.max(0, +m.ja || 0); while (p.lista.length < 3) p.lista.push(nova(p)); return p;
}
// a próxima missão segue uma ordem fixa, pulando as que já estão na lista e as que ainda não dá para cumprir
function nova(p, evita) {
  const ordem = Object.keys(TIPOS), f = obj(JF.SV.fuga) ? JF.SV.fuga : { aberta: 0 }; let t, g = 0;
  const vez = ['fase', 'moeda', 'igual', 'ritmo', 'anel', 'ouro', 'triz', 'gira', 'dia', 'limpa', 'vende', 'embalo', 'portao'];
  do { t = vez[p.volta % vez.length]; p.volta++; } while ((p.lista.some(m => m.t === t) || t === evita || TIPOS[t].quer && !TIPOS[t].quer(f)) && ++g < ordem.length * 2);
  const q = Math.min(2, Math.floor(p.selos / 10)); return { t, q, alvo: TIPOS[t].m[q], ja: 0 };
}
let cumpridas = [], avisos = [];
function conta(t, n) {
  const p = P(); p.lista.forEach((m, i) => {
    if (m.t !== t || m.ja >= m.alvo) return; m.ja = Math.min(m.alvo, m.ja + (n || 1)); if (m.ja < m.alvo) return;
    const paga = PAGA[m.q] || PAGA[0]; p.selos++; JF.SV.moedas += paga; cumpridas.push({ s: TIPOS[m.t].s(m.alvo), paga }); avisa('Missão cumprida! +' + paga + ' moedas'); p.lista[i] = nova(p, m.t); JF.grava();
  });
}
const livres = () => { const p = P(); return TRILHA.filter(q => q.n <= p.selos && !p.pegos.includes(q.n)); };
// relógio do aparelho voltado não dá cesta de novo; data perdida no futuro (mais de uma semana) é consertada
const cestaPronta = () => { const p = P(), h = JF.hoje(); if (!/^\d{4}-\d\d-\d\d$/.test(p.dia)) return true; if (p.dia > h && Date.parse(p.dia) - Date.parse(h) > 7 * 864e5) p.dia = h; return h > p.dia; };
const novidades = () => livres().length + (cestaPronta() ? 1 : 0);
// um recado curto no alto da tela, um de cada vez
let mostrando = false;
function avisa(s) { avisos.push(s); if (!mostrando) proximo(); }
function proximo() { const s = avisos.shift(), e = $('recado'); if (!s) { mostrando = false; e.hidden = true; return; } mostrando = true; e.textContent = s; e.hidden = true; void e.offsetWidth; e.hidden = false; setTimeout(proximo, 2200); }
function pegaResumo() { const l = cumpridas; cumpridas = []; return l; }

function pega(q) {
  const p = P(), s = JF.SV; if (q.n > p.selos || p.pegos.includes(q.n)) return; p.pegos.push(q.n);
  if (q.moedas) s.moedas += q.moedas; if (q.rastro) { if (!p.rastros.includes(q.rastro)) p.rastros.push(q.rastro); p.rastro = q.rastro; } if (q.roupa) { if (!s.roupas.includes(q.roupa)) s.roupas.push(q.roupa); s.roupa = q.roupa; }
  Som.toca('dia'); JF.grava(); festa(); tela();
}
function festa() {                             // confete de papel, só com CSS
  if (JF.SV.op.calmo) return; const d = document.createElement('div'); d.className = 'confete'; for (let i = 0; i < 36; i++) { const e = document.createElement('i'); e.style.cssText = `left:${i * 2.8}%;background:${COR7[i % 6]};animation-delay:${(i * 37 % 11) / 22}s;--g:${(i * 53 % 7) - 3}`; d.append(e); } document.body.append(d); setTimeout(() => d.remove(), 2400);
}
const el = (t, c, s) => { const e = document.createElement(t); if (c) e.className = c; if (s !== undefined) e.textContent = s; return e; };
function figura(q) { const v = document.createElement('canvas'); v.width = v.height = 128; const c = v.getContext('2d'); c.scale(2, 2);
  if (q.moedas) { for (const [x, y] of [[22, 40], [42, 40], [32, 26]]) { c.fillStyle = '#ffd21f'; c.beginPath(); c.arc(x, y, 12, 0, TAU); c.fill(); c.strokeStyle = '#8a5a00'; c.lineWidth = 3; c.stroke(); } }
  else if (q.rastro) { const l = []; for (let i = 0; i < 26; i++) l.push({ x: i * 2.1, y: 30 + Math.sin(i / 5) * 8, v: .25 + i / 34 }); rastro(c, q.rastro, l, 0, 62, 0, .8); Arte.fruta(c, 3, 50, 27, 10, 0, 2, { x: .5, y: 0, humor: 'alegre' }); }
  else { c.translate(32, 38); Arte.veste(c, q.roupa, 18, 0, true); Arte.fruta(c, 3, 0, 0, 18, 0, 2, { x: .5, y: 0, humor: 'alegre' }); Arte.veste(c, q.roupa, 18, 0); } return v; }
const nomeDe = q => q.moedas ? fmt(q.moedas) + ' moedas' : q.rastro ? 'Rastro: ' + RASTROS[q.rastro] : 'Roupa: ' + Arte.ROUPAS.find(r => r.id === q.roupa).nome;
function tela() {
  const p = P(), c = $('cesta'), pronta = cestaPronta(); c.disabled = !pronta; c.replaceChildren(el('b', '', pronta ? 'Abrir a cesta do dia' : 'Cesta de hoje já aberta'), el('small', '', pronta ? '+' + ((p.cestas + 1) % 7 === 0 ? 150 : CESTA) + ' moedas para você' : 'Amanhã tem outra.'));
  $('missLista').replaceChildren(...p.lista.map((m, i) => { const d = el('div', 'missao'), t = el('div'), b = el('div', 'barraM'), x = el('i'), tr = el('button', 'troca', 'Trocar'); x.style.width = m.ja / m.alvo * 100 + '%'; b.append(x); t.append(el('b', '', TIPOS[m.t].s(m.alvo)), b, el('small', '', fmt(m.ja) + ' de ' + fmt(m.alvo) + ' · vale ' + (PAGA[m.q] || 40) + ' moedas e 1 selo')); tr.setAttribute('aria-label', 'Trocar a missão: ' + TIPOS[m.t].s(m.alvo)); tr.onclick = () => { if (m.ja > 0 && !tr.dataset.certeza) { tr.dataset.certeza = 1; tr.textContent = 'Perder ' + fmt(m.ja) + '?'; tr.classList.add('certeza'); tr.setAttribute('aria-label', 'Toque de novo para trocar e perder o que já fez'); setTimeout(() => { delete tr.dataset.certeza; tr.textContent = 'Trocar'; tr.classList.remove('certeza'); }, 3500); return; } p.lista[i] = nova(p, m.t); JF.grava(); Som.toca('toque'); tela(); }; d.append(t, tr); return d; }));
  const prox = TRILHA.find(q => q.n > p.selos); $('selosTot').textContent = (p.selos === 1 ? 'Você tem 1 selo.' : 'Você tem ' + p.selos + ' selos.') + (prox ? ' Próximo prêmio com ' + prox.n + '.' : ' Trilha completa!');
  $('trilha').replaceChildren(...TRILHA.map(q => { const ja = p.pegos.includes(q.n), da = q.n <= p.selos && !ja, b = el('button', 'degrau' + (ja ? ' ja' : da ? ' da' : '')); b.disabled = !da; b.append(el('em', '', String(q.n)), figura(q), el('b', '', nomeDe(q)), el('span', '', ja ? 'É seu!' : da ? 'Pegar!' : q.n - p.selos === 1 ? 'Falta 1 selo' : 'Faltam ' + (q.n - p.selos) + ' selos')); b.onclick = () => pega(q); return b; }));
  bola();
}
function abreCesta() { const p = P(); if (!cestaPronta()) return; p.dia = JF.hoje(); p.cestas++; JF.SV.moedas += p.cestas % 7 === 0 ? 150 : CESTA; Som.toca('vende', 3); JF.grava(); festa(); tela(); }
function bola() { const n = novidades(), b = $('bolaM'); b.hidden = !n; b.textContent = n; }
function lojaRastros() {                       // os rastros conquistados, na Loja
  const p = P(), itens = ['', ...Object.keys(RASTROS)]; $('rastroLista').replaceChildren(...itens.map(id => { const tem = !id || p.rastros.includes(id), usa = p.rastro === id, b = el('button', 'cen roupa' + (usa ? ' usa' : '')); b.disabled = !tem; b.append(id ? figura({ rastro: id }) : figura({ rastro: 'nenhum' }), el('b', '', id ? RASTROS[id] : 'Rastro simples'), el('span', '', usa ? 'Em uso' : tem ? 'Usar' : 'Com ' + TRILHA.find(q => q.rastro === id).n + ' selos')); b.onclick = () => { p.rastro = id; Som.toca('toque'); JF.grava(); lojaRastros(); }; return b; }));
}

// ---------- rastros. l: pontos com x, y (para cima) e v (1 = agora, 0 = sumindo); cam e b levam para a tela
function rastro(c, id, l, cam, b, t, k) {
  k = k || 1; if (l.length < 2) return; const linha = (cor, lar, dy, a) => { c.strokeStyle = cor; c.lineCap = 'round'; for (let i = 1; i < l.length; i++) { const A = l[i - 1], B = l[i]; if (B.x - A.x > 60 || B.x < A.x) continue; c.globalAlpha = B.v * a; c.lineWidth = lar * (.35 + B.v * .7) * k; c.beginPath(); c.moveTo(A.x - cam, b - A.y + dy); c.lineTo(B.x - cam, b - B.y + dy); c.stroke(); } };
  const cada = (vao, f) => { let u = null; for (const p of l) { const q = Math.floor(p.x / (vao * k)); if (q === u) continue; u = q; c.save(); c.globalAlpha = Math.min(1, p.v * 1.3); c.translate(p.x - cam, b - p.y); c.scale(k, k); f(q, p.v); c.restore(); } };
  switch (id) {
    case 'arco': COR7.forEach((cor, i) => linha(cor, 6, (i - 2.5) * 5 * k, .9)); break;
    case 'neon': linha('#5ef2e6', 20, 0, .3); linha('#ffffff', 6, 0, .95); cada(46, (q, v) => { c.strokeStyle = '#ff6ad5'; c.lineWidth = 3; c.beginPath(); c.moveTo(-9, -12 * v); c.lineTo(0, q % 2 ? 9 : -4); c.lineTo(8, 12 * v); c.stroke(); }); break;
    case 'fogo': linha('#ff5a1f', 20, 0, .55); linha('#ffd23c', 10, 0, .9); cada(20, (q, v) => { c.fillStyle = q % 2 ? '#ffb02e' : '#ff6a2a'; c.beginPath(); c.arc(0, -14 * (1.2 - v) - 4, 4.5 * v + 1, 0, TAU); c.fill(); }); break;
    case 'folhas': linha('#4fae4a', 5, 0, .35); cada(26, (q, v) => { c.rotate(q * 1.9 + (1 - v) * 2); c.fillStyle = q % 2 ? '#5cc44f' : '#2f8f43'; c.beginPath(); c.moveTo(-11, 0); c.quadraticCurveTo(0, -9, 11, 0); c.quadraticCurveTo(0, 9, -11, 0); c.fill(); c.strokeStyle = '#17522a'; c.lineWidth = 1.6; c.stroke(); }); break;
    case 'bolhas': cada(20, (q, v) => { const r = 4 + (q % 3 + 3) % 3 * 3; c.translate(0, (q % 2 ? 8 : -8) - (1 - v) * 14); c.fillStyle = 'rgba(170,228,255,.6)'; c.strokeStyle = '#fff'; c.lineWidth = 2.2; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); c.stroke(); }); break;
    case 'notas': linha('#6a1b9a', 4, 0, .3); cada(36, q => { c.translate(0, q % 2 ? 7 : -7); c.fillStyle = COR7[(q % 6 + 6) % 6]; c.strokeStyle = '#2a1636'; c.lineWidth = 2; c.beginPath(); c.ellipse(-4, 7, 6, 4.6, -.4, 0, TAU); c.fill(); c.stroke(); c.lineWidth = 3; c.beginPath(); c.moveTo(1.5, 6); c.lineTo(1.5, -11); c.quadraticCurveTo(8, -8, 8, -2); c.stroke(); }); break;
    case 'estrelas': linha('#ffe14a', 5, 0, .4); cada(27, (q, v) => { c.translate(0, ((q * 7 % 3 + 3) % 3 - 1) * 8); c.rotate(q + v * 2); c.fillStyle = q % 2 ? '#fff3a8' : '#ffc91f'; c.strokeStyle = '#8a5a00'; c.lineWidth = 1.6; c.beginPath(); for (let i = 0; i < 10; i++) { const a = i * TAU / 10, r = i % 2 ? 4 : 9.5; c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fill(); c.stroke(); }); break;
    default: linha('#ff9626', 13, 0, .4);
  } c.globalAlpha = 1;
}
document.addEventListener('DOMContentLoaded', () => { $('cesta').onclick = abreCesta; });
G.Premios = { conta, tela, bola, avisa, pegaResumo, rastro, lojaRastros, novidades, TRILHA, TIPOS, RASTROS, usa: () => P().rastro, get P() { return P(); } };
})(window);
