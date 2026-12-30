// Oficina: tudo o que dá para comprar, trocar e regular no carro. Peças custam moedas da corrida; carros e estilo custam ouro, que só se ganha lendo as histórias (leitura.js).
import { CARROS, PINTURAS, FORMA } from './carros.js';
import { SV } from './salvo.js';
import { FASES, REGIOES } from './fases.js';

// Peças de desempenho: servem em todos os carros e têm três níveis.
export const PECAS = [
  { id: 'motor', nome: 'Motor', d: 'Mais velocidade máxima', preco: [150, 350, 700] },
  { id: 'turbina', nome: 'Turbina', d: 'Turbo mais forte e que enche mais rápido', preco: [120, 300, 600] },
  { id: 'nitro', nome: 'Garrafa de nitro', d: 'Mais uma garrafa por corrida', preco: [150, 400, 800] },
  { id: 'cambio', nome: 'Câmbio', d: 'Arranca e retoma mais rápido', preco: [90, 220, 450] },
  { id: 'pneus', nome: 'Pneus', d: 'Vira melhor e escorrega menos', preco: [100, 250, 500] },
  { id: 'suspensao', nome: 'Suspensão', d: 'Perde menos na terra e na grama', preco: [80, 180, 360] },
  { id: 'freio', nome: 'Freio', d: 'Freia em menos espaço', preco: [60, 140, 280] },
  { id: 'peso', nome: 'Carroceria leve', d: 'Um pouco mais ágil em tudo', preco: [120, 280, 560] },
];
// Regulagem: de graça, troca uma qualidade por outra. O do meio é o equilibrado.
export const REGULA = [
  { id: 'marcha', nome: 'Marchas', op: [['curta', 'Curtas', 'Arranca mais, corre menos'], ['media', 'Médias', 'Equilíbrio'], ['longa', 'Longas', 'Corre mais, arranca menos']] },
  { id: 'altura', nome: 'Altura do carro', op: [['baixa', 'Rebaixado', 'Mais curva, sofre na terra'], ['media', 'Normal', 'Equilíbrio'], ['alta', 'Levantado', 'Bom na terra, menos curva']] },
  { id: 'sopro', nome: 'Turbo', op: [['estouro', 'Estouro', 'Mais forte, acaba antes'], ['media', 'Normal', 'Equilíbrio'], ['folego', 'Fôlego', 'Mais fraco, dura mais']] },
  { id: 'gas', nome: 'Nitro', op: [['soco', 'Soco', 'Curto e muito forte'], ['media', 'Normal', 'Equilíbrio'], ['longo', 'Esticado', 'Mais fraco e comprido']] },
];
const I = (id, nome, preco, x = {}) => ({ id, nome, preco, ...x });
export const RODAS = [I('serra', 'Serra', 0), I('estrela', 'Estrela', 5), I('forquilha', 'Forquilha', 10), I('calota', 'Calota lisa', 10), I('trilha', 'Trilha', 10), I('arame', 'Raiada', 10), I('peneira', 'Peneira', 15), I('boleadeira', 'Boleadeira', 15), I('sol', 'Sol', 15), I('ipe', 'Flor de ipê', 15), I('catavento', 'Cata-vento', 20), I('helice', 'Hélice', 20), I('onda', 'Onda', 20), I('cristal', 'Cristal', 25)];
export const CORES_RODA = [I('prata', 'Prata', 0, { cor: 0xaeb2bb }), I('grafite', 'Grafite', 0, { cor: 0x3b3d45 }), I('preta', 'Preta', 5, { cor: 0x17181c }), I('branca', 'Branca', 5, { cor: 0xf2f0ea }), I('ouro', 'Ouro', 5, { cor: 0xd9a02c }), I('bronze', 'Bronze', 5, { cor: 0x8f5a34 }), I('vermelha', 'Vermelha', 5, { cor: 0xc9281f }), I('azul', 'Azul', 5, { cor: 0x1f6fd0 }), I('verde', 'Verde', 5, { cor: 0x3f9a3a }), I('rosa', 'Rosa', 5, { cor: 0xea5f9e }), I('laranja', 'Laranja', 5, { cor: 0xf07a1c }), I('aurora', 'Aurora', 75, { cor: 0x19b878, cor2: 0x7a35d8, lenda: 'aurora' }), I('mar', 'Fundo do mar', 75, { cor: 0x0b5f92, cor2: 0x4fd8d0, lenda: 'mar' }), I('lava', 'Lava', 75, { cor: 0x2a1a18, cor2: 0xff6a12, lenda: 'lava' }), I('vitral', 'Vitral', 75, { cor: 0xc8242c, cor2: 0x2a52c8, lenda: 'vitral' })];
export const AROS = [I('medio', 'Normal', 0), I('pequeno', 'Pneu alto', 5), I('grande', 'Aro grande', 5)];
export const VISUAL = [
  { id: 'asa', nome: 'Aerofólio', itens: [I('original', 'Original', 0), I('nenhuma', 'Sem', 0), I('pato', 'Rabo de pato', 5), I('rali', 'Rali', 10), I('pista', 'Pista', 15), I('dupla', 'Dois andares', 20), I('gigante', 'Gigante', 25), I('ativa', 'Viva: sobe e freia', 35)] },
  { id: 'faixa', nome: 'Adesivo', itens: [I('original', 'Original', 0), I('nenhuma', 'Sem', 0), I('dupla', 'Faixa dupla', 5), I('lado', 'Lateral', 5), I('cunha', 'Cunha', 5), I('saia', 'Saia e blusa', 5), I('raio', 'Raio', 10), I('ondas', 'Ondas', 10), I('xadrez', 'Xadrez', 10), I('bandeirinhas', 'Bandeirinhas', 10), I('chamas', 'Chamas', 15), I('onca', 'Onça-pintada', 15)] },
  { id: 'capo', nome: 'Capô', itens: [I('original', 'Original', 0), I('entrada', 'Entrada de ar', 10), I('motor', 'Motor à mostra', 20)] },
  { id: 'escape', nome: 'Escapamento', itens: [I('original', 'Duplo', 0), I('quatro', 'Quatro saídas', 5), I('central', 'Central', 10), I('lateral', 'Lateral', 10)] },
  { id: 'teto', nome: 'Teto', itens: [I('nenhum', 'Sem', 0), I('antena', 'Antena com flâmula', 5), I('prancha', 'Prancha de surfe', 10), I('malas', 'Malas de viagem', 10), I('coroa', 'Coroa', 25), I('arara', 'Arara-azul', 100), I('foguete', 'Foguete', 120), I('globo', 'Globo terrestre', 150)] },
  { id: 'chama', nome: 'Cor da chama', cores: 1, itens: [I('fogo', 'Fogo', 0, { cor: 0xff7a1a, c2: 0xffb52e }), I('azul', 'Azul', 5, { cor: 0x2f8bff, c2: 0x9fe0ff }), I('verde', 'Verde', 5, { cor: 0x2fc85a, c2: 0xc6ff8a }), I('rosa', 'Rosa', 5, { cor: 0xff4fa0, c2: 0xffc2e0 }), I('roxa', 'Roxa', 5, { cor: 0x8b4dff, c2: 0xd9b8ff })] },
  { id: 'vidro', nome: 'Vidros', cores: 1, itens: [I('original', 'Original', 0, { cor: 0x46607a }), I('fume', 'Fumê', 5, { cor: 0x0c0c10 }), I('azul', 'Azul', 5, { cor: 0x1f7fe0 }), I('ambar', 'Âmbar', 5, { cor: 0xd98a1c }), I('rosa', 'Rosa', 5, { cor: 0xd9508f })] },
];
// Luzes: o que brilha de verdade à noite.
export const LUZES = [
  { id: 'neon', nome: 'Neon no chão', cores: 1, itens: [I('nenhum', 'Sem', 0), I('azul', 'Azul', 15, { cor: 0x2f9bff }), I('verde', 'Verde', 15, { cor: 0x38e07a }), I('rosa', 'Rosa', 15, { cor: 0xff4fa8 }), I('roxo', 'Roxo', 15, { cor: 0x9a5cff }), I('laranja', 'Laranja', 15, { cor: 0xff8a2a }), I('branco', 'Branco', 15, { cor: 0xe8f4ff })] },
  { id: 'friso', nome: 'Fitas de LED', d: 'Fitas acesas coladas na lataria.', itens: [I('nenhum', 'Sem', 0), I('saia', 'Em volta', 15), I('linhas', 'Capô e teto', 20), I('completo', 'Carro inteiro', 35)] },
  { id: 'corLed', nome: 'Cor do LED', cores: 1, d: 'Vale para as fitas e para o painel.', itens: [I('azul', 'Azul', 0, { cor: 0x35b8ff }), I('verde', 'Verde', 0, { cor: 0x3cf08a }), I('rosa', 'Rosa', 5, { cor: 0xff5ab4 }), I('roxo', 'Roxo', 5, { cor: 0xa86cff }), I('laranja', 'Laranja', 5, { cor: 0xff9a3a }), I('amarelo', 'Amarelo', 5, { cor: 0xffe04a }), I('branco', 'Branco', 5, { cor: 0xf0f6ff })] },
  { id: 'efeito', nome: 'Efeito', d: 'Como o neon e as fitas se mexem.', itens: [I('fixo', 'Sempre acesa', 0), I('pulsar', 'Respirando', 5), I('correr', 'Correndo', 10), I('duas', 'Duas cores', 10), I('ritmo', 'No ritmo da música', 15), I('arcoiris', 'Arco-íris', 20)] },
  { id: 'lanterna', nome: 'Lanterna', d: 'A barra vermelha da traseira, que fica mais forte quando você freia.', itens: [I('original', 'Original', 0), I('barra', 'Barra inteira', 10), I('varre', 'Luz que corre', 20), I('ritmo', 'No ritmo da música', 20)] },
  { id: 'aroLed', nome: 'Rodas acesas', d: 'Um anel de luz em cada roda.', itens: [I('nenhum', 'Sem', 0), I('azul', 'Azul', 15), I('verde', 'Verde', 15), I('rosa', 'Rosa', 15), I('laranja', 'Laranja', 15), I('branco', 'Branco', 15), I('arcoiris', 'Arco-íris', 30)] },
  { id: 'painel', nome: 'Painel luminoso', d: 'Uma telinha no vidro de trás. Ela avisa quando você freia, usa o turbo e ultrapassa alguém.', itens: [I('nenhum', 'Sem', 0), I('setas', 'Setas', 15), I('coracao', 'Corações', 15), I('estrelas', 'Estrelas', 15), I('onda', 'Som da música', 25), I('nome', 'Seu nome', 25)] },
  { id: 'farol', nome: 'Faróis', cores: 1, d: 'A cor da luz que ilumina a pista à noite.', itens: [I('original', 'Original', 0, { cor: 0xf2f6ff }), I('azul', 'Azul', 5, { cor: 0x7ab8ff }), I('ambar', 'Âmbar', 5, { cor: 0xffc05a }), I('verde', 'Verde', 10, { cor: 0x8affb0 }), I('roxo', 'Roxo', 10, { cor: 0xc49aff })] },
];
export const ACABA = [I('brilhante', 'Brilhante', 0), I('metalica', 'Metálica', 5), I('fosca', 'Fosca', 10), I('perolada', 'Perolada', 15), I('carbono', 'Fibra de carbono', 20), I('camaleao', 'Camaleão', 30), I('estelar', 'Céu estrelado', 30), I('espelho', 'Espelhada', 35)];
// Prêmios grandes para quem leu muito: a pintura se mexe devagar. Só mudam o visual.
export const LENDAS = [I('mar', 'Fundo do mar', 150, { base: 0x4fb8c8 }), I('aurora', 'Aurora boreal', 150, { base: 0x38b890 }), I('arara', 'Penas de arara', 175, { base: 0x3f8fd8 }), I('vitral', 'Vitral', 200, { base: 0x9a6ad0 }), I('lava', 'Lava', 200, { base: 0xc86a30 }), I('ouro', 'Ouro líquido', 250, { base: 0xe0a83a })]; ACABA.push(...LENDAS);
export const LANCHAS = [I('original', 'Cor do carro', 0), I('onca', 'Onça-pintada', 80), I('palhaco', 'Peixe-palhaço', 100), I('tubarao', 'Tubarão', 100), I('estelar', 'Céu estrelado', 140), I('ouro', 'Ouro líquido', 180)];

const GRUPO = { roda: RODAS, corRoda: CORES_RODA, aro: AROS, acaba: ACABA, cor: PINTURAS, lancha: LANCHAS }; for (const g of [...VISUAL, ...LUZES]) GRUPO[g.id] = g.itens;
export const itensDe = (g) => GRUPO[g];
export const acha = (g, id) => GRUPO[g].find((q) => q.id === id) || GRUPO[g][0];
export const temItem = (g, id) => { const q = GRUPO[g].find((k) => k.id === id); return !!q && (!q.preco || (FORMA[SV.carro]?.fab || {})[g] === id || (g === 'cor' ? SV.cores.includes(id) : SV.itens.includes(g + ':' + id))); };
export const ganhaItem = (g, id) => { if (temItem(g, id)) return; g === 'cor' ? SV.cores.push(id) : SV.itens.push(g + ':' + id); };
// Carros de prêmio: vêm ao vencer todas as capitais de uma região.
export const regiaoFeita = (r) => { const l = FASES.filter((f) => f.regiao === r); return l.length > 0 && l.every((f) => SV.fases[f.id]?.estrelas?.[0]); };
export const temCarro = (id) => { const c = CARROS.find((k) => k.id === id); return !!c && (SV.carros.includes(id) || !!c.premio && regiaoFeita(c.premio)); };
export const nomeRegiao = (r) => REGIOES[r].nome;
export const nivel = (p) => Math.max(0, Math.min(3, SV.pecas[p] | 0));
export const monta = (id) => { const m = SV.montagem[id]; return m && typeof m === 'object' ? m : SV.montagem[id] = {}; };
export const fabrica = (id) => FORMA[id].fab || {}; // supercarros já saem com roda, cor e acabamento próprios
export function visual(id, prova = {}) { // o que aparece no carro; "prova" mostra um item antes de comprar
  const m = { ...fabrica(id), ...monta(id), ...prova }, dele = (q) => FORMA[id].fab ? q.so === id : !q.so, q0 = acha('cor', m.cor || SV.cor), p = dele(q0) ? q0 : acha('cor', FORMA[id].fab ? FORMA[id].fab.cor : 'terra'), v = { cor: p.cor, cor2: p.cor2, fio: p.fio, acaba: m.acaba || (p.brilho ? 'metalica' : 'brilhante'), num: m.num ?? FORMA[id].n, altura: m.altura }; const ld = LENDAS.find((k) => k.id === v.acaba); if (ld) { v.corPura = v.cor; v.cor = ld.base; delete v.cor2; } // a pintura viva precisa de fundo claro
  for (const k of ['roda', 'asa', 'faixa', 'capo', 'escape', 'neon', 'chama', 'vidro', 'aro', 'teto', 'friso', 'efeito', 'lanterna', 'aroLed', 'painel']) v[k] = acha(k, m[k]).id; const cr = acha('corRoda', m.corRoda); v.corRoda = cr.lenda ? 0xd8dadf : cr.cor; v.lendaRoda = cr.lenda; v.neonCor = acha('neon', m.neon).cor; v.ledCor = acha('corLed', m.corLed).cor; const fa = acha('farol', m.farol); if (fa.id !== 'original') v.farolCor = fa.cor; v.vidroCor = acha('vidro', m.vidro).cor; const c = acha('chama', m.chama); v.chamas = [c.cor, c.c2]; return v;
}
export function efeitos(id, mais = {}) { // desempenho final: carro + peças + regulagem
  const carro = CARROS.find((k) => k.id === id) || CARROS[0], c = carro.st, m = { ...monta(id), ...mais }, n = (p) => carro.maximo ? 3 : mais.pecas?.[p] ?? nivel(p), q = (k, a, b) => m[k] === a[0] ? a[1] : m[k] === b[0] ? b[1] : 1;
  return {
    v: c.v * (1 + .01 * n('motor')) * q('marcha', ['curta', .988], ['longa', 1.012]),
    ac: (c.ac || 1) * (1 + .09 * n('cambio') + .04 * n('peso')) * q('marcha', ['curta', 1.2], ['longa', .86]),
    g: c.g * (1 + .02 * n('pneus') + .01 * n('peso')) * q('altura', ['baixa', 1.025], ['alta', .975]), ad: 1 + .07 * n('pneus'),
    t: c.t * (1 + .045 * n('turbina')) * q('sopro', ['estouro', 1.09], ['folego', .93]), gasto: q('sopro', ['estouro', 1.3], ['folego', .76]),
    terra: c.terra * (1 + .06 * n('suspensao')) * q('altura', ['baixa', .92], ['alta', 1.1]), fr: 1 + .14 * n('freio'),
    garrafas: 1 + n('nitro'), nd: q('gas', ['soco', .62], ['longo', 1.55]) * 2.1, nf: (m.gas === 'soco' ? 1.62 : m.gas === 'longo' ? 1.38 : 1.48) + (carro.foguete ? .14 : 0), foguete: carro.foguete || 0,
  };
}
export const potencia = (e) => Math.round(200 + (e.v - .97) * 3000 + (e.t - 1) * 420 + (e.ac - 1) * 160 + (e.g - 1) * 260 + (e.garrafas - 1) * 18);
