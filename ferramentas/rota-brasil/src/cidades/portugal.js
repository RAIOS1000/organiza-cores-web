// Portugal: Lisboa e Porto. Fontes em fatos-iberia.md.
const R = { regiao: 'portugal', voltas: 3 };
export default [
  {
    ...R, id: 'lisboa', numero: 63, dif: .65, nome: 'Lisboa', uf: 'PRT', estado: 'Capital de Portugal', rivais: 0.91, musica: 'fadoLisboa',
    cartao: [
      'Lisboa fica na beira do rio Tejo, bem perto do mar.',
      'Em 1755, um terremoto derrubou quase toda a cidade. Ela foi reconstruída com ruas retas.',
      'Os bondes elétricos sobem as ladeiras desde 1901. Lá, eles se chamam elétricos.',
    ],
    dicaTesouro: 'Dois corvos viajam num navio pela trilha de terra.',
    pista: { largura: 12.6, pontos: [[0, 140], [46, 140], [65, 140], [104, 133], [133, 101], [136, 77], [82, 25], [97, -9], [105, -23], [107, -33], [108, -63], [77, -104], [64, -120], [-6, -151], [-48, -95], [-45, -66], [-61, -26], [-119, -33], [-153, -60], [-131, -131], [-176, -143], [-180, 14], [-144, 58], [-156, 120], [-110, 140], [-46, 140]] },
    atalhos: [{ nome: 'Ladeira do elétrico', largura: 9, piso: 'pedra', pontos: [[126, 111], [72, 45], [34, -51], [28, -141]] }, { nome: 'Trilha do castelo', largura: 8, piso: 'terra', pontos: [[-15, -147], [-62, -127], [-110, -88], [-139, -41]] }],
    aguas: [{ tipo: 'mar', ang: 180, dist: 162, onda: 4 }], praia: 4, urbano: .65, nRampas: 3, nPocas: 2,
    marcos: [{ tipo: 'ponteTejo', x: 40, z: 330, agua: 1 }, { tipo: 'torreBelem', x: -40, z: 192, rot: 180, agua: 1 }, { tipo: 'eletricoAlfama', x: -20, z: 54 }, { tipo: 'arcoAugusta', x: -14, z: -4 }, { tipo: 'casaFado', x: -92, z: 30 }, { tipo: 'casteloSaoJorge', x: 116, z: -178 }],
    paineis: ['LISBOA', 'RIO TEJO', 'NOITE DE FADO', 'ATLAS GT'], portico: { s: 0, cores: [0x046a38, 0xf9d030, 0xda291c] }, cores: { zebraB: 0x2f6fc0, chao: 0x9ab458, chao2: 0x7aa048, calcada: 0xe8e2d4, agua: 0x2f7fa8, raso: 0x7cc0cc, ceu: 0xe8f2f6, ceuAlto: 0x2f88d8 }, sol: [80, 130, 90],
    predios: { semente: 648, n: 130, alto: 12, estilo: 'colonial', cores: [0xf8e4a8, 0xf4c8b0, 0xfdfaf0, 0xc8dce8, 0xf6d880, 0xe8b8a0] }, ruaArborizada: { passo: 14, especies: ['ipe', 'arbusto', 'palmeira', 'arbusto'] }, mata: ['mangueira', 'ipe', 'arbusto'], fundo: ['mangueira', 'arbusto', 'capim'], serra: { altos: [10, 18, 26], cores: [0x6f9a54, 0x86a070, 0x98a8a4], neve: [0, 0, 0] }, voam: { tipo: 'ave', n: 12 },
    item: { tipo: 'pastelNata', nome: 'pastel de nata', cores: [0xf6c030, 0xc87820] }, especial: { tipo: 'guitarraPortuguesa', nome: 'Guitarra portuguesa' }, caixa: { cores: [0x2f6fc0, 0xffffff] }, carrinho: { tipo: 'venda', cores: [0xf9c820, 0xffffff, 0x2f6fc0] },
    tesouro: { tipo: 'nauCorvos', nome: 'Nau dos corvos' },
    perguntas: [
      { p: 'Que bicho está esculpido na Torre de Belém?', o: ['Um rinoceronte', 'Um pinguim', 'Uma girafa'], c: 0, e: 'O rei tinha ganhado um rinoceronte de verdade, novidade que deixou a Europa de boca aberta.' },
      { p: 'O que quer dizer a palavra fado?', o: ['Peixe', 'Festa', 'Destino'], c: 2, e: 'Muitas canções falam da saudade, palavra que o português tem e outras línguas penam para traduzir.' },
      { p: 'O que as pessoas puseram nas armas dos soldados em 1974?', o: ['Bandeirinhas', 'Cravos', 'Guarda-chuvas'], c: 1, e: 'Foi a Revolução dos Cravos, que acabou com uma ditadura em 25 de abril.' },
    ],
    figurinhas: [
      { id: 'lx-nata', m: 'pastelNata', tipo: 'Comida', nome: 'Pastel de nata', t: 'Nasceu num mosteiro. Os monges usavam as claras dos ovos para engomar a roupa, e com as gemas que sobravam faziam doce.' },
      { id: 'lx-guitarra', m: 'guitarraPortuguesa', tipo: 'Música', nome: 'Guitarra portuguesa', t: 'Tem corpo redondo e som brilhante. Acompanha o fado, que entrou na lista da UNESCO em 2011.' },
      { id: 'lx-torre', m: 'torreBelem', tipo: 'Monumento', nome: 'Torre de Belém', t: 'Ficou pronta em 1519 para vigiar a entrada do rio. Dali partiam os navegadores.' },
      { id: 'lx-eletrico', m: 'eletricoAlfama', tipo: 'Costume', nome: 'O elétrico', t: 'O bondinho da linha 28 se espreme pelas ruas estreitas dos bairros antigos.' },
      { id: 'lx-castelo', m: 'casteloSaoJorge', tipo: 'História', nome: 'Castelo de São Jorge', t: 'Fica no alto da colina. Fenícios, romanos e mouros passaram por ali antes de os portugueses tomarem o castelo, em 1147.' },
      { id: 'lx-nau', m: 'nauCorvos', tipo: 'Tesouro', nome: 'Nau dos corvos', tesouro: true, t: 'Está no brasão de Lisboa. A lenda diz que dois corvos acompanharam o navio que trazia São Vicente.' },
    ],
  },
  {
    ...R, id: 'porto', numero: 64, dif: .7, nome: 'Porto', uf: 'PRT', estado: 'Norte de Portugal', rivais: 0.855, musica: 'saoJoaoPorto', saudacao: 'Bem-vindo ao',
    cartao: [
      'O nome de Portugal vem daqui. Os romanos chamavam o lugar de Portus Cale.',
      'O centro antigo, na beira do rio Douro, é Patrimônio Mundial desde 1996.',
      'Na noite de São João, todo mundo bate de leve na cabeça dos outros com martelinhos de plástico.',
    ],
    dicaTesouro: 'Um galo colorido canta na trilha de terra.',
    pista: { largura: 12.4, pontos: [[0, 140], [46, 140], [91, 140], [101, 120], [84, 88], [120, 19], [143, -29], [127, -61], [145, -109], [129, -138], [87, -153], [69, -152], [34, -152], [-20, -163], [-25, -124], [65, -39], [7, -5], [-98, -61], [-147, -61], [-164, -38], [-164, 38], [-148, 66], [-150, 113], [-139, 139], [-92, 140], [-46, 140]] },
    atalhos: [{ nome: 'Rua da Ribeira', largura: 9, piso: 'pedra', pontos: [[-162, -46], [-109, -2], [-63, 68], [-44, 140]] }, { nome: 'Trilha dos Clérigos', largura: 8, piso: 'terra', pontos: [[80, -154], [52, -133], [38, -98], [46, -62]] }],
    aguas: [{ tipo: 'mar', ang: 180, dist: 162, onda: 3 }], praia: 4, urbano: .6, nRampas: 3, nPocas: 3,
    marcos: [{ tipo: 'ponteLuis', x: 40, z: 250, agua: 1 }, { tipo: 'barcoRabelo', x: -60, z: 192, rot: 90, agua: 1 }, { tipo: 'ribeiraPorto', x: 14, z: 70 }, { tipo: 'torreClerigos', x: -92, z: -178 }, { tipo: 'estacaoAzulejos', x: -118, z: -146 }, { tipo: 'noiteSaoJoao', x: 156, z: 92 }],
    paineis: ['PORTO', 'RIO DOURO', 'NOITE DE SÃO JOÃO', 'ATLAS GT'], portico: { s: 0, cores: [0x2f5fb0, 0xffffff, 0x2f5fb0] }, cores: { zebraB: 0x2f5fb0, chao: 0x86ac52, chao2: 0x689844, calcada: 0xd8cfc0, agua: 0x3a7488, raso: 0x80b0b4, ceu: 0xe6eef2, ceuAlto: 0x3a88cc }, sol: [80, 130, 90],
    predios: { semente: 659, n: 130, alto: 13, estilo: 'colonial', cores: [0xe8a040, 0xc85a3a, 0xf4d880, 0x8ab4cc, 0xfdfaf0, 0xd88a70] }, ruaArborizada: { passo: 14, especies: ['mangueira', 'arbusto', 'ipe', 'arbusto'] }, mata: ['mangueira', 'araucaria', 'arbusto'], fundo: ['mangueira', 'arbusto', 'capim'], serra: { altos: [14, 24, 36], cores: [0x5f9250, 0x7a9c6c, 0x94a4a4], neve: [0, 0, 0] }, voam: { tipo: 'ave', n: 12 },
    item: { tipo: 'francesinha', nome: 'francesinha', cores: [0xf2a030, 0xc8501c] }, especial: { tipo: 'martelinho', nome: 'Martelinho de São João' }, caixa: { cores: [0x2f5fb0, 0xf9d030] }, carrinho: { tipo: 'venda', cores: [0xda291c, 0xffffff, 0x2f5fb0] },
    tesouro: { tipo: 'galoBarcelos', nome: 'Galo de Barcelos' },
    perguntas: [
      { p: 'De onde vem o nome Portugal?', o: ['De um rei chamado Portu', 'De Portus Cale', 'De uma laranja'], c: 1, e: 'Era o nome do porto romano que ficava aqui, na foz do rio Douro.' },
      { p: 'O que os barcos rabelos levavam?', o: ['Barris de vinho', 'Elefantes', 'Neve'], c: 0, e: 'Eles desciam o rio Douro com a produção das encostas até as caves, em frente ao Porto.' },
      { p: 'Que santo faz a cidade ir para a rua em junho?', o: ['São Nicolau', 'São Valentim', 'São João'], c: 2, e: 'Na noite de 23 de junho tem sardinha assada, balões e martelinhos.' },
    ],
    figurinhas: [
      { id: 'pt-francesinha', m: 'francesinha', tipo: 'Comida', nome: 'Francesinha', t: 'Sanduíche de várias carnes, coberto de queijo derretido e molho quente. Foi inventado no Porto em 1953.' },
      { id: 'pt-martelo', m: 'martelinho', tipo: 'Festa', nome: 'Martelinho', t: 'Faz um apito quando bate. Antes dele, as pessoas usavam flores de alho, e muita gente ainda usa.' },
      { id: 'pt-ponte', m: 'ponteLuis', tipo: 'Monumento', nome: 'Ponte Luís I', t: 'Inaugurada em 1886, tem dois andares. O metrô passa em cima. Quem a projetou tinha trabalhado com Gustave Eiffel.' },
      { id: 'pt-rabelo', m: 'barcoRabelo', tipo: 'História', nome: 'Barco rabelo', t: 'Tem fundo chato para passar pelas corredeiras do Douro.' },
      { id: 'pt-estacao', m: 'estacaoAzulejos', tipo: 'Arte', nome: 'Estação São Bento', t: 'As paredes têm cerca de 20 mil azulejos pintados por Jorge Colaço. Eles contam batalhas, festas e o trabalho no campo.' },
      { id: 'pt-galo', m: 'galoBarcelos', tipo: 'Tesouro', nome: 'Galo de Barcelos', tesouro: true, t: 'Conta a lenda que um galo assado cantou para salvar um viajante inocente. Virou símbolo de Portugal.' },
    ],
  },
];
