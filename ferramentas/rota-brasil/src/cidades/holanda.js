// Holanda: Amsterdã e Kinderdijk. Fontes em fatos-inglaterra-holanda.md.
const R = { regiao: 'holanda', voltas: 3 };
export default [
  {
    ...R, id: 'amsterda', numero: 73, dif: .73, nome: 'Amsterdã', uf: 'NLD', estado: 'Capital da Holanda', rivais: 0.807, musica: 'valsaCanais',
    cartao: [
      'O nome quer dizer represa no rio Amstel. Foi assim que a cidade começou.',
      'São mais de 100 quilômetros de canais e mais de 1.200 pontes.',
      'Muita gente vai de bicicleta para a escola e para o trabalho, até na chuva.',
    ],
    dicaTesouro: 'Um vaso de girassóis enfeita a trilha de terra.',
    pista: { largura: 12.6, pontos: [[144, 0], [144, 46], [145, 76], [137, 90], [133, 108], [122, 130], [74, 152], [26, 149], [-36, 109], [-7, 3], [-116, -22], [-139, 30], [-184, 30], [-186, -17], [-176, -38], [-147, -55], [-111, -93], [-102, -119], [-89, -145], [-16, -139], [-24, -66], [11, -49], [70, -86], [117, -112], [143, -104], [144, -46]] },
    atalhos: [{ nome: 'Beco das bicicletas', largura: 9, piso: 'pedra', pontos: [[-77, -147], [-10, -176], [68, -165], [126, -114]] }, { nome: 'Trilha dos girassóis', largura: 8, piso: 'terra', pontos: [[-31, 119], [-68, 84], [-98, 30], [-107, -23]] }],
    aguas: [{ tipo: 'mar', ang: 90, dist: 164, onda: 2 }], praia: 4, urbano: .7, nRampas: 3, nPocas: 4,
    marcos: [{ tipo: 'casasCanal', x: 104, z: 20 }, { tipo: 'museuHolandes', x: 40, z: 10 }, { tipo: 'barcosCasa', x: 198, z: 40, rot: 90, agua: 1 }, { tipo: 'ponteMagra', x: 198, z: -50, rot: 90, agua: 1 }, { tipo: 'atelieGirassol', x: 28, z: -116 }, { tipo: 'feiraFlores', x: -132, z: 76 }, { tipo: 'montanhaBikes', x: -76, z: -60 }, { tipo: 'festaLaranja', x: -92, z: 156 }],
    paineis: ['AMSTERDÃ', 'CIDADE DAS BICICLETAS', 'RIO AMSTEL', 'ATLAS GT'], portico: { s: 0, cores: [0xc8202e, 0xffffff, 0x21468b] }, cores: { zebraB: 0xf07a1c, chao: 0x84b858, chao2: 0x68a048, calcada: 0xd8ccbc, agua: 0x3a7480, raso: 0x6a9c9c, ceu: 0xe8f0f6, ceuAlto: 0x5a98d0 }, sol: [90, 125, 40],
    predios: { semente: 733, n: 140, alto: 13, estilo: 'torre', cores: [0x8a3a2c, 0xb4583c, 0xe8dcc4, 0x5a4038, 0xc88a5c] }, ruaArborizada: { passo: 13, especies: ['alamo', 'arbusto', 'mangueira', 'arbusto'] }, mata: ['alamo', 'mangueira', 'arbusto'], fundo: ['arbusto', 'alamo', 'capim'], serra: { altos: [4, 6, 9], cores: [0x78a860, 0x88b078, 0x9cb4a8], neve: [0, 0, 0] }, voam: { tipo: 'ave', n: 16 },
    item: { tipo: 'stroopwafel', nome: 'stroopwafel', cores: [0xd89a48, 0x9a4a16] }, especial: { tipo: 'bicicletaLaranja', nome: 'Bicicleta laranja' }, caixa: { cores: [0xf07a1c, 0xffffff] }, carrinho: { tipo: 'venda', cores: [0xf07a1c, 0xffffff, 0x21468b] },
    tesouro: { tipo: 'girassolVaso', nome: 'Vaso de girassóis' },
    perguntas: [
      { p: 'Por que muitas casas antigas são tão estreitas?', o: ['Porque o povo era magrinho', 'Por causa do vento', 'O imposto era pela largura da frente'], c: 2, e: 'Para os móveis entrarem, usam um gancho no alto e puxam tudo pela janela.' },
      { p: 'O que os barcos de limpeza pescam aos milhares nos canais?', o: ['Tubarões', 'Bicicletas', 'Pianos'], c: 1, e: 'São de 12 a 15 mil por ano!' },
      { p: 'De que cor todo mundo se veste no Dia do Rei?', o: ['Laranja', 'Roxo', 'Cinza'], c: 0, e: 'É a cor da família real. A festa é em 27 de abril, e as crianças vendem brinquedos na rua.' },
    ],
    figurinhas: [
      { id: 'am-stroop', m: 'stroopwafel', tipo: 'Comida', nome: 'Stroopwafel', t: 'Dois biscoitos fininhos com caramelo no meio. Em cima da caneca quente, ele amolece.' },
      { id: 'am-bike', m: 'bicicletaLaranja', tipo: 'Costume', nome: 'Bicicleta', t: 'Há mais bicicletas do que pessoas no país, e 35 mil quilômetros de ciclovias.' },
      { id: 'am-casas', m: 'casasCanal', tipo: 'História', nome: 'Casas do canal', t: 'O chão é tão mole que elas se apoiam em estacas de madeira enterradas bem fundo.' },
      { id: 'am-museu', m: 'museuHolandes', tipo: 'Arte', nome: 'Rijksmuseum', t: 'Guarda A Ronda Noturna, pintada por Rembrandt em 1642. Uma ciclovia passa por dentro do prédio!' },
      { id: 'am-ponte', m: 'ponteMagra', tipo: 'Lenda', nome: 'Ponte Magra', t: 'Dizem que duas irmãs a mandaram fazer para se visitarem. À noite, umas 1.200 lampadinhas acendem.' },
      { id: 'am-girassol', m: 'girassolVaso', tipo: 'Tesouro', nome: 'Vaso de girassóis', tesouro: true, t: 'Homenagem a Vincent van Gogh, o pintor holandês que amava o amarelo e tem um museu só dele aqui.' },
    ],
  },
  {
    ...R, id: 'kinderdijk', numero: 74, dif: .74, nome: 'Kinderdijk', uf: 'NLD', estado: 'Holanda do Sul', rivais: 0.889, musica: 'dancaTamancos',
    cartao: [
      'São 19 moinhos de vento de quase 300 anos, enfileirados na beira da água.',
      'Eles não faziam farinha: serviam para puxar a água e deixar o chão seco.',
      'Boa parte do país fica mais baixa que o mar. Sem diques, a água entraria.',
    ],
    dicaTesouro: 'Uma tulipa listrada cresceu na trilha de terra.',
    pista: { largura: 12.4, pontos: [[0, -138], [-46, -138], [-89, -138], [-139, -135], [-143, -98], [-104, -72], [-5, -17], [-25, 26], [-109, 3], [-140, 19], [-186, 56], [-162, 132], [-131, 142], [-80, 103], [-38, 116], [55, 152], [116, 76], [136, 42], [110, -17], [98, -30], [88, -54], [89, -77], [94, -94], [92, -111], [69, -138], [46, -138]] },
    atalhos: [{ nome: 'Caminho do dique', largura: 9, piso: 'pedra', pontos: [[79, 134], [63, 77], [66, 6], [88, -53]] }, { nome: 'Trilha das tulipas', largura: 8, piso: 'terra', pontos: [[-186, 67], [-107, 69], [-16, 101], [51, 153]] }],
    aguas: [{ tipo: 'mar', ang: 0, dist: 162, onda: 3 }], praia: 5, urbano: .2, nRampas: 3, nPocas: 5,
    marcos: [{ tipo: 'fileiraMoinhos', x: 0, z: -215, rot: 0, agua: 1 }, { tipo: 'gatoBerco', x: -100, z: -190, rot: 0, agua: 1 }, { tipo: 'campoTulipas', x: 160, z: 150 }, { tipo: 'feiraQueijo', x: 12, z: 60 }, { tipo: 'moinhoAberto', x: 20, z: -76 }, { tipo: 'pistaGelo', x: 156, z: -28 }, { tipo: 'fazendaHolandesa', x: 156, z: -112 }],
    paineis: ['KINDERDIJK', 'TERRA DOS MOINHOS', 'SEGURE O CHAPÉU', 'ATLAS GT'], portico: { s: 0, cores: [0xc8202e, 0xffffff, 0x21468b] }, cores: { zebraB: 0x21468b, chao: 0x80c050, chao2: 0x64a840, calcada: 0xdcd0b8, agua: 0x3f8aa0, raso: 0x74b0b4, areia: 0xb8b070, ceu: 0xeaf4fa, ceuAlto: 0x4f9ce0 }, sol: [70, 115, 90],
    predios: { semente: 744, n: 36, alto: 8, estilo: 'chale', cores: [0xb4583c, 0xf0e4cc, 0x8a4a38, 0xe0c8a4] }, ruaArborizada: { passo: 17, especies: ['arbusto', 'alamo', 'arbusto', 'alamo'] }, mata: ['alamo', 'mangueira', 'arbusto'], fundo: ['capim', 'arbusto', 'capim'], serra: { altos: [3, 5, 7], cores: [0x78b458, 0x88b870, 0x9cbc9c], neve: [0, 0, 0] }, voam: { tipo: 'ave', n: 18 },
    item: { tipo: 'queijoHolandes', nome: 'queijo', cores: [0xf8b820, 0xc83a24] }, especial: { tipo: 'tamanco', nome: 'Tamanco de madeira' }, caixa: { cores: [0x21468b, 0xffffff] }, carrinho: { tipo: 'venda', cores: [0xc8202e, 0xffffff, 0x21468b] },
    tesouro: { tipo: 'tulipaListrada', nome: 'Tulipa listrada' },
    perguntas: [
      { p: 'Para que serviam estes moinhos?', o: ['Para fazer sorvete', 'Para puxar água', 'Para espantar aves'], c: 1, e: 'O vento gira as pás, e as pás giram a roda que joga a água para um canal mais alto.' },
      { p: 'De onde a tulipa chegou à Holanda?', o: ['Das terras da atual Turquia', 'Da Antártida', 'Do Brasil'], c: 0, e: 'Ela veio do Império Otomano no século 16 e virou o símbolo dos campos holandeses.' },
      { p: 'O que o gato fez na lenda da enchente?', o: ['Subiu no moinho', 'Pescou um peixe', 'Equilibrou o berço'], c: 2, e: 'Ele pulava de um lado para o outro, e o bebê chegou seco. Kinderdijk quer dizer dique da criança.' },
    ],
    figurinhas: [
      { id: 'ki-queijo', m: 'queijoHolandes', tipo: 'Comida', nome: 'Queijo holandês', t: 'Na feira de Gouda, o preço é combinado batendo palmas nas mãos um do outro.' },
      { id: 'ki-tamanco', m: 'tamanco', tipo: 'Costume', nome: 'Tamanco de madeira', t: 'Protegia os pés na lama dos campos. O mais antigo já achado é de cerca de 1230.' },
      { id: 'ki-moinhos', m: 'fileiraMoinhos', tipo: 'Monumento', nome: 'Os 19 moinhos', t: 'Foram feitos por volta de 1740. São Patrimônio Mundial desde 1997.' },
      { id: 'ki-dentro', m: 'moinhoAberto', tipo: 'História', nome: 'Por dentro do moinho', t: 'O moleiro morava ali mesmo, com a família toda, entre as engrenagens de madeira.' },
      { id: 'ki-gelo', m: 'pistaGelo', tipo: 'Esporte', nome: 'Corrida das onze cidades', t: 'Quando os canais congelam bem, patinam uns 200 quilômetros. A última vez foi em 1997.' },
      { id: 'ki-tulipa', m: 'tulipaListrada', tipo: 'Tesouro', nome: 'Tulipa listrada', tesouro: true, t: 'Perto de 1637, bulbos raros como o dela chegaram a preços absurdos. Aí, de repente, o preço despencou.' },
    ],
  },
];
