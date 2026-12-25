// Cuba e Panamá: Havana e Canal do Panamá. Fontes em fatos-canada-cuba-panama.md.
const R = { regiao: 'cubapanama', voltas: 3 };
export default [
  {
    ...R, id: 'havana', numero: 89, dif: .77, nome: 'Havana', uf: 'CUB', estado: 'Cuba', rivais: 0.807, musica: 'sonMalecon',
    cartao: [
      'É a capital de Cuba, uma ilha do mar do Caribe.',
      'Pelas ruas passam carros coloridos com mais de 60 anos de idade.',
      'Fortes de pedra guardavam o porto contra os piratas.',
    ],
    dicaTesouro: 'O menor pássaro do mundo está voando sobre a trilha de terra.',
    pista: { largura: 12.6, pontos: [[0, -138], [46, -138], [77, -136], [105, -79], [153, -63], [164, -23], [166, 51], [167, 124], [130, 129], [103, 61], [68, 68], [46, 133], [-15, 142], [-63, 153], [-106, 117], [-148, 102], [-142, 61], [-95, 54], [-76, 43], [-38, -21], [-76, -64], [-133, -53], [-151, -100], [-126, -124], [-78, -138], [-46, -138]] },
    atalhos: [{ nome: 'Beira-mar velha', largura: 9, piso: 'pedra', pontos: [[85, 56], [14, 51], [-70, 70], [-135, 109]] }, { nome: 'Trilha das flores', largura: 8, piso: 'terra', pontos: [[40, -138], [78, -76], [126, 4], [167, 70]] }],
    aguas: [{ tipo: 'mar', ang: 0, dist: 164, onda: 4 }], praia: 5, urbano: .7, nRampas: 4, nPocas: 3,
    marcos: [{ tipo: 'casteloMorro', x: 6, z: -226, rot: 0, agua: 1 }, { tipo: 'capitolioHavana', x: 28, z: -20 }, { tipo: 'ruaMalecon', x: 142, z: -144 }, { tipo: 'giraldilha', x: -20, z: -84 }, { tipo: 'conjuntoSon', x: -148, z: 4 }, { tipo: 'canhaoNove', x: -148, z: 156 }, { tipo: 'jardimZunzum', x: -12, z: 100 }],
    paineis: ['HAVANA', 'MALECÓN', 'SON CUBANO', 'ATLAS GT'], portico: { s: 0, cores: [0x1a3a8a, 0xffffff, 0xc8202e] }, cores: { zebraB: 0x1a5ab0, chao: 0x90b458, chao2: 0x789c48, calcada: 0xe4d8bc, agua: 0x1488b0, raso: 0x5accd0, areia: 0xf0e0b8, ceu: 0xf4f8fa, ceuAlto: 0x3a94e0 }, sol: [80, 125, 80], luz: { geral: 2.3 },
    predios: { semente: 899, n: 130, alto: 12, estilo: 'colonial', cores: [0xf4a8b8, 0x7ac8c0, 0xf4d078, 0xa8b8e8, 0xf0986a, 0xf4ecd8] }, ruaArborizada: { passo: 17, especies: ['coqueiro', 'flamboyant', 'palmeira', 'coqueiro'] }, mata: ['palmeira', 'mangueira', 'flamboyant'], fundo: ['palmeira', 'arbusto', 'mangueira'], serra: { altos: [8, 12, 16], cores: [0x6a9c60, 0x88ae88, 0xa4c0bc], neve: [0, 0, 0] }, voam: { tipo: 'ave', n: 14 },
    item: { tipo: 'maracas', nome: 'maraca', cores: [0xd8302a, 0xf0a020] }, especial: { tipo: 'carroAntigo', nome: 'Carro antigo' }, caixa: { cores: [0x1a5ab0, 0xf4d078] }, carrinho: { tipo: 'bicicleta', cores: [0xf07aa0, 0x2ab8b4, 0xf4d078] },
    tesouro: { tipo: 'zunzuncito', nome: 'Beija-flor-abelha' },
    perguntas: [
      { p: 'Qual é o apelido dos carros antigos de Cuba?', o: ['Amendoão', 'Tartaruga', 'Foguete'], c: 0, e: 'Em espanhol é almendrón, uma amêndoa bem grande, por causa do formato arredondado.' },
      { p: 'O que o porto de Havana tinha para barrar os piratas?', o: ['Um dragão', 'Uma corrente enorme', 'Um muro de gelo'], c: 1, e: 'A corrente ia de um forte ao outro, fechando a entrada para os navios.' },
      { p: 'Quanto pesa o beija-flor-abelha?', o: ['Como um gato', 'Como um tijolo', 'Uns 2 gramas'], c: 2, e: 'É o menor pássaro do mundo. O ovo dele parece um grão de café!' },
    ],
    figurinhas: [
      { id: 'hv-maraca', m: 'maracas', tipo: 'Música', nome: 'Maracas', t: 'Chacoalham no son cubano, com o tres, as claves e o bongô. Do son nasceu a base da salsa.' },
      { id: 'hv-carro', m: 'carroAntigo', tipo: 'Costume', nome: 'Carro antigo', t: 'Há uns 60 mil em Cuba. Sem peças novas, os mecânicos inventam consertos geniais.' },
      { id: 'hv-morro', m: 'casteloMorro', tipo: 'Monumento', nome: 'Castelo do Morro', t: 'Começou a ser feito em 1589, na entrada do porto. O farol ajuda os navios a acharem o caminho.' },
      { id: 'hv-gira', m: 'giraldilha', tipo: 'Lenda', nome: 'A Giraldilla', t: 'É um cata-vento em forma de mulher, no alto de um forte. A original está guardada num museu.' },
      { id: 'hv-son', m: 'conjuntoSon', tipo: 'Música', nome: 'Son cubano', t: 'Nasceu nas montanhas do leste de Cuba, juntando a música da Espanha com a da África.' },
      { id: 'hv-zun', m: 'zunzuncito', tipo: 'Tesouro', nome: 'Beija-flor-abelha', tesouro: true, t: 'Mede uns 6 centímetros e só vive em Cuba. O apelido dele por lá é zunzuncito.' },
    ],
  },
  {
    ...R, id: 'canal-do-panama', numero: 90, dif: .78, nome: 'Canal do Panamá', uf: 'PAN', estado: 'Panamá', rivais: 0.883, musica: 'tamboritoCanal',
    cartao: [
      'É um atalho de 82 quilômetros entre dois oceanos.',
      'Os navios sobem 26 metros em degraus de água, e depois descem.',
      'Em volta há floresta, com harpias e rãs douradas.',
    ],
    dicaTesouro: 'Alguém dourado está dando tchau na trilha de terra.',
    pista: { largura: 12.6, pontos: [[-144, 0], [-144, -46], [-143, -88], [-119, -125], [-55, -104], [1, -131], [56, -121], [64, -94], [48, -71], [47, 6], [78, 36], [113, 3], [108, -38], [132, -98], [167, -97], [184, -26], [181, 13], [153, 84], [59, 93], [23, 47], [-2, 25], [-38, 36], [-78, 71], [-109, 101], [-144, 81], [-144, 46]] },
    atalhos: [{ nome: 'Rua das eclusas', largura: 9, piso: 'pedra', pontos: [[83, 96], [26, 116], [-47, 119], [-109, 101]] }, { nome: 'Trilha da harpia', largura: 8, piso: 'terra', pontos: [[-95, -118], [-62, -59], [-4, -2], [61, 29]] }],
    aguas: [{ tipo: 'mar', ang: 270, dist: 164, onda: 2 }], praia: 4, urbano: .45, nRampas: 4, nPocas: 5,
    marcos: [{ tipo: 'eclusasCanal', x: -208, z: -10, rot: 270, agua: 1 }, { tipo: 'cascoAntigo', x: -100, z: -180 }, { tipo: 'aldeiaGuna', x: -132, z: 156 }, { tipo: 'panamaVelho', x: 116, z: 156 }, { tipo: 'selvaHarpia', x: 92, z: -180 }, { tipo: 'riachoRas', x: -4, z: -68 }, { tipo: 'obraCanal', x: -84, z: -4 }],
    paineis: ['CANAL DO PANAMÁ', 'DOIS OCEANOS', 'CASCO VIEJO', 'ATLAS GT'], portico: { s: 0, cores: [0xd8202a, 0xffffff, 0x1a4a9a] }, cores: { zebraB: 0xd8202a, chao: 0x70a84c, chao2: 0x5c903c, calcada: 0xdcd0b8, agua: 0x2a88a0, raso: 0x6ac0bc, areia: 0xe4d4a8, ceu: 0xf2f8f8, ceuAlto: 0x4098d8 }, sol: [90, 125, 60], luz: { geral: 2.3 },
    predios: { semente: 900, n: 80, alto: 34, cores: [0x8ab0c8, 0xd8dce0, 0x5c8498, 0xc8d4dc, 0xa8bcc8] }, ruaArborizada: { passo: 16, especies: ['palmeira', 'coqueiro', 'mangueira', 'bananeira'] }, mata: ['samauma', 'mangueira', 'palmeira', 'bananeira'], fundo: ['mangueira', 'palmeira', 'arbusto'], serra: { altos: [16, 24, 32], cores: [0x4c8c4c, 0x6ca070, 0x90b8a0], neve: [0, 0, 0] }, voam: { tipo: 'arara', n: 8 },
    item: { tipo: 'molaGuna', nome: 'mola do povo Guna', cores: [0xd8202a, 0xf08a1a] }, especial: { tipo: 'naviozinho', nome: 'Navio de carga' }, caixa: { cores: [0xd8202a, 0x1a4a9a] }, carrinho: { tipo: 'vagonete', cores: [0xf0b030, 0x2f7ac0, 0xd8202a] },
    tesouro: { tipo: 'raPanama', nome: 'Rã-dourada' },
    perguntas: [
      { p: 'Para que serve o Canal do Panamá?', o: ['Para os navios cortarem caminho', 'Para nadar com golfinhos', 'Para guardar gelo'], c: 0, e: 'Sem ele, os navios teriam de dar a volta por toda a América do Sul.' },
      { p: 'O que é uma mola do povo Guna?', o: ['Uma peça de carro', 'Um painel de panos coloridos', 'Um peixe'], c: 1, e: 'As mulheres recortam várias camadas de pano, e cada cor aparece no lugar certo.' },
      { p: 'Quantos centavos pagou quem atravessou o canal a nado?', o: ['Mil', 'Nenhum', '36'], c: 2, e: 'A tarifa é pelo peso. Richard Halliburton pagou 36 centavos, em 1928. Só navio pode passar hoje!' },
    ],
    figurinhas: [
      { id: 'cp-mola', m: 'molaGuna', tipo: 'Arte', nome: 'Mola', t: 'Fica na blusa das mulheres Guna. Uma só pode levar de duas semanas a seis meses para ficar pronta.' },
      { id: 'cp-navio', m: 'naviozinho', tipo: 'Transporte', nome: 'Navio de carga', t: 'Leva caixas de metal do tamanho de um caminhão. Em 2016, o canal ganhou eclusas maiores.' },
      { id: 'cp-eclusa', m: 'eclusasCanal', tipo: 'Monumento', nome: 'Eclusas', t: 'São caixas gigantes com portas. A água entra, e o navio sobe. A água sai, e o navio desce.' },
      { id: 'cp-velho', m: 'panamaVelho', tipo: 'História', nome: 'Panamá Viejo', t: 'De 1519, foi a primeira cidade dos europeus na costa do oceano Pacífico. Hoje são ruínas.' },
      { id: 'cp-harpia', m: 'selvaHarpia', tipo: 'Natureza', nome: 'Harpia', t: 'Ave nacional do Panamá. As asas abertas chegam a 2,2 metros. Ela caça preguiças e macacos.' },
      { id: 'cp-ra', m: 'raPanama', tipo: 'Tesouro', nome: 'Rã-dourada', tesouro: true, t: 'Ela acena com a patinha para conversar! Está quase extinta, e cientistas cuidam das últimas.' },
    ],
  },
];
