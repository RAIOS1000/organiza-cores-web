// Oficina: tudo o que dá para comprar, trocar e regular no carro. Só moedas do jogo.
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
export const RODAS = [I('serra', 'Serra', 0), I('estrela', 'Estrela', 60), I('forquilha', 'Forquilha', 90), I('calota', 'Calota lisa', 90), I('trilha', 'Trilha', 120), I('arame', 'Raiada', 130), I('peneira', 'Peneira', 150), I('boleadeira', 'Boleadeira', 160), I('sol', 'Sol', 170), I('ipe', 'Flor de ipê', 200), I('catavento', 'Cata-vento', 220), I('helice', 'Hélice', 240), I('onda', 'Onda', 260)];
export const CORES_RODA = [I('prata', 'Prata', 0, { cor: 0xaeb2bb }), I('grafite', 'Grafite', 0, { cor: 0x3b3d45 }), I('preta', 'Preta', 30, { cor: 0x17181c }), I('branca', 'Branca', 30, { cor: 0xf2f0ea }), I('ouro', 'Ouro', 80, { cor: 0xd9a02c }), I('bronze', 'Bronze', 60, { cor: 0x8f5a34 }), I('vermelha', 'Vermelha', 40, { cor: 0xc9281f }), I('azul', 'Azul', 40, { cor: 0x1f6fd0 }), I('verde', 'Verde', 40, { cor: 0x3f9a3a }), I('rosa', 'Rosa', 40, { cor: 0xea5f9e }), I('laranja', 'Laranja', 40, { cor: 0xf07a1c })];
export const AROS = [I('medio', 'Normal', 0), I('pequeno', 'Pneu alto', 40), I('grande', 'Aro grande', 80)];
export const VISUAL = [
  { id: 'asa', nome: 'Aerofólio', itens: [I('original', 'Original', 0), I('nenhuma', 'Sem', 0), I('pato', 'Rabo de pato', 80), I('rali', 'Rali', 120), I('pista', 'Pista', 160), I('dupla', 'Dois andares', 220), I('gigante', 'Gigante', 300)] },
  { id: 'faixa', nome: 'Adesivo', itens: [I('original', 'Original', 0), I('nenhuma', 'Sem', 0), I('dupla', 'Faixa dupla', 40), I('lado', 'Lateral', 40), I('cunha', 'Cunha', 40), I('saia', 'Saia e blusa', 60), I('raio', 'Raio', 90), I('ondas', 'Ondas', 90), I('xadrez', 'Xadrez', 90), I('bandeirinhas', 'Bandeirinhas', 120), I('chamas', 'Chamas', 150), I('onca', 'Onça-pintada', 180)] },
  { id: 'capo', nome: 'Capô', itens: [I('original', 'Original', 0), I('entrada', 'Entrada de ar', 90), I('motor', 'Motor à mostra', 250)] },
  { id: 'escape', nome: 'Escapamento', itens: [I('original', 'Duplo', 0), I('quatro', 'Quatro saídas', 80), I('central', 'Central', 90), I('lateral', 'Lateral', 120)] },
  { id: 'neon', nome: 'Neon', cores: 1, itens: [I('nenhum', 'Sem', 0), I('azul', 'Azul', 150, { cor: 0x2f9bff }), I('verde', 'Verde', 150, { cor: 0x38e07a }), I('rosa', 'Rosa', 150, { cor: 0xff4fa8 }), I('roxo', 'Roxo', 150, { cor: 0x9a5cff }), I('laranja', 'Laranja', 150, { cor: 0xff8a2a }), I('branco', 'Branco', 150, { cor: 0xe8f4ff })] },
  { id: 'chama', nome: 'Cor da chama', cores: 1, itens: [I('fogo', 'Fogo', 0, { cor: 0xff7a1a, c2: 0xffb52e }), I('azul', 'Azul', 60, { cor: 0x2f8bff, c2: 0x9fe0ff }), I('verde', 'Verde', 60, { cor: 0x2fc85a, c2: 0xc6ff8a }), I('rosa', 'Rosa', 60, { cor: 0xff4fa0, c2: 0xffc2e0 }), I('roxa', 'Roxa', 60, { cor: 0x8b4dff, c2: 0xd9b8ff })] },
  { id: 'vidro', nome: 'Vidros', cores: 1, itens: [I('original', 'Original', 0, { cor: 0x46607a }), I('fume', 'Fumê', 50, { cor: 0x0c0c10 }), I('azul', 'Azul', 70, { cor: 0x1f7fe0 }), I('ambar', 'Âmbar', 70, { cor: 0xd98a1c }), I('rosa', 'Rosa', 70, { cor: 0xd9508f })] },
];
export const ACABA = [I('brilhante', 'Brilhante', 0), I('metalica', 'Metálica', 80), I('fosca', 'Fosca', 100), I('perolada', 'Perolada', 200), I('espelho', 'Espelhada', 400)];

const GRUPO = { roda: RODAS, corRoda: CORES_RODA, aro: AROS, acaba: ACABA, cor: PINTURAS }; for (const g of VISUAL) GRUPO[g.id] = g.itens;
export const itensDe = (g) => GRUPO[g];
export const acha = (g, id) => GRUPO[g].find((q) => q.id === id) || GRUPO[g][0];
export const temItem = (g, id) => { const q = GRUPO[g].find((k) => k.id === id); return !!q && (!q.preco || (g === 'cor' ? SV.cores.includes(id) : SV.itens.includes(g + ':' + id))); };
export const ganhaItem = (g, id) => { if (temItem(g, id)) return; g === 'cor' ? SV.cores.push(id) : SV.itens.push(g + ':' + id); };
// Carros de prêmio: vêm ao vencer todas as capitais de uma região.
export const regiaoFeita = (r) => { const l = FASES.filter((f) => f.regiao === r); return l.length > 0 && l.every((f) => SV.fases[f.id]?.estrelas?.[0]); };
export const temCarro = (id) => { const c = CARROS.find((k) => k.id === id); return !!c && (SV.carros.includes(id) || !!c.premio && regiaoFeita(c.premio)); };
export const nomeRegiao = (r) => REGIOES[r].nome;
export const nivel = (p) => Math.max(0, Math.min(3, SV.pecas[p] | 0));
export const monta = (id) => { const m = SV.montagem[id]; return m && typeof m === 'object' ? m : SV.montagem[id] = {}; };
export function visual(id, prova = {}) { // o que aparece no carro; "prova" mostra um item antes de comprar
  const m = { ...monta(id), ...prova }, p = acha('cor', m.cor || SV.cor), v = { cor: p.cor, acaba: m.acaba || (p.brilho ? 'metalica' : 'brilhante'), num: m.num ?? FORMA[id].n, altura: m.altura };
  for (const k of ['roda', 'asa', 'faixa', 'capo', 'escape', 'neon', 'chama', 'vidro', 'aro']) v[k] = acha(k, m[k]).id; v.corRoda = acha('corRoda', m.corRoda).cor; v.neonCor = acha('neon', m.neon).cor; v.vidroCor = acha('vidro', m.vidro).cor; const c = acha('chama', m.chama); v.chamas = [c.cor, c.c2]; return v;
}
export function efeitos(id, mais = {}) { // desempenho final: carro + peças + regulagem
  const c = (CARROS.find((k) => k.id === id) || CARROS[0]).st, m = { ...monta(id), ...mais }, n = (p) => mais.pecas?.[p] ?? nivel(p), q = (k, a, b) => m[k] === a[0] ? a[1] : m[k] === b[0] ? b[1] : 1;
  return {
    v: c.v * (1 + .01 * n('motor')) * q('marcha', ['curta', .988], ['longa', 1.012]),
    ac: (c.ac || 1) * (1 + .09 * n('cambio') + .04 * n('peso')) * q('marcha', ['curta', 1.2], ['longa', .86]),
    g: c.g * (1 + .02 * n('pneus') + .01 * n('peso')) * q('altura', ['baixa', 1.025], ['alta', .975]), ad: 1 + .07 * n('pneus'),
    t: c.t * (1 + .045 * n('turbina')) * q('sopro', ['estouro', 1.09], ['folego', .93]), gasto: q('sopro', ['estouro', 1.3], ['folego', .76]),
    terra: c.terra * (1 + .06 * n('suspensao')) * q('altura', ['baixa', .92], ['alta', 1.1]), fr: 1 + .14 * n('freio'),
    garrafas: 1 + n('nitro'), nd: q('gas', ['soco', .62], ['longo', 1.55]) * 2.1, nf: m.gas === 'soco' ? 1.62 : m.gas === 'longo' ? 1.38 : 1.48,
  };
}
export const potencia = (e) => Math.round(200 + (e.v - .97) * 3000 + (e.t - 1) * 420 + (e.ac - 1) * 160 + (e.g - 1) * 260 + (e.garrafas - 1) * 18);
