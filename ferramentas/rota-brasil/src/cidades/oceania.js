// Austrália e Nova Zelândia: Sydney e Rotorua. Fontes em fatos-asia-oceania.md.
const R = { regiao: 'oceania', voltas: 3 };
export default [
  {
    ...R, id: 'sydney', numero: 108, dif: 0.82, nome: 'Sydney', uf: 'AUS', estado: 'Austrália', rivais: 0.814, musica: 'baiaVelas',
    cartao: [
      'Bem-vindo à Oceania! Aqui, dezembro é verão, como no Brasil.',
      'O teatro mais famoso da cidade parece um barco a vela.',
      'Dá para subir a pé no arco da ponte!',
    ],
    dicaTesouro: 'Um bicho com bico, que põe ovo e mama, está na trilha.',
    pista: { largura: 12.6, pontos: [[0, -138], [-46, -138], [-82, -138], [-138, -138], [-162, -103], [-150, -43], [-144, -28], [-118, 1], [-139, 80], [-101, 111], [-75, 119], [-34, 90], [-45, 36], [-49, -72], [-3, -74], [30, -39], [1, 13], [37, 57], [58, 102], [116, 87], [123, 47], [128, 32], [144, -18], [130, -106], [103, -138], [46, -138]] },
    atalhos: [{ nome: 'Avenida da baía', largura: 9, piso: 'pedra', pontos: [[123, 53], [99, -5], [70, -77], [45, -138]] }, { nome: 'Trilha dos eucaliptos', largura: 8, piso: 'terra', pontos: [[-64, -138], [-66, -86], [-87, -27], [-121, 17]] }],
    aguas: [{ tipo: 'mar', ang: 0, dist: 162, onda: 1.2 }], praia: 6, urbano: 0.75, nRampas: 5, nPocas: 2,
    marcos: [{ tipo: 'operaConchas', x: -70, z: -225, rot: 0, agua: 1 }, { tipo: 'ponteCabide', x: 72, z: -268, rot: 0, agua: 1 }, { tipo: 'cangurusCampo', x: 156, z: 156, rot: 135 }, { tipo: 'coalasEucalipto', x: -20, z: 156, rot: 180 }, { tipo: 'praiaSurfe', x: -154, z: 2, rot: -147 }, { tipo: 'recifeCoral', x: 38, z: -70, rot: 50 }, { tipo: 'rochaSerpente', x: -184, z: 156, rot: 225 }],
    paineis: ['SYDNEY', 'BEM-VINDO À OCEANIA', 'AUSTRÁLIA', 'ATLAS GT'], portico: { s: 0, cores: [0x1a4a9a, 0xffffff, 0xf0b830] }, cores: { zebraB: 0x1a5ab0, chao: 0x98b460, chao2: 0xc0b070, mato: 0x80a050, terra: 0xc07848, calcada: 0xe4dccc, agua: 0x1878b0, raso: 0x58c0d0, areia: 0xf6e6b8, ceu: 0xf2f9fd, ceuAlto: 0x3a94e4 }, sol: [60, 120, 90], luz: { geral: 2.2 },
    predios: { semente: 1081, n: 120, alto: 26, estilo: 'torre', cores: [0xe8ecf0, 0xc4d4e0, 0xe8d8c4, 0xb0c4d0, 0xd8b8a0] }, ruaArborizada: { passo: 13, especies: ['eucalipto', 'jacaranda', 'eucalipto', 'arbusto'] }, mata: ['eucalipto', 'arbusto', 'eucalipto', 'capim'], fundo: ['eucalipto', 'arbusto'], serra: { altos: [8, 13, 20], cores: [0x7c9c68, 0x7894a0, 0x90a8bc], neve: [0, 0, 0] }, voam: { tipo: 'ave', n: 12 },
    item: { tipo: 'bumerangue', nome: 'bumerangue', cores: [0xa85a2c, 0xf0b030] }, especial: { tipo: 'canguruBolsa', nome: 'Canguru com filhote' }, caixa: { cores: [0x1a4a9a, 0xf0b830] }, carrinho: { tipo: 'buggy', cores: [0xf0b830, 0x1a4a9a, 0xffffff] },
    tesouro: { tipo: 'ornitorrinco', nome: 'Ornitorrinco' },
    perguntas: [
      { p: 'Onde o filhote do canguru cresce?', o: ['Na bolsa da mãe', 'Num ninho', 'Debaixo da água'], c: 0, e: 'Ele nasce do tamanho de um feijão e fica uns nove meses lá.' },
      { p: 'Quantas horas por dia o coala pode dormir?', o: ['Duas', 'Até vinte', 'Nenhuma'], c: 1, e: 'Folha de eucalipto dá pouca energia, então ele descansa bastante.' },
      { p: 'O que é a Grande Barreira?', o: ['Um muro de pedra', 'Uma ponte', 'Um recife de corais enorme'], c: 2, e: 'São mais de 2.300 quilômetros de corais. Dá para ver do espaço!' },
    ],
    figurinhas: [
      { id: 'sy-bumerangue', m: 'bumerangue', tipo: 'História', nome: 'Bumerangue', t: 'O mais antigo já achado na Austrália tem uns 12 mil anos. Também serve para fazer música!' },
      { id: 'sy-canguru', m: 'canguruBolsa', tipo: 'Animal', nome: 'Canguru', t: 'Chega a uns 70 quilômetros por hora, aos pulos. A cauda funciona como mais uma perna.' },
      { id: 'sy-opera', m: 'operaConchas', tipo: 'Monumento', nome: 'Ópera de Sydney', t: 'O telhado tem mais de 1 milhão de azulejos. A obra levou 14 anos.' },
      { id: 'sy-ponte', m: 'ponteCabide', tipo: 'Monumento', nome: 'Ponte da baía', t: 'O apelido dela é Cabide! No calor, o ferro cresce e o arco sobe até 18 centímetros.' },
      { id: 'sy-serpente', m: 'rochaSerpente', tipo: 'Lenda', nome: 'Serpente Arco-Íris', t: 'Para povos aborígenes, ela criou montanhas e vales ao passar, e mora nos poços de água.' },
      { id: 'sy-ornito', m: 'ornitorrinco', tipo: 'Tesouro', nome: 'Ornitorrinco', tesouro: true, t: 'Quando os cientistas viram o primeiro, em 1799, acharam que era uma brincadeira costurada!' },
    ],
  },
  {
    ...R, id: 'rotorua', numero: 109, dif: 0.84, nome: 'Rotorua', uf: 'NZL', estado: 'Nova Zelândia', rivais: 0.91, musica: 'terraFerve',
    cartao: [
      'Aqui a terra ferve: há lama borbulhando e água que pula do chão!',
      'Tem cheiro de ovo, por causa do enxofre. Você se acostuma!',
      'É a última cidade do Atlas GT. Que viagem, piloto!',
    ],
    dicaTesouro: 'O anzol que pescou uma ilha inteira está na trilha.',
    pista: { largura: 12.6, pontos: [[-144, 0], [-144, 46], [-143, 101], [-105, 136], [-73, 138], [-33, 139], [7, 135], [37, 140], [112, 109], [65, 27], [-2, -36], [6, -68], [53, -79], [91, -60], [138, -36], [157, -42], [166, -61], [180, -95], [152, -148], [97, -151], [47, -148], [-10, -131], [-32, -134], [-103, -159], [-143, -111], [-144, -46]] },
    atalhos: [{ nome: 'Estrada do lago', largura: 9, piso: 'pedra', pontos: [[83, -151], [24, -101], [-62, -64], [-144, -57]] }, { nome: 'Trilha das samambaias', largura: 8, piso: 'terra', pontos: [[-144, 40], [-73, 66], [16, 98], [91, 126]] }],
    aguas: [{ tipo: 'mar', ang: 270, dist: 164, onda: .7 }], praia: 4, urbano: 0.25, nRampas: 5, nPocas: 2,
    marcos: [{ tipo: 'geiserGigante', x: -106, z: -184, rot: -11 }, { tipo: 'mauiPesca', x: -226, z: -30, rot: 270, agua: 1 }, { tipo: 'casaReuniao', x: -10, z: 164, rot: 172 }, { tipo: 'grupoHaka', x: -28, z: -184, rot: 0 }, { tipo: 'kiwisMata', x: -92, z: -28, rot: 0 }, { tipo: 'fornoTerra', x: -94, z: 164, rot: -177 }, { tipo: 'colinaOvelhas', x: 156, z: 156, rot: 135 }],
    paineis: ['ROTORUA', 'ÚLTIMA PARADA DO MUNDO', 'NOVA ZELÂNDIA', 'ATLAS GT'], portico: { s: 0, cores: [0x18181c, 0xffffff, 0xa83024] }, cores: { zebraB: 0xa83024, chao: 0x74b050, chao2: 0x90bc5c, mato: 0x5a9c40, terra: 0x94704c, calcada: 0xdcd8c8, agua: 0x2a88a0, raso: 0x80d0cc, areia: 0xd8d0b4, ceu: 0xf4f9fa, ceuAlto: 0x4498dc }, sol: [-90, 120, 60], luz: { geral: 2.2 },
    predios: { semente: 1091, n: 46, alto: 7, estilo: 'chale', cores: [0xf4ecdc, 0xb84a34, 0xe0d0b0, 0x9cb0a4, 0xd8b890] }, ruaArborizada: { passo: 13, especies: ['samambaia', 'arbusto', 'samambaia', 'pinheiro'] }, mata: ['samambaia', 'pinheiro', 'arbusto', 'samambaia'], fundo: ['samambaia', 'pinheiro', 'arbusto'], serra: { altos: [12, 20, 30], cores: [0x5e9c4c, 0x6a9870, 0x88a8a4], neve: [0, 0, 0] }, voam: { tipo: 'ave', n: 12 },
    item: { tipo: 'folhaPrata', nome: 'folha de samambaia', cores: [0xe4ece8, 0x3f7a3c] }, especial: { tipo: 'kiwiAve', nome: 'Kiwi, a ave' }, caixa: { cores: [0xa83024, 0xffffff] }, carrinho: { tipo: 'onibus', cores: [0xa83024, 0xffffff, 0x18181c] },
    tesouro: { tipo: 'anzolMaui', nome: 'Anzol de Māui' },
    perguntas: [
      { p: 'O que é um gêiser?', o: ['Água quente que jorra do chão', 'Um tipo de pão', 'Um vento gelado'], c: 0, e: 'O Pōhutu chega a 30 metros, até 20 vezes por dia.' },
      { p: 'Quem choca o ovo do kiwi, quase sempre?', o: ['O vizinho', 'O pai', 'Ninguém'], c: 1, e: 'A mãe põe um ovo gigante. Depois, é a vez do pai!' },
      { p: 'Para que serve a haka?', o: ['Só para dormir', 'Só para pescar', 'Para receber, festejar e se despedir'], c: 2, e: 'Homens e mulheres dançam, batendo os pés e cantando forte.' },
    ],
    figurinhas: [
      { id: 'ro-folha', m: 'folhaPrata', tipo: 'Natureza', nome: 'Samambaia prateada', t: 'A folha é prateada por baixo. Virada no chão, marcava o caminho à noite. É símbolo do país.' },
      { id: 'ro-kiwi', m: 'kiwiAve', tipo: 'Animal', nome: 'Kiwi', t: 'Não voa, tem o tamanho de uma galinha e as narinas ficam na ponta do bico!' },
      { id: 'ro-geiser', m: 'geiserGigante', tipo: 'Natureza', nome: 'Gêiser Pōhutu', t: 'Joga água quente a até 30 metros de altura. Quem esquenta a água é o calor de dentro da Terra.' },
      { id: 'ro-haka', m: 'grupoHaka', tipo: 'Costume', nome: 'Haka', t: 'Dança do povo māori, com pés batendo e olhos bem abertos. Também abre os jogos de rúgbi.' },
      { id: 'ro-hangi', m: 'fornoTerra', tipo: 'Comida', nome: 'Hāngi', t: 'Comida que cozinha debaixo da terra por horas, em cima de pedras quentes.' },
      { id: 'ro-anzol', m: 'anzolMaui', tipo: 'Tesouro', nome: 'Anzol de Māui', tesouro: true, t: 'Na lenda, o herói Māui pescou um peixe gigante, que virou a Ilha Norte da Nova Zelândia.' },
    ],
  },
];
