// Alemanha: Berlim e Neuschwanstein. Fontes em fatos-alemanha-grecia.md.
const R = { regiao: 'alemanha', voltas: 3 };
export default [
  {
    ...R, id: 'berlim', numero: 75, dif: .74, nome: 'Berlim', uf: 'DEU', estado: 'Capital da Alemanha', rivais: 0.993, musica: 'marchaUrso',
    cartao: [
      'Um muro dividiu a cidade por 28 anos. Ele caiu em 1989, e hoje pedaços viraram pintura.',
      'São cerca de 1.100 pontes, mais do que em Veneza.',
      'A torre de TV tem 368 metros. É a construção mais alta do país.',
    ],
    dicaTesouro: 'Uma rainha do Egito sorri na trilha de terra.',
    pista: { largura: 12.8, pontos: [[-146, 0], [-146, -46], [-146, -62], [-144, -73], [-134, -128], [-115, -146], [-58, -145], [-42, -110], [-21, -101], [14, -110], [49, -97], [90, -131], [136, -114], [142, -74], [158, -31], [124, -4], [35, -25], [13, 49], [126, 96], [122, 150], [13, 129], [-51, 143], [-111, 124], [-125, 113], [-146, 100], [-146, 46]] },
    atalhos: [{ nome: 'Passagem do portão', largura: 9, piso: 'pedra', pontos: [[-88, -149], [-35, -78], [54, -43], [146, -64]] }, { nome: 'Trilha do parque', largura: 8, piso: 'terra', pontos: [[114, 151], [46, 96], [-53, 57], [-146, 51]] }],
    aguas: [], urbano: .7, nRampas: 3, nPocas: 4,
    marcos: [{ tipo: 'portaoBerlim', x: -56, z: -12 }, { tipo: 'torreTV', x: -96, z: -62 }, { tipo: 'cupulaVidro', x: 158, z: 46 }, { tipo: 'catedralBerlim', x: -52, z: 100 }, { tipo: 'ilhaMuseus', x: 40, z: -146 }, { tipo: 'muroColorido', x: -186, z: 36 }, { tipo: 'semaforos', x: 78, z: 28 }],
    paineis: ['BERLIM', 'PORTÃO DE BRANDEMBURGO', 'CIDADE SEM MURO', 'ATLAS GT'], portico: { s: 0, cores: [0x1c1c20, 0xd8202a, 0xf8c820] }, cores: { zebraB: 0x1c1c20, chao: 0x84b05c, chao2: 0x6c9a4c, calcada: 0xccc6ba, ceu: 0xe6eef4, ceuAlto: 0x5c96cc }, sol: [90, 125, -60],
    predios: { semente: 751, n: 150, alto: 15, estilo: 'torre', cores: [0xe4d8bc, 0xc8b490, 0xd8a878, 0xb8c0c4, 0xe8c8a0] }, ruaArborizada: { passo: 13, especies: ['mangueira', 'arbusto', 'alamo', 'arbusto'] }, mata: ['mangueira', 'alamo', 'arbusto'], fundo: ['arbusto', 'mangueira', 'capim'], serra: { altos: [5, 8, 12], cores: [0x789c64, 0x88a878, 0x9cb0a8], neve: [0, 0, 0] }, voam: { tipo: 'ave', n: 12 },
    item: { tipo: 'salsichaCurry', nome: 'salsicha ao curry', cores: [0xc8642c, 0xe0a030] }, especial: { tipo: 'bonecoVerde', nome: 'Bonequinho verde' }, caixa: { cores: [0xd8202a, 0xf8c820] }, carrinho: { tipo: 'bicicleta', cores: [0xd8202a, 0x1c1c20, 0xf8c820] },
    tesouro: { tipo: 'rainhaEgito', nome: 'Busto da rainha' },
    perguntas: [
      { p: 'O que muita gente fez com um pedaço do antigo muro?', o: ['Uma pista de gelo', 'Pinturas gigantes', 'Uma piscina'], c: 1, e: 'Em 1990, 118 artistas de 21 países pintaram 1,3 quilômetro de muro.' },
      { p: 'O que usa o bonequinho dos semáforos do lado leste?', o: ['Um chapéu', 'Um guarda-chuva', 'Patins'], c: 0, e: 'Quiseram trocá-lo por outro nos anos 1990. O povo gostava tanto dele que fez campanha e ganhou.' },
      { p: 'O que há no alto do Portão de Brandemburgo?', o: ['Um urso dançando', 'Um relógio', 'Uma carruagem com quatro cavalos'], c: 2, e: 'Quem guia os cavalos é a deusa da vitória.' },
    ],
    figurinhas: [
      { id: 'be-salsicha', m: 'salsichaCurry', tipo: 'Comida', nome: 'Salsicha ao curry', t: 'O molho foi inventado por Herta Heuwer em 1949. Só em Berlim, comem cerca de 70 milhões de porções por ano.' },
      { id: 'be-boneco', m: 'bonecoVerde', tipo: 'Costume', nome: 'Bonequinho verde', t: 'Nasceu em 1961, desenhado por Karl Peglau para ser simpático e fazer todo mundo respeitar o sinal.' },
      { id: 'be-portao', m: 'portaoBerlim', tipo: 'Monumento', nome: 'Portão de Brandemburgo', t: 'Foi feito entre 1788 e 1791, com 12 colunas, imitando a entrada da Acrópole de Atenas.' },
      { id: 'be-muro', m: 'muroColorido', tipo: 'História', nome: 'Muro pintado', t: 'O muro separava famílias e amigos. Caiu em 1989, e a cidade fez a maior festa.' },
      { id: 'be-cupula', m: 'cupulaVidro', tipo: 'Monumento', nome: 'Cúpula de vidro', t: 'Fica em cima do parlamento. O povo passeia lá no alto e vê, embaixo, os deputados trabalhando.' },
      { id: 'be-rainha', m: 'rainhaEgito', tipo: 'Tesouro', nome: 'Busto da rainha', tesouro: true, t: 'Homenagem a Nefertiti. O busto dela, com mais de 3 mil anos, foi achado no Egito em 1912 e está em Berlim.' },
    ],
  },
  {
    ...R, id: 'neuschwanstein', numero: 76, dif: .75, nome: 'Neuschwanstein', uf: 'DEU', estado: 'Baviera', rivais: 0.807, musica: 'dancaMontanhesa',
    cartao: [
      'Parece castelo de conto de fadas, mas é de verdade. O rei Luís Segundo começou a obra em 1869.',
      'O nome quer dizer nova pedra do cisne, o bicho preferido do rei.',
      'O castelo inspirou desenhos animados e parques de diversões no mundo todo.',
    ],
    dicaTesouro: 'Um cisne de porcelana nada na trilha de terra.',
    pista: { largura: 12.2, pontos: [[0, -138], [-46, -138], [-143, -137], [-155, -112], [-121, -79], [-52, -94], [-13, -95], [11, -53], [-46, 4], [-165, -43], [-186, -3], [-145, 50], [-108, 75], [-60, 65], [-33, 86], [31, 84], [72, 85], [91, 69], [117, 36], [115, 14], [131, -33], [112, -60], [127, -107], [113, -128], [63, -138], [46, -138]] },
    atalhos: [{ nome: 'Ponte do rei', largura: 9, piso: 'pedra', pontos: [[-92, 73], [-35, 24], [48, -13], [129, -21]] }, { nome: 'Trilha da floresta', largura: 8, piso: 'terra', pontos: [[6, -42], [-46, -59], [-113, -60], [-169, -43]] }],
    aguas: [{ tipo: 'mar', ang: 0, dist: 162, onda: 5 }], praia: 4, urbano: .2, nRampas: 4, nPocas: 4,
    marcos: [{ tipo: 'casteloCisne', x: 0, z: -238, rot: 0, agua: 1 }, { tipo: 'lagoCisnes', x: -100, z: -186, rot: 0, agua: 1 }, { tipo: 'ponteMaria', x: 60, z: -78 }, { tipo: 'casaDoce', x: 158, z: 78 }, { tipo: 'aldeiaBavara', x: 44, z: 154 }, { tipo: 'vacasFlores', x: -88, z: 152 }, { tipo: 'relojoaria', x: 50, z: 36 }],
    paineis: ['NEUSCHWANSTEIN', 'CASTELO DO CISNE', 'ALPES DA BAVIERA', 'ATLAS GT'], portico: { s: 0, cores: [0x4a9ad8, 0xffffff, 0x4a9ad8] }, cores: { zebraB: 0x4a9ad8, chao: 0x78b850, chao2: 0x5ca040, calcada: 0xd4c8b0, agua: 0x3a88b0, raso: 0x6cb4c4, areia: 0xb0a880, ceu: 0xeaf4fc, ceuAlto: 0x4a94dc }, sol: [60, 115, 95],
    predios: { semente: 762, n: 40, alto: 8, estilo: 'chale', cores: [0xf4ecd8, 0xe8c890, 0xc89868, 0xf0d8c0] }, ruaArborizada: { passo: 15, especies: ['pinheiro', 'arbusto', 'pinheiro', 'arbusto'] }, mata: ['pinheiro', 'pinheiro', 'arbusto'], fundo: ['pinheiro', 'arbusto', 'capim'], serra: { altos: [34, 48, 62], cores: [0x5a8a58, 0x7a94a0, 0x9cb0c4], neve: [0, .35, .5] }, voam: { tipo: 'ave', n: 9 },
    item: { tipo: 'brezel', nome: 'brezel', cores: [0xa85a24, 0xf4e8d0] }, especial: { tipo: 'relogioCuco', nome: 'Relógio de cuco' }, caixa: { cores: [0x4a9ad8, 0xffffff] }, carrinho: { tipo: 'venda', cores: [0x4a9ad8, 0xffffff, 0x3a7a4a] },
    tesouro: { tipo: 'cisnePorcelana', nome: 'Cisne de porcelana' },
    perguntas: [
      { p: 'O que quer dizer Neuschwanstein?', o: ['Nova pedra do cisne', 'Montanha do sorvete', 'Casa do dragão'], c: 0, e: 'O rei cresceu perto dali e adorava a lenda de um cavaleiro que chega num barco puxado por um cisne.' },
      { p: 'Por que as vacas descem a serra enfeitadas?', o: ['Para um concurso de dança', 'Porque está chovendo', 'Porque acabou o verão'], c: 2, e: 'No fim de setembro elas voltam dos pastos altos, com coroas coloridas, e as vilas fazem festa.' },
      { p: 'Quem juntou a história de João e Maria num livro?', o: ['O rei Luís', 'Os irmãos Grimm', 'Um relojoeiro'], c: 1, e: 'O livro dos irmãos saiu em 1812. Tem ainda Branca de Neve, Rapunzel e Cinderela.' },
    ],
    figurinhas: [
      { id: 'ne-brezel', m: 'brezel', tipo: 'Comida', nome: 'Brezel', t: 'Conta a lenda que um padeiro condenado se salvou inventando um pão por onde o sol brilha três vezes.' },
      { id: 'ne-cuco', m: 'relogioCuco', tipo: 'Costume', nome: 'Relógio de cuco', t: 'Os artesãos da Floresta Negra o esculpem em madeira desde os anos 1700. O passarinho sai e canta a hora.' },
      { id: 'ne-castelo', m: 'casteloCisne', tipo: 'Monumento', nome: 'Castelo de Neuschwanstein', t: 'Teria mais de 200 salas, mas só umas 15 ficaram prontas. É Patrimônio Mundial desde 2025.' },
      { id: 'ne-mastro', m: 'aldeiaBavara', tipo: 'Festa', nome: 'Mastro de maio', t: 'Em 1º de maio, a vila ergue o mastro azul e branco. A vila vizinha tenta roubá-lo antes, de brincadeira!' },
      { id: 'ne-doce', m: 'casaDoce', tipo: 'Lenda', nome: 'Casa de doces', t: 'É de João e Maria, um dos contos recolhidos pelos irmãos Grimm.' },
      { id: 'ne-cisne', m: 'cisnePorcelana', tipo: 'Tesouro', nome: 'Cisne de porcelana', tesouro: true, t: 'Homenagem ao Cavaleiro do Cisne, a lenda pintada nas paredes do castelo.' },
    ],
  },
];
