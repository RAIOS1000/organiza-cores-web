// Estados Unidos: Nova York e Grand Canyon. Fontes em fatos-mexico-estados-unidos.md.
const R = { regiao: 'eua', voltas: 3 };
export default [
  {
    ...R, id: 'nova-york', numero: 85, dif: .76, nome: 'Nova York', uf: 'USA', estado: 'Estados Unidos', rivais: 0.931, musica: 'swingAvenida',
    cartao: [
      'O apelido dela é Grande Maçã. Quem espalhou o nome foi um jornalista de corridas de cavalo.',
      'A Estátua da Liberdade foi um presente do povo da França.',
      'No meio dos arranha-céus há um parque enorme, com lagos feitos por gente.',
    ],
    dicaTesouro: 'Um amigo peludo de laço vermelho espera na trilha de terra.',
    pista: { largura: 12.8, pontos: [[-144, 0], [-144, -46], [-143, -61], [-115, -102], [-49, -69], [-23, -76], [-7, -88], [4, -113], [25, -133], [124, -119], [166, -58], [160, -14], [126, -1], [42, -10], [30, 17], [58, 42], [156, 36], [183, 73], [186, 88], [174, 107], [105, 139], [38, 90], [-28, 94], [-128, 111], [-144, 81], [-144, 46]] },
    atalhos: [{ nome: 'Quinta rua', largura: 9, piso: 'pedra', pontos: [[-144, -40], [-64, -43], [27, -76], [95, -128]] }, { nome: 'Trilha do parque', largura: 8, piso: 'terra', pontos: [[-30, 94], [-64, 81], [-107, 64], [-144, 50]] }],
    aguas: [{ tipo: 'mar', ang: 270, dist: 164, onda: 2 }], praia: 4, urbano: .85, nRampas: 3, nPocas: 2,
    marcos: [{ tipo: 'empireState', x: -36, z: 20 }, { tipo: 'pracaLuzes', x: -52, z: -140 }, { tipo: 'parqueCentral', x: 20, z: 156 }, { tipo: 'ruaTaxis', x: 100, z: -60 }, { tipo: 'lojaUrsos', x: 116, z: 84 }, { tipo: 'estatuaLiberdade', x: -226, z: 44, rot: 270, agua: 1 }, { tipo: 'ponteBrooklyn', x: -224, z: -92, rot: 270, agua: 1 }],
    paineis: ['NOVA YORK', 'GRANDE MAÇÃ', 'PONTE DO BROOKLYN', 'ATLAS GT'], portico: { s: 0, cores: [0xf8c020, 0x1c1c20, 0xf8c020] }, cores: { zebraB: 0xf0b018, chao: 0x88a868, chao2: 0x708f54, calcada: 0xc8c4bc, agua: 0x24648c, raso: 0x5a94a4, areia: 0xb8b0a0, ceu: 0xf0f2f4, ceuAlto: 0x4a88c8 }, sol: [-85, 125, 75],
    predios: { semente: 853, n: 160, alto: 40, cores: [0xa85a44, 0xc8b8a0, 0x8a98a8, 0x7a5a4c, 0xd8d0c0, 0x5c7488] }, ruaArborizada: { passo: 17, especies: ['mangueira', 'arbusto', 'alamo', 'arbusto'] }, mata: ['mangueira', 'alamo', 'arbusto'], fundo: ['arbusto', 'mangueira', 'capim'], serra: { altos: [8, 12, 16], cores: [0x8a9c84, 0x98a6a0, 0xa8b4bc], neve: [0, 0, 0] }, voam: { tipo: 'ave', n: 14 },
    item: { tipo: 'macaGrande', nome: 'maçã', cores: [0xd8202c, 0x4fa83c] }, especial: { tipo: 'taxizinho', nome: 'Táxi amarelo' }, caixa: { cores: [0xf8c020, 0x1c1c20] }, carrinho: { tipo: 'venda', cores: [0xd8302a, 0xf8c830, 0xffffff] },
    tesouro: { tipo: 'ursinho', nome: 'Ursinho de pelúcia' },
    perguntas: [
      { p: 'De que cor era a Estátua da Liberdade quando ficou pronta?', o: ['Cor de cobre', 'Azul', 'Listrada'], c: 0, e: 'Ela é feita de cobre, que muda de cor com o ar. Em uns 20 anos, ficou toda verde.' },
      { p: 'Que animais desfilaram na ponte do Brooklyn, em 1884?', o: ['Pinguins', 'Elefantes', 'Girafas'], c: 1, e: 'Eram 21 elefantes de um circo. Serviram para mostrar a todos que a ponte era forte.' },
      { p: 'Quanto tempo levou a obra do Empire State?', o: ['Cem anos', 'Dez anos', 'Pouco mais de um ano'], c: 2, e: 'Foram só 410 dias para fazer 102 andares!' },
    ],
    figurinhas: [
      { id: 'ny-maca', m: 'macaGrande', tipo: 'História', nome: 'A Grande Maçã', t: 'Nos anos 1920, um jornalista ouviu o apelido de tratadores de cavalos e passou a usá-lo no jornal.' },
      { id: 'ny-taxi', m: 'taxizinho', tipo: 'Costume', nome: 'Táxi amarelo', t: 'Desde 1967, os táxis oficiais têm de ser amarelos, para todo mundo reconhecer de longe.' },
      { id: 'ny-estatua', m: 'estatuaLiberdade', tipo: 'Monumento', nome: 'Estátua da Liberdade', t: 'Tem 46 metros, ou 93 com a base. O esqueleto de ferro é do mesmo Eiffel da torre de Paris.' },
      { id: 'ny-ponte', m: 'ponteBrooklyn', tipo: 'Monumento', nome: 'Ponte do Brooklyn', t: 'Inaugurada em 1883, tem mais de 1.800 metros. Dá para atravessar a pé, por cima dos carros.' },
      { id: 'ny-empire', m: 'empireState', tipo: 'Monumento', nome: 'Empire State', t: 'A ponta foi pensada para amarrar dirigíveis! O vento era tão forte que desistiram.' },
      { id: 'ny-urso', m: 'ursinho', tipo: 'Tesouro', nome: 'Ursinho de pelúcia', tesouro: true, t: 'Em inglês ele se chama Teddy, o apelido de um presidente. Leia a história para saber por quê!' },
    ],
  },
  {
    ...R, id: 'grand-canyon', numero: 86, dif: .77, nome: 'Grand Canyon', uf: 'USA', estado: 'Arizona, Estados Unidos', rivais: 0.814, musica: 'violaCanion',
    cartao: [
      'É um vale gigante, com 446 quilômetros de comprimento e quase 2 de fundura.',
      'Quem cavou tudo isso foi um rio, o Colorado, com muita paciência.',
      'As pedras do fundo têm quase 2 bilhões de anos.',
    ],
    dicaTesouro: 'Uma ave de asas enormes pousou na trilha de terra.',
    pista: { largura: 12.4, pontos: [[0, 140], [46, 140], [88, 139], [96, 98], [84, 63], [77, -20], [119, -45], [143, -74], [159, -92], [157, -123], [97, -140], [66, -137], [0, -155], [-55, -125], [-18, -24], [-56, -6], [-127, -42], [-143, -46], [-178, -34], [-185, 54], [-150, 77], [-122, 33], [-88, 51], [-98, 123], [-71, 140], [-46, 140]] },
    atalhos: [{ nome: 'Estrada do mirante', largura: 9, piso: 'pedra', pontos: [[-29, -149], [-94, -144], [-151, -104], [-175, -39]] }, { nome: 'Trilha das mulas', largura: 8, piso: 'terra', pontos: [[96, 106], [134, 52], [159, -23], [159, -92]] }],
    aguas: [], urbano: .1, nRampas: 5, nPocas: 0,
    marcos: [{ tipo: 'tremVapor', x: -4, z: 60 }, { tipo: 'torreVigia', x: 36, z: -76 }, { tipo: 'mulasTrilha', x: -92, z: -84 }, { tipo: 'cachoeiraAzul', x: 156, z: 116 }, { tipo: 'barcosPowell', x: -140, z: 116 }, { tipo: 'condores', x: -140, z: -4 }, { tipo: 'grandeCanion', x: 10, z: -196, rot: 0 }],
    paineis: ['GRAND CANYON', 'RIO COLORADO', 'PARQUE NACIONAL', 'ATLAS GT'], portico: { s: 0, cores: [0xc8543a, 0xf4e0b8, 0x2aa0a8] }, cores: { zebraB: 0xc8543a, chao: 0xdca878, chao2: 0xc88c5c, mato: 0x9a9a5c, terra: 0xa85a3c, calcada: 0xecd0a8, areia: 0xe8c090, ceu: 0xffeedc, ceuAlto: 0x3a86d0 }, sol: [60, 120, 105],
    predios: { semente: 864, n: 20, alto: 5, estilo: 'chale', cores: [0xa87a54, 0x8a5a3c, 0xc89a6c] }, ruaArborizada: { passo: 22, especies: ['pinheiro', 'arbusto', 'arbusto', 'arbusto'] }, mata: ['pinheiro', 'arbusto', 'arbusto'], fundo: ['arbusto', 'capim', 'pinheiro'], serra: { altos: [18, 26, 34], cores: [0xc87850, 0xd89a70, 0xb87a70], neve: [0, 0, 0] }, voam: { tipo: 'condor', n: 4 },
    item: { tipo: 'cactoFlor', nome: 'cacto em flor', cores: [0x5aa060, 0xe8408a] }, especial: { tipo: 'papaLeguas', nome: 'Papa-léguas' }, caixa: { cores: [0xc8543a, 0xf4e0b8] }, carrinho: { tipo: 'vagonete', cores: [0xc8543a, 0xf4e0b8, 0x2aa0a8] },
    tesouro: { tipo: 'condorzinho', nome: 'Condor-da-califórnia' },
    perguntas: [
      { p: 'Quem cavou o Grand Canyon?', o: ['O rio Colorado', 'Uma escavadeira', 'Um meteoro'], c: 0, e: 'O rio trabalha nisso há 5 ou 6 milhões de anos, levando pedra e areia embora.' },
      { p: 'Como as cartas chegam à vila de Supai, no fundo do cânion?', o: ['De metrô', 'No lombo de mulas', 'De navio'], c: 1, e: 'A estrada não chega lá. Só dá para ir a pé, com animais de carga ou de helicóptero.' },
      { p: 'Quanto medem as asas abertas do condor-da-califórnia?', o: ['30 centímetros', '1 metro', 'Uns 3 metros'], c: 2, e: 'É mais que a altura de uma porta! Ele plana por horas quase sem bater as asas.' },
    ],
    figurinhas: [
      { id: 'gc-cacto', m: 'cactoFlor', tipo: 'Natureza', nome: 'Cacto em flor', t: 'No fundo quente e seco do cânion crescem vários cactos. No alto, mais frio, há florestas de pinheiro.' },
      { id: 'gc-papa', m: 'papaLeguas', tipo: 'Natureza', nome: 'Papa-léguas', t: 'Ele existe de verdade! É uma ave do deserto que prefere correr: chega a 32 quilômetros por hora.' },
      { id: 'gc-canion', m: 'grandeCanion', tipo: 'Natureza', nome: 'O cânion', t: 'Cada faixa colorida é uma camada de pedra de uma época. Quanto mais fundo, mais antiga.' },
      { id: 'gc-barcos', m: 'barcosPowell', tipo: 'História', nome: 'Os barcos de Powell', t: 'Em 1869, dez homens em quatro barcos desceram o rio sem saber o que havia na próxima curva.' },
      { id: 'gc-agua', m: 'cachoeiraAzul', tipo: 'Povo', nome: 'Povo Havasupai', t: 'O nome quer dizer povo da água azul-esverdeada. Eles moram no cânion há mais de 800 anos.' },
      { id: 'gc-condor', m: 'condorzinho', tipo: 'Tesouro', nome: 'Condor-da-califórnia', tesouro: true, t: 'Quase desapareceu, e hoje voa de novo sobre o cânion. É a maior ave que voa na América do Norte.' },
    ],
  },
];
