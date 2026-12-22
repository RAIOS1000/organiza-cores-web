// Telas, controles, som e progresso.
(function () {
'use strict';
var app = document.getElementById('app'), voz = document.getElementById('fala'), CH = 'universo-defeito-v1';
var S = { f: {}, d: [], rec: 0, som: 1, viu: 0, cargo: 0 };
try { var g0 = JSON.parse(localStorage.getItem(CH)); if (g0 && g0.f) S = Object.assign(S, g0); } catch (e) {}
var salva = function () { try { localStorage.setItem(CH, JSON.stringify(S)); } catch (e) {} };
var calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
var est = function (id, i) { return S.f[id + i] || 0; };
var total = function () { return Object.keys(S.f).reduce(function (a, k) { return a + S.f[k]; }, 0); }, feitos = function () { return Object.keys(S.f).length; };
var CARGOS = [[0, 'Estagiário do Universo'], [12, 'Assistente das Leis'], [30, 'Técnico em Realidade'], [55, 'Engenheiro do Cosmos'], [80, 'Diretor do Universo']];
var nivel = function () { var n = total(), i = CARGOS.length - 1; while (CARGOS[i][0] > n) i--; return i; };
var ABRE = 4; // chamados resolvidos para liberar o Plantão

/* som, feito na hora */
var ac, saida;
function liga() { if (!S.som) return; try { if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); saida = ac.createGain(); saida.gain.value = .5; saida.connect(ac.destination); } if (ac.state !== 'running') ac.resume(); } catch (e) {} }
function nota(f, q, d, tipo, v, f2) { if (!S.som || !ac) return; var t = ac.currentTime + q, o = ac.createOscillator(), g = ac.createGain(); o.type = tipo || 'triangle'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v || .3, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(saida); o.start(t); o.stop(t + d + .02); }
var som = {
  clique: function () { nota(880, 0, .04, 'square', .07); }, ligar: function () { nota(90, 0, .5, 'sawtooth', .16, 260); nota(180, .05, .5, 'triangle', .2, 520); },
  certo: function () { [523, 659, 784, 1047].forEach(function (f, i) { nota(f, i * .085, .3, 'triangle', .3); }); nota(262, .34, .5, 'sine', .3); }, erro: function () { nota(300, 0, .22, 'triangle', .28, 220); nota(230, .18, .4, 'triangle', .28, 120); },
  novo: function () { [784, 988, 1319].forEach(function (f, i) { nota(f, .1 + i * .07, .16, 'square', .1); }); }, fone: function () { for (var i = 0; i < 6; i++) { nota(i % 2 ? 1150 : 920, i * .055, .06, 'square', .06); } }, carimbo: function () { nota(120, 0, .12, 'square', .3, 50); }, fim: function () { [440, 370, 311, 220].forEach(function (f, i) { nota(f, i * .18, .34, 'sawtooth', .14); }); }
};
document.addEventListener('visibilitychange', function () { if (ac) document.hidden ? ac.suspend() : S.som && ac.resume(); ant = 0; });
document.addEventListener('pointerdown', liga, { passive: true }); document.addEventListener('keydown', liga);

var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
var estr = function (n) { return '<span class="estr" role="img" aria-label="' + n + ' de 3 estrelas">' + [1, 2, 3].map(function (i) { return '<svg class="' + (i <= n ? 'on' : '') + '"><use href="#estrela"/></svg>'; }).join('') + '</span>'; };
var chefe = function (t) { return '<div class="chefe"><svg aria-hidden="true"><use href="#constante"/></svg><p class="balao">' + t + '</p></div>'; };
var bSom = function () { return '<button class="tecla quad" data-a="som" aria-label="Som" aria-pressed="' + !!S.som + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.500v5h3.500L12 19V5L7.500 9.500z" fill="currentColor"/>' + (S.som ? '<path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>' : '<path d="M16 9.500l5 5M21 9.500l-5 5"/>') + '</svg></button>'; };
var VOLTA = '<button class="tecla quad" data-a="inicio" aria-label="Voltar para a Central"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M14.500 5l-7 7 7 7"/></svg></button>';
function tela(h, largo) { J = null; cancelAnimationFrame(raf); app.className = largo ? 'largo' : ''; app.innerHTML = h; scrollTo(0, 0); var tt = $('h1,.barra h2'); if (tt && foi) { tt.tabIndex = -1; tt.focus({ preventScroll: true }); } foi = 1; }
var foi = 0;

/* ---- início ---- */
function abertura() {
  tela('<main class="centro abre"><h1>Universo com Defeito</h1><div class="visor"><canvas role="img" aria-label="A vovó corre com um garfo atrás da família"></canvas></div>' + chefe('Aqui é a Dona Constante, chefe da Central que mantém as leis do Universo funcionando. Hoje quebrou tudo: a gravidade, as vírgulas, até a Lua.') + '<p class="balao" style="flex:none;border-radius:14px">Ajuste a máquina, ligue e veja o que acontece. Errar também conta: desastre bom vai para o álbum.</p><button class="tecla forte" data-a="chamado" data-d="grav" data-i="0">Atender o primeiro chamado</button></main>', 0);
  var d = M.dep('escrita'), p = d.cham[0], R = d.sim(p, { v: 0 }); vitrine($('canvas'), function (x, w, h) { Cena(x, w, h, 'escrita', p, R, { v: 0 }, 9, relogio); });
}
function vitrine(cv, f) { var x = cv.getContext('2d'), a0 = 0; (function v(a) { if (!cv.isConnected) return; requestAnimationFrame(v); if (a && a0 && !calmo) relogio += Math.min(.05, (a - a0) / 1000); a0 = a; var w = Math.round(cv.clientWidth * Math.min(3, devicePixelRatio || 1)); if (w && cv.width !== w) { cv.width = w; cv.height = Math.round(w * 260 / 360); } f(x, cv.width, cv.height); })(); }
function proximo() { for (var i = 0; i < 3; i++) for (var j = 0; j < M.D.length; j++) if (!est(M.D[j].id, i)) return [M.D[j].id, i]; return null; }
function inicio() {
  if (!S.viu) return abertura();
  var n = feitos(), px = proximo(), nv = nivel(), sobe = nv > S.cargo, msg;
  if (sobe) { S.cargo = nv; salva(); msg = 'Promoção! Seu novo cargo é ' + CARGOS[nv][1] + '. O café continua por minha conta.'; }
  else if (!px) msg = total() < 90 ? 'Todos os chamados resolvidos! Agora quero ver três estrelas em cada lâmpada.' : 'Universo em perfeito estado. Vou tirar férias e deixar a chave com você.';
  else if (n === ABRE) msg = 'Você já pode fazer o Plantão: chamados sem parar até o caos vencer.';
  else msg = ['Tem dez setores quebrados. Comece por qualquer lâmpada vermelha.', 'Acertar de primeira, sem dica, vale três estrelas. Pense antes de ligar!', 'Já viu o álbum? Os desastres guardam curiosidades de verdade.', 'Depois do conserto, pode voltar e bagunçar à vontade.', 'Errou? Leia o que aconteceu. A resposta está no desastre.'][n % 5];
  tela('<header class="topo"><h1>Universo com Defeito</h1>' + bSom() + '</header><main>' + chefe(msg) +
    '<p class="cargo"><b>' + CARGOS[nv][1] + '</b><svg aria-hidden="true"><use href="#estrela"/></svg><span>' + total() + ' de 90</span></p><section class="mesa" aria-label="Setores">' +
    M.D.map(function (d) { return '<div class="linha"><div><h2>' + d.nome + '</h2><p>' + d.mat + '</p></div>' + [0, 1, 2].map(function (i) { var e = est(d.id, i), ab = i === 0 || est(d.id, i - 1) || e, vez = px && px[0] === d.id && px[1] === i; return '<button class="lamp ' + (e ? 'feita' : ab ? 'aberta' : '') + (vez ? ' vez' : '') + '" data-a="chamado" data-d="' + d.id + '" data-i="' + i + '"' + (ab ? '' : ' disabled') + ' aria-label="' + d.nome + ', chamado ' + (i + 1) + (e ? ', resolvido com ' + e + (e > 1 ? ' estrelas' : ' estrela') : ab ? ', aberto' : ', trancado') + '"><i>' + (ab ? i + 1 : '<svg><use href="#cadeado"/></svg>') + '</i>' + (e ? '<span class="est">' + Array(e + 1).join('<svg><use href="#estrela"/></svg>') + '</span>' : '') + '</button>'; }).join('') + '</div>'; }).join('') +
    '</section><div class="pe"><button class="tecla forte larga" data-a="plantao"' + (n < ABRE ? ' disabled' : '') + '><span>Plantão sem fim<small>' + (n < ABRE ? 'Abre com ' + ABRE + ' chamados resolvidos' : S.rec ? 'Recorde: ' + S.rec : 'Segure o caos o máximo que puder') + '</small></span></button><button class="tecla" data-a="album"><span>Álbum de desastres<small>' + S.d.length + ' de ' + Object.keys(M.DES).length + '</small></span></button><button class="tecla" data-a="adultos"><span>Para adultos<small>O que ele ensina</small></span></button></div></main>');
}

/* ---- chamado ---- */
var J = null, raf, ant = 0, relogio = 0;
function idx(ctrl, val) { for (var i = 0; i < ctrl.ops.length; i++) if (ctrl.ops[i].v === val) return i; return 0; }
function abre(id, i, noite) {
  var d = M.dep(id), p = noite ? d.gen(Math.random) : d.cham[i], ct = d.ctrl(p), L = {}; ct.forEach(function (c) { L[c.k] = p.ini[c.k]; });
  tela('<main class="jogo">' + '<div class="barra">' + VOLTA + '<h2>' + d.nome + (noite ? '' : ', chamado ' + (i + 1)) + '</h2>' + bSom() + '</div>' + (noite ? '<div class="caos"><span>Caos</span><div role="img" aria-label="Medidor de caos"><i></i></div><output></output></div>' : '') +
    '<div class="visor"><canvas role="img" aria-label="Janela para o mundo"></canvas></div><div class="papel"></div><div class="painel"></div></main>', 1);
  J = { d: d, i: i, p: p, ct: ct, L: L, R: d.sim(p, p.ini), t: 99, n: 0, noite: noite || null, fase: 'pensa', papel: 'pedido', livre: performance.now() + 450, cv: $('canvas') };
  J.R.des0 = J.R.des; J.cx = J.cv.getContext('2d'); pedido(); painel(); som.fone(); ant = 0; roda(performance.now());
}
// o segundo botão depende do que o papel mostra
function segundo() { if (J.ganhou && !J.noite) return '<button class="tecla outro" data-a="segue">Sair</button>'; return J.papel === 'pedido' ? '<button class="tecla outro" data-a="dica">Dica</button>' : '<button class="tecla outro" data-a="pedido">Pedido</button>'; }
function papel(n) { J.papel = n; var b = $('.outro'); if (b) b.outerHTML = segundo(); }
function pedido() { voz.textContent = J.p.quem + ': ' + J.p.fala; papel('pedido'); var e = $('.papel'); e.className = 'papel'; e.innerHTML = '<b>' + esc(J.p.quem) + '</b><p>' + esc(J.p.fala) + '</p>'; }
function painel() {
  $('.jogo').classList.toggle('dois', J.ct.length === 2);
  var h = J.d.id === 'luz' ? '<div class="ctl"><p class="nm">Toque para mudar cada luz</p><div class="lamps">' + J.ct.map(function (c, z) { var o = c.ops[idx(c, J.L[c.k])]; return '<button class="foco" data-a="foco" data-z="' + z + '" style="--cor:' + c.cor + ';--n:' + o.v + '%" aria-label="' + c.nome + ': ' + o.t + '"><i></i><span>' + c.nome.slice(4)[0].toUpperCase() + c.nome.slice(5) + '</span><span>' + o.t + '</span></button>'; }).join('') + '</div></div>' : J.ct.map(function (c, z) {
    if (c.tipo === 'virgula') return '<div class="ctl"><p class="nm">' + c.nome + '</p><div class="frase">' + c.partes.map(function (w, i) { return '<span>' + w + '</span>' + (i < c.partes.length - 1 ? '<button class="vao" data-a="virg" data-v="' + (i + 1) + '" aria-pressed="' + (J.L.v === i + 1) + '" aria-label="Vírgula depois de ' + w + '"><i>' + (J.L.v === i + 1 ? ',' : '') + '</i></button>' : ''); }).join('') + '</div></div>';
    if (c.tipo === 'palavra') return '<div class="ctl"><div class="frase"><span>' + c.frase[0] + '</span><span class="lacuna">' + J.L.w + '</span><span>' + c.frase[1] + '</span></div><div class="palavras">' + c.ops.map(function (o) { return '<button class="tecla" data-a="pal" data-v="' + o.v + '" aria-pressed="' + (J.L.w === o.v) + '">' + o.t + '</button>'; }).join('') + '</div></div>';
    var i = idx(c, J.L[c.k]); return '<div class="ctl"><div class="nm"><label for="c' + z + '">' + c.nome + '</label><output for="c' + z + '">' + c.ops[i].t + '</output></div><div class="trilho"><button class="tecla quad" data-a="passo" data-z="' + z + '" data-s="-1" aria-label="Diminuir ' + c.nome + '">−</button><input type="range" id="c' + z + '" data-z="' + z + '" min="0" max="' + (c.ops.length - 1) + '" step="1" value="' + i + '" aria-valuetext="' + c.ops[i].t + '"' + (c.cor ? ' style="--cor:' + c.cor + '"' : '') + '><button class="tecla quad" data-a="passo" data-z="' + z + '" data-s="1" aria-label="Aumentar ' + c.nome + '">+</button></div></div>';
  }).join('');
  $('.painel').innerHTML = h + '<div class="acao"><button class="ligar" data-a="ligar">Ligar</button>' + segundo() + '</div>';
}
function mexe(z, i) {
  var c = J.ct[z], m = c.ops.length; if (J.fase === 'roda') return; i = c.volta ? (i + m) % m : Math.max(0, Math.min(m - 1, i)); if (J.L[c.k] === c.ops[i].v) return;
  J.L[c.k] = c.ops[i].v; som.clique(); var r = $('#c' + z); r.value = i; r.setAttribute('aria-valuetext', c.ops[i].t); $('output[for=c' + z + ']').textContent = c.ops[i].t;
}
function trava(sim) { $$('.painel button,.painel input').forEach(function (b) { b.disabled = sim; }); }
function ligar() {
  if (!J || J.fase === 'roda') return; J.R = J.d.sim(J.p, J.L); J.t = 0; J.fase = 'roda'; if (!J.ganhou) J.n++; trava(true); som.ligar(); if (navigator.vibrate) try { navigator.vibrate(20); } catch (e) {}
  var e = $('.papel'); e.className = 'papel'; e.innerHTML = '<b>Ligando a máquina</b><p>Olhe a janela!</p>'; $$('.selo,.visor .novo').forEach(function (s) { s.remove(); });
}
function mostraDes(k) { if (!k || S.d.indexOf(k) > -1) return ''; S.d.push(k); salva(); som.novo(); var n = document.createElement('p'); n.className = 'novo'; n.textContent = 'Novo no álbum: ' + M.DES[k][0]; $('.visor').append(n); setTimeout(function () { n.classList.add('sai'); }, 2400); return ''; }
function fimRoda() {
  var R = J.R, e = $('.papel'), pri = !J.ganhou, st, h; J.fase = 'pensa'; J.livre = performance.now() + 450; J.foco = 1; trava(false); voz.textContent = R.txt + (R.ok ? ' ' + J.p.lei : '');
  if (R.ok) {
    som.certo(); setTimeout(som.carimbo, 380); var s = document.createElement('div'); s.className = 'selo'; s.textContent = 'Consertado!'; $('.visor').append(s); setTimeout(function () { s.classList.add('sai'); }, 1300);
    st = J.n === 1 && !J.dica ? 3 : J.n <= 2 ? 2 : 1; e.className = 'papel certo';
    if (J.noite) { h = ''; if (pri) { J.ganhou = 1; J.noite.n++; J.noite.pts += st * 100; J.noite.caos = Math.max(0, J.noite.caos - [0, 14, 22, 32][st]); if (st === 3) J.noite.seg++; else J.noite.seg = 0; if (J.noite.seg > 1) { J.noite.pts += 50 * Math.min(6, J.noite.seg - 1); h = ' <b>' + J.noite.seg + ' seguidos de primeira!</b>'; } } if (J.noite.pts > S.rec) { S.rec = J.noite.pts; J.noite.novo = 1; salva(); } e.innerHTML = '<p>' + esc(R.txt) + h + '</p><p>' + esc(J.p.lei) + '</p>'; $('.painel').innerHTML = '<div class="acao"><button class="ligar" data-a="seguinte">Próximo chamado</button></div>'; }
    else {
      if (pri) { J.ganhou = st; var k = J.d.id + J.i; if (st > (S.f[k] || 0)) S.f[k] = st; salva(); }
      e.innerHTML = '<p>' + (pri ? estr(st) + ' ' : '') + esc(R.txt) + '</p><p>' + esc(J.p.lei) + '</p>';
      var falta = Object.keys(M.DES).filter(function (d) { return M.DES[d][1] === J.d.id && S.d.indexOf(d) < 0; }).length, px = proximo(), ac = $('.acao');
      $('.painel').innerHTML = '<div class="acao"><button class="tecla" data-a="brinca">' + (falta ? (falta > 1 ? 'Faltam ' + falta + ' desastres' : 'Falta 1 desastre') : 'Mexer mais') + '</button><button class="ligar" data-a="' + (px ? 'chamado" data-d="' + px[0] + '" data-i="' + px[1] : 'inicio') + '">' + (px ? 'Próximo' : 'Central') + '</button></div>';
    }
  } else {
    som.erro(); e.className = 'papel erro'; mostraDes(R.des); if (R.des && !calmo) { var j = $('.jogo'); j.classList.remove('treme'); void j.offsetWidth; j.classList.add('treme'); }
    e.innerHTML = '<p>' + esc(R.txt) + '</p>'; papel('erro');
    if (J.noite) { J.noite.caos += 12; J.noite.seg = 0; }
  }
}
function roda(a) {
  raf = requestAnimationFrame(roda); if (!J) return; var dt = ant ? Math.min(.05, (a - ant) / 1000) : 0; ant = a; if (!calmo) relogio += dt; J.t += dt;
  var w = Math.round(J.cv.clientWidth * Math.min(3, devicePixelRatio || 1)), h = Math.round(w * 260 / 360); if (w && J.cv.width !== w) { J.cv.width = w; J.cv.height = h; }
  Cena(J.cx, J.cv.width, J.cv.height, J.d.id, J.p, J.R, J.L, J.t, relogio);
  if (J.fase === 'roda' && J.t >= J.R.dur) fimRoda();
  if (J.foco && J.fase === 'pensa') { J.foco = 0; refoco('.ligar'); }
  if (J.noite) { var N = J.noite; if (J.fase === 'pensa' && !J.ganhou) N.caos += dt * Math.min(3.2, .75 + N.n * .06); $('.caos i').style.transform = 'scaleX(' + Math.min(1, N.caos / 100) + ')'; $('.caos output').textContent = N.pts; if (N.caos >= 100 && J.fase === 'pensa' && !J.ganhou) { if (!N.fim) { N.fim = J.papel === 'erro' ? 3.2 : .8; trava(true); } else if ((N.fim -= dt) <= 0) colapso(N); } }
}
/* ---- plantão ---- */
var noite = null;
function plantao() { noite = { caos: 20, pts: 0, n: 0, seg: 0, fila: [] }; seguinte(); }
function seguinte() { if (!noite.fila.length) { var u = noite.ult; noite.fila = M.D.map(function (d) { return d.id; }).sort(function () { return Math.random() - .5; }); if (noite.fila[0] === u) noite.fila.push(noite.fila.shift()); } noite.ult = noite.fila.shift(); abre(noite.ult, 0, noite); }
function colapso(N, saiu) {
  var novo = N.novo, resto = J && !J.ganhou && !saiu ? ' Do último, guarde isto: ' + esc(J.p.lei) : ''; noite = null; if (!saiu) som.fim(); if (novo) setTimeout(som.certo, 900);
  tela('<main class="centro"><h1>' + (saiu ? 'Plantão encerrado' : 'O caos venceu') + '</h1><p class="placar">' + N.pts + '</p>' + chefe((novo ? 'Novo recorde! ' : S.rec ? 'Seu recorde é ' + S.rec + '. ' : '') + 'Você consertou ' + N.n + (N.n === 1 ? ' defeito' : ' defeitos') + (saiu ? '.' : ' antes de o Universo reiniciar.') + resto) + '<button class="tecla forte" data-a="plantao">Novo plantão</button><button class="tecla" data-a="inicio">Voltar para a Central</button></main>');
}
/* ---- álbum ---- */
function album() {
  tela('<div class="barra" style="padding-top:10px">' + VOLTA + '<h2>Álbum de desastres</h2>' + bSom() + '</div><main><p style="padding-top:12px">Cada setor esconde 3 desastres. Erre de propósito e complete os ' + Object.keys(M.DES).length + '.</p><div class="lista">' + Object.keys(M.DES).map(function (k) { var d = M.DES[k]; return S.d.indexOf(k) > -1 ? '<article class="fig"><canvas data-k="' + k + '" width="540" height="390" role="img" aria-label="' + d[0] + '"></canvas><div><b>' + d[0] + '</b>' + d[2] + '</div></article>' : '<article class="fig falta"><div class="vazio">?</div><div><b>' + M.dep(d[1]).nome + '</b>Desastre ainda não visto</div></article>'; }).join('') + '</div></main>');
  $$('canvas[data-k]').forEach(function (cv) { var q = acha(cv.dataset.k); if (q) Cena(cv.getContext('2d'), 540, 390, q[0].id, q[1], q[2], q[3], q[2].dur + (q[2].des === 'chuva' ? 1 : .5), 2.200); });
}
function acha(k) { var d = M.dep(M.DES[k][1]); for (var i = 0; i < 3; i++) { var p = d.cham[i], vs = [{}]; d.ctrl(p).forEach(function (c) { var n = []; vs.forEach(function (v) { c.ops.forEach(function (o) { var x = Object.assign({}, v); x[c.k] = o.v; n.push(x); }); }); vs = n; }); for (var j = 0; j < vs.length; j++) { var R = d.sim(p, vs[j]); if (R.des === k) return [d, p, R, vs[j]]; } } return null; }
function adultos() {
  tela('<div class="barra" style="padding-top:10px">' + VOLTA + '<h2>Para adultos</h2>' + bSom() + '</div><main style="display:grid;gap:12px;padding:14px 0 24px"><p>Indicado para cerca de 9 anos em diante. Não é um jogo de perguntas: a criança prevê, liga a máquina, vê a consequência e corrige.</p><section class="mesa">' + M.D.map(function (d) { return '<div class="linha"><div><h2>' + d.nome + '</h2><p>' + d.mat + ': ' + ENS[d.id] + '</p></div></div>'; }).join('') + '</section><p>Os mundos são simplificados para caber em um jogo. O campo de capivaras, por exemplo, é um modelo, não uma previsão real.</p><p>Sem anúncios, sem compras e sem cadastro. O progresso fica só neste aparelho.</p><button class="tecla" data-a="zerar">Apagar o progresso</button></main>');
}
var ENS = { grav: 'queda, velocidade e ângulo', escala: 'medidas, frações e porcentagem', escrita: 'vírgula, acento e sentido da frase', luz: 'mistura de luz vermelha, verde e azul', agua: 'gelo, fervura, sal e altitude', lua: 'fases, eclipse e marés', alav: 'peso vezes distância', estac: 'inclinação da Terra e estações', bicho: 'cadeia alimentar e equilíbrio', tempo: 'ordem dos fatos e contas com anos' };

app.addEventListener('click', function (e) {
  var b = e.target.closest('[data-a]'); if (!b) { if (J && J.fase === 'roda' && J.t > .5 && e.target.closest('.visor')) J.t = Math.max(J.t, J.R.dur); return; } if (b.disabled || (J && performance.now() < J.livre && b.closest('.painel'))) return; var a = b.dataset.a;
  if (a === 'chamado') { S.viu = 1; salva(); abre(b.dataset.d, +b.dataset.i); }
  else if (a === 'inicio') { som.clique(); if (J && J.noite && J.noite.n) colapso(J.noite, 1); else inicio(); } else if (a === 'plantao') plantao(); else if (a === 'seguinte') seguinte(); else if (a === 'album') { som.clique(); album(); } else if (a === 'adultos') { som.clique(); adultos(); }
  else if (a === 'som') { S.som = S.som ? 0 : 1; salva(); if (S.som) { liga(); som.clique(); } else if (ac) ac.suspend(); b.outerHTML = bSom(); }
  else if (a === 'zerar') { if (b.dataset.c) { S = { f: {}, d: [], rec: 0, som: S.som, viu: 0, cargo: 0 }; salva(); inicio(); } else { b.dataset.c = 1; b.textContent = 'Toque de novo para apagar tudo'; } }
  else if (!J || J.fase === 'roda') return;
  else if (a === 'ligar') ligar(); else if (a === 'passo') mexe(+b.dataset.z, idx(J.ct[b.dataset.z], J.L[J.ct[b.dataset.z].k]) + +b.dataset.s);
  else if (a === 'virg') { var v = +b.dataset.v; J.L.v = J.L.v === v ? 0 : v; som.clique(); painel(); refoco('[data-a=virg][data-v="' + v + '"]'); }
  else if (a === 'foco') { var fz = J.ct[b.dataset.z], fi = (idx(fz, J.L[fz.k]) + 1) % fz.ops.length; J.L[fz.k] = fz.ops[fi].v; som.clique(); painel(); refoco('[data-a=foco][data-z="' + b.dataset.z + '"]'); }
  else if (a === 'pal') { J.L.w = b.dataset.v; som.clique(); painel(); refoco('[data-a=pal][data-v="' + b.dataset.v + '"]'); }
  else if (a === 'dica') { J.dica = 1; var x = $('.papel'); x.className = 'papel'; x.innerHTML = '<b>Dica da Dona Constante</b><p>' + esc(J.p.dica) + '</p>'; som.clique(); voz.textContent = J.p.dica; papel('dica'); }
  else if (a === 'pedido') { pedido(); som.clique(); }
  else if (a === 'brinca') { painel(); var ex = $('.papel'); ex.className = 'papel'; ex.innerHTML = '<b>Agora pode bagunçar</b><p>As estrelas já são suas. Tente valores malucos e procure os desastres deste setor.</p><p>' + esc(J.p.lei) + '</p>'; som.clique(); }
  else if (a === 'segue') { var q = proximo(); if (q) abre(q[0], q[1]); else inicio(); }
});
function refoco(s) { var x = $(s); if (x) x.focus({ preventScroll: true }); }
app.addEventListener('input', function (e) { if (e.target.dataset.z !== undefined && J) mexe(+e.target.dataset.z, +e.target.value); });
app.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.type === 'range') ligar(); });
window.Jogo = { estado: function () { return { S: S, J: J, noite: noite }; }, poe: function (v) { Object.assign(J.L, v); painel(); }, acelera: function () { if (J) { J.t = 99; J.livre = 0; } }, solta: function () { if (J) J.livre = 0; } };
inicio();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(function () {});
})();
