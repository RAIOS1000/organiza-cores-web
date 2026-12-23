(() => {
  'use strict';
  const $ = (s) => document.querySelector(s), CH = 'pack_rush_v4';
  let S = { p: null, treinos: { escudo: 0, apito: 0, moedas: 0, faro: 0 }, gemas: 0, melhor: 0, som: true, musica: true, lang: 'pt', vel: 1, fase: 0, v: 5, comprou: false, bombou: false, vistos: [] };
  let g = null, pausado = false, sel = -1, certeza = -1, arrasto = null, tamanho = 56, sobra = 0, ultimo = 0, passou = {}, faixaT = 0, toques = 0, medir = true;
  const T = () => TX[S.lang];

  // responde ao soltar o dedo: logo depois de arrastar, o navegador às vezes engole o "click"
  function aperta(el, f) {
    let d = null; el.addEventListener('pointerdown', (e) => { d = [e.clientX, e.clientY]; });
    el.addEventListener('pointerup', (e) => { const a = d; d = null; if (a && !el.disabled && Math.hypot(e.clientX - a[0], e.clientY - a[1]) < 24) f(); });
    el.addEventListener('pointercancel', () => { d = null; }); el.addEventListener('click', (e) => { if (e.detail === 0) f(); });
  }

  /* ---------- guardar ---------- */
  function guarda() { try { localStorage.setItem(CH, JSON.stringify(S)); } catch (e) { /* sem espaço */ } }
  function abre() {
    try { const d = JSON.parse(localStorage.getItem(CH) || 'null'); if (d && d.v === 5) S = Object.assign(S, d);
      // da versão 4 ficam gemas, treinos, recorde e opções; a partida recomeça com o novo começo
      else if (d) { for (const k of ['treinos', 'gemas', 'melhor', 'som', 'musica', 'lang']) if (d[k] !== undefined) S[k] = d[k]; } else { const v = JSON.parse(localStorage.getItem('pack_rush_cpf_v1') || 'null'); if (v) { S.melhor = Math.max(0, +v.bestWave || 0); if (v.lang === 'en') S.lang = 'en'; } } } catch (e) { /* começa do zero */ }
    const p = S.p; if (!p || !Array.isArray(p.grade) || p.grade.length !== 25 || !Array.isArray(p.aberto) || !(p.onda > 0)) S.p = R.novaPartida(S.treinos, S.fase < 1);
  }
  // o que já apareceu para este jogador: 1 mochila, 2 loja e moedas, 3 bomba, 4 gelo e cadeados, 5 tudo
  const fase = () => S.fase;

  /* ---------- tela ---------- */
  const P = () => S.p;
  function poe(el, v) { v = String(v); if (el.textContent !== v) el.textContent = v; }
  function aviso(t) { const a = $('#aviso'); a.textContent = t; a.classList.add('on'); clearTimeout(aviso.t); aviso.t = setTimeout(() => a.classList.remove('on'), 2300); }
  function cabeca() {
    const p = P(); poe($('#t-onda'), T().onda); poe($('#n-onda'), p.onda); poe($('#n-moedas'), p.moedas); poe($('#n-gemas'), S.gemas); poe($('#b-vel'), S.vel + 'x'); $('#b-vel').classList.toggle('dois', S.vel === 2);
    $('.saldo').hidden = $('#b-vel').hidden = fase() < 2; $('#b-treino').hidden = fase() < 5; poe($('#t-balcao'), T().balcao);
    $('#aviso-treino').hidden = !Object.keys(R.TREINOS).some((k) => S.gemas >= R.TREINOS[k][S.treinos[k]]);
    $('#b-vel').ariaLabel = S.lang === 'pt' ? 'Velocidade' : 'Speed'; $('#b-pausa').ariaLabel = T().pausa; $('#b-treino').ariaLabel = T().treino;
  }
  function poderes() {
    document.querySelectorAll('#poderes button').forEach((b) => { const k = b.dataset.p; b.hidden = fase() < { bomba: 3, gelo: 4, barreira: 5 }[k]; const v = Math.min(1, P().carga[k] / R.PODERES[k]); b.classList.toggle('pronto', v >= 1); b.firstChild.style.transform = 'scaleX(' + v + ')'; poe(b.querySelector('span'), T()[k]); });
  }
  function grade(pulo) {
    const p = P(), el = $('#grade'), b = R.bonus(p, S.treinos).b, preco = R.precoBolso(p), vem = arrasto && arrasto.moveu ? arrasto.de : sel;
    while (el.children.length < 25) { const d = document.createElement('div'); d.className = 'bolso'; d.dataset.i = el.children.length; el.appendChild(d); }
    for (let i = 0; i < 25; i++) {
      const d = el.children[i], x = p.grade[i]; let c = 'bolso', h = '';
      if (!p.aberto[i]) {
        const abre2 = !g && fase() >= 4 && R.podeAbrir(p, i); c += (fase() < 4 ? ' some' : '') + ' fechado' + (abre2 ? ' abre' : '') + (certeza === i ? ' certeza' : '');
        h = '<svg><use href="#i-cadeado"/></svg>' + (abre2 ? '<span>' + preco + '</span>' : '');
      } else if (x) {
        c += ' n' + x.n; const cor = [b[i].vel > 1 && '--cafe', b[i].dano > 1 && '--escudo', R.VIZ[i].some((v) => p.grade[v] && p.grade[v].f === 'cristal') && '--cristal'].filter(Boolean);
        h = '<img src="' + Arte.src(x.f) + '" alt="' + T().nomes[x.f][x.n - 1] + '" draggable="false"><span class="n">' + x.n + '</span>' + (cor.length && fase() >= 4 ? '<span class="bons">' + cor.map((k) => '<i style="background:var(' + k + ')"></i>').join('') + '</span>' : '');
        if (vem === i) c += arrasto && arrasto.moveu ? ' saiu' : ' escolhido'; else if (vem >= 0 && R.junta(p.grade[vem], x)) c += ' par';
      }
      if (arrasto && arrasto.moveu && arrasto.para === i) c += ' alvo';
      if (d.h !== h) { d.innerHTML = h; d.h = h; }
      if (pulo === i) { d.className = c; void d.offsetWidth; c += ' pulo'; }
      if (d.className !== c) d.className = c;
    }
  }
  function loja() {
    const p = P(), el = $('#loja'); el.innerHTML = '';
    p.loja.forEach((o, k) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'oferta';
      if (o.vendido) { b.className += ' foi'; b.disabled = true; b.textContent = T().comprado; } else {
        if (p.moedas < o.preco) b.className += ' caro'; else if (p.grade.some((x) => x && x.f === o.f && x.n === o.n && x.n < 5)) b.className += ' serve';
        b.innerHTML = '<img src="' + Arte.src(o.f) + '" alt=""><span>' + T().nomes[o.f][o.n - 1] + '<br><small>' + T().verbo[o.f] + '</small>' + (o.n > 1 ? '<i class="n' + o.n + '">' + o.n + '</i>' : '') + '</span><b><svg><use href="#i-moeda"/></svg>' + o.preco + '</b>';
        aperta(b, () => compra(k));
      }
      el.appendChild(b);
    });
    $('#b-troca').innerHTML = '<span>' + T().trocar + '</span><svg><use href="#i-moeda"/></svg><b>' + R.precoTroca(p) + '</b>'; poe($('#b-comeca'), T().comeca(p.onda));
  }
  function info() {
    const el = $('#info'), t = $('#t-info'), b = $('#b-info'), p = P(); let c = '', h, bt = '', tut = tutor();
    if (arrasto && arrasto.moveu && !g) { c = 'vender' + (arrasto.vende ? ' sobre' : ''); h = T().solte(R.valorVenda(p.grade[arrasto.de])); }
    else if (tut) { c = 'tutor'; h = T().tut[tut]; bt = tut === 'vizinho' ? T().entendi : T().pular; }
    else if (sel >= 0 && p.grade[sel]) { const x = p.grade[sel]; h = '<em>' + T().nomes[x.f][x.n - 1] + ' ' + x.n + '.</em> ' + T().faz[x.f](x.n); bt = T().vender(R.valorVenda(x)); }
    else { const r = R.bonus(p, S.treinos); h = T().resumo(r.poder, r.escudo); }
    el.className = c; if (t.innerHTML !== h) t.innerHTML = h; b.hidden = !bt; b.textContent = bt; b.className = tut ? 'pular' : '';
    document.querySelectorAll('.realce').forEach((e) => e.classList.remove('realce'));
    if (tut === 'compra') $('#loja').querySelectorAll('.oferta:not(.caro):not(.foi)').forEach((e) => e.classList.add('realce')); if (tut === 'comeca') $('#b-comeca').classList.add('realce'); if (tut === 'bomba') $('#poderes button').classList.add('realce');
  }
  function tudo(pulo) { cabeca(); grade(pulo); if (!g) loja(); info(); poderes(); }
  function ajusta() {
    const luta = !!g, a = $('#app'); document.body.classList.toggle('luta', luta); $('#poderes').hidden = !luta || fase() < 3; $('#mochila').hidden = fase() < 1; $('#loja').style.visibility = fase() < 2 ? 'hidden' : ''; $('#b-troca').hidden = fase() < 2; $('#acoes').classList.toggle('um', fase() < 2); $('#escudo').hidden = !luta;
    // a mochila ocupa o que sobra; é o mesmo tamanho nas duas telas para nada pular de lugar
    const alt = a.clientHeight, larg = a.clientWidth, baixo = alt < 600, fixo = baixo ? 38 + 42 + 66 + 48 + 68 + 5 * 5 + 18 + 20 + 25 : 42 + 48 + 76 + 54 + 92 + 7 * 5 + 18 + 20 + 25;
    const cs = getComputedStyle(a), pad = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    tamanho = Math.max(34, Math.floor(Math.min((larg - 20 - 18 - 20) / 5, (alt - pad - fixo) / 5, 74))); const largo = Math.floor(Math.min((larg - 20 - 18 - 20) / 5, tamanho * 1.4)); const tres = fase() < 4; $('#mochila').classList.toggle('tres', tres);
    // enquanto não há cadeados aparecem só os 12 bolsos abertos, no mesmo tamanho de mochila
    $('#mochila').style.setProperty('--c', (tres ? Math.floor((tamanho * 5 + 5) / 4) : tamanho) + 'px'); $('#mochila').style.setProperty('--l', (tres ? Math.floor((largo * 5 + 10) / 3) : largo) + 'px'); Arte.mede();
  }

  /* ---------- tutorial ---------- */
  const casa = (f) => P().grade.findIndex((x) => x && x.f === f);
  // um recado por vez, só enquanto ainda faz falta
  function tutor() {
    const p = P(), f = fase();
    if (g) return !S.tocou && f < 2 ? 'toca' : f === 3 && !S.bombou && g.tempo > 6 ? 'bomba' : '';
    if (f === 1) return p.grade.some((x, i) => x && p.grade.some((y, j) => j > i && R.junta(x, y))) ? 'junta' : 'comeca';
    if (f === 2) return S.comprou || !p.loja.some((o) => !o.vendido && o.preco <= p.moedas) ? 'comeca' : 'compra';
    return f >= 4 && !S.viuVizinho && sel < 0 && $('#capa').hidden ? 'vizinho' : '';
  }
  function mao(tempo) {
    const m = $('#mao'), t = tutor(); let de = -1, para = -1;
    if (!arrasto && $('#capa').hidden) {
      if (t === 'junta') { const c = P().grade.map((x, i) => (x && x.f === 'cafe' ? i : -1)).filter((i) => i >= 0); [de, para] = [c[1], c[0]]; }
    }
    if (!(de >= 0 && para >= 0)) { m.hidden = true; return; }
    m.hidden = false; const a = $('#grade').children[de].getBoundingClientRect(), b = $('#grade').children[para].getBoundingClientRect(), k = (tempo % 1.8) / 1.8, u = k < 0.2 ? 0 : k > 0.75 ? 1 : (k - 0.2) / 0.55, q = u * u * (3 - 2 * u);
    m.style.transform = `translate(${a.left + a.width * 0.42 + (b.left - a.left) * q}px,${a.top + a.height * 0.42 + (b.top - a.top) * q}px)`; m.style.opacity = k > 0.9 ? (1 - k) * 10 : 1;
  }

  /* ---------- mochila ---------- */
  function mexe(de, para) {
    const p = P(), a = p.grade[de], b = p.grade[para]; if (a && b && a.f === b.f && a.n === b.n && a.n === R.NMAX) aviso(T().maximo);
    const r = R.move(p, de, para); sel = -1; if (!r) { grade(); info(); return; }
    if (r === 'juntou') { const x = p.grade[para]; Som.toca('junta', x.n); if (navigator.vibrate) navigator.vibrate(18); aviso(T().nomes[x.f][x.n - 1] + ', ' + T().nivel + ' ' + x.n + '!'); } else Som.toca('solta');
    mudou(para);
  }
  function mudou(pulo) { if (g) R.recalcula(g); else guarda(); tudo(pulo); }
  function vende(i) { const p = P(), x = p.grade[i]; if (!x || g) return; if (p.grade.filter(Boolean).length < 2) { aviso(T().vazia); sel = -1; tudo(); return; } p.moedas += R.valorVenda(x); p.grade[i] = null; sel = -1; Som.toca('compra'); mudou(); }
  function compra(k) { const r = R.compra(P(), k); if (r.erro) { Som.toca('nao'); aviso(r.erro === 'cheia' ? T().cheia : T().semMoedas); return; } Som.toca('compra'); certeza = -1; S.comprou = true; mudou(r.lugar); }
  function abreBolso(i) {
    const p = P(); if (g) return; if (!R.podeAbrir(p, i)) { aviso(T().vizinho); return; }
    const v = R.precoBolso(p); if (p.moedas < v) { Som.toca('nao'); aviso(T().semMoedas); certeza = -1; grade(); return; }
    if (certeza !== i) { certeza = i; Som.toca('pega'); aviso(T().certeza(v)); grade(); return; }
    p.moedas -= v; p.aberto[i] = true; certeza = -1; Som.toca('junta', 2); mudou(i);
  }
  const sobre = (X, Y) => { const e = document.elementFromPoint(X, Y), c = e && e.closest('.bolso'); return c ? +c.dataset.i : e && e.closest('#info') ? -2 : -1; };
  function dedos() {
    const el = $('#grade'), f = $('#fantasma');
    const larga = () => { arrasto = null; f.hidden = true; };
    el.addEventListener('pointerdown', (e) => {
      if (arrasto || (e.button && e.pointerType === 'mouse')) return; const i = sobre(e.clientX, e.clientY); if (i < 0) return;
      arrasto = { id: e.pointerId, de: i, x: e.clientX, y: e.clientY, moveu: false, para: -1, tem: P().aberto[i] && !!P().grade[i] };
      try { el.setPointerCapture(e.pointerId); } catch (x) { /* segue sem captura */ }
    });
    el.addEventListener('pointermove', (e) => {
      const a = arrasto; if (!a || a.id !== e.pointerId || !a.tem) return;
      if (!a.moveu) { if (Math.hypot(e.clientX - a.x, e.clientY - a.y) < 8) return; a.moveu = true; sel = -1; certeza = -1; f.innerHTML = '<img src="' + Arte.src(P().grade[a.de].f) + '" alt="">'; f.hidden = false; Som.toca('pega'); a.muda = true; }
      f.style.transform = `translate(${e.clientX - 35}px,${e.clientY - (e.pointerType === 'mouse' ? 35 : 58)}px)`;
      const o = sobre(e.clientX, e.clientY), para = o >= 0 && P().aberto[o] && o !== a.de ? o : -1, vd = o === -2 && !g;
      if (para !== a.para || vd !== a.vende || a.muda) { a.para = para; a.vende = vd; a.muda = false; grade(); info(); }
    });
    el.addEventListener('pointerup', (e) => {
      const a = arrasto; if (!a || a.id !== e.pointerId) return; larga();
      if (a.moveu) { if (a.vende) vende(a.de); else if (a.para >= 0) mexe(a.de, a.para); else { grade(); info(); } return; }
      const i = a.de; if (Math.hypot(e.clientX - a.x, e.clientY - a.y) > 14) return;
      if (!P().aberto[i]) { sel = -1; abreBolso(i); info(); return; } certeza = -1;
      if (sel >= 0 && sel !== i && (!P().grade[i] || R.junta(P().grade[sel], P().grade[i]))) { mexe(sel, i); return; }
      sel = sel === i || !P().grade[i] ? -1 : i; if (sel >= 0) Som.toca('pega'); grade(); info();
    });
    // toque cancelado pelo celular (ligação, gesto): nada é movido nem vendido
    const cancela = (e) => { if (arrasto && arrasto.id === e.pointerId) { larga(); grade(); info(); } };
    el.addEventListener('pointercancel', cancela); el.addEventListener('lostpointercapture', cancela);
  }

  /* ---------- onda ---------- */
  const COR = { papel: '#fffdf4', sino: '#ffc531', pasta: '#4f7bd0', envelope: '#f0b873', carimbo: '#e0364d', dragao: '#36b37a' };
  function faixa(t, s) { const f = $('#faixa'); f.hidden = true; void f.offsetWidth; f.textContent = t; if (s) { const m = document.createElement('small'); m.textContent = s; f.appendChild(m); } f.hidden = false; faixaT = 2.6; }
  const pulou = {};
  // a arma que atira dá um pulinho na mochila: é o que liga a mochila à luta
  function pulinho(i) { const t = performance.now(), e = $('#grade').children[i]; if (i === undefined || !e || t - (pulou[i] || 0) < 220) return; pulou[i] = t; const m = e.querySelector('img'); if (m && m.animate) m.animate([{ transform: 'translateY(-16%) scale(1.22)' }, { transform: 'none' }], { duration: 200, easing: 'ease-out' }); }
  function evento(k, d, i) {
    pulinho(i);
    if (k === 'dano') { if (d.fator === 0.5) Arte.numero(d.b.x, d.b.y - d.b.d.r, d.d, '#a9b6d6'); else Arte.numero(d.b.x, d.b.y - d.b.d.r, d.d, d.fator === 2 ? '#7fe0ff' : d.crit ? '#ffc531' : '#fff', d.crit || d.fator === 2); Som.toca('bate'); }
    else if (k === 'morreu') { Arte.fagulha(d.x, d.y, COR[d.tipo], d.d.chefe ? 60 : 12, d.d.chefe ? 1.8 : 1); Arte.numero(d.x, d.y, '+' + d.d.ouro, '#ffc531', true); Som.toca('morre'); if (d.d.chefe) { Arte.treme(0.6); Som.toca('bomba'); } }
    else if (k === 'tiro') { Arte.ataca(); Som.toca('tiro'); } else if (k === 'raio') { Arte.raio(d.x, d.y, d.crit); Som.toca('raio'); } else if (k === 'onda') { Arte.anel('#4ce08a'); Som.toca('onda'); }
    else if (k === 'bateu') { passou[d.b.tipo] = (passou[d.b.tipo] || 0) + d.b.d.bate; Arte.fagulha(d.b.x, R.LINHA, d.barrou ? '#6fe59b' : '#ff4f64', 16); if (!d.barrou) { Arte.treme(0.35); Arte.numero(d.b.x, R.LINHA - 12, '-' + d.b.d.bate, '#ff8a96', true); Som.toca('dano'); if (navigator.vibrate) navigator.vibrate(40); } }
    else if (k === 'carregou') { Som.toca('pronto'); if (!S.vistos.includes(k)) { S.vistos.push(k); aviso(d === 'gelo' ? T().carregouM(T()[d]) : T().carregou(T()[d])); } }
    else if (k === 'chefe') { Som.toca('chefe'); faixa(...T().chega[d]); Arte.treme(0.3); }
    else if (k === 'venceu') setTimeout(venceu, 650); else if (k === 'perdeu') setTimeout(perdeu, 550);
  }
  function comeca() {
    if (g || !$('#capa').hidden) return; const p = P(); if (!p.grade.some(Boolean)) { aviso(T().vazia); return; }
    sel = certeza = -1; guarda(); passou = {}; Arte.limpa();
    g = R.novaBatalha(p, S.treinos, evento); g.acabou = false; sobra = 0; pausado = false; Som.luta(true); ajusta(); tudo();
    const novo = ['sino', 'pasta', 'envelope'].find((k) => g.lista.includes(k) && !S.vistos.includes(k)); if (novo) { S.vistos.push(novo); faixa(...T().chega[novo]); } else if (fase() >= 1) faixa(T().onda + ' ' + p.onda);
  }
  function encerra() { g = null; Som.luta(false); $('#faixa').hidden = true; Arte.limpa(); arrasto = null; $('#fantasma').hidden = true; sel = -1; }
  function venceu() {
    if (!g || g.acabou || g.fim !== 'venceu') return; const p = P(), o = p.onda, ouro = R.premioOnda(o), gem = R.gemasOnda(o);
    p.moedas += ouro; S.gemas += gem; S.melhor = Math.max(S.melhor, o); p.ganho = { ouro: ouro + g.ganhou, gem }; const nov = S.fase < 5 && o === S.fase + 1 ? o : 0; if (nov) { S.fase = nov; if (nov === 1) p.grade[p.grade[8] ? 7 : 8] = R.item('cafe'); if (nov === 2) R.guarda(p, R.item('chinelo')); if (nov === 3) p.carga.bomba = R.PODERES.bomba; if (nov === 4) p.carga.gelo = R.PODERES.gelo; if (nov === 5) p.carga.barreira = R.PODERES.barreira; }
    p.nov = nov; p.premios = R.sorteiaPremios(p); encerra(); guarda(); Som.toca('vence'); ajusta(); tudo(); telaPremio();
  }
  function telaPremio() {
    const p = P(), o = p.onda, fim = o === R.ULTIMA, n = p.ganho || { ouro: 0, gem: 0 };
    if (p.nov) { telaNovidade(p, o, n); return; }
    quadro(`<h2>${fim ? T().fimT : T().venceu(o)}</h2>${fim ? '<p>' + T().fimP + '</p>' : ''}<div class="ganhos"><span><svg><use href="#i-moeda"/></svg>+${n.ouro}</span><span><svg><use href="#i-gema"/></svg>+${n.gem}</span></div>${fim ? '' : '<p>' + T().escolha + '</p>'}` + p.premios.map((x, i) => {
      const t = x.t === 'item' ? T().p.item(T().nomes[x.f][x.n - 1], x.n) : T().p[x.t](x.q), im = x.t === 'item' ? `<img src="${Arte.src(x.f)}" alt="">` : `<svg style="color:${x.t === 'reforco' ? '#4ce08a' : '#ff8a3d'}"><use href="#i-${{ moedas: 'moeda', reforco: 'barreira', poderes: 'bomba', bolso: 'bolso' }[x.t]}"/></svg>`;
      return `<button class="premio" type="button" data-k="${i}">${im}<span><b>${t[0]}</b>${t[1]}</span></button>`;
    }).join(''));
    // meio segundo de trava: quem estava tocando na arena não escolhe sem querer
    const abriu = performance.now();
    document.querySelectorAll('.premio').forEach((b) => { b.onclick = () => { if (performance.now() - abriu < 500 || !p.premios) return; const i = R.aplicaPremio(p, p.premios[+b.dataset.k]); proxima(i); }; });
  }
  function proxima(i) { const p = P(); p.premios = null; p.nov = 0; p.onda++; p.extra = p.onda > R.ULTIMA; p.trocas = 0; p.loja = R.sorteiaLoja(p); fecha(); Som.toca('junta', 3); guarda(); ajusta(); tudo(i); }
  const FIG = { 1: '<img src="img/coffee.png" alt="">', 2: '<img src="img/slipper.png" alt="">', 3: '<svg style="color:#ff8a3d"><use href="#i-bomba"/></svg>', 4: '<svg style="color:#6fd6ff"><use href="#i-gelo"/></svg>', 5: '<svg style="color:#5fe39a"><use href="#i-barreira"/></svg>' };
  // nas primeiras ondas não há escolha: chega uma novidade só, explicada
  function telaNovidade(p, o, n) {
    const x = T().nov[p.nov];
    quadro(`<h2>${T().venceu(o)}</h2>${p.nov > 1 ? `<div class="ganhos"><span><svg><use href="#i-moeda"/></svg>+${n.ouro}</span></div>` : ''}<div class="novo">${FIG[p.nov]}<b>${x[0]}</b></div><p>${x[1]}</p><button class="grande" id="q-segue" type="button">${T().vamos}</button>`);
    const abriu = performance.now(); $('#q-segue').onclick = () => { if (performance.now() - abriu > 500) proxima(); };
  }
  function historia() {
    const x = T().historia; quadro(`<h2>${x[0]}</h2><div class="cena"><img src="img/caramelo.png" alt=""><canvas id="q-cena" width="420" height="200"></canvas></div><p>${x[1]}</p><p><b>${x[2]}</b></p><button class="grande" id="q-segue" type="button">${x[3]}</button>`);
    Arte.fila($('#q-cena')); $('#q-segue').onclick = () => { fecha(); comeca(); };
  }
  function perdeu() {
    if (!g || g.acabou || g.fim !== 'perdeu') return; const p = P(), falta = g.lista.length - g.nasceu + g.bichos.length, pior = Object.keys(passou).sort((a, b) => passou[b] - passou[a])[0] || 'papel'; Som.toca('perde');
    const vale = p.chance && fase() >= 3; let h = `<h2>${p.extra && !vale ? T().fimExtra : T().perdeu}</h2><p>${T().perto(falta)} ${T().dica[pior]}</p>`; const extra = p.extra;
    if (vale) h += `<button class="grande" id="q-chance" type="button">${T().chance}</button><p>${T().chanceD}</p>`;
    h += extra ? `<p>${T().chegou(p.onda, Math.max(S.melhor, p.onda - 1))}</p><button class="${vale ? 'outro' : 'grande'}" id="q-novo" type="button">${T().novo}</button>` : `<button class="outro" id="q-denovo" type="button">${T().denovo}</button><p>${T().mantem}</p>`;
    quadro(h);
    if (vale) $('#q-chance').onclick = () => { fecha(); R.segundaChance(g); Arte.treme(0.5); Arte.anel('#ffc531'); Som.toca('bomba'); ultimo = 0; };
    if (extra) $('#q-novo').onclick = nova; else $('#q-denovo').onclick = () => { fecha(); encerra(); p.loja = R.sorteiaLoja(p); p.trocas = 0; guarda(); ajusta(); tudo(); if (fase() < 1) comeca(); };
    g.acabouTela = true;
  }
  function nova() { fecha(); encerra(); S.p = R.novaPartida(S.treinos, fase() < 1); guarda(); ajusta(); tudo(); }

  /* ---------- quadros ---------- */
  function quadro(h) { $('#quadro').innerHTML = h; $('#capa').hidden = false; $('#capa').scrollTop = 0; $('#mao').hidden = true; }
  function fecha() { $('#capa').hidden = true; $('#quadro').innerHTML = ''; pausado = false; ultimo = 0; }
  const livre = () => $('#capa').hidden && !(g && g.fim);
  function pausa() {
    if (!livre() && !pausado) return; pausado = true;
    if (arrasto) { arrasto = null; $('#fantasma').hidden = true; grade(); }
    quadro(`<h2>${T().pausa}</h2><button class="grande" id="q-vai" type="button">${T().continuar}</button><div class="linha"><button class="outro" id="q-som" type="button">${T().som}: ${S.som ? T().sim : T().nao}</button><button class="outro" id="q-mus" type="button">${T().musica}: ${S.musica ? T().simF : T().naoF}</button><button class="outro" id="q-ajuda" type="button">${T().ajuda}</button><button class="outro" id="q-lang" type="button">${T().idioma}</button></div><button class="outro" id="q-novo" type="button">${T().novo}</button><a class="outro" href="../">${T().outros}</a><p>${T().recorde(S.melhor)}</p>`);
    $('#q-vai').onclick = fecha; const liga = (k) => () => { S[k] = !S[k]; Som.opcoes(S.som, S.musica); Som.acorda(); salvaOp(); pausa(); }; $('#q-som').onclick = liga('som'); $('#q-mus').onclick = liga('musica');
    $('#q-lang').onclick = () => { S.lang = S.lang === 'pt' ? 'en' : 'pt'; document.documentElement.lang = S.lang === 'pt' ? 'pt-BR' : 'en'; salvaOp(); tudo(); pausa(); };
    $('#q-ajuda').onclick = () => { const ic = ['coffee', 'coffee', 'badge', 'gem', 'slipper'].map((k) => `<img src="img/${k}.png" alt="">`).concat('<svg style="color:#ff8a3d"><use href="#i-bomba"/></svg>'); quadro(`<h2>${T().ajuda}</h2><div class="como">${T().como.map((t, i) => ic[i] + '<span>' + t + '</span>').join('')}</div><button class="grande" id="q-vai" type="button">${T().fechar}</button>`); $('#q-vai').onclick = pausa; };
    let certo = false; $('#q-novo').onclick = (e) => { if (!certo) { certo = true; e.target.textContent = T().novoCert; e.target.style.background = '#8f1024'; return; } nova(); };
  }
  // durante a onda guarda só as opções; a partida salva é a de antes da onda começar
  function salvaOp() { if (!g) { guarda(); return; } try { const d = JSON.parse(localStorage.getItem(CH) || '{}'); for (const k of ['som', 'musica', 'lang', 'vel', 'vistos', 'tocou', 'bombou', 'fase']) d[k] = S[k]; localStorage.setItem(CH, JSON.stringify(d)); } catch (e) { /* nada */ } }
  function treino() {
    if (!livre() && !$('.treino')) return; if (g) pausado = true;
    quadro(`<h2>${T().treino}</h2><div class="ganhos"><span><svg><use href="#i-gema"/></svg>${S.gemas}</span></div>` + Object.keys(R.TREINOS).map((k) => { const n = S.treinos[k], v = R.TREINOS[k][n]; return `<div class="treino"><b>${T().tr[k][0]}</b><div>${T().tr[k][1]}<div class="pts">${[0, 1, 2, 3, 4].map((i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</div></div><button type="button" data-k="${k}" ${v === undefined || S.gemas < v || g ? 'disabled' : ''}>${v === undefined ? T().cheio : v + '<svg><use href="#i-gema"/></svg>'}</button></div>`; }).join('') + `<p>${T().treinoP}</p><button class="grande" id="q-vai" type="button">${T().fechar}</button>`);
    $('#q-vai').onclick = fecha; document.querySelectorAll('.treino button').forEach((b) => { b.onclick = () => { const k = b.dataset.k, v = R.TREINOS[k][S.treinos[k]]; if (S.gemas < v) return; S.gemas -= v; S.treinos[k]++; Som.toca('junta', 3); guarda(); tudo(); treino(); }; });
  }

  /* ---------- laço ---------- */
  function hud() {
    const v = Math.max(0, g.vida / g.max); $('#vida').style.transform = 'scaleX(' + v + ')'; $('.barra').classList.toggle('pouco', v < 0.35); poe($('#n-vida'), Math.ceil(g.vida) + ' / ' + g.max); poe($('#n-faltam'), T().faltam(g.lista.length - g.nasceu + g.bichos.length)); poe($('#n-moedas'), P().moedas); poderes();
  }
  function quadroTempo(ms) {
    requestAnimationFrame(quadroTempo); const t = ms / 1000, dt = ultimo ? Math.min(0.1, t - ultimo) : 0; ultimo = t;
    if (medir) { medir = false; ajusta(); }
    if (g) {
      if (!pausado && !g.fim) { sobra += dt * S.vel; let n = 0; while (sobra >= 1 / 60 && n++ < 14) { R.passo(g, 1 / 60); sobra -= 1 / 60; } if (n >= 14) sobra = 0; }
      if (faixaT > 0 && !pausado && (faixaT -= dt) <= 0) $('#faixa').hidden = true; if (S.fase === 3 && !S.bombou && g.tempo > 6 && !g.dica) { g.dica = true; info(); } hud(); Arte.luta(g, pausado ? 0 : dt, pausado ? 0 : t);
    } else Arte.espera(lista(), dt, t);
    mao(t);
  }
  let lc = [0, null]; const lista = () => { if (lc[0] !== P().onda) lc = [P().onda, R.listaDaOnda(P().onda)]; return lc[1]; };

  /* ---------- começo ---------- */
  abre(); document.documentElement.lang = S.lang === 'pt' ? 'pt-BR' : 'en'; Som.opcoes(S.som, S.musica); Arte.liga($('#tela')); dedos(); ajusta(); tudo(); if (P().premios) telaPremio(); else if (fase() < 1) historia();
  aperta($('#b-comeca'), comeca); $('#b-pausa').onclick = pausa; $('#b-treino').onclick = treino; $('#b-vel').onclick = () => { S.vel = S.vel === 1 ? 2 : 1; salvaOp(); cabeca(); };
  aperta($('#b-troca'), () => { const p = P(), v = R.precoTroca(p); if (p.moedas < v) { Som.toca('nao'); aviso(T().semMoedas); return; } p.moedas -= v; p.trocas++; p.loja = R.sorteiaLoja(p); Som.toca('pega'); mudou(); });
  $('#b-info').onclick = () => { if (tutor() === 'vizinho') { S.viuVizinho = true; guarda(); info(); } else if (tutor()) { S.fase = Math.max(S.fase, 5); if (g) salvaOp(); ajusta(); if (!g) guarda(); tudo(); } else vende(sel); };
  document.querySelectorAll('#poderes button').forEach((b) => b.addEventListener('pointerdown', (e) => { e.preventDefault(); if (!g || pausado || g.fim) return; const k = b.dataset.p; if (!R.usaPoder(g, k)) { aviso(T().soLuta); return; } Som.toca(k); if (k === 'bomba') { if (!S.bombou) { S.bombou = true; info(); } Arte.treme(0.6); Arte.fagulha(180, 100, '#ff8a3d', 50, 2.2); } if (k === 'barreira') Arte.anel('#6fe59b'); poderes(); }));
  $('#tela').addEventListener('pointerdown', (e) => { if (!g || pausado || g.fim) return; const r = $('#tela').getBoundingClientRect(), X = e.clientX - r.left, Y = e.clientY - r.top; if (g.apito > 0) return; Arte.toque(X, Y); Som.toca('apito'); R.apita(g, ...Arte.mundo(X, Y)); if (!S.tocou && ++toques > 5) { S.tocou = true; info(); } });
  for (const k of ['pointerdown', 'pointerup', 'touchend', 'click']) window.addEventListener(k, Som.acorda, { passive: true });
  // o Safari ignora o "sem zoom" da página: segura a pinça e o duplo toque aqui
  for (const k of ['gesturestart', 'gesturechange', 'dblclick', 'contextmenu']) document.addEventListener(k, (e) => e.preventDefault(), { passive: false });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { Som.dorme(); if (g && livre()) pausa(); } else { ultimo = 0; Som.acorda(); } });
  window.addEventListener('resize', () => { medir = true; }); window.addEventListener('pageshow', () => { medir = true; });
  if (window.ResizeObserver) new ResizeObserver(() => { medir = true; }).observe($('#arena'));
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
  window.__pack = { S: () => S, g: () => g, tudo };
  requestAnimationFrame(quadroTempo);
})();
