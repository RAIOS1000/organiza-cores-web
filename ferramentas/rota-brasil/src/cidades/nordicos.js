// Noruega e Islândia: Geiranger e Reykjavik. Fontes em fatos-turquia-noruega-islandia.md.
const R = { regiao: 'nordicos', voltas: 3 };
export default [
  {
    ...R, id: 'geiranger', numero: 81, dif: .76, nome: 'Fiorde de Geiranger', uf: 'NOR', estado: 'Noruega', rivais: 0.883, musica: 'rodaFiorde',
    cartao: [
      'Fiorde é um braço de mar comprido, apertado entre montanhas altíssimas.',
      'Sete cachoeiras descem lado a lado: são as Sete Irmãs.',
      'Os vikings saíam da Noruega em barcos rápidos, com cabeça de bicho na proa.',
    ],
    dicaTesouro: 'Um trollzinho se esconde na trilha de terra.',
    pista: { largura: 12.2, pontos: [[0, -138], [-46, -138], [-150, -137], [-186, -113], [-180, -73], [-133, -74], [-97, -60], [-88, -41], [-110, 24], [-137, 52], [-141, 141], [-80, 157], [-50, 124], [5, 78], [25, 65], [39, 49], [48, -9], [85, -7], [89, 54], [135, 50], [153, -79], [153, -104], [147, -120], [127, -136], [59, -138], [46, -138]] },
    atalhos: [{ nome: 'Estrada das águias', largura: 9, piso: 'pedra', pontos: [[-188, -89], [-217, -15], [-202, 68], [-145, 128]] }, { nome: 'Trilha dos trolls', largura: 8, piso: 'terra', pontos: [[-55, 129], [12, 144], [81, 119], [125, 61]] }],
    aguas: [{ tipo: 'mar', ang: 0, dist: 162, onda: 2 }], praia: 4, urbano: .3, nRampas: 4, nPocas: 3,
    marcos: [{ tipo: 'igrejaMadeira', x: -12, z: -60 }, { tipo: 'seteIrmas', x: 20, z: -240, rot: 0, agua: 1 }, { tipo: 'naveViking', x: -84, z: -190, rot: 40, agua: 1 }, { tipo: 'trolls', x: -34, z: 22 }, { tipo: 'fazendaPenhasco', x: 68, z: -76 }, { tipo: 'casasCais', x: -156, z: -12 }, { tipo: 'pedraRunas', x: 60, z: 84 }],
    paineis: ['GEIRANGER', 'TERRA DOS FIORDES', 'SETE IRMÃS', 'ATLAS GT'], portico: { s: 0, cores: [0xc82a34, 0xffffff, 0x1c2f66] }, cores: { zebraB: 0xc82a34, chao: 0x6caa50, chao2: 0x589444, calcada: 0xc8ccc4, agua: 0x1c5c78, raso: 0x3c8c98, areia: 0x9a9c90, ceu: 0xe8f2f6, ceuAlto: 0x4c90c8 }, sol: [80, 115, 90],
    predios: { semente: 813, n: 56, alto: 7, estilo: 'chale', cores: [0xb8302c, 0xf0c050, 0xf4f0e6, 0x3a6a8a, 0x7a4a2c] }, ruaArborizada: { passo: 15, especies: ['pinheiro', 'arbusto', 'pinheiro', 'arbusto'] }, mata: ['pinheiro', 'pinheiro', 'arbusto'], fundo: ['pinheiro', 'arbusto', 'capim'], serra: { altos: [46, 66, 92], cores: [0x5a7a5c, 0x6c8480, 0x8c9ca8], neve: [0, 1, 1] }, voam: { tipo: 'ave', n: 12 },
    item: { tipo: 'queijoMarrom', nome: 'queijo marrom', cores: [0xb87840, 0xc82a34] }, especial: { tipo: 'elmoViking', nome: 'Elmo viking' }, caixa: { cores: [0xc82a34, 0xffffff] }, carrinho: { tipo: 'venda', cores: [0xc82a34, 0xffffff, 0x1c2f66] },
    tesouro: { tipo: 'trollzinho', nome: 'Trollzinho' },
    perguntas: [
      { p: 'O capacete dos vikings tinha chifres?', o: ['Tinha, e bem grandes', 'Não tinha', 'Só no aniversário'], c: 1, e: 'Os chifres são invenção de cerca de 150 anos atrás e ficaram famosos nas óperas.' },
      { p: 'O que acontece com o troll quando o sol bate nele, segundo a lenda?', o: ['Vira pedra', 'Fica bronzeado', 'Sai voando'], c: 0, e: 'Por isso muita rocha de formato esquisito, na Noruega, ganhou história de troll.' },
      { p: 'Como se chama a cachoeira que fica em frente às Sete Irmãs?', o: ['O Pretendente', 'O Sorveteiro', 'O Goleiro'], c: 0, e: 'Diz a lenda que ele tenta namorar as irmãs lá do outro lado do fiorde.' },
    ],
    figurinhas: [
      { id: 'ge-queijo', m: 'queijoMarrom', tipo: 'Comida', nome: 'Queijo marrom', t: 'O brunost é doce, com gosto de caramelo. Os noruegueses comem em fatias bem finas no pão.' },
      { id: 'ge-elmo', m: 'elmoViking', tipo: 'História', nome: 'Elmo viking', t: 'Os elmos achados do tempo dos vikings são lisos, sem chifre nenhum.' },
      { id: 'ge-irmas', m: 'seteIrmas', tipo: 'Natureza', nome: 'Sete Irmãs', t: 'Têm 410 metros de altura. A maior queda livre é de 250 metros.' },
      { id: 'ge-nave', m: 'naveViking', tipo: 'História', nome: 'Navio viking', t: 'O navio de Oseberg tem mais de 21 metros e lugar para 30 remadores.' },
      { id: 'ge-igreja', m: 'igrejaMadeira', tipo: 'Monumento', nome: 'Igreja de madeira', t: 'Já houve mais de mil. Sobraram menos de 30, algumas com mais de 800 anos.' },
      { id: 'ge-troll', m: 'trollzinho', tipo: 'Tesouro', nome: 'Trollzinho', tesouro: true, t: 'Nas histórias, os trolls são velhos, fortes, lentos e um pouco atrapalhados.' },
    ],
  },
  {
    ...R, id: 'reykjavik', numero: 82, dif: .77, nome: 'Reykjavik', uf: 'ISL', estado: 'Capital da Islândia', rivais: 0.807, musica: 'galopeGelo',
    cartao: [
      'É a capital de país que fica mais ao norte no mundo.',
      'O nome quer dizer Baía da Fumaça, por causa do vapor das fontes quentes.',
      'A água quente que sai da terra aquece as casas da cidade inteira.',
    ],
    dicaTesouro: 'Um passarinho de bico colorido está na trilha de terra.',
    pista: { largura: 12.6, pontos: [[0, 140], [46, 140], [77, 140], [109, 120], [126, 106], [141, 47], [159, 16], [149, -4], [78, -18], [60, -31], [49, -57], [69, -89], [33, -143], [-38, -169], [-66, -117], [-41, -91], [-45, -71], [-82, -65], [-110, -144], [-136, -170], [-181, -134], [-165, -40], [-132, -8], [-140, 117], [-111, 140], [-46, 140]] },
    atalhos: [{ nome: 'Passagem do gêiser', largura: 9, piso: 'pedra', pontos: [[-177, -84], [-117, -30], [-67, 55], [-48, 140]] }, { nome: 'Trilha dos elfos', largura: 8, piso: 'terra', pontos: [[129, 97], [59, 44], [25, -42], [45, -132]] }],
    aguas: [{ tipo: 'mar', ang: 180, dist: 164, onda: 5 }], praia: 5, urbano: .4, nRampas: 3, nPocas: 3,
    marcos: [{ tipo: 'igrejaBasalto', x: -4, z: 54 }, { tipo: 'geiser', x: -28, z: -14 }, { tipo: 'casaElfos', x: 48, z: 94 }, { tipo: 'trezeTravessos', x: 108, z: 28 }, { tipo: 'fendaPlacas', x: 132, z: -72 }, { tipo: 'cavalosGelo', x: -100, z: 100 }, { tipo: 'penhascoAves', x: 60, z: 204, rot: 180, agua: 1 }],
    paineis: ['REYKJAVIK', 'TERRA DE GELO E FOGO', 'BAÍA DA FUMAÇA', 'ATLAS GT'], portico: { s: 0, cores: [0x1c4a9c, 0xffffff, 0xd8283a] }, cores: { zebraB: 0x1c4a9c, chao: 0x7ca85c, chao2: 0x68904c, mato: 0x8a9a5c, calcada: 0xc4c4c4, agua: 0x22648c, raso: 0x4a94a8, areia: 0x4c4a4c, ceu: 0xeef4f8, ceuAlto: 0x5898cc }, sol: [80, 110, 80],
    predios: { semente: 824, n: 96, alto: 7, estilo: 'chale', cores: [0xc8383a, 0x3a7ab0, 0xf0c040, 0xf4f4f0, 0x4a9a7a] }, ruaArborizada: { passo: 20, especies: ['arbusto', 'pinheiro', 'arbusto', 'arbusto'] }, mata: ['arbusto', 'pinheiro', 'arbusto'], fundo: ['arbusto', 'capim', 'capim'], serra: { altos: [30, 46, 66], cores: [0x6a6a68, 0x7a7c84, 0x98a4b0], neve: [0, 1, 1] }, voam: { tipo: 'ave', n: 16 },
    item: { tipo: 'sapatinho', nome: 'sapatinho', cores: [0xc82a34, 0xf8c830] }, especial: { tipo: 'sueterLa', nome: 'Suéter de lã' }, caixa: { cores: [0x1c4a9c, 0xffffff] }, carrinho: { tipo: 'venda', cores: [0x1c4a9c, 0xffffff, 0xd8283a] },
    tesouro: { tipo: 'papagaioDoMar', nome: 'Papagaio-do-mar' },
    perguntas: [
      { p: 'Quantos ajudantes travessos visitam as crianças antes do Natal?', o: ['1', '13', '100'], c: 1, e: 'Vem um por noite e deixa um presentinho no sapato. Quem se comportou mal ganha uma batata podre!' },
      { p: 'O que o gêiser Strokkur faz a cada 6 a 10 minutos?', o: ['Joga água quente para cima', 'Canta', 'Faz pipoca'], c: 0, e: 'O jato costuma chegar a 15 ou 20 metros de altura.' },
      { p: 'O que é o tölt?', o: ['Um doce', 'Um vulcão', 'Um passo do cavalo islandês'], c: 2, e: 'É rápido e tão macio que o cavaleiro quase não balança.' },
    ],
    figurinhas: [
      { id: 'rk-sapato', m: 'sapatinho', tipo: 'Costume', nome: 'Sapato na janela', t: 'Nas 13 noites antes do Natal, as crianças deixam o sapato na janela à espera de um presente.' },
      { id: 'rk-sueter', m: 'sueterLa', tipo: 'Costume', nome: 'Lopapeysa', t: 'O suéter islandês tem um desenho em roda no pescoço e é tricotado com a lã das ovelhas da ilha.' },
      { id: 'rk-igreja', m: 'igrejaBasalto', tipo: 'Monumento', nome: 'Hallgrímskirkja', t: 'Tem 74 metros e meio e lembra colunas de lava. Levou mais de 40 anos para ficar pronta.' },
      { id: 'rk-geiser', m: 'geiser', tipo: 'Natureza', nome: 'Gêiser', t: 'A água ferve debaixo da terra até estourar para fora, como uma chaleira gigante.' },
      { id: 'rk-elfos', m: 'casaElfos', tipo: 'Lenda', nome: 'Povo escondido', t: 'Já desviaram uma estrada para não mexer numa rocha que, pela tradição, era dos elfos.' },
      { id: 'rk-papagaio', m: 'papagaioDoMar', tipo: 'Tesouro', nome: 'Papagaio-do-mar', tesouro: true, t: 'Mais da metade dos papagaios-do-mar do mundo faz ninho na Islândia. O bico fica colorido na primavera.' },
    ],
  },
];
