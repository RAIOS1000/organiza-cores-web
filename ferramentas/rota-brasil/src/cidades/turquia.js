// Turquia: Istambul e Capadócia. Fontes em fatos-turquia-noruega-islandia.md.
const R = { regiao: 'turquia', voltas: 3 };
export default [
  {
    ...R, id: 'istambul', numero: 79, dif: .75, nome: 'Istambul', uf: 'TUR', estado: 'Turquia', rivais: 0.876, musica: 'passoBazar',
    cartao: [
      'É uma cidade em dois continentes: um pedaço fica na Europa e o outro na Ásia.',
      'Já teve três nomes famosos: Bizâncio, Constantinopla e, hoje, Istambul.',
      'Os gatos de rua são tão queridos que viraram símbolo da cidade.',
    ],
    dicaTesouro: 'Um lampião colorido brilha na trilha de terra.',
    pista: { largura: 12.6, pontos: [[144, 0], [144, 46], [144, 93], [125, 124], [106, 135], [59, 145], [33, 112], [18, 71], [12, 52], [4, -30], [-59, -33], [-132, 111], [-186, 106], [-186, 68], [-179, 35], [-186, -40], [-172, -103], [-127, -103], [-103, -106], [-76, -127], [-44, -133], [0, -85], [67, -118], [133, -79], [144, -67], [144, -46]] },
    atalhos: [{ nome: 'Rua das especiarias', largura: 9, piso: 'pedra', pontos: [[-122, -103], [-47, -70], [52, -58], [138, -76]] }, { nome: 'Trilha das tulipas', largura: 8, piso: 'terra', pontos: [[110, 134], [80, 95], [43, 47], [11, 6]] }],
    aguas: [{ tipo: 'mar', ang: 90, dist: 164, onda: 3 }], praia: 5, urbano: .7, nRampas: 3, nPocas: 2,
    marcos: [{ tipo: 'santaSofia', x: -132, z: 4 }, { tipo: 'mesquitaAzul', x: 84, z: 4 }, { tipo: 'torreGalata', x: -36, z: 36 }, { tipo: 'bazar', x: 12, z: -142 }, { tipo: 'cisterna', x: -84, z: 116 }, { tipo: 'gatosRua', x: 116, z: -140 }, { tipo: 'ponteBosforo', x: 236, z: -6, rot: 90, agua: 1 }],
    paineis: ['ISTAMBUL', 'DOIS CONTINENTES', 'ESTREITO DE BÓSFORO', 'ATLAS GT'], portico: { s: 0, cores: [0xd8202a, 0xffffff, 0xd8202a] }, cores: { zebraB: 0xd8202a, chao: 0x98b468, chao2: 0x7f9c54, calcada: 0xdcd0bc, agua: 0x1f74b0, raso: 0x54acc8, areia: 0xd8c8a0, ceu: 0xf6f0ea, ceuAlto: 0x4a8cd0 }, sol: [90, 125, 70],
    predios: { semente: 791, n: 140, alto: 11, estilo: 'colonial', cores: [0xf4d088, 0xe89a78, 0xf0e4cc, 0x9ac0c0, 0xf0b0a8] }, ruaArborizada: { passo: 15, especies: ['cipreste', 'arbusto', 'mangueira', 'arbusto'] }, mata: ['cipreste', 'mangueira', 'arbusto'], fundo: ['arbusto', 'cipreste', 'capim'], serra: { altos: [12, 18, 26], cores: [0x8a9c74, 0x98a490, 0xa4b0b8], neve: [0, 0, 0] }, voam: { tipo: 'ave', n: 16 },
    item: { tipo: 'simit', nome: 'simit', cores: [0xb8662a, 0xf8e8b8] }, especial: { tipo: 'olhoAzul', nome: 'Olho azul da sorte' }, caixa: { cores: [0xd8202a, 0xffffff] }, carrinho: { tipo: 'venda', cores: [0xd8202a, 0xf8e8b8, 0xf0c040] },
    tesouro: { tipo: 'lampiaoMosaico', nome: 'Lampião de mosaico' },
    perguntas: [
      { p: 'Em quais continentes fica Istambul?', o: ['Europa e Ásia', 'África e América', 'Só na Oceania'], c: 0, e: 'O Estreito de Bósforo separa os dois lados. Dá para atravessar de ponte, de barco e até de trem por baixo do mar!' },
      { p: 'Que cabeça de pedra aparece embaixo de uma coluna da cisterna?', o: ['A de um gato', 'A de Medusa', 'A de um robô'], c: 1, e: 'São duas cabeças de Medusa, a da lenda dos cabelos de cobra. Ninguém sabe direito de onde vieram.' },
      { p: 'Quantas ruas cobertas tem o Grande Bazar?', o: ['6', '16', '61'], c: 2, e: 'São 61 ruas e milhares de lojas. É fácil se perder!' },
    ],
    figurinhas: [
      { id: 'is-simit', m: 'simit', tipo: 'Comida', nome: 'Simit', t: 'Argola de pão coberta de gergelim, vendida em carrinhos pela rua. Muita gente come no café da manhã.' },
      { id: 'is-olho', m: 'olhoAzul', tipo: 'Costume', nome: 'Olho azul', t: 'Pela tradição, o olho de vidro azul espanta o mau-olhado. Aparece em casas, colares e chaveiros.' },
      { id: 'is-sofia', m: 'santaSofia', tipo: 'Monumento', nome: 'Santa Sofia', t: 'Tem quase 1.500 anos. Já foi igreja, mesquita, museu e voltou a ser mesquita.' },
      { id: 'is-torre', m: 'torreGalata', tipo: 'Lenda', nome: 'Torre de Gálata', t: 'Conta-se que um homem chamado Hezarfen pulou daqui com asas e pousou do outro lado do mar.' },
      { id: 'is-gatos', m: 'gatosRua', tipo: 'Costume', nome: 'Gatos de Istambul', t: 'São mais de 100 mil gatos de rua, e os vizinhos põem água, comida e casinhas para eles.' },
      { id: 'is-lampiao', m: 'lampiaoMosaico', tipo: 'Tesouro', nome: 'Lampião de mosaico', tesouro: true, t: 'Feito de pedacinhos de vidro colados um a um. Aceso, pinta a parede de várias cores.' },
    ],
  },
  {
    ...R, id: 'capadocia', numero: 80, dif: .76, nome: 'Capadócia', uf: 'TUR', estado: 'Centro da Turquia', rivais: 0.855, musica: 'balaoManha',
    cartao: [
      'As torres de pedra se chamam chaminés de fada. Quem as esculpiu foram o vento e a chuva.',
      'Debaixo do chão há cidades inteiras, cavadas na rocha.',
      'Ao nascer do sol, dezenas de balões coloridos enchem o céu.',
    ],
    dicaTesouro: 'Um tapete vermelho espera na trilha de terra.',
    pista: { largura: 12.4, pontos: [[-146, 0], [-146, -46], [-145, -69], [-110, -91], [-72, -52], [-40, -41], [40, -84], [75, -134], [96, -162], [146, -153], [150, -105], [146, -81], [167, -38], [180, 11], [158, 63], [122, 52], [57, -28], [11, 3], [32, 65], [16, 86], [-29, 68], [-70, 87], [-97, 147], [-135, 143], [-146, 102], [-146, 46]] },
    atalhos: [{ nome: 'Vale dos balões', largura: 9, piso: 'pedra', pontos: [[-122, -89], [-61, -133], [25, -162], [105, -163]] }, { nome: 'Trilha das chaminés', largura: 8, piso: 'terra', pontos: [[25, -18], [-46, 8], [-96, 70], [-102, 150]] }],
    aguas: [], urbano: .25, nRampas: 4, nPocas: 0,
    marcos: [{ tipo: 'casteloRocha', x: -100, z: -4 }, { tipo: 'chaminesFada', x: 116, z: -36 }, { tipo: 'baloesCeu', x: 84, z: 76 }, { tipo: 'casasPombo', x: -36, z: -92 }, { tipo: 'cidadeSubterranea', x: 28, z: 132 }, { tipo: 'oleiro', x: -36, z: 124 }, { tipo: 'hodja', x: 12, z: -116 }],
    paineis: ['CAPADÓCIA', 'CHAMINÉS DE FADA', 'TERRA DOS BALÕES', 'ATLAS GT'], portico: { s: 0, cores: [0xd8202a, 0xf8c830, 0xd8202a] }, cores: { zebraB: 0xc8502a, chao: 0xdcc090, chao2: 0xc8a878, mato: 0x9a9a5c, calcada: 0xecdcc0, areia: 0xe8d0a0, ceu: 0xffe8d4, ceuAlto: 0x6a9ad8 }, sol: [-85, 105, -85],
    predios: { semente: 802, n: 60, alto: 6, estilo: 'colonial', cores: [0xecd4ac, 0xe0c090, 0xf4e4c8, 0xd8b488] }, ruaArborizada: { passo: 20, especies: ['alamo', 'arbusto', 'arbusto', 'arbusto'] }, mata: ['alamo', 'arbusto', 'arbusto'], fundo: ['arbusto', 'capim', 'capim'], serra: { altos: [16, 26, 40], cores: [0xd8b488, 0xc8a890, 0xb0a8b0], neve: [0, 0, 1] }, voam: { tipo: 'ave', n: 12 },
    item: { tipo: 'potinho', nome: 'vaso de barro', cores: [0xc0623a, 0xf4e4c0] }, especial: { tipo: 'balaozinho', nome: 'Balãozinho' }, caixa: { cores: [0xc8502a, 0xf8e8c8] }, carrinho: { tipo: 'vagonete', cores: [0xc8502a, 0xf8e8c8, 0x2a6aa8] },
    tesouro: { tipo: 'tapeteTurco', nome: 'Tapete turco' },
    perguntas: [
      { p: 'Quem esculpiu as chaminés de fada?', o: ['O vento e a água', 'Fadas com martelo', 'Um rei gigante'], c: 0, e: 'A pedra veio de vulcões. A parte mole foi embora com a chuva e o vento, e a dura ficou de chapéu.' },
      { p: 'Quantas pessoas cabiam na cidade subterrânea de Derinkuyu?', o: ['20', '200', 'Até 20 mil'], c: 2, e: 'Com os animais e a comida juntos! Ela desce uns 85 metros.' },
      { p: 'De onde vem o barro dos vasos de Avanos?', o: ['Da praia', 'Do Rio Vermelho', 'Da Lua'], c: 1, e: 'O rio Kızılırmak, o mais comprido da Turquia, tem esse nome por causa da cor do barro.' },
    ],
    figurinhas: [
      { id: 'cp-vaso', m: 'potinho', tipo: 'Arte', nome: 'Vaso de Avanos', t: 'Os oleiros usam o barro vermelho do rio há milhares de anos, desde o tempo dos hititas.' },
      { id: 'cp-balao', m: 'balaozinho', tipo: 'Costume', nome: 'Balão', t: 'O ar quente é mais leve e faz o balão subir. O voo sai cedinho, com o vento calmo.' },
      { id: 'cp-chamine', m: 'chaminesFada', tipo: 'Natureza', nome: 'Chaminés de fada', t: 'Gente já morou dentro delas! Hoje algumas viraram hotel.' },
      { id: 'cp-cidade', m: 'cidadeSubterranea', tipo: 'História', nome: 'Cidade subterrânea', t: 'Tinha poços de ar, estábulos e portas de pedra que só fechavam por dentro.' },
      { id: 'cp-hodja', m: 'hodja', tipo: 'Lenda', nome: 'Nasreddin Hodja', t: 'O sábio engraçado das histórias turcas. A Unesco reconheceu a tradição de contar os casos dele.' },
      { id: 'cp-tapete', m: 'tapeteTurco', tipo: 'Tesouro', nome: 'Tapete turco', tesouro: true, t: 'Feito à mão com um nó duplo, amarrado em dois fios. Um só tapete pode levar meses ou anos.' },
    ],
  },
];
