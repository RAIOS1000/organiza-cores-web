// China: Grande Muralha e Pequim. Fontes em fatos-japao-china.md.
const R = { regiao: 'china', voltas: 3 };
export default [
  {
    ...R, id: 'grande-muralha', numero: 103, dif: .77, nome: 'Grande Muralha', uf: 'CHN', estado: 'China', rivais: 1.013, musica: 'sentinelas', saudacao: 'Bem-vindo à',
    cartao: [
      'Somando todos os trechos, são mais de 21 mil quilômetros!',
      'A massa que gruda os tijolos levava sopa de arroz.',
      'Fumaça de dia e fogo de noite avisavam do perigo.',
    ],
    dicaTesouro: 'Um filhote preto e branco, comilão de bambu, está na trilha.',
    pista: { largura: 12.6, pontos: [[0, 136], [46, 136], [86, 136], [108, 125], [175, 47], [140, -14], [103, 3], [51, 65], [-35, 38], [49, -104], [14, -136], [-2, -155], [-31, -155], [-44, -149], [-67, -136], [-92, -145], [-120, -134], [-164, -125], [-183, -105], [-179, -60], [-157, -35], [-163, 4], [-123, 36], [-120, 114], [-82, 136], [-46, 136]] },
    atalhos: [{ nome: 'Estrada das torres', largura: 9, piso: 'pedra', pontos: [[-102, -142], [-62, -67], [-68, 24], [-122, 95]] }, { nome: 'Trilha da seda', largura: 8, piso: 'terra', pontos: [[-34, 32], [-40, -26], [-26, -94], [5, -148]] }],
    aguas: [], praia: 0, urbano: .1, nRampas: 6, nPocas: 2,
    marcos: [{ tipo: 'grandeMuralha', x: 330, z: 0, rot: 90 }, { tipo: 'torreFumaca', x: -4, z: -182 }, { tipo: 'obraMuralha', x: -160, z: 156 }, { tipo: 'exercitoBarro', x: -196, z: -40, rot: -126 }, { tipo: 'pandasBambu', x: 14, z: 92, rot: -175 }, { tipo: 'lendaMeng', x: -110, z: -182 }, { tipo: 'festaPipas', x: 154, z: 156 }],
    paineis: ['GRANDE MURALHA', '21 MIL QUILÔMETROS', 'CHINA', 'ATLAS GT'], portico: { s: 0, cores: [0xd8241c, 0xf8d030, 0xd8241c] }, cores: { zebraB: 0xd8241c, chao: 0x90ac58, chao2: 0xb4b06c, mato: 0x789c48, terra: 0xb48c5c, calcada: 0xd8c8a4, agua: 0x3a8a9c, raso: 0x84c0c0, areia: 0xe8dcc0, ceu: 0xf8f4e8, ceuAlto: 0x5a9cd8 }, sol: [-90, 120, 40], luz: { geral: 2.2 },
    predios: { semente: 1021, n: 20, alto: 6, estilo: 'oriental', cores: [0xc8b48c, 0xa89474, 0xd8c8a4, 0xb8a480, 0xe0d4b8] }, ruaArborizada: { passo: 17, especies: ['pinheiro', 'arbusto', 'bambu', 'arbusto'] }, mata: ['pinheiro', 'bambu', 'arbusto', 'capim'], fundo: ['pinheiro', 'arbusto', 'momiji'], serra: { altos: [18, 32, 46], cores: [0x7a9c54, 0x7a9468, 0x8aa094], neve: [0, 0, 0] }, voam: { tipo: 'ave', n: 12 },
    item: { tipo: 'pipaPeixe', nome: 'pipa', cores: [0xf0502a, 0xf8d030] }, especial: { tipo: 'soldadoBarro', nome: 'Soldado de terracota' }, caixa: { cores: [0xd8241c, 0xf8d030] }, carrinho: { tipo: 'venda', cores: [0xd8241c, 0xf8d030, 0x2f8a5a] },
    tesouro: { tipo: 'pandinha', nome: 'Filhote de panda' },
    perguntas: [
      { p: 'O que havia na massa da muralha?', o: ['Sopa de arroz', 'Chocolate', 'Suco de uva'], c: 0, e: 'Arroz grudento com cal: uma cola muito forte!' },
      { p: 'Dá para ver a muralha da Lua a olho nu?', o: ['Sim, bem grande', 'Não, isso é lenda', 'Só no verão'], c: 1, e: 'Seria como ver um fio de cabelo a uns 3 quilômetros.' },
      { p: 'Quem achou o exército de terracota?', o: ['Um pirata', 'Um astronauta', 'Agricultores'], c: 2, e: 'Eles cavavam um poço, em 1974.' },
    ],
    figurinhas: [
      { id: 'gm-pipa', m: 'pipaPeixe', tipo: 'História', nome: 'Pipa', t: 'Conta-se que as pipas nasceram na China, há mais de 2 mil anos. As primeiras eram de madeira!' },
      { id: 'gm-soldado', m: 'soldadoBarro', tipo: 'História', nome: 'Soldado de terracota', t: 'São mais de 8 mil, em tamanho natural. Foram enterrados com o primeiro imperador da China.' },
      { id: 'gm-muralha', m: 'grandeMuralha', tipo: 'Monumento', nome: 'Grande Muralha', t: 'Não é um muro só: são muitos, de várias épocas. Os mais famosos são da dinastia Ming.' },
      { id: 'gm-torre', m: 'torreFumaca', tipo: 'História', nome: 'Torre de aviso', t: 'Um sinal de fumaça passava de torre em torre, muito mais rápido que um cavalo.' },
      { id: 'gm-meng', m: 'lendaMeng', tipo: 'Lenda', nome: 'Dona Meng Jiang', t: 'Diz a lenda que o choro dela, de saudade do marido, derrubou um pedaço da muralha.' },
      { id: 'gm-panda', m: 'pandinha', tipo: 'Tesouro', nome: 'Filhote de panda', tesouro: true, t: 'Nasce rosado e com cerca de 100 gramas. Adulto, come mais de 9 quilos de bambu por dia!' },
    ],
  },
  {
    ...R, id: 'pequim', numero: 104, dif: .79, nome: 'Pequim', uf: 'CHN', estado: 'China', rivais: 0.993, musica: 'dragaoFesta',
    cartao: [
      'No meio da capital há uma cidade onde quase ninguém podia entrar.',
      'O dragão da dança traz sorte. Quanto mais comprido, melhor!',
      'Existe um templo redondo como o céu, só para pedir boa colheita.',
    ],
    dicaTesouro: 'Um bichinho comprido, que corre atrás de uma pérola, está na trilha.',
    pista: { largura: 12.6, pontos: [[0, -134], [46, -134], [88, -134], [103, -99], [102, -76], [60, -37], [87, 5], [103, 15], [117, 36], [125, 46], [132, 80], [25, 157], [-9, 117], [8, 50], [-47, 14], [-77, 71], [-70, 138], [-92, 159], [-144, 135], [-151, 94], [-178, 73], [-172, 11], [-174, -50], [-177, -110], [-71, -134], [-46, -134]] },
    atalhos: [{ nome: 'Avenida do palácio', largura: 9, piso: 'pedra', pontos: [[-149, 113], [-110, 45], [-89, -47], [-96, -130]] }, { nome: 'Viela das lanternas', largura: 8, piso: 'terra', pontos: [[99, -114], [44, -46], [31, 46], [71, 130]] }],
    aguas: [], praia: 0, urbano: .8, nRampas: 5, nPocas: 0,
    marcos: [{ tipo: 'cidadeProibida', x: -188, z: -150 }, { tipo: 'temploCeu', x: 156, z: 150 }, { tipo: 'dancaDragao', x: -4, z: -182 }, { tipo: 'palcoOpera', x: 156, z: -52 }, { tipo: 'vielaLanternas', x: -84, z: -182 }, { tipo: 'torreCanto', x: -188, z: 140 }, { tipo: 'bichoNian', x: -70, z: 2, rot: -44 }],
    paineis: ['PEQUIM', 'CIDADE PROIBIDA', 'CHINA', 'ATLAS GT'], portico: { s: 0, cores: [0xb02a22, 0xf0b828, 0xb02a22] }, cores: { zebraB: 0xc8281c, chao: 0xa8b078, chao2: 0xc0b890, mato: 0x8aa464, terra: 0xb49468, calcada: 0xdcd0bc, agua: 0x3a8a9c, raso: 0x84c0c0, areia: 0xe8dcc0, ceu: 0xfcf4e4, ceuAlto: 0x5a9cd8 }, sol: [60, 120, 85], luz: { geral: 2.2 },
    predios: { semente: 1031, n: 110, alto: 9, estilo: 'oriental', cores: [0xb83a2c, 0xd8d0c4, 0xa8a49c, 0xe8d8b8, 0xc8bcac] }, ruaArborizada: { passo: 14, especies: ['pinheiro', 'arbusto', 'momiji', 'arbusto'] }, mata: ['pinheiro', 'arbusto', 'bambu'], fundo: ['arbusto', 'pinheiro', 'momiji'], serra: { altos: [10, 18, 28], cores: [0x8a9c64, 0x84987c, 0x94a8a4], neve: [0, 0, 0] }, voam: { tipo: 'ave', n: 12 },
    item: { tipo: 'lanternaFesta', nome: 'lanterna', cores: [0xe0281e, 0xf8d030] }, especial: { tipo: 'mascaraOpera', nome: 'Máscara de ópera' }, caixa: { cores: [0xc8281c, 0xf0b828] }, carrinho: { tipo: 'venda', cores: [0xc8281c, 0xf0b828, 0x2a6a8a] },
    tesouro: { tipo: 'dragaozinho', nome: 'Dragão da sorte' },
    perguntas: [
      { p: 'De que cor são os telhados da Cidade Proibida?', o: ['Amarelos', 'Roxos', 'Cor-de-rosa'], c: 0, e: 'Amarelo era a cor do imperador.' },
      { p: 'Do que o monstro Nian tem medo, segundo a lenda?', o: ['De bolo', 'De vermelho e barulho', 'De gatinhos'], c: 1, e: 'Por isso há lanternas vermelhas e fogos no Ano-Novo!' },
      { p: 'Na ópera de Pequim, o rosto vermelho é de quem?', o: ['Do trapaceiro', 'Do cozinheiro', 'Do personagem leal'], c: 2, e: 'E o rosto branco avisa: cuidado, este é esperto demais!' },
    ],
    figurinhas: [
      { id: 'pq-lanterna', m: 'lanternaFesta', tipo: 'Costume', nome: 'Lanterna vermelha', t: 'Vermelho é a cor da alegria e da sorte. No Ano-Novo, as ruas ficam cheias delas.' },
      { id: 'pq-mascara', m: 'mascaraOpera', tipo: 'Arte', nome: 'Rosto de ópera', t: 'A pintura conta quem é o personagem: vermelho é leal, preto é honesto, branco é ardiloso.' },
      { id: 'pq-cidade', m: 'cidadeProibida', tipo: 'Monumento', nome: 'Cidade Proibida', t: 'Tem 980 prédios e abrigou 24 imperadores. Desde 1925 é museu, e todo mundo pode entrar!' },
      { id: 'pq-templo', m: 'temploCeu', tipo: 'Monumento', nome: 'Templo do Céu', t: 'O salão tem 38 metros de altura, todo de madeira e sem pregos. Quatro colunas são as estações do ano.' },
      { id: 'pq-nian', m: 'bichoNian', tipo: 'Lenda', nome: 'O monstro Nian', t: 'Na lenda, ele aparecia no fim do inverno. O povo descobriu que ele fugia de vermelho e de barulho.' },
      { id: 'pq-dragao', m: 'dragaozinho', tipo: 'Tesouro', nome: 'Dragão da sorte', tesouro: true, t: 'O dragão chinês é amigo: traz chuva, força e boa sorte. Na dança, ele segue uma pérola.' },
    ],
  },
];
