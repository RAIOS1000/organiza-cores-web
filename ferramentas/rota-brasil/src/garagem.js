import { REGIOES } from './fases.js';
// A garagem: escolher carro, comprar peças, regular, trocar rodas e visual. Tocar mostra no carro; comprar é outro toque.
import { CARROS, PINTURAS } from './carros.js';
import { fabrica, PECAS, REGULA, RODAS, CORES_RODA, AROS, VISUAL, LUZES, ACABA, LENDAS, LANCHAS, temItem, ganhaItem, temCarro, nomeRegiao, nivel, monta, visual, efeitos, potencia, acha } from './oficina.js';
import * as enf from './enfeites.js';
import * as som from './som.js';
import { SV, salva } from './salvo.js';

const ABAS = [['carros', 'Carros'], ['pecas', 'Motor e nitro'], ['regula', 'Regulagem'], ['rodas', 'Rodas'], ['luzes', 'Luzes de LED'], ['visual', 'Visual'], ['pintura', 'Pintura'], ['lancha', 'Lancha'], ['festa', 'Festa e buzina']];
const hexa = (c) => '#' + c.toString(16).padStart(6, '0'), n01 = (v, a, b) => Math.max(4, Math.min(100, (v - a) / (b - a) * 100));
let aba = 'carros', ver = '', grupo = 'asa', luz = 'friso', prova = null, sala = 'rastro', provaE = null, D; // provaE = enfeite de prata ainda não comprado; prova = { g, id } ainda não comprado
export const montada = (id) => 'carro:' + id + '|' + JSON.stringify([monta(id), SV.cor]); // a foto muda quando o carro muda
export const abreGaragem = (aj) => { D = aj; aba = 'carros'; ver = SV.carro; prova = provaE = null; desenha(); };

function barras(e, f) { // f: como ficaria com a compra
  const L = [['Velocidade', 'v', .96, 1.18], ['Arrancada', 'ac', .75, 2.4], ['Curva', 'g', .93, 1.3], ['Turbo', 't', .9, 1.56], ['Terra', 'terra', .75, 2]];
  return `<ul class="barras">${L.map(([n, k, a, b]) => `<li><span>${n}</span><i>${f && f[k] > e[k] + .001 ? `<b class="mais" style="width:${n01(f[k], a, b)}%"></b>` : ''}<b style="width:${n01(Math.min(e[k], f ? f[k] : 9), a, b)}%"></b></i></li>`).join('')}</ul>`;
}
const cartao = (g, q, dentro = '', extra = '') => { const m = monta(SV.carro), usado = (prova?.g === g ? prova.id : g === 'cor' ? m.cor || fabrica(SV.carro).cor || SV.cor : g === 'lancha' ? SV.lancha : g === 'acaba' ? visual(SV.carro).acaba : m[g] || fabrica(SV.carro)[g] || D.padrao(g)) === q.id, tem = temItem(g, q.id); return `<button data-item="${g}:${q.id}" aria-pressed="${usado}" class="${tem ? '' : 'loja'} ${extra}">${dentro}<span>${q.nome}</span>${tem ? '' : D.ouro(q.preco)}</button>`; };
const grade = (g, l, f = () => '', cl = '') => `<div class="escolhe ${cl}">${l.map((q) => cartao(g, q, f(q))).join('')}</div>`;
const amostra = (q) => q.cor === undefined ? '<i class="cor vazia"></i>' : `<i class="cor" style="background:${q.cor2 === undefined ? hexa(q.cor) : `linear-gradient(120deg,${hexa(q.cor)} 25%,${hexa(q.cor2)} 78%)`}"></i>`;

const todasDe = (r) => (REGIOES[r].pais ? `todas as cidades d${{ '': 'e' }[REGIOES[r].art] || REGIOES[r].art || 'o'} ` : 'todas as capitais do ') + nomeRegiao(r);
const ordem = (c) => c.super ? 1 : c.premio ? 3 : c.preco ? 2 : 0;
const CONTEUDO = {
  carros() {
    const c = CARROS.find((k) => k.id === ver), l = [...CARROS].sort((a, b) => ordem(a) - ordem(b) || a.preco - b.preco);
    return `<div class="resumo"><h3>${c.nome}</h3><b>${potencia(efeitos(c.id))} cv</b></div>
    <div class="escolhe carros fila">${l.map((k) => { const t = temCarro(k.id); return `<button data-carro="${k.id}" aria-pressed="${k.id === ver}" class="${t ? '' : 'loja'} ${k.super ? 'super' : ''}"><img data-m="${montada(k.id)}" alt=""><span>${k.nome}</span>${t ? `<em>${k.id === SV.carro ? 'Em uso' : 'Seu'}</em>` : k.super ? '<em>Só na prova</em>' : k.premio ? '<em>Prêmio</em>' : D.ouro(k.preco)}</button>`; }).join('')}</div>${barras(efeitos(c.id))}<p>${c.d}</p>`;
  },
  pecas() {
    const e = efeitos(SV.carro), cr = CARROS.find((k) => k.id === SV.carro); return `<div class="resumo"><h3>${cr.nome}</h3><b>${potencia(e)} cv</b></div><p>${cr.maximo ? `${cr.nome} já tem tudo no máximo. As peças daqui servem nos seus outros carros.` : 'Moedas da corrida compram peças. Elas servem em todos os seus carros.'}</p>
    <div class="pecas">${PECAS.map((q) => { const n = nivel(q.id), p = q.preco[n]; return `<div><span><b>${q.nome}</b><em>${q.id === 'nitro' ? `${n + 1} por corrida` : q.d}</em><i class="pinos">${[0, 1, 2].map((i) => `<u class="${i < n ? 'on' : ''}"></u>`).join('')}</i></span>${p ? `<button data-peca="${q.id}" ${SV.moedas < p ? 'disabled' : ''} aria-label="${q.nome}, nível ${n + 1}, ${p} moedas">${D.moeda(p)}</button>` : '<em class="cheio">No máximo</em>'}</div>`; }).join('')}</div>`;
  },
  regula() {
    const m = monta(SV.carro), e = efeitos(SV.carro); return `<div class="resumo"><h3>${CARROS.find((k) => k.id === SV.carro).nome}</h3><b>${potencia(e)} cv</b></div>${barras(e)}<p>De graça: mude à vontade.</p>
    ${REGULA.map((r) => { const a = m[r.id] || 'media'; return `<h3>${r.nome}</h3><div class="niveis" role="radiogroup" aria-label="${r.nome}">${r.op.map(([id, n, d]) => `<button role="radio" aria-checked="${a === id}" data-regula="${r.id}:${id}">${n}<em>${d}</em></button>`).join('')}</div>`; }).join('')}`;
  },
  rodas() { return `<h3>Modelo</h3>${grade('roda', RODAS, (q) => `<img data-m="roda:${q.id}" alt="">`, 'carros fila')}<h3>Cor</h3>${grade('corRoda', CORES_RODA, amostra, 'cores fila')}<h3>Tamanho</h3>${grade('aro', AROS, undefined, 'fila')}`; },
  visual() {
    const g = VISUAL.find((q) => q.id === grupo) || VISUAL[0], m = monta(SV.carro), num = m.num ?? visual(SV.carro).num;
    return `<div class="cidades">${[...VISUAL, { id: 'numero', nome: 'Número' }].map((q) => `<button data-grupo="${q.id}" aria-pressed="${q.id === grupo}">${q.nome}</button>`).join('')}</div>${grupo === 'numero' ? `<div class="numero"><button data-num="-10" aria-label="Menos dez">−10</button><button data-num="-1" aria-label="Menos um">−1</button><strong>${num}</strong><button data-num="1" aria-label="Mais um">+1</button><button data-num="10" aria-label="Mais dez">+10</button></div><p>O número aparece na porta, no capô e na placa.</p>` : grade(g.id, g.itens, g.cores ? amostra : undefined, g.cores ? 'cores fila' : '')}`;
  },
  luzes() {
    const g = LUZES.find((q) => q.id === luz); return `<div class="cidades">${LUZES.map((q) => `<button data-luz="${q.id}" aria-pressed="${q.id === luz}">${q.nome}</button>`).join('')}</div>${grade(g.id, g.itens, g.cores ? amostra : undefined, g.cores ? 'cores fila' : 'fila')}${g.d ? `<p>${g.d}</p>` : ''}`;
  },
  festa() { // tudo aqui é pago com prata
    const g = enf.ENFEITES.find((q) => q.id === sala), uso = provaE || enf.usando(sala);
    return `<div class="cidades">${enf.ENFEITES.map((q) => `<button data-sala="${q.id}" aria-pressed="${q.id === sala}">${q.nome}</button>`).join('')}</div><p>${g.d} Toque para experimentar.</p><div class="escolhe">${g.itens.map((q) => { const t = enf.temEnfeite(sala, q.id); return `<button data-enfeite="${q.id}" aria-pressed="${uso === q.id}" class="${t ? '' : 'loja'}"><span>${q.nome}</span>${t ? '' : D.moeda(q.preco)}</button>`; }).join('')}</div>`;
  },
  pintura() { const so = !!fabrica(SV.carro).cor; return `<h3>${so ? 'Cores que só este carro tem' : 'Cor'}</h3>${grade('cor', PINTURAS.filter((q) => so ? q.so === SV.carro : !q.so), amostra, 'cores fila')}<h3>Acabamento</h3>${grade('acaba', ACABA.filter((q) => !LENDAS.includes(q)), undefined, 'fila')}<h3>Pinturas lendárias</h3><p>Elas se mexem bem devagar. Prêmio para quem já leu bastante.</p>${grade('acaba', LENDAS, (q) => `<img data-m="lenda:${q.id}|${montada(SV.carro)}" alt="">`, 'carros fila lendas')}`; },
  lancha() { return `<p>A Relâmpago do Mar leva o seu carro de um continente a outro. Escolha a roupa dela.</p>${grade('lancha', LANCHAS, (q) => `<img data-m="lancha:${q.id}|${montada(SV.carro)}" alt="">`, 'barcos')}`; },
};
function pe() { // botão de compra sempre à vista
  if (aba === 'festa') { if (!provaE) return ''; const q = enf.enfeite(sala, provaE), f = q.preco - SV.moedas; return f > 0 ? `<p class="ganhe">Faltam ${f} moedas para ${q.nome}. Corra para juntar mais!</p>` : `<button class="principal" data-enfeita="1">Comprar por ${D.moeda(q.preco)}</button>`; }
  let c = '', p = 0, n = '';
  if (aba === 'carros' && !temCarro(ver)) { const q = CARROS.find((k) => k.id === ver); if (q.super) { const f = D.cidadeDe(q.super); return f.aberta ? `<button class="principal" data-hist="${q.super}">Fazer a prova de ${f.nome}</button>` : `<p class="ganhe">Chegue a ${f.nome} no mapa para fazer a prova deste carro.</p>`; } if (q.premio) return `<p class="ganhe">Vença ${q.premio === 'final' ? 'a grande final' : todasDe(q.premio)} para ganhar.</p>`; c = `data-compra="${q.id}"`; p = q.preco; n = q.nome; }
  if (prova) { const q = acha(prova.g, prova.id); c = 'data-leva="1"'; p = q.preco; }
  if (!c) return ''; const falta = p - SV.ouro; return falta > 0 ? `<button class="principal" data-ir="historias">${D.ouro(`Faltam ${falta}`)} <span>Ler e ganhar</span></button>` : `<button class="principal" ${c}>Comprar por ${D.ouro(p)}</button>`;
}
export function desenha(guarda) {
  const f = document.querySelector('#tela.garagem .folha'), y = guarda && f ? f.scrollTop : 0, xs = guarda && f ? [...f.querySelectorAll('.abas,.cidades,.fila')].map((q) => q.scrollLeft) : [];
  D.jogo().hora.poe(aba === 'luzes' ? 'noite' : SV.op.hora); // luz se escolhe no escuro
  D.jogo().trocaCarro(aba === 'carros' ? ver : SV.carro, prova ? { [prova.g]: prova.id } : undefined);
  D.abre('garagem', `<section class="folha lateral"><header class="linha"><h2>Garagem</h2><button class="saldo" data-ir="historias" aria-label="${SV.ouro} de ouro. Ganhar mais lendo">${D.ouro(SV.ouro)}</button><span class="saldo">${D.moeda(SV.moedas)}</span><button class="sai" data-ir="sairGaragem">Pronto</button></header><nav class="abas" role="tablist">${ABAS.map(([k, n]) => `<button role="tab" data-aba="${k}" aria-selected="${k === aba}">${n}</button>`).join('')}</nav>${CONTEUDO[aba]()}${(() => { const b = pe(); return b && `<footer>${b}</footer>`; })()}</section>`);
  const g = document.querySelector('#tela .folha'); g.scrollTop = y; const c = [...g.querySelectorAll('.abas,.cidades,.fila')]; c.forEach((q, i) => { q.scrollLeft = xs[i] || 0; const s = !guarda && q.querySelector('[aria-selected=true],[aria-pressed=true]'); if (s) { const a = s.offsetLeft - q.offsetLeft; if (a < q.scrollLeft || a + s.offsetWidth > q.scrollLeft + q.clientWidth) q.scrollLeft = a - 40; } }); D.fotos();
}
const paga = (p, com = 'ouro') => { if (SV[com] < p) return false; SV[com] -= p; som.fx.certo(); return true; };
export function clica(d) { // devolve true se o toque era da garagem
  if (d.aba) { aba = d.aba; prova = provaE = null; ver = SV.carro; desenha(); document.querySelector('#tela .folha').scrollTop = 0; }
  else if (d.carro) { ver = d.carro; if (temCarro(ver)) { SV.carro = ver; salva(); } desenha(true); }
  else if (d.compra) { const c = CARROS.find((k) => k.id === d.compra); if (!temCarro(c.id) && !c.premio && !c.super && paga(c.preco)) { SV.carros.push(c.id); SV.carro = c.id; salva(); desenha(true); } }
  else if (d.peca) { const q = PECAS.find((k) => k.id === d.peca), n = nivel(q.id); if (n < 3 && paga(q.preco[n], 'moedas')) { SV.pecas[q.id] = n + 1; salva(); desenha(true); } }
  else if (d.sala) { sala = d.sala; provaE = null; desenha(true); }
  else if (d.enfeite) { if (enf.temEnfeite(sala, d.enfeite)) { provaE = null; enf.usa(sala, d.enfeite); } else provaE = d.enfeite; desenha(true); mostraE(d.enfeite); }
  else if (d.enfeita && provaE) { const id = provaE; if (enf.compra(sala, id)) { provaE = null; som.fx.certo(); desenha(true); mostraE(id); } }
  else if (d.regula) { const [g, id] = d.regula.split(':'); monta(SV.carro)[g] = id; salva(); desenha(true); }
  else if (d.luz) { luz = d.luz; prova = null; desenha(true); }
  else if (d.grupo) { grupo = d.grupo; prova = null; desenha(true); }
  else if (d.num) { const m = monta(SV.carro), a = +(m.num ?? visual(SV.carro).num); m.num = String((a + +d.num + 100) % 100); salva(); desenha(true); }
  else if (d.item) { const [g, id] = d.item.split(':'); if (temItem(g, id)) { prova = null; poe(g, id); } else prova = { g, id }; desenha(true); }
  else if (d.leva && prova) { const { g, id } = prova; if (paga(acha(g, id).preco)) { ganhaItem(g, id); prova = null; poe(g, id); desenha(true); } }
  else return false; return true;
}
function mostraE(id) { const j = D.jogo(); if (sala === 'buzina') som.fx.buzina(id); else if (sala === 'rastro') j.provaRastro = { id, t: 2.6 }; else j.comemora(id, j.eu, 3, 4.5); }
function poe(g, id) { if (g === 'lancha') { SV.lancha = id; return salva(); } const m = monta(SV.carro); m[g] = id; salva(); }
export const padrao = (g) => ({ roda: 'serra', corRoda: 'prata', aro: 'medio', neon: 'nenhum', chama: 'fogo', teto: 'nenhum', friso: 'nenhum', corLed: 'azul', efeito: 'fixo', aroLed: 'nenhum', painel: 'nenhum' }[g] || 'original');
