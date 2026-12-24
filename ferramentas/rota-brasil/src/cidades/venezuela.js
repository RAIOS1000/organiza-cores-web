// Venezuela: Caracas e Canaima. Fontes em fatos-norte.md.
const R = { regiao: 'venezuela', voltas: 3 };
export default [
  {
    ...R, id: 'caracas', numero: 58, dif: .65, nome: 'Caracas', uf: 'VEN', estado: 'Capital da Venezuela', rivais: 0.855, musica: 'joropo',
    cartao: [
      'Caracas nasceu em 1567, num vale ao pé da montanha Ávila.',
      'Do outro lado da montanha fica o mar do Caribe, a uns 15 quilômetros da cidade.',
      'Araras coloridas voam entre os prédios e pousam nas varandas dos moradores.',
    ],
    dicaTesouro: 'Um pássaro laranja e preto canta na trilha de terra.',
    pista: { largura: 12.6, pontos: [[0, -138], [-46, -138], [-71, -138], [-142, -124], [-140, -39], [-177, -23], [-188, -6], [-179, 34], [-163, 64], [-126, 61], [-90, -30], [-44, -14], [-66, 60], [-75, 87], [-82, 117], [-35, 148], [-10, 144], [27, 129], [86, 143], [134, 113], [135, 21], [113, 2], [109, -18], [127, -120], [85, -138], [46, -138]] },
    atalhos: [{ nome: 'Avenida das palmeiras', largura: 9, piso: 'pedra', pontos: [[-64, -139], [-97, -82], [-138, -10], [-173, 50]] }, { nome: 'Trilha da montanha', largura: 8, piso: 'terra', pontos: [[-44, -13], [-26, 34], [-22, 96], [-35, 148]] }],
    aguas: [], urbano: .65, nRampas: 3, nPocas: 2,
    marcos: [{ tipo: 'montanhaAvila', x: 0, z: -246 }, { tipo: 'varandaAraras', x: -4, z: -66 }, { tipo: 'casaBolivar', x: 70, z: 74 }, { tipo: 'palcoJoropo', x: 74, z: 14 }, { tipo: 'cidadeUniversitaria', x: -140, z: -176 }],
    paineis: ['CARACAS', 'MONTANHA ÁVILA', 'TERRA DO JOROPO', 'ATLAS GT'], portico: { s: 0, cores: [0xf9d030, 0x2f5fc0, 0xd91023] }, cores: { zebraB: 0x2f5fc0, chao: 0x7fb050, chao2: 0x609a40 }, sol: [60, 130, 110],
    predios: { semente: 593, n: 130, alto: 24, estilo: 'torre', cores: [0xf0e8d8, 0xd8d0c0, 0xc8d4dc, 0xe8c8a0, 0xf6e2b0] }, ruaArborizada: { passo: 13, especies: ['ipe', 'arbusto', 'palmeira', 'arbusto'] }, mata: ['mangueira', 'palmeira', 'ipe', 'arbusto'], fundo: ['mangueira', 'arbusto', 'capim'], serra: { altos: [30, 50, 72], cores: [0x4f8a40, 0x628f58, 0x84999c], neve: [0, 0, 0] }, voam: { tipo: 'arara', n: 12 },
    item: { tipo: 'hallaca', nome: 'hallaca', cores: [0x4f8a3a, 0xf2c04a] }, especial: { tipo: 'arpaLlanera', nome: 'Harpa llanera' }, caixa: { cores: [0xf9d030, 0xd91023] }, carrinho: { tipo: 'venda', cores: [0xf9d030, 0x2f5fc0, 0xd91023] },
    tesouro: { tipo: 'turpial', nome: 'Turpial' },
    perguntas: [
      { p: 'Que aves viraram as queridinhas de Caracas?', o: ['Pinguins', 'Corujas', 'Araras'], c: 2, e: 'Muitas descendem de aves que fugiram ou foram soltas na cidade.' },
      { p: 'Em que a hallaca é embrulhada?', o: ['Em folha de bananeira', 'Em papel dourado', 'Em alga'], c: 0, e: 'A massa de milho recheada é amarrada com barbante e cozida na água.' },
      { p: 'Que instrumento puxa a melodia do joropo?', o: ['O piano', 'A harpa', 'A buzina'], c: 1, e: 'Junto dela tocam o cuatro, um violãozinho de quatro cordas, e as maracas.' },
    ],
    figurinhas: [
      { id: 'cc-hallaca', m: 'hallaca', tipo: 'Comida', nome: 'Hallaca', t: 'Prato do Natal venezuelano. A família toda se junta para preparar: um recheia, outro embrulha, outro amarra.' },
      { id: 'cc-arpa', m: 'arpaLlanera', tipo: 'Música', nome: 'Harpa llanera', t: 'Toca o joropo, música e dança das planícies. Em 2025, ele entrou na lista da UNESCO.' },
      { id: 'cc-avila', m: 'montanhaAvila', tipo: 'Natureza', nome: 'Montanha Ávila', t: 'Um bondinho de 3,5 quilômetros sobe até uns 2.100 metros. O parque também usa o nome indígena Waraira Repano.' },
      { id: 'cc-casa', m: 'casaBolivar', tipo: 'História', nome: 'Casa de Bolívar', t: 'Simón Bolívar nasceu em Caracas em 1783. Ele liderou a independência de vários países da América do Sul.' },
      { id: 'cc-univ', m: 'cidadeUniversitaria', tipo: 'Arte', nome: 'Cidade Universitária', t: 'Obra do arquiteto Carlos Raúl Villanueva. No teatro, nuvens penduradas no teto enfeitam e melhoram o som.' },
      { id: 'cc-turpial', m: 'turpial', tipo: 'Tesouro', nome: 'Turpial', tesouro: true, t: 'Ave nacional da Venezuela. É um pirata de ninhos: em vez de construir, ocupa o ninho dos outros.' },
    ],
  },
  {
    ...R, id: 'canaima', numero: 59, dif: .7, nome: 'Canaima', uf: 'VEN', estado: 'Estado Bolívar', rivais: 0.821, musica: 'granSabana', saudacao: 'Bem-vindo a',
    cartao: [
      'O Parque Nacional Canaima é quase do tamanho da Bélgica e é Patrimônio Mundial desde 1994.',
      'As montanhas de topo plano se chamam tepuis.',
      'De uma delas despenca o Salto Ángel, a cachoeira mais alta do mundo.',
    ],
    dicaTesouro: 'Uma planta que come insetos cresceu na trilha de terra.',
    pista: { largura: 12.6, pontos: [[-146, 0], [-146, -46], [-145, -81], [-102, -102], [-77, -112], [-47, -117], [-19, -163], [22, -163], [61, -143], [72, -110], [58, -61], [97, -29], [153, -45], [177, 2], [185, 28], [174, 60], [184, 141], [147, 147], [95, 69], [84, 50], [40, 11], [-14, 39], [-33, 109], [-127, 138], [-146, 73], [-146, 46]] },
    atalhos: [{ nome: 'Caminho da lagoa', largura: 9, piso: 'pedra', pontos: [[-146, -40], [-87, -73], [-11, -115], [52, -150]] }, { nome: 'Trilha do tepui', largura: 8, piso: 'terra', pontos: [[61, -54], [82, 5], [127, 66], [181, 105]] }],
    aguas: [], urbano: .06, nRampas: 3, nPocas: 3,
    marcos: [{ tipo: 'saltoAngel', x: 20, z: -268 }, { tipo: 'tepuiLargo', x: -272, z: 40, rot: 270 }, { tipo: 'lagoaCanaima', x: -78, z: 28 }, { tipo: 'aviaoTepui', x: 36, z: 82 }, { tipo: 'churuata', x: 130, z: -106 }],
    paineis: ['CANAIMA', 'SALTO ÁNGEL', 'TERRA DOS TEPUIS', 'ATLAS GT'], portico: { s: 0, cores: [0x2f9a5a, 0xf08a3a, 0xf9d030] }, cores: { zebraB: 0xe8683a, chao: 0x9ab850, chao2: 0x78a040, mato: 0x5f9438, terra: 0xb8603c, ceu: 0xe6f0f2, ceuAlto: 0x3088c8 }, sol: [60, 130, 110],
    predios: { semente: 604, n: 0, alto: 4, estilo: 'chale', cores: [0xf0dcb0, 0xe8c890, 0xfdf6e4] }, ruaArborizada: { passo: 20, especies: ['palmeira', 'arbusto', 'cerrado'] }, mata: ['palmeira', 'cerrado', 'mangueira', 'arbusto', 'capim'], fundo: ['capim', 'cerrado', 'arbusto'], serra: { altos: [20, 34, 50], cores: [0x6f9a4c, 0x7f9474, 0x9098a0], neve: [0, 0, 0] }, voam: { tipo: 'arara', n: 6 },
    item: { tipo: 'casabe', nome: 'casabe', cores: [0xf6ecd0, 0xc89a5a] }, especial: { tipo: 'curiara', nome: 'Curiara' }, caixa: { cores: [0x2f9a5a, 0xf08a3a] }, carrinho: { tipo: 'buggy', cores: [0xe8683a, 0xf9d030, 0x2f9a5a] },
    tesouro: { tipo: 'heliamphora', nome: 'Planta-jarro do tepui' },
    perguntas: [
      { p: 'O que é um tepui?', o: ['Um peixe', 'Uma montanha de topo plano', 'Um chapéu'], c: 1, e: 'As paredes são quase retas, e lá em cima vivem plantas que não existem em outro lugar.' },
      { p: 'De que se faz o casabe?', o: ['De mandioca', 'De trigo', 'De arroz'], c: 0, e: 'É um pão fininho e crocante, receita dos povos indígenas.' },
      { p: 'O que aconteceu com o avião de Jimmie Angel?', o: ['Caiu no mar', 'Voou até a Lua', 'Atolou no alto do tepui'], c: 2, e: 'Ele e mais três pessoas desceram a pé. Levaram 11 dias.' },
    ],
    figurinhas: [
      { id: 'cn-casabe', m: 'casabe', tipo: 'Comida', nome: 'Casabe', t: 'Pão de mandioca ralada e assada numa chapa redonda. O jeito de fazer entrou na lista da UNESCO em 2024.' },
      { id: 'cn-curiara', m: 'curiara', tipo: 'Costume', nome: 'Curiara', t: 'Canoa comprida. É pelo rio que se chega ao pé do Salto Ángel, na época das chuvas.' },
      { id: 'cn-salto', m: 'saltoAngel', tipo: 'Natureza', nome: 'Salto Ángel', t: 'Tem 979 metros. Para o povo pemón, é Kerepakupai Vená.' },
      { id: 'cn-tepui', m: 'tepuiLargo', tipo: 'Lenda', nome: 'Tepui', t: 'Os pemones contam que Makunaima cortou a árvore do mundo. O toco virou o monte Roraima.' },
      { id: 'cn-aviao', m: 'aviaoTepui', tipo: 'História', nome: 'Avião de Jimmie Angel', t: 'O avião passou 33 anos no alto da montanha, até um helicóptero buscar.' },
      { id: 'cn-planta', m: 'heliamphora', tipo: 'Tesouro', nome: 'Planta-jarro do tepui', tesouro: true, t: 'As folhas formam jarros cheios de água da chuva. O inseto vem atrás do néctar, escorrega e vira comida.' },
    ],
  },
];
