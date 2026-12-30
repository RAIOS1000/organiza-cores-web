// Missões do dia e da semana e as medalhas de viagem. Tudo paga moedas de prata: ouro continua vindo só das histórias.
import { FASES, BRASIL, REGIOES } from './fases.js';
import { CARROS } from './carros.js';
import { PECAS } from './oficina.js';
import * as minha from './minha.js';
import * as som from './som.js';
import { SV, salva } from './salvo.js';

const venceu = (f) => !!SV.fases[f.id]?.estrelas?.[0], abertas = () => FASES.filter(venceu).length, sabida = (id) => (SV.saber[id] & 15) === 15, sabidas = () => FASES.filter((f) => sabida(f.id)).length;
const pl = (n, a, b) => (n > 1 ? b : a);
// tipo: contador de SV.feitos, texto e quando a missão é possível
const T = {
  provas: (n) => `Termine ${n} ${pl(n, 'corrida ou passeio', 'corridas ou passeios')}`, podios: (n) => `Suba ao pódio ${n} ${pl(n, 'vez', 'vezes')}`, vitorias: (n) => `Vença ${n} ${pl(n, 'corrida', 'corridas')}`, itens: (n) => `Pegue ${n} itens nas corridas`, derrapa: (n) => `Derrape por ${n} segundos no total`, nitros: (n) => `Use o nitro ${n} vezes`, desafios: (n) => `Cumpra o desafio de ${n} ${pl(n, 'corrida', 'corridas')}`,
  trocas: (n) => `Corra ou passeie em ${n} cidades diferentes`, fotos: (n) => `Tire ${n} fotos em passeios`, tesouros: (n) => `Ache ${n} ${pl(n, 'tesouro escondido', 'tesouros escondidos')}`, mares: (n) => (n > 1 ? `Atravesse o mar ${n} vezes na lancha` : 'Atravesse um mar na lancha'),
  historias: (n) => (n > 1 ? `Leia ${n} histórias até o quiz` : 'Leia uma história até o quiz'), certas: (n) => `Acerte a pergunta no fim de ${n} ${pl(n, 'corrida', 'corridas')}`, revisoes: (n) => (n > 1 ? `Faça o desafio do dia das Histórias em ${n} dias` : 'Faça o desafio do dia das Histórias'),
};
const foraDoSul = () => FASES.some((f) => venceu(f) && f.pais), temQuiz = () => sabidas() > 0;
// três prateleiras: dirigir, explorar, aprender. Sai uma de cada, sempre em rodízio, sem sorteio
const LISTA = {
  d: [[['provas', 2, 60], ['podios', 1, 80], ['itens', 60, 80], ['derrapa', 20, 80], ['desafios', 1, 90], ['nitros', 3, 70]], [['trocas', 2, 80], ['fotos', 3, 80], ['tesouros', 1, 80], ['fotos', 5, 100]], [['historias', 1, 100], ['certas', 2, 80], ['revisoes', 1, 100, temQuiz]]],
  s: [[['provas', 10, 300], ['podios', 5, 350], ['desafios', 4, 350], ['itens', 350, 300], ['vitorias', 4, 400]], [['trocas', 6, 300], ['fotos', 15, 350], ['tesouros', 5, 350], ['mares', 2, 400, foraDoSul]], [['historias', 4, 400], ['certas', 8, 350], ['revisoes', 3, 350, temQuiz]]],
};
const BIS = { d: 100, s: 400 }, LIDAS = Object.fromEntries(Object.entries(LISTA).map(([k, l]) => [k, l.flat()]));
const data = (d) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`, seg = (d) => { const q = new Date(d.getFullYear(), d.getMonth(), d.getDate()); q.setDate(q.getDate() - (q.getDay() + 6) % 7); return q; }; // a semana começa na segunda
const F = () => SV.feitos, num = (v) => (v > 0 && Number.isFinite(v) ? v : 0);
const nova = (tipo, id, n) => { const l = LISTA[tipo].map((g) => { const p = g.filter((q) => !q[3] || q[3]()); return p[n % p.length]; }); return { id, l: l.map((q) => [q[0], q[1], q[2]]), base: Object.fromEntries(l.map((q) => [q[0], num(F()[q[0]])])), pego: [0, 0, 0], bis: 0 }; };
const valida = (g, tipo) => !!g && Array.isArray(g.l) && g.l.length === 3 && Array.isArray(g.pego) && !!g.base && g.l.every((q) => Array.isArray(q) && LIDAS[tipo].some((k) => k[0] === q[0] && k[1] === q[1] && k[2] === q[2]));
const anda = (g, i) => Math.max(0, Math.min(g.l[i][1], Math.floor(num(F()[g.l[i][0]]) - num(g.base[g.l[i][0]]) + 1e-6))), feita = (g, i) => anda(g, i) >= g.l[i][1];
let guardado = 0;
export function vira(agora = new Date()) { // troca as missões quando o dia ou a semana muda; o que estava pronto e ninguém pegou é pago sozinho
  const dn = Math.round(Date.UTC(agora.getFullYear(), agora.getMonth(), agora.getDate()) / 864e5); let mudou = false;
  for (const [t, id, n] of [['d', data(agora), dn], ['s', data(seg(agora)), Math.floor((dn + 3) / 7)]]) {
    const g = SV.missoes[t]; if (valida(g, t) && g.id === id) continue;
    if (valida(g, t)) { let v = 0; g.l.forEach((q, i) => { if (feita(g, i) && !g.pego[i]) v += q[2]; }); if (!g.bis && g.l.every((_, i) => feita(g, i))) v += BIS[t]; if (v) { SV.moedas += v; guardado += v; } }
    SV.missoes[t] = nova(t, id, n); mudou = true;
  }
  if (mudou) salva();
}
export function conta(q, cidade) { // chamado no fim de corrida, passeio, travessia, história e pergunta
  vira(); const f = F(), h = data(new Date()); if (f.dia !== h) { f.dia = h; f.dias = num(f.dias) + 1; }
  for (const k in q) if (q[k]) f[k] = num(f[k]) + q[k]; if (cidade) { if (f.ultima !== cidade) f.trocas = num(f.trocas) + 1; f.ultima = cidade; } salva();
}

// ---- medalhas: contam tudo o que a pessoa já fez, também antes de elas existirem ----
const estr = (i) => FASES.filter((f) => SV.fases[f.id]?.estrelas?.[i]).length, sul = () => FASES.filter((f) => f.pais && SULS.has(f.pais)), SULS = new Set(Object.entries(REGIOES).filter(([, r]) => r.pais && !r.cont).map(([k]) => k)), marD = () => Object.values(SV.mares).filter((m) => Array.isArray(m?.e)), figTot = FASES.reduce((s, f) => s + f.figurinhas.length, 0), LOJA = CARROS.filter((c) => c.super);
const M = [ // [id, nome, o que fazer, alvo, quanto já foi, prêmio, grupo, desenho]
  ['partida', 'Primeira partida', 'Termine uma corrida ou passeio.', 1, abertas, 100, 'v', 'bandeira'], ['estrada', 'Pé na estrada', 'Conheça 10 cidades.', 10, abertas, 200, 'v', 'estrada'], ['brasil', 'Brasil inteiro', 'Conheça as 27 capitais.', BRASIL.length, () => BRASIL.filter(venceu).length, 500, 'v', 'cruzeiro'], ['vizinhos', 'Bons vizinhos', 'Conheça as cidades da América do Sul.', 0, () => sul().filter(venceu).length, 600, 'v', 'montanha'], ['meioMundo', 'Meio mundo', 'Conheça 55 cidades.', 55, abertas, 600, 'v', 'bussola'], ['mundo', 'Volta ao mundo', 'Conheça todas as cidades do jogo.', FASES.length, abertas, 1000, 'v', 'globo'],
  ['podio', 'Lugar no pódio', 'Ganhe a estrela do pódio em 5 cidades.', 5, () => estr(1), 200, 'c', 'podio'], ['podioMais', 'Dono do pódio', 'Ganhe a estrela do pódio em 40 cidades.', 40, () => estr(1), 600, 'c', 'taca'], ['tresE', 'Cidade completa', 'Ganhe as três estrelas em 10 cidades.', 10, () => FASES.filter((f) => SV.fases[f.id]?.estrelas?.every?.(Boolean)).length, 400, 'c', 'estrela'], ['tesouro', 'Faro de tesouro', 'Ache o tesouro de 10 cidades.', 10, () => estr(2), 300, 'c', 'bau'], ['tesouroMais', 'Mapa do tesouro', 'Ache o tesouro de 50 cidades.', 50, () => estr(2), 800, 'c', 'mapa'],
  ['missao', 'Missão cumprida', 'Complete 30 missões.', 30, () => num(F().missoes), 500, 'c', 'alvo'],
  ['leitor', 'Primeira página', 'Complete o quiz de uma cidade.', 1, sabidas, 100, 'h', 'livro'], ['leitorMais', 'Leitor viajante', 'Complete o quiz de 20 cidades.', 20, sabidas, 400, 'h', 'livros'], ['sabio', 'Coruja sábia', 'Complete o quiz de 60 cidades.', 60, sabidas, 700, 'h', 'coruja'], ['mestre', 'Mestre das histórias', 'Complete o quiz de todas as cidades.', FASES.length, sabidas, 1000, 'h', 'pena'], ['supers', 'Cinco provas', 'Ganhe os cinco supercarros da história.', LOJA.length, () => LOJA.filter((c) => SV.carros.includes(c.id)).length, 600, 'h', 'capelo'],
  ['foto', 'Bom de clique', 'Fotografe 15 lugares diferentes.', 15, () => SV.postais.length, 200, 'f', 'camera'], ['fotoMais', 'Olho de fotógrafo', 'Fotografe 100 lugares diferentes.', 100, () => SV.postais.length, 700, 'f', 'quadro'], ['album', 'Meio álbum', `Cole ${Math.round(figTot / 2)} figurinhas.`, Math.round(figTot / 2), () => SV.figurinhas.length, 500, 'f', 'figura'], ['albumMais', 'Álbum completo', 'Cole todas as figurinhas.', figTot, () => SV.figurinhas.length, 1000, 'f', 'album'], ['cidade', 'Construtor', 'Tenha 5 monumentos na sua cidade.', 5, () => minha.M().tem.length, 300, 'f', 'torre'],
  ['mar', 'Marinheiro', 'Atravesse um mar na lancha.', 1, () => marD().filter((m) => m.e[0]).length, 200, 'm', 'ancora'], ['mares', 'Sete travessias', 'Faça 7 travessias diferentes.', 7, () => marD().filter((m) => m.e[0]).length, 700, 'm', 'onda'], ['recorde', 'Mais rápido que o recorde', 'Passe de 511 km/h na lancha.', 1, () => marD().filter((m) => m.e[2]).length, 300, 'm', 'raio'],
  ['oficina', 'Motor no máximo', 'Leve todas as peças ao nível 3.', PECAS.length * 3, () => PECAS.reduce((s, p) => s + Math.min(3, num(SV.pecas[p.id])), 0), 500, 'g', 'chave'], ['frota', 'Garagem cheia', 'Tenha 12 carros.', 12, () => SV.carros.length, 500, 'g', 'carro'],
  ['dias', 'Semana de viagem', 'Jogue em 7 dias. Não precisam ser seguidos.', 7, () => num(F().dias), 300, 'g', 'sol'], ['diasMais', 'Viajante de longa data', 'Jogue em 40 dias. Não precisam ser seguidos.', 40, () => num(F().dias), 800, 'g', 'lua'],
].map(([id, nome, d, alvo, v, paga, g, i]) => ({ id, nome, d, alvo: alvo || sul().length, v, paga, g, i }));
export const MEDALHAS = M;
const tem = (m) => SV.medalhas.includes(m.id), pronta = (m) => !tem(m) && m.v() >= m.alvo;
const missoesProntas = () => { vira(); let n = 0; for (const t of ['d', 's']) { const g = SV.missoes[t]; g.l.forEach((_, i) => { if (feita(g, i) && !g.pego[i]) n++; }); if (!g.bis && g.l.every((_, i) => feita(g, i) && g.pego[i])) n++; } return n; };
export const prontas = () => missoesProntas() + M.filter(pronta).length;
export const resumo = () => { vira(); const g = SV.missoes.d, n = g.l.filter((_, i) => feita(g, i)).length; return { feitas: n, prontas: missoesProntas(), medalhas: M.filter(tem).length, medalhasProntas: M.filter(pronta).length, total: M.length }; };

// ---- desenhos das medalhas: traço único, feito aqui ----
const IC = {
  bandeira: '<path d="M7 21V3M7 4h11l-2.500 4L18 12H7"/>', estrada: '<path d="M8 21 10.500 3M16 21 13.500 3M12 5v2M12 10.500v3M12 17v3"/>', cruzeiro: '<path class="c" d="M12 2.500l1 2.500 2.500 1-2.500 1-1 2.500-1-2.500L8.500 6 11 5zM12 15.500l1 2.200 2.200 1-2.200 1-1 2.200-1-2.200-2.200-1 2.200-1zM6 9l.8 1.800 1.800.8-1.800.8L6 14.200l-.8-1.800-1.800-.8 1.800-.8zM18 8.500l.8 1.800 1.800.8-1.800.8-.8 1.800-.8-1.800-1.800-.8 1.800-.8z"/>', montanha: '<path d="M2.500 19 9 7l4 7 2.500-4 6 9zM6.800 11.200 9 13l2.200-2"/>', bussola: '<circle cx="12" cy="12" r="9"/><path class="c" d="M16 8l-2.500 5.500L8 16l2.500-5.500z"/>', globo: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18"/>',
  podio: '<path d="M3 20v-6h6v6M9 20V8h6v12M15 20v-8h6v8M2 20h20"/>', taca: '<path d="M7 4h10v6a5 5 0 0 1-10 0zM7 6H3.500c0 3 1.500 5 4 5M17 6h3.500c0 3-1.500 5-4 5M12 15v4M8 20.500h8"/>', estrela: '<path class="c" d="M12 3l2.700 5.800 6.300.8-4.600 4.300 1.200 6.200L12 17l-5.600 3.100 1.200-6.200L3 9.600l6.300-.8z"/>', bau: '<path d="M3.500 11V9a4 4 0 0 1 4-4h9a4 4 0 0 1 4 4v2M3.500 11h17v8.500h-17zM10 11v3h4v-3"/>', mapa: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>', alvo: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle class="c" cx="12" cy="12" r="1.500"/>',
  livro: '<path d="M12 6c-2-2-5-2-9-2v14c4 0 7 0 9 2 2-2 5-2 9-2V4c-4 0-7 0-9 2zM12 6v14"/>', livros: '<path d="M4 4h4v16H4zM8 4h4v16H8zM13 5l4-1 3.500 15-4 1z"/>', coruja: '<path d="M5 4c1 1.500 3 2 7 2s6-.5 7-2v10a7 7 0 0 1-14 0z"/><circle cx="9" cy="11" r="2"/><circle cx="15" cy="11" r="2"/><path d="M12 13v2"/>', pena: '<path d="M20 3C11 3 6 9 6 17M6 17l-2 4M6 17c8 0 13-5 14-14M9 13h5"/>', capelo: '<path d="M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5M22 9v6"/>',
  camera: '<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.500"/>', quadro: '<path d="M3 4h18v16H3zM5.500 17l4.500-6 3.500 4 2-2.500 3 4.500"/><circle cx="16" cy="8.500" r="1.300"/>', figura: '<path d="M5 3h14v18H5zM8 6h8v7H8zM8 17h8"/>', album: '<path d="M4 3h15v18H4zM8 3v18M11.500 8h5M11.500 12h5"/>', torre: '<path d="M12 2v3M10 21l2-16 2 16M7 21c2-5 3-9 5-16 2 7 3 11 5 16M8.500 15h7"/>',
  ancora: '<circle cx="12" cy="5" r="2.200"/><path d="M12 7.200V21M8 10.500h8M4 13c0 5 4 8 8 8s8-3 8-8"/>', onda: '<path d="M2 9c3-3 5-3 7 0s5 3 7 0 4-2 6 0M2 16c3-3 5-3 7 0s5 3 7 0 4-2 6 0"/>', raio: '<path class="c" d="M13.500 2 5 13.500h6L10 22l9-12h-6.500z"/>', chave: '<path d="M15 3a5.500 5.500 0 0 0-5 8L3 18l3 3 7-7a5.500 5.500 0 0 0 8-5l-3.500 2.500L14 9.500l.5-3.500z"/>', carro: '<path d="M3 16v-4l3-1 2.500-4h7L19 11l2 1v4zM3 16h18"/><circle cx="7.500" cy="17" r="2"/><circle cx="16.500" cy="17" r="2"/>', sol: '<circle cx="12" cy="12" r="4.500"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>', lua: '<path d="M20 14.500A8.500 8.500 0 1 1 9.500 4 7 7 0 0 0 20 14.500zM17 3.500v4M15 5.500h4"/>',
};
const pin = (m, on) => `<svg class="pin g${m.g} ${on ? 'on' : ''}" viewBox="0 0 64 64" aria-hidden="true"><path class="borda" d="M32 2l7.200 5.200 8.900-.4 2.300 8.600 7.600 4.600L55.100 28 58 36.400l-7.200 5.200-1.400 8.800-8.900.7L34.600 58 32 62l-2.600-4-5.900-6.900-8.900-.7-1.400-8.800L6 36.400 8.900 28 6 20l7.600-4.600 2.300-8.600 8.900.4z"/><circle class="disco" cx="32" cy="30.500" r="19.500"/><g class="i" transform="translate(18.200 16.700) scale(1.150)">${IC[m.i]}</g></svg>`;

// ---- tela ----
let D, aba = 'missoes', volta = 'inicio';
export function abreMissoes(aj, qual) { D = aj; if (aj.volta) volta = aj.volta; vira(); aba = qual || (missoesProntas() || !M.some(pronta) ? 'missoes' : 'medalhas'); desenha(); if (guardado) { const n = document.querySelector('#tela .guardei'); if (n) n.hidden = false; guardado = 0; } }
const barra = (v, a) => `<i class="anda" style="--v:${Math.min(1, v / a)}"></i>`;
function bloco(t, tit, sub) {
  const g = SV.missoes[t], n = g.l.filter((_, i) => feita(g, i)).length, tudo = g.pego.every(Boolean);
  return `<section class="grupoM"><header><h3>${tit}</h3><p>${sub}</p></header>${g.l.map((q, i) => { const v = anda(g, i), f = v >= q[1], p = g.pego[i]; return `<div class="missao ${p ? 'paga' : f ? 'feita' : ''}"><div><b>${T[q[0]](q[1])}</b><span class="passo">${barra(v, q[1])}<em>${v} de ${q[1]}</em></span></div>${p ? `<em class="ok">Feita</em>` : f ? `<button class="principal" data-pega="${t}${i}" aria-label="Pegar ${q[2]} moedas">Pegar ${D.moeda(q[2])}</button>` : D.moeda(q[2])}</div>`; }).join('')}
  <div class="missao bis ${g.bis ? 'paga' : tudo ? 'feita' : ''}"><div><b>${g.bis ? (t === 'd' ? 'Missões de hoje completas. Descanse, amanhã tem mais!' : 'Semana completa. Que viagem!') : 'Prêmio por completar as três'}</b></div>${g.bis ? '' : tudo ? `<button class="principal" data-pega="${t}b">Pegar ${D.moeda(BIS[t])}</button>` : `<em>${n} de 3</em>${D.moeda(BIS[t])}`}</div></section>`;
}
function desenha(guarda) {
  const f = document.querySelector('#tela.missoes .folha'), y = guarda && f ? f.scrollTop : 0, r = resumo(), dias = num(F().dias), mp = M.filter(pronta), aviso = (n) => (n ? `<i class="selo">${n}</i>` : '');
  const med = () => { const l = [...mp, ...M.filter((m) => !tem(m) && !pronta(m)).sort((a, b) => b.v() / b.alvo - a.v() / a.alvo), ...M.filter(tem)]; return `<p>Você tem ${r.medalhas} de ${r.total}. Vale também o que você fez antes das medalhas existirem.</p>${mp.length > 1 ? `<button class="principal" data-pega="todas">Pegar as ${mp.length} medalhas ${D.moeda(mp.reduce((s, m) => s + m.paga, 0))}</button>` : ''}<div class="medalhas">${l.map((m) => { const v = Math.min(m.alvo, m.v()), t = tem(m), p = pronta(m); return `<article class="medalha ${t ? 'tem' : p ? 'pronta' : ''}">${pin(m, t || p)}<h3>${m.nome}</h3><p>${m.d}</p>${t ? '<em class="ok">Conquistada</em>' : p ? `<button class="principal" data-pega="m:${m.id}" aria-label="Pegar a medalha ${m.nome}">Pegar ${D.moeda(m.paga)}</button>` : `<span class="passo">${barra(v, m.alvo)}<em>${v} de ${m.alvo}</em></span>${D.moeda(m.paga)}`}</article>`; }).join('')}</div>`; };
  D.abre('missoes', `<section class="folha"><header class="linha"><h2>Diário de viagem</h2><span class="saldo">${D.moeda(SV.moedas)}</span></header><nav class="abas" role="tablist"><button role="tab" data-diario="missoes" aria-selected="${aba === 'missoes'}">Missões${aviso(r.prontas)}</button><button role="tab" data-diario="medalhas" aria-selected="${aba === 'medalhas'}">Medalhas${aviso(r.medalhasProntas)}</button></nav>
  ${aba === 'missoes' ? `<p class="guardei" hidden>Você deixou ${guardado} moedas para pegar da última vez. Já estão com você.</p><p>${dias > 1 ? `Este é o seu ${dias}º dia de viagem. ` : ''}As missões pagam moedas de prata. O ouro continua nas Histórias.</p><div class="duasM">${bloco('d', 'Hoje', 'Trocam todo dia.')}${bloco('s', 'Esta semana', 'Trocam na segunda.')}</div>` : med()}
  <footer><button class="${prontas() ? 'fraco' : 'principal'}" data-ir="${volta}">Voltar</button></footer></section>`);
  document.querySelector('#tela .folha').scrollTop = y;
}
export function clica(d) {
  if (d.diario) { aba = d.diario; desenha(); return true; } if (!d.pega) return false; let v = 0;
  if (d.pega === 'todas') { for (const m of M.filter(pronta)) { SV.medalhas.push(m.id); v += m.paga; } } else if (d.pega.startsWith('m:')) { const m = M.find((q) => q.id === d.pega.slice(2)); if (m && pronta(m)) { SV.medalhas.push(m.id); v = m.paga; } }
  else { const g = SV.missoes[d.pega[0]], i = d.pega[1]; if (i === 'b') { if (!g.bis && g.pego.every(Boolean)) { g.bis = 1; v = BIS[d.pega[0]]; } } else if (g.l[i] && !g.pego[i] && feita(g, +i)) { g.pego[i] = 1; v = g.l[i][2]; F().missoes = num(F().missoes) + 1; } }
  if (v) { SV.moedas += v; salva(); som.fx.tesouro(); } desenha(true); if (v) { const s = document.querySelector('#tela .saldo .moeda'); s?.classList.add('pula'); } return true;
}
