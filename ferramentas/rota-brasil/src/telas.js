import { FASES, BRASIL, REGIOES, NOMES, ORDEM } from './fases.js';
import { ESTADOS, CAPITAIS } from './brasil.js';
import { PAISES, LUGARES } from './continente.js';
import { Jogo } from './jogo.js';
import { CARROS } from './carros.js';
import { abreGaragem, clica, padrao } from './garagem.js';
import * as oficina from './oficina.js';
import * as ler from './leitura.js';
import * as voz from './voz.js';
import { FIGURAS } from './figuras.js';
import * as som from './som.js';
import { SV, salva, apaga } from './salvo.js';

const $ = (q) => document.querySelector(q), tela = $('#tela'), hud = $('#hud'), el = {}; for (const e of document.querySelectorAll('[id]')) el[e.id] = e;
const tempo = (t) => { const m = Math.floor(t / 60), s = t - m * 60; return `${m}:${s.toFixed(1).padStart(4, '0').replace('.', ',')}`; };
const hexa = (c) => '#' + c.toString(16).padStart(6, '0'), moeda = (n) => `<span class="moeda">${FIGURAS.moeda}<b>${n}</b></span>`;
const PREMIO = [100, 75, 60, 45, 35, 25]; let fase = FASES[0], escolhida = '', regiaoVista = '', jogo, atual = '', respondeu = false, pend = null;
const prog = (id) => SV.fases[id] ||= { estrelas: [0, 0, 0], recorde: 0, vezes: 0 };
const estrelas = (e, cl = '') => `<span class="estrelas ${cl}">${e.map((v) => `<i class="${v ? 'on' : ''}">${FIGURAS.estrela}</i>`).join('')}</span>`;

// ---- viagem: qual cidade está aberta, vencida, escolhida ----
const acha = (id) => FASES.find((f) => f.id === id), venceu = (f) => !!SV.fases[f.id]?.estrelas?.[0], aberta = (f) => SV.livre || f.numero === 1 || f.parada === 1 || venceu(f) || (f.pais ? venceu(FASES.find((q) => q.numero === f.numero - 1)) : FASES.filter((q) => q.numero < f.numero).slice(f.numero === 27 ? 0 : -1).every(venceu)), totalFig = () => FASES.reduce((s, f) => s + f.figurinhas.filter((q) => SV.figurinhas.includes(q.id)).length, 0);
const LADO = { encarnacion: 1, valparaiso: 1, atacama: 1, 'puerto-iguazu': 1, montevideo: 1, mendoza: 1, belem: 1, florianopolis: 1, goiania: 1, palmas: 1, 'porto-velho': 0, macapa: 1, 'boa-vista': 0, cuiaba: 1, 'rio-branco': 0, 'belo-horizonte': 1, 'sao-paulo': 1, curitiba: 1, 'porto-alegre': 1, teresina: 1, 'sao-luis': 1 }; // de que lado do pino vai o nome
const lugarDe = (id) => LUGARES[id] || CAPITAIS[id.replace(/-/g, '_')], rotaD = (l = ORDEM) => l.filter((id) => { const f = acha(id); return f && aberta(f); }).map((id, i) => (i ? 'L' : 'M') + lugarDe(id).join(' ')).join('');
const PAISNOME = { BRA: ['Brasil', 460, 330], ARG: ['Argentina', 165, 850], URY: ['Uruguai', 372, 766], CHL: ['Chile', 12, 850], PRY: ['Paraguai', 310, 585], BOL: ['Bolívia', 190, 460], PER: ['Peru', -20, 300], ECU: ['Equador', -84, 150], COL: ['Colômbia', 20, 40], VEN: ['Venezuela', 150, -30], GUY: ['Guiana', 300, 20], SUR: ['Suriname', 362, 30], GUF: ['Guiana Francesa', 420, 44] };
const paradaDe = (f) => { const R = REGIOES[f.pais]; return R ? `Parada ${f.parada} de ${R.cidades.length} ${R.art === 'a' ? 'na' : 'no'} ${R.nome}` : `Parada ${f.numero} de 27`; }; let brasilVisto = 'centroOeste';
function caixaReg(ufs, ESTADOS) { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const u of ufs) { const n = ESTADOS[u].match(/\d+/g).map(Number); for (let i = 0; i < n.length; i += 2) { a = Math.min(a, n[i]); c = Math.max(c, n[i]); b = Math.min(b, n[i + 1]); d = Math.max(d, n[i + 1]); } } const m = Math.max(c - a, d - b) * .07; return [a - m, b - m, c - a + m * (c > 600 ? 5.2 : 2), d - b + m * 2]; }
function vai(id, depois) { const f = acha(id); if (!f || !aberta(f)) return; if (f === fase) return depois(); som.paraMusica(); jogo.modo = 'nada'; hud.hidden = true; abre('carregando', `<p class="indo">Viajando para ${f.nome}</p>`); setTimeout(() => { fase = f; SV.fase = f.id; salva(); jogo.carrega(f); jogo.prepara('menu'); depois(); }, 60); }
const fotosJa = new Map(), FUNDO = { Comida: 0xf6d58a, Costume: 0xd6e4b8, Música: 0xf2b7a0, Festa: 0xf2b7a0, Dança: 0xf2b7a0, Monumento: 0xa9d6ea, Natureza: 0xbfe0a8, História: 0xe6cfae, Arte: 0xe3c6e4, Tesouro: 0xffd766 };
function fotos() { const l = [...tela.querySelectorAll('img[data-m]:not([src])')]; const um = () => { const i = l.shift(); if (!i || !i.isConnected) return; const k = i.dataset.m; if (!fotosJa.has(k)) try { fotosJa.set(k, k.startsWith('carro:') ? jogo.fotoCarro(k.slice(6).split('|')[0]) : k.startsWith('roda:') ? jogo.fotoRoda(k.slice(5)) : jogo.retrato(k, FUNDO[i.dataset.t] || 0xf3e3bd)); } catch (e) { console.error(k, e); fotosJa.set(k, ''); } i.src = fotosJa.get(k); setTimeout(um, 0); }; um(); }
// ---- o que a corrida mostra ----
const ui = {
  conta(t) { const c = el.conta; c.textContent = t; c.classList.remove('vai'); void c.offsetWidth; c.classList.add('vai'); },
  volta(v, n) { ui.aviso(v === n ? 'Última volta!' : `Volta ${v} de ${n}`, v === n); },
  aviso(t, forte) { const a = el.aviso; a.textContent = t; a.className = 'mostra' + (forte ? ' forte' : ''); clearTimeout(ui.ta); ui.ta = setTimeout(() => a.className = '', 2300); },
  placa(t) { if (ui.pl === t) return; ui.pl = t; el.placa.classList.toggle('mostra', !!t); if (t) el.placaT.textContent = t; },
  socorro(t) { if (ui.so === t) return; ui.so = t; el.socorro.hidden = !t; el.socorroT.textContent = t === 'contra' ? 'Você está na contramão' : 'Ficou preso?'; },
  pegou(n) { el.hMoedas.innerHTML = moeda(n); const m = el.hMoedas; m.classList.remove('pula'); void m.offsetWidth; m.classList.add('pula'); },
  nitro(n) { el.nNitro.textContent = n; el.bNitro.classList.toggle('vazio', !n); el.garrafas.innerHTML = `Nitro (N) ${'<i></i>'.repeat(n)}${n ? '' : 'acabou'}`; },
  chegada(p) { ui.aviso(p === 1 ? 'Você venceu!' : p <= 3 ? `Pódio! ${p}º lugar` : `Chegou em ${p}º`, 1); ui.placa(''); ui.socorro(''); hud.classList.add('acabou'); },
  hud(j) {
    const c = j.eu, gas = c.tNitro > 0; if (ui.g !== gas) { ui.g = gas; hud.classList.toggle('nitrando', gas); } if (ui.p !== j.pos) { ui.p = j.pos; el.hPos.innerHTML = `${j.pos || 6}<small>º</small>`; } const v = Math.min(fase.voltas, Math.max(1, Math.floor(c.prog / j.pista.L) + 1)); if (ui.v !== v) { ui.v = v; el.hVolta.textContent = `Volta ${v}/${fase.voltas}`; }
    el.barra.style.transform = `scaleX(${c.turbo})`; const n = c.derrapa ? c.nivel : 0; if (ui.n !== n) { ui.n = n; el.turboCx.dataset.nivel = n; } const ch = c.turbo > .3; if (ui.ch !== ch) { ui.ch = ch; el.turboCx.classList.toggle('pronto', ch); el.bTurbo.classList.toggle('pronto', ch); }
    ui.q = (ui.q || 0) + 1; if (ui.q % 3) return; el.hTempo.textContent = tempo(j.modo === 'contagem' ? 0 : j.t);
    const g = el.mini.getContext('2d'); g.clearRect(0, 0, 220, 220); g.drawImage(j.miniBase, 0, 0); for (const k of [...j.carros].reverse()) { const [x, y] = j.mt(k.x, k.z); g.beginPath(); g.arc(x, y, k.eu ? 11 : 7, 0, 7); g.fillStyle = k.eu ? '#ffc629' : hexa(k.cor); g.fill(); g.lineWidth = k.eu ? 4 : 2; g.strokeStyle = k.eu ? '#12324a' : '#fff'; g.stroke(); }
  },
  resultado(r) { premia(r); },
};
// ---- navegação ----
function abre(nome, html, classe = '') { voz.cala(); atual = nome.split(' ')[0]; tela.className = `aberta ${nome} ${classe}`; tela.innerHTML = html; tela.scrollTop = 0; const f = tela.querySelector('[data-foco]'); if (f && !jogo.ehToque) f.focus({ preventScroll: true }); }
function fecha() { voz.cala(); atual = ''; tela.className = ''; tela.innerHTML = ''; }
const IR = {
  inicio() {
    hud.hidden = true; jogo.vitrine = false; if (jogo.modo !== 'menu') jogo.prepara('menu'); som.toca(REGIOES[fase.regiao].musicaMenu || 'viola'); som.ritmo(.86); const p = prog(fase.id), feitas = BRASIL.filter(venceu).length, fora = FASES.filter((f) => f.pais);
    abre('inicio', `<div class="placaRota"><h1>Atlas <b>GT</b></h1><p>Do Brasil para o mundo</p></div>
    <nav><button class="principal" data-ir="cartao" data-foco><span>Correr em ${fase.nome}</span>${p.vezes ? estrelas(p.estrelas) : `<em>${fase.numero === 1 ? 'Fase 1, primeira parada' : paradaDe(fase)}</em>`}</button>
    <div class="duo"><button class="historiasB" data-ir="historias"><span>Histórias<em>Ouro e supercarros: ${ler.resumo()}</em></span>${ler.ouro(SV.ouro)}</button><button class="historiasB sul" data-reg="${fase.pais || fora[0].pais}"><span>América do Sul<em>${fora.filter(venceu).length} de ${fora.length} cidades</em></span><i class="flamula">${REGIOES[fase.pais || fora[0].pais].bandeira}</i></button></div><div class="trio quatro"><button data-ir="mapa">Mapa<em>${feitas} de 27</em></button><button data-ir="album">Álbum<em>${totalFig()} de ${FASES.reduce((s, f) => s + f.figurinhas.length, 0)}</em></button><button data-ir="garagem">Garagem<em>${moeda(SV.moedas)}</em></button><button data-ir="ajustes">Ajustes<em>Som e mais</em></button></div></nav>`);
  },
  mapa(reg) {
    if (!reg || reg === 'mapa') reg = fase.regiao; const R = REGIOES[reg], pais = R.pais, formas = pais ? PAISES : ESTADOS, DAQUI = Object.entries(REGIOES).filter(([, q]) => !!q.pais === !!pais); regiaoVista = reg; if (!pais) brasilVisto = reg; const c = lugarDe, alvo = escolhida && REGIOES[reg].cidades.includes(escolhida) ? escolhida : R.cidades.find((id) => { const f = acha(id); return f && aberta(f) && !venceu(f); }) || R.cidades.find((id) => acha(id)) || R.cidades[0]; escolhida = alvo;
    const cx = caixaReg(R.ufs, formas), z = Math.max(cx[2], cx[3]) / (reg === 'nordeste' ? 430 : pais && innerHeight < 480 ? 260 : 360), f = acha(alvo), nome = f ? f.nome : NOMES[alvo], ab = f && aberta(f), p = f && prog(f.id), ant = f && FASES.find((q) => q.numero === f.numero - 1);
    const pinos = DAQUI.flatMap(([rk, q]) => q.cidades.map((id) => { const g = acha(id), [x, y] = c(id), v = g && venceu(g), a = g && aberta(g), sel = id === alvo; return `<g class="pino ${v ? 'feita' : a ? 'aberta' : 'fechada'} ${sel ? 'sel' : ''} ${rk === reg ? '' : 'longe'}" data-cidade="${id}" transform="translate(${x} ${y}) scale(${z})"><circle r="24" fill="transparent"/>${sel ? '<circle class="aro" r="17"/>' : ''}<circle class="p" r="11"/>${v ? '<path class="e" d="M0-7l2 4.4 4.8.5-3.6 3.2 1 4.8L0 3.4-4.2 5.9l1-4.8L-6.8-2.1-2-2.6z"/>' : a ? '<circle class="m" r="4"/>' : ''}${rk === reg ? `${id === 'ilha-de-pascoa' ? '<rect x="-62" y="-24" width="124" height="68" rx="12" fill="none" stroke="#fff8e6" stroke-width="2" stroke-dasharray="5 5"/>' : ''}<text x="${id === 'ilha-de-pascoa' ? 0 : LADO[id] ? -17 : 17}" y="${{ 'ilha-de-pascoa': 32, santiago: 12, recife: 9, natal: 1, 'rio-branco': 24, 'porto-velho': -4, belem: 22, bariloche: 14 }[id] ?? 5}" text-anchor="${id === 'ilha-de-pascoa' ? 'middle' : LADO[id] ? 'end' : 'start'}">${g ? g.nome : NOMES[id]}</text>` : ''}</g>`; })).join('');
    abre('mapa', `<section class="mapaBr ${pais ? 'fora' : ''}"><div class="mundos"><button data-reg="${brasilVisto}" aria-pressed="${!pais}">Brasil</button><button data-reg="${pais ? reg : FASES.find((q) => q.pais).pais}" aria-pressed="${!!pais}">América do Sul</button></div><div class="regs" role="tablist" aria-label="${pais ? 'Países' : 'Regiões'}">${DAQUI.map(([k, q]) => `<button role="tab" aria-selected="${k === reg}" data-reg="${k}">${q.bandeira ? `<i class="flamula">${q.bandeira}</i>` : ''}<span>${q.nome}</span><em>${q.cidades.filter((id) => { const g = acha(id); return g && venceu(g); }).length}/${q.cidades.length}</em></button>`).join('')}</div>
    <svg viewBox="${cx.join(' ')}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Mapa: ${R.nome}">${Object.entries(formas).map(([uf, d]) => `<path d="${d}" class="uf ${R.ufs.includes(uf) ? 'on' : ''}" style="stroke-width:${1.6 * z}"/>`).join('')}${pais ? Object.entries(PAISNOME).map(([k, [n, x, y]]) => `<text class="pais ${k === pais ? 'on' : ''}" x="${x}" y="${y}" style="font-size:${15 * z}px">${n}</text>`).join('') : ''}<path class="rota" style="stroke-width:${3 * z};stroke-dasharray:${7 * z} ${6 * z}" d="${rotaD(pais ? R.cidades : ORDEM)}"/>${pinos}</svg>
    <div class="ficha"><div><h2>${nome}</h2><p>${!f ? 'Esta parada ainda está sendo construída.' : !ab ? `Termine a corrida em ${ant ? ant.nome : 'todas as capitais'} para abrir.` : `${paradaDe(f)}${p.recorde ? `, seu recorde é ${tempo(p.recorde)}` : ''}`}</p></div>${ab ? estrelas(p.estrelas) : ''}<div class="acoes"><button class="fraco" data-ir="inicio">Voltar</button>${ab ? `<button class="principal" data-vai="${alvo}" data-foco>Correr aqui</button>` : ''}</div></div></section>`); const s = tela.querySelector('[aria-selected=true]'); s && s.scrollIntoView({ inline: 'center', block: 'nearest' });
  },
  cartao() {
    abre('cartao', `<section class="folha verde"><header><p>${fase.estado}, ${fase.pais ? REGIOES[fase.pais].nome : fase.regiao === 'final' ? 'a grande final' : 'região ' + REGIOES[fase.regiao].nome}</p><h2>${fase.saudacao || 'Bem-vindo a'} ${fase.nome}</h2></header>
    ${ler.convite(fase.id)}<ul class="curio">${fase.cartao.map((t) => `<li>${t}</li>`).join('')}</ul><p class="pistaTes"><b>Tesouro cultural:</b> ${fase.dicaTesouro}</p>
    <div class="niveis" role="radiogroup" aria-label="Dificuldade">${[['facil', 'Passeio', 'O carro ajuda a ficar na pista'], ['normal', 'Corrida', 'Disputa equilibrada'], ['dificil', 'Craque', 'Rivais bem mais rápidos']].map(([k, n, d]) => `<button role="radio" aria-checked="${SV.op.nivel === k}" data-nivel="${k}">${n}<em>${d}</em></button>`).join('')}</div>
    <footer><button class="fraco" data-ir="inicio">Voltar</button><button class="principal" data-ir="largar" data-foco>Largar</button></footer></section>`); fotos();
  },
  largar() { fecha(); som.paraMusica(); hud.hidden = false; hud.classList.remove('acabou'); for (const k of ['p', 'v', 'n', 'ch', 'pl', 'so']) ui[k] = null; el.placa.classList.remove('mostra'); el.socorro.hidden = true; el.aviso.className = ''; el.hMoedas.innerHTML = moeda(0); jogo.tecla = {}; jogo.vitrine = false; jogo.pos = 6; document.activeElement && document.activeElement.blur(); jogo.prepara('contagem'); },
  pausa() { if (jogo.modo !== 'corrida' && jogo.modo !== 'contagem') return; jogo.pausado = true; soltaTudo(); som.carro(-1); som.dorme(true); abre('pausa', `<section class="folha pequena"><h2>Pausa</h2><button class="principal" data-ir="continua" data-foco>Continuar</button><button data-ir="deNovo">Recomeçar a corrida</button><button data-som="som">${SV.op.som ? 'Desligar o som' : 'Ligar o som'}</button><button data-ir="sair">Sair para o início</button></section>`); },
  continua() { fecha(); som.dorme(false); jogo.pausado = false; },
  deNovo() { som.dorme(false); jogo.pausado = false; IR.largar(); }, sair() { som.dorme(false); jogo.pausado = false; som.paraMusica(); jogo.modo = 'nada'; IR.inicio(); },
  pergunta() {
    const pr = prog(fase.id), k = (SV.perg[fase.id] || 0) % fase.perguntas.length, q = fase.perguntas[k]; respondeu = false; const ord = q.o.map((t, i) => [t, i]); for (let i = ord.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[ord[i], ord[j]] = [ord[j], ord[i]]; }
    abre('pergunta', `<section class="folha pequena"><h2>${q.p}</h2><div class="opcoes">${ord.map(([t, i]) => `<button data-resp="${i}">${t}</button>`).join('')}</div><p class="retorno" aria-live="polite">Acertar vale 30 moedas.</p><footer hidden><button class="principal" data-ir="depois">Continuar</button></footer></section>`); pend.q = q; void pr;
  },
  depois() { if (pend && pend.novas.length) IR.novas(); else IR.fecho(); },
  fecho() { if (fase.regiao === 'final' && !SV.festa && BRASIL.every(venceu)) { SV.festa = 1; salva(); IR.festa(); } else IR.fim(); },
  festa() {
    const FASES = BRASIL, est = FASES.reduce((t, f) => t + prog(f.id).estrelas.reduce((a, b) => a + b, 0), 0), figs = FASES.reduce((t, f) => t + f.figurinhas.length, 0), tem = FASES.reduce((t, f) => t + f.figurinhas.filter((q) => SV.figurinhas.includes(q.id)).length, 0), fora = FASES.filter((f) => prog(f.id).estrelas.some((v) => !v)).length;
    abre('festa', `<div class="confetes" aria-hidden="true">${Array.from({ length: 36 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--d:${(i * 0.31 % 5).toFixed(2)}s;--c:var(--f${i % 5})"></i>`).join('')}</div><section class="folha pequena festa"><h2>Você correu o Brasil inteiro!</h2><svg viewBox="0 0 792 806" role="img" aria-label="Mapa do Brasil com todas as capitais visitadas">${Object.values(ESTADOS).map((d) => `<path d="${d}" class="uf on"/>`).join('')}<path class="rota" d="${rotaD()}"/></svg><dl><dt>Capitais</dt><dd>27 de 27</dd><dt>Estrelas</dt><dd>${est} de ${FASES.length * 3}</dd><dt>Figurinhas</dt><dd>${tem} de ${figs}</dd></dl><p>${fora ? `Ainda há estrelas esperando em ${fora} ${fora > 1 ? 'cidades' : 'cidade'}. Volte pelo mapa quando quiser.` : 'Todas as estrelas são suas. Você é craque do Atlas GT!'}</p><button class="principal" data-ir="mapa" data-foco>Mapa do Brasil</button><div class="par"><button data-ir="album">Álbum</button><button data-ir="fim">Brasília</button></div></section>`); som.fx.certo(); som.toca('choro');
  },
  novas() { const n = pend.novas; abre('novas', `<section class="folha"><h2>${n.length > 1 ? 'Figurinhas novas!' : 'Figurinha nova!'}</h2><div class="cromos">${n.map((id, i) => cromo(fase.figurinhas.find((f) => f.id === id), 1, i)).join('')}</div><footer><button class="principal" data-ir="fecho" data-foco>Colar no álbum</button></footer></section>`); fotos(); som.fx.certo(); },
  fim() {
    const pr = CARROS.find((c) => c.premio === fase.regiao && oficina.regiaoFeita(c.premio) && !SV.carros.includes(c.id)); if (pr) { SV.carros.push(pr.id); salva(); }
    const e = prog(fase.id).estrelas, leve = pend && pend.pos > 4 && SV.op.nivel !== 'facil', prox = FASES.find((f) => f.numero === fase.numero + 1 && f.pais === fase.pais), sobra = !fase.pais && NOMES[ORDEM[fase.numero]], paisFeito = fase.pais && oficina.regiaoFeita(fase.pais); const falta = !e[2] ? 'Falta achar o tesouro escondido.' : !e[1] ? 'Falta chegar entre os três primeiros.' : `${fase.nome} completa!`;
    abre('fim', `<section class="folha pequena"><h2>${fase.nome}</h2>${estrelas(e, 'grande')}<p>${pr ? `<b>Você ganhou um carro novo: ${pr.nome}!</b> ` : ''}${falta}${paisFeito ? ` Você já correu por ${REGIOES[fase.pais].art === 'a' ? 'toda a' : 'todo o'} ${REGIOES[fase.pais].nome}!` : ''}${!prox && sobra ? ` A próxima parada, ${sobra}, está em construção.` : ''}</p>${leve ? '<button data-ir="passeio">Correr no modo Passeio, com ajuda na direção</button>' : ''}${ler.convite(fase.id)}${fase.regiao === 'final' && SV.festa ? '<button data-ir="festa">Rever a festa</button>' : ''}${prox ? `<button class="principal" data-vai="${prox.id}" data-foco>Próxima parada: ${prox.nome}</button><button data-ir="largar">Correr de novo</button>` : '<button class="principal" data-ir="largar" data-foco>Correr de novo</button>'}<button data-ir="mapa">${fase.pais ? 'Mapa da América do Sul' : 'Mapa do Brasil'}</button><div class="par"><button data-ir="album">Álbum</button><button data-ir="garagem">Garagem</button></div><button class="fraco" data-ir="sair">Início</button></section>`); fotos(); jogo.modo === 'fim' && som.toca(REGIOES[fase.regiao].musicaMenu || 'viola');
  },
  passeio() { SV.op.nivel = 'facil'; salva(); IR.largar(); },
  album(id) {
    const f = (id && acha(id)) || fase, F = f.figurinhas, tem = (q) => SV.figurinhas.includes(q.id);
    abre('album', `<section class="folha"><header class="linha"><h2>Álbum</h2><p>${f.nome}: ${F.filter(tem).length} de ${F.length}</p></header>${FASES.length > 1 ? `<div class="cidades">${FASES.map((q) => `<button data-album="${q.id}" aria-pressed="${q === f}" class="${aberta(q) ? '' : 'fechada'}">${q.nome}<em>${q.figurinhas.filter(tem).length}/${q.figurinhas.length}</em></button>`).join('')}</div>` : ''}<div class="cromos">${F.map((q) => cromo(q, tem(q))).join('')}</div><footer><button class="principal" data-ir="${jogo.modo === 'menu' ? 'inicio' : 'sair'}" data-foco>Voltar</button></footer></section>`); fotos(); const s = tela.querySelector('.cidades [aria-pressed=true]'); s && s.scrollIntoView({ inline: 'center', block: 'nearest' }); SV.vistas = [...SV.figurinhas]; salva();
  },
  historias() { ler.historias(atual); }, revisao: ler.revisao, segueQuiz: ler.segueQuiz, voltaLeitura: ler.voltaLeitura, comoFunciona: ler.comoFunciona,
  garagem() { if (ler.contaComo('garagem')) return; if (jogo.modo !== 'menu') jogo.prepara('menu'); jogo.vitrine = true; abreGaragem({ abre, moeda, cidadeDe: (id) => { const f = acha(id); return { nome: f.nome, aberta: aberta(f) }; }, ouro: ler.ouro, fotos, padrao, jogo: () => jogo }); },
  sairGaragem() { jogo.trocaCarro(); jogo.modo = 'nada'; IR.inicio(); },
  ajustes() { const o = SV.op, L = (k, n, d) => `<button role="switch" aria-checked="${!!o[k]}" data-op="${k}"><span>${n}<em>${d}</em></span><i></i></button>`; abre('ajustes', `<section class="folha pequena"><h2>Ajustes</h2>${L('som', 'Som', 'Tudo: motor, efeitos e música')}${L('musica', 'Música', 'Só a trilha')}${L('gira', 'Câmera gira com o carro', 'Desligue se a tela girando incomodar')}${L('alta', 'Câmera alta', 'Vê a pista mais de cima')}${L('leve', 'Gráficos leves', 'Ligue se o jogo engasgar no seu aparelho')}${L('auto', 'Acelerar sozinho', 'No celular já é assim')}${L('tremor', 'Tela treme nas batidas', 'Desligue para uma imagem mais calma')}${L('vibra', 'Vibração', 'Só em aparelhos Android')}<button class="fraco" data-ir="apagar">Apagar meu progresso</button><footer><button class="principal" data-ir="inicio" data-foco>Pronto</button></footer></section>`); },
  apagar() { abre('ajustes', `<section class="folha pequena"><h2>Apagar tudo?</h2><p>Ouro, moedas, carrinhos, estrelas e figurinhas voltam ao começo. Não dá para desfazer.</p><button class="principal" data-ir="ajustes" data-foco>Manter meu progresso</button><button data-ir="apagaJa">Apagar meu progresso</button></section>`); },
  apagaJa() { apaga(); som.op.som = SV.op.som; som.op.musica = SV.op.musica; som.aplica(); jogo.trocaCarro(); IR.inicio(); },
};
function cromo(f, tem, i = 0) { return `<article class="cromo ${tem ? '' : 'falta'} ${f.tesouro ? 'ouro' : ''}" style="--i:${i}"><div>${tem ? FIGURAS[f.id] || `<img data-m="${f.m}" data-t="${f.tipo}" alt="">` : '<span>?</span>'}</div><p class="tipo">${f.tipo}</p><h3>${tem ? f.nome : f.tesouro ? 'Tesouro escondido' : 'Ainda não colada'}</h3><p>${tem ? f.t : f.tesouro ? 'Ache o tesouro durante a corrida.' : 'Termine a corrida para ganhar.'}</p></article>`; }
function premia(r) {
  const p = prog(fase.id), antes = [...p.estrelas], ganho = [1, r.pos <= 3 ? 1 : 0, r.tesouro ? 1 : 0]; p.estrelas = p.estrelas.map((v, i) => v || ganho[i] ? 1 : 0); const rec = !p.recorde || r.tempo < p.recorde; const novoRec = rec && p.vezes > 0; if (rec) p.recorde = +r.tempo.toFixed(2); p.vezes++;
  const premio = Math.round(PREMIO[r.pos - 1] * (SV.op.nivel === 'dificil' ? 1.5 : 1)), tes = r.tesouro && !antes[2] ? 50 : 0, total = r.moedas + premio + tes; SV.moedas += total; const novas = fase.figurinhas.filter((f) => (!f.tesouro || r.tesouro) && !SV.figurinhas.includes(f.id)).map((f) => f.id); SV.figurinhas.push(...novas); salva(); pend = { novas, pos: r.pos };
  const nomes = ['Terminar', 'Pódio', 'Tesouro']; hud.hidden = true;
  abre('resultado', `<section class="folha larga"><div class="lugar"><strong>${r.pos}<small>º</small></strong><p>${r.pos === 1 ? 'Vitória em ' + fase.nome + '!' : r.pos <= 3 ? 'Você subiu ao pódio!' : 'Chegou! O pódio vai até o 3º lugar.'}</p><div class="tres">${nomes.map((n, i) => `<div class="${p.estrelas[i] ? 'on' : ''} ${p.estrelas[i] && !antes[i] ? 'nova' : ''}" style="--i:${i}">${FIGURAS.estrela}<span>${n}</span></div>`).join('')}</div></div>
  <div class="contas"><ol>${r.rank.map((c, i) => `<li class="${c.eu ? 'eu' : ''}"><b>${i + 1}</b><i style="background:${hexa(c.cor)}"></i><span>${c.nome}</span><em>${tempo(c.tempo)}</em></li>`).join('')}</ol><dl><dt>Melhor volta</dt><dd>${tempo(r.melhorVolta)}</dd>${novoRec ? '<dt>Recorde novo</dt><dd>' + tempo(r.tempo) + '</dd>' : ''}<dt>Coletadas na pista</dt><dd>${r.moedas}</dd><dt>Prêmio pelo ${r.pos}º lugar</dt><dd>${premio}</dd>${tes ? '<dt>Tesouro</dt><dd>50</dd>' : ''}<dt class="tot">Total</dt><dd class="tot">${moeda(total)}</dd></dl><footer><button class="principal" data-ir="pergunta" data-foco>Continuar</button></footer></div></section>`);
}
function responde(b) {
  if (respondeu) return; respondeu = true; const q = pend.q, i = +b.dataset.resp, ok = i === q.c; for (const o of tela.querySelectorAll('[data-resp]')) { o.disabled = true; if (+o.dataset.resp === q.c) o.classList.add('certa'); else if (o === b) o.classList.add('errada'); }
  if (ok) { SV.moedas += 30; som.fx.certo(); } else som.fx.errado(); SV.perg[fase.id] = (SV.perg[fase.id] || 0) + 1; salva(); tela.querySelector('.retorno').innerHTML = `<b>${ok ? 'Certo! Mais 30 moedas.' : 'Não foi dessa vez.'}</b> ${q.e}`; const f = tela.querySelector('footer'); f.hidden = false; if (!jogo.ehToque) f.firstElementChild.focus();
}
tela.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b || b.disabled) return; som.acorda(); const d = b.dataset; if (d.resp) return responde(b); if (d.quiz) return void ler.clicaLeitura(d, b); som.fx.toque();
  if (d.ir) IR[d.ir](); else if (d.vai) vai(d.vai, IR.cartao); else if (d.reg) { escolhida = ''; IR.mapa(d.reg); } else if (d.album) IR.album(d.album); else if (d.nivel) { SV.op.nivel = d.nivel; salva(); for (const o of tela.querySelectorAll('[data-nivel]')) o.setAttribute('aria-checked', o === b); }
  else if (d.op) { SV.op[d.op] = !SV.op[d.op]; b.setAttribute('aria-checked', SV.op[d.op]); salva(); if (d.op === 'leve') jogo.qualidade(); som.op.som = SV.op.som; som.op.musica = SV.op.musica; som.aplica(); }
  else if (d.som) { SV.op.som = !SV.op.som; som.op.som = SV.op.som; som.aplica(); salva(); b.textContent = SV.op.som ? 'Desligar o som' : 'Ligar o som'; }
  else if (!ler.clicaLeitura(d, b, atual)) clica(d);
});
tela.addEventListener('click', (e) => { const g = e.target.closest('.pino'); if (!g) return; som.acorda(); som.fx.toque(); escolhida = g.dataset.cidade; IR.mapa(Object.keys(REGIOES).find((k) => REGIOES[k].cidades.includes(escolhida))); });

// ---- controles ----
const TEC = { ArrowUp: 'cima', KeyW: 'cima', ArrowDown: 'baixo', KeyS: 'baixo', ArrowLeft: 'esq', KeyA: 'esq', ArrowRight: 'dir', KeyD: 'dir', Space: 'turbo', KeyN: 'nitro', ShiftLeft: 'nitro', ShiftRight: 'nitro' };
const soltaTudo = () => { jogo.tecla = {}; jogo.toque = { e: 0, d: 0, turbo: 0, freio: 0, nitro: 0 }; for (const b of document.querySelectorAll('.ctl')) b.classList.remove('on'); dedos.clear(); };
addEventListener('keydown', (e) => { som.acorda(); const correndo = !atual; if (e.code === 'KeyP' || e.code === 'Escape') { e.preventDefault(); if (e.repeat) return; if (atual === 'pausa') IR.continua(); else if (correndo) IR.pausa(); return; } if (!correndo) return; if (e.code === 'KeyR' && !e.repeat) jogo.tecla.volta = 1; const k = TEC[e.code]; if (k) { e.preventDefault(); jogo.tecla[k] = 1; if (jogo.ehToque && !matchMedia('(pointer:coarse)').matches) modoToque(false); } });
addEventListener('keyup', (e) => { const k = TEC[e.code]; if (k) jogo.tecla[k] = 0; });
const dedos = new Map();
function modoToque(v) { jogo.ehToque = v; document.body.classList.toggle('toque', v); }
function onde(x, y) { // área generosa: metade esquerda dirige, direita tem turbo e freio
  for (const b of document.querySelectorAll('.ctl')) { const r = b.getBoundingClientRect(), f = 14; if (x > r.left - f && x < r.right + f && y > r.top - f && y < r.bottom + f) return b.dataset.c; } const e = el.bEsq.getBoundingClientRect(), d = el.bDir.getBoundingClientRect(); if (y > e.top - 90 && x < d.right + 60) return x < (e.right + d.left) / 2 ? 'e' : 'd'; return null; }
function mapa() { const t = { e: 0, d: 0, turbo: 0, freio: 0, nitro: 0 }; for (const v of dedos.values()) if (v) t[v] = 1; jogo.toque = t; for (const b of document.querySelectorAll('.ctl')) b.classList.toggle('on', !!t[b.dataset.c]); }
hud.addEventListener('pointerdown', (e) => { som.acorda(); if (e.target.closest('.real')) return; if (e.pointerType !== 'mouse') modoToque(true); else return; e.preventDefault(); dedos.set(e.pointerId, onde(e.clientX, e.clientY)); mapa(); });
addEventListener('pointermove', (e) => { if (!dedos.has(e.pointerId)) return; dedos.set(e.pointerId, onde(e.clientX, e.clientY)); mapa(); });
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, (e) => { if (dedos.delete(e.pointerId)) mapa(); });
addEventListener('pointerdown', () => som.acorda(), { capture: true }); addEventListener('touchend', () => som.acorda(), { passive: true });
for (const n of ['gesturestart', 'dblclick', 'contextmenu']) document.addEventListener(n, (e) => e.preventDefault()); document.addEventListener('touchmove', (e) => { if (!e.target.closest('.folha,.regs')) e.preventDefault(); }, { passive: false }); let ut = 0; document.addEventListener('touchend', (e) => { const t = Date.now(); if (t - ut < 330 && !e.target.closest('button')) e.preventDefault(); ut = t; }, { passive: false });
el.bPausa.addEventListener('click', () => IR.pausa()); el.bVolta.addEventListener('click', () => { jogo.tecla.volta = 1; });
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (!atual) IR.pausa(); som.dorme(true); } else if (atual !== 'pausa') som.dorme(false); }); addEventListener('blur', () => { soltaTudo(); if (!atual) IR.pausa(); });

// ---- começo ----
async function comeca() {
  try { await Promise.race([Promise.all([document.fonts.load('40px Shrikhand'), document.fonts.load('600 16px Barlow')]), new Promise((r) => setTimeout(r, 1500))]); } catch (e) {}
  som.op.som = SV.op.som; som.op.musica = SV.op.musica;
  try { jogo = new Jogo($('#jogo'), ui); } catch (e) { el.carrega.innerHTML = '<p>Este navegador não conseguiu ligar os gráficos do jogo. Abra no Chrome ou no Safari atualizado e confira se a aceleração de vídeo está ligada.</p>'; return; }
  ler.liga({ abre, fotos, fases: FASES, fase: () => fase, aberta, ir: (n) => IR[n]() }); modoToque(matchMedia('(pointer:coarse)').matches); window.__rota = { get jogo() { return jogo; }, IR, get SV() { return SV; }, ui, FASES, CARROS, oficina, ler };
  fase = (SV.fase && acha(SV.fase) && aberta(acha(SV.fase)) && acha(SV.fase)) || fase; const px = venceu(fase) && FASES.find((f) => aberta(f) && !venceu(f)); if (px) fase = px;
  window.__rota.vai = vai; Object.defineProperty(window.__rota, 'fase', { get: () => fase }); jogo.carrega(fase); IR.inicio(); el.carrega.remove(); let ant = performance.now(); if (/[?&]teste/.test(location.search)) return; const q = (t) => { const d = Math.max(0, (t - ant) / 1000); ant = t; jogo.quadro(d); requestAnimationFrame(q); }; requestAnimationFrame(q);
}
comeca();
