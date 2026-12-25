// Marrocos: Marrakech e Chefchaouen. Fontes em fatos-egito-marrocos.md.
const R = { regiao: 'marrocos', voltas: 3 };
export default [
  {
    ...R, id: 'marrakech', numero: 93, dif: .77, nome: 'Marrakech', uf: 'MAR', estado: 'Marrocos', rivais: 0.965, musica: 'pracaTambor',
    cartao: [
      'É a Cidade Vermelha: muralhas e casas têm a cor da terra.',
      'Na praça principal ainda trabalham contadores de histórias.',
      'Daqui se veem montanhas com neve, pertinho do deserto!',
    ],
    dicaTesouro: 'Algo prateado e quente, que serve do alto, está na trilha.',
    pista: { largura: 12.6, pontos: [[-140, 0], [-140, -46], [-140, -94], [-138, -116], [-128, -144], [-108, -159], [-83, -162], [-59, -157], [-36, -115], [1, -100], [30, -107], [39, -122], [52, -147], [84, -160], [147, -98], [170, -43], [110, 32], [131, 108], [80, 125], [18, 79], [-18, 20], [-65, 30], [-83, 140], [-137, 139], [-140, 90], [-140, 46]] },
    atalhos: [{ nome: 'Rua do mercado', largura: 9, piso: 'pedra', pontos: [[-107, -159], [-44, -97], [49, -77], [137, -111]] }, { nome: 'Trilha do palmeiral', largura: 8, piso: 'terra', pontos: [[72, 122], [26, 164], [-39, 176], [-100, 150]] }],
    aguas: [], praia: 4, urbano: .75, nRampas: 4, nPocas: 0,
    marcos: [{ tipo: 'torreKoutoubia', x: 48, z: -20 }, { tipo: 'pracaJemaa', x: -4, z: -180 }, { tipo: 'portaVermelha', x: -68, z: -32 }, { tipo: 'mercadoSouk', x: -20, z: 116 }, { tipo: 'jardimAzul', x: 116, z: -52 }, { tipo: 'pavilhaoMenara', x: 156, z: -180 }, { tipo: 'patioCha', x: 68, z: 36 }],
    paineis: ['MARRAKECH', 'CIDADE VERMELHA', 'MARROCOS', 'ATLAS GT'], portico: { s: 0, cores: [0xc83a2a, 0x2a8a5a, 0xc83a2a] }, cores: { zebraB: 0xc83a2a, chao: 0xd8a880, chao2: 0xc8946c, mato: 0xb8a060, terra: 0xb07850, calcada: 0xe8c8a4, areia: 0xf0dcb8, ceu: 0xfaf0e6, ceuAlto: 0x4a9cdc }, sol: [-85, 120, 75], luz: { geral: 2.2 },
    predios: { semente: 937, n: 120, alto: 10, estilo: 'cubo', cores: [0xc87850, 0xd88a60, 0xb86844, 0xe09c74, 0xcc7c5c] }, ruaArborizada: { passo: 15, especies: ['palmeira', 'oliveira', 'palmeira', 'arbusto'] }, mata: ['oliveira', 'palmeira', 'arbusto'], fundo: ['palmeira', 'oliveira', 'capim'], serra: { altos: [22, 54, 88], cores: [0xa88878, 0x9a8a8c, 0x98949c], neve: [0, .55, .4] }, voam: { tipo: 'ave', n: 12 },
    item: { tipo: 'lanternaMarroquina', nome: 'lanterna colorida', cores: [0xf0a020, 0xc83a2a] }, especial: { tipo: 'tajine', nome: 'Panela tajine' }, caixa: { cores: [0xc83a2a, 0xf0c040] }, carrinho: { tipo: 'venda', cores: [0xf08a1a, 0xffffff, 0xc83a2a] },
    tesouro: { tipo: 'buleCha', nome: 'Bule do chá de hortelã' },
    perguntas: [
      { p: 'Por que Marrakech é chamada de Cidade Vermelha?', o: ['Pela cor dos muros', 'Pelos tomates', 'Pelos carros'], c: 0, e: 'As muralhas foram feitas com a terra da região, que é avermelhada.' },
      { p: 'Para que serve a tampa em cone da tajine?', o: ['Para tocar música', 'Para devolver o vapor', 'Para usar na cabeça'], c: 1, e: 'O vapor sobe, vira gotinhas e cai de volta. A comida cozinha com pouca água.' },
      { p: 'Como se serve o chá no Marrocos?', o: ['Com canudo', 'Gelado, no prato', 'Do alto'], c: 2, e: 'O bule fica bem no alto, e o chá cai no copo fazendo espuma.' },
    ],
    figurinhas: [
      { id: 'mk-lanterna', m: 'lanternaMarroquina', tipo: 'Arte', nome: 'Lanterna colorida', t: 'Feita à mão, com metal e vidro. Acesa, espalha desenhos de luz pela parede.' },
      { id: 'mk-tajine', m: 'tajine', tipo: 'Comida', nome: 'Tajine', t: 'É o nome da panela de barro e também da comida que cozinha nela, bem devagar.' },
      { id: 'mk-torre', m: 'torreKoutoubia', tipo: 'Monumento', nome: 'Torre Koutoubia', t: 'O minarete da mesquita tem 77 metros e aparece de longe, por cima das palmeiras.' },
      { id: 'mk-praca', m: 'pracaJemaa', tipo: 'Costume', nome: 'A grande praça', t: 'De dia, músicos e vendedores de água. De noite, barracas de comida cheias de fumaça.' },
      { id: 'mk-jardim', m: 'jardimAzul', tipo: 'Arte', nome: 'O jardim azul', t: 'Um pintor cuidou dele por quase 40 anos. O azul forte lembra os azulejos marroquinos.' },
      { id: 'mk-bule', m: 'buleCha', tipo: 'Tesouro', nome: 'Bule do chá de hortelã', tesouro: true, t: 'Chá verde, hortelã fresca e bastante açúcar. Oferecer um copo é dizer: seja bem-vindo!' },
    ],
  },
  {
    ...R, id: 'chefchaouen', numero: 94, dif: .78, nome: 'Chefchaouen', uf: 'MAR', estado: 'Montanhas do Rif, Marrocos', rivais: 0.807, musica: 'ruaAzul',
    cartao: [
      'É a Cidade Azul! Paredes, portas e até escadas são pintadas.',
      'O nome quer dizer: olhe os chifres. São os dois picos da serra.',
      'Nasceu em 1471, como uma pequena fortaleza na montanha.',
    ],
    dicaTesouro: 'Um amigo peludo e quase sem rabo está na trilha da serra.',
    pista: { largura: 12.6, pontos: [[0, -130], [46, -130], [77, -129], [113, -86], [79, -21], [93, 8], [123, 10], [171, 61], [150, 136], [134, 149], [74, 155], [61, 83], [39, 71], [26, 70], [4, 80], [-18, 103], [-74, 95], [-105, 125], [-147, 136], [-156, 104], [-46, 5], [-54, -47], [-93, -64], [-117, -96], [-108, -130], [-46, -130]] },
    atalhos: [{ nome: 'Ladeira azul', largura: 9, piso: 'pedra', pontos: [[-163, 116], [-194, 37], [-179, -52], [-117, -118]] }, { nome: 'Trilha dos cedros', largura: 8, piso: 'terra', pontos: [[88, 159], [15, 197], [-72, 190], [-141, 137]] }],
    aguas: [], praia: 4, urbano: .7, nRampas: 4, nPocas: 2,
    marcos: [{ tipo: 'picosChifres', x: 0, z: -272, rot: 0 }, { tipo: 'escadariaAzul', x: 20, z: -58 }, { tipo: 'fortalezaRif', x: 20, z: 4 }, { tipo: 'mesquitaMirante', x: -124, z: -12 }, { tipo: 'nascenteRas', x: 156, z: -44 }, { tipo: 'tecelaoMantas', x: 20, z: 140 }, { tipo: 'macacosRif', x: -188, z: -140 }],
    paineis: ['CHEFCHAOUEN', 'CIDADE AZUL', 'MARROCOS', 'ATLAS GT'], portico: { s: 0, cores: [0x3a78d8, 0xffffff, 0x3a78d8] }, cores: { zebraB: 0x3a78d8, chao: 0x8cb060, chao2: 0x749850, mato: 0x7ca054, terra: 0xa87c54, calcada: 0xb8d4f0, areia: 0xe8dcc0, ceu: 0xf0f6fc, ceuAlto: 0x4a96dc }, sol: [-75, 120, 80], luz: { geral: 2.2 },
    predios: { semente: 947, n: 120, alto: 10, estilo: 'cubo', cores: [0x7ab4ee, 0x5a98e4, 0xffffff, 0xa8d0f4, 0x3a78d0] }, ruaArborizada: { passo: 16, especies: ['oliveira', 'cipreste', 'oliveira', 'arbusto'] }, mata: ['pinheiro', 'oliveira', 'cipreste'], fundo: ['pinheiro', 'oliveira', 'arbusto'], serra: { altos: [26, 36, 46], cores: [0x7a9470, 0x94a48c, 0xacb8a8], neve: [0, 0, 0] }, voam: { tipo: 'ave', n: 12 },
    item: { tipo: 'vasoAzul', nome: 'vaso de flores', cores: [0x3a78d8, 0xf0508a] }, especial: { tipo: 'portaAzul', nome: 'Porta azul' }, caixa: { cores: [0x3a78d8, 0xffffff] }, carrinho: { tipo: 'venda', cores: [0x3a78d8, 0xffffff, 0xf0a030] },
    tesouro: { tipo: 'macaquinho', nome: 'Macaco-de-gibraltar' },
    perguntas: [
      { p: 'O que os dois picos da serra parecem?', o: ['Chifres', 'Sapatos', 'Balões'], c: 0, e: 'Por isso o nome da cidade quer dizer: olhe os chifres!' },
      { p: 'Por que a cidade é azul?', o: ['Por causa de uma lei do rei', 'Ninguém sabe ao certo', 'Porque choveu tinta'], c: 1, e: 'Uns dizem que é para lembrar o céu. Outros, para espantar mosquitos!' },
      { p: 'O que o macaco-de-gibraltar quase não tem?', o: ['Orelha', 'Pelo', 'Rabo'], c: 2, e: 'O rabo dele é só um toquinho. Ele vive nas montanhas do Marrocos.' },
    ],
    figurinhas: [
      { id: 'ch-vaso', m: 'vasoAzul', tipo: 'Costume', nome: 'Vaso de flores', t: 'Nas escadarias azuis, vasos coloridos enfeitam os degraus. Rende foto linda!' },
      { id: 'ch-porta', m: 'portaAzul', tipo: 'Arte', nome: 'Porta azul', t: 'Cada porta tem seu tom de azul, e a tinta é renovada de tempos em tempos.' },
      { id: 'ch-kasbah', m: 'fortalezaRif', tipo: 'História', nome: 'A kasbah', t: 'A fortaleza do começo da cidade. Tem dez torres e hoje guarda um museu e um jardim.' },
      { id: 'ch-tear', m: 'tecelaoMantas', tipo: 'Arte', nome: 'Tecelões do Rif', t: 'Mantas e tapetes de lã são tecidos à mão, fio por fio, em teares de madeira.' },
      { id: 'ch-nascente', m: 'nascenteRas', tipo: 'Natureza', nome: 'Nascente Ras al-Ma', t: 'O nome quer dizer cabeça da água. A água gelada da serra já moveu moinhos.' },
      { id: 'ch-macaco', m: 'macaquinho', tipo: 'Tesouro', nome: 'Macaco-de-gibraltar', tesouro: true, t: 'Os machos adoram cuidar dos filhotes. A espécie está ameaçada: nada de dar comida a ela!' },
    ],
  },
];
