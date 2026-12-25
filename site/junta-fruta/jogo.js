(function () {
'use strict';
const { W, H, RAIO, ULTIMA, Partida } = Regras, $ = id => document.getElementById(id), fmt = n => Math.round(n).toLocaleString('pt-BR');
const FRUTAS = [
  ['Jabuticaba', 'Nasce grudada no tronco da árvore, e não na ponta dos galhos.'],
  ['Pitanga', 'O nome vem do tupi e quer dizer vermelho. É nativa da Mata Atlântica.'],
  ['Limão', 'O limão-taiti, o mais comum na feira, quase nunca tem semente.'],
  ['Caju', 'A fruta de verdade é a castanha. A parte suculenta é só o cabinho dela.'],
  ['Carambola', 'Cortada, vira uma estrela. Quem tem problema nos rins não deve comer.'],
  ['Goiaba', 'Tem bem mais vitamina C do que a laranja.'],
  ['Maracujá', 'O nome vem do tupi. A flor é tão bonita que virou enfeite de jardim.'],
  ['Manga', 'Veio do sul da Ásia e se sentiu tão em casa que parece brasileira.'],
  ['Abacaxi', 'É um monte de frutinhas que cresceram juntas e grudaram.'],
  ['Melancia', 'Mais de 90% dela é água. Nasceu na África.'],
  ['Jaca', 'É a maior fruta que dá em árvore. Pode passar de 30 quilos!'],
];
const NOMES = FRUTAS.map(f => f[0]);
const FALAS = ['Que beleza!', 'Tá docinha!', 'Ô, coisa boa!', 'Vixe, que linda!', 'Volto amanhã!', 'É dessa mesmo!', 'Que cheiro bom!', 'Aí sim!'];
const CORES = ['#5b3a78', '#e3262e', '#6dbb2c', '#ff9626', '#f7dc4a', '#f4606e', '#f59f16', '#ff8a2a', '#f0a322', '#46a03a', '#a9ad31'];
const LINK = 'https://vitrine-de-jogos.netlify.app/junta-fruta/';

// ---------- o que fica guardado no aparelho
const CHAVE = 'junta_fruta_v1';
const NOVO = () => ({ moedas: 0, rec: 0, recCalma: 0, dia: { data: '', pts: 0, vezes: 0 }, seguidos: 0, ultimoDia: '', cenas: ['feira'], cena: 'feira', roupas: [], roupa: '', maior: -1, tut: {}, partidas: 0, salvo: {}, premio: {}, agua: {}, nivel: 1, escolheu: false, recN: {},
  op: { sons: true, musica: true, vibra: true, numeros: false, grande: false, voz: true, segura: true, calmo: !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) } });
let SV = NOVO();
try { const o = JSON.parse(localStorage.getItem(CHAVE)); if (o) { const n = NOVO(); const m = NOVO(); for (const q in m) if (o[q] == null || typeof o[q] !== typeof m[q] || Array.isArray(o[q]) !== Array.isArray(m[q])) delete o[q]; if (o.fuga) for (const q of ['ouro', 'pct']) if (typeof o.fuga[q] !== 'object') delete o.fuga[q]; SV = Object.assign(n, o, { op: Object.assign(m.op, o.op) }); if (!Arte.CENAS.some(c => c.id === SV.cena)) SV.cena = 'feira'; if (![0, 1, 2].includes(SV.nivel)) SV.nivel = 1; if (SV.op.lento) { SV.nivel = 0; const f = SV.fuga; if (f && f.est && !f.nv) f.nv = { 0: { est: { ...f.est }, pct: { ...f.pct }, cor: { ...f.cor } } }; SV.recN[0] = SV.rec; if (SV.salvo.feira) { SV.salvo.feira0 = { ...SV.salvo.feira, nivel: 0 }; delete SV.salvo.feira; } } delete SV.op.lento; } } catch (e) {}
function grava() { try { localStorage.setItem(CHAVE, JSON.stringify(SV)); } catch (e) {} }
// o caixote de cada nível tem a sua partida guardada e o seu recorde; o Médio usa o que já existia
const gaveta = modo => modo === 'feira' && SV.nivel !== 1 ? 'feira' + SV.nivel : modo, recFeira = () => SV.nivel === 1 ? SV.rec : +SV.recN[SV.nivel] || 0;
function guardaPartida() { if (P && !P.fim && P.soltas) SV.salvo[gaveta(P.modo)] = P.guarda(); grava(); }

const dataDe = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const hoje = () => dataDe(new Date());
const ontem = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dataDe(d); };
const diaBonito = s => s.slice(8) + '/' + s.slice(5, 7);
const semente = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };

// ---------- estado da tela
let P = null, rodando = false, dpr = 1, esc = 1, ox = 0, oy = 0, LG = 0, AL = 0, mira = W / 2, mirando = false, tirando = false, segura = 0;
let gotas = [], textos = [], tremor = 0, pisca = {}, ant = 0, sobra = 0, pontosV = 0, felizAte = [0, 0], festaAte = 0, fimEm = 0;
const tela = $('tela'), cx = tela.getContext('2d');

function pintaFundo() {
  const d = Math.min(2, devicePixelRatio || 1), v = $('fundo'); v.width = innerWidth * d; v.height = innerHeight * d;
  const c = v.getContext('2d'); c.scale(d, d); Arte.cena(c, innerWidth, innerHeight, SV.cena);
  const C = Arte.CENAS.find(x => x.id === SV.cena), r = document.documentElement.style;
  r.setProperty('--t1', C.toldo[0]); r.setProperty('--t2', C.toldo[1]);
  document.querySelector('meta[name=theme-color]').content = C.toldo[0]; document.body.style.background = C.ceu[0];
  const cl = { feira: [0, .19], praia: [-2, .215], olinda: [2, .165], amazonia: [-4, .22], saojoao: [3, .175] }[SV.cena] || [0, .19]; Som.clima(cl[0], cl[1]);
}
function mede() {
  dpr = Math.min(2.5, devicePixelRatio || 1);
  const b = $('palco').getBoundingClientRect(); if (!b.width) return;
  LG = b.width; AL = b.height; tela.width = Math.round(LG * dpr); tela.height = Math.round(AL * dpr);
  esc = Math.min((LG - 6) / (W + 24), AL / (H + 100)); ox = (LG - W * esc) / 2; oy = Math.max(66 * esc, AL - (H + 34) * esc - 2);
  if (AL - (H + 100) * esc > 40) oy -= (AL - (H + 100) * esc) * .4;
  Arte.limpaSprites();
}
function ajeita() { pintaFundo(); if (!$('jogo').hidden) mede(); if (!$('menu').hidden) pintaMonte(); }
addEventListener('resize', () => { clearTimeout(ajeita.t); ajeita.t = setTimeout(ajeita, 80); });

// ---------- desenho do caixote
function tabua(x, y, w, h, cor, veio) {
  cx.fillStyle = cor; cx.fillRect(x, y, w, h); cx.strokeStyle = veio; cx.lineWidth = 1; cx.beginPath();
  if (w > h) for (const k of [.3, .68]) { cx.moveTo(x + w * .04, y + h * k); cx.quadraticCurveTo(x + w * .5, y + h * (k + .12), x + w * .96, y + h * k); }
  else for (const k of [.36, .7]) { cx.moveTo(x + w * k, y + h * .03); cx.lineTo(x + w * k, y + h * .97); }
  cx.stroke();
}
function desenha(agora) {
  cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, LG, AL); if (!P) return;
  let tx = 0, ty = 0; if (tremor > 0 && !SV.op.calmo) { tx = Math.sin(agora / 17) * tremor; ty = Math.cos(agora / 13) * tremor * .6; }
  cx.translate(ox + tx, oy + ty); cx.scale(esc, esc);
  const D = dpr * esc;
  // dentro do caixote
  cx.fillStyle = '#f9e6bd'; cx.fillRect(0, 0, W, H); cx.fillStyle = '#efd6a2'; for (let y = 0; y < H; y += 76) cx.fillRect(0, y + 72, W, 4);
  // borda que não pode passar
  const per = P.perigo; cx.setLineDash([9, 7]); cx.lineWidth = per > .05 ? 4 : 2.5; cx.strokeStyle = per > .05 ? (Math.sin(agora / 90) > 0 || SV.op.calmo ? '#d2142c' : '#ff9aa5') : 'rgba(110,60,30,.55)';
  cx.beginPath(); cx.moveTo(0, 0); cx.lineTo(W, 0); cx.stroke(); cx.setLineDash([]);
  // fruta na mão
  const alvo = P.limita(mira, P.atual), pronta = P.podeSoltar() && !tirando, my = -Math.max(RAIO[P.atual], 16) - 8;
  if (pronta) { cx.strokeStyle = 'rgba(110,60,30,.4)'; cx.lineWidth = 2; cx.setLineDash([3, 8]); cx.beginPath(); cx.moveTo(alvo, 2);
    let fundoY = H; for (const f of P.frutas) { const dx = Math.abs(f.x - alvo); if (dx < f.r) fundoY = Math.min(fundoY, f.y - Math.sqrt(f.r * f.r - dx * dx)); } cx.lineTo(alvo, Math.max(2, fundoY)); cx.stroke(); cx.setLineDash([]); }
  // frutas
  const pedidos = [0, 1].map(i => P.achaPedido(i)), ol = { x: 0, y: 0 };
  for (const f of P.frutas) {
    const dx = alvo - f.x, dy = my - f.y, d = Math.hypot(dx, dy) || 1; let pi = pisca[f.id]; if (!pi || agora > pi + 130) pi = pisca[f.id] = agora + 1200 + Math.random() * 4500;
    ol.x = dx / d; ol.y = dy / d; ol.pisca = agora > pi; ol.humor = f.acima > .4 || (per > .3 && f.y < 120) ? 'medo' : f.idade < .8 && f.n > 0 ? 'alegre' : '';
    if (pedidos.includes(f)) { const p = SV.op.calmo ? .5 : (Math.sin(agora / 170) + 1) / 2; cx.fillStyle = 'rgba(200,30,50,' + (.55 + p * .45) + ')'; cx.beginPath(); cx.arc(f.x, f.y, f.r + 2.5 + p * 1.5, 0, 7); cx.fill(); }
    let r = f.r; if (!SV.op.calmo && f.idade < .22 && f.n > 0) r *= 1 + Math.sin(f.idade / .22 * Math.PI) * .07;
    Arte.fruta(cx, f.n, f.x, f.y, r, f.a, D, ol);
    if (SV.op.numeros) numero(f.n, f.x, f.y + f.r * .62, Math.max(9, f.r * .42));
  }
  if (!P.fim) { ol.x = 0; ol.y = 1; ol.pisca = false; ol.humor = 'alegre'; const k = P.podeSoltar() ? 1 : Math.max(.2, 1 - P.espera * 1.6);
    cx.globalAlpha = tirando ? .35 : 1; Arte.fruta(cx, P.atual, alvo, my, RAIO[P.atual] * k, 0, D, ol); if (SV.op.numeros) numero(P.atual, alvo, my + RAIO[P.atual] * .62, 10); cx.globalAlpha = 1; }
  // madeira
  tabua(-12, -8, 12, H + 12, '#b9793f', '#96592a'); tabua(W, -8, 12, H + 12, '#b9793f', '#96592a');
  tabua(-12, H, W + 24, 32, '#c98a4c', '#a5682f');
  for (let i = 0; i <= ULTIMA; i++) { const x = 17 + i * (W - 34) / ULTIMA, viu = i <= SV.maior || i <= P.maior || i < 3; cx.globalAlpha = viu ? 1 : .38; Arte.fruta(cx, i, x, H + 16.5, i === 3 || i === 8 ? 9.5 : 11, 0, D, null); cx.globalAlpha = 1; }
  // respingos e números
  for (const g of gotas) { cx.globalAlpha = Math.min(1, g.v * 2.5); cx.fillStyle = g.c; cx.beginPath(); cx.arc(g.x, g.y, g.r * Math.min(1, g.v * 2), 0, 7); cx.fill(); } cx.globalAlpha = 1;
  cx.textAlign = 'center'; cx.lineJoin = 'round';
  for (const t of textos) { cx.globalAlpha = Math.min(1, t.v * 3); cx.font = '800 ' + t.s + 'px Sansita, sans-serif'; cx.lineWidth = 5; cx.strokeStyle = '#fffdf7'; cx.strokeText(t.t, t.x, t.y); cx.fillStyle = t.c; cx.fillText(t.t, t.x, t.y); } cx.globalAlpha = 1;
}
function numero(n, x, y, s) { cx.font = '700 ' + s + 'px Atkinson, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.lineWidth = s * .35; cx.lineJoin = 'round'; cx.strokeStyle = '#2a1636'; cx.strokeText(n + 1, x, y); cx.fillStyle = '#fff'; cx.fillText(n + 1, x, y); cx.textBaseline = 'alphabetic'; }
function respinga(x, y, n, q) { if (SV.op.calmo) q = Math.min(q, 4); for (let i = 0; i < q && gotas.length < 160; i++) { const a = Math.random() * 6.28, v = 60 + Math.random() * 190; gotas.push({ x: x + Math.cos(a) * RAIO[n] * .6, y: y + Math.sin(a) * RAIO[n] * .6, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, r: 2 + Math.random() * 3.6, v: .45 + Math.random() * .25, c: i % 4 ? CORES[n] : '#fff' }); } }
function escreve(t, x, y, s, c) { const m = t.length * s * .28; textos.push({ t, x: Math.max(m, Math.min(W - m, x)), y: Math.max(16, y), s, c: c || '#c81e32', v: 1 }); }
function vibra(ms) { if (SV.op.vibra && navigator.vibrate) try { navigator.vibrate(ms); } catch (e) {} }

// ---------- laço
function quadro(agora) {
  requestAnimationFrame(quadro);
  let dt = Math.min(.05, (agora - ant) / 1000 || 0); ant = agora;
  if (!P || $('jogo').hidden) return;
  if (rodando) {
    sobra += dt; let k = 0; while (sobra >= 1 / 60 && k++ < 4) { P.passo(1 / 60); sobra -= 1 / 60; } if (k > 4) sobra = 0;
    if (P.ev.length) eventos(agora);
    checaFila(agora); dicas(agora); if (!P.fim) Pausa.soma(dt); if (Pausa.hora() && !mirando && !tirando && !fimEm) { rodando = false; guardaPartida(); Pausa.tenta(() => { if (P && !$('jogo').hidden) rodando = true; }); }
    if (fimEm && agora > fimEm) { fimEm = 0; mostraFim(); }
  }
  for (const g of gotas) { g.vy += 620 * dt; g.x += g.vx * dt; g.y += g.vy * dt; g.v -= dt; } gotas = gotas.filter(g => g.v > 0);
  for (const t of textos) { t.y -= 34 * dt; t.v -= dt * 1.05; } textos = textos.filter(t => t.v > 0);
  if (tremor > 0) tremor = Math.max(0, tremor - dt * 16);
  if (P.modo !== 'dois' && pontosV !== P.pontos) { pontosV += Math.max(1, (P.pontos - pontosV) * .2); if (pontosV > P.pontos) pontosV = P.pontos; $('pontos').textContent = fmt(pontosV); if (P.modo !== 'calma' && pontosV > alvoRec()) $('recorde').textContent = fmt(pontosV); }
  desenha(agora);
}
const alvoRec = () => P.modo === 'dia' ? (SV.dia.data === P.chave ? SV.dia.pts : 0) : P.modo === 'calma' ? SV.recCalma : recFeira();

function eventos(agora) {
  const L = P.ev; P.ev = [];
  for (const e of L) {
    if (e.t === 'soltou') { Som.toca('solta'); marcaProxima(); marcaVez(); }
    else if (e.t === 'juntou') {
      Som.toca('junta', e.n, e.combo); respinga(e.x, e.y, e.n, 7 + e.n); escreve('+' + e.pts, e.x, e.y - RAIO[e.n] * .3, 17 + e.n * 1.3);
      if (e.combo >= 3) textos = textos.filter(t => t.s !== 26);
      if (e.combo >= 3) escreve(e.combo >= 6 ? 'Que feirão!' : e.combo >= 4 ? 'Eita, sequência!' : 'Sequência!', W / 2, 60, 26, '#157a4a');
      if (e.n >= 6) { tremor = Math.max(tremor, e.n - 3); vibra(e.n * 5); } else vibra(8);
      if (!SV.tut.junta) { SV.tut.junta = 1; dicaSome(); }
      if (e.n === 5 && !SV.tut.fuga && P.modo !== 'dia') { SV.tut.fuga = 1; if (e.n > SV.maior) SV.maior = e.n; faixa('A goiaba quer fugir!', 'Corra com ela na Grande Fuga, na tela de início', 2600); grava(); }
      if (e.n > SV.maior) { const estreia = SV.maior >= 2; SV.maior = e.n; if (estreia && e.n >= 4) faixa(e.n === ULTIMA ? 'A jaca chegou!' : 'Nova fruta: ' + NOMES[e.n].toLowerCase() + '!', e.n === ULTIMA ? 'Agora tente juntar duas' : '', 1900, e.n !== ULTIMA); grava(); }
      if (e.n === ULTIMA) Som.toca('jaca');
    } else if (e.t === 'vendeu') {
      Som.toca('vende', e.seguidas); vibra(14); Premios.conta('vende', 1); SV.moedas += e.moedas; if (P.modo === 'calma') $('recorde').textContent = fmt(P.moedas); SV.tut.vende = 1; dicaSome();
      escreve('+' + e.pts, e.x, e.y, 22, '#157a4a'); voa(e); respinga(e.x, e.y, e.n, 6);
      felizAte[e.i] = agora + 1250; cartaoFeliz(e);
    } else if (e.t === 'desistiu') { Som.toca('vaiembora'); }
    else if (e.t === 'chegou') { Som.toca('chega'); pintaFreg(e.i, true); }
    else if (e.t === 'dia') { Som.toca('dia'); faixa('Dia ' + e.dia + ' de feira', 'Você ganhou mais um ' + (e.ganhou === 'colher' ? 'Tirar' : 'Sacudir'), 1900); marcaPoder(); }
    else if (e.t === 'penajaca') { Som.toca('jaca'); SV.moedas += 25; tremor = 14; vibra([40, 40, 90]); respinga(e.x, e.y, ULTIMA, 60); faixa('Pé na jaca!', 'Mais 500 pontos e 25 moedas', 2600); }
    else if (e.t === 'sumiu') respinga(e.x, e.y, e.n, 6);
    else if (e.t === 'ajuda') { Som.toca('chega'); faixa('Abri um espaço!', 'Aqui ninguém perde. Pode continuar.', 2000); }
    else if (e.t === 'chacoalhou') { Som.toca('sacode'); tremor = 10; vibra(60); marcaPoder(); }
    else if (e.t === 'colheu') { Som.toca('junta', e.n, 1); respinga(e.x, e.y, e.n, 12); marcaPoder(); }
    else if (e.t === 'fim') { Som.toca('fim'); vibra(120); fimEm = agora + 1100; }
  }
}

// ---------- fregueses
let visto = ['', ''];
function pintaFreg(i, chegou) {
  const p = P.fila[i], b = $('freg' + i), G = Arte.GENTE[p.quem];
  b.className = 'freg' + (p.vem > 0 ? ' vazio' : '') + (chegou && !SV.op.calmo ? ' chegou' : '');
  if (p.vem > 0) { b.innerHTML = '<span></span>'; b.disabled = true; b.removeAttribute('aria-label'); visto[i] = ''; return checaVem(i); }
  b.disabled = false; b.innerHTML = Arte.gente(p.quem) + '<div class="quer"></div>';
  const q = b.lastChild; q.append(Arte.icone(p.n, 34)); const s = document.createElement('span'); s.textContent = NOMES[p.n]; q.append(s);
  const c = document.createElement('div'); c.className = 'pac'; c.innerHTML = '<i></i>'; q.append(c);
  b.setAttribute('aria-label', G.nome + ' quer ' + NOMES[p.n].toLowerCase()); visto[i] = '';
}
function checaVem(i) { const v = P.fila[i].vem, s = $('freg' + i).firstChild; const t = v === 1 ? 'Freguês chegando!' : 'Próximo freguês em ' + v + ' frutas'; if (s.textContent !== t) s.textContent = t; }
function checaFila(agora) {
  for (let i = 0; i < 2; i++) {
    if (agora < felizAte[i]) continue; const p = P.fila[i], b = $('freg' + i);
    if (felizAte[i]) { felizAte[i] = 0; pintaFreg(i, p.vem === 0); }
    if (p.vem > 0) { if (!b.classList.contains('vazio')) pintaFreg(i); else checaVem(i); continue; }
    if (b.classList.contains('vazio')) pintaFreg(i, true);
    const pr = !!P.achaPedido(i), k = p.k + '|' + p.pac + '|' + pr; if (visto[i] === k) continue; visto[i] = k;
    b.classList.toggle('pronto', pr); const c = b.querySelector('.pac'); c.classList.toggle('pouco', p.pac <= 6); c.firstChild.style.width = Math.max(6, p.pac / p.max * 100) + '%';
  }
}
function cartaoFeliz(e) { const b = $('freg' + e.i); b.className = 'freg feliz'; b.disabled = true; b.innerHTML = Arte.gente(e.quem, true) + '<div class="quer"></div>'; b.lastChild.textContent = FALAS[(P.vendidos + e.quem) % FALAS.length]; }
function voa(e) {
  if (SV.op.calmo) return; const t = tela.getBoundingClientRect(), b = $('freg' + e.i).getBoundingClientRect(), l = RAIO[e.n] * 2 * esc, v = Arte.icone(e.n, l, true);
  v.className = 'voa'; const X = t.left + ox + e.x * esc - l / 2, Y = t.top + oy + e.y * esc - l / 2; v.style.transform = `translate(${X}px,${Y}px)`; document.body.append(v);
  v.getBoundingClientRect(); v.style.transform = `translate(${b.left + b.width * .7 - l / 2}px,${b.top + b.height / 2 - l / 2}px) scale(${34 / l})`; setTimeout(() => v.remove(), 440);
}
function vende(i) { if (!rodando || P.fim) return; Som.inicia(); if (performance.now() < felizAte[i] || !P.vende(i)) return; tirando = false; marcaPoder(); guardaPartida(); }

// ---------- barra, dicas e faixa
function marcaProxima() { const p = $('proxima'); p.replaceChildren(Arte.icone(P.proxima, 34)); p.setAttribute('aria-label', NOMES[P.proxima]); }
function marcaPoder() {
  for (const [k, b, n] of [['chacoalha', 'bSacode', 'nSacode'], ['colher', 'bColher', 'nColher']]) { $(n).textContent = P.poder[k]; $(b).classList.toggle('zero', !P.poder[k]); }
  $('bColher').classList.toggle('ativo', tirando); if (tirando) dica('Toque na fruta que você quer tirar.', false, true); else if (dicaAtual.tirar) dicaSome();
}
function marcaVez() {
  const d = P.modo === 'dois'; $('jogo').classList.toggle('dois', d);
  if (d) { $('pontos').textContent = fmt(P.placar[0]); $('recorde').textContent = fmt(P.placar[1]); $('placaPontos').classList.toggle('vez', P.vez === 0); $('placaRec').classList.toggle('vez', P.vez === 1);
    $('rotPontos').textContent = P.vez === 0 ? 'Vez: Amarelo' : 'Amarelo'; $('rotRec').textContent = P.vez === 1 ? 'Vez: Azul' : 'Azul'; }
}
let dicaAtual = {};
function dica(t, cima, tirar) { if (dicaAtual.t === t) return; dicaAtual = { t, tirar }; const d = $('dica'); d.textContent = t; d.className = cima ? 'cima' : ''; d.hidden = false; }
function dicaSome() { dicaAtual = {}; $('dica').hidden = true; }
function dicas(agora) {
  if (tirando || P.fim) return; const T = SV.tut;
  if (!T.solta) { if (P.soltas < 2) return dica('Arraste para escolher o lugar e solte o dedo.'); T.solta = 1; }
  if (!T.junta) return dica('Duas frutas iguais que se encostam viram uma maior.');
  if (!T.vende) { if (P.achaPedido(0) || P.achaPedido(1)) return dica('Toque no freguês para vender!', true); if (dicaAtual.t) dicaSome(); return; }
  if (!T.borda && P.perigo > .15 && P.modo !== 'calma') { T.borda = agora; dica('Cuidado! Se as frutas passarem da borda, a feira fecha.'); setTimeout(() => { if ((dicaAtual.t || '').startsWith('Cuidado')) dicaSome(); }, 2600); return; }
}
function faixa(t, s, ms, leve) { const f = $('faixa'); f.hidden = true; f.className = leve ? 'leve' : ''; f.textContent = t; if (s) { const k = document.createElement('small'); k.textContent = s; f.append(k); } void f.offsetWidth; f.hidden = false; clearTimeout(faixa.t); faixa.t = setTimeout(() => { f.hidden = true; }, ms); }

// ---------- começar, pausar, terminar
function abreJogo(modo, zerar) {
  const cx0 = gaveta(modo), s = SV.salvo[cx0]; let nova = true; const dataHoje = hoje();
  P = null;
  if (s && !zerar && (modo !== 'dia' || s.chave === dataHoje)) { try { P = Partida.abre(s); nova = false; } catch (e) { P = null; } }
  if (!P) P = new Partida({ modo, nivel: SV.nivel, chave: modo === 'dia' ? dataHoje : '', semente: modo === 'dia' ? semente('feira ' + dataHoje) : undefined });
  delete SV.salvo[cx0]; if (!nova) SV.salvo[cx0] = s;
  if (nova) { SV.partidas++; if (modo === 'dia') { if (SV.dia.data !== dataHoje) SV.dia = { data: dataHoje, pts: 0, vezes: 0 }; SV.dia.vezes++; if (SV.ultimoDia !== dataHoje) { SV.seguidos = SV.ultimoDia === ontem() ? SV.seguidos + 1 : 1; SV.ultimoDia = dataHoje; } } }
  grava(); for (const t of document.querySelectorAll('.tela')) t.hidden = true; $('jogo').hidden = false; $('faixa').hidden = true;
  gotas = []; textos = []; pisca = {}; tirando = false; mirando = false; tremor = 0; sobra = 0; fimEm = 0; felizAte = [0, 0]; mira = W / 2; pontosV = P.pontos; dicaSome();
  $('pontos').textContent = fmt(P.pontos); $('rotPontos').textContent = 'Pontos'; $('rotRec').textContent = modo === 'dia' ? 'Melhor hoje' : modo === 'calma' ? 'Moedas' : 'Recorde'; $('recorde').textContent = fmt(modo === 'calma' ? P.moedas : alvoRec());
  $('placaPontos').classList.remove('vez'); $('placaRec').classList.remove('vez'); marcaVez(); marcaProxima(); marcaPoder(); pintaFreg(0); pintaFreg(1); mede(); rodando = true;
  if (nova && modo === 'dia') faixa('Feira de ' + diaBonito(dataHoje), 'As mesmas frutas para todo mundo, só hoje', 2000);
  if (nova && modo === 'dois') faixa('Amarelo começa', 'Cada um solta uma fruta. Quem junta ou vende ganha os pontos.', 2800);
}
function pausa() { if (!rodando || P.fim) return; rodando = false; mirando = false; guardaPartida(); mostra('pausa'); }
function mostra(id) { $(id).hidden = false; const b = $(id).querySelector('button'); if (b) b.focus({ preventScroll: true }); }
function mostraFim() {
  rodando = false; delete SV.salvo[gaveta(P.modo)]; const m = P.modo, cx2 = $('fimPontos'); let txt = '';
  cx2.className = m === 'dois' ? 'dupla' : '';
  if (m === 'dois') { cx2.innerHTML = '<div><small>Amarelo</small>' + fmt(P.placar[0]) + '</div><div><small>Azul</small>' + fmt(P.placar[1]) + '</div>'; const d = P.placar[0] - P.placar[1]; txt = d === 0 ? 'Empate! Tem que ter revanche.' : 'Vitória do ' + (d > 0 ? 'Amarelo' : 'Azul') + ' por ' + fmt(Math.abs(d)) + ' pontos.'; }
  else {
    cx2.textContent = fmt(P.pontos); const antes = alvoRec();
    if (P.pontos > antes) { txt = antes ? 'Novo recorde' + (m === 'dia' ? ' de hoje' : '') + '! Passou o anterior por ' + fmt(P.pontos - antes) + '.' : 'Primeira marca registrada. Agora é bater essa.'; if (m === 'dia') SV.dia.pts = P.pontos; else if (SV.nivel === 1) SV.rec = P.pontos; else SV.recN[SV.nivel] = P.pontos; Som.toca('dia'); }
    else txt = 'Faltaram ' + fmt(antes - P.pontos + 1) + ' pontos para ' + (m === 'dia' ? 'a melhor marca de hoje.' : 'o recorde.');
    if (m === 'dia' && SV.seguidos > 1) txt += ' Você joga há ' + SV.seguidos + ' dias seguidos.';
  }
  $('fimTexto').textContent = txt; const d = $('fimDados'); d.replaceChildren();
  const cel = (no, r) => { const v = document.createElement('div'); if (typeof no === 'string') { const b = document.createElement('b'); b.textContent = no; v.append(b); } else v.append(no); v.append(r); d.append(v); };
  cel(Arte.icone(P.maior, 44, true), 'Maior: ' + NOMES[P.maior].toLowerCase()); cel(fmt(P.vendidos), P.vendidos === 1 ? 'freguês' : 'fregueses'); cel('+' + fmt(P.moedas), 'moedas');
  grava(); mostra('fim');
}
function menu() {
  if (P && rodando) guardaPartida(); rodando = false; P = null; for (const t of document.querySelectorAll('.tela')) t.hidden = true; $('jogo').hidden = true; $('menu').hidden = false;
  if (window.Corre) { Corre.sai(); $('mFuga').textContent = Corre.rotulo(); } pintaFundo(); pintaNivel(); const g = SV.salvo[gaveta('feira')]; $('mFeiraS').textContent = g ? 'Continuar com ' + fmt(g.pontos) + ' pontos' : recFeira() ? 'Recorde: ' + fmt(recFeira()) : 'Junte as frutas iguais'; $('mFeiraS').hidden = !$('mFeiraS').textContent;
  Premios.bola(); $('mDiaS').textContent = SV.dia.data === hoje() && SV.dia.pts ? 'Hoje: ' + fmt(SV.dia.pts) : 'igual para todos'; pintaMonte();
}
// ---------- nível: fácil, médio ou difícil
const NIVEL = [['Fácil', 'Mais devagar e com menos perigos. Aguenta três batidas ou tombos.'], ['Médio', 'Velocidade normal. Aguenta uma batida.'], ['Difícil', 'Mais rápido, com percursos próprios e moedas da corrida em dobro. Começa sem proteção.']];
function pintaNivel() { for (const b of document.querySelectorAll('#mNivel button')) b.setAttribute('aria-pressed', +b.dataset.nivel === SV.nivel); $('mNivelS').textContent = NIVEL[SV.nivel][1]; }
function pedeNivel(depois) {
  $('nivelLista').replaceChildren(...NIVEL.map(([n, s], i) => { const b = document.createElement('button'), t = document.createElement('b'), m = document.createElement('small'); b.className = 'nivel n' + i; b.setAttribute('aria-pressed', i === SV.nivel); t.textContent = n; m.textContent = s; b.append(t, m);
    b.onclick = () => { Som.toca('toque'); SV.nivel = i; SV.escolheu = true; grava(); $('nivel').hidden = true; depois(); }; return b; }));
  $('nivelAviso').hidden = true; mostra('nivel'); $('nivelLista').children[SV.nivel].focus({ preventScroll: true });
}
for (const b of document.querySelectorAll('#mNivel button')) b.onclick = () => { Som.toca('toque'); SV.nivel = +b.dataset.nivel; SV.escolheu = true; grava(); menu(); };
function pintaMonte() {
  const v = $('monte'), b = v.getBoundingClientRect(), d = Math.min(2.5, devicePixelRatio || 1); if (b.height < 30) { v.width = v.height = 1; return; } v.width = b.width * d; v.height = b.height * d; const c = v.getContext('2d'); c.scale(d, d);
  const u = Math.min(b.width / 330, b.height / 215); c.translate(b.width / 2, b.height - 6 * u); c.scale(u, u);
  const f = (n, x, y, r, a, h) => Arte.fruta(c, n, x, y, r, a, d * u, { x: 0, y: -.4, humor: h || 'alegre' });
  const topo = SV.roupa && !['oculos', 'fone', 'capa'].includes(SV.roupa); if (topo) { c.translate(0, 0); c.scale(.8, .8); }
  f(9, -98, -62, 56, -.15); f(8, 102, -56, 50, .18); c.save(); c.translate(0, -86); Arte.veste(c, SV.roupa, 80, 0, true); c.restore(); f(10, 0, -86, 80, .04); c.save(); c.translate(0, -86); Arte.veste(c, SV.roupa, 80, 0); c.restore(); f(7, -58, -28, 28, -.3); f(5, 56, -26, 26, .2); f(3, 6, -20, 20, 0); f(6, -138, -20, 20, .1, ''); f(1, 32, -11, 11, 0); f(0, -24, -10, 10, 0); f(2, 143, -14, 14, 0); f(4, -104, -14, 14, .3, '');
}
function manda() {
  const t = P.modo === 'dois' ? `Jogamos Junta Fruta: Amarelo ${fmt(P.placar[0])} x ${fmt(P.placar[1])} Azul.` : P.modo === 'dia' ? `Fiz ${fmt(P.pontos)} pontos na Feira do Dia ${diaBonito(P.chave)} do Junta Fruta. As frutas são iguais para todo mundo: faz melhor?` : `Fiz ${fmt(P.pontos)} pontos no Junta Fruta! Minha maior fruta foi ${NOMES[P.maior].toLowerCase()}. Faz melhor?`;
  const b = $('bManda').firstChild, ok = () => { b.textContent = 'Copiado!'; setTimeout(() => { b.textContent = 'Mandar'; }, 1600); };
  if (navigator.share) navigator.share({ title: 'Junta Fruta', text: t, url: LINK }).catch(() => {}); else if (navigator.clipboard) navigator.clipboard.writeText(t + ' ' + LINK).then(ok, () => {});
}

// ---------- álbum, cenários, ajustes
function album() {
  const n = SV.maior; $('albumTexto').textContent = n >= ULTIMA ? 'Álbum completo! Agora junte duas jacas.' : 'Você já conhece ' + Math.max(3, n + 1) + ' de 11. Junte frutas para descobrir as outras.';
  $('albumLista').replaceChildren(...FRUTAS.map((f, i) => { const v = i <= n || i < 3, d = document.createElement('div'); d.className = 'carta' + (v ? '' : ' nao'); const t = document.createElement('div'), b = document.createElement('b'), s = document.createElement('span'); b.textContent = v ? f[0] : 'Ainda não descoberta'; s.textContent = v ? f[1] : 'Junte duas de ' + (i - 1 <= n || i - 1 < 3 ? NOMES[i - 1].toLowerCase() : 'uma fruta menor') + '.'; t.append(b, s); d.append(Arte.icone(i, 60, v), t); return d; }));
  const V = Pausa.vistas(); $('histTot').textContent = V.length + ' de ' + Pausa.HISTORIAS.length + '. Uma nova a cada 20 minutos de jogo, na pausa da água.';
  $('histLista').replaceChildren(...Pausa.HISTORIAS.map(h => { const v = V.includes(h.id), b = document.createElement('button'), s = document.createElement('b'); b.className = 'carta' + (v ? '' : ' nao'); b.disabled = !v; s.textContent = v ? h.nome : 'História guardada'; b.append(Arte.icone(h.n, 60, true), s); b.onclick = () => Pausa.conta(h, null); return b; }));
}
const plural = (n, um, mais) => fmt(n) + (n === 1 ? um : mais);
const ouros = () => Object.values((SV.fuga || {}).ouro || {}).reduce((a, v) => a + (v & 1) + (v >> 1 & 1) + (v >> 2 & 1), 0);
function cenarios() {
  $('cenTexto').textContent = 'Você tem ' + fmt(SV.moedas) + ' moedas. Ganhe mais correndo ou vendendo frutas.';
  $('roupaLista').replaceChildren(...Arte.ROUPAS.map(C => {
    const pode = C.selo ? false : C.ouro ? ouros() >= C.ouro : SV.moedas >= C.preco, tem = SV.roupas.includes(C.id), usa = SV.roupa === C.id, b = document.createElement('button'); b.className = 'cen roupa' + (usa ? ' usa' : ''); const v = document.createElement('canvas'); v.width = v.height = 240; const c = v.getContext('2d'); c.translate(C.tras ? 150 : 120, 160); Arte.veste(c, C.id, 60, 0, true); Arte.fruta(c, 3, 0, 0, 60, 0, 1, { x: .5, y: 0, humor: 'alegre' }); Arte.veste(c, C.id, 60, 0);
    const n = document.createElement('b'), s = document.createElement('span'); n.textContent = C.nome; s.textContent = usa ? 'Tirar' : tem ? 'Vestir' : C.selo ? 'Missões: ' + C.selo + ' selos' : pode ? C.ouro ? 'Pegar o prêmio' : 'Comprar por ' + fmt(C.preco) : C.ouro ? 'Ache mais ' + plural(C.ouro - ouros(), ' moeda de ouro', ' moedas de ouro') : (C.preco - SV.moedas === 1 ? 'Falta ' : 'Faltam ') + plural(C.preco - SV.moedas, ' moeda', ' moedas'); b.append(v, n, s); b.disabled = !tem && !pode;
    b.onclick = () => { if (!tem) { SV.moedas -= C.preco || 0; SV.roupas.push(C.id); Som.toca('dia'); } else Som.toca('toque'); SV.roupa = usa ? '' : C.id; grava(); cenarios(); if (!$('menu').hidden) pintaMonte(); }; return b;
  }));
  Premios.lojaRastros();
  $('cenLista').replaceChildren(...Arte.CENAS.map(C => {
    const tem = SV.cenas.includes(C.id), usa = SV.cena === C.id, b = document.createElement('button'); b.className = 'cen' + (usa ? ' usa' : ''); const v = document.createElement('canvas'); v.width = 340; v.height = 224; const c = v.getContext('2d'); c.translate(0, -300); Arte.cena(c, 340, 600, C.id);
    const n = document.createElement('b'), s = document.createElement('span'); n.textContent = C.nome; s.textContent = usa ? 'Em uso' : tem ? 'Usar' : SV.moedas >= C.preco ? 'Comprar por ' + fmt(C.preco) : (C.preco - SV.moedas === 1 ? 'Falta ' : 'Faltam ') + plural(C.preco - SV.moedas, ' moeda', ' moedas'); b.append(v, n, s); b.disabled = !tem && SV.moedas < C.preco;
    b.onclick = () => { if (!tem) { SV.moedas -= C.preco; SV.cenas.push(C.id); Som.toca('dia'); } else Som.toca('toque'); SV.cena = C.id; grava(); pintaFundo(); cenarios(); }; return b;
  }));
}
const OPC = [['sons', 'Sons', ''], ['musica', 'Música', ''], ['vibra', 'Vibração', 'Só em celular Android'], ['numeros', 'Número nas frutas', 'Ajuda quem confunde as cores'], ['grande', 'Letras maiores', ''], ['voz', 'Voz da Manguinha', 'Na pausa da água, a cada 20 minutos de jogo'], ['segura', 'Pulo automático', 'Segure o dedo e a frutinha pula de novo assim que pousa. Vale da fase 2 em diante'], ['calmo', 'Menos movimento', 'Sem tremor e com menos respingos']];
function aplica() { Som.sons(SV.op.sons); Som.musica(SV.op.musica); document.documentElement.classList.toggle('letras', SV.op.grande); document.body.classList.toggle('parado', SV.op.calmo); }
function ajustes() {
  $('ajLista').replaceChildren(...OPC.filter(o => o[0] !== 'vibra' || navigator.vibrate).map(([k, n, s]) => { const b = document.createElement('button'); b.className = 'lig'; b.setAttribute('role', 'switch'); b.setAttribute('aria-checked', SV.op[k]); const t = document.createElement('span'), x = document.createElement('b'); x.textContent = n; t.append(x); if (s) { const m = document.createElement('small'); m.textContent = s; t.append(m); } b.append(t, document.createElement('i'));
    b.onclick = () => { SV.op[k] = !SV.op[k]; b.setAttribute('aria-checked', SV.op[k]); aplica(); grava(); Som.toca('toque'); if (k === 'grande') ajeita(); }; return b; }));
  $('bApaga').firstChild.textContent = 'Apagar meu progresso'; $('bApaga').dataset.c = '';
}
const ABRE = { album, cenarios, ajustes, missoes: () => Premios.tela() };

// ---------- toques
const xDe = e => (e.clientX - tela.getBoundingClientRect().left - ox) / esc, yDe = e => (e.clientY - tela.getBoundingClientRect().top - oy) / esc;
tela.addEventListener('pointerdown', e => {
  Som.inicia(); if (!rodando || P.fim) return; e.preventDefault();
  if (tirando) { const f = P.frutaEm(xDe(e), yDe(e), 12); if (f) P.colhe(f.id); tirando = false; marcaPoder(); return; }
  mirando = true; segura = e.pointerId; mira = xDe(e); try { tela.setPointerCapture(e.pointerId); } catch (x) {}
});
tela.addEventListener('pointermove', e => { if (!rodando) return; if (mirando ? e.pointerId === segura : e.pointerType === 'mouse') mira = xDe(e); });
tela.addEventListener('pointerup', e => { if (!mirando || e.pointerId !== segura) return; mirando = false; if (!rodando) return; mira = xDe(e); P.solta(mira); if (P.soltas % 5 === 0) guardaPartida(); });
tela.addEventListener('pointercancel', () => { mirando = false; });
addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (Pausa.aberta) { Pausa.fecha(false); e.stopImmediatePropagation(); return; } for (const id of ['nivel', 'missoes', 'album', 'cenarios', 'ajustes']) if (!$(id).hidden) { $(id).hidden = true; e.stopImmediatePropagation(); return; } if (rodando) pausa(); else if (!$('pausa').hidden) continua(); return; }
  if (!rodando || e.target.tagName === 'BUTTON' && (e.key === ' ' || e.key === 'Enter')) return;
  if (e.key === 'ArrowLeft') mira = P.limita(mira - 12, P.atual); else if (e.key === 'ArrowRight') mira = P.limita(mira + 12, P.atual); else if (e.key === ' ' || e.key === 'ArrowDown') { e.preventDefault(); P.solta(mira); } else if (e.key === '1' || e.key === '2') vende(+e.key - 1);
});
function continua() { $('pausa').hidden = true; rodando = true; if (document.activeElement) document.activeElement.blur(); }
$('freg0').onclick = () => vende(0); $('freg1').onclick = () => vende(1);
$('bPausa').onclick = pausa; $('bVolta').onclick = continua; $('bRecomeca').onclick = () => abreJogo(P.modo, true); $('bDeNovo').onclick = () => abreJogo(P.modo, true); $('bManda').onclick = manda;
$('bSacode').onclick = () => { if (rodando && !P.chacoalha() && P.frutas.length) faixa(P.nivel === 2 && P.dia === 1 ? 'Ainda não tem!' : 'Acabou!', 'Atenda 5 fregueses para ganhar mais', 1500); };
$('bColher').onclick = () => { if (!rodando || P.fim) return; if (!P.poder.colher) return faixa(P.nivel === 2 && P.dia === 1 ? 'Ainda não tem!' : 'Acabou!', 'Atenda 5 fregueses para ganhar mais', 1500); if (!P.frutas.length) return; tirando = !tirando; marcaPoder(); };
$('bApaga').onclick = () => { const b = $('bApaga'); if (!b.dataset.c) { b.dataset.c = 1; b.firstChild.textContent = 'Toque de novo para apagar tudo'; return; } SV = NOVO(); grava(); aplica(); pintaFundo(); menu(); };
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; Som.inicia();
  if (b.dataset.jogar) { Som.toca('toque'); const m = b.dataset.jogar; if (m === 'feira' && !SV.escolheu) pedeNivel(() => abreJogo(m)); else abreJogo(m); } else if (b.dataset.abre) { ABRE[b.dataset.abre](); mostra(b.dataset.abre); } else if ('fecha' in b.dataset) b.closest('.tela').hidden = true; else if ('menu' in b.dataset) { menu(); }
});
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (Pausa.aberta) { Som.pausa(); return; } if (rodando) { if (P.fim) return; pausa(); } Som.pausa(); } else Som.volta(); });
addEventListener('pagehide', () => { if (P && !P.fim) guardaPartida(); });
document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('gesturestart', e => e.preventDefault());

window.JF = { pedeNivel, get P() { return P; }, get SV() { return SV; }, abreJogo, menu, grava, hoje, link: LINK, nomes: NOMES, get esc() { return { esc, ox, oy }; } };
aplica(); menu(); addEventListener('load', () => { if (!$('menu').hidden) menu(); }); document.fonts && document.fonts.ready.then(() => { if (!$('menu').hidden) pintaMonte(); }); requestAnimationFrame(quadro);
// Para o aplicativo Android (botão voltar) e para os testes.
window.jfVoltar = () => { if (Pausa.aberta) { Pausa.fecha(false); return true; } for (const id of ['nivel', 'missoes', 'album', 'cenarios', 'ajustes']) if (!$(id).hidden) { $(id).hidden = true; return true; } if (window.Corre && Corre.voltar()) return true; if (rodando) { pausa(); return true; } if ($('menu').hidden) { menu(); return true; } return false; };
})();
