// Brasília: a grande final, com um piloto de cada região.
export default [
  {
    regiao: 'final', voltas: 3, id: 'brasilia', numero: 27, nome: 'Brasília', uf: 'DF', estado: 'Distrito Federal', rivais: .88, musica: 'choro',
    pilotos: [{ nome: 'Tião (Centro-Oeste)', carro: 'boiadeira', cor: 0x2e9e5b }, { nome: 'Cauã (Norte)', carro: 'faisca', cor: 0x1f8f8a }, { nome: 'Zefa (Nordeste)', carro: 'poeira', cor: 0xf28a1e }, { nome: 'Dito (Sudeste)', carro: 'vento', cor: 0x7d4fc4 }, { nome: 'Frida (Sul)', carro: 'cerradinho', cor: 0x2f6fd0 }],
    cartao: [
      'Brasília foi inaugurada em 21 de abril de 1960. Cerca de 60 mil operários ergueram a cidade em pouco mais de três anos.',
      'Visto do alto, o plano da cidade lembra um avião, com dois eixos que se cruzam. É Patrimônio Mundial desde 1987.',
      'Esta é a grande final. Os melhores pilotos das cinco regiões vieram correr no Eixo Monumental.',
    ],
    dicaTesouro: 'O desenho da cidade está na trilha de terra, no lado oeste, longe do lago.',
    pista: { largura: 12.6, pontos: [[-70, 60], [42, 35], [70, 5], [39, -29], [-10, -36], [-14, -71], [56, -92], [102, -70], [167, -141], [161, -170], [106, -169], [57, -165], [19, -130], [-13, -116], [-46, -85], [-74, -91], [-78, -114], [-83, -152], [-148, -170], [-191, -145], [-190, -92], [-93, -63], [-122, 6], [-155, 15], [-194, 42], [-185, 75]] },
    morros: [{ x: 60, z: -120, r: 90, h: 6 }], aguas: [{ tipo: 'mar', ang: 90, dist: 200, onda: 7 }], praia: 2, orla: 12,
    atalhos: [{ nome: 'Via do lago', largura: 9, piso: 'pedra', pontos: [[12, -90], [54, -124], [114, -147], [171, -149]] }, { nome: 'Trilha do cerrado', largura: 8, piso: 'terra', pontos: [[-195, -133], [-220, -73], [-209, -5], [-163, 46]] }],
    urbano: .5, nRampas: 1, marcos: [{ tipo: 'congressoNacional', x: 160, z: 42 }, { tipo: 'catedralBrasilia', x: -30, z: 6 }, { tipo: 'candangos', x: 34, z: 84 }, { tipo: 'superquadra', x: -52, z: 102 }, { tipo: 'superquadra', x: 60, z: 118 }, { tipo: 'ponteJK', x: 292, z: -40, rot: 0, agua: 1 }],
    paineis: ['BRASÍLIA', 'GRANDE FINAL', 'EIXO MONUMENTAL', 'ROTA BRASIL'], portico: { s: 0, cores: [0x2f9a4a, 0xf5d020, 0x2f6fd0] }, cores: { ceu: 0xe2eef6, ceuAlto: 0x2f7fd0, zebraB: 0x2f9a4a, agua: 0x2f7f9c, raso: 0x8ab8a8, areia: 0xc4703c, terra: 0xb5562c, chao: 0xb8b060, chao2: 0x8fae50 },
    predios: { semente: 277, n: 80, alto: 18, cores: [0xffffff, 0xf4f2ea, 0xe4e8ea, 0xd8dfe2, 0xf0e8d8] }, ruaArborizada: { passo: 9, especies: ['ipe', 'ipeRosa', 'ipe', 'cerrado'] }, mata: ['cerrado', 'ipe', 'cerrado', 'ipeRosa'], fundo: ['cerrado', 'ipe', 'cerrado'], serra: { altos: [12, 20, 30] }, voam: { tipo: 'ave', n: 6 },
    item: { tipo: 'ipeFlor', nome: 'flor de ipê', cores: [0xffc814, 0xffdc4a] }, especial: { tipo: 'baru', nome: 'Castanha de baru' }, caixa: { tipo: 'cone', cores: [0xf2662a, 0xffffff] }, carrinho: { tipo: 'onibus', cores: [0xffffff, 0x2f9a4a, 0xf5d020] },
    tesouro: { tipo: 'planoPiloto', nome: 'Plano da cidade' },
    perguntas: [
      { p: 'O plano de Brasília, visto do alto, lembra o quê?', o: ['Um peixe', 'Um avião', 'Uma bola'], c: 1, e: 'As quadras onde as pessoas moram ficam nas asas.' },
      { p: 'O Lago Paranoá é natural?', o: ['Sim, sempre existiu', 'Não, foi feito para a cidade', 'É um pedaço do mar'], c: 1, e: 'Ele tem 48 quilômetros quadrados e surgiu junto com Brasília.' },
      { p: 'Quem eram os candangos?', o: ['Os trabalhadores que construíram a cidade', 'Pássaros do Cerrado', 'Pilotos de corrida'], c: 0, e: 'Eles vieram de muitos lugares do Brasil e têm uma escultura em sua homenagem.' },
    ],
    figurinhas: [
      { id: 'br-baru', m: 'baru', tipo: 'Comida', nome: 'Baru', t: 'Castanha do Cerrado que se come torrada. O gosto lembra o amendoim.' },
      { id: 'br-choro', m: 'choroBandolim', tipo: 'Música', nome: 'Choro', t: 'Virou Patrimônio Cultural do Brasil em 2024. O pedido saiu do Clube do Choro de Brasília.' },
      { id: 'br-catedral', m: 'catedralBrasilia', tipo: 'Monumento', nome: 'Catedral', t: 'Dezesseis colunas curvas sobem para o céu, com vitrais coloridos entre elas. Ficou pronta em 1970.' },
      { id: 'br-ponte', m: 'ponteJK', tipo: 'Monumento', nome: 'Ponte JK', t: 'Três arcos de cerca de 60 metros cruzam a pista de um lado para o outro sobre o Lago Paranoá.' },
      { id: 'br-ipe', m: 'planta:ipe', tipo: 'Natureza', nome: 'Ipês', t: 'O Distrito Federal tem cerca de 230 mil. Na seca, eles florescem em etapas: roxos, amarelos, rosas e brancos.' },
      { id: 'br-plano', m: 'planoPiloto', tipo: 'Tesouro', nome: 'Plano da cidade', tesouro: true, t: 'Dois eixos que se cruzam deram origem à cidade. A partir desse desenho, tudo foi construído do zero no Cerrado.' },
    ],
  },
];
