import { FASES } from './fases.js';
import { Jogo } from './jogo.js';
import { CARROS, PINTURAS } from './carros.js';
import { FIGURAS } from './figuras.js';
import * as som from './som.js';
import { SV, salva, apaga } from './salvo.js';

const $ = (q) => document.querySelector(q), tela = $('#tela'), hud = $('#hud'), el = {}; for (const e of document.querySelectorAll('[id]')) el[e.id] = e;
const tempo = (t) => { const m = Math.floor(t / 60), s = t - m * 60; return `${m}:${s.toFixed(1).padStart(4, '0').replace('.', ',')}`; };
const hexa = (c) => '#' + c.toString(16).padStart(6, '0'), moeda = (n) => `<span class="moeda">${FIGURAS.moeda}<b>${n}</b></span>`;
const PREMIO = [60, 45, 35, 25, 18, 12]; let fase = FASES[0], jogo, atual = '', respondeu = false, pend = null;
const prog = (id) => SV.fases[id] ||= { estrelas: [0, 0, 0], recorde: 0, vezes: 0 };
const estrelas = (e, cl = '') => `<span class="estrelas ${cl}">${e.map((v) => `<i class="${v ? 'on' : ''}">${FIGURAS.estrela}</i>`).join('')}</span>`;

// ---- o que a corrida mostra ----
const ui = {
  conta(t) { const c = el.conta; c.textContent = t; c.classList.remove('vai'); void c.offsetWidth; c.classList.add('vai'); },
  volta(v, n) { ui.aviso(v === n ? 'Última volta!' : `Volta ${v} de ${n}`, v === n); },
  aviso(t, forte) { const a = el.aviso; a.textContent = t; a.className = 'mostra' + (forte ? ' forte' : ''); clearTimeout(ui.ta); ui.ta = setTimeout(() => a.className = '', 2300); },
  placa(t) { if (ui.pl === t) return; ui.pl = t; el.placa.classList.toggle('mostra', !!t); if (t) el.placaT.textContent = t; },
  socorro(t) { if (ui.so === t) return; ui.so = t; el.socorro.hidden = !t; el.socorroT.textContent = t === 'contra' ? 'Você está na contramão' : 'Ficou preso?'; },
  pegou(n) { el.hMoedas.innerHTML = moeda(n); const m = el.hMoedas; m.classList.remove('pula'); void m.offsetWidth; m.classList.add('pula'); },
  chegada(p) { ui.aviso(p === 1 ? 'Você venceu!' : p <= 3 ? `Pódio! ${p}º lugar` : `Chegou em ${p}º`, 1); ui.placa(''); ui.socorro(''); hud.classList.add('acabou'); },
  hud(j) {
    const c = j.eu; if (ui.p !== j.pos) { ui.p = j.pos; el.hPos.innerHTML = `${j.pos || 6}<small>º</small>`; } const v = Math.min(fase.voltas, Math.max(1, Math.floor(c.prog / j.pista.L) + 1)); if (ui.v !== v) { ui.v = v; el.hVolta.textContent = `Volta ${v}/${fase.voltas}`; }
    el.barra.style.transform = `scaleX(${c.turbo})`; const n = c.derrapa ? c.nivel : 0; if (ui.n !== n) { ui.n = n; el.turboCx.dataset.nivel = n; } const ch = c.turbo > .3; if (ui.ch !== ch) { ui.ch = ch; el.turboCx.classList.toggle('pronto', ch); el.bTurbo.classList.toggle('pronto', ch); }
    ui.q = (ui.q || 0) + 1; if (ui.q % 3) return; el.hTempo.textContent = tempo(j.modo === 'contagem' ? 0 : j.t);
    const g = el.mini.getContext('2d'); g.clearRect(0, 0, 220, 220); g.drawImage(j.miniBase, 0, 0); for (const k of [...j.carros].reverse()) { const [x, y] = j.mt(k.x, k.z); g.beginPath(); g.arc(x, y, k.eu ? 11 : 7, 0, 7); g.fillStyle = k.eu ? '#ffc629' : hexa(k.cor); g.fill(); g.lineWidth = k.eu ? 4 : 2; g.strokeStyle = k.eu ? '#12324a' : '#fff'; g.stroke(); }
  },
  resultado(r) { premia(r); },
};
// ---- navegação ----
function abre(nome, html, classe = '') { atual = nome; tela.className = `aberta ${nome} ${classe}`; tela.innerHTML = html; tela.scrollTop = 0; const f = tela.querySelector('[data-foco]'); if (f && !jogo.ehToque) f.focus({ preventScroll: true }); }
function fecha() { atual = ''; tela.className = ''; tela.innerHTML = ''; }
const IR = {
  inicio() {
    hud.hidden = true; jogo.vitrine = false; if (jogo.modo !== 'menu') jogo.prepara('menu'); som.toca('viola'); som.ritmo(.86); const p = prog(fase.id), n = SV.figurinhas.length;
    abre('inicio', `<div class="placaRota"><h1>Rota Brasil</h1><p>De Goiânia às 27 capitais</p></div>
    <nav><button class="principal" data-ir="cartao" data-foco><span>Correr em ${fase.nome}</span>${p.vezes ? estrelas(p.estrelas) : '<em>Fase 1, primeira parada</em>'}</button>
    <div class="trio"><button data-ir="album">Álbum<em>${n} de ${fase.figurinhas.length}</em></button><button data-ir="garagem">Garagem<em>${moeda(SV.moedas)}</em></button><button data-ir="ajustes">Ajustes<em>Som e controles</em></button></div></nav>`);
  },
  cartao() {
    abre('cartao', `<section class="folha verde"><header><p>${fase.estado}, ${'região ' + 'Centro-Oeste'}</p><h2>Bem-vindo a ${fase.nome}</h2></header>
    <ul class="curio">${fase.cartao.map((t) => `<li>${t}</li>`).join('')}</ul><p class="pistaTes"><b>Tesouro cultural:</b> ${fase.dicaTesouro}</p>
    <div class="niveis" role="radiogroup" aria-label="Dificuldade">${[['facil', 'Passeio', 'O carro ajuda a ficar na pista'], ['normal', 'Corrida', 'Disputa equilibrada'], ['dificil', 'Craque', 'Rivais bem mais rápidos']].map(([k, n, d]) => `<button role="radio" aria-checked="${SV.op.nivel === k}" data-nivel="${k}">${n}<em>${d}</em></button>`).join('')}</div>
    <footer><button class="fraco" data-ir="inicio">Voltar</button><button class="principal" data-ir="largar" data-foco>Largar</button></footer></section>`);
  },
  largar() { fecha(); som.paraMusica(); hud.hidden = false; hud.classList.remove('acabou'); for (const k of ['p', 'v', 'n', 'ch', 'pl', 'so']) ui[k] = null; el.placa.classList.remove('mostra'); el.socorro.hidden = true; el.aviso.className = ''; el.hMoedas.innerHTML = moeda(0); jogo.tecla = {}; jogo.vitrine = false; jogo.pos = 6; document.activeElement && document.activeElement.blur(); jogo.prepara('contagem'); },
  pausa() { if (jogo.modo !== 'corrida' && jogo.modo !== 'contagem') return; jogo.pausado = true; soltaTudo(); som.carro(-1); som.dorme(true); abre('pausa', `<section class="folha pequena"><h2>Pausa</h2><button class="principal" data-ir="continua" data-foco>Continuar</button><button data-ir="deNovo">Recomeçar a corrida</button><button data-som="som">${SV.op.som ? 'Desligar o som' : 'Ligar o som'}</button><button data-ir="sair">Sair para o início</button></section>`); },
  continua() { fecha(); som.dorme(false); jogo.pausado = false; },
  deNovo() { som.dorme(false); jogo.pausado = false; IR.largar(); }, sair() { som.dorme(false); jogo.pausado = false; som.paraMusica(); jogo.modo = 'nada'; IR.inicio(); },
  pergunta() {
    const pr = prog(fase.id), k = (SV.perg[fase.id] || 0) % fase.perguntas.length, q = fase.perguntas[k]; respondeu = false; const ord = q.o.map((t, i) => [t, i]); for (let i = ord.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[ord[i], ord[j]] = [ord[j], ord[i]]; }
    abre('pergunta', `<section class="folha pequena"><h2>${q.p}</h2><div class="opcoes">${ord.map(([t, i]) => `<button data-resp="${i}">${t}</button>`).join('')}</div><p class="retorno" aria-live="polite">Acertar vale 30 moedas.</p><footer hidden><button class="principal" data-ir="depois">Continuar</button></footer></section>`); pend.q = q; void pr;
  },
  depois() { if (pend && pend.novas.length) IR.novas(); else IR.fim(); },
  novas() { const n = pend.novas; abre('novas', `<section class="folha"><h2>${n.length > 1 ? 'Figurinhas novas!' : 'Figurinha nova!'}</h2><div class="cromos">${n.map((id, i) => cromo(fase.figurinhas.find((f) => f.id === id), 1, i)).join('')}</div><footer><button class="principal" data-ir="fim" data-foco>Colar no álbum</button></footer></section>`); som.fx.certo(); },
  fim() { const e = prog(fase.id).estrelas, leve = pend && pend.pos > 4 && SV.op.nivel !== 'facil', falta = !e[2] ? 'Falta achar o tesouro escondido.' : !e[1] ? 'Falta chegar entre os três primeiros.' : 'Goiânia completa! A próxima parada é Campo Grande, em breve.'; abre('fim', `<section class="folha pequena"><h2>${fase.nome}</h2>${estrelas(e, 'grande')}<p>${falta}</p>${leve ? '<button data-ir="passeio">Correr no modo Passeio, com ajuda na direção</button>' : ''}<button class="principal" data-ir="largar" data-foco>Correr de novo</button><button data-ir="album">Ver o álbum</button><button data-ir="garagem">Garagem ${moeda(SV.moedas)}</button><button data-ir="sair">Início</button></section>`); jogo.modo === 'fim' && som.toca('viola'); },
  passeio() { SV.op.nivel = 'facil'; salva(); IR.largar(); },
  album() { const F = fase.figurinhas; abre('album', `<section class="folha"><header class="linha"><h2>Álbum</h2><p>${fase.nome}: ${SV.figurinhas.length} de ${F.length}</p></header><div class="cromos">${F.map((f) => cromo(f, SV.figurinhas.includes(f.id))).join('')}</div><footer><button class="principal" data-ir="sair" data-foco>Voltar</button></footer></section>`); SV.vistas = [...SV.figurinhas]; salva(); },
  garagem(ver) {
    if (jogo.modo !== 'menu') jogo.prepara('menu'); jogo.vitrine = true; const c = CARROS.find((k) => k.id === (ver || SV.carro)); garagem = c.id; const tem = SV.carros.includes(c.id), b = (n, v) => `<li><span>${n}</span><i><b style="width:${v}%"></b></i></li>`; const vit = { carro: SV.carro };
    SV.carro = c.id; jogo.trocaCarro(); if (!tem) SV.carro = vit.carro;
    abre('garagem', `<section class="folha lateral"><header class="linha"><h2>Garagem</h2>${moeda(SV.moedas)}</header><div class="escolhe">${CARROS.map((k) => `<button data-carro="${k.id}" aria-pressed="${k.id === c.id}">${k.nome}<em>${SV.carros.includes(k.id) ? (k.id === SV.carro ? 'Em uso' : 'Seu') : moeda(k.preco)}</em></button>`).join('')}</div>
    <p>${c.d}</p><ul class="barras">${b('Velocidade', 40 + (c.st.v - .985) * 900)}${b('Curva', 35 + (c.st.g - .98) * 480)}${b('Turbo', 40 + (c.st.t - 1) * 300)}${b('Terra', 30 + (c.st.terra - .9) * 160)}</ul>
    ${tem ? '' : `<button class="principal" data-compra="${c.id}" ${SV.moedas < c.preco ? 'disabled' : ''}>${SV.moedas < c.preco ? `Faltam ${c.preco - SV.moedas} moedas` : `Comprar por ${c.preco} moedas`}</button>`}
    <h3>Pintura</h3><div class="tintas">${PINTURAS.map((q) => `<button data-cor="${q.id}" aria-pressed="${q.id === SV.cor}" aria-label="${q.nome}${SV.cores.includes(q.id) ? '' : `, ${q.preco} moedas`}" ${!SV.cores.includes(q.id) && SV.moedas < q.preco ? 'disabled' : ''}><i style="background:${hexa(q.cor)}"></i>${SV.cores.includes(q.id) ? '' : `<small>${q.preco}</small>`}</button>`).join('')}</div>
    <footer><button class="${tem ? 'principal' : ''}" data-ir="sairGaragem">Pronto</button></footer></section>`);
  },
  sairGaragem() { jogo.trocaCarro(); jogo.modo = 'nada'; IR.inicio(); },
  ajustes() { const o = SV.op, L = (k, n, d) => `<button role="switch" aria-checked="${!!o[k]}" data-op="${k}"><span>${n}<em>${d}</em></span><i></i></button>`; abre('ajustes', `<section class="folha pequena"><h2>Ajustes</h2>${L('som', 'Som', 'Tudo: motor, efeitos e música')}${L('musica', 'Música', 'Só a trilha')}${L('gira', 'Câmera gira com o carro', 'Desligue se a tela girando incomodar')}${L('alta', 'Câmera alta', 'Vê a pista mais de cima')}${L('leve', 'Gráficos leves', 'Ligue se o jogo engasgar no seu aparelho')}${L('auto', 'Acelerar sozinho', 'No celular já é assim')}${L('tremor', 'Tela treme nas batidas', 'Desligue para uma imagem mais calma')}${L('vibra', 'Vibração', 'Só em aparelhos Android')}<button class="fraco" data-ir="apagar">Apagar meu progresso</button><footer><button class="principal" data-ir="inicio" data-foco>Pronto</button></footer></section>`); },
  apagar() { abre('ajustes', `<section class="folha pequena"><h2>Apagar tudo?</h2><p>Moedas, carrinhos, estrelas e figurinhas voltam ao começo. Não dá para desfazer.</p><button class="principal" data-ir="ajustes" data-foco>Manter meu progresso</button><button data-ir="apagaJa">Apagar meu progresso</button></section>`); },
  apagaJa() { apaga(); som.op.som = SV.op.som; som.op.musica = SV.op.musica; som.aplica(); jogo.trocaCarro(); IR.inicio(); },
};
let garagem = '';
function cromo(f, tem, i = 0) { return `<article class="cromo ${tem ? '' : 'falta'} ${f.tesouro ? 'ouro' : ''}" style="--i:${i}"><div>${tem ? FIGURAS[f.id] : '<span>?</span>'}</div><p class="tipo">${f.tipo}</p><h3>${tem ? f.nome : f.tesouro ? 'Tesouro escondido' : 'Ainda não colada'}</h3><p>${tem ? f.t : f.tesouro ? 'Ache o tesouro durante a corrida.' : 'Termine a corrida para ganhar.'}</p></article>`; }
function premia(r) {
  const p = prog(fase.id), antes = [...p.estrelas], ganho = [1, r.pos <= 3 ? 1 : 0, r.tesouro ? 1 : 0]; p.estrelas = p.estrelas.map((v, i) => v || ganho[i] ? 1 : 0); const rec = !p.recorde || r.tempo < p.recorde; const novoRec = rec && p.vezes > 0; if (rec) p.recorde = +r.tempo.toFixed(2); p.vezes++;
  const premio = PREMIO[r.pos - 1], tes = r.tesouro && !antes[2] ? 50 : 0, total = r.moedas + premio + tes; SV.moedas += total; const novas = fase.figurinhas.filter((f) => (!f.tesouro || r.tesouro) && !SV.figurinhas.includes(f.id)).map((f) => f.id); SV.figurinhas.push(...novas); salva(); pend = { novas, pos: r.pos };
  const nomes = ['Terminar', 'Pódio', 'Tesouro']; hud.hidden = true;
  abre('resultado', `<section class="folha larga"><div class="lugar"><strong>${r.pos}<small>º</small></strong><p>${r.pos === 1 ? 'Vitória em ' + fase.nome + '!' : r.pos <= 3 ? 'Você subiu ao pódio!' : 'Chegou! O pódio vai até o 3º lugar.'}</p><div class="tres">${nomes.map((n, i) => `<div class="${p.estrelas[i] ? 'on' : ''} ${p.estrelas[i] && !antes[i] ? 'nova' : ''}" style="--i:${i}">${FIGURAS.estrela}<span>${n}</span></div>`).join('')}</div></div>
  <div class="contas"><ol>${r.rank.map((c, i) => `<li class="${c.eu ? 'eu' : ''}"><b>${i + 1}</b><i style="background:${hexa(c.cor)}"></i><span>${c.nome}</span><em>${tempo(c.tempo)}</em></li>`).join('')}</ol><dl><dt>Melhor volta</dt><dd>${tempo(r.melhorVolta)}</dd>${novoRec ? '<dt>Recorde novo</dt><dd>' + tempo(r.tempo) + '</dd>' : ''}<dt>Coletadas na pista</dt><dd>${r.moedas}</dd><dt>Prêmio pelo ${r.pos}º lugar</dt><dd>${premio}</dd>${tes ? '<dt>Tesouro</dt><dd>50</dd>' : ''}<dt class="tot">Total</dt><dd class="tot">${moeda(total)}</dd></dl><footer><button class="principal" data-ir="pergunta" data-foco>Continuar</button></footer></div></section>`);
}
function responde(b) {
  if (respondeu) return; respondeu = true; const q = pend.q, i = +b.dataset.resp, ok = i === q.c; for (const o of tela.querySelectorAll('[data-resp]')) { o.disabled = true; if (+o.dataset.resp === q.c) o.classList.add('certa'); else if (o === b) o.classList.add('errada'); }
  if (ok) { SV.moedas += 30; som.fx.certo(); } else som.fx.errado(); SV.perg[fase.id] = (SV.perg[fase.id] || 0) + 1; salva(); tela.querySelector('.retorno').innerHTML = `<b>${ok ? 'Certo! Mais 30 moedas.' : 'Não foi dessa vez.'}</b> ${q.e}`; const f = tela.querySelector('footer'); f.hidden = false; if (!jogo.ehToque) f.firstElementChild.focus();
}
tela.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b || b.disabled) return; som.acorda(); const d = b.dataset; if (d.resp) return responde(b); som.fx.toque();
  if (d.ir) IR[d.ir](); else if (d.nivel) { SV.op.nivel = d.nivel; salva(); for (const o of tela.querySelectorAll('[data-nivel]')) o.setAttribute('aria-checked', o === b); }
  else if (d.op) { SV.op[d.op] = !SV.op[d.op]; b.setAttribute('aria-checked', SV.op[d.op]); salva(); if (d.op === 'leve') jogo.qualidade(); som.op.som = SV.op.som; som.op.musica = SV.op.musica; som.aplica(); }
  else if (d.som) { SV.op.som = !SV.op.som; som.op.som = SV.op.som; som.aplica(); salva(); b.textContent = SV.op.som ? 'Desligar o som' : 'Ligar o som'; }
  else if (d.carro) { if (SV.carros.includes(d.carro)) { SV.carro = d.carro; salva(); } mantem(() => IR.garagem(d.carro)); }
  else if (d.compra) { const c = CARROS.find((k) => k.id === d.compra); if (SV.moedas >= c.preco) { SV.moedas -= c.preco; SV.carros.push(c.id); SV.carro = c.id; salva(); som.fx.certo(); IR.garagem(c.id); } }
  else if (d.cor) { const q = PINTURAS.find((k) => k.id === d.cor); if (!SV.cores.includes(q.id)) { if (SV.moedas < q.preco) return; SV.moedas -= q.preco; SV.cores.push(q.id); som.fx.certo(); } SV.cor = q.id; salva(); mantem(() => IR.garagem(garagem)); }
});
function mantem(f) { const y = tela.firstElementChild.scrollTop; f(); tela.firstElementChild.scrollTop = y; }

// ---- controles ----
const TEC = { ArrowUp: 'cima', KeyW: 'cima', ArrowDown: 'baixo', KeyS: 'baixo', ArrowLeft: 'esq', KeyA: 'esq', ArrowRight: 'dir', KeyD: 'dir', Space: 'turbo' };
const soltaTudo = () => { jogo.tecla = {}; jogo.toque = { e: 0, d: 0, turbo: 0, freio: 0 }; for (const b of document.querySelectorAll('.ctl')) b.classList.remove('on'); dedos.clear(); };
addEventListener('keydown', (e) => { som.acorda(); const correndo = !atual; if (e.code === 'KeyP' || e.code === 'Escape') { e.preventDefault(); if (e.repeat) return; if (atual === 'pausa') IR.continua(); else if (correndo) IR.pausa(); return; } if (!correndo) return; if (e.code === 'KeyR' && !e.repeat) jogo.tecla.volta = 1; const k = TEC[e.code]; if (k) { e.preventDefault(); jogo.tecla[k] = 1; if (jogo.ehToque && !matchMedia('(pointer:coarse)').matches) modoToque(false); } });
addEventListener('keyup', (e) => { const k = TEC[e.code]; if (k) jogo.tecla[k] = 0; });
const dedos = new Map();
function modoToque(v) { jogo.ehToque = v; document.body.classList.toggle('toque', v); }
function onde(x, y) { // área generosa: metade esquerda dirige, direita tem turbo e freio
  for (const b of document.querySelectorAll('.ctl')) { const r = b.getBoundingClientRect(), f = 14; if (x > r.left - f && x < r.right + f && y > r.top - f && y < r.bottom + f) return b.dataset.c; } const e = el.bEsq.getBoundingClientRect(), d = el.bDir.getBoundingClientRect(); if (y > e.top - 90 && x < d.right + 60) return x < (e.right + d.left) / 2 ? 'e' : 'd'; return null; }
function mapa() { const t = { e: 0, d: 0, turbo: 0, freio: 0 }; for (const v of dedos.values()) if (v) t[v] = 1; jogo.toque = t; for (const b of document.querySelectorAll('.ctl')) b.classList.toggle('on', !!t[b.dataset.c]); }
hud.addEventListener('pointerdown', (e) => { som.acorda(); if (e.target.closest('.real')) return; if (e.pointerType !== 'mouse') modoToque(true); else return; e.preventDefault(); dedos.set(e.pointerId, onde(e.clientX, e.clientY)); mapa(); });
addEventListener('pointermove', (e) => { if (!dedos.has(e.pointerId)) return; dedos.set(e.pointerId, onde(e.clientX, e.clientY)); mapa(); });
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, (e) => { if (dedos.delete(e.pointerId)) mapa(); });
addEventListener('pointerdown', () => som.acorda(), { capture: true }); addEventListener('touchend', () => som.acorda(), { passive: true });
for (const n of ['gesturestart', 'dblclick', 'contextmenu']) document.addEventListener(n, (e) => e.preventDefault()); document.addEventListener('touchmove', (e) => { if (!e.target.closest('.folha')) e.preventDefault(); }, { passive: false }); let ut = 0; document.addEventListener('touchend', (e) => { const t = Date.now(); if (t - ut < 330 && !e.target.closest('button')) e.preventDefault(); ut = t; }, { passive: false });
el.bPausa.addEventListener('click', () => IR.pausa()); el.bVolta.addEventListener('click', () => { jogo.tecla.volta = 1; });
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (!atual) IR.pausa(); som.dorme(true); } else if (atual !== 'pausa') som.dorme(false); }); addEventListener('blur', () => { soltaTudo(); if (!atual) IR.pausa(); });

// ---- começo ----
async function comeca() {
  try { await Promise.race([Promise.all([document.fonts.load('40px Shrikhand'), document.fonts.load('600 16px Barlow')]), new Promise((r) => setTimeout(r, 1500))]); } catch (e) {}
  som.op.som = SV.op.som; som.op.musica = SV.op.musica;
  try { jogo = new Jogo($('#jogo'), ui); } catch (e) { el.carrega.innerHTML = '<p>Este navegador não conseguiu ligar os gráficos do jogo. Abra no Chrome ou no Safari atualizado e confira se a aceleração de vídeo está ligada.</p>'; return; }
  modoToque(matchMedia('(pointer:coarse)').matches); window.__rota = { get jogo() { return jogo; }, IR, get SV() { return SV; }, ui };
  jogo.carrega(fase); IR.inicio(); el.carrega.remove(); let ant = performance.now(); if (/[?&]teste/.test(location.search)) return; const q = (t) => { const d = Math.max(0, (t - ant) / 1000); ant = t; jogo.quadro(d); requestAnimationFrame(q); }; requestAnimationFrame(q);
}
comeca();
