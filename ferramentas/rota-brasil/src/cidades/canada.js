// Canadá: Cataratas do Niágara e Quebec. Fontes em fatos-canada-cuba-panama.md.
const R = { regiao: 'canada', voltas: 3 };
export default [
  {
    ...R, id: 'niagara', numero: 87, dif: .77, nome: 'Cataratas do Niágara', uf: 'CAN', estado: 'Ontário, Canadá', rivais: 0.807, musica: 'valsaNevoa',
    cartao: [
      'São três quedas de água, na divisa do Canadá com os Estados Unidos.',
      'A maior tem forma de ferradura e 57 metros de altura.',
      'Ela anda! Todo ano a água come uns 30 centímetros de pedra.',
    ],
    dicaTesouro: 'Um construtor de dentes grandes descansa na trilha de terra.',
    pista: { largura: 12.6, pontos: [[144, 0], [144, 46], [142, 86], [91, 93], [50, 17], [9, 16], [-24, 59], [-27, 115], [-51, 131], [-136, 141], [-166, 118], [-171, 91], [-158, 64], [-102, 49], [-67, 17], [-57, -25], [-94, -53], [-114, -75], [-147, -89], [-139, -142], [-31, -152], [33, -99], [74, -130], [114, -129], [144, -64], [144, -46]] },
    atalhos: [{ nome: 'Avenida da névoa', largura: 9, piso: 'pedra', pontos: [[-171, 93], [-206, 26], [-200, -54], [-152, -117]] }, { nome: 'Trilha do castor', largura: 8, piso: 'terra', pontos: [[-100, -152], [-35, -101], [57, -65], [145, -60]] }],
    aguas: [{ tipo: 'mar', ang: 90, dist: 164, onda: 3 }], praia: 4, urbano: .35, nRampas: 4, nPocas: 3,
    marcos: [{ tipo: 'cataratasNiagara', x: 226, z: 0, rot: 90, agua: 1 }, { tipo: 'miranteNiagara', x: 142, z: 156 }, { tipo: 'usinaTesla', x: 44, z: 156 }, { tipo: 'barrilAnnie', x: -4, z: -36 }, { tipo: 'equilibrista', x: 92, z: -12 }, { tipo: 'casaLaura', x: -140, z: -12 }, { tipo: 'diqueCastor', x: 36, z: -180 }],
    paineis: ['NIÁGARA', 'NÉVOA À VISTA', 'CANADÁ', 'ATLAS GT'], portico: { s: 0, cores: [0xd8202a, 0xffffff, 0xd8202a] }, cores: { zebraB: 0xd8202a, chao: 0x8cb060, chao2: 0x74984c, calcada: 0xd4ccc0, agua: 0x2a94a8, raso: 0x7accd0, areia: 0xc8c0a8, ceu: 0xf0f6fa, ceuAlto: 0x4a94d4 }, sol: [-90, 115, 70],
    predios: { semente: 877, n: 70, alto: 12, estilo: 'chale', cores: [0xd8c8b0, 0xb87a5c, 0x8a9cac, 0xe8dcc8, 0x9a5a48] }, ruaArborizada: { passo: 15, especies: ['lenga', 'alamo', 'lenga', 'pinheiro'] }, mata: ['lenga', 'pinheiro', 'alamo'], fundo: ['pinheiro', 'lenga', 'arbusto'], serra: { altos: [10, 14, 18], cores: [0x7a9a6c, 0x94aa90, 0xa8bcc0], neve: [0, 0, 0] }, voam: { tipo: 'ave', n: 12 },
    item: { tipo: 'xaropeBordo', nome: 'xarope de bordo', cores: [0xc06a14, 0xd8202a] }, especial: { tipo: 'barquinhoNevoa', nome: 'Barquinho da névoa' }, caixa: { cores: [0xd8202a, 0xffffff] }, carrinho: { tipo: 'onibus', cores: [0xd8202a, 0xffffff, 0x1f5a9a] },
    tesouro: { tipo: 'castorzinho', nome: 'Castor construtor' },
    perguntas: [
      { p: 'Que forma tem a maior queda do Niágara?', o: ['Ferradura', 'Estrela', 'Triângulo'], c: 0, e: 'A água caindo desenhou uma curva na pedra, igual à ferradura de um cavalo.' },
      { p: 'De onde vem o xarope de bordo?', o: ['Do mar', 'De uma árvore', 'De uma vaca'], c: 1, e: 'É a seiva da árvore bordo, fervida. São de 20 a 50 litros de seiva para 1 litro de xarope!' },
      { p: 'O que o castor faz com galhos e barro?', o: ['Um chapéu', 'Um barco', 'Uma represa'], c: 2, e: 'A represa junta água e forma um lago calmo, onde ele monta a casa.' },
    ],
    figurinhas: [
      { id: 'ni-xarope', m: 'xaropeBordo', tipo: 'Comida', nome: 'Xarope de bordo', t: 'Os povos indígenas foram os primeiros a fazer. Hoje ele adoça panquecas no mundo todo.' },
      { id: 'ni-barco', m: 'barquinhoNevoa', tipo: 'Passeio', nome: 'Barquinho da névoa', t: 'Desde 1846, barcos levam visitantes bem perto das quedas. Todo mundo usa capa e sai molhado!' },
      { id: 'ni-queda', m: 'cataratasNiagara', tipo: 'Natureza', nome: 'As cataratas', t: 'Nasceram há uns 10 mil anos, quando o gelo gigante que cobria a região derreteu.' },
      { id: 'ni-corda', m: 'equilibrista', tipo: 'História', nome: 'O homem da corda', t: 'Em 1859, Blondin atravessou andando numa corda. Era um artista treinado: não é para imitar!' },
      { id: 'ni-laura', m: 'casaLaura', tipo: 'História', nome: 'Laura Secord', t: 'Uma heroína do Canadá, que andou 32 quilômetros para dar um aviso. Leia a história!' },
      { id: 'ni-castor', m: 'castorzinho', tipo: 'Tesouro', nome: 'Castor construtor', tesouro: true, t: 'Símbolo do Canadá, aparece até na moeda. Bate a cauda na água para avisar os amigos do perigo.' },
    ],
  },
  {
    ...R, id: 'quebec', numero: 88, dif: .78, nome: 'Quebec', uf: 'CAN', estado: 'Quebec, Canadá', rivais: 0.828, musica: 'gigaNeve', sal: 1,
    cartao: [
      'Aqui se fala francês! A cidade foi fundada por um francês, em 1608.',
      'O centro antigo ainda tem muralhas em volta, como nos contos.',
      'No inverno, a festa é na neve, com palácio de gelo e tudo.',
    ],
    dicaTesouro: 'Um amigo branco e redondo está na trilha, com frio nenhum.',
    pista: { largura: 12.6, pontos: [[0, 140], [46, 140], [117, 138], [128, 92], [124, 30], [109, 0], [105, -75], [71, -104], [16, -54], [-26, -72], [-54, -87], [-52, -140], [-82, -168], [-158, -139], [-173, -111], [-156, -85], [-120, -70], [-106, -48], [-83, -40], [-56, -6], [-72, 59], [-156, 50], [-166, 134], [-97, 137], [-64, 140], [-46, 140]] },
    atalhos: [{ nome: 'Rua das muralhas', largura: 9, piso: 'pedra', pontos: [[82, -103], [48, -152], [-10, -177], [-72, -166]] }, { nome: 'Trilha da neve', largura: 8, piso: 'terra', pontos: [[40, 140], [40, 72], [65, -7], [107, -66]] }],
    aguas: [{ tipo: 'mar', ang: 180, dist: 164, onda: 2 }], praia: 4, urbano: .7, nRampas: 4, nPocas: 0,
    marcos: [{ tipo: 'casteloFrontenac', x: -20, z: 84 }, { tipo: 'carnavalGelo', x: -4, z: 20 }, { tipo: 'portaMuralha', x: -140, z: -4 }, { tipo: 'bairroFunicular', x: 156, z: -100 }, { tipo: 'cabanaAcucar', x: -100, z: -108 }, { tipo: 'hoqueiLago', x: 4, z: -116 }, { tipo: 'navioChamplain', x: -24, z: 200, rot: 180, agua: 1 }],
    paineis: ['QUEBEC', 'CARNAVAL DE INVERNO', 'BONJOUR!', 'ATLAS GT'], portico: { s: 0, cores: [0x2f6fd0, 0xffffff, 0x2f6fd0] }, cores: { zebraB: 0x2f6fd0, chao: 0xeaf2f8, chao2: 0xdae8f2, mato: 0xd4e2ea, terra: 0xb8a898, calcada: 0xd8dce0, agua: 0x4a86a4, raso: 0xa8d0dc, areia: 0xf0f4f8, ceu: 0xf0f6fc, ceuAlto: 0x5a9ad8 }, sol: [85, 120, -70], luz: { geral: 2.2 },
    predios: { semente: 888, n: 110, alto: 12, estilo: 'chale', cores: [0xb8a894, 0xd8c8b0, 0xa86a54, 0xe8dcc8, 0x8a94a0] }, ruaArborizada: { passo: 17, especies: ['pinheiro', 'pinheiro', 'lenga', 'pinheiro'] }, mata: ['pinheiro', 'pinheiro', 'lenga'], fundo: ['pinheiro', 'pinheiro', 'arbusto'], serra: { altos: [16, 24, 32], cores: [0xc8d8e4, 0xd4e2ec, 0xe0ecf4], neve: [1, 1, 1] }, voam: { tipo: 'ave', n: 8 },
    item: { tipo: 'folhaBordo', nome: 'folha de bordo', cores: [0xe0402a, 0xf8b04a] }, especial: { tipo: 'treno', nome: 'Trenó de inverno' }, caixa: { cores: [0x2f6fd0, 0xffffff] }, carrinho: { tipo: 'venda', cores: [0x2f6fd0, 0xffffff, 0xd8302a] },
    tesouro: { tipo: 'bonecoNeve', nome: 'Boneco de neve' },
    perguntas: [
      { p: 'Que língua se fala em Quebec?', o: ['Francês', 'Japonês', 'Latim'], c: 0, e: 'Foi fundada por franceses. Para dizer bom dia, é só falar bonjour!' },
      { p: 'De que é feito o palácio do Carnaval de Inverno?', o: ['De açúcar', 'De gelo', 'De palha'], c: 1, e: 'Todo ano ele é construído de novo, porque na primavera derrete.' },
      { p: 'Como se sobe da rua de baixo até o castelo?', o: ['De submarino', 'De foguete', 'De funicular'], c: 2, e: 'O funicular é um bondinho que sobe a ladeira puxado por cabos.' },
    ],
    figurinhas: [
      { id: 'qu-folha', m: 'folhaBordo', tipo: 'Natureza', nome: 'Folha de bordo', t: 'Está na bandeira do Canadá. No outono, as árvores ficam amarelas, laranja e vermelhas.' },
      { id: 'qu-treno', m: 'treno', tipo: 'Costume', nome: 'Trenó de inverno', t: 'Com neve por todo lado, descer o morro de trenó vira brincadeira de criança e de avó.' },
      { id: 'qu-castelo', m: 'casteloFrontenac', tipo: 'Monumento', nome: 'Château Frontenac', t: 'Parece castelo, mas é hotel! Abriu em 1893, para quem viajava de trem. Tem 610 quartos.' },
      { id: 'qu-navio', m: 'navioChamplain', tipo: 'História', nome: 'O navio de Champlain', t: 'Samuel de Champlain cruzou o oceano mais de 20 vezes, sem perder nenhum navio.' },
      { id: 'qu-festa', m: 'carnavalGelo', tipo: 'Festa', nome: 'Carnaval de Inverno', t: 'Tem palácio de gelo e corrida de canoa entre blocos congelados do rio.' },
      { id: 'qu-boneco', m: 'bonecoNeve', tipo: 'Tesouro', nome: 'Boneco de neve', tesouro: true, t: 'Com cachecol e gorro, ele é o convidado de honra de todo inverno por aqui.' },
    ],
  },
];
