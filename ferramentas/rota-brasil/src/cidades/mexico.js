// México: Cidade do México e Chichén Itzá. Fontes em fatos-mexico-estados-unidos.md.
const R = { regiao: 'mexico', voltas: 3 };
export default [
  {
    ...R, id: 'cidade-do-mexico', numero: 83, dif: .75, nome: 'Cidade do México', uf: 'MEX', estado: 'México', rivais: 0.855, musica: 'sonZocalo',
    cartao: [
      'Ela nasceu numa ilha, no meio de um lago, há uns 700 anos.',
      'O lago foi drenado, e a cidade afunda um pouquinho a cada ano.',
      'Tem mais de 150 museus. Dá para visitar um por semana durante três anos!',
    ],
    dicaTesouro: 'Um bichinho cor-de-rosa sorri na trilha de terra.',
    pista: { largura: 12.6, pontos: [[0, -138], [-46, -138], [-99, -138], [-120, -132], [-173, -117], [-171, -83], [-66, -48], [-71, 62], [-106, 101], [-132, 124], [-122, 151], [-100, 157], [-79, 151], [-37, 116], [-10, 117], [41, 140], [77, 144], [98, 149], [179, 152], [175, 55], [137, 7], [140, -14], [166, -48], [142, -120], [98, -138], [46, -138]] },
    atalhos: [{ nome: 'Rua das flores', largura: 9, piso: 'pedra', pontos: [[182, 89], [124, 32], [77, -54], [62, -139]] }, { nome: 'Trilha das chinampas', largura: 8, piso: 'terra', pontos: [[-178, -89], [-206, -16], [-191, 67], [-132, 127]] }],
    aguas: [], urbano: .7, nRampas: 3, nPocas: 2,
    marcos: [{ tipo: 'catedralMexico', x: 20, z: 28 }, { tipo: 'temploMaior', x: -132, z: 4 }, { tipo: 'belasArtes', x: 4, z: -60 }, { tipo: 'trajineras', x: 92, z: 84 }, { tipo: 'mariachis', x: 134, z: 104 }, { tipo: 'altarMortos', x: 56, z: -180 }, { tipo: 'aguiaCacto', x: 116, z: -68 }],
    paineis: ['CIDADE DO MÉXICO', 'VIVA MÉXICO', 'XOCHIMILCO', 'ATLAS GT'], portico: { s: 0, cores: [0x0a7a4c, 0xffffff, 0xd8242e] }, cores: { zebraB: 0xd8246a, chao: 0x98b85c, chao2: 0x7fa04c, calcada: 0xe4cca8, ceu: 0xfaf0e4, ceuAlto: 0x4a90d4 }, sol: [80, 125, 80], luz: { geral: 2.3 },
    predios: { semente: 831, n: 140, alto: 12, estilo: 'colonial', cores: [0xf4b83a, 0xe0607a, 0x3aa0b4, 0xf08a4a, 0xf4e4c4, 0x9a6ab4] }, ruaArborizada: { passo: 14, especies: ['jacaranda', 'arbusto', 'mangueira', 'arbusto'] }, mata: ['jacaranda', 'mangueira', 'arbusto'], fundo: ['arbusto', 'mangueira', 'capim'], serra: { altos: [16, 28, 46], cores: [0x7a9468, 0x8a9a94, 0x98a4b4], neve: [0, 0, 1] }, voam: { tipo: 'ave', n: 12 },
    item: { tipo: 'caveirinha', nome: 'caveirinha', cores: [0xfffaf0, 0xe0408a] }, especial: { tipo: 'sombreiroMex', nome: 'Sombreiro' }, caixa: { cores: [0xe0408a, 0xf8c830] }, carrinho: { tipo: 'venda', cores: [0xe0408a, 0xf8c830, 0x2fa85a] },
    tesouro: { tipo: 'axolote', nome: 'Axolote' },
    perguntas: [
      { p: 'Onde a Cidade do México foi construída?', o: ['Numa ilha de um lago', 'Dentro de um vulcão', 'Na areia da praia'], c: 0, e: 'A capital dos astecas se chamava Tenochtitlán e ficava no meio da água.' },
      { p: 'Que flor laranja guia a visita no Dia dos Mortos?', o: ['A rosa', 'A cempasúchil', 'O girassol'], c: 1, e: 'É uma prima do cravo-de-defunto. O nome quer dizer vinte flores, na língua dos astecas.' },
      { p: 'O que o axolote consegue fazer?', o: ['Voar', 'Cantar ópera', 'Fazer crescer a pata de novo'], c: 2, e: 'Patas, rabo e até pedaços do coração! Os cientistas querem descobrir como.' },
    ],
    figurinhas: [
      { id: 'mx-caveira', m: 'caveirinha', tipo: 'Costume', nome: 'Caveirinha de açúcar', t: 'No Dia dos Mortos, 1 e 2 de novembro, as famílias enfeitam altares e lembram com alegria de quem partiu.' },
      { id: 'mx-sombreiro', m: 'sombreiroMex', tipo: 'Música', nome: 'Mariachi', t: 'Violinos, trompetes e violões, com roupa bordada e chapelão. A Unesco reconheceu essa música em 2011.' },
      { id: 'mx-templo', m: 'temploMaior', tipo: 'Monumento', nome: 'Templo Maior', t: 'A grande pirâmide dos astecas. No alto, uma capela para o deus da guerra e outra para o da chuva.' },
      { id: 'mx-barco', m: 'trajineras', tipo: 'Costume', nome: 'Trajineras', t: 'Barcos coloridos passeiam pelos canais de Xochimilco, entre hortas feitas sobre a água há séculos.' },
      { id: 'mx-aguia', m: 'aguiaCacto', tipo: 'Lenda', nome: 'A águia no cacto', t: 'É o desenho no meio da bandeira do México. Mostra o sinal que os astecas procuravam.' },
      { id: 'mx-axolote', m: 'axolote', tipo: 'Tesouro', nome: 'Axolote', tesouro: true, t: 'Só vive solto nos canais de Xochimilco e está quase sumindo. Aparece na nota de 50 pesos.' },
    ],
  },
  {
    ...R, id: 'chichen-itza', numero: 84, dif: .76, nome: 'Chichén Itzá', uf: 'MEX', estado: 'Península de Iucatã, México', rivais: 0.807, musica: 'marimbaMaia',
    cartao: [
      'É uma cidade dos maias. O nome quer dizer: na boca do poço dos Itzás.',
      'A pirâmide é um calendário de pedra, com 365 degraus.',
      'Os maias não sumiram: hoje são milhões de pessoas e falam mais de 28 línguas.',
    ],
    dicaTesouro: 'Uma pena verde muito comprida brilha na trilha de terra.',
    pista: { largura: 12.4, pontos: [[150, 0], [150, 46], [150, 79], [121, 93], [85, 104], [61, 88], [25, 16], [-40, 36], [-57, 85], [-112, 142], [-187, 102], [-171, 63], [-141, 53], [-103, 30], [-98, 14], [-102, -23], [-164, -51], [-174, -105], [-147, -123], [-130, -129], [-47, -157], [-1, -131], [72, -99], [117, -120], [149, -97], [150, -46]] },
    atalhos: [{ nome: 'Caminho branco', largura: 9, piso: 'pedra', pontos: [[99, 102], [45, 153], [-33, 170], [-107, 141]] }, { nome: 'Trilha da selva', largura: 8, piso: 'terra', pontos: [[-189, 89], [-222, 28], [-218, -46], [-174, -105]] }],
    aguas: [], urbano: .15, nRampas: 4, nPocas: 2,
    marcos: [{ tipo: 'piramideKukulcan', x: -28, z: -52 }, { tipo: 'jogoBola', x: 92, z: 24 }, { tipo: 'cenote', x: 4, z: 100 }, { tipo: 'caracol', x: 76, z: -30 }, { tipo: 'temploGuerreiros', x: -100, z: -84 }, { tipo: 'casaMaia', x: 116, z: 156 }, { tipo: 'selvaQuetzal', x: -164, z: 4 }],
    paineis: ['CHICHÉN ITZÁ', 'TERRA DOS MAIAS', 'IUCATÃ', 'ATLAS GT'], portico: { s: 0, cores: [0x0a8a68, 0xf4e4c4, 0xc8402e] }, cores: { zebraB: 0x0a8a68, chao: 0x86b454, chao2: 0x6a9c44, mato: 0x4f8a38, terra: 0xc89a68, calcada: 0xe8dcc0, ceu: 0xf0f6ee, ceuAlto: 0x3a98d8 }, sol: [70, 125, 95],
    predios: { semente: 842, n: 12, alto: 5, estilo: 'colonial', cores: [0xf4ecd8, 0xecdcb8, 0xf0d8a0] }, ruaArborizada: { passo: 16, especies: ['palmeira', 'arbusto', 'mangueira', 'arbusto'] }, mata: ['samauma', 'mangueira', 'palmeira', 'arbusto'], fundo: ['mangueira', 'palmeira', 'arbusto'], serra: { altos: [6, 9, 12], cores: [0x5a8a48, 0x6a9860, 0x84a884], neve: [0, 0, 0] }, voam: { tipo: 'arara', n: 7 },
    item: { tipo: 'espigaCores', nome: 'milho colorido', cores: [0xf8c830, 0x9a2a3a] }, especial: { tipo: 'bolaBorracha', nome: 'Bola de borracha maia' }, caixa: { cores: [0x0a8a68, 0xf4e4c4] }, carrinho: { tipo: 'venda', cores: [0x0a8a68, 0xf4e4c4, 0xf8c830] },
    tesouro: { tipo: 'quetzalito', nome: 'Quetzal' },
    perguntas: [
      { p: 'O que aparece na escada da pirâmide no começo da primavera?', o: ['A sombra de uma serpente', 'Um arco-íris de noite', 'Neve'], c: 0, e: 'O sol desenha triângulos de sombra, e parece que uma cobra desce os degraus.' },
      { p: 'Com que parte do corpo se jogava a bola?', o: ['Com o nariz', 'Com o quadril', 'Com a orelha'], c: 1, e: 'E a bola de borracha podia pesar até uns 4 quilos. Haja força!' },
      { p: 'O que os maias usavam como dinheiro?', o: ['Conchas de plástico', 'Folhas de papel', 'Sementes de cacau'], c: 2, e: 'Tinha até quem fizesse semente de cacau falsa para enganar os outros.' },
    ],
    figurinhas: [
      { id: 'ci-milho', m: 'espigaCores', tipo: 'Comida', nome: 'Milho', t: 'Era a base da comida dos maias e vem em várias cores: amarelo, branco, vermelho e azul.' },
      { id: 'ci-bola', m: 'bolaBorracha', tipo: 'História', nome: 'Bola de borracha', t: 'Os povos daqui já jogavam com bolas de borracha há mais de 3.600 anos.' },
      { id: 'ci-piramide', m: 'piramideKukulcan', tipo: 'Monumento', nome: 'Pirâmide de Kukulcán', t: 'Bata palmas na frente da escada: o eco lembra o canto do quetzal. Dentro há uma pirâmide mais antiga.' },
      { id: 'ci-quadra', m: 'jogoBola', tipo: 'Monumento', nome: 'Grande quadra', t: 'É maior que um campo de futebol. Os aros de pedra ficam a uns 6 metros do chão.' },
      { id: 'ci-cenote', m: 'cenote', tipo: 'Natureza', nome: 'Cenote', t: 'Poço natural de água doce, que aparece quando o teto de uma caverna desaba. Os maias o achavam sagrado.' },
      { id: 'ci-quetzal', m: 'quetzalito', tipo: 'Tesouro', nome: 'Quetzal', tesouro: true, t: 'Vive nas montanhas úmidas, mais ao sul. A cauda pode passar de 80 centímetros, e era proibido matá-lo.' },
    ],
  },
];
