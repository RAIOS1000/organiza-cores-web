// Inglaterra: Londres e Stonehenge. Fontes em fatos-inglaterra-holanda.md.
const R = { regiao: 'inglaterra', voltas: 3 };
export default [
  {
    ...R, id: 'londres', numero: 71, dif: .72, nome: 'Londres', uf: 'GBR', estado: 'Capital da Inglaterra', rivais: 0.828, musica: 'marchaGuardas',
    cartao: [
      'Os romanos fundaram a cidade perto do ano 47 e deram a ela o nome de Londinium.',
      'O metrô daqui é o mais antigo do mundo. Começou a andar em 1863.',
      'Mais de 300 línguas são faladas nas ruas, e o português é uma delas.',
    ],
    dicaTesouro: 'Uma coroa cheia de pedras brilha na trilha de terra.',
    pista: { largura: 12.8, pontos: [[0, 140], [46, 140], [98, 139], [122, 110], [150, 72], [160, 53], [151, 10], [95, 6], [73, -33], [38, -51], [42, -164], [-85, -151], [-109, -132], [-98, -104], [-107, -56], [-143, -50], [-165, -37], [-170, -14], [-181, 29], [-168, 53], [-124, 56], [-52, 14], [-29, 51], [-110, 111], [-105, 140], [-46, 140]] },
    atalhos: [{ nome: 'Beco dos livreiros', largura: 9, piso: 'pedra', pontos: [[156, 16], [139, -49], [98, -117], [44, -162]] }, { nome: 'Trilha dos cervos', largura: 8, piso: 'terra', pontos: [[12, -170], [-27, -97], [-99, -28], [-178, 11]] }],
    aguas: [{ tipo: 'mar', ang: 180, dist: 164, onda: 2 }], praia: 4, urbano: .7, nRampas: 3, nPocas: 5,
    marcos: [{ tipo: 'torreRelogio', x: 6, z: 92 }, { tipo: 'ponteTorre', x: -60, z: 200, rot: 180, agua: 1 }, { tipo: 'rodaRio', x: 75, z: 200, rot: 180, agua: 1 }, { tipo: 'catedralDomo', x: 44, z: 22 }, { tipo: 'palacioGuardas', x: -150, z: -104 }, { tipo: 'ruaLondres', x: 160, z: 120 }, { tipo: 'carnavalLondres', x: 76, z: -76 }],
    paineis: ['LONDRES', 'RIO TÂMISA', 'OLHE PARA OS DOIS LADOS', 'ATLAS GT'], portico: { s: 0, cores: [0xd0202a, 0xffffff, 0xd0202a] }, cores: { zebraB: 0xd0202a, chao: 0x84b05a, chao2: 0x68984a, calcada: 0xd8d2c6, agua: 0x4a7a80, raso: 0x7aa09c, ceu: 0xe8eef2, ceuAlto: 0x6a9cc8 }, sol: [80, 130, 90],
    predios: { semente: 711, n: 140, alto: 16, estilo: 'torre', cores: [0xb4583c, 0xa84a34, 0xe8dcc4, 0xc87a50, 0xf0e8d8] }, ruaArborizada: { passo: 13, especies: ['mangueira', 'arbusto', 'alamo', 'arbusto'] }, mata: ['mangueira', 'alamo', 'arbusto'], fundo: ['mangueira', 'arbusto', 'capim'], serra: { altos: [8, 12, 16], cores: [0x769a60, 0x86a47a, 0x9aacac], neve: [0, 0, 0] }, voam: { tipo: 'ave', n: 14 },
    item: { tipo: 'peixeFrito', nome: 'peixe com batata', cores: [0xf8cc58, 0xe09a38] }, especial: { tipo: 'cabineVermelha', nome: 'Cabine telefônica' }, caixa: { cores: [0xd0202a, 0xffffff] }, carrinho: { tipo: 'venda', cores: [0xd0202a, 0xffffff, 0x1f3f8f] },
    tesouro: { tipo: 'coroa', nome: 'Coroa do reino' },
    perguntas: [
      { p: 'O que é, na verdade, o Big Ben?', o: ['Um guarda', 'O sino dentro da torre', 'Um ônibus'], c: 1, e: 'Big Ben é o apelido do sino de quase 14 toneladas. A torre se chama Elizabeth.' },
      { p: 'Por que a Ponte da Torre se abre no meio?', o: ['Para ventilar', 'Para os carros descansarem', 'Para os navios passarem'], c: 2, e: 'Ela abre umas mil vezes por ano, e o barco tem a preferência.' },
      { p: 'Por que as cabines telefônicas são vermelhas?', o: ['Para serem vistas de longe', 'Porque a tinta era de graça', 'Para combinar com tomate'], c: 0, e: 'Hoje muitas viraram minibiblioteca ou guardam aparelhos que salvam vidas.' },
    ],
    figurinhas: [
      { id: 'lo-peixe', m: 'peixeFrito', tipo: 'Comida', nome: 'Peixe com batata frita', t: 'O peixe frito chegou com famílias judias vindas da Espanha e de Portugal. Antigamente era embrulhado em jornal.' },
      { id: 'lo-cabine', m: 'cabineVermelha', tipo: 'Costume', nome: 'Cabine vermelha', t: 'Desenhada por Giles Gilbert Scott nos anos 1920. Milhares foram adotadas pelos bairros.' },
      { id: 'lo-torre', m: 'torreRelogio', tipo: 'Monumento', nome: 'Torre do Big Ben', t: 'Tem 96 metros e 334 degraus. Moedinhas em cima do pêndulo ajudam a acertar o relógio.' },
      { id: 'lo-ponte', m: 'ponteTorre', tipo: 'História', nome: 'Ponte da Torre', t: 'Ficou pronta em 1894. Cada metade que sobe pesa mais de mil toneladas.' },
      { id: 'lo-carnaval', m: 'carnavalLondres', tipo: 'Festa', nome: 'Carnaval de Notting Hill', t: 'Famílias do Caribe criaram a festa. Acontece em agosto e reúne cerca de 2 milhões de pessoas.' },
      { id: 'lo-coroa', m: 'coroa', tipo: 'Tesouro', nome: 'Coroa do reino', tesouro: true, t: 'As joias da coroa ficam guardadas na Torre de Londres, vigiadas dia e noite.' },
    ],
  },
  {
    ...R, id: 'stonehenge', numero: 72, dif: .73, nome: 'Stonehenge', uf: 'GBR', estado: 'Wiltshire, Inglaterra', rivais: 0.841, musica: 'auroraPedras',
    cartao: [
      'É um círculo de pedras gigantes que começou a ser feito há uns 5 mil anos.',
      'As maiores pesam cerca de 25 toneladas, o mesmo que quatro elefantes grandes.',
      'Ninguém sabe ao certo para que servia. É um dos grandes mistérios do mundo.',
    ],
    dicaTesouro: 'Um losango de ouro espera na trilha de terra.',
    pista: { largura: 12.6, pontos: [[-146, 0], [-146, -46], [-146, -91], [-129, -113], [-90, -114], [-44, -83], [-31, -26], [-20, -7], [23, 7], [109, -153], [153, -138], [182, -88], [172, 27], [186, 72], [174, 94], [122, 90], [108, 71], [79, 69], [18, 89], [-28, 106], [-41, 132], [-92, 154], [-113, 136], [-127, 110], [-145, 77], [-146, 46]] },
    atalhos: [{ nome: 'Caminho das pedras', largura: 9, piso: 'pedra', pontos: [[-102, -117], [-44, -147], [24, -142], [79, -100]] }, { nome: 'Trilha dos construtores', largura: 8, piso: 'terra', pontos: [[89, 68], [18, 49], [-71, 53], [-144, 81]] }],
    aguas: [], urbano: .12, nRampas: 4, nPocas: 4,
    marcos: [{ tipo: 'circuloPedras', x: -90, z: -30 }, { tipo: 'construtores', x: 16, z: -84 }, { tipo: 'aldeiaPedra', x: 84, z: -4 }, { tipo: 'cavaloGiz', x: 0, z: -260, rot: 0 }, { tipo: 'catedralFlecha', x: 124, z: 156 }, { tipo: 'festaSol', x: 24, z: 150 }, { tipo: 'casaCha', x: -186, z: 20 }],
    paineis: ['STONEHENGE', 'CINCO MIL ANOS', 'MISTÉRIO DE PEDRA', 'ATLAS GT'], portico: { s: 0, cores: [0x3a7a4a, 0xf4e8c8, 0x3a7a4a] }, cores: { zebraB: 0x3a7a4a, chao: 0x8cbc58, chao2: 0x70a448, calcada: 0xdcd6c4, ceu: 0xf4ece0, ceuAlto: 0x6aa0d0 }, sol: [80, 100, 100],
    predios: { semente: 722, n: 26, alto: 8, estilo: 'chale', cores: [0xf8f0dc, 0xe8dcc0, 0xd8ccb0, 0xf4e4c8] }, ruaArborizada: { passo: 18, especies: ['arbusto', 'mangueira', 'arbusto', 'alamo'] }, mata: ['mangueira', 'alamo', 'arbusto'], fundo: ['arbusto', 'capim', 'capim'], serra: { altos: [8, 13, 18], cores: [0x7cb058, 0x8cb870, 0xa0bc98], neve: [0, 0, 0] }, voam: { tipo: 'ave', n: 16 },
    item: { tipo: 'scone', nome: 'scone', cores: [0xfffaea, 0xd81e3e] }, especial: { tipo: 'machadoPedra', nome: 'Machado de pedra' }, caixa: { cores: [0x3a7a4a, 0xf4e8c8] }, carrinho: { tipo: 'venda', cores: [0x3a7a4a, 0xf4e8c8, 0xd81e3e] },
    tesouro: { tipo: 'losangoOuro', nome: 'Losango de ouro' },
    perguntas: [
      { p: 'Para onde o círculo de pedras aponta?', o: ['Para o nascer do sol no verão', 'Para a praia', 'Para Londres'], c: 0, e: 'No dia mais comprido do ano, o sol nasce alinhado com as pedras. No mais curto, ele se põe do outro lado.' },
      { p: 'De onde vieram as pedras menores?', o: ['Da Lua', 'De um rio vizinho', 'Do País de Gales, bem longe'], c: 2, e: 'Elas viajaram uns 240 quilômetros, sem caminhão nem guindaste.' },
      { p: 'O que é o cavalo branco no morro?', o: ['Um cavalo perdido', 'Um desenho gigante', 'Um monte de neve'], c: 1, e: 'O de Westbury tem 55 metros. O chão claro da região permite desenhar tirando a grama.' },
    ],
    figurinhas: [
      { id: 'st-scone', m: 'scone', tipo: 'Comida', nome: 'Scone com creme', t: 'Em Devon, o creme vai primeiro. Na Cornualha, primeiro vai a geleia. A discussão nunca acaba!' },
      { id: 'st-machado', m: 'machadoPedra', tipo: 'História', nome: 'Machado de pedra', t: 'Antes do metal, as ferramentas eram de pedra bem polida, amarrada num cabo de madeira.' },
      { id: 'st-circulo', m: 'circuloPedras', tipo: 'Monumento', nome: 'Círculo de pedras', t: 'Foi feito em etapas, durante mais de mil anos. É Patrimônio Mundial desde 1986.' },
      { id: 'st-aldeia', m: 'aldeiaPedra', tipo: 'História', nome: 'Aldeia de Durrington', t: 'A 3 quilômetros dali acharam casas da mesma época. Talvez os construtores morassem nelas.' },
      { id: 'st-flecha', m: 'catedralFlecha', tipo: 'Monumento', nome: 'Catedral de Salisbury', t: 'Tem a torre de igreja mais alta da Inglaterra, com 123 metros, e guarda uma Magna Carta de 1215.' },
      { id: 'st-losango', m: 'losangoOuro', tipo: 'Tesouro', nome: 'Losango de ouro', tesouro: true, t: 'Foi achado em 1808 num túmulo de quase 4 mil anos, a 1 quilômetro das pedras.' },
    ],
  },
];
