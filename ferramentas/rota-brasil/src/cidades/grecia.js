// Grécia: Atenas e Santorini. Fontes em fatos-alemanha-grecia.md.
const R = { regiao: 'grecia', voltas: 3 };
export default [
  {
    ...R, id: 'atenas', numero: 77, dif: .75, nome: 'Atenas', uf: 'GRC', estado: 'Capital da Grécia', rivais: 0.814, musica: 'dancaCordas',
    cartao: [
      'O Partenon foi erguido há quase 2.500 anos, no alto de um rochedo chamado Acrópole.',
      'Aqui nasceu a ideia de o povo votar e decidir junto: a democracia.',
      'Em 1896, a cidade recebeu os primeiros Jogos Olímpicos da era moderna.',
    ],
    dicaTesouro: 'Uma coruja de prata vigia a trilha de terra.',
    pista: { largura: 12.6, pontos: [[0, 140], [46, 140], [81, 139], [116, 105], [118, 86], [87, 12], [141, -38], [162, -63], [150, -145], [125, -157], [91, -124], [82, -74], [37, -42], [-36, -110], [-70, -109], [-87, -96], [-140, -93], [-156, -52], [-101, -16], [-61, -20], [-47, -2], [-67, 62], [-103, 76], [-149, 114], [-130, 139], [-46, 140]] },
    atalhos: [{ nome: 'Caminho dos deuses', largura: 9, piso: 'pedra', pontos: [[123, -156], [45, -181], [-39, -160], [-98, -95]] }, { nome: 'Trilha das oliveiras', largura: 8, piso: 'terra', pontos: [[-158, -60], [-190, -5], [-189, 63], [-150, 119]] }],
    aguas: [{ tipo: 'mar', ang: 180, dist: 164, onda: 3 }], praia: 6, urbano: .6, nRampas: 3, nPocas: 2,
    marcos: [{ tipo: 'partenon', x: 16, z: 26 }, { tipo: 'trirreme', x: 60, z: 198, rot: 180, agua: 1 }, { tipo: 'estadioMarmore', x: -142, z: -166 }, { tipo: 'guardasSaiote', x: 38, z: -118 }, { tipo: 'teatroGrego', x: -132, z: 28 }, { tipo: 'oliveiraAtena', x: 158, z: 28 }, { tipo: 'tabernaGrega', x: 46, z: 88 }],
    paineis: ['ATENAS', 'TERRA DOS DEUSES', 'ACRÓPOLE', 'ATLAS GT'], portico: { s: 0, cores: [0x1a5cb0, 0xffffff, 0x1a5cb0] }, cores: { zebraB: 0x1a5cb0, chao: 0xb8b470, chao2: 0xa09c5c, calcada: 0xe4d8bc, agua: 0x1f7cc0, raso: 0x58b8d8, areia: 0xe8d8a8, ceu: 0xeef6fc, ceuAlto: 0x3c8cdc }, sol: [-70, 125, -80],
    predios: { semente: 773, n: 130, alto: 9, estilo: 'colonial', cores: [0xf4e8cc, 0xf0c890, 0xfaf4e4, 0xe8a880, 0xf0d8a8] }, ruaArborizada: { passo: 14, especies: ['oliveira', 'arbusto', 'cipreste', 'arbusto'] }, mata: ['oliveira', 'cipreste', 'arbusto'], fundo: ['arbusto', 'oliveira', 'capim'], serra: { altos: [16, 24, 32], cores: [0xa09c6c, 0xb0a888, 0xa8b0b8], neve: [0, 0, 0] }, voam: { tipo: 'ave', n: 10 },
    item: { tipo: 'azeitonas', nome: 'azeitona', cores: [0x7a9a3a, 0x3a3048] }, especial: { tipo: 'coroaOliveira', nome: 'Coroa de oliveira' }, caixa: { cores: [0x1a5cb0, 0xffffff] }, carrinho: { tipo: 'venda', cores: [0x1a5cb0, 0xffffff, 0xf0c040] },
    tesouro: { tipo: 'corujaPrata', nome: 'Coruja de prata' },
    perguntas: [
      { p: 'Que presente a deusa Atena deu à cidade, segundo o mito?', o: ['Um cavalo voador', 'Uma oliveira', 'Um navio'], c: 1, e: 'Poseidon ofereceu uma fonte de água salgada. A árvore, com azeitona, azeite e madeira, ganhou.' },
      { p: 'Quantas pregas dizem ter o saiote do guarda?', o: ['4', '40', '400'], c: 2, e: 'Seriam uma para cada ano em que a Grécia foi dominada pelos otomanos.' },
      { p: 'O que os atores do teatro grego usavam no rosto?', o: ['Máscaras', 'Óculos escuros', 'Bigode de chocolate'], c: 0, e: 'Assim o público entendia de longe quem estava alegre e quem estava triste.' },
    ],
    figurinhas: [
      { id: 'at-azeitona', m: 'azeitonas', tipo: 'Comida', nome: 'Azeitonas', t: 'Azeite, pão, queijo e azeitona estão na mesa grega há milhares de anos.' },
      { id: 'at-coroa', m: 'coroaOliveira', tipo: 'Esporte', nome: 'Coroa de oliveira', t: 'Na Olimpíada da Antiguidade, o campeão ganhava uma coroa de ramos em vez de medalha.' },
      { id: 'at-partenon', m: 'partenon', tipo: 'Monumento', nome: 'Partenon', t: 'Era o templo de Atena. As colunas incham de leve no meio, para parecerem retas aos nossos olhos.' },
      { id: 'at-estadio', m: 'estadioMarmore', tipo: 'História', nome: 'Estádio de mármore', t: 'Na maratona de 1896 venceu Spyridon Louis, um carregador de água de Atenas. O estádio inteiro gritou!' },
      { id: 'at-guardas', m: 'guardasSaiote', tipo: 'Costume', nome: 'Guardas de saiote', t: 'Cada sapato de pompom pesa cerca de um quilo e meio, por causa dos pregos na sola.' },
      { id: 'at-coruja', m: 'corujaPrata', tipo: 'Tesouro', nome: 'Coruja de prata', tesouro: true, t: 'A coruja é o bicho de Atena. Estava nas moedas antigas e aparece até hoje na moeda grega de 1 euro.' },
    ],
  },
  {
    ...R, id: 'santorini', numero: 78, dif: .76, nome: 'Santorini', uf: 'GRC', estado: 'Ilhas Cíclades', rivais: 0.876, musica: 'brisaEgeu',
    cartao: [
      'A ilha é a borda de um vulcão. Há uns 3.600 anos ele explodiu, e o mar entrou no buraco.',
      'As casas são pintadas de branco, penduradas em penhascos de até 300 metros.',
      'Há praias de areia vermelha e de areia preta, feitas de lava.',
    ],
    dicaTesouro: 'Uma máquina de bronze faz tique-taque na trilha de terra.',
    pista: { largura: 12.2, pontos: [[144, 0], [144, 46], [144, 92], [135, 133], [111, 156], [66, 133], [46, 136], [21, 154], [-100, 142], [-125, 65], [-56, 45], [-29, 18], [-17, -20], [-50, -56], [-100, -56], [-120, -58], [-173, -73], [-171, -133], [-155, -146], [-119, -160], [-9, -163], [49, -150], [88, -124], [125, -121], [144, -88], [144, -46]] },
    atalhos: [{ nome: 'Escadaria do porto', largura: 9, piso: 'pedra', pontos: [[144, 64], [68, 67], [-18, 99], [-82, 149]] }, { nome: 'Trilha das vinhas', largura: 8, piso: 'terra', pontos: [[-79, -163], [-12, -129], [73, -87], [144, -52]] }],
    aguas: [{ tipo: 'mar', ang: 90, dist: 164, onda: 5 }], praia: 5, urbano: .5, nRampas: 4, nPocas: 0,
    marcos: [{ tipo: 'vilaBranca', x: 36, z: -62 }, { tipo: 'vulcaoCaldeira', x: 280, z: 10, rot: 90, agua: 1 }, { tipo: 'atlantida', x: 196, z: -70, rot: 90, agua: 1 }, { tipo: 'portoBarcos', x: 192, z: 66, rot: 90, agua: 1 }, { tipo: 'moinhosBrancos', x: -114, z: 4 }, { tipo: 'cidadeCinzas', x: -44, z: -108 }, { tipo: 'vinhasCesto', x: 44, z: 18 }],
    paineis: ['SANTORINI', 'ILHA DO VULCÃO', 'MAR EGEU', 'ATLAS GT'], portico: { s: 0, cores: [0x1f6cc8, 0xffffff, 0x1f6cc8] }, cores: { zebraB: 0x1f6cc8, chao: 0xc0a878, chao2: 0xa89068, calcada: 0xf0e8d8, agua: 0x1468b8, raso: 0x3ca4d4, areia: 0x8a5a4c, ceu: 0xf2f6fa, ceuAlto: 0x3a88dc }, sol: [-70, 120, 85],
    predios: { semente: 784, n: 96, alto: 6, estilo: 'cubo', cores: [0xfffdf6, 0xfffaf0, 0xf8f4ec, 0xfbe6cc, 0xf6d8d0] }, ruaArborizada: { passo: 18, especies: ['arbusto', 'oliveira', 'arbusto', 'arbusto'] }, mata: ['arbusto', 'oliveira', 'arbusto'], fundo: ['arbusto', 'capim', 'capim'], serra: { altos: [14, 20, 28], cores: [0xa88870, 0x9c8478, 0xa8a4a8], neve: [0, 0, 0] }, voam: { tipo: 'ave', n: 14 },
    item: { tipo: 'tomatinho', nome: 'tomatinho', cores: [0xe0302a, 0x4a8a3a] }, especial: { tipo: 'jarroGolfinho', nome: 'Jarro dos golfinhos' }, caixa: { cores: [0x1f6cc8, 0xffffff] }, carrinho: { tipo: 'vagonete', cores: [0x1f6cc8, 0xffffff, 0xe0302a] },
    tesouro: { tipo: 'maquinaBronze', nome: 'Máquina de bronze' },
    perguntas: [
      { p: 'O que cobriu a antiga cidade de Akrotiri?', o: ['Neve', 'Cinza de vulcão', 'Areia do deserto'], c: 1, e: 'A cinza guardou casas de até três andares e pinturas ainda coloridas.' },
      { p: 'Por que as parreiras daqui crescem em forma de cesto?', o: ['Para proteger a uva do vento', 'Para enganar os burros', 'Para caber na mala'], c: 0, e: 'O vento da ilha é forte. Dentro do cesto de galhos, a uva fica quietinha.' },
      { p: 'Que lenda muita gente liga à explosão deste vulcão?', o: ['A do Saci', 'A do gato de botas', 'A de Atlântida'], c: 2, e: 'É uma ilha rica que teria afundado no mar. Os cientistas não acharam prova, mas a história é boa!' },
    ],
    figurinhas: [
      { id: 'sa-tomate', m: 'tomatinho', tipo: 'Comida', nome: 'Tomatinho de Santorini', t: 'Pequeno e muito doce, é um dos orgulhos da ilha.' },
      { id: 'sa-jarro', m: 'jarroGolfinho', tipo: 'Arte', nome: 'Jarro dos golfinhos', t: 'Os antigos moradores adoravam pintar o mar: golfinhos, peixes e pescadores.' },
      { id: 'sa-vila', m: 'vilaBranca', tipo: 'Monumento', nome: 'Vila branca', t: 'As paredes brancas de cal e as cúpulas azuis viraram o retrato das ilhas gregas.' },
      { id: 'sa-cinzas', m: 'cidadeCinzas', tipo: 'História', nome: 'Akrotiri', t: 'Tinha esgoto e água encanada há mais de 3.600 anos. Não acharam ninguém lá: o povo deve ter fugido a tempo.' },
      { id: 'sa-vulcao', m: 'vulcaoCaldeira', tipo: 'Natureza', nome: 'Vulcão de Santorini', t: 'A explosão foi uma das maiores que os seres humanos já viram.' },
      { id: 'sa-maquina', m: 'maquinaBronze', tipo: 'Tesouro', nome: 'Máquina de bronze', tesouro: true, t: 'Homenagem à Máquina de Anticítera, achada por mergulhadores de esponjas. Com engrenagens, ela previa eclipses!' },
    ],
  },
];
