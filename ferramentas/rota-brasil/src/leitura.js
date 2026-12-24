// O ouro da história: ler os três capítulos de uma capital e acertar o quiz é o único jeito de ganhar ouro.
import { HISTORIAS } from './historias.js';
import { FIGURAS } from './figuras.js';
import { filo, QUADRINHOS } from './coruja.js';
import * as som from './som.js';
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
const cidade = (id) => D.fases.find((f) => f.id === id), proxima = () => D.fases.find((f) => D.aberta(f) && !sabida(f.id));
export const convite = (id) => sabida(id) ? '' : `<button class="lerja" data-hist="${id}"><i>${filo({ olha: 2 })}</i><span>${bits(id) & TENTOU ? 'Reler a história' : 'Ler a história'}<em>e responder ao quiz</em></span>${ouro('+' + podeAinda(id))}</button>`;
export const resumo = () => `${D.fases.filter((f) => sabida(f.id)).length} de ${D.fases.length}`;
export const contaComo = (depois) => { if (SV.viuOuro) return false; quadro(0, depois); return true; }; // a explicação aparece sozinha uma vez

let aoFim = 'historias';
function quadro(i, depois) {
  if (depois) aoFim = depois; const q = QUADRINHOS[i], ult = i === QUADRINHOS.length - 1;
  D.abre('conto', `<section class="folha livro"><div class="arte">${q.arte}</div><div class="texto"><h2>O ouro da história</h2><p class="fala">${q.t}</p><div class="pontos" role="img" aria-label="Quadro ${i + 1} de ${QUADRINHOS.length}">${QUADRINHOS.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div><footer>${i ? `<button class="fraco" data-quadro="${i - 1}">Voltar</button>` : '<button class="fraco" data-quadro="fim">Pular</button>'}<button class="principal" data-quadro="${ult ? 'fim' : i + 1}" data-foco>${ult ? 'Entendi!' : 'Próximo'}</button></footer></div></section>`);
}
const lembra = (de) => { if (['inicio', 'cartao', 'garagem', 'fim', 'mapa'].includes(de)) origem = de; };
export function historias(de) {
  lembra(de); if (contaComo('historias')) return;
  const p = proxima(), algum = D.fases.some((f) => sabida(f.id)), feita = SV.revisao === hoje(), ab = D.fases.filter(D.aberta), fe = D.fases.length - ab.length;
  D.abre('historias', `<section class="folha"><header class="linha"><h2>Histórias</h2>${ouro(SV.ouro)}</header>
  <div class="recado"><i>${filo({ olha: 2 })}</i><p>${p ? 'Leia, responda e leve o ouro. Só assim eu abro o baú!' : fe ? 'Você já sabe tudo daqui! Corra para abrir a próxima capital.' : 'Você conhece o Brasil inteiro. Que orgulho!'}</p><button class="fraco" data-ir="comoFunciona">Como funciona?</button></div>
  <button class="revisa" data-ir="revisao" ${algum && !feita ? '' : 'disabled'}><span>Desafio do dia<em>${feita ? 'Feito! Amanhã tem outro.' : algum ? 'Cinco perguntas do que você já leu' : 'Abre quando você completar um quiz'}</em></span>${feita ? '' : ouro('+' + 5 * POR_REVISAO)}</button>
  <div class="estante">${ab.map((f) => { const s = sabida(f.id); return `<button data-hist="${f.id}" class="${s ? 'lida' : ''} ${f === p ? 'vez' : ''}"><span>${f.nome}<em>${s ? 'Completa. Ler de novo' : bits(f.id) & TENTOU ? `Acertou ${certas(f.id)} de 4` : 'História nova'}</em></span><u class="certos">${[0, 1, 2, 3].map((i) => `<i class="${bits(f.id) >> i & 1 ? 'on' : ''}"></i>`).join('')}</u></button>`; }).join('')}</div>
  ${fe ? `<p class="faltam">${fe > 1 ? `Mais ${fe} histórias abrem` : 'Mais uma história abre'} quando você corre e destrava as próximas capitais.</p>` : ''}
  <footer><button class="fraco" data-ir="voltaLeitura">Voltar</button>${p ? `<button class="principal" data-hist="${p.id}" data-foco>Ler ${p.nome}</button>` : ''}</footer></section>`);
}
export const voltaLeitura = () => D.ir(origem);
export const comoFunciona = () => quadro(0, 'historias');
export function historia(id, de) { lembra(de); if (contaComo('h:' + id)) return; cid = id; relendo = false; capitulo(0); }

function capitulo(i, soEste) { // a página só vira depois de um tempinho na primeira leitura
  const f = cidade(cid), h = HISTORIAS[cid], [tit, txt, k] = h.c[i], g = f.figurinhas[k], ult = i === 2 || soEste, espera = !(bits(cid) & LEU) || relendo, seg = Math.round(txt.split(' ').length / 7);
  D.abre('conto', `<section class="folha livro"><div class="arte foto">${FIGURAS[g.id] && FIGURAS[g.id].replace('<svg ', '<svg class="fundo" preserveAspectRatio="xMidYMid slice" ') + FIGURAS[g.id] || `<img data-m="${g.m}" data-t="${g.tipo}" alt="">`}<span class="legenda">${g.nome}</span></div><div class="texto"><p class="onde">${f.nome}, capítulo ${i + 1} de 3</p><h2>${tit}</h2><p class="hist">${txt}</p><footer>${i && !soEste ? `<button class="fraco" data-cap="${i - 1}">Voltar</button>` : '<button class="fraco" data-ir="historias">Sair</button>'}<button class="principal ${espera ? 'enche' : ''}" style="--s:${seg}s" ${espera ? 'disabled' : ''} data-cap="${ult ? 'quiz' : i + 1}" ${soEste ? 'data-so="1"' : ''} data-foco>${ult && !(soEste && fila.length) ? 'Fazer o quiz' : 'Virar a página'}</button></footer></div></section>`); D.fotos();
  clearTimeout(relogio); if (espera) relogio = setTimeout(() => { const b = document.querySelector('#tela .enche'); if (b) { b.disabled = false; b.classList.remove('enche'); } }, seg * 1000);
}
function comecaQuiz() {
  const h = HISTORIAS[cid], faltam = [0, 1, 2, 3].filter((i) => !(bits(cid) >> i & 1)); marca(cid, LEU); if (!faltam.length) { salva(); return fimTreino(); }
  quiz = { dia: false, primeira: !(bits(cid) & TENTOU), l: mistura(faltam).map((i) => ({ id: cid, i, q: h.q[i] })), n: 0, ganho: 0, errou: [] }; marca(cid, TENTOU); salva(); pergunta();
}
function fimTreino() { D.abre('conto fim', `<section class="folha pequena festaH"><div class="filoG">${filo({ feliz: 1 })}</div><h2>Que bom rever!</h2><p>O baú de ${cidade(cid).nome} já é seu. Escolha outra história para ganhar mais ouro.</p><button class="principal" data-ir="historias" data-foco>Ver histórias</button></section>`); }
export function revisao() {
  const l = D.fases.filter((f) => sabida(f.id)).flatMap((f) => HISTORIAS[f.id].q.map((q, i) => ({ id: f.id, i, q }))); if (!l.length || SV.revisao === hoje()) return historias();
  SV.revisao = hoje(); salva(); quiz = { dia: true, l: mistura(l).slice(0, 5), n: 0, ganho: 0, errou: [] }; pergunta();
}
function pergunta() {
  const { q, id } = quiz.l[quiz.n], n = quiz.l.length; quiz.feita = false;
  D.abre('pergunta quiz', `<section class="folha pequena"><header class="linha"><p class="onde">${cidade(id).nome}, pergunta ${quiz.n + 1} de ${n}</p>${ouro(SV.ouro)}</header><div class="recado pede"><i>${filo({ olha: 4 })}</i><h2>${q[0]}</h2></div><div class="opcoes">${mistura([1, 2, 3]).map((k) => `<button data-quiz="${k}">${q[k]}</button>`).join('')}</div><p class="retorno" aria-live="polite">Acertar vale ${quiz.dia ? POR_REVISAO : POR_CERTA} de ouro.</p><footer hidden><button class="principal" data-ir="segueQuiz">Continuar</button></footer></section>`);
}
function responde(b) {
  if (!quiz || quiz.feita) return; quiz.feita = true; const p = quiz.l[quiz.n], k = +b.dataset.quiz, ok = k === 1, v = quiz.dia ? POR_REVISAO : POR_CERTA;
  for (const o of document.querySelectorAll('#tela [data-quiz]')) { o.disabled = true; if (o === b) o.classList.add(ok ? 'certa' : 'errada'); else if (quiz.dia && +o.dataset.quiz === 1) o.classList.add('certa'); } // no quiz da capital a resposta certa não aparece: é preciso reler
  const cap = p.q[4], tit = HISTORIAS[p.id].c[cap - 1][0]; let t;
  if (ok) { SV.ouro += v; quiz.ganho += v; if (!quiz.dia) marca(p.id, 1 << p.i); salva(); som.fx.tesouro(); t = `<b>Certo! Mais ${v} de ouro.</b>`; const m = document.querySelector('#tela .ouroH'); m.querySelector('b').textContent = SV.ouro; m.classList.add('pula'); }
  else { quiz.errou.push(cap); som.fx.errado(); t = quiz.dia ? '<b>Não foi dessa vez.</b> A certa está em verde.' : `<b>Não foi dessa vez.</b> A resposta está no capítulo ${cap}: ${tit}.`; }
  document.querySelector('#tela .retorno').innerHTML = t; document.querySelector('#tela .pede i').innerHTML = filo(ok ? { feliz: 1 } : { olha: -4 }); const f = document.querySelector('#tela footer'); f.hidden = false; f.firstElementChild.focus({ preventScroll: true });
}
export function segueQuiz() {
  if (!quiz) return historias(); if (++quiz.n < quiz.l.length) return pergunta();
  const { dia, ganho, errou, primeira } = quiz, bis = !dia && primeira && !errou.length; if (bis) { SV.ouro += BONUS; marca(cid, BIS); } salva();
  const tot = ganho + (bis ? BONUS : 0), nome = !dia && cidade(cid).nome, caps = [...new Set(errou)].sort(), px = proxima(); relendo = true; if (tot) som.fx.certo();
  D.abre('conto fim', `${tot ? `<div class="chuva" aria-hidden="true">${Array.from({ length: 16 }, (_, i) => `<i style="--x:${(i * 41 + 6) % 97}%;--d:${(i * .17 % 1.6).toFixed(2)}s">${FIGURAS.ouro}</i>`).join('')}</div>` : ''}<section class="folha pequena festaH"><div class="filoG">${filo(tot ? { feliz: 1 } : { livro: 1 })}</div><h2>${bis ? 'Baú aberto, tudo de primeira!' : dia ? 'Desafio do dia feito!' : !errou.length ? `Baú de ${nome} aberto!` : tot ? 'Quase lá!' : 'Vamos reler juntos?'}</h2>
  <p class="somaH">${tot ? `Você ganhou ${ouro(tot)}` : 'Desta vez o baú ficou fechado.'}</p><p>${dia ? 'Amanhã tem perguntas novas.' : bis ? `40 pelas respostas e ${BONUS} de bônus por acertar as quatro de primeira.` : errou.length ? `Ainda há ${errou.length * POR_CERTA} de ouro no baú. Leia de novo o capítulo ${caps.join(' e o ').replace(/ e o (?=.* e o )/g, ', o ')} e tente outra vez.` : 'As quatro respostas estão certas. Muito bem!'}</p>
  <div class="botoes">${errou.length && !dia ? `<button class="principal" data-reler="${caps.join(',')}" data-foco>Reler ${caps.length > 1 ? 'os capítulos' : 'o capítulo ' + caps[0]}</button>` : px && !dia ? `<button class="principal" data-hist="${px.id}" data-foco>Próxima história: ${px.nome}</button>` : ''}<button ${errou.length || px ? '' : 'class="principal"'} data-ir="garagem">Gastar na garagem</button><button class="fraco" data-ir="${origem === 'cartao' ? 'voltaLeitura' : 'historias'}">${origem === 'cartao' ? 'Voltar para a corrida' : 'Ver histórias'}</button></div></section>`); quiz = null;
}
let fila = []; // capítulos que faltam reler antes de tentar de novo
export function clicaLeitura(d, b, de) { // devolve true se o toque era da leitura
  if (d.quiz) responde(b);
  else if (d.hist) historia(d.hist, de);
  else if (d.quadro) { if (d.quadro !== 'fim') quadro(+d.quadro); else { SV.viuOuro = 1; salva(); aoFim.startsWith('h:') ? historia(aoFim.slice(2)) : D.ir(aoFim); } }
  else if (d.reler) { fila = d.reler.split(',').map((c) => c - 1); relendo = true; capitulo(fila.shift(), true); }
  else if (d.cap) { if (d.so && fila.length) capitulo(fila.shift(), true); else if (d.cap === 'quiz') comecaQuiz(); else capitulo(+d.cap); }
  else return false; return true;
}
