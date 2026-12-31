// Desafios do dia e da semana, Cordel sem fim e o calendário dos dias tocados.
(function (raiz) {
'use strict';
const { S, esc } = Jogo, $ = (i) => document.getElementById(i);
const NIVEIS = [{ nome: 'Moleza', dif: 2, bat: 88 }, { nome: 'No ponto', dif: 5, bat: 104 }, { nome: 'Valente', dif: 8, bat: 120 }], SEMANA = { nome: 'Desafio da semana', dif: 6, bat: 200 };
const MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'], INICIO = '2026-12-01';
const FORMAS = { pandeiro: 'pandeiro', pipa: 'pipa', perna: 'perna de pau', boi: 'boi', sapo: 'sapo', piao: 'pião', boto: 'boto', peteca: 'peteca', prisma: 'prisma', gemeos: 'gêmeos', satelite: 'satélite', dobra: 'dobra' };
const ST = (sim) => `<svg class="st${sim ? ' sim' : ''}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.2 6.6.8-4.9 4.6 1.3 6.7L12 17.5l-5.9 3.3 1.3-6.7L2.5 9.5l6.6-.8z"/></svg>`;
const ico = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`, MANDA = ico('<path d="M12 15V4M8 7.5L12 3.5l4 4M5 12v8h14v-8"/>');
const estrelas = (e) => `<span class="estr" role="img" aria-label="${conta(e)} de 3 estrelas">${[0, 1, 2].map((k) => ST(e >> k & 1)).join('')}</span>`;
const conta = (n) => (n & 1) + (n >> 1 & 1) + (n >> 2 & 1), obj = (o) => (o && typeof o === 'object' && !Array.isArray(o) ? o : {}), num = (v) => Math.max(0, Math.floor(+v) || 0);
function dados() { let D = S.desafios; if (!D || typeof D !== 'object' || Array.isArray(D)) D = S.desafios = {}; D.d = obj(D.d); D.s = obj(D.s); D.inf = obj(D.inf); return D; }

// ---------- datas: sempre as do aparelho ----------
const doisD = (n) => String(n).padStart(2, '0'), chave = (d) => d.getFullYear() + '-' + doisD(d.getMonth() + 1) + '-' + doisD(d.getDate()), data = (k) => { const [a, m, d] = k.split('-').map(Number); return new Date(a, m - 1, d, 12); };
const hoje = () => chave(new Date()), segunda = (k) => { const d = data(k); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return chave(d); }, porExtenso = (k) => { const d = data(k); return (d.getDate() === 1 ? '1º' : d.getDate()) + ' de ' + MES[d.getMonth()]; };

// ---------- as fases, feitas na hora e guardadas enquanto o jogo está aberto ----------
const feitas = new Map(), arma = (f) => { const F = Arte.prepara(Fis.monta(f.objs), f.papel); F.papel = f.papel; return { f, F }; };
function faz(id, sem, n) { if (!feitas.has(id)) { const f = Gera.fase(sem, n.dif, n.bat, { futuro: n.futuro }); if (!f) return null; if (feitas.size > 14) feitas.delete(feitas.keys().next().value); feitas.set(id, arma(f)); } return feitas.get(id); }
const doDia = (k, n) => faz(k + '.' + n, 'dia' + k + '.' + n, { ...NIVEIS[n], futuro: k >= '2027' && (data(k).getDate() + n) % 2 === 0 }), daSemana = (k) => faz('s' + k, 'semana' + k, SEMANA);
const alvo = (r) => (r.s ? ((dados().s[r.k] = obj(dados().s[r.k])), dados().s[r.k]) : ((dados().d[r.k] = obj(dados().d[r.k])), (dados().d[r.k][r.n] = obj(dados().d[r.k][r.n])))); // {m: melhor %, e: estrelas, t: tentativas até passar}
const le = (r) => obj(r.s ? dados().s[r.k] : obj(dados().d[r.k])[r.n]), pega = (r) => (r.s ? daSemana(r.k) : doDia(r.k, r.n)), codigo = (r) => (r.s ? 'semana' + r.k : 'dia' + r.k + '.' + r.n);
const doCodigo = (c) => { const m = /^(dia|semana)(\d{4}-\d\d-\d\d)(?:\.(\d))?$/.exec(c || ''); return m && (m[1] === 'semana' ? { s: 1, k: m[2] } : { k: m[2], n: +m[3] }); };

function joga(r, treino) {
  const p = pega(r); if (!p) return Jogo.avisa('Este folheto rasgou. Tente outro.'); Mus.liga(); Jogo.fecha();
  let foi = false; const vamos = () => { if (foi) return; foi = true; if (Jogo.cena === 'desafios') Jogo.comeca(p.f, { F: p.F, desafio: codigo(r), treino: !!treino, aoSair: () => Jogo.vai('desafios') }); }; Jogo.avisa('Afinando os instrumentos…', 0.9); Promise.resolve(Mus.aquece(p.f.musica)).then(vamos, vamos); setTimeout(vamos, 900);
}
Jogo.on((tipo, d) => {
  const op = d.op || {}, r = doCodigo(op.desafio || d.desafio); if (!r || op.treino || op.brinca || (op.robo && !op.conta)) return;
  if (tipo === 'queda') { const a = alvo(r); if (!(a.m >= 100)) { a.q = num(a.q) + 1; a.m = Math.max(num(a.m), num(d.pct)); Jogo.guarda(); } }
  if (tipo === 'fim') { const a = alvo(r), J = Jogo.J; if (!(a.m >= 100)) a.t = num(a.q) + 1; a.m = 100; a.e = num(a.e) | (J && J.s ? J.s.est & 7 : 0); delete a.q; Jogo.guarda(); }
});
let seguinte = null; Jogo.resumo((d) => { const r = doCodigo(d.desafio); if (!r || d.treino || d.brinca) return ''; const n = r.s ? 0 : NIVEIS.filter((_, i) => num(le({ k: r.k, n: i }).m) >= 100).length, prox = r.s ? -1 : NIVEIS.findIndex((_, i) => !(num(le({ k: r.k, n: i }).m) >= 100)); if (prox >= 0) seguinte = { k: r.k, n: prox }; return `<p>${r.s ? 'Desafio da semana vencido!' : n === 3 ? 'Você venceu os três desafios do dia. Que festa!' : 'Desafio do dia: ' + n + ' de 3 vencidos.'}</p>${prox >= 0 ? `<button class="principal dfManda" data-df="vai${prox}">Ir para o folheto ${NIVEIS[prox].nome}</button>` : ''}<button class="dfManda" data-df="${codigo(r)}">${MANDA}Mandar meu resultado</button>`; });
$('painel').addEventListener('click', (e) => { const b = e.target.closest('[data-df]'); if (b && b.dataset.df.startsWith('vai')) { Jogo.fecha(); Jogo.vai('desafios'); abre(seguinte); } else if (b) manda(b.dataset.df === 'inf' ? textoInf() : texto(doCodigo(b.dataset.df))); });

// ---------- mandar o resultado ----------
const site = () => location.origin + location.pathname.replace(/index\.html$/, ''), linha = (n, a) => n + ': ' + (num(a.m) >= 100 ? '★'.repeat(conta(num(a.e))) + '☆'.repeat(3 - conta(num(a.e))) + (a.t === 1 ? ' de primeira' : a.t ? ' em ' + a.t + ' tentativas' : '') : num(a.m) ? num(a.m) + '%' : 'ainda não tentei');
const texto = (r) => (r.s ? `Pula Pandeiro, desafio da semana de ${porExtenso(r.k)}\n${linha(daSemana(r.k).f.nome, le(r))}` : `Pula Pandeiro, desafio de ${porExtenso(r.k)}\n${NIVEIS.map((n, i) => linha(n.nome, le({ k: r.k, n: i }))).join('\n')}`) + '\nA fase é igual para todo mundo. Consegue mais?';
const textoInf = () => `Pula Pandeiro, Cordel sem fim\nCheguei a ${num(dados().inf.rec)} batidas sem cair. Consegue mais?`;
async function manda(t) { if (navigator.share) { try { await navigator.share({ title: 'Pula Pandeiro', text: t, url: site() }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
  const tudo = t + '\n' + site(); try { await navigator.clipboard.writeText(tudo); Jogo.avisa('Resultado copiado. Agora é só colar na conversa.'); } catch (e) { const a = document.createElement('textarea'); a.value = tudo; a.style.cssText = 'position:fixed;opacity:0;top:0'; document.body.appendChild(a); a.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (x) { /* sem cópia */ } a.remove(); Jogo.avisa(ok ? 'Resultado copiado. Agora é só colar na conversa.' : 'Este aparelho não deixou copiar.'); } }

// ---------- painel de uma fase do desafio ----------
function abre(r) {
  const p = pega(r); if (!p) return Jogo.avisa('Este folheto rasgou. Tente outro.'); const { f } = p, a = le(r), so = Mus.SONGS[f.musica] || Mus.SONGS[0], P = Arte.PAPEIS[f.papel] || Arte.PAPEIS[0], fo = f.formas.map((x) => FORMAS[x]); Mus.liga(); Mus.aquece(f.musica);
  Jogo.painel(`<h2 id="pT">${f.nome}</h2><p class="verso" style="--p:${P.perto}">${f.verso.join('<br>')}</p><p><b>${r.s ? 'Desafio da semana' : NIVEIS[r.n].nome}</b>, ${so.ritmo}, ${Math.round(f.batidas * 60 / f.bpm)} segundos.${num(a.m) >= 100 ? ' Você já venceu este.' : num(a.m) ? ' Seu melhor: ' + num(a.m) + '%.' : ''}</p><p>Tem ${fo.length > 1 ? fo.slice(0, -1).join(', ') + ' e ' + fo[fo.length - 1] : fo[0]}.</p>
  <div class="acoes"><button class="principal" data-a="joga"><b>Jogar</b></button>${num(a.m) ? '<div class="dupla"><button data-a="treina">Treinar</button><button data-a="manda">Mandar resultado</button></div>' : '<button data-a="treina">Treinar</button>'}</div>`, { joga: () => joga(r), treina: () => joga(r, true), manda: () => manda(texto(r)) });
}

// ---------- Cordel sem fim ----------
let pronto = null, sorte = 0, pediu = 0; const novoInf = () => { const f = Gera.fase('inf' + Date.now().toString(36) + (sorte++), 2, 640, { sobe: 10, futuro: sorte % 2 === 1 }); return f && arma(f); };
function semFim() {
  const eu = ++pediu, J0 = Jogo.J, onde = Jogo.cena; Mus.liga(); Jogo.fecha(); Jogo.avisa('Desenrolando o cordel…', 1); setTimeout(() => { if (eu !== pediu || Jogo.cena !== onde) return; const p = pronto || novoInf(); pronto = null; if (!p) return Jogo.avisa('O cordel embolou. Tente de novo.'); let foi = false; const vamos = () => { if (foi || eu !== pediu || Jogo.cena !== onde || Jogo.J !== J0) return; foi = true; corre(p); }; Promise.resolve(Mus.aquece(p.f.musica)).then(vamos, vamos); setTimeout(vamos, 1200); }, 60);
}
function corre(p) {
  const I = dados().inf; let antes = num(I.rec), dito = -1, passou = false, vista = null;
  const acaba = (J, inteiro) => { const b = Math.floor(J.s.b), rec = b > antes; I.n = num(I.n) + 1; if (b > num(I.rec)) { I.rec = b; I.dia = hoje(); } I.ult = [b, ...(Array.isArray(I.ult) ? I.ult : [])].slice(0, 5); Jogo.guarda(); if (!inteiro) J.morte = 99;
    setTimeout(() => { if (Jogo.J !== J || Jogo.cena !== 'jogo') return; J.pausa = true; Mus.para();
      Jogo.painel(`<h2 id="pT">${inteiro ? 'O cordel acabou antes de você!' : rec ? (antes ? 'Novo recorde!' : 'Primeira marca!') : 'Até aqui foi bonito'}</h2><p class="dfConta"><b>${b}</b> ${b === 1 ? 'batida' : 'batidas'}</p><p>${rec ? (antes ? 'O recorde antigo era ' + antes + '.' : 'Agora é passar dela.') : 'Seu recorde é ' + num(I.rec) + (num(I.rec) - b <= 12 && num(I.rec) > b ? '. Faltou pouquinho!' : '.')} Cada cordel sai diferente do outro.</p><div class="acoes"><button class="principal" data-a="mais"><b>Mais uma vez</b></button><button class="comIco" data-df="inf">${MANDA}Mandar meu recorde</button><button data-a="sai">Sair</button></div>`, { mais: semFim, sai: () => { Jogo.fecha(); Jogo.vai('desafios'); } }, false); $('painel').classList.add('firme'); setTimeout(() => $('painel').classList.remove('firme'), 450);
      setTimeout(() => { if (!pronto && !$('veu').hidden) pronto = novoInf(); }, 500); }, inteiro ? 900 : 650); };
  Jogo.comeca(p.f, { F: p.F, desafio: 'semfim', dica: antes ? 'Recorde: ' + antes + ' batidas' : 'Vá o mais longe que puder', aoSair: () => { Jogo.guarda(); Jogo.vai('desafios'); }, aoCair: (J) => acaba(J), aoChegar: (J) => acaba(J, true),
    antes() { const J = Jogo.J; if (!J) return; if (J !== vista) { vista = J; antes = num(I.rec); dito = -1; passou = false; } const b = Math.max(0, Math.floor(J.s.b)); if (b > num(I.rec)) { I.rec = b; I.dia = hoje(); } // quem sai no meio também fica com o recorde
      $('barra').firstElementChild.style.width = Math.min(100, b / Math.max(antes, 40) * 100) + '%'; if ($('pct').textContent !== String(b)) $('pct').textContent = b; if (b !== dito) { dito = b; if (antes > 4 && b > antes && !passou) { passou = true; Jogo.diz('Passou do seu recorde!', 1.6); } } } });
}

// ---------- a tela ----------
function capa(c, p, cx) { // um pedacinho da fase, desenhado como na corrida
  const d = 2, W = c.clientWidth || 104, H = c.clientHeight || 104; c.width = W * d; c.height = H * d; const g = c.getContext('2d'); g.scale(d, d); const s = { modo: 'pandeiro', g: 1, vy: 0, y: 1.9 }; for (const q of p.F.portais) if (q.x <= cx) { const t = Fis.TIPOS[q.t]; if (t.modo) s.modo = t.modo; if (t.grav) s.g = t.grav; } if (s.modo !== 'pandeiro') s.y = s.modo === 'boi' || s.modo === 'piao' ? (s.g > 0 ? 0 : 8) : s.modo === 'perna' ? 3 : 4;
  const k = p.F.kEm ? p.F.kEm(cx) : p.f.papel, v = { W, H, u: 13, dpr: d, ox: 34, chaoY: H - 14, camX: cx, camY: 0, k, bat: 0.4, calmo: true }; Arte.mundo(g, p.F, v); Arte.jogador(g, s, v.ox, v.chaoY - (s.y + 0.5) * v.u, v.u * 1.3, Arte.PELES[S.pele] || Arte.PELES[0], k, 1, -0.2, s.modo === 'pandeiro' ? { boca: 'canta', chapeu: S.chapeu || 0 } : { chapeu: S.chapeu || 0 });
}
// a casa mais bonita para a capa: a que tem mais peça em volta, passada a entrada
function vista(p) { let bom = 20, n = -1; for (let x = 24; x < p.F.fim - 24; x += 4) { let q = 0; for (let c = x; c < x + 6; c++) q += Math.min(4, (p.F.cols[c] || []).length); if (q > n && q < 26) { n = q; bom = x; } } return bom; }
const cartao = (r, nome, i) => { const a = le(r), m = num(a.m); return `<button class="dfCarta" data-i="${i}"><canvas width="1" height="1"></canvas><span><b>${nome}</b><i class="dfNome">&nbsp;</i><i>${m >= 100 ? estrelas(num(a.e)) : m ? 'Melhor: ' + m + '%' : 'Novo'}</i></span></button>`; };
let mesVisto = null, vez = 0;
function monta(el) {
  const D = dados(), h = hoje(), se = segunda(h); if (D.viu !== h) { D.viu = h; mesVisto = h.slice(0, 7); Jogo.guarda(); } if (!mesVisto) mesVisto = h.slice(0, 7);
  const l = [...NIVEIS.map((n, i) => [{ k: h, n: i }, n.nome]), [{ s: 1, k: se }, 'Folheto comprido']], rec = num(D.inf.rec);
  el.innerHTML = `<section class="dfBloco"><h3>Desafio do dia</h3><p>${porExtenso(h)[0].toUpperCase() + porExtenso(h).slice(1)}. Três folhetos iguais para todo mundo. Amanhã tem outros.</p><div class="dfTres">${l.slice(0, 3).map(([r, n], i) => cartao(r, n, i)).join('')}</div></section>
  <div class="dfDois"><section class="dfBloco"><h3>Desafio da semana</h3><p>Uma viagem mais longa, a semana inteira para vencer.</p>${cartao(l[3][0], l[3][1], 3)}</section>
  <section class="dfBloco dfInf"><h3>Cordel sem fim</h3><p>Começa manso e vai esquentando. Até onde você aguenta?</p><p class="dfConta"><b>${rec || 0}</b> ${rec ? 'batidas é o seu recorde' : 'batidas por enquanto'}</p><button class="principal" id="dfVai"><b>Desenrolar</b></button></section></div>
  <section class="dfBloco" id="dfMes"></section>`;
  const eu = ++vez; [...el.querySelectorAll('.dfCarta')].forEach((b, i) => { const r = l[i][0]; b.onclick = () => abre(r); setTimeout(() => { if (eu !== vez || Jogo.cena !== 'desafios') return; const p = pega(r); if (!p) return; b.querySelector('.dfNome').textContent = p.f.nome; capa(b.querySelector('canvas'), p, vista(p)); }, 30 + i * 45); });
  $('dfVai').onclick = semFim; mes();
}
function mes() {
  const [a, m] = mesVisto.split('-').map(Number), D = dados(), h = hoje(), n = new Date(a, m, 0).getDate(), vazio = new Date(a, m - 1, 1).getDay(), dias = [], total = Object.keys(D.d).filter((k) => [0, 1, 2].some((i) => num(obj(D.d[k][i]).m) >= 100)).length;
  for (let i = 0; i < vazio; i++) dias.push('<span></span>'); for (let d = 1; d <= n; d++) { const k = a + '-' + doisD(m) + '-' + doisD(d), v = [0, 1, 2].filter((i) => num(obj(obj(D.d[k])[i]).m) >= 100).length, tocou = !!D.d[k], pode = k >= INICIO && k <= h; dias.push(`<button data-k="${k}" class="${v ? 'v' + v : tocou ? 'tocou' : ''}${k === h ? ' hoje' : ''}" ${pode ? '' : 'disabled'} aria-label="${porExtenso(k)}${v ? ', ' + v + ' de 3 vencidos' : tocou ? ', você tocou' : ''}">${d}</button>`); }
  $('dfMes').innerHTML = `<h3>Dias de festa</h3><p>${total ? `Você já fez a festa em ${total} ${total === 1 ? 'dia' : 'dias'}.` : 'Cada dia vencido ganha cor aqui.'} Perdeu um dia? Toque nele e jogue quando quiser.</p><div class="dfNav"><button class="redondo" aria-label="Mês anterior" ${mesVisto <= INICIO.slice(0, 7) ? 'disabled' : ''}>${ico('<path d="M15 5l-7 7 7 7"/>')}</button><b>${MES[m - 1]} de ${a}</b><button class="redondo" aria-label="Próximo mês" ${mesVisto >= h.slice(0, 7) ? 'disabled' : ''}>${ico('<path d="M9 5l7 7-7 7"/>')}</button></div><div class="dfDias"><i>D</i><i>S</i><i>T</i><i>Q</i><i>Q</i><i>S</i><i>S</i>${dias.join('')}</div>`;
  const [vai, vem] = $('dfMes').querySelectorAll('.dfNav button'), muda = (q) => { mesVisto = chave(new Date(a, m - 1 + q, 1)).slice(0, 7); mes(); }; vai.onclick = () => muda(-1); vem.onclick = () => muda(1); for (const b of $('dfMes').querySelectorAll('[data-k]')) b.onclick = () => dia(b.dataset.k);
}
function dia(k) { Jogo.painel(`<h2 id="pT">${porExtenso(k)[0].toUpperCase() + porExtenso(k).slice(1)}</h2><p>Escolha um dos três folhetos deste dia.</p><div class="acoes">${NIVEIS.map((n, i) => { const a = le({ k, n: i }); return `<button class="dfLinha" data-a="${i}"><b>${n.nome}</b>${num(a.m) >= 100 ? estrelas(num(a.e)) : `<small>${num(a.m) ? num(a.m) + '%' : 'Novo'}</small>`}</button>`; }).join('')}</div>`, Object.fromEntries(NIVEIS.map((_, n) => [n, () => abre({ k, n })]))); }

// junta duas cópias do progresso ficando com o melhor de cada (a tela de ajuda usa ao trazer uma cópia)
function junta(outro) { const D = dados(), o = obj(outro), so = (a, b) => { a = obj(a); b = obj(b); const m = Math.max(num(a.m), num(b.m)), r = { m, e: num(a.e) | num(b.e) }, t = [a.t, b.t].map(num).filter(Boolean); if (t.length) r.t = Math.min(...t); if (m < 100) r.q = Math.max(num(a.q), num(b.q)); return r; }, dt = /^\d{4}-\d\d-\d\d$/;
  for (const k in obj(o.d)) if (dt.test(k)) { D.d[k] = obj(D.d[k]); for (const i of [0, 1, 2]) if (o.d[k] && o.d[k][i]) D.d[k][i] = so(D.d[k][i], o.d[k][i]); } for (const k in obj(o.s)) if (dt.test(k)) D.s[k] = so(D.s[k], o.s[k]); const i = obj(o.inf); if (num(i.rec) > num(D.inf.rec)) { D.inf.rec = num(i.rec); D.inf.dia = i.dia; } D.inf.n = Math.max(num(D.inf.n), num(i.n)); }

document.addEventListener('visibilitychange', () => { if (!document.hidden && Jogo.cena === 'desafios' && $('veu').hidden && dados().viu !== hoje()) Jogo.vai('desafios'); }); // virou o dia com a tela aberta
const tela = Jogo.novaTela('desafios', 'Desafios', (el) => monta(el)); tela.classList.add('dfRola');
Jogo.atalho({ id: 'desafios', nome: 'Desafios', svg: ico('<rect x="4" y="5.5" width="16" height="14.5" rx="1.5"/><path d="M4 10h16M8.5 3v4M15.5 3v4"/><path d="M12 11.8l1 2 2.2.3-1.6 1.5.4 2.2-2-1.1-2 1.1.4-2.2-1.6-1.5 2.2-.3z" fill="currentColor" stroke-width="1"/>'), ao: () => Jogo.vai('desafios'), selo: () => (dados().viu === hoje() ? '' : '3') });
raiz.Desafios = { hoje, segunda, doDia, daSemana, texto, textoInf, junta, semFim, corre, joga, NIVEIS, SEMANA };
})(window);
