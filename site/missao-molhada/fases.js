// As 30 fases. g: quem está torrando; n: gotas que cada um precisa; t: segundos; v: velocidade; i: intervalo entre levas; q: balões por leva;
// k: tipos e peso; f: formações; seca: quanto a turma volta a esquentar por segundo; fogo: segundos entre bolas de fogo; corre: quanto a turma anda para os lados.
(function (G) {
'use strict';
const F = (m, g, n, t, v, i, q, k, f, x) => Object.assign({ m, g: g.split(' '), n, t, v, i, q, k, f: f.split(' ') }, x);
const FASES = [
  // Quintal
  F(0, 'caramelo mimosa', 6, 40, .8, 1.35, [2, 2], { agua: 1 }, 'solto', { dica: 'toque' }),
  F(0, 'caramelo mimosa tuca', 7, 42, .9, 1.45, [3, 4], { agua: 1 }, 'linha escada linha', { dica: 'arraste' }),
  F(0, 'mimosa caramelo tuca', 8, 42, .95, 1.35, [2, 4], { agua: 8, grande: 2.4 }, 'solto linha v', { novo: 'grande' }),
  F(0, 'caramelo', 18, 40, 1, 1.3, [3, 4], { agua: 9, grande: 1.4 }, 'solto escada coluna v', { corre: 135, ritmo: 1.1, dica: 'corre' }),
  F(0, 'caramelo jaca mimosa tuca', 10, 36, 1.08, 1.25, [3, 4], { agua: 9, grande: 1.4, relogio: .4 }, 'solto linha escada v', { novo: 'relogio' }),
  F(0, 'caramelo mimosa tuca', 1, 60, 1, 2.1, [2, 3], { agua: 6, grande: 1 }, 'solto linha', { chefe: { hp: 78, n: 2, vel: 150, padroes: ['um'] } }),
  // Praia
  F(1, 'tuca jaca caramelo', 10, 42, 1.12, 1.25, [3, 4], { agua: 8, peixe: 3, grande: 1 }, 'solto onda linha', { novo: 'peixe' }),
  F(1, 'jaca tuca mimosa', 13, 40, 1.16, 1.25, [3, 5], { agua: 9, peixe: 2, relogio: .4 }, 'onda v onda coluna'),
  F(1, 'jaca tuca mimosa caramelo', 14, 40, 1.2, 1.2, [4, 5], { agua: 9, bomba: 1.6, peixe: 1.5 }, 'cacho v linha', { novo: 'bomba' }),
  F(1, 'jaca tuca preguica', 14, 38, 1.25, 1.2, [3, 5], { agua: 8, peixe: 2.5, bomba: 1, grande: 1 }, 'lado onda solto cacho', { corre: 48, ritmo: 1.2 }),
  F(1, 'preguica jaca tuca caramelo', 16, 38, 1.3, 1.15, [4, 5], { agua: 9, peixe: 2.4, bomba: 1, relogio: .4, grande: 1 }, 'lado v onda cacho escada'),
  F(1, 'tuca jaca preguica', 1, 62, 1.2, 2, [2, 4], { agua: 6, bomba: 1.4, peixe: 1 }, 'solto cacho onda', { chefe: { hp: 104, n: 3, vel: 175, padroes: ['um', 'leque'] } }),
  // Cerrado
  F(2, 'onca preguica jaca', 9, 40, 1.22, 1.25, [3, 4], { agua: 9, pimenta: 2.2, grande: 1 }, 'solto linha v', { novo: 'pimenta', seca: .03 }),
  F(2, 'onca preguica mimosa', 24, 40, 1.28, 1.2, [4, 5], { agua: 10, pimenta: 2.4, bomba: 1, relogio: .4 }, 'linha escada cacho', { seca: .04 }),
  F(2, 'onca preguica mimosa tuca', 6, 38, 1.34, 1.2, [4, 5], { agua: 10, gelo: 1.2, pimenta: 2, peixe: 1.4 }, 'solto v onda linha', { novo: 'gelo', seca: .04 }),
  F(2, 'onca', 19, 38, 1.38, 1.15, [4, 5], { agua: 10, pimenta: 3, grande: 1.4, bomba: 1 }, 'coluna v escada lado', { seca: .05, corre: 135, ritmo: 1.35, dica: 'corre' }),
  F(2, 'onca caramelo jaca preguica', 12, 38, 1.42, 1.1, [4, 6], { agua: 10, pimenta: 2.8, gelo: .9, bomba: 1, peixe: 1.4, relogio: .4 }, 'linha onda cacho v lado', { seca: .05 }),
  F(2, 'onca preguica jaca', 1, 62, 1.3, 1.9, [3, 4], { agua: 7, pimenta: 1.6, bomba: 1.4 }, 'solto linha cacho', { chefe: { hp: 112, n: 3, vel: 200, padroes: ['um', 'leque', 'fila'] } }),
  // Cidade
  F(3, 'mimosa caramelo onca', 13, 40, 1.4, 1.15, [3, 5], { agua: 8, balde: 3, relogio: .4 }, 'solto v linha', { novo: 'balde', seca: .04 }),
  F(3, 'mimosa caramelo tuca', 17, 40, 1.4, 1.1, [4, 5], { agua: 10, balde: 2, peixe: 1.4, bomba: 1 }, 'chuva escada chuva', { seca: .05, dica: 'chuva' }),
  F(3, 'mimosa preguica tuca onca', 7, 38, 1.48, 1.1, [4, 6], { agua: 10, balde: 2, pimenta: 2.4, gelo: .8 }, 'chuva linha v lado', { seca: .05 }),
  F(3, 'jaca preguica tuca onca', 12, 36, 1.54, 1.05, [4, 6], { agua: 10, balde: 2, peixe: 2, pimenta: 2, bomba: 1.2 }, 'lado chuva onda cacho', { seca: .06, corre: 24, ritmo: 1.6 }),
  F(3, 'caramelo mimosa preguica onca', 16, 36, 1.6, 1, [5, 6], { agua: 11, balde: 2, pimenta: 2.6, bomba: 1.2, relogio: .4, grande: 1.2 }, 'chuva v linha lado escada', { seca: .06 }),
  F(3, 'mimosa caramelo onca', 1, 66, 1.4, 1.8, [3, 5], { agua: 7, balde: 1.4, bomba: 1.4, pimenta: 1.2 }, 'solto chuva linha', { chefe: { hp: 114, n: 4, vel: 220, padroes: ['um', 'leque', 'fila', 'mergulho'] } }),
  // Vulcão
  F(4, 'jaca onca caramelo', 12, 40, 1.5, 1.1, [4, 5], { agua: 10, grande: 1.4, bomba: 1 }, 'solto v linha', { dica: 'fogo', fogo: 3.4, seca: .05 }),
  F(4, 'preguica onca mimosa', 8, 38, 1.58, 1.05, [4, 6], { agua: 10, peixe: 2, pimenta: 2.2, gelo: 1 }, 'onda chuva linha', { fogo: 3.2, seca: .06 }),
  F(4, 'preguica onca mimosa tuca', 20, 38, 1.64, 1, [5, 6], { agua: 11, balde: 2, bomba: 1.4, pimenta: 2.4, relogio: .4 }, 'lado cacho v escada', { fogo: 3, seca: .06 }),
  F(4, 'jaca caramelo tuca', 8, 36, 1.7, .98, [5, 6], { agua: 11, balde: 2, peixe: 2, pimenta: 2.8, bomba: 1.2, gelo: .8 }, 'chuva onda lado linha', { fogo: 2.8, seca: .07, corre: 52, ritmo: 1.4 }),
  F(4, 'mimosa caramelo jaca preguica', 16, 36, 1.78, .94, [5, 7], { agua: 12, balde: 2, peixe: 2, pimenta: 3, bomba: 1.6, relogio: .4, grande: 1.4 }, 'chuva v onda cacho lado', { fogo: 2.6, seca: .07 }),
  F(4, 'caramelo mimosa onca jaca', 1, 74, 1.5, 1.7, [3, 5], { agua: 8, bomba: 1.8, balde: 1, pimenta: 1.4 }, 'solto linha cacho chuva', { chefe: { hp: 148, n: 5, vel: 240, padroes: ['um', 'leque', 'fila', 'mergulho', 'leque'] } }),
];
// Modo de 60 segundos: vai apertando a cada 10.
const MINUTO = s => F(Math.floor(s / 12) % 5, 'caramelo tuca jaca mimosa', 5, 60, 1.05 + s * .013, 1.25 - s * .006, [3, 4 + Math.floor(s / 20)], { agua: 11, grande: 1.4, peixe: 1 + s * .02, bomba: 1.2, relogio: .35, pimenta: s > 12 ? 1.8 : 0, gelo: s > 20 ? .6 : 0, balde: s > 28 ? 1.4 : 0 }, s < 15 ? 'linha solto v escada' : 'linha v escada onda cacho lado chuva', {});
const NOVOS = {
  grande: ['Balão gorducho', 'Precisa de 3 jatos, mas dá um banho de 3 gotas.'],
  relogio: ['Balão relógio', 'Estoure e ganhe 3 segundos.'],
  peixe: ['Peixe-balão', 'Nada depressa e muda de lado. Vale o triplo de pontos.'],
  bomba: ['Bomba d\'água', 'Explode e estoura tudo o que estiver em volta.'],
  pimenta: ['Pimenta brava', 'Não acerte! Ela rouba 3 segundos e acaba com o combo.'],
  gelo: ['Pedra de gelo', 'Deixa todo mundo em câmera lenta por 3 segundos.'],
  balde: ['Balão de balde', 'O primeiro jato derruba o balde. O segundo estoura.'],
};
const FALAS = {
  inicio: ['Tomei 40 cafés e NUNCA mais vou dormir! Vou torrar a vizinhança inteira!', 'Estoure os balões d\'água. A água cai e refresca quem está embaixo.'],
  chefe: ['Quem molhou o meu quintal? Agora é comigo!', 'Nem protetor solar vai te salvar!', 'Oxente! Aqui quem manda no calor sou eu!', 'Esta laje é minha. Vou fritar um ovo nela!', 'Fiz café na lava. Agora ninguém me segura!'],
  vence: ['Opa, me molhou! Vou me secar... na praia!', 'Areia no café, não! Fui para o cerrado!', 'Que friozinho... Vou me esquentar na cidade!', 'Chega! Tem um vulcão me esperando!', 'Que sono... Acho que vou dormir. Boa noite, turma!'],
};
// 3 estrelas com 45% do tempo sobrando, 2 com 20%.
const ESTRELAS = [.45, .2];
G.Fases = { FASES, MINUTO, NOVOS, FALAS, ESTRELAS };
})(typeof window !== 'undefined' ? window : globalThis);
