// Espanha: Barcelona e Granada. Fontes em fatos-iberia.md.
const R = { regiao: 'espanha', voltas: 3 };
export default [
  {
    ...R, id: 'barcelona', numero: 65, dif: .7, nome: 'Barcelona', uf: 'ESP', estado: 'Catalunha', rivais: 0.807, musica: 'sardana',
    cartao: [
      'Barcelona fica entre o mar Mediterrâneo e as montanhas, na região da Catalunha.',
      'O arquiteto Antoni Gaudí encheu a cidade de formas da natureza: árvores, ossos, ondas e bichos.',
      'A igreja Sagrada Família começou a ser construída em 1882, e as obras continuam até hoje.',
    ],
    dicaTesouro: 'Um dragão de caquinhos coloridos mora na trilha de terra.',
    pista: { largura: 12.6, pontos: [[144, 0], [144, 46], [144, 68], [131, 105], [97, 136], [61, 105], [55, 64], [24, 55], [-11, 109], [-60, 90], [-71, 70], [-73, 27], [-28, -20], [-37, -78], [-74, -71], [-101, -16], [-177, -37], [-177, -111], [-97, -158], [-54, -139], [9, -167], [45, -118], [83, -123], [118, -113], [144, -85], [144, -46]] },
    atalhos: [{ nome: 'Avenida das palmeiras', largura: 9, piso: 'pedra', pontos: [[-183, -98], [-111, -104], [-20, -110], [57, -116]] }, { nome: 'Trilha do parque', largura: 8, piso: 'terra', pontos: [[92, 135], [42, 151], [-13, 137], [-51, 96]] }],
    aguas: [{ tipo: 'mar', ang: 90, dist: 166, onda: 4 }], praia: 5, urbano: .65, nRampas: 3, nPocas: 2,
    marcos: [{ tipo: 'sagradaFamilia', x: 58, z: -34 }, { tipo: 'casaDragao', x: -10, z: 22 }, { tipo: 'castellers', x: 100, z: 58 }, { tipo: 'parqueMosaico', x: -156, z: 60 }, { tipo: 'livrosRosas', x: -124, z: 28 }],
    paineis: ['BARCELONA', 'CIDADE DE GAUDÍ', 'LIVROS E ROSAS', 'ATLAS GT'], portico: { s: 0, cores: [0xfcdd09, 0xda121a, 0xfcdd09] }, cores: { zebraB: 0xda121a, chao: 0x9ab458, chao2: 0x7aa048, calcada: 0xe4d8c4, agua: 0x2088b4, raso: 0x6cccd4, areia: 0xf0dcb0, ceu: 0xe8f2f6, ceuAlto: 0x2f88d8 }, sol: [80, 130, 80],
    predios: { semente: 670, n: 140, alto: 16, estilo: 'torre', cores: [0xf0dcb0, 0xe8c898, 0xf6e8cc, 0xe0b890, 0xd8c8b0] }, ruaArborizada: { passo: 13, especies: ['palmeira', 'arbusto', 'mangueira', 'arbusto'] }, mata: ['mangueira', 'araucaria', 'arbusto'], fundo: ['mangueira', 'arbusto', 'capim'], serra: { altos: [18, 30, 44], cores: [0x5f9250, 0x7a9c6c, 0x94a4a4], neve: [0, 0, 0] }, voam: { tipo: 'ave', n: 12 },
    item: { tipo: 'paTomaquet', nome: 'pão com tomate', cores: [0xe8402a, 0xe0b060] }, especial: { tipo: 'livroRosa', nome: 'Livro e rosa' }, caixa: { cores: [0xda121a, 0xfcdd09] }, carrinho: { tipo: 'venda', cores: [0xda121a, 0xfcdd09, 0x2f8a4a] },
    tesouro: { tipo: 'dracMosaico', nome: 'Dragão de mosaico' },
    perguntas: [
      { p: 'O que as colunas da Sagrada Família imitam?', o: ['Árvores', 'Foguetes', 'Canetas'], c: 0, e: 'Lá dentro, parece que a gente entrou numa floresta de pedra.' },
      { p: 'O que se dá de presente em 23 de abril?', o: ['Guarda-chuva e bota', 'Melancia', 'Livro e rosa'], c: 2, e: 'É o dia de Sant Jordi. As ruas se enchem de barracas de livros e de flores.' },
      { p: 'Quem sobe no topo da torre humana?', o: ['O prefeito', 'Uma criança', 'Um gato'], c: 1, e: 'Ela se chama enxaneta. Quando levanta a mão, a torre está completa.' },
    ],
    figurinhas: [
      { id: 'bc-pa', m: 'paTomaquet', tipo: 'Comida', nome: 'Pão com tomate', t: 'Pão esfregado com tomate maduro, azeite e sal. Uma das ideias é que nasceu para amolecer pão velho.' },
      { id: 'bc-livro', m: 'livroRosa', tipo: 'Costume', nome: 'Livro e rosa', t: 'O 23 de abril lembra Cervantes e Shakespeare. A UNESCO fez dele o Dia Mundial do Livro.' },
      { id: 'bc-sagrada', m: 'sagradaFamilia', tipo: 'Monumento', nome: 'Sagrada Família', t: 'O projeto tem 18 torres. A mais alta chega a 172 metros e meio, um pouco menos que o morro de Montjuïc.' },
      { id: 'bc-casa', m: 'casaDragao', tipo: 'Arte', nome: 'Casa dos ossos', t: 'As colunas lembram ossos, e o telhado parece as costas de um dragão, com escamas de cerâmica.' },
      { id: 'bc-castell', m: 'castellers', tipo: 'Festa', nome: 'Torre humana', t: 'Centenas de pessoas formam a base e seguram quem sobe. O lema é força, equilíbrio, valor e juízo.' },
      { id: 'bc-drac', m: 'dracMosaico', tipo: 'Tesouro', nome: 'Dragão de mosaico', tesouro: true, t: 'Inspirado no bicho que recebe os visitantes no Parque Güell, coberto de caquinhos de cerâmica.' },
    ],
  },
  {
    ...R, id: 'granada', numero: 66, dif: .75, nome: 'Granada', uf: 'ESP', estado: 'Andaluzia', rivais: 0.814, musica: 'flamencoGranada',
    cartao: [
      'Granada fica ao pé da Sierra Nevada, montanhas que ficam brancas de neve no inverno.',
      'O nome Alhambra vem do árabe e quer dizer a vermelha, por causa da cor das muralhas.',
      'Granada é também uma fruta: é como se diz romã em espanhol.',
    ],
    dicaTesouro: 'Uma estrela de cerâmica brilha na trilha de terra.',
    pista: { largura: 12.2, pontos: [[-146, 0], [-146, -46], [-146, -94], [-126, -124], [-90, -123], [-63, -109], [-27, -119], [78, -135], [85, -91], [52, -72], [28, -42], [36, -11], [63, -8], [146, -26], [170, 96], [140, 122], [115, 120], [56, 119], [10, 50], [-20, 58], [-62, 137], [-98, 138], [-120, 155], [-144, 142], [-146, 90], [-146, 46]] },
    atalhos: [{ nome: 'Passeio dos ciprestes', largura: 9, piso: 'pedra', pontos: [[-146, -40], [-73, -48], [7, -84], [65, -136]] }, { nome: 'Trilha das cavernas', largura: 8, piso: 'terra', pontos: [[135, 123], [69, 172], [-18, 180], [-95, 138]] }],
    aguas: [], urbano: .5, nRampas: 3, nPocas: 2,
    marcos: [{ tipo: 'alhambra', x: 92, z: 48 }, { tipo: 'patioLeoes', x: -76, z: 20 }, { tipo: 'miranteAlbaicin', x: -8, z: -14 }, { tipo: 'cavernasSacromonte', x: -52, z: -178 }, { tipo: 'tabladoFlamenco', x: -4, z: 130 }],
    paineis: ['GRANADA', 'A VERMELHA', 'TERRA DO FLAMENCO', 'ATLAS GT'], portico: { s: 0, cores: [0xc8321e, 0xfcdd09, 0x2f8a4a] }, cores: { zebraB: 0xc8321e, chao: 0xb4b060, chao2: 0x90a04c, terra: 0xb8603c, calcada: 0xe4d4b8, ceu: 0xe8f0f6, ceuAlto: 0x2f80d0 }, sol: [80, 130, 80],
    predios: { semente: 681, n: 110, alto: 8, estilo: 'colonial', cores: [0xffffff, 0xfdfaf2, 0xf8f4ea, 0xf4ecdc] }, ruaArborizada: { passo: 14, especies: ['araucaria', 'arbusto', 'ipe', 'arbusto'] }, mata: ['araucaria', 'mangueira', 'arbusto'], fundo: ['araucaria', 'arbusto', 'capim'], serra: { altos: [30, 58, 92], cores: [0x8a9a5c, 0x8a9088, 0x8494a8], neve: [0, .25, .5] }, voam: { tipo: 'ave', n: 10 },
    item: { tipo: 'romaGranada', nome: 'romã', cores: [0xd8283a, 0xf0b0a0] }, especial: { tipo: 'castanholas', nome: 'Castanholas' }, caixa: { cores: [0xc8321e, 0x2f8a8a] }, carrinho: { tipo: 'bicicleta', cores: [0xc8321e, 0xfcdd09, 0xffffff] },
    tesouro: { tipo: 'estrelaAlhambra', nome: 'Estrela da Alhambra' },
    perguntas: [
      { p: 'Quantos leões seguram a fonte da Alhambra?', o: ['Nenhum', 'Doze', 'Cem'], c: 1, e: 'São de mármore branco e ficam no meio de um pátio cheio de colunas finas.' },
      { p: 'O que é preciso para ter flamenco?', o: ['Canto, toque e dança', 'Gelo e patins', 'Uma orquestra de pianos'], c: 0, e: 'As palmas marcam o ritmo. O povo cigano da Andaluzia teve grande papel na sua criação.' },
      { p: 'Como são algumas casas do Sacromonte?', o: ['Flutuantes', 'De papel', 'Cavadas no morro'], c: 2, e: 'As casas-caverna ficaram famosas pelas festas de flamenco.' },
    ],
    figurinhas: [
      { id: 'gr-roma', m: 'romaGranada', tipo: 'Costume', nome: 'Romã', t: 'É o símbolo da cidade. Aparece no brasão de Granada.' },
      { id: 'gr-casta', m: 'castanholas', tipo: 'Música', nome: 'Castanholas', t: 'Duas conchas de madeira que estalam na mão. Nem todo flamenco usa: muitas vezes bastam as palmas.' },
      { id: 'gr-alhambra', m: 'alhambra', tipo: 'Monumento', nome: 'Alhambra', t: 'Palácio e fortaleza começado em 1238 pelos reis nasridas, a última dinastia muçulmana daqui.' },
      { id: 'gr-leoes', m: 'patioLeoes', tipo: 'Arte', nome: 'Pátio dos Leões', t: 'A água vinha das montanhas por canais e chegava até as fontes do palácio.' },
      { id: 'gr-caverna', m: 'cavernasSacromonte', tipo: 'História', nome: 'Casas-caverna', t: 'No bairro do Sacromonte, muitas famílias ciganas fizeram suas casas dentro do morro.' },
      { id: 'gr-estrela', m: 'estrelaAlhambra', tipo: 'Tesouro', nome: 'Estrela da Alhambra', tesouro: true, t: 'As paredes do palácio são cobertas de desenhos geométricos que se encaixam sem sobrar espaço.' },
    ],
  },
];
