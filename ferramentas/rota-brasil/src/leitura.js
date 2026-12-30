// O ouro da história: ler os três capítulos de uma capital e acertar o quiz é o único jeito de ganhar ouro.
import { HISTORIAS } from './historias.js';
import { FIGURAS } from './figuras.js';
import { filo, QUADRINHOS } from './coruja.js';
import { RELEMBRE } from './prova.js';
import { CARROS } from './carros.js';
import { montada } from './garagem.js';
import * as voz from './voz.js';
import * as som from './som.js';
import { conta } from './missoes.js';
import { SV, salva } from './salvo.js';

export const POR_CERTA = 10, BONUS = 10, POR_REVISAO = 4, TOTAL = 4 * POR_CERTA + BONUS;
const TUDO = 15, BIS = 16, TENTOU = 32, LEU = 64; // SV.saber[cidade]: 4 bits de respostas certas + bônus + já tentou + já leu
export const ouro = (n) => `<span class="moeda ouroH">${FIGURAS.ouro}<b>${n}</b></span>`;
const bits = (id) => SV.saber[id] | 0, certas = (id) => [0, 1, 2, 3].filter((i) => bits(id) >> i & 1).length, marca = (id, b) => { SV.saber[id] = bits(id) | b; };
export const sabida = (id) => (bits(id) & TUDO) === TUDO;
export const ganhoDe = (id) => certas(id) * POR_CERTA + (bits(id) & BIS ? BONUS : 0);
const podeAinda = (id) => (4 - certas(id)) * POR_CERTA + (bits(id) & TENTOU ? 0 : BONUS);
const hoje = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const mistura = (l) => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[l[i], l[j]] = [l[j], l[i]]; } return l; };

// D: { abre, fotos, fases, aberta, fase(), ir(nome) }
let D, origem = 'inicio', cid = '', quiz = null, relendo = false, relogio = 0;
export const liga = (aj) => { D = aj; };
export const superDe = (id) => CARROS.find((c) => c.super === id && !SV.carros.includes(c.id)); // supercarro que ainda dá para ganhar nesta cidade
const cidade = (id) => D.fases.find((f) => f.id === id), proxima = () => [...D.fases].sort((a, b) => (b.pais === D.fase().pais) - (a.pais === D.fase().pais)).find((f) => D.aberta(f) && (!sabida(f.id) || superDe(f.id)));
// ---- ouvir: lê a tela em voz alta e marca a frase da vez ----
let frases = []; const limpa = (t) => t.replace(/<[^>]+>/g, '');
const emFrases = (t) => t.match(/[^.!?]+[.!?]+/g).map((q) => q.trim()); // as histórias não têm ponto no meio de número
const falavel = (t) => emFrases(t).map((q, i) => `<span data-f="${i}">${q}</span>`).join(' ');
const ouvir = (l) => { frases = l; return voz.tem() ? `<button class="ouvir" data-ouvir="1" aria-pressed="false">${ALTO}<span>Ouvir</span></button>` : ''; };
const ALTO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l6-5v16l-6-5H3z"/><path d="M16 8.5q3 3.5 0 7M18.5 5.5q6 6.5 0 13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
function le() { const q = (s) => document.querySelector('#tela ' + s), b = q('.ouvir'); if (!b) return; const pinta = (v) => { b.setAttribute('aria-pressed', v); b.querySelector('span').textContent = v ? 'Parar' : 'Ouvir'; }; pinta(true);
  voz.fala(frases, (i) => { for (const e of document.querySelectorAll('#tela [data-f]')) e.classList.toggle('lendo', +e.dataset.f === i); if (i < 0 && b.isConnected) pinta(false); }, () => { if (b.isConnected) { pinta(false); b.querySelector('span').textContent = 'Sem voz neste aparelho'; b.disabled = true; } }); }
const continua = () => { if (voz.ligada) le(); }; // quem pediu para ouvir segue ouvindo nas próximas páginas
const o = (c) => c.art || 'o';
const premioC = (c) => `<img data-m="${montada(c.id)}" alt="">`;
export const convite = (id) => superDe(id) ? `<button class="lerja super" data-hist="${id}"><i>${premioC(superDe(id))}</i><span>Ganhe ${o(superDe(id))} ${superDe(id).nome}<em>Passe na prova da história</em></span></button>` : sabida(id) ? '' : `<button class="lerja" data-hist="${id}"><i>${filo({ olha: 2 })}</i><span>${bits(id) & TENTOU ? 'Reler a história' : 'Ler a história'}<em>e responder ao quiz</em></span>${ouro('+' + podeAinda(id))}</button>`;
export const resumo = () => `${D.fases.filter((f) => sabida(f.id)).length} de ${D.fases.length}`;
export const contaComo = (depois) => { if (SV.viuOuro) return false; quadro(0, depois); return true; }; // a explicação aparece sozinha uma vez

let aoFim = 'historias';
function quadro(i, depois) {
  if (depois) aoFim = depois; const q = QUADRINHOS[i], ult = i === QUADRINHOS.length - 1;
  D.abre('conto', `<section class="folha livro"><div class="arte">${q.arte}</div><div class="texto"><div class="linha"><h2>O ouro da história</h2>${ouvir(emFrases(q.t))}</div><p class="fala">${falavel(q.t)}</p><div class="pontos" role="img" aria-label="Quadro ${i + 1} de ${QUADRINHOS.length}">${QUADRINHOS.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div><footer>${i ? `<button class="fraco" data-quadro="${i - 1}">Voltar</button>` : '<button class="fraco" data-quadro="fim">Pular</button>'}<button class="principal" data-quadro="${ult ? 'fim' : i + 1}" data-foco>${ult ? 'Entendi!' : 'Próximo'}</button></footer></div></section>`); continua();
}
const lembra = (de) => { if (['inicio', 'cartao', 'garagem', 'fim', 'mapa'].includes(de)) origem = de; };
export function historias(de) {
  prova = null; voz.desliga();  lembra(de); if (contaComo('historias')) return;
  const p = proxima(), algum = D.fases.some((f) => sabida(f.id)), feita = SV.revisao === hoje(), ab = D.fases.filter(D.aberta).sort((a, b) => (b.pais === D.fase().pais) - (a.pais === D.fase().pais)), fe = D.fases.length - ab.length;
  D.abre('historias', `<section class="folha"><header class="linha"><h2>Histórias</h2>${ouro(SV.ouro)}</header>
  <div class="recado"><i>${filo({ olha: 2 })}</i><p>${p ? 'Leia ou ouça, responda e leve o ouro. Cinco cidades escondem supercarros!' : fe ? 'Você já sabe tudo daqui! Corra para abrir a próxima cidade.' : 'Você já sabe a história de todas as cidades. Que orgulho!'}</p><button class="fraco" data-ir="comoFunciona">Como funciona?</button></div>
  <button class="revisa" data-ir="revisao" ${algum && !feita ? '' : 'disabled'}><span>Desafio do dia<em>${feita ? 'Feito! Amanhã tem outro.' : algum ? 'Cinco perguntas do que você já leu' : 'Abre quando você completar um quiz'}</em></span>${feita ? '' : ouro('+' + 5 * POR_REVISAO)}</button>
  <div class="estante">${ab.map((f) => { const s = sabida(f.id); return `<button data-hist="${f.id}" class="${s ? 'lida' : ''} ${f === p ? 'vez' : ''}"><span>${f.nome}<em>${s ? 'Completa. Ler de novo' : bits(f.id) & TENTOU ? `Acertou ${certas(f.id)} de 4` : 'História nova'}</em>${superDe(f.id) ? `<b class="vale">Vale ${o(superDe(f.id))} ${superDe(f.id).nome}</b>` : ''}</span>${superDe(f.id) ? premioC(superDe(f.id)) : ''}<u class="certos">${[0, 1, 2, 3].map((i) => `<i class="${bits(f.id) >> i & 1 ? 'on' : ''}"></i>`).join('')}</u></button>`; }).join('')}</div>
  ${fe ? `<p class="faltam">${fe > 1 ? `Mais ${fe} histórias abrem` : 'Mais uma história abre'} quando você corre e destrava as próximas cidades.</p>` : ''}
  <footer><button class="fraco" data-ir="voltaLeitura">Voltar</button>${p ? `<button class="principal" data-hist="${p.id}" data-foco>Ler ${p.nome}</button>` : ''}</footer></section>`); D.fotos();
}
export const voltaLeitura = () => D.ir(origem);
export const comoFunciona = () => quadro(0, 'historias');
export function historia(id, de) { lembra(de); if (contaComo('h:' + id)) return; cid = id; relendo = false; prova = null; voz.desliga(); superDe(id) ? abreProva() : capitulo(0); }

// ---- prova do supercarro: lê, relembra, e no fim acerta as quatro seguidas ----
let prova = null; // { car, fase: 'le' | 'final' }
function abreProva() {
  const c = superDe(cid), f = cidade(cid); prova = { car: c, fase: 'le', tentou: 0 };
  D.abre('conto', `<section class="folha livro"><div class="arte foto">${premioC(c)}<span class="legenda">${c.nome}</span></div><div class="texto"><p class="onde">Prova do supercarro, ${f.nome}</p><h2>Ouro nenhum compra ${o(c)} ${c.nome}</h2><ol class="passos"><li><b>Leia ou ouça</b> três capítulos sobre ${f.nome}.</li><li><b>Relembre</b> cada um completando uma frase.</li><li><b>Acerte as quatro</b> perguntas finais, uma depois da outra.</li></ol><p>Errou? Releia o trecho e tente de novo, quantas vezes quiser.</p><footer><button class="fraco" data-ir="voltaLeitura">Agora não</button><button class="principal" data-cap="0" data-foco>Começar</button></footer></div></section>`); D.fotos();
}
function relembra(i) {
  const [fr, ...op] = RELEMBRE[cid][i], ord = mistura([0, 1, 2]);
  D.abre('pergunta quiz', `<section class="folha pequena"><header class="linha"><p class="onde">Relembre o capítulo ${i + 1}</p>${ouvir([fr.replace('___', 'o quê?').replace('o quê?.', 'o quê?'), ...ord.map((k) => op[k] + '.')])}</header><div class="recado pede"><i>${filo({ olha: 4 })}</i><h2 class="lacuna">${fr.replace('___', '<u></u>')}</h2></div><div class="opcoes">${ord.map((k) => `<button data-lacuna="${k}">${op[k]}</button>`).join('')}</div><p class="retorno" aria-live="polite">Que pedaço está faltando?</p><footer hidden></footer></section>`); prova.i = i; prova.feita = false; continua();
}
function respondeLacuna(b) {
  if (!prova || prova.feita) return; prova.feita = true; voz.cala(); const ok = b.dataset.lacuna === '0', i = prova.i; for (const o of document.querySelectorAll('#tela [data-lacuna]')) { o.disabled = true; if (o === b) o.classList.add(ok ? 'certa' : 'errada'); }
  if (ok) document.querySelector('#tela .lacuna u').textContent = RELEMBRE[cid][i][1]; ok ? som.fx.certo() : som.fx.errado(); document.querySelector('#tela .pede i').innerHTML = filo(ok ? { feliz: 1 } : { olha: -4 }); document.querySelector('#tela .retorno').innerHTML = ok ? '<b>Isso mesmo!</b> Você guardou o capítulo.' : '<b>Ainda não.</b> Volte ao capítulo e procure esse pedaço.';
  const f = document.querySelector('#tela footer'); f.innerHTML = `<button class="principal" data-cap="${ok ? (i < 2 ? i + 1 : 'final') : i}">${ok ? (i < 2 ? 'Próximo capítulo' : 'Prova final') : 'Reler o capítulo'}</button>`; f.hidden = false; f.firstElementChild.focus({ preventScroll: true });
}
function provaFinal() {
  prova.fase = 'final'; prova.tentou++; const primeira = !(bits(cid) & TENTOU); marca(cid, TENTOU | LEU); if (prova.tentou === 1) conta({ historias: 1 }); salva();
  quiz = { dia: false, prova: true, primeira, l: mistura([0, 1, 2, 3]).map((i) => ({ id: cid, i, q: HISTORIAS[cid].q[i] })), n: 0, ganho: 0, errou: [] }; pergunta();
}
function ganhaCarro() {
  const c = prova.car, bis = quiz.primeira && !(bits(cid) & BIS); if (bis) { SV.ouro += BONUS; marca(cid, BIS); } SV.carros.push(c.id); SV.carro = c.id; salva(); prova = quiz = null; som.fx.especial(); som.fx.certo();
  const falta = CARROS.filter((k) => k.super && !SV.carros.includes(k.id)).map((k) => cidade(k.super).nome);
  D.abre('conto fim', `<div class="chuva" aria-hidden="true">${Array.from({ length: 16 }, (_, i) => `<i style="--x:${(i * 41 + 6) % 97}%;--d:${(i * .17 % 1.6).toFixed(2)}s">${FIGURAS.ouro}</i>`).join('')}</div><section class="folha livro ganhou"><div class="arte foto">${premioC(c)}</div><div class="texto"><p class="onde">Você aprendeu a história de ${cidade(cid).nome}</p><h2>${o(c).toUpperCase()} ${c.nome} é ${c.art ? 'sua' : 'seu'}!</h2><p class="hist">${c.d}</p><p>${falta.length ? `Ainda há supercarros em ${falta.join(', ').replace(/, ([^,]*)$/, ' e $1')}.` : 'Os cinco supercarros da história são seus. Que coleção!'}</p><footer><button class="fraco" data-ir="historias">Ver histórias</button><button class="principal" data-ir="garagem" data-foco>Ver na garagem</button></footer></div></section>`); D.fotos();
}

function capitulo(i, soEste) { // a página só vira depois de um tempinho na primeira leitura
  const f = cidade(cid), h = HISTORIAS[cid], [tit, txt, k] = h.c[i], g = f.figurinhas[k], ult = i === 2 || soEste, espera = !(bits(cid) & LEU) || relendo || prova, seg = Math.round(txt.split(' ').length / 7);
  D.abre('conto', `<section class="folha livro"><div class="arte foto">${FIGURAS[g.id] && FIGURAS[g.id].replace('<svg ', '<svg class="fundo" preserveAspectRatio="xMidYMid slice" ') + FIGURAS[g.id] || `<img data-m="${g.m}" data-t="${g.tipo}" alt="">`}<span class="legenda">${g.nome}</span></div><div class="texto"><div class="linha"><p class="onde">${f.nome}, capítulo ${i + 1} de 3</p>${ouvir(emFrases(txt))}</div><h2>${tit}</h2><p class="hist">${falavel(txt)}</p><footer>${i && !soEste && !prova ? `<button class="fraco" data-cap="${i - 1}">Voltar</button>` : '<button class="fraco" data-ir="historias">Sair</button>'}<button class="principal ${espera ? 'enche' : ''}" style="--s:${seg}s" ${espera ? 'disabled' : ''} data-cap="${prova ? (prova.fase === 'final' ? 'final' : 'rel' + i) : ult ? 'quiz' : i + 1}" ${soEste ? 'data-so="1"' : ''} data-foco>${prova ? (prova.fase === 'final' ? 'Tentar a prova de novo' : 'Relembrar') : ult && !(soEste && fila.length) ? 'Fazer o quiz' : 'Virar a página'}</button></footer></div></section>`); D.fotos(); continua();
  clearTimeout(relogio); if (espera) relogio = setTimeout(() => { const b = document.querySelector('#tela .enche'); if (b) { b.disabled = false; b.classList.remove('enche'); } }, seg * 1000);
}
function comecaQuiz() {
  const h = HISTORIAS[cid], faltam = [0, 1, 2, 3].filter((i) => !(bits(cid) >> i & 1)); marca(cid, LEU); conta({ historias: 1 }); if (!faltam.length) { salva(); return fimTreino(); }
  quiz = { dia: false, primeira: !(bits(cid) & TENTOU), l: mistura(faltam).map((i) => ({ id: cid, i, q: h.q[i] })), n: 0, ganho: 0, errou: [] }; marca(cid, TENTOU); salva(); pergunta();
}
function fimTreino() { D.abre('conto fim', `<section class="folha pequena festaH"><div class="filoG">${filo({ feliz: 1 })}</div><h2>Que bom rever!</h2><p>O baú de ${cidade(cid).nome} já é seu. Escolha outra história para ganhar mais ouro.</p><button class="principal" data-ir="historias" data-foco>Ver histórias</button></section>`); }
export function revisao() {
  const l = D.fases.filter((f) => sabida(f.id)).flatMap((f) => HISTORIAS[f.id].q.map((q, i) => ({ id: f.id, i, q }))); if (!l.length || SV.revisao === hoje()) return historias();
  SV.revisao = hoje(); conta({ revisoes: 1 }); quiz = { dia: true, l: mistura(l).slice(0, 5), n: 0, ganho: 0, errou: [] }; pergunta();
}
function pergunta() {
  const { q, id } = quiz.l[quiz.n], n = quiz.l.length, ord = mistura([1, 2, 3]); quiz.feita = false;
  D.abre('pergunta quiz', `<section class="folha pequena"><header class="linha"><p class="onde">${quiz.prova ? 'Prova final' : cidade(id).nome}, pergunta ${quiz.n + 1} de ${n}</p>${ouvir([q[0], ...ord.map((k) => q[k] + '.')])}${ouro(SV.ouro)}</header><div class="recado pede"><i>${filo({ olha: 4 })}</i><h2>${q[0]}</h2></div><div class="opcoes">${ord.map((k) => `<button data-quiz="${k}">${q[k]}</button>`).join('')}</div><p class="retorno" aria-live="polite">${quiz.prova ? `Acerte as quatro seguidas para levar ${o(prova.car)} ${prova.car.nome}.` : `Acertar vale ${quiz.dia ? POR_REVISAO : POR_CERTA} de ouro.`}</p><footer hidden><button class="principal" data-ir="segueQuiz">Continuar</button></footer></section>`); continua();
}
function responde(b) {
  if (!quiz || quiz.feita) return; quiz.feita = true; const p = quiz.l[quiz.n], k = +b.dataset.quiz, ok = k === 1, v = quiz.dia ? POR_REVISAO : bits(p.id) >> p.i & 1 ? 0 : POR_CERTA; voz.cala();
  for (const o of document.querySelectorAll('#tela [data-quiz]')) { o.disabled = true; if (o === b) o.classList.add(ok ? 'certa' : 'errada'); else if (quiz.dia && +o.dataset.quiz === 1) o.classList.add('certa'); } // no quiz da capital a resposta certa não aparece: é preciso reler
  const cap = p.q[4], tit = HISTORIAS[p.id].c[cap - 1][0]; let t;
  if (ok) { SV.ouro += v; quiz.ganho += v; if (!quiz.dia) marca(p.id, 1 << p.i); salva(); som.fx.tesouro(); t = v ? `<b>Certo! Mais ${v} de ouro.</b>` : '<b>Certo!</b>'; const m = document.querySelector('#tela .ouroH'); m.querySelector('b').textContent = SV.ouro; m.classList.add('pula'); }
  else { quiz.errou.push(cap); som.fx.errado(); t = quiz.dia ? '<b>Não foi dessa vez.</b> A certa está em verde.' : `<b>Não foi dessa vez.</b> A resposta está no capítulo ${cap}: ${tit}.${quiz.prova ? ' Releia e a prova recomeça.' : ''}`; if (quiz.prova) document.querySelector('#tela footer button').textContent = 'Reler o capítulo'; }
  document.querySelector('#tela .retorno').innerHTML = t; document.querySelector('#tela .pede i').innerHTML = filo(ok ? { feliz: 1 } : { olha: -4 }); const f = document.querySelector('#tela footer'); f.hidden = false; f.firstElementChild.focus({ preventScroll: true });
}
export function segueQuiz() {
  if (!quiz) return historias(); if (quiz.prova && quiz.errou.length) { const c = quiz.errou[0] - 1; quiz = null; return capitulo(c, true); } if (++quiz.n < quiz.l.length) return pergunta(); if (quiz.prova) return ganhaCarro();
  const { dia, ganho, errou, primeira } = quiz, bis = !dia && primeira && !errou.length; if (bis) { SV.ouro += BONUS; marca(cid, BIS); } salva();
  const tot = ganho + (bis ? BONUS : 0), nome = !dia && cidade(cid).nome, caps = [...new Set(errou)].sort(), px = proxima(); relendo = true; if (tot) som.fx.certo();
  D.abre('conto fim', `${tot ? `<div class="chuva" aria-hidden="true">${Array.from({ length: 16 }, (_, i) => `<i style="--x:${(i * 41 + 6) % 97}%;--d:${(i * .17 % 1.6).toFixed(2)}s">${FIGURAS.ouro}</i>`).join('')}</div>` : ''}<section class="folha pequena festaH"><div class="filoG">${filo(tot ? { feliz: 1 } : { livro: 1 })}</div><h2>${bis ? 'Baú aberto, tudo de primeira!' : dia ? 'Desafio do dia feito!' : !errou.length ? `Baú de ${nome} aberto!` : tot ? 'Quase lá!' : 'Vamos reler juntos?'}</h2>
  <p class="somaH">${tot ? `Você ganhou ${ouro(tot)}` : 'Desta vez o baú ficou fechado.'}</p><p>${dia ? 'Amanhã tem perguntas novas.' : bis ? `40 pelas respostas e ${BONUS} de bônus por acertar as quatro de primeira.` : errou.length ? `Ainda há ${errou.length * POR_CERTA} de ouro no baú. Leia de novo o capítulo ${caps.join(' e o ').replace(/ e o (?=.* e o )/g, ', o ')} e tente outra vez.` : 'As quatro respostas estão certas. Muito bem!'}</p>
  <div class="botoes">${errou.length && !dia ? `<button class="principal" data-reler="${caps.join(',')}" data-foco>Reler ${caps.length > 1 ? 'os capítulos' : 'o capítulo ' + caps[0]}</button>` : px && !dia ? `<button class="principal" data-hist="${px.id}" data-foco>Próxima história: ${px.nome}</button>` : ''}<button ${errou.length || px ? '' : 'class="principal"'} data-ir="garagem">Gastar na garagem</button><button class="fraco" data-ir="${origem === 'cartao' ? 'voltaLeitura' : 'historias'}">${origem === 'cartao' ? 'Voltar para a corrida' : 'Ver histórias'}</button></div></section>`); quiz = null;
}
let fila = []; // capítulos que faltam reler antes de tentar de novo
export function clicaLeitura(d, b, de) { // devolve true se o toque era da leitura
  if (d.quiz) responde(b);
  else if (d.lacuna) respondeLacuna(b);
  else if (d.ouvir) { if (b.getAttribute('aria-pressed') === 'true') { voz.desliga(); b.setAttribute('aria-pressed', false); b.querySelector('span').textContent = 'Ouvir'; for (const e of document.querySelectorAll('#tela .lendo')) e.classList.remove('lendo'); } else le(); }
  else if (d.hist) historia(d.hist, de);
  else if (d.quadro) { if (d.quadro !== 'fim') quadro(+d.quadro); else { SV.viuOuro = 1; salva(); aoFim.startsWith('h:') ? historia(aoFim.slice(2)) : D.ir(aoFim); } }
  else if (d.reler) { fila = d.reler.split(',').map((c) => c - 1); relendo = true; capitulo(fila.shift(), true); }
  else if (d.cap) { if (d.so && fila.length) capitulo(fila.shift(), true); else if (d.cap === 'quiz') comecaQuiz(); else if (d.cap === 'final') provaFinal(); else if (d.cap.startsWith('rel')) relembra(+d.cap[3]); else capitulo(+d.cap); }
  else return false; return true;
}
