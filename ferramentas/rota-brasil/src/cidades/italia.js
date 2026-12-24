// Itália: Roma e Veneza. Fontes em fatos-franca-italia.md.
const R = { regiao: 'italia', voltas: 3 };
export default [
  {
    ...R, id: 'roma', numero: 69, dif: .73, nome: 'Roma', uf: 'ITA', estado: 'Capital da Itália', rivais: 0.828, musica: 'tarantelaRoma',
    cartao: [
      'Roma nasceu entre sete colinas, na beira do rio Tibre.',
      'O Vaticano, o menor país do mundo, fica dentro da cidade.',
      'A água da Fontana di Trevi chega por um aqueduto que já servia Roma há dois mil anos.',
    ],
    dicaTesouro: 'Uma loba cuida de dois meninos na trilha de terra.',
    pista: { largura: 12.6, pontos: [[-146, 0], [-146, -46], [-146, -71], [-144, -87], [-145, -141], [-130, -154], [-90, -150], [-36, -141], [-16, -128], [13, -85], [7, -33], [30, -22], [75, -55], [126, -75], [149, -43], [128, -11], [53, 8], [33, 63], [150, 84], [153, 121], [114, 125], [9, 102], [-28, 107], [-73, 121], [-143, 119], [-146, 46]] },
    atalhos: [{ nome: 'Via dos imperadores', largura: 9, piso: 'pedra', pontos: [[-86, -149], [-6, -169], [77, -142], [131, -73]] }, { nome: 'Trilha da loba', largura: 8, piso: 'terra', pontos: [[38, 108], [-11, 70], [-80, 44], [-146, 41]] }],
    aguas: [], urbano: .65, nRampas: 3, nPocas: 2,
    marcos: [{ tipo: 'coliseu', x: -66, z: -46 }, { tipo: 'basilicaPapal', x: -212, z: -10, rot: 270 }, { tipo: 'fontanaMoedas', x: -14, z: 16 }, { tipo: 'panteaoRomano', x: 54, z: -100 }, { tipo: 'aquedutoRomano', x: 0, z: 215, rot: 180 }, { tipo: 'cantinaRoma', x: 146, z: 30 }],
    paineis: ['ROMA', 'CIDADE ETERNA', 'SETE COLINAS', 'ATLAS GT'], portico: { s: 0, cores: [0x8a1a2a, 0xf0c040, 0x8a1a2a] }, cores: { zebraB: 0xa8202e, chao: 0xa0b05a, chao2: 0x84984a, terra: 0xb8764a, calcada: 0xd8ccb8, ceu: 0xf2f0ea, ceuAlto: 0x3f8ed4 }, sol: [90, 125, 70],
    predios: { semente: 723, n: 130, alto: 13, estilo: 'colonial', cores: [0xe89a5a, 0xd8744a, 0xf0b870, 0xf4d0a0, 0xe8b088, 0xc86a48] }, ruaArborizada: { passo: 14, especies: ['alamo', 'arbusto', 'mangueira', 'arbusto'] }, mata: ['mangueira', 'alamo', 'arbusto'], fundo: ['mangueira', 'alamo', 'capim'], serra: { altos: [14, 22, 34], cores: [0x7a9a54, 0x8ca274, 0xa0a8a0], neve: [0, 0, 0] }, voam: { tipo: 'ave', n: 12 },
    item: { tipo: 'macarrao', nome: 'macarrão', cores: [0xf8dc7a, 0xd84a34] }, especial: { tipo: 'elmoGladiador', nome: 'Elmo de gladiador' }, caixa: { cores: [0xa8202e, 0xf0c040] }, carrinho: { tipo: 'venda', cores: [0x2f8a4a, 0xffffff, 0xd8303a] },
    tesouro: { tipo: 'lobaRoma', nome: 'Loba de Roma' },
    perguntas: [
      { p: 'Para onde vão as moedas da Fontana di Trevi?', o: ['Para o fundo do mar', 'Para ajudar quem precisa', 'Para um museu'], c: 1, e: 'Elas são recolhidas e doadas a uma instituição de caridade.' },
      { p: 'O que acontece quando chove no Panteão?', o: ['Chove lá dentro', 'O teto fecha', 'As luzes apagam'], c: 0, e: 'A cúpula tem um buraco redondo de 9 metros. O chão é inclinado e tem ralos para a água sair.' },
      { p: 'O que cobria o público do Coliseu nos dias de sol?', o: ['Guarda-sóis', 'Nada', 'Um toldo enorme'], c: 2, e: 'Marinheiros puxavam as cordas do toldo, chamado de velário.' },
    ],
    figurinhas: [
      { id: 'rm-macarrao', m: 'macarrao', tipo: 'Comida', nome: 'Macarrão à carbonara', t: 'Leva ovo, queijo de ovelha, porco curado e pimenta. Creme de leite, para os romanos, nem pensar.' },
      { id: 'rm-elmo', m: 'elmoGladiador', tipo: 'História', nome: 'Elmo de gladiador', t: 'Muitos gladiadores eram escravizados e obrigados a lutar. A arena era espetáculo para uns e sofrimento para outros.' },
      { id: 'rm-coliseu', m: 'coliseu', tipo: 'Monumento', nome: 'Coliseu', t: 'Inaugurado no ano 80. Cabiam umas 65 mil pessoas, tanto quanto num grande estádio de hoje.' },
      { id: 'rm-fontana', m: 'fontanaMoedas', tipo: 'Costume', nome: 'Fontana di Trevi', t: 'Todo dia caem ali uns 3 mil euros em moedas de quem faz um pedido.' },
      { id: 'rm-panteao', m: 'panteaoRomano', tipo: 'Arte', nome: 'Panteão', t: 'Tem quase 1.900 anos e ainda é a maior cúpula de concreto sem ferro do mundo.' },
      { id: 'rm-loba', m: 'lobaRoma', tipo: 'Tesouro', nome: 'Loba de Roma', tesouro: true, t: 'Conta a lenda que ela salvou os gêmeos Rômulo e Remo. Rômulo teria fundado a cidade.' },
    ],
  },
  {
    ...R, id: 'veneza', numero: 70, dif: .75, nome: 'Veneza', uf: 'ITA', estado: 'Norte da Itália', rivais: 0.807, musica: 'barcarolaVeneza',
    cartao: [
      'Veneza foi construída sobre mais de cem ilhas pequenas, ligadas por centenas de pontes.',
      'No centro antigo não entra carro. Só hoje, só aqui, abrimos uma exceção.',
      'As casas se apoiam em troncos de madeira fincados no fundo da lagoa.',
    ],
    dicaTesouro: 'Um leão com asas lê um livro na trilha de terra.',
    pista: { largura: 12.2, pontos: [[144, 0], [144, 46], [140, 81], [50, 117], [-11, 115], [-39, 137], [-76, 147], [-136, 123], [-117, 76], [-43, 79], [-20, 74], [-4, 38], [-20, -10], [-108, -83], [-131, -103], [-128, -129], [-104, -160], [-48, -145], [-20, -152], [10, -126], [-20, -72], [-6, -47], [38, -59], [101, -97], [143, -84], [144, -46]] },
    atalhos: [{ nome: 'Rua das máscaras', largura: 9, piso: 'pedra', pontos: [[-80, -155], [-13, -175], [59, -154], [107, -98]] }, { nome: 'Trilha de Burano', largura: 8, piso: 'terra', pontos: [[-138, 108], [-159, 45], [-144, -23], [-93, -71]] }],
    aguas: [{ tipo: 'mar', ang: 90, dist: 164, onda: 3 }], praia: 3, urbano: .65, nRampas: 3, nPocas: 4,
    marcos: [{ tipo: 'canalVeneza', x: 215, z: 0, rot: 90, agua: 1 }, { tipo: 'pracaMarcos', x: 74, z: 0 }, { tipo: 'palacioDoge', x: 52, z: 62 }, { tipo: 'ponteRialto', x: -78, z: 20 }, { tipo: 'carnavalVeneza', x: 28, z: 156 }, { tipo: 'fornoMurano', x: -60, z: -102 }, { tipo: 'casasBurano', x: -196, z: -60 }],
    paineis: ['VENEZA', 'CARNAVAL DE VENEZA', 'VIDRO DE MURANO', 'ATLAS GT'], portico: { s: 0, cores: [0xb8202e, 0xf0c040, 0xb8202e] }, cores: { zebraB: 0xb8202e, chao: 0x94b060, chao2: 0x7a9a4e, calcada: 0xd8cfc0, agua: 0x2f8e9a, raso: 0x74bcb8, areia: 0xe4d8b8, ceu: 0xf0f0ee, ceuAlto: 0x4a96d0 }, sol: [80, 125, 80],
    predios: { semente: 734, n: 130, alto: 12, estilo: 'colonial', cores: [0xe07a5a, 0xf0c068, 0xf4d8b0, 0xd85a5a, 0xe8a080, 0xf4e4c8] }, ruaArborizada: { passo: 15, especies: ['alamo', 'arbusto', 'arbusto', 'mangueira'] }, mata: ['mangueira', 'alamo', 'arbusto'], fundo: ['mangueira', 'arbusto', 'capim'], serra: { altos: [24, 44, 66], cores: [0x7a9a6c, 0x8aa094, 0x9cacb8], neve: [0, .1, .4] }, voam: { tipo: 'ave', n: 18 },
    item: { tipo: 'mascaraVeneza', nome: 'máscara', cores: [0xf0c040, 0xb8202e] }, especial: { tipo: 'gondola', nome: 'Gôndola' }, caixa: { cores: [0xb8202e, 0xf0c040] }, carrinho: { tipo: 'venda', cores: [0xb8202e, 0xffffff, 0x2f9a7a] },
    tesouro: { tipo: 'leaoAlado', nome: 'Leão alado' },
    perguntas: [
      { p: 'Por que os vidreiros foram para a ilha de Murano?', o: ['Medo de incêndio', 'Para ver baleias', 'Fugiram do frio'], c: 0, e: 'Em 1291, quase todas as casas de Veneza eram de madeira, e os fornos eram um perigo.' },
      { p: 'Por que as gôndolas são pretas?', o: ['Para assustar peixes', 'Pegaram fogo', 'Uma lei antiga mandou'], c: 2, e: 'A lei queria acabar com a competição para ver quem tinha o barco mais enfeitado.' },
      { p: 'O que é a acqua alta?', o: ['Uma sopa', 'A maré que inunda a cidade', 'Um prédio'], c: 1, e: 'Acontece mais entre o outono e o começo da primavera.' },
    ],
    figurinhas: [
      { id: 'vz-mascara', m: 'mascaraVeneza', tipo: 'Festa', nome: 'Máscara de carnaval', t: 'Com o rosto coberto, ninguém sabia quem era rico ou pobre. Os mascareiros tinham até associação, em 1436.' },
      { id: 'vz-gondola', m: 'gondola', tipo: 'Costume', nome: 'Gôndola', t: 'É torta de propósito: assim anda reto com um remo só. Usa oito tipos de madeira.' },
      { id: 'vz-rialto', m: 'ponteRialto', tipo: 'Monumento', nome: 'Ponte de Rialto', t: 'Ficou pronta em 1591. Disseram que ia cair, e ela está de pé até hoje, com lojas em cima.' },
      { id: 'vz-marcos', m: 'pracaMarcos', tipo: 'Arte', nome: 'Basílica de São Marcos', t: 'Tem cinco cúpulas e um interior coberto de mosaicos de fundo dourado.' },
      { id: 'vz-murano', m: 'fornoMurano', tipo: 'Arte', nome: 'Vidro de Murano', t: 'O segredo era tão valioso que os vidreiros eram proibidos de ir embora.' },
      { id: 'vz-leao', m: 'leaoAlado', tipo: 'Tesouro', nome: 'Leão alado', tesouro: true, t: 'É o símbolo de São Marcos, padroeiro de Veneza. O livro dele deseja paz.' },
    ],
  },
];
