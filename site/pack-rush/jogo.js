// Telas, dedo e laço do jogo. As regras ficam em regras.js e o desenho em desenho.js.
(() => {
  const $ = (q) => document.querySelector(q), CHAVE = 'pack_rush_acao', el = $('#jogo'), capa = $('#capa'), faixa = $('#faixa');
  const lang = /^pt/i.test(navigator.language || 'pt') ? 'pt' : 'en', T = TX[lang]; document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  const S = Object.assign({ fase: 1, est: {}, ouro: 0, m: {}, rec: 0, som: true, mus: true, novos: {}, itens: {} }, le());
  function le() { try { const o = JSON.parse(localStorage.getItem(CHAVE)); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
  function salva() { try { localStorage.setItem(CHAVE, JSON.stringify(S)); } catch (e) { /* sem espaço ou modo privado */ } }
  let modo = 'inicio', g = null, H = 640, ultimo = 0, tempo = 0, lento = 0, seguro = null, tFaixa = 0, teclas = {}, volta = 0;
  const hud = { topo: 0, pe: 0, chefe: '' };
  const zerou = () => S.est[R.FASES] > 0, podeMelhorar = () => Object.keys(R.MELHORAS).some((k) => { const v = R.MELHORAS[k][S.m[k] || 0]; return v && v <= S.ouro; });

  function mede() { H = Arte.mede(); const e = getComputedStyle($('#mede')); hud.topo = parseFloat(e.paddingTop) || 0; hud.pe = parseFloat(e.paddingBottom) || 0; if (g) { g.H = H; g.p.y = Math.min(g.p.y, H - 46); if (g.p.ay) g.p.ay = Math.min(g.p.ay, H - 46); } }
  // vale ao soltar o dedo em cima do botão; o "click" do iPhone às vezes se perde logo depois de um arrasto
  function aperta(b, f) { let id = null; b.addEventListener('pointerdown', (e) => { id = e.pointerId; }); b.addEventListener('pointerup', (e) => { if (e.pointerId !== id) return; id = null; const r = b.getBoundingClientRect(); if (e.clientX > r.left - 12 && e.clientX < r.right + 12 && e.clientY > r.top - 12 && e.clientY < r.bottom + 12) { volta = performance.now(); f(); } }); b.addEventListener('click', () => { if (performance.now() - volta > 500) { volta = performance.now(); f(); } }); }
  function mostra(html, classe) { capa.className = classe || ''; capa.innerHTML = html; capa.hidden = false; $('#b-pausa').hidden = true; capa.scrollTop = 0; }
  const liga = (id, f) => { const b = $('#' + id); if (b) aperta(b, () => { Som.toca('pega'); f(); }); };
  function avisoFaixa(a, b, seg, cor) { faixa.innerHTML = `<b>${a}</b>${b ? `<span>${b}</span>` : ''}`; faixa.style.setProperty('--cor', cor || 'var(--sol)'); faixa.hidden = false; faixa.style.animation = 'none'; void faixa.offsetWidth; faixa.style.animation = ''; tFaixa = seg; }
  const svgE = (on) => `<svg viewBox="0 0 24 24" class="${on ? 'on' : ''}"><path d="M12 2l3.100 6.500 7 .900-5.100 4.900 1.300 7L12 17.900 5.700 21.300l1.300-7L1.900 9.400l7-.900z"/></svg>`;
  const MOEDA = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#ffc531" stroke="#8a5a00" stroke-width="2"/></svg>';

  function inicio() {
    modo = 'inicio'; g = null; faixa.hidden = true; Arte.limpa(); Som.luta(false);
    const novo = !S.est[1];
    if (novo) { mostra(`<h1>Pack<br>Rush</h1><div class="ensina"><i class="mao"></i><p><b>${T.arrasta}</b><br>${T.sozinho}</p></div><button id="b-jogar" class="grande">${T.jogar}</button>`, 'abre'); liga('b-jogar', () => comeca(1)); return; }
    mostra(`<h1>Pack<br>Rush</h1><div class="menu"><button id="b-jogar" class="grande">${T.jogar}<small>${T.fase} ${S.fase}</small></button>${zerou() ? `<button id="b-semfim" class="outro sol">${T.semfim}<small>${T.recorde}: ${S.rec}</small></button>` : ''}<div class="dupla"><button id="b-fases" class="outro">${T.fases}</button><button id="b-melhora" class="outro">${T.melhorias}${podeMelhorar() ? '<i class="ponto"></i>' : ''}</button></div></div>`, 'abre');
    liga('b-jogar', () => comeca(S.fase)); liga('b-semfim', () => comeca(1, true)); liga('b-fases', fases); liga('b-melhora', () => melhorias(inicio));
  }
  function fases() {
    let h = ''; for (let i = 1; i <= R.FASES; i++) { const a = i <= S.fase, e = S.est[i] || 0; h += `<button data-f="${i}" ${a ? '' : 'disabled'} class="${R.chefeDe(i) ? 'chefe' : ''}"><b>${i}</b><span>${[1, 2, 3].map((k) => svgE(k <= e)).join('')}</span></button>`; }
    mostra(`<div class="quadro"><h2>${T.fases}</h2><div class="grade">${h}</div><button id="b-volta" class="outro">${T.inicio}</button></div>`);
    capa.querySelectorAll('[data-f]').forEach((b) => { if (!b.disabled) aperta(b, () => comeca(+b.dataset.f)); }); liga('b-volta', inicio);
  }
  function melhorias(depois) {
    const l = Object.keys(R.MELHORAS).map((k) => { const n = S.m[k] || 0, v = R.MELHORAS[k][n]; return `<div class="melhora"><b>${T.m[k][0]}</b><span>${T.m[k][1]}</span><em>${R.MELHORAS[k].map((_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</em><button data-k="${k}" ${!v || v > S.ouro ? 'disabled' : ''}>${v ? MOEDA + v : T.maximo}</button></div>`; }).join('');
    mostra(`<div class="quadro"><h2>${T.melhorias}</h2><p class="saldo">${MOEDA}${S.ouro}</p>${l}<button id="b-volta" class="outro">${T.fechar}</button></div>`);
    capa.querySelectorAll('[data-k]').forEach((b) => { if (!b.disabled) aperta(b, () => { const k = b.dataset.k, v = R.MELHORAS[k][S.m[k] || 0]; if (!v || v > S.ouro) return; S.ouro -= v; S.m[k] = (S.m[k] || 0) + 1; salva(); Som.toca('compra'); melhorias(depois); }); });
    liga('b-volta', depois);
  }
  const ajuda = (f) => (S.perdas && S.perdas[0] === f ? Math.min(2, Math.max(0, S.perdas[1] - 1)) : 0);
  function comeca(f, semFim) {
    capa.hidden = true; $('#b-pausa').hidden = false; Arte.limpa(); mede(); seguro = null; lento = 0; g = R.nova(f, H, Object.assign({}, S.m, { ajuda: semFim ? 0 : ajuda(f) }), ouve, semFim); modo = 'joga'; Som.luta(true); ultimo = 0;
    const n = !semFim && R.NOVO[f]; faixa.hidden = true;
    if (f === 1 && !semFim && !S.est[1]) avisoFaixa(T.arrasta, T.sozinho, 4.5);
    else if (n && !S.est[f]) avisoFaixa(T.novo[n][0], T.novo[n][1], 3.4);
    else avisoFaixa(semFim ? T.semfim : `${T.fase} ${f}`, '', 1.6);
  }
  function pausa() { if (modo !== 'joga') return; modo = 'pausa'; seguro = null; telaPausa(); }
  function telaPausa() {
    mostra(`<div class="quadro"><h2>${T.pausa}</h2><button id="b-segue" class="grande">${T.continuar}</button><div class="dupla"><button id="b-som" class="outro">${T.som}<small>${S.som ? T.sim : T.nao}</small></button><button id="b-mus" class="outro">${T.musica}<small>${S.mus ? T.sim : T.nao}</small></button></div><div class="dupla"><button id="b-re" class="outro">${T.recomecar}</button><button id="b-ini" class="outro">${T.inicio}</button></div></div>`);
    liga('b-segue', () => { capa.hidden = true; $('#b-pausa').hidden = false; modo = 'joga'; ultimo = 0; g.p.inv = Math.max(g.p.inv, 0.8); }); liga('b-re', () => { guardaOuro(); comeca(g.semFim ? 1 : g.f, g.semFim); }); liga('b-ini', () => { guardaOuro(); inicio(); });
    liga('b-som', () => { S.som = !S.som; Som.opcoes(S.som, S.mus); salva(); telaPausa(); }); liga('b-mus', () => { S.mus = !S.mus; Som.opcoes(S.som, S.mus); salva(); telaPausa(); });
  }
  function guardaOuro() { if (g && !g.pago) { g.pago = true; S.ouro += g.ouro; if (g.semFim && g.pontos > S.rec) { S.rec = g.pontos; g.recorde = true; } salva(); } }
  function venceu() {
    modo = 'fim'; const e = R.estrelas(g), f = g.f, prim = !S.est[f]; g.ouro += prim ? 20 : 5; guardaOuro(); S.perdas = null; S.est[f] = Math.max(S.est[f] || 0, e); S.fase = Math.max(S.fase, Math.min(R.FASES, f + 1)); salva();
    const ok = [true, g.apanhou === 0, g.mortos >= g.total * 0.85], fim = f === R.FASES;
    mostra(`<div class="quadro"><h2>${fim ? T.zerou : T.venceu[f % 3]}</h2>${fim && prim ? `<p>${T.zerouTxt}</p>` : ''}<div class="estrelas">${ok.map((o, i) => `<div style="--i:${i}">${svgE(o)}<span>${T.estrelas[i]}</span></div>`).join('')}</div><p class="saldo">${MOEDA}+${g.ouro}</p>${fim ? `<button id="b-semfim" class="grande">${T.semfim}</button>` : `<button id="b-prox" class="grande">${T.proxima}</button>`}<div class="dupla"><button id="b-melhora" class="outro">${T.melhorias}${podeMelhorar() ? '<i class="ponto"></i>' : ''}</button><button id="b-ini" class="outro">${T.inicio}</button></div></div>`);
    liga('b-prox', () => comeca(f + 1)); liga('b-semfim', () => comeca(1, true)); liga('b-melhora', () => melhorias(inicio)); liga('b-ini', inicio);
  }
  function perdeu() {
    modo = 'fim'; const sf = g.semFim, f = g.f, p = Math.floor(R.andou(g) * 100), v = g.chefe ? Math.max(1, Math.ceil(g.chefe.vida / g.chefe.max * 100)) : 0; if (!sf) S.perdas = [f, S.perdas && S.perdas[0] === f ? S.perdas[1] + 1 : 1]; guardaOuro(); salva();
    const txt = sf ? `${T.setor(f)}<br><b class="num">${g.pontos}</b> ${T.pontos}${g.recorde ? `<br><b>${T.novoRec}</b>` : `<br>${T.recorde}: ${S.rec}`}` : v ? T.chefeFalta(v) : p > 75 ? T.quase(100 - p) : T.faltou(p);
    mostra(`<div class="quadro"><h2>${T.perdeu}</h2><p>${txt}${!sf && ajuda(f) ? `<br><b>${T.ajuda(ajuda(f))}</b>` : ''}</p><p class="saldo">${MOEDA}+${g.ouro}</p><button id="b-re" class="grande">${T.de_novo}</button><div class="dupla"><button id="b-melhora" class="outro">${T.melhorias}${podeMelhorar() ? '<i class="ponto"></i>' : ''}</button><button id="b-ini" class="outro">${T.inicio}</button></div></div>`);
    liga('b-re', () => comeca(sf ? 1 : f, sf)); liga('b-melhora', () => melhorias(inicio)); liga('b-ini', inicio);
  }

  const CORPO = { papel: '#fffdf4', aviao: '#fffdf4', sino: '#ffc531', pasta: '#4f7bd0', envelope: '#f0b873', gaveta: '#a9bfcf', carimbo: '#c98343', dragao: '#fffdf4' }, treme = (n) => { if (navigator.vibrate) try { navigator.vibrate(n); } catch (e) { /* sem vibração */ } };
  function ouve(k, a) {
    const p = g && g.p;
    if (k === 'tiro') Som.toca('tiro'); else if (k === 'chinelada') Som.toca('raio');
    else if (k === 'acertou') { Som.toca('bate'); if (Math.random() < 0.4) Arte.fagulha(a.x, a.y, '#ffd27a', 1, 0.6); }
    else if (k === 'morreu') { const c = a.D.chefe; Som.toca(c ? 'bomba' : 'morre'); Arte.fagulha(a.x, a.y, CORPO[a.tipo], c ? 70 : 7 + a.r / 3, c ? 2.2 : 1); Arte.anel(a.x, a.y, '#fff7e8', c ? 260 : a.r * 1.7); if (a.r > 19) { Arte.treme(c ? 0.8 : 0.14); lento = c ? 0.9 : 0.04; } if (g.combo > 0 && g.combo % 10 === 0) Arte.letra(a.x, a.y - 16, 'x' + Math.min(5, 1 + g.combo / 10), '#7fe0ff', 20); }
    else if (k === 'apanhou') { Som.toca('dano'); Arte.treme(0.45); Arte.clarao(); lento = 0.35; Arte.fagulha(p.x, p.y, '#7a4422', 22, 1.2); treme(60); }
    else if (k === 'escudoQuebrou') { Som.toca('gelo'); Arte.anel(p.x, p.y, '#7bffb0', 130); Arte.treme(0.2); treme(30); }
    else if (k === 'perdeu') { Som.toca('perde'); Arte.fagulha(p.x, p.y, '#7a4422', 40, 1.8); Arte.fagulha(p.x, p.y, '#e2563f', 24, 1.6); Arte.anel(p.x, p.y, '#ff5b6b', 200); lento = 1; fimEm = 1.1; }
    else if (k === 'venceu') { Som.toca('vence'); fimEm = 0.35; }
    else if (k === 'moeda') Som.toca('moeda', g.rush);
    else if (k === 'pegou') { Som.toca(a.k === 'cafe' ? 'junta' : 'pronto', 2); Arte.anel(p.x, p.y, Arte.COR[a.k], 70); Arte.letra(p.x, p.y - 52, T.item[a.k], '#fff7e8', 18); }
    else if (k === 'rush') { Som.toca('bomba'); Arte.treme(0.3); Arte.anel(p.x, p.y, '#ffc531', 300); avisoFaixa(T.rush, T.rushTxt, 1.6); treme(40); }
    else if (k === 'fimRush') Som.toca('apito');
    else if (k === 'chefe') { hud.chefe = T.chefe[a]; Som.toca('chefe'); Arte.treme(0.3); avisoFaixa(T.chefe[a], T.chefeTxt[a], 2.8, '#ff7b8a'); }
    else if (k === 'mira') Som.toca('apito'); else if (k === 'caiu') { Som.toca('bomba'); Arte.treme(0.5); Arte.anel(a.x, a.y + 30, '#ffd0d6', 120); treme(30); }
    else if (k === 'atirou') Som.toca('onda'); else if (k === 'subiu') avisoFaixa(T.subiu(a), '', 1.5);
  }

  let fimEm = 0;
  function quadro(agora) {
    requestAnimationFrame(quadro); if (document.hidden) return; const real = ultimo ? Math.min(0.05, (agora - ultimo) / 1000) : 0.016; ultimo = agora; tempo += real;
    if (tFaixa > 0 && modo !== 'pausa' && (tFaixa -= real) <= 0) faixa.hidden = true;
    if (modo === 'inicio') { Arte.abertura(real, tempo, S.fase, $('#jogo').clientHeight * (S.est[1] ? 0.5 : 0.52)); return; }
    if (modo === 'pausa') { Arte.jogo(g, 0, tempo, hud); return; }
    let dt = real; if (lento > 0) { lento -= real; dt *= 0.22; }
    if (modo === 'joga' && !g.fim) {
      const v = 330 * dt, dx = (teclas.ArrowRight || teclas.d ? v : 0) - (teclas.ArrowLeft || teclas.a ? v : 0), dy = (teclas.ArrowDown || teclas.s ? v : 0) - (teclas.ArrowUp || teclas.w ? v : 0); if (dx || dy) R.move(g, dx, dy);
      const n = Math.max(1, Math.ceil(dt / 0.0168)); for (let i = 0; i < n && !g.fim; i++) R.passo(g, dt / n);
    } else if (modo === 'joga' && (fimEm -= real) <= 0) { Arte.jogo(g, dt, tempo, hud); if (g.fim === 'venceu') venceu(); else perdeu(); return; }
    Arte.jogo(g, dt, tempo, hud);
  }

  // o dedo pode ficar em qualquer lugar: o carrinho repete o movimento dele
  el.addEventListener('pointerdown', (e) => { if (modo !== 'joga') return; seguro = { id: e.pointerId, x: e.clientX, y: e.clientY }; try { el.setPointerCapture(e.pointerId); } catch (_) { /* segue sem captura */ } });
  el.addEventListener('pointermove', (e) => { if (!seguro || e.pointerId !== seguro.id || modo !== 'joga' || g.fim) return; const k = 1.25 / Arte.escala(); R.move(g, (e.clientX - seguro.x) * k, (e.clientY - seguro.y) * k); seguro.x = e.clientX; seguro.y = e.clientY; });
  for (const k of ['pointerup', 'pointercancel']) el.addEventListener(k, (e) => { if (seguro && e.pointerId === seguro.id) seguro = null; });
  addEventListener('keydown', (e) => { teclas[e.key] = true; if (e.key === 'Escape' || e.key === 'p') pausa(); }); addEventListener('keyup', (e) => { teclas[e.key] = false; }); addEventListener('blur', () => { teclas = {}; });
  aperta($('#b-pausa'), pausa);
  for (const k of ['pointerdown', 'pointerup', 'touchend', 'keydown']) document.addEventListener(k, Som.acorda, { passive: true });
  for (const k of ['gesturestart', 'gesturechange', 'dblclick', 'contextmenu']) document.addEventListener(k, (e) => e.preventDefault(), { passive: false });
  el.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { Som.dorme(); pausa(); } else { ultimo = 0; Som.acorda(); } });
  addEventListener('resize', mede); addEventListener('orientationchange', () => setTimeout(mede, 200));
  Arte.liga($('#tela')); Som.opcoes(S.som, S.mus); mede(); inicio(); requestAnimationFrame(quadro);
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
  if (/[?&]teste/.test(location.search)) window.__pr = { S, comeca, estado: () => ({ modo, g, H }), inicio };
})();
