// Paraguai: Assunção e Encarnação (com as ruínas de Trinidad). Fontes dos fatos em fatos-paraguai.md.
const R = { regiao: 'paraguai', voltas: 3 };
export default [
  {
    ...R, id: 'assuncao', numero: 41, dif: .55, nome: 'Assunção', uf: 'PRY', estado: 'Capital do país', rivais: 0.883, musica: 'polcaParaguaia',
    cartao: [
      'Assunção foi fundada em 15 de agosto de 1537, na beira do rio Paraguai. É uma das cidades mais antigas da América do Sul.',
      'O apelido dela é Mãe das Cidades.',
      'O Paraguai tem duas línguas oficiais: o espanhol e o guarani. Muita gente mistura as duas na mesma conversa.',
    ],
    dicaTesouro: 'A aranha deixou a renda secando perto da trilha de terra.',
    pista: { largura: 12.9, pontos: [[0, -146], [46, -146], [80, -146], [119, -134], [151, -108], [132, -68], [113, -25], [143, 9], [126, 52], [102, 80], [54, 72], [43, 71], [25, 72], [11, 83], [-40, 138], [-95, 95], [-137, 98], [-189, 6], [-141, -66], [-74, -15], [-32, -22], [-27, -47], [-80, -76], [-128, -112], [-117, -145], [-46, -146]] },
    atalhos: [{ nome: 'Rua dos lapachos', largura: 9, piso: 'pedra', pontos: [[138, -79], [56, -50], [-3, 22], [-12, 114]] }, { nome: 'Trilha da renda', largura: 8, piso: 'terra', pontos: [[-66, 122], [-79, 61], [-116, -5], [-164, -49]] }],
    aguas: [{ tipo: 'mar', ang: 0, dist: 168, onda: 6 }], praia: 5, orla: 9, urbano: .7, nRampas: 1, nPocas: 2,
    marcos: [{ tipo: 'palacioLopez', x: 14, z: -72 }, { tipo: 'panteonHerois', x: -52, z: 30 }, { tipo: 'lomaJeronimo', x: -100, z: 150 }, { tipo: 'botelleras', x: -40, z: -102 }, { tipo: 'casaIndependencia', x: -136, z: 30 }, { tipo: 'veleiro', x: 60, z: -206, rot: 70, agua: 1, cor: 0xd52b1e }, { tipo: 'canoa', x: -60, z: -192, rot: 100, agua: 1 }],
    paineis: ['ASSUNÇÃO', 'MÃE DAS CIDADES', 'TERRA DA HARPA', 'ATLAS GT'], portico: { s: 0, cores: [0xd52b1e, 0xffffff, 0x1f4fa8] }, cores: { zebraB: 0xd52b1e, agua: 0x6f7a5c, raso: 0xb0ab7c }, sol: [-130, 130, -8],
    predios: { semente: 417, n: 120, alto: 17, cores: [0xf6ecd8, 0xf0d9b0, 0xe8c4a8, 0xdfe4dc, 0xf3e2c4] }, ruaArborizada: { passo: 11, especies: ['ipeRosa', 'mangueira', 'ipeRosa', 'palmeira'] }, mata: ['ipeRosa', 'mangueira', 'palmeira', 'ipe'], fundo: ['mangueira', 'ipeRosa', 'mangueira'], serra: { altos: [7, 11, 15], cores: [0x86a868, 0x9ab88c, 0xb0c8bc] }, voam: { tipo: 'ave', n: 9 },
    item: { tipo: 'chipa', nome: 'chipa', cores: [0xe8b04c, 0xf8dc92] }, especial: { tipo: 'terere', nome: 'Tererê' }, caixa: { cores: [0xd52b1e, 0xffffff] }, carrinho: { tipo: 'venda', cores: [0xffffff, 0xd52b1e, 0x1f4fa8] },
    tesouro: { tipo: 'nanduti', nome: 'Ñandutí' },
    perguntas: [
      { p: 'Como o tererê é servido?', o: ['Bem gelado', 'Pelando de quente', 'Com sal'], c: 0, e: 'É erva-mate com água fria, muito gelo e ervas do campo. Refresca nos dias de calor.' },
      { p: 'O que quer dizer ñandutí, em guarani?', o: ['Flor do campo', 'Teia de aranha', 'Nuvem de chuva'], c: 1, e: 'É uma renda redonda, feita com agulha e linha, que parece mesmo uma teia.' },
      { p: 'O que as dançarinas equilibram na cabeça?', o: ['Livros', 'Melancias', 'Garrafas'], c: 2, e: 'Quem começa leva uma ou duas. As mais experientes empilham dez ou mais.' },
    ],
    figurinhas: [
      { id: 'as-chipa', m: 'chipa', tipo: 'Comida', nome: 'Chipa', t: 'Pãozinho assado de polvilho de mandioca com queijo. É o lanche mais comum do país, e há cerca de 70 tipos.' },
      { id: 'as-terere', m: 'terere', tipo: 'Costume', nome: 'Tererê', t: 'Erva-mate com água gelada, tomada em roda no mesmo copo, a guampa. É patrimônio da humanidade desde 2020.' },
      { id: 'as-palacio', m: 'palacioLopez', tipo: 'Monumento', nome: 'Palácio dos López', t: 'Começou a ser feito em 1857. Hoje é onde trabalha o presidente do Paraguai, e de noite fica todo iluminado.' },
      { id: 'as-garrafa', m: 'galopera', tipo: 'Dança', nome: 'Dança da garrafa', t: 'A dançarina gira a saia rodada com uma pilha de garrafas na cabeça, e nada cai.' },
      { id: 'as-lapacho', m: 'florLapacho', tipo: 'Natureza', nome: 'Lapacho', t: 'É a árvore nacional, tajy em guarani, parente dos nossos ipês. Algumas perdem todas as folhas e só então ficam cobertas de flor.' },
      { id: 'as-nanduti', m: 'nanduti', tipo: 'Tesouro', nome: 'Ñandutí', tesouro: true, t: 'Renda em forma de teia. A cidade de Itauguá é famosa por ela, e em outubro há um dia nacional só para festejá-la.' },
    ],
  },
  {
    ...R, id: 'encarnacion', numero: 42, dif: .6, nome: 'Encarnação', uf: 'PRY', estado: 'Departamento de Itapúa', rivais: 0.883, musica: 'galopa',
    cartao: [
      'Encarnação fica na beira do rio Paraná. Do outro lado da ponte já é a cidade de Posadas, na Argentina.',
      'O Carnaval daqui, em janeiro e fevereiro, recebe mais de 100 mil visitantes.',
      'A 28 quilômetros ficam as ruínas de Trinidad, uma antiga missão jesuíta que é patrimônio da humanidade desde 1993.',
    ],
    dicaTesouro: 'Um músico de pedra espera por você na trilha das missões.',
    pista: { largura: 12.7, pontos: [[0, 138], [-46, 138], [-85, 138], [-120, 136], [-128, 102], [-83, 67], [-41, -12], [-81, -29], [-141, 15], [-181, -35], [-175, -107], [-144, -130], [-101, -140], [-55, -108], [-25, -85], [11, -75], [95, -142], [148, -107], [149, -62], [143, -31], [137, -12], [142, 46], [122, 75], [96, 133], [66, 138], [46, 138]] },
    atalhos: [{ nome: 'Avenida do Carnaval', largura: 9, piso: 'pedra', pontos: [[140, -118], [110, -41], [73, 56], [42, 138]] }, { nome: 'Trilha das missões', largura: 8, piso: 'terra', pontos: [[-105, -141], [-43, -161], [36, -163], [102, -143]] }],
    aguas: [{ tipo: 'mar', ang: 180, dist: 158, onda: 4 }], praia: 9, orla: 12, urbano: .45, nRampas: 2, nAreias: 2,
    marcos: [{ tipo: 'ruinasTrinidad', x: -4, z: -14 }, { tipo: 'campanarioTrinidad', x: 24, z: 26 }, { tipo: 'carnavalEnc', x: -46, z: 96 }, { tipo: 'trem1911', x: -110, z: -76 }, { tipo: 'ponteRoque', x: -150, z: 252, rot: 0, agua: 1 }, { tipo: 'veleiro', x: 40, z: 206, rot: 80, agua: 1, cor: 0xf0b42a }],
    paineis: ['ENCARNAÇÃO', 'RIO PARANÁ', 'TERRA DAS MISSÕES', 'ATLAS GT'], portico: { s: 0, cores: [0x1f8fb8, 0xfff3d6, 0xe8503a] }, cores: { zebraB: 0x1f8fb8, agua: 0x3f7f96, raso: 0x9fc4b4, areia: 0xf0ddb0, terra: 0xb0562f }, sol: [-110, 125, 80],
    predios: { semente: 428, n: 70, alto: 13, cores: [0xfbf4e6, 0xf2dcc0, 0xe6ecea, 0xf0c8a0] }, ruaArborizada: { passo: 12, especies: ['palmeira', 'ipe', 'palmeira', 'ipeRosa'] }, mata: ['mangueira', 'ipeRosa', 'palmeira', 'pinheiro'], fundo: ['mangueira', 'pinheiro', 'mangueira'], serra: { altos: [9, 13, 17], cores: [0x7fa562, 0x94b688, 0xaec8bc] }, voam: { tipo: 'ave', n: 8 },
    item: { tipo: 'sopaParaguaia', nome: 'sopa paraguaia', cores: [0xf0bc4a, 0xfbe6a2], plural: 'sopas paraguaias' }, especial: { tipo: 'harpaParaguaia', nome: 'Harpa' }, caixa: { cores: [0x1f8fb8, 0xfff3d6] }, carrinho: { tipo: 'bicicleta', cores: [0xe8503a, 0xfff3d6, 0x1f8fb8] },
    tesouro: { tipo: 'anjoMusico', nome: 'Anjo músico' },
    perguntas: [
      { p: 'O que há de estranho na sopa paraguaia?', o: ['Ela é azul', 'Ela é um bolo salgado', 'Ela é de gelo'], c: 1, e: 'Leva farinha de milho, queijo e leite, e se corta em pedaços. É o prato nacional do Paraguai.' },
      { p: 'O que os anjos de pedra de Trinidad fazem?', o: ['Jogam bola', 'Dormem', 'Tocam música'], c: 2, e: 'Eles tocam harpa e outros instrumentos. Foram talhados na parede da igreja da missão.' },
      { p: 'O que atravessa a ponte junto com os carros?', o: ['Um trem', 'Um navio', 'Um teleférico'], c: 0, e: 'O trem internacional liga Encarnação a Posadas. A ponte abriu em 2 de abril de 1990.' },
    ],
    figurinhas: [
      { id: 'en-sopa', m: 'sopaParaguaia', tipo: 'Comida', nome: 'Sopa paraguaia', t: 'Tem nome de sopa, mas é um bolo salgado e fofinho de milho com queijo.' },
      { id: 'en-harpa', m: 'harpaParaguaia', tipo: 'Música', nome: 'Harpa paraguaia', t: 'É o instrumento nacional. Tem de 32 a 46 cordas e se toca com as unhas, que os harpistas deixam crescer.' },
      { id: 'en-ruinas', m: 'ruinasTrinidad', tipo: 'História', nome: 'Ruínas de Trinidad', t: 'Restos de uma cidade de pedra vermelha onde viveram cerca de 3 mil guaranis. De noite, há visita com luzes e música.' },
      { id: 'en-mascara', m: 'mascaraCarnaval', tipo: 'Festa', nome: 'Carnaval', t: 'Os clubes da cidade competem no desfile com plumas, dança e carros enfeitados.' },
      { id: 'en-sino', m: 'passaroSino', tipo: 'Natureza', nome: 'Pássaro-sino', t: 'Ave nacional do Paraguai, a nossa araponga. Tem garganta azul-esverdeada, e o grito de metal se ouve a mais de um quilômetro.' },
      { id: 'en-anjo', m: 'anjoMusico', tipo: 'Tesouro', nome: 'Anjo músico', tesouro: true, t: 'Escultura na pedra vermelha de Trinidad. Os anjos aparecem com harpa e cravo, os instrumentos da missão.' },
    ],
  },
];
