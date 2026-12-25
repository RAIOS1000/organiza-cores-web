// África do Sul e Zimbábue: Cidade do Cabo e Cataratas Vitória. Fontes em fatos-africa-sul.md.
const R = { regiao: 'africadosul', voltas: 3 };
export default [
  {
    ...R, id: 'cidade-do-cabo', numero: 98, dif: .77, nome: 'Cidade do Cabo', uf: 'ZAF', estado: 'África do Sul', rivais: 0.91, musica: 'ruaColorida',
    cartao: [
      'Atrás da cidade há uma montanha reta como uma mesa!',
      'Quando a nuvem desce nela, dizem que puseram a toalha.',
      'Aqui moram pinguins que gostam de calor.',
    ],
    dicaTesouro: 'Alguém de fraque, que zurra como burro, espera na trilha.',
    pista: { largura: 12.6, pontos: [[0, -138], [-46, -138], [-122, -138], [-138, -119], [-128, -59], [-106, -41], [-92, -23], [-68, 1], [-85, 46], [-128, 59], [-158, 84], [-142, 145], [-75, 155], [-43, 110], [-31, 42], [22, 54], [105, 155], [151, 108], [143, 76], [134, 59], [125, 11], [144, -12], [160, -50], [147, -109], [118, -137], [46, -138]] },
    atalhos: [{ nome: 'Avenida beira-mar', largura: 9, piso: 'pedra', pontos: [[-138, -122], [-190, -51], [-198, 42], [-154, 123]] }, { nome: 'Trilha das flores', largura: 8, piso: 'terra', pontos: [[150, 90], [76, 41], [37, -45], [52, -138]] }],
    aguas: [{ tipo: 'mar', ang: 0, dist: 164, onda: 2 }], praia: 6, urbano: .7, nRampas: 4, nPocas: 0,
    marcos: [{ tipo: 'montanhaMesa', x: -310, z: 10, rot: 270 }, { tipo: 'casasCores', x: -44, z: -76 }, { tipo: 'pinguinsPraia', x: 60, z: -205, rot: 0, agua: 1 }, { tipo: 'ilhaMuseu', x: -106, z: -4, rot: -138 }, { tipo: 'casteloAmarelo', x: -190, z: 122, rot: -102 }, { tipo: 'farolCabo', x: 156, z: 156 }, { tipo: 'jardimProtea', x: -70, z: 110, rot: -68 }, { tipo: 'naviosTormenta', x: -70, z: -225, rot: 0, agua: 1 }],
    paineis: ['CIDADE DO CABO', 'MONTANHA DA MESA', 'ÁFRICA DO SUL', 'ATLAS GT'], portico: { s: 0, cores: [0xd83a2a, 0xf0c040, 0x2f8a4a] }, cores: { zebraB: 0x2a4aa0, chao: 0x94b85c, chao2: 0xb0bc74, mato: 0x7aa050, terra: 0xb88c60, calcada: 0xe0dcd0, agua: 0x1f7cb0, raso: 0x74c8dc, areia: 0xf6ecd4, ceu: 0xf0f8fc, ceuAlto: 0x3a94dc }, sol: [80, 120, -70], luz: { geral: 2.2 },
    predios: { semente: 977, n: 110, alto: 15, estilo: 'colonial', cores: [0xffffff, 0xf4e4c8, 0xe8c8b0, 0xd0dce4, 0xf0d890] }, ruaArborizada: { passo: 15, especies: ['pinheiro', 'arbusto', 'palmeira', 'arbusto'] }, mata: ['arbusto', 'pinheiro', 'capim'], fundo: ['arbusto', 'capim', 'pinheiro'], serra: { altos: [14, 26, 38], cores: [0x84a064, 0x8a9478, 0x949a90], neve: [0, 0, 0] }, voam: { tipo: 'ave', n: 14 },
    item: { tipo: 'protea', nome: 'flor prótea', cores: [0xe84a78, 0xfdeeea] }, especial: { tipo: 'bondinhoMesa', nome: 'Bondinho giratório' }, caixa: { cores: [0xd83a2a, 0x2f8a4a] }, carrinho: { tipo: 'venda', cores: [0xf0508a, 0xffffff, 0x2fb0a0] },
    tesouro: { tipo: 'pinguinzinho', nome: 'Pinguim-africano' },
    perguntas: [
      { p: 'O que o bondinho da montanha faz de especial?', o: ['Gira enquanto sobe', 'Canta ópera', 'Anda debaixo da água'], c: 0, e: 'O chão gira devagar, e todo mundo vê a paisagem inteira.' },
      { p: 'Que barulho o pinguim-africano faz?', o: ['Mia', 'Zurra como burro', 'Late'], c: 1, e: 'Por isso ele tem o apelido de pinguim-burro!' },
      { p: 'O que acontece com a prótea depois do fogo?', o: ['Vira pedra', 'Fica azul', 'Brota de novo'], c: 2, e: 'O caule grosso guarda brotos debaixo da terra.' },
    ],
    figurinhas: [
      { id: 'cc-protea', m: 'protea', tipo: 'Natureza', nome: 'Prótea-rei', t: 'É a flor nacional da África do Sul. A cabeça dela pode ter 30 centímetros!' },
      { id: 'cc-bondinho', m: 'bondinhoMesa', tipo: 'Costume', nome: 'Bondinho giratório', t: 'Sobe a Montanha da Mesa desde 1929. O modelo que gira chegou em 1997.' },
      { id: 'cc-mesa', m: 'montanhaMesa', tipo: 'Natureza', nome: 'Montanha da Mesa', t: 'O topo é quase plano por 3 quilômetros. Lá crescem mais de 2 mil tipos de planta.' },
      { id: 'cc-casas', m: 'casasCores', tipo: 'Costume', nome: 'Casas do Bo-Kaap', t: 'Bairro de ladeira, muito colorido, da comunidade malaia do Cabo.' },
      { id: 'cc-ilha', m: 'ilhaMuseu', tipo: 'História', nome: 'Ilha Robben', t: 'Mandela ficou preso aqui por 18 anos. Hoje é museu, e os guias são ex-prisioneiros.' },
      { id: 'cc-pinguim', m: 'pinguinzinho', tipo: 'Tesouro', nome: 'Pinguim-africano', tesouro: true, t: 'A pele rosa em cima do olho ajuda a refrescar. Ele corre grande risco de sumir.' },
    ],
  },
  {
    ...R, id: 'cataratas-vitoria', numero: 99, dif: .79, nome: 'Cataratas Vitória', uf: 'ZWE', estado: 'Zimbábue', rivais: 0.807, musica: 'fumacaTrovao',
    cartao: [
      'O nome antigo é Mosi-oa-Tunya: a fumaça que troveja!',
      'É o maior lençol de água caindo do planeta.',
      'A nuvem de gotinhas pode ser vista a 50 quilômetros.',
    ],
    dicaTesouro: 'Um grandão de boca aberta, com um passarinho nas costas, está na trilha.',
    pista: { largura: 12.6, pontos: [[0, 140], [46, 140], [59, 140], [84, 125], [107, 20], [6, 1], [-39, -24], [-13, -96], [13, -114], [84, -113], [82, -163], [2, -155], [-18, -144], [-44, -140], [-74, -89], [-111, -75], [-144, -130], [-171, -134], [-189, -111], [-174, -66], [-179, -46], [-173, -24], [-139, 12], [-130, 128], [-97, 140], [-46, 140]] },
    atalhos: [{ nome: 'Estrada da ponte', largura: 9, piso: 'pedra', pontos: [[65, -165], [-9, -201], [-96, -192], [-163, -137]] }, { nome: 'Trilha da névoa', largura: 8, piso: 'terra', pontos: [[-180, -82], [-120, -28], [-70, 56], [-52, 140]] }],
    aguas: [{ tipo: 'mar', ang: 180, dist: 164, onda: 1.6 }], praia: 3, urbano: .2, nRampas: 5, nPocas: 5,
    marcos: [{ tipo: 'cataratasVitoria', x: 0, z: 236, rot: 180, agua: 1 }, { tipo: 'ponteTrem', x: -58, z: -172, rot: -28 }, { tipo: 'grandeZimbabue', x: -172, z: -172, rot: -14 }, { tipo: 'baobaGigante', x: -36, z: 44 }, { tipo: 'musicaMbira', x: 36, z: 92 }, { tipo: 'avesPedra', x: 62, z: -196, rot: -3 }, { tipo: 'florestaNevoa', x: 104, z: -100, rot: 132 }, { tipo: 'barcoZambeze', x: -188, z: 76 }],
    paineis: ['CATARATAS VITÓRIA', 'MOSI-OA-TUNYA', 'ZIMBÁBUE', 'ATLAS GT'], portico: { s: 0, cores: [0x2f8a4a, 0xf8d030, 0xd83a2a] }, cores: { zebraB: 0x2f8a4a, chao: 0x98b454, chao2: 0xc0b468, mato: 0x7a9c44, terra: 0xb07448, calcada: 0xdccca4, agua: 0x2f94ac, raso: 0x9cdce4, areia: 0xe0d0a0, ceu: 0xf4fafc, ceuAlto: 0x4a9cdc }, sol: [-70, 120, -85], luz: { geral: 2.2 },
    predios: { semente: 983, n: 26, alto: 6, estilo: 'chale', cores: [0xc89868, 0xb07850, 0xe0c898, 0xf0e4c8, 0xa88a68] }, ruaArborizada: { passo: 21, especies: ['acacia', 'arbusto', 'baoba', 'arbusto'] }, mata: ['acacia', 'arbusto', 'capim', 'palmeira'], fundo: ['acacia', 'capim', 'arbusto'], serra: { altos: [8, 13, 19], cores: [0x8aa45c, 0x7a9a64, 0x84a084], neve: [0, 0, 0] }, voam: { tipo: 'ave', n: 14 },
    item: { tipo: 'passaroZimbabue', nome: 'pássaro de pedra', cores: [0x7f9688, 0xf0b830] }, especial: { tipo: 'mbira', nome: 'Mbira' }, caixa: { cores: [0x2f8a4a, 0xf8d030] }, carrinho: { tipo: 'vagonete', cores: [0x2f8a4a, 0xf8d030, 0xd83a2a] },
    tesouro: { tipo: 'hipopotamo', nome: 'Hipopótamo do Zambeze' },
    perguntas: [
      { p: 'O que quer dizer Zimbábue?', o: ['Casas de pedra', 'Muita chuva', 'Bom dia'], c: 0, e: 'O país ganhou o nome da cidade antiga de Grande Zimbábue.' },
      { p: 'Com que parte da mão se toca a mbira?', o: ['Com o cotovelo', 'Com os dedos', 'Com o nariz'], c: 1, e: 'Os dedos, principalmente os polegares, puxam as lâminas de metal.' },
      { p: 'O que o baobá guarda no tronco?', o: ['Brinquedos', 'Fogo', 'Água'], c: 2, e: 'Uma árvore das grandes pode guardar mais de 100 mil litros!' },
    ],
    figurinhas: [
      { id: 'cv-passaro', m: 'passaroZimbabue', tipo: 'Arte', nome: 'Pássaro do Zimbábue', t: 'Esculpido em pedra-sabão há centenas de anos. Hoje ele está na bandeira do país.' },
      { id: 'cv-mbira', m: 'mbira', tipo: 'Costume', nome: 'Mbira', t: 'Instrumento do povo shona, com lâminas de metal. A Unesco reconheceu essa tradição em 2020.' },
      { id: 'cv-cataratas', m: 'cataratasVitoria', tipo: 'Natureza', nome: 'A fumaça que troveja', t: 'São 108 metros de altura e 1.708 de largura. Em noite de lua cheia, aparece um arco-íris da Lua!' },
      { id: 'cv-zimbabue', m: 'grandeZimbabue', tipo: 'História', nome: 'Grande Zimbábue', t: 'Cidade antiga com muros de até 11 metros. As pedras se encaixam sem cimento nenhum!' },
      { id: 'cv-ponte', m: 'ponteTrem', tipo: 'Monumento', nome: 'A ponte do trem', t: 'Foi feita perto das quedas de propósito, para o vento jogar gotinhas no trem.' },
      { id: 'cv-hipo', m: 'hipopotamo', tipo: 'Tesouro', nome: 'Hipopótamo do Zambeze', tesouro: true, t: 'Pesa cerca de uma tonelada e meia e anda no fundo do rio. Lindo, mas perigoso: só de longe!' },
    ],
  },
];
