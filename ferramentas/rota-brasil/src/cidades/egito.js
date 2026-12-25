// Egito: Pirâmides de Gizé e Luxor. Fontes em fatos-egito-marrocos.md.
const R = { regiao: 'egito', voltas: 3 };
export default [
  {
    ...R, id: 'gize', numero: 91, dif: .77, nome: 'Pirâmides de Gizé', uf: 'EGY', estado: 'Gizé, Egito', rivais: 0.807, musica: 'solGize',
    cartao: [
      'A Grande Pirâmide tem uns 4.600 anos. É mais velha que quase tudo!',
      'Ela usou cerca de 2,3 milhões de blocos de pedra.',
      'Foi a construção mais alta do mundo por mais de 3.700 anos.',
    ],
    dicaTesouro: 'Um viajante do deserto, de uma corcova só, espera na trilha de areia.',
    pista: { largura: 12.6, pontos: [[0, 130], [46, 130], [61, 130], [116, 123], [155, 120], [167, 72], [86, 38], [92, 3], [177, -52], [156, -111], [104, -113], [19, -120], [-7, -99], [7, -52], [-11, -33], [-34, -46], [-57, -101], [-97, -101], [-118, -73], [-116, -57], [-108, -34], [-71, 40], [-108, 88], [-160, 101], [-153, 130], [-46, 130]] },
    atalhos: [{ nome: 'Avenida do faraó', largura: 9, piso: 'pedra', pontos: [[-118, -73], [-150, -22], [-169, 48], [-166, 112]] }, { nome: 'Trilha das dunas', largura: 8, piso: 'terra', pontos: [[122, -114], [61, -150], [-14, -149], [-76, -106]] }],
    aguas: [], praia: 4, urbano: .3, nRampas: 4, nPocas: 0,
    marcos: [{ tipo: 'piramidesGize', x: 290, z: -10, rot: 90 }, { tipo: 'esfinge', x: 40, z: 78 }, { tipo: 'barcoQueops', x: -30, z: -16 }, { tipo: 'obraPiramide', x: 116, z: -68 }, { tipo: 'temploGatos', x: 66, z: -48 }, { tipo: 'muroHieroglifos', x: 156, z: 20 }, { tipo: 'caravana', x: -148, z: -140 }],
    paineis: ['PIRÂMIDES DE GIZÉ', 'TERRA DOS FARAÓS', 'EGITO', 'ATLAS GT'], portico: { s: 0, cores: [0xe0a020, 0x1f5ab8, 0xe0a020] }, cores: { zebraB: 0x1f5ab8, chao: 0xe4c68c, chao2: 0xd4b274, mato: 0xd8b87c, terra: 0xc09458, calcada: 0xe8d8b4, areia: 0xf0dcac, ceu: 0xfaf4e4, ceuAlto: 0x5aa8dc }, sol: [-80, 120, 80], luz: { geral: 2.2 },
    predios: { semente: 917, n: 60, alto: 9, estilo: 'cubo', cores: [0xe4c898, 0xd4b080, 0xf0dcb8, 0xc89868, 0xe8d0a8] }, ruaArborizada: { passo: 17, especies: ['palmeira', 'palmeira', 'arbusto', 'palmeira'] }, mata: ['arbusto', 'capim', 'palmeira', 'capim'], fundo: ['arbusto', 'capim', 'capim'], serra: { altos: [5, 7, 9], cores: [0xdcb87c, 0xe4c890, 0xecd4a4], neve: [0, 0, 0] }, voam: { tipo: 'ave', n: 8 },
    item: { tipo: 'escaravelho', nome: 'escaravelho', cores: [0x1f5ab8, 0xf0b830] }, especial: { tipo: 'gatoBastet', nome: 'Gato de Bastet' }, caixa: { cores: [0x1f5ab8, 0xf0b830] }, carrinho: { tipo: 'venda', cores: [0xe0a020, 0xffffff, 0x1f5ab8] },
    tesouro: { tipo: 'dromedarinho', nome: 'Dromedário do deserto' },
    perguntas: [
      { p: 'De que é feita a Esfinge?', o: ['De uma rocha só', 'De tijolinhos', 'De madeira'], c: 0, e: 'Ela foi esculpida direto na rocha do chão. Tem 73 metros de comprimento!' },
      { p: 'O que o dromedário guarda na corcova?', o: ['Água', 'Gordura', 'Areia'], c: 1, e: 'Muita gente acha que é água, mas é gordura: até 36 quilos de energia para a viagem.' },
      { p: 'Que animal os egípcios antigos protegiam por lei?', o: ['A barata', 'O pombo', 'O gato'], c: 2, e: 'O gato caçava cobras e ratos. Fazer mal a um deles era crime grave.' },
    ],
    figurinhas: [
      { id: 'gz-escaravelho', m: 'escaravelho', tipo: 'Arte', nome: 'Escaravelho', t: 'Um besouro que empurra bolinhas. Para os egípcios, parecia o deus Khepri empurrando o Sol.' },
      { id: 'gz-gato', m: 'gatoBastet', tipo: 'Arte', nome: 'Gato de Bastet', t: 'Bastet era a deusa com cabeça de gata, protetora da casa.' },
      { id: 'gz-piramides', m: 'piramidesGize', tipo: 'Monumento', nome: 'As pirâmides', t: 'São túmulos de reis. Já foram brancas e lisas, cobertas de calcário polido.' },
      { id: 'gz-esfinge', m: 'esfinge', tipo: 'Monumento', nome: 'A Esfinge', t: 'Corpo de leão, cabeça de rei e 20 metros de altura. Já teve cores: vermelho, amarelo e azul.' },
      { id: 'gz-barco', m: 'barcoQueops', tipo: 'História', nome: 'O barco do faraó', t: 'Achado em 1954 ao lado da pirâmide, desmontado em 1.224 peças. Um quebra-cabeça de 43 metros!' },
      { id: 'gz-dromedario', m: 'dromedarinho', tipo: 'Tesouro', nome: 'Dromedário do deserto', tesouro: true, t: 'Fecha as narinas na tempestade de areia e bebe mais de 100 litros de água de uma vez.' },
    ],
  },
  {
    ...R, id: 'luxor', numero: 92, dif: .78, nome: 'Luxor', uf: 'EGY', estado: 'Alto Egito', rivais: 0.848, musica: 'velaNilo',
    cartao: [
      'Aqui ficava Tebas, uma das grandes capitais do Egito Antigo.',
      'O templo de Karnak tem uma sala com 134 colunas gigantes.',
      'Do outro lado do rio Nilo, os reis eram enterrados em segredo.',
    ],
    dicaTesouro: 'Um rosto de ouro, famoso no mundo todo, espera na trilha.',
    pista: { largura: 12.6, pontos: [[144, 0], [144, 46], [143, 54], [139, 79], [120, 129], [41, 149], [-37, 85], [-98, 154], [-119, 168], [-142, 162], [-164, 144], [-165, 117], [-86, 45], [-92, -3], [-134, -15], [-157, -37], [-189, -96], [-167, -130], [-96, -103], [-58, -114], [-25, -154], [24, -137], [74, -137], [132, -120], [144, -104], [144, -46]] },
    atalhos: [{ nome: 'Avenida das esfinges', largura: 9, piso: 'pedra', pontos: [[-171, 132], [-222, 66], [-231, -23], [-189, -102]] }, { nome: 'Trilha dos reis', largura: 8, piso: 'terra', pontos: [[63, 151], [11, 173], [-57, 180], [-116, 167]] }],
    aguas: [{ tipo: 'mar', ang: 90, dist: 164, onda: 1.4 }], praia: 5, urbano: .4, nRampas: 4, nPocas: 0,
    marcos: [{ tipo: 'felucas', x: 226, z: 0, rot: 90, agua: 1 }, { tipo: 'colunasKarnak', x: 44, z: 28 }, { tipo: 'portalLuxor', x: 84, z: -60 }, { tipo: 'temploHatshepsut', x: -100, z: -180 }, { tipo: 'valeReis', x: -164, z: 36 }, { tipo: 'colossosMemnon', x: -36, z: -44 }, { tipo: 'navioPunt', x: -36, z: 36 }],
    paineis: ['LUXOR', 'RIO NILO', 'EGITO', 'ATLAS GT'], portico: { s: 0, cores: [0x2a9a8a, 0xf0c040, 0x2a9a8a] }, cores: { zebraB: 0x2a8a8a, chao: 0xb4bc6c, chao2: 0xd8b878, mato: 0x9cac58, terra: 0xc09458, calcada: 0xe8d4a8, agua: 0x2f86a8, raso: 0x7cc0b8, areia: 0xe8d09c, ceu: 0xfcf0dc, ceuAlto: 0x4a9cd8 }, sol: [-75, 120, 85], luz: { geral: 2.2 },
    predios: { semente: 929, n: 60, alto: 9, estilo: 'cubo', cores: [0xe8cca0, 0xd8ac7c, 0xf4e4c4, 0xc89064, 0xb8c8c0] }, ruaArborizada: { passo: 14, especies: ['palmeira', 'palmeira', 'arbusto', 'palmeira'] }, mata: ['palmeira', 'arbusto', 'palmeira'], fundo: ['palmeira', 'arbusto', 'capim'], serra: { altos: [14, 20, 26], cores: [0xc89860, 0xd4a874, 0xe0bc90], neve: [0, 0, 0] }, voam: { tipo: 'ave', n: 12 },
    item: { tipo: 'cartucho', nome: 'cartucho real', cores: [0xf0b830, 0x1f5ab8] }, especial: { tipo: 'feluca', nome: 'Barco feluca' }, caixa: { cores: [0x2a9a8a, 0xf0c040] }, carrinho: { tipo: 'venda', cores: [0x2a9a8a, 0xffffff, 0xf0c040] },
    tesouro: { tipo: 'mascaraRei', nome: 'Máscara do rei menino' },
    perguntas: [
      { p: 'O que ia escrito dentro do cartucho?', o: ['O nome do rei', 'Uma receita', 'O preço do pão'], c: 0, e: 'A moldura oval avisava: aqui dentro está o nome de um rei ou de uma rainha.' },
      { p: 'O que empurra a feluca no Nilo?', o: ['Um motor', 'O vento', 'Um crocodilo'], c: 1, e: 'É um barco a vela, com um pano em triângulo.' },
      { p: 'Quem foi Hatshepsut?', o: ['Uma cantora', 'Uma cidade', 'Uma mulher faraó'], c: 2, e: 'Ela governou o Egito e era mostrada até com a barba falsa dos faraós!' },
    ],
    figurinhas: [
      { id: 'lx-cartucho', m: 'cartucho', tipo: 'Arte', nome: 'Cartucho real', t: 'Os hieróglifos têm mais de mil sinais. As figuras olham para o começo da frase!' },
      { id: 'lx-feluca', m: 'feluca', tipo: 'Costume', nome: 'Feluca', t: 'Barco a vela que ainda passeia pelo Nilo, o rio que dá vida ao deserto.' },
      { id: 'lx-karnak', m: 'colunasKarnak', tipo: 'Monumento', nome: 'Colunas de Karnak', t: 'As maiores têm 21 metros, altura de um prédio de sete andares. Eram todas pintadas.' },
      { id: 'lx-portal', m: 'portalLuxor', tipo: 'Monumento', nome: 'Templo de Luxor', t: 'Na entrada havia dois obeliscos gêmeos. Um ficou aqui, e o outro está em Paris!' },
      { id: 'lx-colossos', m: 'colossosMemnon', tipo: 'História', nome: 'A estátua que cantava', t: 'Depois de um terremoto, uma destas estátuas fazia um som ao nascer do Sol.' },
      { id: 'lx-mascara', m: 'mascaraRei', tipo: 'Tesouro', nome: 'Máscara do rei menino', tesouro: true, t: 'Tutancâmon virou rei com 8 ou 9 anos. A máscara de ouro dele é famosa no mundo inteiro.' },
    ],
  },
];
