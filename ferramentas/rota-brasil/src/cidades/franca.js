// França: Paris e Monte Saint-Michel. Fontes em fatos-franca-italia.md.
const R = { regiao: 'franca', voltas: 3 };
export default [
  {
    ...R, id: 'paris', numero: 67, dif: .7, nome: 'Paris', uf: 'FRA', estado: 'Capital da França', rivais: 0.869, musica: 'valsaParis',
    cartao: [
      'O nome vem dos parísios, o povo gaulês que morava nas margens do rio Sena.',
      'O lema da cidade fala de um barco: as ondas o balançam, mas ele não afunda.',
      'Cidade Luz não é só por causa das lâmpadas. É também pelas ideias dos grandes pensadores que viviam aqui.',
    ],
    dicaTesouro: 'Um barco que não afunda espera na trilha de terra.',
    pista: { largura: 12.8, pontos: [[0, 140], [46, 140], [83, 139], [109, 85], [77, 47], [78, -13], [104, -52], [123, -68], [158, -98], [128, -149], [57, -140], [35, -107], [12, -95], [-31, -90], [-69, -111], [-135, -168], [-174, -138], [-144, -96], [-94, -84], [-60, -59], [-87, 8], [-152, 32], [-168, 57], [-133, 116], [-78, 140], [-46, 140]] },
    atalhos: [{ nome: 'Rua dos pintores', largura: 9, piso: 'pedra', pontos: [[107, -151], [33, -181], [-62, -188], [-143, -168]] }, { nome: 'Trilha do jardim', largura: 8, piso: 'terra', pontos: [[108, 94], [142, 41], [162, -32], [158, -99]] }],
    aguas: [{ tipo: 'mar', ang: 180, dist: 164, onda: 2 }], praia: 4, urbano: .7, nRampas: 3, nPocas: 2,
    marcos: [{ tipo: 'torreEiffel', x: 16, z: 58 }, { tipo: 'palacioLouvre', x: -72, z: 72 }, { tipo: 'notreDame', x: 10, z: -32 }, { tipo: 'arcoTriunfo', x: 98, z: -106 }, { tipo: 'colinaPintores', x: -152, z: -36 }, { tipo: 'cafeParis', x: 160, z: 110 }, { tipo: 'barcoSena', x: -50, z: 196, rot: 180, agua: 1 }],
    paineis: ['PARIS', 'RIO SENA', 'CIDADE LUZ', 'ATLAS GT'], portico: { s: 0, cores: [0x1f4fa8, 0xffffff, 0xe0263a] }, cores: { zebraB: 0x1f4fa8, chao: 0x8ab456, chao2: 0x6c9c46, calcada: 0xe4dac6, agua: 0x3f8494, raso: 0x7ab0b0, ceu: 0xeaf0f6, ceuAlto: 0x4a8ed0 }, sol: [80, 130, 90],
    predios: { semente: 701, n: 140, alto: 17, estilo: 'torre', cores: [0xf2e4c4, 0xf8ecd2, 0xeedcb8, 0xf6e8cc, 0xe8d8b4] }, ruaArborizada: { passo: 13, especies: ['mangueira', 'arbusto', 'alamo', 'arbusto'] }, mata: ['mangueira', 'alamo', 'arbusto'], fundo: ['mangueira', 'arbusto', 'capim'], serra: { altos: [8, 12, 18], cores: [0x7a9c60, 0x8aa67c, 0x9cacac], neve: [0, 0, 0] }, voam: { tipo: 'ave', n: 14 },
    item: { tipo: 'croissant', nome: 'croissant', cores: [0xe8a448, 0xc87828] }, especial: { tipo: 'baguete', nome: 'Baguete' }, caixa: { cores: [0x1f4fa8, 0xffffff] }, carrinho: { tipo: 'venda', cores: [0x1f4fa8, 0xffffff, 0xe0263a] },
    tesouro: { tipo: 'barcoParis', nome: 'Barco de Paris' },
    perguntas: [
      { p: 'O que acontece com a Torre Eiffel no calor?', o: ['Ela derrete', 'O topo se afasta do sol', 'Ela muda de lugar'], c: 1, e: 'O lado que pega sol estica um pouquinho, e o topo pode se mexer até 18 centímetros.' },
      { p: 'O que o Louvre era antes de ser museu?', o: ['Uma fortaleza', 'Um estádio', 'Uma padaria'], c: 0, e: 'Os restos do castelo antigo ainda podem ser vistos no andar de baixo.' },
      { p: 'De que país veio o avô do croissant?', o: ['Do Japão', 'Do Brasil', 'Da Áustria'], c: 2, e: 'Um pãozinho austríaco em forma de lua fez sucesso em Paris. Os padeiros franceses criaram a massa folhada.' },
    ],
    figurinhas: [
      { id: 'pa-croissant', m: 'croissant', tipo: 'Comida', nome: 'Croissant', t: 'A manteiga é dobrada com a massa várias vezes. É isso que faz as camadas crocantes.' },
      { id: 'pa-baguete', m: 'baguete', tipo: 'Comida', nome: 'Baguete', t: 'Leva só farinha, água, sal e fermento. O jeito de fazer entrou na lista da UNESCO em 2022.' },
      { id: 'pa-torre', m: 'torreEiffel', tipo: 'Monumento', nome: 'Torre Eiffel', t: 'Tem 330 metros, 18 mil peças de ferro e 2 milhões e meio de rebites. Era para durar só 20 anos.' },
      { id: 'pa-louvre', m: 'palacioLouvre', tipo: 'Arte', nome: 'Museu do Louvre', t: 'Mostra cerca de 35 mil obras. A pirâmide de vidro, aberta em 1989, foi criada por Ieoh Ming Pei.' },
      { id: 'pa-notre', m: 'notreDame', tipo: 'História', nome: 'Notre-Dame', t: 'Um incêndio derrubou a flecha em 2019. A catedral foi restaurada e reabriu em dezembro de 2024.' },
      { id: 'pa-barco', m: 'barcoParis', tipo: 'Tesouro', nome: 'Barco de Paris', tesouro: true, t: 'Está no brasão da cidade, junto do lema em latim: Fluctuat nec mergitur.' },
    ],
  },
  {
    ...R, id: 'mont-saint-michel', numero: 68, dif: .72, nome: 'Monte Saint-Michel', uf: 'FRA', estado: 'Normandia, França', rivais: 0.814, musica: 'mareNormanda', saudacao: 'Bem-vindo ao',
    cartao: [
      'É um morro de pedra no meio de uma baía, com uma abadia no alto.',
      'A maré sobe e desce até uns 14 metros. Nas maiores, o monte vira ilha de verdade.',
      'Só umas 20 pessoas moram ali, mas mais de três milhões vêm visitar todo ano.',
    ],
    dicaTesouro: 'Um anjo dourado brilha na trilha de terra.',
    pista: { largura: 12.4, pontos: [[0, -138], [-46, -138], [-108, -138], [-136, -114], [-132, -78], [-103, -55], [-69, -5], [-149, 65], [-162, 112], [-170, 137], [-151, 160], [-93, 143], [-26, 114], [1, 131], [33, 143], [63, 158], [107, 147], [117, 82], [47, 65], [35, 26], [25, -2], [59, -66], [123, -84], [133, -122], [105, -138], [46, -138]] },
    atalhos: [{ nome: 'Caminho dos peregrinos', largura: 9, piso: 'pedra', pontos: [[-137, -113], [-170, -43], [-184, 49], [-170, 131]] }, { nome: 'Trilha das ovelhas', largura: 8, piso: 'terra', pontos: [[121, 101], [164, 43], [170, -33], [133, -100]] }],
    aguas: [{ tipo: 'mar', ang: 0, dist: 162, onda: 6 }], praia: 16, urbano: .3, nRampas: 3, nPocas: 4,
    marcos: [{ tipo: 'monteMichel', x: 10, z: -310, agua: 1 }, { tipo: 'peregrinosBaia', x: -60, z: -188, agua: 1 }, { tipo: 'ruaNormanda', x: -20, z: -64 }, { tipo: 'cozinhaOmelete', x: -28, z: 44 }, { tipo: 'ovelhasSal', x: 100, z: 0 }, { tipo: 'claustroMichel', x: -62, z: 74 }],
    paineis: ['MONTE SAINT-MICHEL', 'NORMANDIA', 'CUIDADO COM A MARÉ', 'ATLAS GT'], portico: { s: 0, cores: [0xd8303a, 0xf4c430, 0xd8303a] }, cores: { zebraB: 0xc8303a, chao: 0x8cb85c, chao2: 0x70a04a, calcada: 0xd8d0c0, agua: 0x5a98a4, raso: 0xa8c4b8, areia: 0xe4d4ac, ceu: 0xeef2f4, ceuAlto: 0x5a9ad4 }, sol: [70, 120, -90],
    predios: { semente: 712, n: 40, alto: 9, estilo: 'chale', cores: [0xfdf6e4, 0xf0dcc0, 0xe8d0b8, 0xf8eed8] }, ruaArborizada: { passo: 17, especies: ['arbusto', 'alamo', 'arbusto', 'mangueira'] }, mata: ['mangueira', 'alamo', 'arbusto'], fundo: ['arbusto', 'capim', 'capim'], serra: { altos: [6, 10, 14], cores: [0x7aa860, 0x8cb078, 0x9cb4a4], neve: [0, 0, 0] }, voam: { tipo: 'ave', n: 18 },
    item: { tipo: 'omelete', nome: 'omelete', cores: [0xf8cc3c, 0xd87a40] }, especial: { tipo: 'conchaPeregrino', nome: 'Concha do peregrino' }, caixa: { cores: [0xc8303a, 0xffffff] }, carrinho: { tipo: 'venda', cores: [0xc8303a, 0xffffff, 0xf4c430] },
    tesouro: { tipo: 'arcanjoDourado', nome: 'Arcanjo dourado' },
    perguntas: [
      { p: 'Por que é perigoso atravessar a baía sozinho?', o: ['Tem dragões', 'Tem maré rápida e areia movediça', 'Tem muito trânsito'], c: 1, e: 'Hoje a travessia a pé é feita com guia, que conhece o horário do mar.' },
      { p: 'O que o monte já foi, além de abadia?', o: ['Um zoológico', 'Um aeroporto', 'Uma prisão'], c: 2, e: 'Depois da Revolução Francesa, a abadia virou cadeia, e ficou assim até 1863.' },
      { p: 'Como a pedra chegou ao alto do morro?', o: ['De barco e arrastada', 'De helicóptero', 'Cresceu sozinha'], c: 0, e: 'O granito vinha de ilhas próximas e era puxado morro acima.' },
    ],
    figurinhas: [
      { id: 'mm-omelete', m: 'omelete', tipo: 'Comida', nome: 'Omelete do monte', t: 'Anne Poulard cozinhava para os visitantes no século 19. A omelete dela, bem fofa, ficou famosa no mundo.' },
      { id: 'mm-concha', m: 'conchaPeregrino', tipo: 'Costume', nome: 'Concha do peregrino', t: 'Quem viajava a pé até um lugar santo levava uma concha como lembrança da caminhada.' },
      { id: 'mm-monte', m: 'monteMichel', tipo: 'Monumento', nome: 'O monte', t: 'Diz a lenda que, no ano 708, o arcanjo Miguel pediu ao bispo Aubert uma igreja nesta pedra.' },
      { id: 'mm-ovelha', m: 'ovelhasSal', tipo: 'Natureza', nome: 'Ovelhas do sal', t: 'Pastam num capim que a maré alta molha de água do mar.' },
      { id: 'mm-claustro', m: 'claustroMichel', tipo: 'Arte', nome: 'O claustro', t: 'Um jardim cercado de colunas finas, no alto da abadia. Era o lugar de pensar em silêncio.' },
      { id: 'mm-anjo', m: 'arcanjoDourado', tipo: 'Tesouro', nome: 'Arcanjo dourado', tesouro: true, t: 'Fica na ponta da torre, a 156 metros do mar. Tem 3 metros e meio e pesa 820 quilos.' },
    ],
  },
];
