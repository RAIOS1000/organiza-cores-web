// Carrinhos próprios (nenhum modelo real). v = velocidade, g = curva, t = turbo, terra = fora do asfalto.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Massa } from './massa.js';
import { lim, mist, sorteio } from './pista.js';
import { corpoGeada } from './geada.js';
import { montaLeds } from './led.js';
import { aplicaTinta } from './tinta.js';
export const CARROS = [
  { id: 'cerradinho', nome: 'Cerradinho GT', preco: 0, st: { v: 1, g: 1, t: 1, terra: 1 }, d: 'Compacto e equilibrado. Bom para começar.' },
  { id: 'poeira', nome: 'Poeira GT', preco: 40, st: { v: .985, g: 1.03, t: 1, terra: 1.3 }, d: 'GT de rali: quase não perde velocidade fora do asfalto.' },
  { id: 'vento', nome: 'Vento GT', preco: 60, st: { v: 1, g: 1.1, t: 1, terra: 1.1 }, d: 'Leve, com motor no meio. Vira mais fácil.' },
  { id: 'boiadeira', nome: 'Boiadeira GT', preco: 80, st: { v: 1.01, g: .98, t: 1.18, terra: 1.1 }, d: 'Capô longo e motorzão: o turbo mais forte.' },
  { id: 'faisca', nome: 'Faísca GT', preco: 120, st: { v: 1.045, g: 1.02, t: 1.05, terra: .9 }, d: 'Carro de corrida puro. O mais rápido no asfalto.' },
  { id: 'sagui', nome: 'Sagui', preco: 30, st: { v: .982, g: 1.09, t: 1.04, terra: 1, ac: 1.12 }, d: 'Pequeno e esperto: arranca na frente e vira num lenço.' },
  { id: 'tatu', nome: 'Tatu 4x4', preco: 50, st: { v: .975, g: 1, t: 1.05, terra: 1.55, ac: 1.05 }, d: 'Jipe de trilha. Terra e grama quase não seguram ele.' },
  { id: 'jangada', nome: 'Jangada Speedster', preco: 70, st: { v: 1.005, g: 1.08, t: 1.03, terra: 1, ac: 1.05 }, d: 'Baixinho de passeio, gostoso de curva.' },
  { id: 'trio', nome: 'Trio Elétrico', preco: 90, st: { v: 1.005, g: 1, t: 1.16, terra: 1.05 }, d: 'Perua com paredão de som. Enche o turbo depressa.' },
  { id: 'caatinga', nome: 'Caatinga Rali', preco: 100, st: { v: 1.01, g: 1.05, t: 1.05, terra: 1.38, ac: 1.06 }, d: 'Rali de verdade: rápido no asfalto e na terra.' },
  { id: 'calango', nome: 'Calango V8', preco: 110, st: { v: 1.022, g: .97, t: 1.22, terra: .95, ac: 1.15 }, d: 'Motor saltando do capô. Bruto na reta.' },
  { id: 'minuano', nome: 'Minuano Elétrico', preco: 130, st: { v: 1.025, g: 1.05, t: 1, terra: .95, ac: 1.35 }, d: 'Elétrico: a melhor arrancada de todas.' },
  { id: 'carcara', nome: 'Carcará', preco: 160, st: { v: 1.045, g: 1.07, t: 1.08, terra: .92, ac: 1.1 }, d: 'Superesportivo em cunha, afiado na curva.' },
  { id: 'pororoca', nome: 'Pororoca Protótipo', preco: 200, st: { v: 1.055, g: 1.1, t: 1.05, terra: .85, ac: 1.1 }, d: 'Feito para corridas longas, com barbatana.' },
  { id: 'onca', nome: 'Onça Hiper', preco: 250, st: { v: 1.065, g: 1.08, t: 1.15, terra: .95, ac: 1.2 }, d: 'O topo da garagem.' },
  { id: 'pantaneiro', nome: 'Pantaneiro', preco: 0, premio: 'centroOeste', st: { v: 1, g: 1, t: 1.12, terra: 1.45, ac: 1.05 }, d: 'Picape envenenada, forte fora da pista.' },
  { id: 'boto', nome: 'Boto', preco: 0, premio: 'norte', st: { v: 1.025, g: 1.04, t: 1.1, terra: 1, ac: 1 }, d: 'Cauda longa que corta o vento.' },
  { id: 'arraia', nome: 'Arraia', preco: 0, premio: 'nordeste', st: { v: 1.03, g: 1.1, t: 1.04, terra: .95, ac: 1.05 }, d: 'Largo e colado no chão.' },
  { id: 'garoa', nome: 'Garoa Drift', preco: 0, premio: 'sudeste', st: { v: 1.025, g: 1.08, t: 1.2, terra: .95, ac: 1.08 }, d: 'Nasceu para derrapar e encher o turbo.' },
  { id: 'gralha', nome: 'Gralha Turismo', preco: 0, premio: 'sul', st: { v: 1.04, g: 1.07, t: 1.06, terra: 1, ac: 1.08 }, d: 'Carro de turismo, bom em tudo.' },
  { id: 'candango', nome: 'Candango Futuro', preco: 0, premio: 'final', st: { v: 1.05, g: 1.08, t: 1.12, terra: 1.05, ac: 1.12 }, d: 'O carro dos anos 60 como sonhavam que seria hoje.' },
  { id: 'hornero', nome: 'Hornero', preco: 0, premio: 'argentina', st: { v: 1.045, g: 1.09, t: 1.1, terra: 1.15, ac: 1.1 }, d: 'Nome do joão-de-barro, a ave nacional da Argentina.' },
  { id: 'tero', nome: 'Tero', preco: 0, premio: 'uruguai', st: { v: 1.055, g: 1.12, t: 1.08, terra: 1.08, ac: 1.14 }, d: 'Nome do quero-quero, a ave nacional do Uruguai. Leve e ligeiro.' },
  { id: 'condor', nome: 'Cóndor', preco: 0, premio: 'chile', st: { v: 1.06, g: 1.1, t: 1.17, terra: 1.12, ac: 1.12 }, d: 'Tem o nome da ave que está no brasão do Chile. Plana na reta e sobe serra sem cansar.' },
  { id: 'panambi', nome: 'Panambi', preco: 0, premio: 'paraguai', st: { v: 1.062, g: 1.14, t: 1.1, terra: 1.06, ac: 1.16 }, d: 'Quer dizer borboleta em guarani. Leve, pousa em cada curva.' },
  { id: 'illimani', nome: 'Illimani', preco: 0, premio: 'bolivia', st: { v: 1.064, g: 1.11, t: 1.18, terra: 1.2, ac: 1.14 }, d: 'Nome da montanha que guarda La Paz. Forte na terra e no ar fino da altura.' },
  { id: 'inti', nome: 'Inti', preco: 0, premio: 'peru', st: { v: 1.092, g: 1.12, t: 1.14, terra: 1.1, ac: 1.12 }, d: 'Inti é o Sol, na língua quéchua. Baixinho, comprido e veloz na reta.' },
  { id: 'chimborazo', nome: 'Chimborazo', preco: 0, premio: 'equador', st: { v: 1.078, g: 1.13, t: 1.16, terra: 1.22, ac: 1.16 }, d: 'Nome da montanha mais alta do Equador. Largo, firme e bom de terra.' },
  { id: 'cocora', nome: 'Cocora', preco: 0, premio: 'colombia', st: { v: 1.086, g: 1.15, t: 1.13, terra: 1.16, ac: 1.15 }, d: 'Nome do vale das palmeiras mais altas do mundo. Esguio, macio nas curvas.' },
  { id: 'turpial', nome: 'Turpial', preco: 0, premio: 'venezuela', st: { v: 1.09, g: 1.14, t: 1.16, terra: 1.12, ac: 1.16 }, d: 'Nome da ave que canta pela Venezuela. Leve, atrevido e rápido na saída.' },
  { id: 'kaieteur', nome: 'Kaieteur', preco: 0, premio: 'guianas', st: { v: 1.092, g: 1.16, t: 1.12, terra: 1.18, ac: 1.14 }, d: 'Nome da cachoeira que despenca 226 metros. Largo, firme e valente na terra.' },
  { id: 'caravela', nome: 'Caravela', preco: 0, premio: 'portugal', st: { v: 1.1, g: 1.15, t: 1.14, terra: 1.14, ac: 1.13 }, d: 'Nome dos navios portugueses que cruzavam o mar. Embala e não quer mais parar.' },
  { id: 'duende', nome: 'Duende', preco: 0, premio: 'espanha', st: { v: 1.088, g: 1.18, t: 1.16, terra: 1.1, ac: 1.17 }, d: 'No flamenco, duende é a emoção que arrepia. Nervoso, colado no chão.' },
  { id: 'etoile', nome: 'Étoile', preco: 0, premio: 'franca', st: { v: 1.105, g: 1.16, t: 1.15, terra: 1.1, ac: 1.15 }, d: 'Quer dizer estrela, em francês. Elegante parada e muito rápida em curva aberta.' },
  { id: 'lupa', nome: 'Lupa', preco: 0, premio: 'italia', st: { v: 1.11, g: 1.15, t: 1.17, terra: 1.12, ac: 1.14 }, d: 'Quer dizer loba, em italiano, como a da lenda de Roma. Uiva quando o turbo entra.' },
  { id: 'londinium', nome: 'Londinium', preco: 0, premio: 'inglaterra', st: { v: 1.112, g: 1.15, t: 1.16, terra: 1.12, ac: 1.16 }, d: 'O nome romano de Londres. Capô comprido, elegância de cavalheiro e motor de trovão.' },
  { id: 'tulp', nome: 'Tulp', preco: 0, premio: 'holanda', st: { v: 1.104, g: 1.18, t: 1.15, terra: 1.14, ac: 1.17 }, d: 'Quer dizer tulipa, em holandês. Baixinho, leve e grudado nas curvas dos diques.' },
  { id: 'schwan', nome: 'Schwan', preco: 0, premio: 'alemanha', st: { v: 1.114, g: 1.17, t: 1.15, terra: 1.13, ac: 1.16 }, d: 'Quer dizer cisne, em alemão, como no castelo do rei Luís. Desliza sem fazer esforço.' },
  { id: 'meltemi', nome: 'Meltemi', preco: 0, premio: 'grecia', st: { v: 1.108, g: 1.16, t: 1.18, terra: 1.15, ac: 1.17 }, d: 'Nome do vento forte que sopra no mar Egeu no verão. Leve e cheio de turbo.' },
  { id: 'yildiz', nome: 'Yildiz', preco: 0, premio: 'turquia', st: { v: 1.116, g: 1.17, t: 1.17, terra: 1.16, ac: 1.16 }, d: 'Quer dizer estrela, em turco, como a da bandeira. Firme no asfalto e na poeira da Capadócia.' },
  { id: 'nordlys', nome: 'Nordlys', preco: 0, premio: 'nordicos', st: { v: 1.118, g: 1.18, t: 1.16, terra: 1.17, ac: 1.17 }, d: 'Quer dizer luz do norte: é o nome da aurora boreal em norueguês. Gruda na pista até no frio.' },
  { id: 'quetzal', nome: 'Quetzal', preco: 0, premio: 'mexico', st: { v: 1.12, g: 1.17, t: 1.18, terra: 1.18, ac: 1.16 }, d: 'Tem o nome da ave sagrada de cauda verde e comprida. Leve na selva e rápido na avenida.' },
  { id: 'havasu', nome: 'Havasu', preco: 0, premio: 'eua', st: { v: 1.122, g: 1.18, t: 1.17, terra: 1.19, ac: 1.16 }, d: 'Leva o nome da água azul-esverdeada do cânion. Nasceu para a poeira vermelha.' },
  { id: 'erable', nome: 'Érable', preco: 0, premio: 'canada', st: { v: 1.124, g: 1.19, t: 1.17, terra: 1.2, ac: 1.16 }, d: 'O nome é bordo, a árvore da folha vermelha, em francês. Firme na neve e na névoa.' },
  { id: 'zunzun', nome: 'Zunzún', preco: 0, premio: 'cubapanama', st: { v: 1.126, g: 1.18, t: 1.19, terra: 1.18, ac: 1.17 }, d: 'É como se chama o beija-flor em Cuba. Pequeno no nome, ligeiro na largada.' },
  { id: 'khepri', nome: 'Khepri', preco: 0, premio: 'egito', st: { v: 1.128, g: 1.18, t: 1.18, terra: 1.2, ac: 1.17 }, d: 'O besouro que empurrava o Sol, na lenda egípcia. Brilha como pedra azul e não afunda na areia.' },
  { id: 'zellij', nome: 'Zellij', preco: 0, premio: 'marrocos', st: { v: 1.126, g: 1.2, t: 1.18, terra: 1.19, ac: 1.17 }, d: 'É o nome do mosaico de azulejos do Marrocos. Encaixa certinho em cada curva.' },
  { id: 'duma', nome: 'Duma', preco: 0, premio: 'safari', st: { v: 1.13, g: 1.18, t: 1.2, terra: 1.21, ac: 1.19 }, d: 'Duma é guepardo em suaíli, o bicho mais rápido em terra firme. Arranca num pulo e adora chão de savana.' },
  { id: 'protea', nome: 'Protea', preco: 0, premio: 'africadosul', st: { v: 1.128, g: 1.21, t: 1.19, terra: 1.19, ac: 1.18 }, d: 'Leva o nome da flor nacional da África do Sul, que brota de novo depois do fogo. Nunca desiste de uma curva.' },
  { id: 'kitsune', nome: 'Kitsune', preco: 0, premio: 'japao', st: { v: 1.131, g: 1.215, t: 1.2, terra: 1.18, ac: 1.185 }, d: 'Kitsune é raposa em japonês, a mensageira dos santuários de Inari. Passa pelas curvas sem fazer barulho.' },
  { id: 'huolong', nome: 'Huolong', preco: 0, premio: 'china', st: { v: 1.133, g: 1.18, t: 1.23, terra: 1.2, ac: 1.19 }, d: 'Huolong quer dizer dragão de fogo em mandarim. O turbo dele acende como festa de Ano-Novo.' },
  { id: 'mayura', nome: 'Mayura', preco: 0, premio: 'asiasul', st: { v: 1.135, g: 1.205, t: 1.21, terra: 1.22, ac: 1.19 }, d: 'Mayura é pavão em sânscrito, uma língua antiga da Índia. Abre a asa e desfila na frente de todo mundo.' },
  { id: 'pounamu', nome: 'Pounamu', preco: 0, premio: 'oceania', st: { v: 1.137, g: 1.2, t: 1.22, terra: 1.26, ac: 1.2 }, d: 'Pounamu é a pedra verde da Nova Zelândia, um tesouro para o povo māori. Duro na queda em qualquer chão.' },
  // supercarros: não se compram; só saem para quem passa na prova da história da cidade (prova.js)
  { id: 'lobo', nome: 'Lobo-Guará', preco: 0, super: 'goiania', st: { v: 1.072, g: 1.1, t: 1.14, terra: 1.15, ac: 1.22 }, d: 'Pernas longas e corpo cor de Cerrado. Dispara na reta e ainda encara a terra.' },
  { id: 'boiuna', nome: 'Boiúna', preco: 0, super: 'manaus', art: 'a', st: { v: 1.078, g: 1.13, t: 1.15, terra: 1, ac: 1.18 }, d: 'A cobra-grande dos rios em forma de supercarro. Desliza pelas curvas.' },
  { id: 'dende', nome: 'Dendê', preco: 0, super: 'salvador', st: { v: 1.084, g: 1.1, t: 1.26, terra: .98, ac: 1.22 }, d: 'Ferve no turbo como azeite na panela.' },
  { id: 'tesourao', nome: 'Tesourão', preco: 0, super: 'rio-de-janeiro', st: { v: 1.09, g: 1.14, t: 1.14, terra: .95, ac: 1.22 }, d: 'Tem o nome da ave que plana sobre o mar do Rio. Asa dupla e muita aderência.' },
  { id: 'geada', nome: 'Geada', preco: 0, super: 'curitiba', art: 'a', maximo: 1, foguete: 1, st: { v: 1.155, g: 1.24, t: 1.4, terra: 1.74, ac: 1.8 }, d: 'O mais potente de todos. Já vem com todas as peças no máximo, empina na arrancada e o turbo é um foguete.' },
];
export const PINTURAS = [
  { id: 'terra', nome: 'Vermelho-terra', cor: 0xd8412f, preco: 0 }, { id: 'ipe', nome: 'Amarelo-ipê', cor: 0xffc21a, preco: 0 },
  { id: 'arara', nome: 'Azul-arara', cor: 0x2277d4, preco: 5 }, { id: 'pequi', nome: 'Verde-pequi', cor: 0x5fae35, preco: 5 }, { id: 'flor', nome: 'Rosa-ipê', cor: 0xee6fa6, preco: 10 },
  { id: 'noite', nome: 'Azul-noite', cor: 0x2b3566, preco: 10 }, { id: 'algodao', nome: 'Branco-algodão', cor: 0xf7f2e6, preco: 10 }, { id: 'ouro', nome: 'Ouro', cor: 0xe5a92a, preco: 50, brilho: 1 },
  { id: 'jabuticaba', nome: 'Preto-jabuticaba', cor: 0x1b1420, preco: 10 }, { id: 'caju', nome: 'Laranja-caju', cor: 0xf47a1f, preco: 5 }, { id: 'mata', nome: 'Verde-mata', cor: 0x14603a, preco: 5 }, { id: 'mar', nome: 'Turquesa-mar', cor: 0x17b3b0, preco: 10 },
  { id: 'jambo', nome: 'Vinho-jambo', cor: 0x7a1836, preco: 10 }, { id: 'acai', nome: 'Roxo-açaí', cor: 0x5a2a86, preco: 10 }, { id: 'limao', nome: 'Verde-limão', cor: 0xa8d61e, preco: 10 }, { id: 'aco', nome: 'Cinza-aço', cor: 0x7d8792, preco: 10, brilho: 1 }, { id: 'cobre', nome: 'Cobre', cor: 0xb3622e, preco: 25, brilho: 1 }, { id: 'prata', nome: 'Prata-lua', cor: 0xc9d0d8, preco: 25, brilho: 1 },
  // cores dos supercarros: passam de uma cor (frente) a outra (traseira) e só existem no próprio carro
  { id: 'cerrado', nome: 'Pôr do sol', cor: 0xff8a1f, cor2: 0xb01530, fio: '#ffd23f', preco: 0, so: 'lobo' },
  { id: 'dourado', nome: 'Capim dourado', cor: 0xf3c545, cor2: 0x7a3a10, fio: '#fff0b0', preco: 0, so: 'lobo' },
  { id: 'roxa', nome: 'Terra roxa', cor: 0x6b1f2e, cor2: 0xf0702a, fio: '#ffb347', preco: 0, so: 'lobo' },
  { id: 'escama', nome: 'Escama viva', cor: 0x18d68c, cor2: 0x0a2f6b, fio: '#8effd8', preco: 0, so: 'boiuna' },
  { id: 'negro', nome: 'Rio Negro', cor: 0x1a1322, cor2: 0x0fa38c, fio: '#35f0c8', preco: 0, so: 'boiuna' },
  { id: 'regia', nome: 'Vitória-régia', cor: 0xf77fc0, cor2: 0x1c7a48, fio: '#ffe08a', preco: 0, so: 'boiuna' },
  { id: 'azeite', nome: 'Azeite quente', cor: 0xffb000, cor2: 0xd0200f, fio: '#fff1a0', preco: 0, so: 'dende' },
  { id: 'fitas', nome: 'Fitas', cor: 0xe6237c, cor2: 0xff9a1f, fio: '#ffe14a', preco: 0, so: 'dende' },
  { id: 'bahia', nome: 'Mar da Bahia', cor: 0x0b4fd0, cor2: 0x17dcc0, fio: '#ffd23f', preco: 0, so: 'dende' },
  { id: 'papo', nome: 'Papo vermelho', cor: 0x14141b, cor2: 0xe8112a, fio: '#ff5a4a', preco: 0, so: 'tesourao' },
  { id: 'guanabara', nome: 'Fim de tarde', cor: 0x4a2ad0, cor2: 0xff6f91, fio: '#ffd0a0', preco: 0, so: 'tesourao' },
  { id: 'calcada', nome: 'Calçadão', cor: 0xf7f6f0, cor2: 0x15161c, fio: '#9aa0aa', preco: 0, so: 'tesourao' },
  { id: 'gelo', nome: 'Gelo da manhã', cor: 0xf0f9ff, cor2: 0x2f86ff, fio: '#8fe0ff', preco: 0, so: 'geada' },
  { id: 'aurora', nome: 'Aurora', cor: 0x5fe6e0, cor2: 0xa04dff, fio: '#f3d0ff', preco: 0, so: 'geada' },
  { id: 'inverno', nome: 'Noite de inverno', cor: 0x0c1646, cor2: 0x25d0ff, fio: '#bff4ff', preco: 0, so: 'geada' },
  { id: 'barro', nome: 'Barro do ninho', cor: 0xc8713a, cor2: 0x5a2c18, fio: '#ffe2b0', preco: 0, so: 'hornero' },
  { id: 'celeste', nome: 'Céu do pampa', cor: 0x6fb6ea, cor2: 0xf4f8ff, fio: '#ffc93a', preco: 0, so: 'hornero' },
  { id: 'jacaranda', nome: 'Jacarandá em flor', cor: 0x8a63dc, cor2: 0x2c1f5c, fio: '#e6d4ff', preco: 0, so: 'hornero' },
  { id: 'penas', nome: 'Penas do tero', cor: 0x8f8a92, cor2: 0x15151c, fio: '#ff5a44', preco: 0, so: 'tero' },
  { id: 'ceibo', nome: 'Flor de ceibo', cor: 0xe01f3c, cor2: 0x5a0a22, fio: '#ffb0a0', preco: 0, so: 'tero' },
  { id: 'solmaio', nome: 'Sol de maio', cor: 0xffc21a, cor2: 0x2f6fd0, fio: '#ffffff', preco: 0, so: 'tero' },
  { id: 'lava', nome: 'Lava acesa', cor: 0xff4a12, cor2: 0x241318, fio: '#ffc21a', preco: 0, so: 'condor' },
  { id: 'copihue', nome: 'Copihue', cor: 0xd01846, cor2: 0x1f6a3e, fio: '#ffd0dc', preco: 0, so: 'condor' },
  { id: 'deserto', nome: 'Noite do deserto', cor: 0x2a2a7a, cor2: 0xe88a5a, fio: '#fff0b0', preco: 0, so: 'condor' },
  { id: 'renda', nome: 'Renda ñandutí', cor: 0xff3f8e, cor2: 0x1590d8, fio: '#ffe04a', preco: 0, so: 'panambi' },
  { id: 'tajy', nome: 'Tajy em flor', cor: 0xf7a8d2, cor2: 0x7a2458, fio: '#fff0f8', preco: 0, so: 'panambi' },
  { id: 'missoes', nome: 'Pedra das missões', cor: 0xb5502e, cor2: 0x2f6a4a, fio: '#ffd9a0', preco: 0, so: 'panambi' },
  { id: 'aguayo', nome: 'Tecido aguayo', cor: 0x8a1fae, cor2: 0x18a85a, fio: '#ff5fb0', preco: 0, so: 'illimani' },
  { id: 'espelho', nome: 'Espelho do sal', cor: 0xeaf4fb, cor2: 0xf28fb4, fio: '#4fb4e8', preco: 0, so: 'illimani' },
  { id: 'titicaca', nome: 'Azul Titicaca', cor: 0x0d4a9c, cor2: 0xe8c04a, fio: '#ffffff', preco: 0, so: 'illimani' },
  { id: 'ourodosol', nome: 'Ouro do Sol', cor: 0xf6b81a, cor2: 0xc21f1a, fio: '#fff4b0', preco: 0, so: 'inti' },
  { id: 'nevoa', nome: 'Névoa de Machu Picchu', cor: 0x2f7a4c, cor2: 0xdfeae6, fio: '#a8ffcf', preco: 0, so: 'inti' },
  { id: 'linhas', nome: 'Linhas de Nazca', cor: 0xa8542e, cor2: 0xf2dcae, fio: '#ffe9c0', preco: 0, so: 'inti' },
  { id: 'peazul', nome: 'Pé azul', cor: 0x1fa4ea, cor2: 0xfbf6ea, fio: '#ffb52e', preco: 0, so: 'chimborazo' },
  { id: 'cupula', nome: 'Cúpula de Cuenca', cor: 0x1f55c4, cor2: 0xd8825a, fio: '#ffffff', preco: 0, so: 'chimborazo' },
  { id: 'cacaufino', nome: 'Cacau fino', cor: 0x5a2a18, cor2: 0xe8a83a, fio: '#ffe6b0', preco: 0, so: 'chimborazo' },
  { id: 'esmeralda', nome: 'Esmeralda dos Andes', cor: 0x0a9a62, cor2: 0xf0cc5a, fio: '#ffd84a', preco: 0, so: 'cocora' },
  { id: 'ouromuisca', nome: 'Ouro muísca', cor: 0xd69a1c, cor2: 0x14403c, fio: '#fff0b0', preco: 0, so: 'cocora' },
  { id: 'cafecereja', nome: 'Café cereja', cor: 0xb0142c, cor2: 0x2a6a38, fio: '#ffd9a0', preco: 0, so: 'cocora' },
  { id: 'araguaney', nome: 'Ouro do araguaney', cor: 0xffb80a, cor2: 0x17171c, fio: '#ffffff', preco: 0, so: 'turpial' },
  { id: 'rosatepui', nome: 'Rosa do tepui', cor: 0xd8607a, cor2: 0x5a2a4a, fio: '#ffe0c8', preco: 0, so: 'turpial' },
  { id: 'araracaracas', nome: 'Arara de Caracas', cor: 0x0a6ad8, cor2: 0xffb010, fio: '#ffffff', preco: 0, so: 'turpial' },
  { id: 'radourada', nome: 'Rã dourada', cor: 0xe8a000, cor2: 0x1c4a24, fio: '#fff2b0', preco: 0, so: 'kaieteur' },
  { id: 'madeiraecal', nome: 'Madeira e cal', cor: 0xf4f0e6, cor2: 0x24543c, fio: '#c8402a', preco: 0, so: 'kaieteur' },
  { id: 'angisa', nome: 'Angisa', cor: 0xc81a78, cor2: 0xf4b81a, fio: '#ffffff', preco: 0, so: 'kaieteur' },
  { id: 'azulejo', nome: 'Azulejo', cor: 0x1f58b8, cor2: 0xf4f8ff, fio: '#f4d060', preco: 0, so: 'caravela' },
  { id: 'galobarcelos', nome: 'Galo de Barcelos', cor: 0x18181e, cor2: 0xe0241c, fio: '#f9d030', preco: 0, so: 'caravela' },
  { id: 'cravodeabril', nome: 'Cravo de abril', cor: 0xe01c30, cor2: 0x0a6a3c, fio: '#ffffff', preco: 0, so: 'caravela' },
  { id: 'romaespanha', nome: 'Romã', cor: 0xb8102c, cor2: 0xf08a7a, fio: '#ffe8c0', preco: 0, so: 'duende' },
  { id: 'mosaico', nome: 'Mosaico', cor: 0x18a0a8, cor2: 0xf49a28, fio: '#ffffff', preco: 0, so: 'duende' },
  { id: 'noiteflamenca', nome: 'Noite flamenca', cor: 0x2a1434, cor2: 0xe8203a, fio: '#f8c848', preco: 0, so: 'duende' },
  { id: 'noiteparis', nome: 'Noite de Paris', cor: 0x14204c, cor2: 0xf4d070, fio: '#ffffff', preco: 0, so: 'etoile' },
  { id: 'lavanda', nome: 'Lavanda', cor: 0x8a6ad0, cor2: 0xf4ecd8, fio: '#4a7a3a', preco: 0, so: 'etoile' },
  { id: 'vitralfrances', nome: 'Vitral', cor: 0x2450b8, cor2: 0xd8284a, fio: '#f8d860', preco: 0, so: 'etoile' },
  { id: 'imperador', nome: 'Imperador', cor: 0x7a1034, cor2: 0xe8b848, fio: '#fff0c8', preco: 0, so: 'lupa' },
  { id: 'mascarada', nome: 'Mascarada', cor: 0xf8f4ea, cor2: 0x1c1a24, fio: '#d8242e', preco: 0, so: 'lupa' },
  { id: 'lagoaveneza', nome: 'Lagoa', cor: 0x1a8a90, cor2: 0xf08a6a, fio: '#fff0d8', preco: 0, so: 'lupa' },
  { id: 'nevoatamisa', nome: 'Névoa do Tâmisa', cor: 0x9aa8b0, cor2: 0x24343c, fio: '#e8d8a0', preco: 0, so: 'londinium' },
  { id: 'cabine', nome: 'Cabine vermelha', cor: 0xd0141e, cor2: 0x4a0810, fio: '#fff4d8', preco: 0, so: 'londinium' },
  { id: 'solsticio', nome: 'Solstício', cor: 0xf8c050, cor2: 0x3a4a5a, fio: '#fff0b8', preco: 0, so: 'londinium' },
  { id: 'laranjareal', nome: 'Laranja real', cor: 0xff7a10, cor2: 0x1c3f88, fio: '#ffffff', preco: 0, so: 'tulp' },
  { id: 'delft', nome: 'Azul de Delft', cor: 0xf4f6f8, cor2: 0x1a48a0, fio: '#3a78d8', preco: 0, so: 'tulp' },
  { id: 'listrada', nome: 'Tulipa listrada', cor: 0xfff0e8, cor2: 0xc8143a, fio: '#f8d040', preco: 0, so: 'tulp' },
  { id: 'pratacisne', nome: 'Prata do cisne', cor: 0xeef2f8, cor2: 0x3a5c98, fio: '#c8d8f0', preco: 0, so: 'schwan' },
  { id: 'florestanegra', nome: 'Floresta Negra', cor: 0x14442e, cor2: 0x6a1a24, fio: '#f0d8a0', preco: 0, so: 'schwan' },
  { id: 'paodemel', nome: 'Pão de mel', cor: 0x9a5224, cor2: 0xf6e4c8, fio: '#ff5a6a', preco: 0, so: 'schwan' },
  { id: 'azulegeu', nome: 'Azul do Egeu', cor: 0x0a5ac8, cor2: 0xf6fbff, fio: '#8ae0ff', preco: 0, so: 'meltemi' },
  { id: 'pordosolilha', nome: 'Pôr do sol na ilha', cor: 0xff7a4a, cor2: 0x6a2a8a, fio: '#ffe08a', preco: 0, so: 'meltemi' },
  { id: 'oliva', nome: 'Folha de oliveira', cor: 0x7c9458, cor2: 0xe8dcb8, fio: '#fff4c0', preco: 0, so: 'meltemi' },
  { id: 'azulbosforo', nome: 'Azul do Bósforo', cor: 0x0e3f9e, cor2: 0x54c4f4, fio: '#ffffff', preco: 0, so: 'yildiz' },
  { id: 'rubibazar', nome: 'Rubi do bazar', cor: 0x9e1030, cor2: 0xf0b838, fio: '#ffd98a', preco: 0, so: 'yildiz' },
  { id: 'rosabalao', nome: 'Manhã de balões', cor: 0xf49aa8, cor2: 0xf8c878, fio: '#fff0d8', preco: 0, so: 'yildiz' },
  { id: 'auroraboreal', nome: 'Aurora boreal', cor: 0x0c8a74, cor2: 0x7a3ad0, fio: '#7affc0', preco: 0, so: 'nordlys' },
  { id: 'gelofogo', nome: 'Gelo e fogo', cor: 0xd8f0fa, cor2: 0xf04a18, fio: '#ff9a4a', preco: 0, so: 'nordlys' },
  { id: 'basalto', nome: 'Basalto', cor: 0x3c4048, cor2: 0x8ad0e8, fio: '#a8e8ff', preco: 0, so: 'nordlys' },
  { id: 'penaquetzal', nome: 'Pena de quetzal', cor: 0x087a58, cor2: 0xd0182c, fio: '#5affc4', preco: 0, so: 'quetzal' },
  { id: 'cempasuchil', nome: 'Cempasúchil', cor: 0xf07a08, cor2: 0x9a1470, fio: '#ffe08a', preco: 0, so: 'quetzal' },
  { id: 'obsidiana', nome: 'Obsidiana', cor: 0x16181c, cor2: 0x1aa6a0, fio: '#f4c440', preco: 0, so: 'quetzal' },
  { id: 'aguahavasu', nome: 'Água do Havasu', cor: 0x12a8b4, cor2: 0xd8683a, fio: '#e8fffa', preco: 0, so: 'havasu' },
  { id: 'poentecanion', nome: 'Poente no cânion', cor: 0xb03a28, cor2: 0xf4b46a, fio: '#fff0d0', preco: 0, so: 'havasu' },
  { id: 'cobreverde', nome: 'Cobre da Liberdade', cor: 0x5cb09a, cor2: 0xa8582c, fio: '#d8fff0', preco: 0, so: 'havasu' },
  { id: 'outonobordo', nome: 'Outono de bordo', cor: 0xd8341e, cor2: 0xf4a428, fio: '#fff0d8', preco: 0, so: 'erable' },
  { id: 'xaropedourado', nome: 'Xarope dourado', cor: 0xb8640e, cor2: 0x4a1c08, fio: '#ffe0a0', preco: 0, so: 'erable' },
  { id: 'nevoaniagara', nome: 'Névoa do Niágara', cor: 0x8ed4e0, cor2: 0x1a6a8a, fio: '#ffffff', preco: 0, so: 'erable' },
  { id: 'penazunzun', nome: 'Pena de zunzún', cor: 0x0a9ac8, cor2: 0xd81e5c, fio: '#e8fff8', preco: 0, so: 'zunzun' },
  { id: 'ravale', nome: 'Rã-dourada', cor: 0xf4b410, cor2: 0x241c14, fio: '#fff4c0', preco: 0, so: 'zunzun' },
  { id: 'coresdamola', nome: 'Cores da mola', cor: 0xc8182a, cor2: 0xf07c14, fio: '#ffe060', preco: 0, so: 'zunzun' },
  { id: 'azulescaravelho', nome: 'Azul-escaravelho', cor: 0x0c3ca0, cor2: 0x08b4a4, fio: '#ffd860', preco: 0, so: 'khepri' },
  { id: 'ourofarao', nome: 'Ouro do faraó', cor: 0xe8a81c, cor2: 0x123a78, fio: '#fff0b0', preco: 0, so: 'khepri' },
  { id: 'poentenilo', nome: 'Poente no Nilo', cor: 0xe8603c, cor2: 0x5a2058, fio: '#ffe0a8', preco: 0, so: 'khepri' },
  { id: 'mosaicomarrakech', nome: 'Mosaico de Marrakech', cor: 0x087c74, cor2: 0xe0581c, fio: '#fff4d8', preco: 0, so: 'zellij' },
  { id: 'ladeiraazul', nome: 'Ladeira azul', cor: 0x5cacf4, cor2: 0x143c9c, fio: '#ffffff', preco: 0, so: 'zellij' },
  { id: 'hortela', nome: 'Hortelã fresca', cor: 0x48c078, cor2: 0x0c4c30, fio: '#f4ffd8', preco: 0, so: 'zellij' },
  { id: 'pelodeguepardo', nome: 'Pelo de guepardo', cor: 0xf0a828, cor2: 0x2c1c10, fio: '#fff0c0', preco: 0, so: 'duma' },
  { id: 'mantomaasai', nome: 'Manto maasai', cor: 0xd0142c, cor2: 0x1c2c84, fio: '#ffffff', preco: 0, so: 'duma' },
  { id: 'marzanzibar', nome: 'Mar de Zanzibar', cor: 0x10b8c4, cor2: 0x0c4c8c, fio: '#fff8d0', preco: 0, so: 'duma' },
  { id: 'proteacoral', nome: 'Prótea em flor', cor: 0xf05c84, cor2: 0x8c1448, fio: '#ffe8ec', preco: 0, so: 'protea' },
  { id: 'casacolorida', nome: 'Casas do Bo-Kaap', cor: 0x20c0a4, cor2: 0xf04c9c, fio: '#fff870', preco: 0, so: 'protea' },
  { id: 'arcodalua', nome: 'Arco-íris da Lua', cor: 0xb8c8f0, cor2: 0x4c2c90, fio: '#a0ffe8', preco: 0, so: 'protea' },
  { id: 'raposabranca', nome: 'Raposa branca', cor: 0xfaf6f0, cor2: 0xe83c18, fio: '#ffd860', preco: 0, so: 'kitsune' },
  { id: 'folhamomiji', nome: 'Outono de Quioto', cor: 0xd83018, cor2: 0xf8b838, fio: '#fff0c0', preco: 0, so: 'kitsune' },
  { id: 'chuvacerejeira', nome: 'Chuva de cerejeira', cor: 0xffc4dc, cor2: 0x5a3a8c, fio: '#ffffff', preco: 0, so: 'kitsune' },
  { id: 'dragaodefogo', nome: 'Dragão de fogo', cor: 0xd81414, cor2: 0xffc020, fio: '#fff4a0', preco: 0, so: 'huolong' },
  { id: 'telhadoimperial', nome: 'Telhado imperial', cor: 0xf8bc1c, cor2: 0x0c6a5c, fio: '#ff6040', preco: 0, so: 'huolong' },
  { id: 'porcelanaazul', nome: 'Porcelana azul', cor: 0xf0f6fc, cor2: 0x1438a8, fio: '#80c8ff', preco: 0, so: 'huolong' },
  { id: 'caudapavao', nome: 'Cauda de pavão', cor: 0x0c48c8, cor2: 0x10b890, fio: '#ffd040', preco: 0, so: 'mayura' },
  { id: 'rosapetra', nome: 'Rosa de Petra', cor: 0xe8806c, cor2: 0x7a2440, fio: '#ffe0c0', preco: 0, so: 'mayura' },
  { id: 'lotusangkor', nome: 'Lótus de Angkor', cor: 0xf890c8, cor2: 0x1c8a5c, fio: '#fff8d0', preco: 0, so: 'mayura' },
  { id: 'pedraverde', nome: 'Pedra verde', cor: 0x0c7a50, cor2: 0x06281c, fio: '#a0ffd0', preco: 0, so: 'pounamu' },
  { id: 'recifevivo', nome: 'Recife vivo', cor: 0xff6a50, cor2: 0x10a8c8, fio: '#fff4a0', preco: 0, so: 'pounamu' },
  { id: 'folhaprateada', nome: 'Folha prateada', cor: 0xdce8e4, cor2: 0x1c5a34, fio: '#ffffff', preco: 0, so: 'pounamu' },
];


// ---- GTs originais: a lataria é uma superfície contínua gerada por seções, com pintura, vidros e faróis desenhados em cima ----
const RB = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, Math.min(w, h, d) < .22 ? 1 : 2, r), PR = 0x17171b, CZ = 0xc9ccd2, CARB = 0x1d1e23;
// z negativo é a frente. cab = [base do para-brisa, começo do teto, fim do teto, fim do vidro de trás]
// farol: 'redondo' | 'fita'; quad: 0 traseira alta (perua), 1 caçamba; dv: até onde vai o vidro do lado
export const FORMA = {
  cerradinho: { f: -2.28, t: 2.2, w: 1.04, teto: 1.42, capo: .9, bico: .66, cauda: 1.06, cab: [-.95, -.2, 1.0, 1.85], ei: [-1.4, 1.38], rr: .43, para: .05, n: '7', asa: 1, faixa: 'dupla' },
  poeira: { lan: 'redonda', f: -2.25, t: 2.2, w: 1.08, teto: 1.5, capo: .98, bico: .76, cauda: 1.12, cab: [-.85, -.12, .95, 1.8], ei: [-1.38, 1.36], rr: .48, alto: .1, para: .08, n: '27', asa: 2, faixa: 'lado', farolTeto: 1 },
  vento: { lan: 'barra', f: -2.35, t: 2.25, w: 1.08, teto: 1.2, capo: .78, bico: .5, cauda: .98, cab: [-1.2, -.35, .35, 1.35], ei: [-1.45, 1.4], rr: .43, para: .09, n: '10', asa: 1, faixa: 'cunha', boca: 1 },
  boiadeira: { lan: 'tripla', f: -2.6, t: 2.35, w: 1.09, teto: 1.34, capo: .98, bico: .78, cauda: 1.06, cab: [-.55, .1, .95, 1.75], ei: [-1.62, 1.42], rr: .45, para: .05, n: '33', asa: 1, faixa: 'dupla', bocal: 1 },
  faisca: { lan: 'barra', f: -2.6, t: 2.45, w: 1.15, teto: 1.22, capo: .8, bico: .5, cauda: .98, cab: [-.85, -.1, .6, 1.65], ei: [-1.58, 1.48], rr: .44, para: .11, n: '1', asa: 3, faixa: 'cunha', boca: 1, grelha: 1 },
  sagui: { liso: 1, farol: 'redondo', lan: 'redonda', f: -1.95, t: 1.8, w: 1, teto: 1.55, capo: .98, bico: .76, cauda: 1.08, cab: [-1.05, -.5, 1.1, 1.72], ei: [-1.24, 1.16], rr: .42, para: .05, n: '3', asa: 6, faixa: 'saia', quad: .2, dv: .3 },
  tatu: { liso: 1, farol: 'redondo', f: -2.1, t: 2.05, w: 1.08, teto: 1.72, capo: 1.12, bico: .98, cauda: 1.16, cab: [-.8, -.5, 1.5, 1.95], ei: [-1.32, 1.3], rr: .53, alto: .2, para: .02, n: '38', asa: 0, faixa: 'lado', quad: .1, dv: .25, rack: 1, estepe: 1, quebra: 1 },
  jangada: { liso: 'cromo', farol: 'redondo', lan: 'redonda', f: -2.2, t: 2.1, w: 1.05, teto: 1.12, capo: .84, bico: .6, cauda: .96, cab: [-.55, -.1, .35, 1.35], ei: [-1.4, 1.32], rr: .43, para: .1, n: '18', asa: 6, faixa: 'dupla', gibas: 1 },
  trio: { liso: 1, lan: 'barra', f: -2.35, t: 2.35, w: 1.06, teto: 1.45, capo: .92, bico: .7, cauda: 1.02, cab: [-.95, -.3, 1.5, 2.15], ei: [-1.45, 1.42], rr: .45, para: .06, n: '13', asa: 0, faixa: 'bandeirinhas', quad: .12, dv: .35, som: 1 },
  caatinga: { lan: 'tripla', f: -2.1, t: 1.95, w: 1.12, teto: 1.5, capo: .96, bico: .74, cauda: 1.1, cab: [-.95, -.3, 1.05, 1.75], ei: [-1.35, 1.28], rr: .48, alto: .06, para: .13, n: '61', asa: 4, faixa: 'cunha', quad: .3, bocal: 1, farolTeto: 1 },
  calango: { farol: 'redondo', lan: 'tripla', f: -2.65, t: 2.3, w: 1.08, teto: 1.32, capo: .94, bico: .8, cauda: 1.02, cab: [-.3, .25, 1, 1.8], ei: [-1.7, 1.42], rr: .48, para: .08, n: '88', asa: 6, faixa: 'chamas', motor: 1 },
  minuano: { liso: 1, farol: 'fita', lan: 'barra', f: -2.35, t: 2.3, w: 1.08, teto: 1.36, capo: .86, bico: .66, cauda: 1.04, cab: [-1.35, -.3, .75, 1.9], ei: [-1.5, 1.45], rr: .46, para: .06, n: '55', asa: 6, faixa: 'ondas', lisa: 1 },
  carcara: { farol: 'fita', lan: 'barra', f: -2.5, t: 2.2, w: 1.13, teto: 1.12, capo: .74, bico: .44, cauda: .98, cab: [-1.35, -.3, .3, 1.4], ei: [-1.52, 1.4], rr: .44, para: .1, n: '9', asa: 3, faixa: 'raio', boca: 1, grelha: 1 },
  pororoca: { farol: 'fita', lan: 'barra', f: -2.65, t: 2.6, w: 1.18, teto: 1.12, capo: .66, bico: .42, cauda: .88, cab: [-1.05, -.45, .2, 1.3], ei: [-1.62, 1.55], rr: .44, para: .22, n: '24', asa: 5, faixa: 'cunha', boca: 1, barbatana: 1, grelha: 1 },
  onca: { lan: 'tripla', f: -2.55, t: 2.4, w: 1.19, teto: 1.16, capo: .8, bico: .5, cauda: 1, cab: [-1.2, -.3, .4, 1.55], ei: [-1.56, 1.46], rr: .47, para: .15, n: '27', asa: 5, faixa: 'onca', boca: 1, grelha: 1 },
  pantaneiro: { liso: 1, f: -2.45, t: 2.45, w: 1.1, teto: 1.6, capo: 1.08, bico: .9, cauda: 1.08, cab: [-.95, -.4, .5, .85], ei: [-1.5, 1.5], rr: .52, alto: .14, para: .06, n: '16', asa: 0, faixa: 'lado', quad: 1, dv: .12, cacamba: 1, quebra: 1 },
  boto: { liso: 1, farol: 'redondo', lan: 'redonda', f: -2.4, t: 2.7, w: 1.07, teto: 1.28, capo: .84, bico: .58, cauda: .82, cab: [-1.05, -.25, .5, 2.1], ei: [-1.5, 1.4], rr: .44, para: .12, n: '12', asa: 0, faixa: 'dupla', quad: .45 },
  arraia: { farol: 'fita', lan: 'barra', f: -2.45, t: 2.3, w: 1.2, teto: 1.1, capo: .72, bico: .46, cauda: .88, cab: [-1.1, -.3, .4, 1.6], ei: [-1.52, 1.42], rr: .43, para: .16, n: '84', asa: 0, faixa: 'ondas', barbatana: .6 },
  garoa: { lan: 'redonda', f: -2.4, t: 2.25, w: 1.13, teto: 1.32, capo: .86, bico: .62, cauda: 1.02, cab: [-.8, -.1, .8, 1.7], ei: [-1.48, 1.36], rr: .46, para: .12, n: '11', asa: 5, faixa: 'raio', bocal: 1 },
  gralha: { lan: 'barra', f: -2.45, t: 2.4, w: 1.1, teto: 1.4, capo: .92, bico: .68, cauda: 1.08, cab: [-.95, -.2, .95, 1.75], ei: [-1.5, 1.45], rr: .47, para: .1, n: '46', asa: 3, faixa: 'xadrez' },
  hornero: { lan: 'redonda', f: -2.4, t: 2.42, w: 1.12, teto: 1.28, capo: .84, bico: .6, cauda: 1.04, cab: [-.95, -.2, .7, 1.6], ei: [-1.5, 1.42], rr: .47, para: .13, n: '30', asa: 4, faixa: 'dupla', bocal: 1, fab: { cor: 'barro' } },
  tero: { farol: 'fita', lan: 'barra', f: -2.5, t: 2.35, w: 1.13, teto: 1.18, capo: .78, bico: .5, cauda: 1, cab: [-1.2, -.3, .45, 1.55], ei: [-1.54, 1.44], rr: .46, para: .14, n: '35', asa: 5, faixa: 'cunha', boca: 1, bocal: 1, barbatana: .5, fab: { cor: 'ceibo' } },
  condor: { farol: 'fita', lan: 'tripla', f: -2.6, t: 2.4, w: 1.15, teto: 1.22, capo: .86, bico: .56, cauda: 1.02, cab: [-.75, -.05, .6, 1.7], ei: [-1.6, 1.44], rr: .48, para: .16, n: '40', asa: 3, faixa: 'dupla', boca: 1, grelha: 1, canard: 1, fab: { cor: 'lava' } },
  panambi: { farol: 'redondo', lan: 'redonda', f: -2.4, t: 2.3, w: 1.13, teto: 1.16, capo: .8, bico: .52, cauda: .98, cab: [-1.05, -.3, .4, 1.6], ei: [-1.5, 1.42], rr: .47, para: .17, n: '42', asa: 7, faixa: 'ondas', boca: 1, led: 1, fab: { cor: 'renda' } },
  illimani: { farol: 'fita', lan: 'tripla', f: -2.45, t: 2.35, w: 1.16, teto: 1.34, capo: .92, bico: .64, cauda: 1.06, cab: [-.9, -.2, .8, 1.7], ei: [-1.52, 1.42], rr: .52, alto: .08, para: .16, n: '45', asa: 4, faixa: 'cunha', boca: 1, grelha: 1, bocal: 1, farolTeto: 1, fab: { cor: 'aguayo' } },
  inti: { farol: 'redondo', lan: 'fita', f: -2.62, t: 2.36, w: 1.16, teto: 1.13, capo: .76, bico: .5, cauda: .98, cab: [-.72, .1, .84, 2.05], ei: [-1.6, 1.46], rr: .47, alto: -.02, para: .2, n: '49', asa: 3, faixa: 'dupla', boca: 1, bocal: 1, fab: { cor: 'ourodosol' } },
  chimborazo: { farol: 'fita', lan: 'tripla', f: -2.5, t: 2.42, w: 1.17, teto: 1.26, capo: .86, bico: .6, cauda: 1.04, cab: [-1.0, -.2, .7, 1.95], ei: [-1.55, 1.48], rr: .5, alto: .05, para: .16, n: '53', asa: 1, faixa: 'cunha', boca: 1, fab: { cor: 'peazul' } },
  cocora: { farol: 'redondo', lan: 'fita', f: -2.58, t: 2.44, w: 1.15, teto: 1.15, capo: .78, bico: .52, cauda: 1.0, cab: [-.8, 0, .74, 2.0], ei: [-1.58, 1.48], rr: .485, para: .18, n: '57', asa: 7, faixa: 'saia', boca: 1, bocal: 1, led: 1, fab: { cor: 'esmeralda' } },
  turpial: { farol: 'risco', lan: 'fita', f: -2.5, t: 2.4, w: 1.13, teto: 1.14, capo: .77, bico: .5, cauda: 1.02, cab: [-.7, .1, .8, 1.95], ei: [-1.54, 1.46], rr: .485, para: .2, n: '58', asa: 6, faixa: 'dupla', boca: 1, bocal: 1, led: 1, fab: { cor: 'araguaney' } },
  kaieteur: { farol: 'redondo', lan: 'fita', f: -2.62, t: 2.48, w: 1.19, teto: 1.17, capo: .8, bico: .54, cauda: 1.02, cab: [-.85, -.05, .74, 2.02], ei: [-1.6, 1.5], rr: .5, para: .2, n: '61', asa: 8, faixa: 'saia', boca: 1, bocal: 1, led: 1, fab: { cor: 'madeiraecal' } },
  caravela: { farol: 'fita', lan: 'fita', f: -2.62, t: 2.46, w: 1.16, teto: 1.15, capo: .76, bico: .5, cauda: 1.04, cab: [-.8, .02, .78, 2.0], ei: [-1.58, 1.5], rr: .49, para: .19, n: '63', asa: 5, faixa: 'ondas', boca: 1, bocal: 1, led: 1, fab: { cor: 'azulejo' } },
  duende: { farol: 'risco', lan: 'fita', f: -2.52, t: 2.42, w: 1.18, teto: 1.12, capo: .75, bico: .48, cauda: 1.0, cab: [-.72, .06, .76, 1.96], ei: [-1.55, 1.46], rr: .49, para: .2, n: '65', asa: 7, faixa: 'cunha', boca: 1, bocal: 1, led: 1, fab: { cor: 'noiteflamenca' } },
  etoile: { farol: 'redondo', lan: 'fita', f: -2.6, t: 2.5, w: 1.14, teto: 1.14, capo: .77, bico: .49, cauda: 1.0, cab: [-.76, .04, .82, 2.05], ei: [-1.58, 1.48], rr: .485, para: .2, n: '67', asa: 6, faixa: 'dupla', boca: 1, bocal: 1, led: 1, fab: { cor: 'noiteparis' } },
  lupa: { farol: 'risco', lan: 'fita', f: -2.56, t: 2.42, w: 1.19, teto: 1.11, capo: .74, bico: .47, cauda: 1.02, cab: [-.7, .08, .76, 1.94], ei: [-1.55, 1.47], rr: .495, para: .19, n: '69', asa: 5, faixa: 'raio', boca: 1, bocal: 1, led: 1, fab: { cor: 'imperador' } },
  londinium: { farol: 'redondo', lan: 'redonda', f: -2.6, t: 2.3, w: 1.14, teto: 1.17, capo: .84, bico: .66, cauda: .96, cab: [-.28, .4, 1.02, 2.0], ei: [-1.62, 1.4], rr: .5, para: .15, n: '71', asa: 6, faixa: 'dupla', bocal: 1, gibas: 1, fab: { cor: 'cabine' } },
  tulp: { farol: 'risco', lan: 'tripla', f: -2.4, t: 2.36, w: 1.16, teto: 1.09, capo: .73, bico: .48, cauda: .98, cab: [-.95, -.15, .55, 1.8], ei: [-1.48, 1.44], rr: .485, para: .18, n: '19', asa: 4, faixa: 'ondas', boca: 1, led: 1, canard: 1, fab: { cor: 'laranjareal' } },
  schwan: { farol: 'risco', lan: 'fita', f: -2.62, t: 2.5, w: 1.15, teto: 1.13, capo: .76, bico: .48, cauda: 1.0, cab: [-.6, .16, .9, 2.12], ei: [-1.6, 1.48], rr: .495, para: .2, n: '75', asa: 7, faixa: 'saia', boca: 1, bocal: 1, led: 1, fab: { cor: 'pratacisne' } },
  meltemi: { farol: 'fita', lan: 'redonda', f: -2.5, t: 2.44, w: 1.18, teto: 1.1, capo: .73, bico: .46, cauda: 1.02, cab: [-.82, -.02, .7, 1.9], ei: [-1.54, 1.47], rr: .49, para: .2, n: '78', asa: 8, faixa: 'ondas', boca: 1, bocal: 1, led: 1, canard: 1, fab: { cor: 'azulegeu' } },
  yildiz: { farol: 'risco', lan: 'redonda', f: -2.58, t: 2.46, w: 1.18, teto: 1.11, capo: .74, bico: .46, cauda: 1.03, cab: [-.7, .06, .8, 2.0], ei: [-1.58, 1.47], rr: .495, para: .2, n: '79', asa: 6, faixa: 'saia', boca: 1, bocal: 1, led: 1, fab: { cor: 'azulbosforo' } },
  nordlys: { farol: 'fita', lan: 'fita', f: -2.64, t: 2.48, w: 1.19, teto: 1.08, capo: .72, bico: .45, cauda: 1.0, cab: [-.78, .0, .74, 1.96], ei: [-1.6, 1.48], rr: .5, para: .2, n: '82', asa: 8, faixa: 'ondas', boca: 1, bocal: 1, led: 1, canard: 1, fab: { cor: 'auroraboreal' } },
  quetzal: { farol: 'risco', lan: 'fita', f: -2.62, t: 2.5, w: 1.19, teto: 1.09, capo: .72, bico: .44, cauda: 1.0, cab: [-.76, .02, .76, 2.0], ei: [-1.6, 1.49], rr: .5, para: .21, n: '83', asa: 8, faixa: 'ondas', boca: 1, bocal: 1, led: 1, canard: 1, fab: { cor: 'penaquetzal' } },
  havasu: { farol: 'fita', lan: 'redonda', f: -2.58, t: 2.46, w: 1.2, teto: 1.12, capo: .75, bico: .47, cauda: 1.03, cab: [-.66, .1, .82, 2.02], ei: [-1.58, 1.47], rr: .51, para: .22, n: '86', asa: 7, faixa: 'saia', boca: 1, bocal: 1, led: 1, fab: { cor: 'aguahavasu' } },
  erable: { farol: 'risco', lan: 'tripla', f: -2.6, t: 2.48, w: 1.2, teto: 1.12, capo: .75, bico: .46, cauda: 1.02, cab: [-.7, .06, .8, 2.02], ei: [-1.6, 1.48], rr: .51, para: .22, n: '88', asa: 6, faixa: 'saia', boca: 1, bocal: 1, led: 1, canard: 1, fab: { cor: 'outonobordo' } },
  zunzun: { farol: 'fita', lan: 'fita', f: -2.5, t: 2.4, w: 1.18, teto: 1.08, capo: .71, bico: .43, cauda: 1.0, cab: [-.84, -.04, .68, 1.9], ei: [-1.54, 1.45], rr: .49, para: .2, n: '90', asa: 8, faixa: 'ondas', boca: 1, bocal: 1, led: 1, canard: 1, fab: { cor: 'penazunzun' } },
  khepri: { farol: 'risco', lan: 'fita', f: -2.62, t: 2.46, w: 1.22, teto: 1.1, capo: .74, bico: .44, cauda: 1.04, cab: [-.76, .02, .76, 2.0], ei: [-1.6, 1.47], rr: .51, para: .23, n: '92', asa: 7, faixa: 'saia', boca: 1, bocal: 1, led: 1, canard: 1, fab: { cor: 'azulescaravelho' } },
  zellij: { farol: 'fita', lan: 'tripla', f: -2.54, t: 2.44, w: 1.2, teto: 1.09, capo: .72, bico: .44, cauda: 1.01, cab: [-.8, 0, .72, 1.94], ei: [-1.56, 1.46], rr: .5, para: .21, n: '94', asa: 5, faixa: 'ondas', boca: 1, bocal: 1, led: 1, canard: 1, fab: { cor: 'mosaicomarrakech' } },
  duma: { farol: 'fita', lan: 'fita', f: -2.66, t: 2.44, w: 1.2, teto: 1.07, capo: .71, bico: .42, cauda: 1.05, cab: [-.7, .06, .8, 2.02], ei: [-1.62, 1.46], rr: .52, para: .25, n: '95', asa: 7, faixa: 'ondas', boca: 1, bocal: 1, led: 1, canard: 1, fab: { cor: 'pelodeguepardo' } },
  protea: { farol: 'risco', lan: 'tripla', f: -2.56, t: 2.48, w: 1.23, teto: 1.1, capo: .73, bico: .45, cauda: 1.02, cab: [-.8, -.02, .72, 1.96], ei: [-1.57, 1.48], rr: .5, para: .22, n: '99', asa: 5, faixa: 'saia', boca: 1, bocal: 1, led: 1, canard: 1, fab: { cor: 'proteacoral' } },
  kitsune: { farol: 'risco', lan: 'fita', f: -2.62, t: 2.42, w: 1.21, teto: 1.06, capo: .7, bico: .4, cauda: 1.04, cab: [-.74, .04, .78, 1.98], ei: [-1.6, 1.46], rr: .51, para: .24, n: '10', asa: 6, faixa: 'saia', boca: 1, bocal: 1, led: 1, canard: 1, fab: { cor: 'raposabranca' } },
  huolong: { farol: 'risco', lan: 'tripla', f: -2.64, t: 2.5, w: 1.24, teto: 1.08, capo: .73, bico: .44, cauda: 1.06, cab: [-.76, .02, .78, 2.02], ei: [-1.6, 1.5], rr: .52, para: .25, n: '88', asa: 7, faixa: 'ondas', boca: 1, bocal: 1, led: 1, canard: 1, fab: { cor: 'dragaodefogo' } },
  mayura: { farol: 'risco', lan: 'fita', f: -2.66, t: 2.48, w: 1.23, teto: 1.06, capo: .7, bico: .47, cauda: 1.06, cab: [-.76, .02, .78, 2.0], ei: [-1.62, 1.48], rr: .52, para: .25, n: '5', asa: 7, faixa: 'ondas', boca: 1, bocal: 1, led: 1, canard: 1, fab: { cor: 'caudapavao' } },
  pounamu: { farol: 'risco', lan: 'tripla', f: -2.62, t: 2.46, w: 1.25, teto: 1.09, capo: .74, bico: .45, cauda: 1.05, cab: [-.8, 0, .76, 2.0], ei: [-1.58, 1.48], rr: .535, para: .27, n: '109', asa: 6, faixa: 'saia', boca: 1, bocal: 1, led: 1, canard: 1, fab: { cor: 'pedraverde' } },
  candango: { liso: 'cromo', farol: 'redondo', lan: 'redonda', f: -2.55, t: 2.6, w: 1.08, teto: 1.26, capo: .84, bico: .66, cauda: .96, cab: [-1, -.3, .5, 1.5], ei: [-1.55, 1.5], rr: .45, para: .1, n: '60', asa: 0, faixa: 'saia', aletas: 1 },
  lobo: { farol: 'fita', lan: 'barra', f: -2.55, t: 2.35, w: 1.18, teto: 1.14, capo: .76, bico: .46, cauda: .98, cab: [-1.3, -.35, .35, 1.6], ei: [-1.56, 1.44], rr: .48, para: .16, n: '64', asa: 7, faixa: 'corte', fio: '#ffc629', boca: 1, grelha: 1, led: 1, canard: 1, fab: { cor: 'cerrado', roda: 'forquilha', corRoda: 'preta', acaba: 'metalica' } },
  boiuna: { farol: 'fita', lan: 'barra', f: -2.7, t: 2.7, w: 1.17, teto: 1.1, capo: .68, bico: .4, cauda: .84, cab: [-1.25, -.4, .3, 1.9], ei: [-1.62, 1.5], rr: .46, para: .2, n: '92', asa: 0, faixa: 'corte', fio: '#6ff0b0', boca: 1, led: 2, canard: 1, tuneis: 1, escama: 1, fab: { neon: 'verde', cor: 'escama', roda: 'catavento', corRoda: 'ouro', acaba: 'metalica' } },
  dende: { farol: 'fita', lan: 'tripla', f: -2.55, t: 2.4, w: 1.2, teto: 1.13, capo: .78, bico: .46, cauda: 1, cab: [-1.15, -.25, .35, 1.5], ei: [-1.56, 1.46], rr: .47, para: .18, n: '71', asa: 5, faixa: 'corte', fio: '#ffc629', boca: 1, grelha: 1, led: 1, canard: 1, bocal: 1, fab: { cor: 'fitas', roda: 'helice', corRoda: 'ouro', acaba: 'metalica' } },
  tesourao: { farol: 'fita', lan: 'barra', f: -2.6, t: 2.55, w: 1.2, teto: 1.1, capo: .68, bico: .4, cauda: .92, cab: [-1.2, -.5, .2, 1.4], ei: [-1.6, 1.52], rr: .46, para: .22, n: '21', asa: 8, faixa: 'corte', fio: '#e8322a', boca: 1, barbatana: .9, grelha: 1, led: 2, canard: 1, fab: { cor: 'papo', roda: 'peneira', corRoda: 'vermelha', acaba: 'metalica' } },
  geada: { esculpido: 1, f: -2.6, t: 2.52, w: 1.17, teto: 1.1, capo: .72, bico: .44, cauda: .9, cab: [-1, -.3, .5, 1.9], ei: [-1.6, 1.5], rr: .425, para: .14, n: '5', asa: 9, faixa: 'nenhuma', fio: '#4fc8ff', lisa: 1, fab: { cor: 'inverno', roda: 'cristal', corRoda: 'prata', acaba: 'metalica' } },
};
function secoes(o) { // cada seção: z, w, yl, ym, yb, wb, wr, yre, yr
  const W = o.w, [c0, c1, c2, c3] = o.cab, [e0, e1] = o.ei, P = o.para, q = [], pl = 2 * o.rr + .085 - (o.alto || 0);
  q.push([o.f, W * .8, .26, .4, o.bico - .1, W * .7, W * .42, o.bico - .04, o.bico - .03]);
  q.push([o.f + .1, W * .87, .2, .42, o.bico, W * .77, W * .45, o.bico + .02, o.bico + .035]);
  q.push([e0 - .42, W * .96, .19, .48, mist(o.bico, o.capo, .55) + P * .5, W * .86, W * .5, mist(o.bico, o.capo, .55), mist(o.bico, o.capo, .57)]);
  q.push([e0, W, .2, .52, Math.max(pl, o.capo + P * .4), W * .88, W * .52, o.capo - .05, o.capo - .03]);
  q.push([c0 - .02, W * .955, .19, .5, o.capo + .015, W * .86, W * .6, o.capo + .03, o.capo + .05]);
  q.push([c1, W * .95, .19, .5, o.capo + .04, W * .86, W * .58, o.teto - .055, o.teto - .012]);
  q.push([(c1 + c2) / 2, W * .955, .19, .5, o.capo + .06, W * .87, W * .585, o.teto - .04, o.teto]);
  q.push([c2, W * .985, .2, .52, o.capo + .09, W * .89, W * .55, o.teto - .07, o.teto - .025]);
  const kq = o.quad ?? .58; if (o.cacamba) q.push([c2 + .24, W * .99, .2, .53, o.cauda, W * .9, W * .52, o.cauda + .01, o.cauda + .012]);
  q.push([Math.max(e1, c2 + .25), W * 1.015, .21, .55, Math.max(pl, o.cauda + P * .15), W * .91, W * .52, mist(o.teto, o.cauda, Math.min(1, kq + .04)), mist(o.teto, o.cauda, Math.max(0, kq - .03))]);
  q.push([Math.max(c3, e1 + .3), W * .99, .23, .56, o.cauda - .01, W * .87, W * .5, o.cauda + .015, o.cauda + .025]);
  q.push([o.t - .06, W * .93, .3, .58, o.cauda - .03, W * .82, W * .48, o.cauda - .005, o.cauda]);
  q.push([o.t, W * .88, .34, .58, o.cauda - .09, W * .78, W * .45, o.cauda - .06, o.cauda - .05]);
  const R = o.rr + .055; for (const s of q) for (const e of [e0, e1]) { const d = Math.abs(s[0] - e); if (d < R + .1) s[4] = Math.max(s[4], o.rr + Math.sqrt(Math.max(0, R * R - d * d)) + .1 - (o.alto || 0)); } return q; // o para-lama sempre passa por cima da roda
}
const VS = [0, .07, .3, .5, .78, 1];
function herm(xs, ys, x) { // curva suave que não passa do ponto
  const n = xs.length; let i = 0; while (i < n - 2 && x > xs[i + 1]) i++; const h = xs[i + 1] - xs[i] || 1, t = lim((x - xs[i]) / h, 0, 1), d = (k) => (ys[k + 1] - ys[k]) / (xs[k + 1] - xs[k] || 1), m = (k) => { if (k === 0) return d(0); if (k === n - 1) return d(n - 2); const a = d(k - 1), b = d(k); return a * b <= 0 ? 0 : 2 * a * b / (a + b); }; const t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h * m(i) + (3 * t2 - 2 * t3) * ys[i + 1] + (t3 - t2) * h * m(i + 1);
}
const curvaPonta = (o, x, z) => { const f = lim((o.f + .75 - z) / .75, 0, 1), t = lim((z - o.t + .6) / .6, 0, 1), k = (x / o.w) ** 2; return z + f * f * k * .34 - t * t * k * .2; };
function superficie(o) { // malha da carroceria com desenho plano: u ao longo do carro, v ao redor
  const q = secoes(o), zs = q.map((k) => k[0]), NZ = 46, NV = 17, al = o.alto || 0, p = [], uv = [], ix = [], L = o.t - o.f; const Z = []; for (let i = 0; i <= NZ; i++) { const t = i / NZ; Z.push(o.f + L * (t - Math.sin(t * Math.PI * 2) * .045)); } const anel = [];
  for (let i = 0; i <= NZ; i++) { const z = Z[i], g = (k) => herm(zs, q.map((s) => s[k]), z), w = g(1), yl = g(2), X = [w * .86, w * .97, w, g(5), g(6), 0], Y = [yl, yl + .035, g(3), g(4), g(7), g(8)], li = []; for (let j = -NV; j <= NV; j++) { const v = 1 - Math.abs(j) / NV, x = herm(VS, X, v) * Math.sign(-j || 1), y = herm(VS, Y, v) + al; li.push([x, y]); p.push(x, y, curvaPonta(o, x, z)); uv.push((z - o.f) / L, 1 - (j + NV) / (2 * NV) * .625); } anel.push(li); }
  const M = 2 * NV + 1; for (let i = 0; i < NZ; i++) for (let j = 0; j < M - 1; j++) { const a = i * M + j, b = a + 1, c = a + M, d = c + 1; ix.push(a, b, c, b, d, c); }
  const tampa = (li, z, frente) => { const b0 = p.length / 3, nx = 10; for (let j = 0; j <= NV; j++) for (let k = 0; k <= nx; k++) { const [x0, y] = li[j], x = mist(x0, -x0, k / nx); p.push(x, y, curvaPonta(o, x, z)); uv.push(x / 2.4 + .5, frente ? .375 - (1.15 - (y - al)) / 1 * .1875 : .1875 - (1.15 - (y - al)) / 1 * .1875); } for (let j = 0; j < NV; j++) for (let k = 0; k < nx; k++) { const a = b0 + j * (nx + 1) + k, b = a + 1, c = a + nx + 1, d = c + 1; frente ? ix.push(a, b, c, b, d, c) : ix.push(a, c, b, b, c, d); } };
  tampa(anel[0], Z[0], true); tampa(anel[NZ], Z[NZ], false); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
const ledDe = (o) => o.led === 2 ? [[[o.f + .03, .57], [o.f + .62, .64], [o.f + .6, .66], [o.f + .03, .6]], [[o.f + .03, .47], [o.f + .5, .535], [o.f + .48, .555], [o.f + .03, .5]]] : [[[o.f + .03, .54], [o.f + .7, .6], [o.f + .5, .635], [o.f + .4, .605], [o.f + .03, .575]]]; // luz fina que sobe pelo para-lama
function lanternas(o) { const c = o.cauda, L = []; if (o.lan === 'barra') return [[-.82, c - .2, .82, c - .14, 6], [-.82, c - .3, -.6, c - .24, 5], [.6, c - .3, .82, c - .24, 5]]; for (const s of [-1, 1]) if (o.lan === 'redonda') for (const x of [.4, .68]) L.push([s * x - .1, c - .32, s * x + .1, c - .12, 19]); else if (o.lan === 'tripla') for (const x of [.36, .54, .72]) L.push([s * x - .07, c - .31, s * x + .07, c - .13, 5]); else L.push([Math.min(s * .3, s * .82), c - .28, Math.max(s * .3, s * .82), c - .17, 8]); return L; }
function pintura(o, cor, v) { // desenha pintura, vidros, vincos, número, faróis e lanternas
  const FL = v.farolCor === undefined ? 0 : '#' + new THREE.Color(v.farolCor).getHexString(), T = 1024, L = o.t - o.f, X = (z) => (z - o.f) / L * T, S = 640, hex = (c) => '#' + new THREE.Color(c).getHexString(), base = new THREE.Color(cor), esc = hex(base.clone().multiplyScalar(.32)), claro = base.getHSL({}).l > .72 ? '#c8322a' : '#f7f4ec', [c0, c1, c2, c3] = o.cab, dv = o.dv ?? .42, fa = !v.faixa || v.faixa === 'original' ? o.faixa : v.faixa, vc = new THREE.Color(v.vidroCor ?? 0x46607a), vr = [vc.r, vc.g, vc.b].map((q) => Math.round(Math.sqrt(q) * 255)).join(',');
  const tela = (f, e = 1) => { const c = document.createElement('canvas'); c.width = c.height = T * e; const x = c.getContext('2d'); x.scale(e, e); f(x); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const lados = (g, f) => { for (const s of [0, 1]) { g.save(); if (s) { g.translate(0, S); g.scale(1, -1); } f(g, (v) => v * S / 2, s); g.restore(); } }; // v: 0 soleira, 1 centro do teto
  const pol = (g, Y, P, cor) => { g.beginPath(); P.forEach(([z, v], i) => i ? g.lineTo(X(z), Y(v)) : g.moveTo(X(z), Y(v))); g.closePath(); if (cor) { g.fillStyle = cor; g.fill(); } };
  const fx = (x) => (x / 2.4 + .5) * T, fy = (y, r) => S + (r ? 192 : 0) + (1.15 - y) * 192; // tampas da frente e de trás
  const map = tela((g) => {
    const base2 = () => { if (v.cor2 === undefined) return hex(cor); const k = g.createLinearGradient(0, 0, T, 0); k.addColorStop(.12, hex(cor)); k.addColorStop(.88, hex(v.cor2)); return k; }; g.fillStyle = base2(); g.fillRect(0, 0, T, T);
    if (v.cor2 !== undefined) { g.fillStyle = hex(v.cor2); g.fillRect(0, S + 192, T, T); g.fillStyle = hex(cor); g.fillRect(0, S, T, 192); } // tampas: frente e traseira
    lados(g, (g, Y, s) => {
      if (fa === 'dupla') { g.fillStyle = claro; g.fillRect(0, Y(.86), T, Y(.1)); pol(g, Y, [[o.f, .1], [o.t, .1], [o.t, .15], [o.f, .13]], claro); }
      if (fa === 'cunha') { pol(g, Y, [[-.2, .07], [o.t, .07], [o.t, .5], [1.2, .42], [.5, .28]], claro); pol(g, Y, [[-.45, .07], [-.28, .07], [.42, .28], [1.15, .43], [1.05, .44], [.32, .3]], esc); pol(g, Y, [[o.f, .8], [c0, .9], [c0, 1], [o.f, 1]], claro); }
      adesivo(fa, g, Y, pol, v.fio ? { ...o, fio: v.fio } : o, claro, esc, X, s);
      if (fa === 'lado') { pol(g, Y, [[o.f, .1], [o.t, .1], [o.t, .36], [.9, .3], [o.f, .2]], claro); pol(g, Y, [[o.f, .2], [.9, .3], [o.t, .36], [o.t, .4], [.9, .34], [o.f, .235]], esc); g.fillStyle = esc; g.fillRect(X(o.f), Y(.62), X(c0) - 30, Y(.38)); }
      g.fillStyle = '#121216'; g.fillRect(0, 0, T, Y(.07));
      // vidros
      const vid = (P) => { pol(g, Y, P, '#0b0d11'); g.lineJoin = 'round'; g.lineWidth = 5; g.strokeStyle = '#08090b'; g.stroke(); }, brilho = (P, a = .5) => { g.save(); pol(g, Y, P); g.clip(); const k = g.createLinearGradient(0, Y(.5), 0, Y(1)); k.addColorStop(0, `rgba(${vr},${v.vidro && v.vidro !== 'original' ? .85 : a})`); k.addColorStop(1, v.vidro && v.vidro !== 'original' ? `rgba(${vr},.45)` : 'rgba(18,26,36,.4)'); g.fillStyle = k; g.fillRect(0, 0, T, S); g.restore(); };
      const pb = [[c0 + .02, .555], [c0, 1], [c1 - .06, 1], [c1 - .06, .8], [c0 + .2, .57]], la = [[c0 + .36, .53], [c1 + .1, .75], [c2 - .02, .755], [c2 + dv, .56], [c2 + dv * .5, .525]], tr = [[c2 + .1, .8], [c2 + .1, 1], [c3 - .1, 1], [c3 - .12, .72], [Math.min(c2 + .5, c3 - .14), .7]]; for (const P of [pb, la, tr]) { vid(P); brilho(P); } g.fillStyle = hex(cor); g.fillRect(X((c1 + c2) / 2 + .12), Y(.52), 8, Y(.25)); if (o.grelha || o.boca) { g.fillStyle = '#0a0a0d'; for (let i = 0; i < 5; i++) g.fillRect(X(c2 + .28 + i * .16), Y(.74), 9, Y(.26)); }
      // vincos: porta, capô, tampa
      const lin = (P, w = 2.4, c = 'rgba(8,8,14,.72)') => { g.lineWidth = w; g.strokeStyle = c; g.beginPath(); P.forEach(([z, v], i) => i ? g.lineTo(X(z), Y(v)) : g.moveTo(X(z), Y(v))); g.stroke(); }; const pf = c0 + .42, pt = c2 - .1; lin([[pf, .5], [pf - .05, .3], [pf + .02, .1], [pt - .1, .1], [pt, .3], [pt + .04, .52]]); lin([[o.f + .22, .6], [c0 - .1, .56], [c0 - .06, 1]]); lin([[o.f + .16, 1], [o.f + .22, .6]]); lin([[c3 + .02, 1], [c3 + .04, .58], [o.t, .56]]); lin([[pf, .335], [pt, .345]], 5, 'rgba(255,255,255,.16)'); lin([[pf, .32], [pt, .33]], 3, 'rgba(0,0,0,.2)'); g.fillStyle = '#0c0c10'; g.fillRect(X(pt - .28), Y(.4), 32, 7);
      // entradas de ar
      if (o.boca) pol(g, Y, [[.42, .2], [.95, .46], [.98, .3], [.8, .18]], '#0a0a0d'); for (let i = 0; i < 4; i++) pol(g, Y, [[o.ei[0] + .52 + i * .07, .22], [o.ei[0] + .55 + i * .07, .22], [o.ei[0] + .62 + i * .07, .4], [o.ei[0] + .59 + i * .07, .4]], '#0a0a0d'); if (o.grelha || o.bocal) for (let i = 0; i < 4; i++) pol(g, Y, [[o.ei[0] + .1 + i * .12, .66], [o.ei[0] + .15 + i * .12, .66], [o.ei[0] + .1 + i * .12, .82], [o.ei[0] + .05 + i * .12, .82]], '#0a0a0d');
      if (o.led) for (const P of ledDe(o)) { pol(g, Y, P.map(([z, v]) => [z, v]), (FL || '#f4fbff')); g.lineWidth = 7; g.strokeStyle = '#0d0f14'; g.stroke(); }
      // farol que sobe pelo para-lama
      if (!o.farol) pol(g, Y, [[o.f, .4], [o.f + .1, .38], [o.f + .5, .5], [o.f + .34, .62], [o.f, .6]], '#0d0f14'); if (!o.farol) pol(g, Y, [[o.f + .02, .46], [o.f + .4, .525], [o.f + .3, .575], [o.f + .02, .56]], (FL || '#e9f1fa'));
      pol(g, Y, [[o.t - .16, .38], [o.t, .36], [o.t, .56], [o.t - .1, .54]], '#b3130f');
    });
    // número na porta e no capô
    const num = (x, y, r, gi, vir) => { g.save(); g.translate(x, y); g.rotate(gi); g.fillStyle = '#fbfaf5'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.fillStyle = '#16161a'; g.font = `${r * 1.25}px Shrikhand,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(v.num, 0, r * .08); g.restore(); }; const mz = X((c0 + .42 + c2 - .1) / 2) - 20; num(mz, S * .117, 40, Math.PI); num(mz, S - S * .117, 40, 0); if (!o.bocal && !o.motor && !v.capo) num(X((o.f + c0) / 2 + .1), S / 2, 42, -Math.PI / 2);
    // frente
    const rr = (x0, y0, x1, y1, r, c, tr) => { g.fillStyle = c; g.beginPath(); g.roundRect(fx(x0), fy(y1, tr), fx(x1) - fx(x0), fy(y0, tr) - fy(y1, tr), r); g.fill(); }; const b = o.bico, al2 = o.farol === 'redondo'; if (!o.lisa) rr(-.62, .24, .62, b - .14, 16, '#0a0a0d'); else rr(-.62, .24, .62, .36, 12, '#0a0a0d'); g.strokeStyle = '#34353c'; g.lineWidth = 2; if (!o.lisa) for (let i = 0; i < 26; i++) { g.beginPath(); g.moveTo(fx(-.6 + i * .048), fy(.25)); g.lineTo(fx(-.6 + i * .048), fy(b - .15)); g.stroke(); } if (!o.lisa) for (let y = .28; y < b - .16; y += .05) { g.beginPath(); g.moveTo(fx(-.6), fy(y)); g.lineTo(fx(.6), fy(y)); g.stroke(); } for (const s of [-1, 1]) { rr(s > 0 ? .66 : -.92, .24, s > 0 ? .92 : -.66, .38, 8, '#0a0a0d'); if (al2) { for (const [q, c] of [[.15, '#0d0f14'], [.12, '#cfd6de'], [.1, (FL || '#f4f8fd')]]) rr(s * .74 - q, b - .2 - q, s * .74 + q, b - .2 + q, q * 190, c); continue; } if (o.farol === 'fita') { rr(s > 0 ? .3 : -1, b - .15, s > 0 ? 1 : -.3, b - .08, 6, '#0d0f14'); rr(s > 0 ? .34 : -.98, b - .13, s > 0 ? .98 : -.34, b - .1, 3, (FL || '#eaf4ff')); continue; } rr(s > 0 ? .5 : -.98, b - .2, s > 0 ? .98 : -.5, b - .05, 7, '#0d0f14'); rr(s > 0 ? .54 : -.94, b - .16, s > 0 ? .94 : -.54, b - .09, 5, (FL || '#e9f1fa')); } rr(-1.2, .1, 1.2, .24, 0, '#101014');
    // traseira
    const c = o.cauda; rr(-1.2, .1, 1.2, .5, 0, '#101014', 1); rr(-.84, c - .34, .84, c - .1, 12, '#0b0b0f', 1); for (const [x0, y0, x1, y1, r] of lanternas(o)) { rr(x0, y0, x1, y1, r, '#e01c14', 1); rr(x0 + .02, (y0 + y1) / 2 + .01, x1 - .02, y1 - .015, r / 2, '#ff6a50', 1); } if (o.lan !== 'barra') { g.strokeStyle = '#2c2d33'; g.lineWidth = 2; for (let i = 0; i < 9; i++) { const y = fy(c - .32 + i * .024, 1); g.beginPath(); g.moveTo(fx(-.26), y); g.lineTo(fx(.26), y); g.stroke(); } } rr(-.3, .53, .3, .66, 4, '#f3f3ee', 1); g.fillStyle = '#23407a'; g.fillRect(fx(-.27), fy(.65, 1), fx(.27) - fx(-.27), 6); g.fillStyle = '#1a1a1e'; g.font = '700 17px Barlow,Arial'; g.textAlign = 'center'; g.fillText('ROTA ' + v.num, fx(0), fy(.55, 1));
  });
  const luz = tela((g) => { g.fillStyle = '#000'; g.fillRect(0, 0, T, T); lados(g, (g, Y) => { if (o.led) for (const P of ledDe(o)) pol(g, Y, P, (FL || '#f4fbff')); if (!o.farol) pol(g, Y, [[o.f + .02, .46], [o.f + .4, .525], [o.f + .3, .575], [o.f + .02, .56]], (FL || '#dfeaff')); pol(g, Y, [[o.t - .12, .4], [o.t, .38], [o.t, .54], [o.t - .08, .52]], '#7a0804'); }); const q = (x0, y0, x1, y1, c, tr) => { g.fillStyle = c; g.fillRect(fx(x0), fy(y1, tr), fx(x1) - fx(x0), fy(y0, tr) - fy(y1, tr)); }; for (const s of [-1, 1]) { if (o.farol === 'redondo') { g.fillStyle = (FL || '#dfeaff'); g.beginPath(); g.arc(fx(s * .74), fy(o.bico - .2), 19, 0, 7); g.fill(); } else if (o.farol === 'fita') q(s > 0 ? .34 : -.98, o.bico - .13, s > 0 ? .98 : -.34, o.bico - .1, (FL || '#dfeaff')); else q(s > 0 ? .54 : -.94, o.bico - .16, s > 0 ? .94 : -.54, o.bico - .09, (FL || '#dfeaff')); } for (const [x0, y0, x1, y1] of lanternas(o)) q(x0, y0, x1, y1, '#a00c06', 1); }, .5); return { map, luz };
}
function adesivo(fa, g, Y, pol, o, claro, esc, X, lado) { // desenhos da oficina, na lateral (v .07 a .5) e no capô
  const [c0, , c2] = o.cab, L = o.t - o.f, r = sorteio(77);
  if (fa === 'corte') { const n = '#14151a', fio = o.fio || claro; pol(g, Y, [[o.f, .05], [o.t, .05], [o.t, .3], [1.25, .34], [.75, .2], [c0 + .4, .17], [o.ei[0] + .5, .3], [o.f, .2]], n); g.lineWidth = 11; g.lineJoin = 'round'; g.strokeStyle = fio; g.beginPath(); [[o.f, .2], [o.ei[0] + .5, .3], [c0 + .4, .17], [.75, .2], [1.25, .34], [o.t, .3]].forEach(([z, v], i) => i ? g.lineTo(X(z), Y(v)) : g.moveTo(X(z), Y(v))); g.stroke(); pol(g, Y, [[o.f + .1, .93], [c0 - .1, .84], [c0, 1], [o.f + .1, 1]], n); pol(g, Y, [[o.f + .1, .915], [c0 - .1, .82], [c0 - .08, .84], [o.f + .1, .93]], fio); pol(g, Y, [[c2 + .1, .8], [o.t, .82], [o.t, .84], [c2 + .1, .82]], fio); pol(g, Y, [[c2 + .1, .82], [o.t, .84], [o.t, 1], [c2 + .1, 1]], n); if (o.escama) { g.lineWidth = 4; g.strokeStyle = fio; for (let i = 0; i < 15; i++) for (let j = 0; j < 8; j++) { const z = o.t - .1 - i * .13, v = .36 + j * .055 + (i % 2) * .0275; if (v > .78 || (z < c2 + .75 && v > .5) || i > 6 + j) continue; g.globalAlpha = .75 - i * .045; g.beginPath(); g.arc(X(z), Y(v), 13, 1.57, 4.71); g.stroke(); } g.globalAlpha = 1; } }
  if (fa === 'saia') { pol(g, Y, [[o.f, .07], [o.t, .07], [o.t, .33], [c0, .3], [o.f, .33]], claro); g.lineWidth = 5; g.strokeStyle = '#d8dbe0'; g.beginPath(); g.moveTo(X(o.f), Y(.33)); g.lineTo(X(c0), Y(.3)); g.lineTo(X(o.t), Y(.33)); g.stroke(); }
  if (fa === 'raio') { const P = [[o.f, .2], [-1, .34], [-.8, .22], [.1, .4], [.25, .25], [1.1, .46], [o.t, .44], [o.t, .36], [1.2, .36], [.42, .12], [.2, .28], [-.62, .1], [-.86, .24], [o.f, .13]]; g.save(); g.translate(0, 9); pol(g, Y, P, esc); g.restore(); pol(g, Y, P, claro); pol(g, Y, [[o.f, .86], [c0 - .5, .82], [c0 - .7, .92], [c0, 1], [o.f, 1]], claro); }
  if (fa === 'ondas') for (const [b, c] of [[.3, claro], [.2, esc], [.13, claro]]) { g.fillStyle = c; g.beginPath(); g.moveTo(X(o.f), Y(.05)); for (let i = 0; i <= 60; i++) g.lineTo(X(o.f + L * i / 60), Y(b + Math.sin(i / 60 * 25 + b * 20) * .035 + i / 60 * .08)); g.lineTo(X(o.t), Y(.05)); g.fill(); }
  if (fa === 'xadrez') { const n = 13, q = L / 26; for (let i = 0; i < n; i++) for (let j = 0; j < 5; j++) if ((i + j) % 2) { const z = o.t - (i + 1) * q, v = .1 + j * .075; if (i > 6 + j) continue; pol(g, Y, [[z, v], [z + q, v], [z + q, v + .075], [z, v + .075]], claro); } for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2) { const z = o.f + .2 + i * .16; if (z < c0 - .15) pol(g, Y, [[z, .8 + j * .067], [z + .16, .8 + j * .067], [z + .16, .867 + j * .067], [z, .867 + j * .067]], claro); } }
  if (fa === 'bandeirinhas') { const cs = ['#ffc629', '#2f7fd8', '#f7f4ec', '#2e9e5b', '#f0598f', '#f28a1e']; for (const [v0, n0] of [[.45, 0], [.27, 3]]) { const Q = (z) => v0 - .035 * Math.sin((z - o.f) / L * 3.14 * 3) ** 2; g.lineWidth = 3; g.strokeStyle = '#2a2430'; g.beginPath(); for (let i = 0; i <= 40; i++) { const z = o.f + L * i / 40; i ? g.lineTo(X(z), Y(Q(z))) : g.moveTo(X(z), Y(Q(z))); } g.stroke(); for (let i = 0; i < 17; i++) { const z = o.f + .12 + i * L / 17, a = Q(z), w = L / 17 * .74; pol(g, Y, [[z, a], [z + w, a], [z + w, a - .13], [z + w / 2, a - .085], [z, a - .13]], cs[(i + n0) % 6]); } } }
  if (fa === 'chamas') { const lin = (v0, h, n, esp, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(X(o.f), Y(v0)); let v = v0; for (let i = 0; i < n; i++) { const p = esp * [1, .7, .92, .6, .8][i % 5], a = v0 + h * (i + .5) / n, b = v0 + h * (i + 1) / n; g.quadraticCurveTo(X(o.f + p * .55), Y(v - .02), X(o.f + p), Y(a)); g.quadraticCurveTo(X(o.f + p * .5), Y(a + .015), X(o.f + p * .28), Y(b)); v = b; } g.lineTo(X(o.f), Y(v)); g.fill(); }; for (const [k, c] of [[1, '#e8461a'], [.8, '#ff9a1f'], [.58, '#ffdf4a']]) { lin(.09, .42, 4, 2.7 * k, c); lin(.62, .38, 3, Math.max(.9, c0 - o.f) * .95 * k, c); } }
  if (fa === 'onca') { g.lineCap = 'round'; for (let i = 0; i < 120; i++) { const z = o.f + r() * L, v = .1 + r() * .86, x = X(z), y = Y(v), R = 13 + r() * 9; g.fillStyle = esc; g.globalAlpha = .55; g.beginPath(); g.ellipse(x, y, R * .55, R * .5, 0, 0, 7); g.fill(); g.globalAlpha = 1; g.lineWidth = 8; g.strokeStyle = '#17110f'; const a = r() * 6; for (let k = 0; k < 3; k++) { g.beginPath(); g.ellipse(x, y, R, R * .85, 0, a + k * 2.1, a + k * 2.1 + 1.35); g.stroke(); } } }
}
let MT; function mats() { const S = THREE.MeshStandardMaterial; return MT ||= { cromo: new S({ vertexColors: true, roughness: .2, metalness: .9, envMapIntensity: 1.3 }), parede: new S({ vertexColors: true, roughness: .5, envMapIntensity: .8, side: THREE.DoubleSide }), luzinha: new THREE.MeshBasicMaterial({ vertexColors: true }), roda: new S({ vertexColors: true, roughness: .42, metalness: .25, envMapIntensity: .9, side: THREE.DoubleSide }), forro: new THREE.MeshBasicMaterial({ color: 0x08080b, side: THREE.BackSide }) }; }
const guarda = {}; // a forma e a pintura de cada carro são feitas uma vez só
const quadros = new Map(); // pinturas mais recentes; as antigas saem para não encher a memória do celular
function pinta(id, o, cor, v) { const k = [id, cor, v.cor2, v.fio, v.faixa || 'original', v.vidro || 'original', v.num, v.capo ? 1 : 0, v.farolCor].join(); let p = quadros.get(k); if (p) quadros.delete(k); else p = pintura(o, cor, v); quadros.set(k, p); if (quadros.size > 9) { const [a, q] = quadros.entries().next().value; q.map.dispose(); q.luz.dispose(); quadros.delete(a); } return p; }
const VERNIZ = { brilhante: { roughness: .36, metalness: .22 }, metalica: { roughness: .25, metalness: .7 }, fosca: { roughness: .78, metalness: .1, clearcoat: 0, envMapIntensity: .75 }, perolada: { roughness: .28, metalness: .45, iridescence: 1, iridescenceIOR: 1.75, iridescenceThicknessRange: [180, 420] }, espelho: { roughness: .05, metalness: 1, envMapIntensity: 1.7 }, camaleao: { roughness: .22, metalness: .55 }, carbono: { roughness: .34, metalness: .4 }, estelar: { roughness: .2, metalness: .35 } };
function lataria(id, cor, v) {
  const o = FORMA[id], g = guarda[id] ||= superficie(o); const p = pinta(id, o, cor, v), R = o.rr + .055; const m = new THREE.MeshPhysicalMaterial({ map: p.map, emissiveMap: p.luz, emissive: 0xffffff, emissiveIntensity: .9, clearcoat: 1, clearcoatRoughness: .03, envMapIntensity: 1.25, side: THREE.DoubleSide, ...VERNIZ[v.acaba || 'brilhante'] });
  m.onBeforeCompile = (s) => { s.uniforms.arco = { value: new THREE.Vector4(o.ei[0], o.ei[1], o.rr, R) }; s.uniforms.larg = { value: new THREE.Vector3(o.w * .84, o.w * .6, .47 + (o.alto || 0)) }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;uniform vec4 arco;uniform vec3 larg;').replace('#include <map_fragment>', `#include <map_fragment>
float dA=min(length(vec2(vO.z-arco.x,vO.y-arco.z)),length(vec2(vO.z-arco.y,vO.y-arco.z)));if(abs(vO.x)>larg.x&&dA<arco.w)discard;if(vO.z>arco.y&&abs(vO.x)>larg.y&&vO.y<larg.z+max(0.,(abs(vO.x)-larg.y)*-.25))discard;if(abs(vO.x)>.5)diffuseColor.rgb*=smoothstep(arco.w+.0,arco.w+.05,dA)*.75+.25;if(!gl_FrontFacing)diffuseColor.rgb=vec3(.01);`); aplicaTinta(s, v.acaba); }; m.customProgramCacheKey = () => 'gt' + v.acaba; return new THREE.Mesh(g, m);
}
const rodas0 = {}; export function roda(rr, larg, tipo = 'serra', cor = 0xaeb2bb, aro = 'medio') { // pneu, aro no modelo escolhido e disco de freio
  const kk = [rr, larg, tipo, cor, aro].join('|'); if (rodas0[kk]) return rodas0[kk]; const m = new Massa(), l = larg / 2, L = (p, k = 30) => toCreasedNormals(new THREE.LatheGeometry(p.map(([r, y]) => new THREE.Vector2(r, y)), k), .6), A = rr * (aro === 'grande' ? .86 : aro === 'pequeno' || tipo === 'trilha' ? .66 : .76), Z = { luz: 0 };
  m.poe(L([[A, -l], [rr * .9 + A * .02, -l * 1.03], [rr * .985, -l * .86], [rr, -l * .6], [rr, l * .6], [rr * .985, l * .86], [rr * .9 + A * .02, l * 1.03], [A, l]]), 0, 0, 0, 1, 1, 1, 0x141417, Z);
  if (tipo === 'trilha') for (let i = 0; i < 18; i++) for (const s of [-1, 1]) { const a = (i + (s > 0 ? .5 : 0)) / 18 * 6.283; m.poe('caixa', Math.cos(a) * rr * .995, s * l * .6 - l * .3, Math.sin(a) * rr * .995, rr * .09, l * .6, rr * .16, 0x1b1b1f, { ry: -a, luz: 0 }); }
  const esc = new THREE.Color(cor).multiplyScalar(.62).getHex(), cl = new THREE.Color(cor).lerp(new THREE.Color(0xffffff), .35).getHex(), chapa = tipo === 'calota';
  m.poe(L([[A * 1.02, -l * .96], [A * .95, -l * .8], [A * .93, l * .8], [A * 1.02, l * .96]]), 0, 0, 0, 1, 1, 1, esc, Z);
  m.poe('cil', 0, -.01, 0, A * .97, .02, A * .97, 0x0e0e11, Z);
  for (const s of [-1, 1]) {
    const y = s * l * .74, raio = (a, r, c, w, h = .04, co = cor, q = {}) => m.poe('caixa', Math.cos(a) * r, y - h / 2 + (q.dy || 0), Math.sin(a) * r, c, h, w, co, { ry: -a + (q.g || 0), luz: 0, rx: q.rx }), volta = (n, f) => { for (let i = 0; i < n; i++) f(i / n * 6.283, i); };
    m.poe('cil', 0, s * l * .2 - .012, 0, A * .74, .024, A * .74, 0x77787f, Z); raio(.6, A * .62, A * .22, A * .42, .07, tipo === 'cristal' ? 0x1b8cf0 : 0xc8322a, { dy: -s * l * .4 });
    if (tipo === 'serra') volta(10, (a) => raio(a, A * .55, A * .86, A * .1));
    if (tipo === 'estrela') volta(5, (a) => { raio(a, A * .52, A * .92, A * .26); raio(a, A * .52, A * .9, A * .07, .056, esc); });
    if (tipo === 'forquilha') volta(5, (a) => { raio(a + .13, A * .55, A * .88, A * .085, .04, cor, { g: .16 }); raio(a - .13, A * .55, A * .88, A * .085, .04, cor, { g: -.16 }); });
    if (tipo === 'peneira') volta(12, (a) => { raio(a, A * .6, A * .8, A * .055, .035, cor, { g: .55 }); raio(a, A * .6, A * .8, A * .055, .045, cl, { g: -.55 }); });
    if (tipo === 'arame') volta(22, (a, i) => raio(a, A * .52, A * .94, A * .028, .02, i % 2 ? cl : cor, { g: i % 2 ? .22 : -.22 }));
    if (chapa) { m.poe('cil', 0, y - .015, 0, A * .97, .03, A * .97, cor, Z); volta(8, (a) => m.poe('cil8', Math.cos(a) * A * .72, y - .02, Math.sin(a) * A * .72, A * .1, .04, A * .1, 0x0b0b0e, Z)); m.poe('cil', 0, y - .02, 0, A * .46, .04, A * .46, cl, Z); }
    if (tipo === 'trilha') { m.poe('cil', 0, y - .015, 0, A * .97, .03, A * .97, 0x1c1d22, Z); volta(8, (a) => raio(a, A * .5, A * .84, A * .2)); volta(16, (a) => m.poe('cil6', Math.cos(a + .2) * A * .93, y - .01, Math.sin(a + .2) * A * .93, A * .045, .07, A * .045, cl, Z)); }
    if (tipo === 'boleadeira') { m.poe('cil', 0, y - .02, 0, A * .97, .03, A * .97, cor, Z); volta(5, (a) => { for (const [d, q] of [[.42, .13], [.62, .19], [.8, .13]]) m.poe('cil', Math.cos(a) * A * d, y - .025, Math.sin(a) * A * d, A * q, .05, A * q, 0x0b0b0e, Z); }); }
    if (tipo === 'sol') volta(12, (a, i) => { const f = i % 2 ? .62 : .9; m.poe('cone', Math.cos(a) * A * f * .62, y - A * f * .35, Math.sin(a) * A * f * .62, A * .15, A * f * .76, .035, i % 2 ? cl : cor, { rx: 0, rz: -Math.PI / 2, ry: -a, luz: 0 }); });
    if (tipo === 'ipe') { volta(5, (a) => { m.poe('bola', Math.cos(a) * A * .6, y, Math.sin(a) * A * .6, A * .38, .035, A * .27, cor, { ry: -a, luz: 0 }); raio(a, A * .6, A * .5, A * .035, .078, esc); }); }
    if (tipo === 'catavento') volta(8, (a) => { raio(a, A * .56, A * .86, A * .2, .03, cor, { g: .5 }); raio(a, A * .56, A * .84, A * .04, .05, cl, { g: .5 }); });
    if (tipo === 'helice') volta(3, (a) => { raio(a, A * .5, A * .98, A * .46); raio(a, A * .58, A * .62, A * .16, .056, 0x0b0b0e); });
    if (tipo === 'cristal') volta(5, (a) => { for (const g of [-1, 1]) { raio(a + g * .19, A * .56, A * .9, A * .1, .045, cor, { g: g * .2 }); raio(a + g * .19, A * .58, A * .84, A * .025, .06, cl, { g: g * .2 }); } raio(a, A * .3, A * .3, A * .3, .05, cor); raio(a, A * .9, A * .1, A * .5, .05, esc); });
    if (tipo === 'onda') volta(7, (a) => { const q = (u) => { const w = a + Math.sin(u * 5.2) * .2, r = A * (.18 + u * .78); return [Math.cos(w) * r, Math.sin(w) * r]; }; for (let k = 0; k < 7; k++) { const [x0, z0] = q(k / 7), [x1, z1] = q((k + 1) / 7), d = Math.hypot(x1 - x0, z1 - z0); m.poe('caixa', (x0 + x1) / 2, y - .02, (z0 + z1) / 2, d * 1.18, .04, A * .13, cor, { ry: -Math.atan2(z1 - z0, x1 - x0), luz: 0 }); } });
    m.poe('cil', 0, s * l * .78 - .03, 0, A * .2, .06, A * .2, 0x2a2a30, Z); m.poe('cil', 0, s * l * .8 - .035, 0, A * .1, .07, A * .1, cl, Z);
    const an = new THREE.TorusGeometry(A * .985, .017, 5, 30).toNonIndexed(); m.poe(an, 0, s * l * .96, 0, 1, 1, 1, cl, { rx: Math.PI / 2, luz: 0 }); }
  return rodas0[kk] = m.geo().rotateZ(Math.PI / 2);
}
export const matSombra = (() => { let q; return (dir, mo) => { q ||= new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, stencilWrite: true, stencilRef: 1, stencilFunc: THREE.NotEqualStencilFunc, stencilZPass: THREE.ReplaceStencilOp, uniforms: { fo: { value: .44 }, cor: { value: new THREE.Color(0x3b3251) }, d: { value: new THREE.Vector2() }, mo: { value: Array.from({ length: 6 }, () => new THREE.Vector4(0, 0, 1, 0)) } }, vertexShader: 'uniform vec2 d;uniform vec4 mo[6];float A(vec2 c){float h=0.;for(int i=0;i<6;i++){vec2 e=(c-mo[i].xy)/mo[i].z;float q=max(1.-dot(e,e),0.);h+=mo[i].w*q*q;}return h;}void main(){vec4 p=vec4(position,1.);\n#ifdef USE_INSTANCING\np=instanceMatrix*p;\n#endif\np=modelMatrix*p;p.xz-=d*max(p.y-.15-A(p.xz),0.);p.y=.168+A(p.xz);gl_Position=projectionMatrix*viewMatrix*p;}', fragmentShader: 'uniform float fo;uniform vec3 cor;void main(){gl_FragColor=vec4(cor,fo);}' }); if (dir) { q.uniforms.d.value.set(dir.x / dir.y, dir.z / dir.y); q.uniforms.mo.value.forEach((v, i) => { const m = mo?.[i]; m ? v.set(m.x, m.z, m.r, m.h) : v.set(0, 0, 1, 0); }); } return q; }; })();
export function sombraDe(g) { const m = new THREE.Mesh(g, matSombra()); m.renderOrder = 2; m.frustumCulled = false; return m; }
export function fazCarro(id, cor, v = {}) {
  const op = FORMA[id], capo = !v.capo || v.capo === 'original' ? '' : v.capo, asa = { nenhuma: 0, pato: 6, rali: 2, pista: 3, dupla: 4, gigante: 5, ativa: 10 }[v.asa] ?? op.asa, o = { ...op, asa, bocal: capo ? capo === 'entrada' : op.bocal, motor: capo ? capo === 'motor' : op.motor }; v = { num: op.n, ...v, capo };
  const corT = v.cor2 ?? cor, fioT = v.fio || o.fio, g = new THREE.Group(), corpo = new THREE.Group(), M = mats(), al = o.alto || 0, m = new Massa(), P = (w, h, d, r, x, y, z, c, q) => m.poe(RB(w, h, d, r), x, y + al, z, 1, 1, 1, c, { luz: 0, ...q }), W = o.w, CM = { mat: 'cromo' };
  // carbono: lâmina da frente, saias, difusor; aerofólio, retrovisores e escapamentos
  const esc = o.esculpido ? corpoGeada(cor, { ...v, fio: fioT }, adesivo) : null; if (!esc) {
  if (!o.liso) P(W * 1.78, .045, .5, .02, 0, .15, o.f + .2, CARB); if (o.liso === 'cromo') { P(W * 1.24, .1, .16, .045, 0, .36, o.f + .06, CZ, CM); P(W * 1.44, .1, .16, .045, 0, .5, o.t - .02, CZ, CM); } for (const s of [-1, 1]) { if (!o.liso) P(.05, .13, .4, .02, s * W * .88, .2, o.f + .3, CARB); P(.1, .1, o.ei[1] - o.ei[0] - 1.15, .03, s * W * .95, .17, (o.ei[0] + o.ei[1]) / 2, CARB); P(.2, .12, .11, .045, s * (W * .93), o.capo + .17, o.cab[0] + .42, cor); P(.16, .03, .04, .012, s * W * .84, o.capo + .11, o.cab[0] + .44, CARB); }
  }
  const cano = (x, y, z, r, q = { rx: Math.PI / 2 }, dx = 0, dz = .025) => m.poe('cil', x, y + al, z, r, .16, r, CZ, { ...CM, ...q, luz: 0 }).poe('cil', x + dx, y + al, z + dz, r * .73, .16, r * .73, 0x050507, { ...q, luz: 0 }); for (const s of [-1, 1]) { if (v.escape === 'quatro') { cano(s * .4, .27, o.t - .02, .07); cano(s * .58, .27, o.t - .02, .07); } else if (v.escape === 'central') cano(s * .1, .3, o.t, .1); else if (v.escape === 'lateral') { for (const k of [0, .2]) cano(s * (W * .97), .2, o.ei[1] - .75 - k, .06, { rz: Math.PI / 2 }, s * .025, 0); } else if (!o.lisa) cano(s * .44, .27, o.t - .02, .075); }
  if (!esc) P(W * 1.5, .05, .42, .02, 0, .2, o.t - .12, CARB); if (!esc) for (let i = -2; i <= 2; i++) P(.03, .16, .42, .01, i * .2, .24, o.t - .08, CARB);
  P(W * 1.5, .16, o.t - o.f - .7, .05, 0, .25, 0, 0x0a0a0c);
  if (o.asa === 1) P(W * 1.5, .045, .28, .02, 0, o.cauda + .05, o.t - .14, corT, { rx: .16 });
  let asaViva = null; if (o.asa === 10) { const mk = (f) => { const q = new Massa(); f((w, h, d, r, x, y, z, c, e) => q.poe(RB(w, h, d, r), x, y, z, 1, 1, 1, c, { luz: 0, ...e })); return q.malhas(M); }; asaViva = new THREE.Group(); const la = new THREE.Group(); la.add(mk((A) => { A(W * 1.86, .05, .42, .022, 0, 0, 0, CARB, { rx: .1 }); A(W * 1.86, .03, .09, .012, 0, .05, .18, corT, { rx: .4 }); for (const s of [-1, 1]) A(.035, .2, .46, .014, s * W * .93, -.05, 0, corT); })); asaViva.add(la, mk((A) => { for (const s of [-1, 1]) A(.06, .52, .13, .02, s * .5, -.52, -.03, CARB); })); asaViva.traverse((q) => { q.matrixAutoUpdate = true; q.castShadow = false; }); asaViva.position.set(0, asaViva.userData.y = o.cauda + .2 + al, o.t - .2); }
  if (o.asa === 6) P(W * 1.52, .05, .34, .02, 0, o.cauda + .06, o.t - .1, corT, { rx: .42 }); // rabo de pato
  if (o.asa > 1 && o.asa < 6) { const gi = o.asa === 5, ya = (gi ? 1.62 : o.asa === 3 ? 1.36 : 1.52) + Math.max(0, o.cauda - 1.08) * .8, z = o.t - (gi ? .02 : .1), lw = W * (gi ? 1.98 : 1.84); P(lw, .045, gi ? .44 : .36, .02, 0, ya, z, CARB, { rx: .14 }); P(lw, .03, .12, .012, 0, ya + .07, z + (gi ? .21 : .17), corT, { rx: .5 }); if (o.asa === 4) P(lw * .94, .04, .28, .015, 0, ya - .2, z - .02, corT, { rx: .14 }); for (const s of [-1, 1]) { P(.03, gi ? .34 : .24, gi ? .56 : .46, .012, s * lw / 2, ya - (o.asa === 4 ? .08 : 0), z, corT); P(.04, ya - o.cauda + .04, .16, .015, s * .5, (ya + o.cauda) / 2 - .02, z - .06, CARB, { rx: -.12 }); } }
  if (o.asa === 7) { const z = o.t - .16, y = o.cauda + .3; P(W * 1.9, .05, .4, .022, 0, y, z, corT, { rx: .16 }); P(W * 1.86, .03, .1, .012, 0, y + .045, z + .19, CARB, { rx: .5 }); for (const s of [-1, 1]) P(.06, .42, .46, .025, s * W * .93, y - .17, z - .03, corT, { rz: s * .16 }); } // asa em ponte, presa nos para-lamas
  if (o.asa === 8) { const z = o.t - .06, y = 1.5; for (const s of [-1, 1]) { P(W * .86, .045, .42, .02, s * W * .5, y + .03, z, CARB, { rx: .14, rz: s * .09 }); P(W * .8, .035, .24, .014, s * W * .5, y - .17, z + .05, fioT ? new THREE.Color(fioT).getHex() : corT, { rx: .24, rz: s * .05 }); P(.035, .5, .6, .014, s * W * .94, y - .06, z, corT); P(.045, y - o.cauda, .2, .015, s * .3, (y + o.cauda) / 2, z - .06, CARB, { rx: -.2 }); } } // asa aberta no meio, como cauda de tesoura
  if (o.canard) for (const s of [-1, 1]) for (const k of [0, 1]) P(.2, .022, .34, .01, s * W * .9, .3 + k * .13, o.f + .42 + k * .06, CARB, { rx: -.22, rz: s * .2 });
  if (o.tuneis) for (const s of [-1, 1]) { const z0 = o.cab[2] - .1, d = o.t - z0 - .2; m.poe(vela(), s * W * .58, o.cauda - .05 + al, z0 + d / 2, -d, o.teto - o.cauda - .02, .07, corT, { ry: -Math.PI / 2, luz: 0 }); }
  if (o.fio) { P(.62, .025, .3, .01, 0, o.cauda + .035, o.cab[3] + .08, CARB); P(W * 1.3, .05, .03, .012, 0, .37, o.t + .02, CARB); }
  { // enfeites de teto
    const y = o.teto + (o.som ? .44 : o.rack ? .32 : .05), z = (o.cab[1] + o.cab[2]) / 2 + .15, barras = () => { for (const q of [-.35, .45]) { P(W * 1.1, .035, .06, .012, 0, y + .06, z + q, PR); for (const s of [-1, 1]) P(.05, .1, .06, .012, s * W * .52, y + .02, z + q, PR); } };
    if (v.teto === 'prancha') { barras(); m.poe('bola2', .12, y + .15 + al, z + .05, .3, .05, 1.35, 0xfff3d6, { luz: 0 }).poe('bola2', .12, y + .156 + al, z + .05, .11, .05, 1.3, 0xe2571c, { luz: 0 }); P(.02, .2, .22, .008, .12, y + .1, z + 1.2, 0x2f7fb8); }
    if (v.teto === 'malas') { barras(); P(.62, .26, .5, .06, -.28, y + .22, z - .2, 0x9a5a32); P(.06, .28, .52, .02, -.42, y + .22, z - .2, 0x5f3318); P(.06, .28, .52, .02, -.14, y + .22, z - .2, 0x5f3318); P(.5, .2, .66, .06, .34, y + .19, z, 0x2f7fb8); P(.7, .22, .36, .07, -.2, y + .2, z + .38, 0xc8322a); P(.4, .16, .3, .05, .32, y + .37, z - .05, 0xffc629); }
    if (v.teto === 'antena') { m.poe('cil8', W * .4, o.teto - .02 + al, o.cab[2] - .1, .014, 1.05, .014, PR, { luz: 0 }); for (let i = 0; i < 5; i++) P(.012, .24 - i * .042, .1, .003, W * .4, o.teto + .86, o.cab[2] - .04 + i * .1, i % 2 ? 0xfff3d6 : 0xe2571c); }
    if (v.teto === 'coroa') { m.poe('cil', 0, y - .02 + al, z, .36, .13, .36, 0xe0a828, CM); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.2832; m.poe('cone', Math.cos(a) * .31, y + .1 + al, z + Math.sin(a) * .31, .1, .24, .1, 0xe0a828, CM).poe('bolam', Math.cos(a) * .31, y + .36 + al, z + Math.sin(a) * .31, .042, .042, .042, i % 2 ? 0xd2263a : 0x2f8fe0, { luz: 0 }); } }
  }
  // detalhes de cada carro
  if (o.motor) { const z = o.ei[0] + .42, y = o.capo; P(.5, .2, .62, .04, 0, y + .06, z, 0x33353c); for (let i = -2; i <= 2; i++) P(.54, .025, .05, .01, 0, y + .15, z + i * .11, 0xb4b8c2); P(.34, .2, .42, .05, 0, y + .26, z, 0xaeb3bd); P(.4, .14, .26, .05, 0, y + .42, z - .04, cor); for (const x of [-.1, .1]) m.poe('cil', x, y + .4 + al, z - .17, .075, .06, .075, 0x08080a, { rx: Math.PI / 2, luz: 0 }); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) m.poe('cil', s * .34, y - .02 + al, z - .24 + i * .16, .035, .2, .035, 0xb4b8c2, { rz: s * -.9, luz: 0 }); }
  if (o.barbatana) { const h = .34 * o.barbatana, z0 = o.cab[2] + .1, d = o.t - z0 - .15; m.poe(vela(), 0, o.cauda - .06 + al, z0 + d / 2, d, h + (o.teto - o.cauda), .035, corT, { ry: -Math.PI / 2, luz: 0 }); }
  if (o.rack) { for (const s of [-1, 1]) P(.04, .05, 1.9, .015, s * W * .62, o.teto + .1, .5, PR); for (let i = 0; i < 5; i++) P(W * 1.24, .03, .05, .01, 0, o.teto + .1, -.35 + i * .43, PR); P(W * .7, .16, .6, .04, 0, o.teto + .2, .75, 0x8a6a3c); for (const x of [-.45, -.15, .15, .45]) m.poe('cil', x, o.teto + .1 + al, -.46, .09, .08, .09, PR, { rx: Math.PI / 2, luz: 0 }).poe('bolam', x, o.teto + .14 + al, -.5, .075, .075, .035, 0xfff3c8, { mat: 'luzinha', luz: 0 }); }
  if (o.estepe) { m.poe('cil', 0, .72 + al, o.t + .1, .4, .22, .4, 0x141417, { rx: Math.PI / 2, luz: 0 }).poe('cil', 0, .72 + al, o.t + .13, .24, .22, .24, cor, { rx: Math.PI / 2, luz: 0 }); }
  if (o.quebra) { P(W * 1.5, .1, .12, .04, 0, .42, o.f - .1, PR); P(.9, .06, .06, .02, 0, o.bico - .02, o.f - .1, PR); for (const s of [-1, 1]) P(.06, o.bico - .36, .08, .02, s * .42, (o.bico + .4) / 2, o.f - .1, PR); }
  if (o.cacamba) { const z0 = o.cab[2] + .42, d = o.t - z0 - .16, zc = z0 + d / 2; P(W * 1.36, .05, d, .02, 0, o.cauda + .035, zc, 0x111215); for (const s of [-1, 1]) P(.09, .13, d + .1, .03, s * W * .74, o.cauda + .06, zc, cor); P(W * 1.5, .13, .09, .03, 0, o.cauda + .06, o.t - .12, cor); for (const s of [-1, 1]) P(.07, .55, .07, .02, s * W * .6, o.cauda + .3, z0 + .06, PR); P(W * 1.26, .07, .07, .02, 0, o.cauda + .57, z0 + .06, PR); for (const x of [-.4, -.13, .13, .4]) m.poe('bolam', x, o.cauda + .66 + al, z0 + .02, .075, .075, .04, 0xfff3c8, { mat: 'luzinha', luz: 0 }); }
  if (o.som) { P(W * 1.36, .44, .34, .04, 0, o.teto + .2, .95, 0x17171b); for (const s of [-1, 1]) for (const x of [.22, .55]) for (const k of [-1, 1]) m.poe('cil', s * x, o.teto + .2 + al - .02, .95 + k * .165, .15, .04, .15, 0x3a3c44, { rx: Math.PI / 2, luz: 0 }).poe('cil', s * x, o.teto + .2 + al - .02, .95 + k * .175, .07, .05, .07, 0xffc629, { rx: Math.PI / 2, luz: 0 }); }
  if (o.gibas) for (const s of [-1, 1]) m.poe('bola', s * .36, o.capo + .13 + al, .85, .23, .17, .72, cor, { luz: 0 });
  if (o.aletas) for (const s of [-1, 1]) m.poe(vela(), s * W * .8, o.cauda - .14 + al, o.t - .72, 1.5, .4, .07, cor, { ry: -Math.PI / 2, luz: 0 });
  if (o.farolTeto) for (const s of [-.45, -.15, .15, .45]) { m.poe('cil', s, o.capo - .07 + al, o.f + .42, .1, .1, .1, PR, { rx: Math.PI / 2, luz: 0 }).poe('bolam', s, o.capo - .02 + al, o.f + .4, .08, .08, .04, 0xfff3c8, { mat: 'luzinha', luz: 0 }); }
  if (o.farolTeto) for (const s of [-1, 1]) P(.34, .36, .03, .01, s * W * .82, .24, o.ei[1] + .62, 0xc8322a);
  if (o.bocal) P(.56, .13, .7, .05, 0, o.capo + .06, o.ei[0] + .45, cor), P(.46, .07, .05, .02, 0, o.capo + .075, o.ei[0] + .1, 0x050507);
  if (o.boca) P(.34, .12, .5, .05, 0, o.teto + .03, o.cab[2] - .15, cor), P(.27, .07, .04, .015, 0, o.teto + .045, o.cab[2] - .4, 0x050507);
  const la = esc ? esc.l[0] : lataria(id, cor, v), pecas = [...m.malhas(M).children]; la.receiveShadow = true; corpo.add(...(esc ? esc.l : [la])); for (const q of pecas) { q.castShadow = false; q.matrixAutoUpdate = true; corpo.add(q); } g.add(corpo);
  const lr = .34, gr = roda(o.rr, lr, v.roda, v.corRoda, v.aro), rodas = [], fo = guarda['f' + id] ||= new THREE.CylinderGeometry(o.rr + (esc ? .02 : .06), o.rr + (esc ? .02 : .06), esc ? .34 : .52, 22, 1, true).rotateZ(Math.PI / 2);
  for (const [x, z] of [[-1, 0], [1, 0], [-1, 1], [1, 1]]) { const p = new THREE.Group(), w = new THREE.Mesh(gr, esc ? esc.roda : M.roda), xx = x * (W * (z ? 1.0 : .985) - lr / 2 - .005); w.receiveShadow = true; p.position.set(xx, o.rr, o.ei[z]); p.add(w); g.add(p); rodas.push({ p, w, frente: !z }); const f = new THREE.Mesh(fo, M.forro); f.position.set(x * (W - (esc ? .24 : .36)), o.rr, o.ei[z]); corpo.add(f); }
  const so = new THREE.Mesh(guarda.chao ||= new THREE.PlaneGeometry(3, 5.9).rotateX(-Math.PI / 2), sombraMat()); so.position.y = .16; so.renderOrder = 2;
  const alt = v.altura === 'baixa' ? -.055 : v.altura === 'alta' ? .07 : 0; corpo.position.y = alt; const sg = (() => { const t = la.geometry.toNonIndexed(), q = m.tudo(), a = esc ? esc.sombra.flatMap((k) => [...k.toNonIndexed().attributes.position.array]) : t.attributes.position.array, b = q.attributes.position.array, v = new Float32Array(a.length + b.length); v.set(a); v.set(b, a.length); return new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(v, 3)); })(); g.add(so, sombraDe(sg));
  const leds = montaLeds({ id, o, v, corpo, so, rodas, malhas: esc ? esc.l : [la], asaViva }), fc = v.farolCor === undefined ? null : new THREE.Color(v.farolCor);
  g.userData = { corpo, rodas, so, rr: o.rr, leds, alto: al, pontas: [o.f, o.bico - .1, o.t, o.cauda - .2, W * .66], farol: fc && [.1 + fc.r * .4, .1 + fc.g * .4, .1 + fc.b * .4], reflete: esc?.reflete || ((t) => { la.material.envMap = t; la.material.envMapIntensity = t ? 1 : 1.25; la.material.needsUpdate = true; }), luz: esc ? esc.luz : la.material, alt, solta() { leds.solta(); sg.dispose(); esc?.solta(); for (const q of pecas) q.geometry.dispose(); la.material.dispose(); } }; return g;
}
let sm; function sombraMat() { if (sm) return sm; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), q = x.createRadialGradient(32, 32, 8, 32, 32, 32); q.addColorStop(0, 'rgba(18,10,28,.62)'); q.addColorStop(.6, 'rgba(18,10,28,.34)'); q.addColorStop(1, 'rgba(18,10,28,0)'); x.fillStyle = q; x.fillRect(0, 0, 64, 64); return sm = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }); }
let ve; function vela() { if (ve) return ve; const q = new THREE.Shape(); q.moveTo(-.5, 0); q.lineTo(.5, 0); q.lineTo(.47, .96); q.lineTo(.3, 1); q.quadraticCurveTo(.05, .5, -.5, 0); return ve = new THREE.ExtrudeGeometry(q, { depth: 1, bevelEnabled: false }).translate(0, 0, -.5); }
let bm; function brilhoMat() { if (bm) return bm; const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), q = x.createRadialGradient(64, 64, 26, 64, 64, 63); q.addColorStop(0, 'rgba(255,255,255,.9)'); q.addColorStop(.45, 'rgba(255,255,255,.5)'); q.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = q; x.fillRect(0, 0, 128, 128); return bm = new THREE.CanvasTexture(c); }
