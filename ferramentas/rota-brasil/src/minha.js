// Minha Cidade: uma cidade só do jogador, montada com moedas de prata. Ele escolhe pista, clima, nome e o monumento de cada terreno, e corre dentro dela.
import { FASES } from './fases.js';
import { MARCOS2 } from './marcos.js';
import * as som from './som.js';
import { SV, salva } from './salvo.js';

// Traçados com dez terrenos livres de 44 por 34 metros: [posição na volta, lado]. Achados por lotes.mjs.
export const PISTAS = [
  { id: 'bosque', nome: 'Passeio do bosque', d: 'Curvas largas, boa para começar', preco: 0, voltas: 3, rivais: .993, nRampas: 3,
    pontos: [[0, -150], [60, -158], [120, -140], [152, -96], [140, -46], [96, -22], [84, 20], [118, 58], [128, 108], [92, 146], [34, 150], [-8, 118], [-24, 70], [-66, 52], [-104, 82], [-146, 80], [-166, 36], [-152, -20], [-160, -76], [-130, -128], [-66, -146]],
    atalho: { nome: 'Alameda', largura: 9, piso: 'pedra', pontos: [[93, -20], [44, 0], [2, 34], [-20, 74]] },
    lotes: [[.068, -1], [.157, -1], [.319, -1], [.408, -1], [.522, -1], [.611, 1], [.69, -1], [.752, -1], [.852, -1], [.967, -1]] },
  { id: 'coracao', nome: 'Pista do coração', d: 'Vista do alto, é um coração', preco: 800, voltas: 3, rivais: .965, nRampas: 3,
    pontos: [[82, 80], [56, 107], [36, 130], [20, 148], [0, 156], [-20, 148], [-36, 130], [-56, 107], [-82, 80], [-112, 48], [-148, 2], [-172, -52], [-168, -108], [-130, -150], [-82, -152], [-46, -128], [-24, -98], [0, -84], [24, -98], [46, -128], [82, -152], [130, -150], [168, -108], [172, -52], [148, 2], [112, 48]],
    atalho: { nome: 'Atalho do cupido', largura: 9, piso: 'pedra', pontos: [[-170, -66], [-126, -88], [-84, -104], [-40, -119]] },
    lotes: [[.049, -1], [.153, -1], [.224, 1], [.361, -1], [.498, -1], [.58, 1], [.64, 1], [.711, -1], [.853, -1], [.93, 1]] },
  { id: 'volta', nome: 'Grande volta', d: 'A maior pista do jogo, em 2 voltas', preco: 1500, voltas: 2, rivais: .993, nRampas: 5,
    pontos: [[0, -190], [70, -186], [140, -190], [184, -160], [186, -100], [150, -66], [96, -72], [66, -40], [92, 0], [150, 10], [186, 50], [186, 120], [150, 176], [90, 180], [56, 140], [30, 96], [-10, 96], [-30, 140], [-70, 180], [-140, 178], [-184, 140], [-180, 80], [-130, 52], [-80, 40], [-70, 0], [-110, -34], [-164, -50], [-190, -100], [-170, -160], [-110, -190], [-54, -186]],
    atalho: { nome: 'Rua da praça', largura: 9, piso: 'pedra', pontos: [[176, 28], [134, 58], [96, 96], [60, 146]] },
    lotes: [[.047, 1], [.098, -1], [.155, -1], [.235, 1], [.343, 1], [.518, 1], [.562, -1], [.622, -1], [.693, -1], [.794, 1]] },
];
export const N = 10;

const CASAS = { cores: [0xf3dfb6, 0xe8b98f, 0xb9d6c2, 0xf0c9b4, 0xd9cbe0, 0xf6e7c8, 0xc8d9e6] };
export const CLIMAS = [
  { id: 'verao', nome: 'Verão', preco: 0, tinta: ['#4a9ade', '#8fc85a'], musica: 'choro', f: { cores: { chao: 0x8cc058, chao2: 0xa8c868, mato: 0x74a84c, ceu: 0xf2f9fd, ceuAlto: 0x3a94e4 }, sol: [60, 120, 90], luz: { geral: 2.1 }, predios: { ...CASAS, n: 90, alto: 9 }, arvores: ['ipe', 'mangueira', 'ipeRosa', 'mangueira'], mata: ['mangueira', 'ipe', 'arbusto'], fundo: ['mangueira', 'mangueira', 'ipe'], serra: { altos: [14, 24, 36], cores: [0x6f9a52, 0x7fa58c, 0x9dbccb] }, voam: { tipo: 'arara', n: 10 } } },
  { id: 'flores', nome: 'Primavera', preco: 500, tinta: ['#f6a8c8', '#9ccf6c'], musica: 'valsaParis', f: { cores: { chao: 0x94c864, chao2: 0xb4d47c, mato: 0x80b458, zebraB: 0xe0609a, ceu: 0xfdf2f8, ceuAlto: 0x64a8e4 }, sol: [60, 120, 90], luz: { geral: 2.2 }, predios: { cores: [0xf4ecdc, 0xf0d0d8, 0xe4e8f4, 0xf8e8c0, 0xe0d0ec], n: 80, alto: 8, estilo: 'chale' }, arvores: ['ipeRosa', 'ipeRosa', 'arbusto', 'jacaranda'], mata: ['ipeRosa', 'jacaranda', 'arbusto'], fundo: ['ipeRosa', 'mangueira', 'jacaranda'], serra: { altos: [12, 20, 30], cores: [0x7eb060, 0x84aa94, 0xa4bccc] }, voam: { tipo: 'ave', n: 12 } } },
  { id: 'praia', nome: 'Praia tropical', preco: 600, tinta: ['#2aa8d0', '#f4e0a8'], musica: 'calipso', f: { cores: { chao: 0xeed8a4, chao2: 0xe2c88c, mato: 0xa8c070, terra: 0xd8b47c, zebraB: 0x189ab4, ceu: 0xf0fafc, ceuAlto: 0x2c9ae0 }, sol: [60, 125, 85], luz: { geral: 2.1 }, predios: { cores: [0x58c4c4, 0xf4846c, 0xf8d05c, 0xf8f4e8, 0x8ccf8c], n: 70, alto: 6, estilo: 'colonial' }, arvores: ['coqueiro', 'palmeira', 'coqueiro', 'bananeira'], mata: ['coqueiro', 'bananeira', 'arbusto'], fundo: ['coqueiro', 'palmeira', 'arbusto'], serra: { altos: [10, 18, 28], cores: [0x5a9c6c, 0x6ca894, 0x90bccc] }, voam: { tipo: 'guara', n: 10 } } },
  { id: 'tarde', nome: 'Pôr do sol', preco: 700, tinta: ['#f08a4a', '#6a5a9a'], musica: 'caminhoCafe', f: { cores: { chao: 0xa8b058, chao2: 0xc0b468, mato: 0x8c9848, zebraB: 0xd85a2c, ceu: 0xffd0a0, ceuAlto: 0x7a86c4, sol: 0xffc890, sombra: 0x9a88a0 }, sol: [-150, 82, 60], luz: { geral: 1.9, sol: 2.7, ceu: 0xffe4d0 }, predios: { ...CASAS, n: 90, alto: 10 }, arvores: ['momiji', 'cipreste', 'momiji', 'arbusto'], mata: ['momiji', 'oliveira', 'arbusto'], fundo: ['momiji', 'cipreste', 'mangueira'], serra: { altos: [16, 28, 42], cores: [0xa88858, 0xa88088, 0xb898b0] }, voam: { tipo: 'ave', n: 14 } } },
  { id: 'deserto', nome: 'Deserto', preco: 700, tinta: ['#4a9cdc', '#d8a070'], musica: 'passoBazar', f: { cores: { chao: 0xe0b484, chao2: 0xd0a070, mato: 0xc0a868, terra: 0xb07850, calcada: 0xecd4ac, zebraB: 0xc8603a, ceu: 0xfaf0e2, ceuAlto: 0x4498dc }, sol: [-85, 120, 75], luz: { geral: 2.2 }, predios: { cores: [0xd89a68, 0xe4b080, 0xc88858, 0xecc89c], n: 80, alto: 8, estilo: 'cubo' }, arvores: ['palmeira', 'mandacaru', 'palmeira', 'arbusto'], mata: ['palmeira', 'mandacaru', 'capim'], fundo: ['palmeira', 'capim', 'arbusto'], serra: { altos: [18, 34, 54], cores: [0xc89464, 0xb88870, 0xa89498] }, voam: { tipo: 'ave', n: 8 } } },
  { id: 'neve', nome: 'Neve', preco: 900, tinta: ['#7ab4e4', '#f2f8fc'], musica: 'trem', f: { cores: { chao: 0xeaf2f8, chao2: 0xdae8f2, mato: 0xd4e2ea, terra: 0xb8a898, calcada: 0xd8dce0, zebraB: 0x2f6fd0, ceu: 0xf0f6fc, ceuAlto: 0x5a9ad8 }, sol: [85, 120, -70], luz: { geral: 2.2 }, predios: { cores: [0xc8383a, 0x3a7ab0, 0xe8b850, 0xf4f4f0, 0x4a9a7a], n: 80, alto: 8, estilo: 'chale' }, arvores: ['pinheiro', 'pinheiro', 'lenga', 'pinheiro'], mata: ['pinheiro', 'pinheiro', 'lenga'], fundo: ['pinheiro', 'pinheiro', 'arbusto'], serra: { altos: [24, 40, 58], cores: [0xc8d8e4, 0xd4e2ec, 0xe0ecf4], neve: [1, 1, 1] }, voam: { tipo: 'ave', n: 8 } } },
];

// Monumentos à venda: [desenho, nome, cidade que precisa ter sido vencida, preço]
export const GRUPOS = [
  { id: 'brasil', nome: 'Brasil', l: [['coreto', 'Coreto da praça', '', 0], ['fonteGirassol', 'Fonte dos girassóis', 'palmas', 150], ['caranguejoGigante', 'Caranguejo gigante', 'aracaju', 200], ['boiDeMamao', 'Boi de mamão', 'florianopolis', 250], ['carroAlegorico', 'Carro alegórico', 'rio-de-janeiro', 300], ['lacador', 'Laçador', 'porto-alegre', 300], ['cajueiroGigante', 'Cajueiro gigante', 'natal', 350], ['verOPeso', 'Ver-o-Peso', 'belem', 450], ['igrejinhaPampulha', 'Igrejinha da Pampulha', 'belo-horizonte', 500], ['arcosLapa', 'Arcos da Lapa', 'rio-de-janeiro', 600], ['museuVao', 'Museu da Paulista', 'sao-paulo', 600], ['estufaBotanico', 'Jardim Botânico', 'curitiba', 700], ['elevadorLacerda', 'Elevador Lacerda', 'salvador', 700], ['teatroAmazonas', 'Teatro Amazonas', 'manaus', 800], ['congressoNacional', 'Congresso Nacional', 'brasilia', 900], ['catedralBrasilia', 'Catedral de Brasília', 'brasilia', 1000]] },
  { id: 'sul', nome: 'América do Sul', l: [['lhamas', 'Lhamas dos Andes', 'cusco', 200], ['tartarugasGigantes', 'Tartarugas-gigantes', 'galapagos', 300], ['balancoMundo', 'Balanço do Fim do Mundo', 'banos', 300], ['caminito', 'Caminito', 'buenos-aires', 400], ['ilhaIncahuasi', 'Ilha dos cactos', 'uyuni', 400], ['valeCocora', 'Palmeiras de Cocora', 'salento', 400], ['mitadDoMundo', 'Metade do Mundo', 'quito', 500], ['casapueblo', 'Casapueblo', 'punta-del-este', 600], ['casaRosada', 'Casa Rosada', 'buenos-aires', 700], ['casteloSaoFelipe', 'Castelo de São Felipe', 'cartagena', 800], ['ahuTongariki', 'Moais da Ilha de Páscoa', 'ilha-de-pascoa', 1000], ['machuPicchu', 'Machu Picchu', 'machu-picchu', 1500]] },
  { id: 'europa', nome: 'Europa', l: [['trolls', 'Vale dos trolls', 'geiranger', 300], ['casaDoce', 'Casa de doces', 'neuschwanstein', 350], ['castellers', 'Torre humana', 'barcelona', 350], ['campoTulipas', 'Campo de tulipas', 'kinderdijk', 400], ['moinhoAberto', 'Moinho holandês', 'kinderdijk', 500], ['baloesCeu', 'Balões da Capadócia', 'capadocia', 600], ['fontanaMoedas', 'Fontana di Trevi', 'roma', 600], ['circuloPedras', 'Stonehenge', 'stonehenge', 700], ['vilaBranca', 'Vila branca', 'santorini', 700], ['portaoBerlim', 'Portão de Brandemburgo', 'berlim', 700], ['arcoTriunfo', 'Arco do Triunfo', 'paris', 800], ['palacioLouvre', 'Museu do Louvre', 'paris', 900], ['santaSofia', 'Santa Sofia', 'istambul', 1000], ['partenon', 'Partenon', 'atenas', 1200], ['sagradaFamilia', 'Sagrada Família', 'barcelona', 1400], ['coliseu', 'Coliseu', 'roma', 1500], ['torreEiffel', 'Torre Eiffel', 'paris', 1800]] },
  { id: 'norte', nome: 'América do Norte', l: [['lojaUrsos', 'Loja dos ursinhos', 'nova-york', 300], ['trajineras', 'Barcos de Xochimilco', 'cidade-do-mexico', 400], ['carnavalGelo', 'Carnaval de gelo', 'quebec', 500], ['tremVapor', 'Trem a vapor', 'grand-canyon', 500], ['pracaLuzes', 'Praça das luzes', 'nova-york', 700], ['capitolioHavana', 'Capitólio de Havana', 'havana', 800], ['casteloFrontenac', 'Château Frontenac', 'quebec', 1000], ['empireState', 'Empire State', 'nova-york', 1200], ['piramideKukulcan', 'Pirâmide de Kukulcán', 'chichen-itza', 1500]] },
  { id: 'africa', nome: 'África', l: [['girafasAcacia', 'Girafas na acácia', 'masai-mara', 300], ['elefantesPoeira', 'Família de elefantes', 'kilimanjaro', 350], ['jardimAzul', 'Jardim azul', 'marrakech', 400], ['balaoSafari', 'Balão do safári', 'masai-mara', 400], ['baobaGigante', 'Baobá gigante', 'cataratas-vitoria', 500], ['casasCores', 'Casas do Bo-Kaap', 'cidade-do-cabo', 600], ['grandeZimbabue', 'Grande Zimbábue', 'cataratas-vitoria', 700], ['colunasKarnak', 'Colunas de Karnak', 'luxor', 900], ['esfinge', 'Esfinge', 'gize', 1200], ['piramidesGize', 'Pirâmides de Gizé', 'gize', 1800]] },
  { id: 'asia', nome: 'Ásia', l: [['pandasBambu', 'Pandas no bambu', 'grande-muralha', 300], ['elefantesFesta', 'Elefantes em festa', 'taj-mahal', 400], ['dancaDragao', 'Dança do dragão', 'pequim', 500], ['exercitoBarro', 'Soldados de terracota', 'grande-muralha', 600], ['tunelTorii', 'Túnel de portais', 'quioto', 700], ['pagodeCerejeiras', 'Pagode das cerejeiras', 'monte-fuji', 800], ['torreVermelha', 'Torre de Tóquio', 'toquio', 1000], ['temploCeu', 'Templo do Céu', 'pequim', 1000], ['pavilhaoDourado', 'Pavilhão Dourado', 'quioto', 1200], ['tesouroPetra', 'O Tesouro de Petra', 'petra', 1400], ['angkorWat', 'Angkor Wat', 'angkor', 1500], ['tajMahal', 'Taj Mahal', 'taj-mahal', 1800]] },
  { id: 'oceania', nome: 'Oceania', l: [['kiwisMata', 'Kiwis na mata', 'rotorua', 300], ['cangurusCampo', 'Cangurus', 'sydney', 350], ['coalasEucalipto', 'Coalas no eucalipto', 'sydney', 350], ['colinaOvelhas', 'Colina das ovelhas', 'rotorua', 400], ['praiaSurfe', 'Praia do surfe', 'sydney', 500], ['casaReuniao', 'Casa de reunião maori', 'rotorua', 700], ['geiserGigante', 'Gêiser Pōhutu', 'rotorua', 800]] },
];
export const OBRAS = GRUPOS.flatMap((g) => g.l.map(([tipo, nome, cidade, preco]) => ({ tipo, nome, cidade, preco, grupo: g.id })));
const obra = (t) => OBRAS.find((o) => o.tipo === t), doId = (l, id) => l.find((q) => q.id === id);

// O tamanho da cidade cresce com tudo o que já foi comprado para ela.
export const TITULOS = [[0, 'Povoado'], [800, 'Vila'], [2500, 'Cidade'], [6000, 'Cidade grande'], [12000, 'Capital'], [22000, 'Metrópole'], [36000, 'Maravilha do mundo']];
export const fama = () => { const m = M(); return m.tem.reduce((s, t) => s + (obra(t)?.preco || 0), 0) + m.climas.reduce((s, t) => s + (doId(CLIMAS, t)?.preco || 0), 0) + m.pistas.reduce((s, t) => s + (doId(PISTAS, t)?.preco || 0), 0); };
export const titulo = (v = fama()) => TITULOS.filter(([p]) => v >= p).pop()[1];

const limpa = (t) => String(t || '').replace(/[^\p{L}\p{N} '.-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 16);
export function M() { // devolve sempre um cadastro válido, mesmo que o arquivo guardado esteja estragado
  const m = SV.minha, l = (v) => (Array.isArray(v) ? v : []); m.tem = [...new Set(['coreto', ...l(m.tem).filter(obra)])]; m.climas = [...new Set(['verao', ...l(m.climas).filter((t) => doId(CLIMAS, t))])]; m.pistas = [...new Set(['bosque', ...l(m.pistas).filter((t) => doId(PISTAS, t))])];
  if (!m.climas.includes(m.clima)) m.clima = 'verao'; if (!m.pistas.includes(m.pista)) m.pista = 'bosque'; m.nome = limpa(m.nome) || 'Minha Cidade';
  const v = new Set(); m.lotes = Array.from({ length: N }, (_, i) => { const t = l(m.lotes)[i]; if (!m.tem.includes(t) || v.has(t)) return ''; v.add(t); return t; }); return m;
}

let pronta = null, chave = '';
export function fase() { // a cidade no mesmo formato das outras, para o jogo correr nela sem saber a diferença
  const m = M(), ch = JSON.stringify([m.nome, m.lotes, m.clima, m.pista, titulo()]); if (pronta && ch === chave) return pronta; chave = ch;
  const p = doId(PISTAS, m.pista), c = doId(CLIMAS, m.clima), f = c.f, cid = m.lotes.map((t) => t && FASES.find((q) => q.id === obra(t).cidade)).filter(Boolean), g = cid[0] || FASES[0], unicas = [...new Set(cid.length ? cid : [FASES[0]])];
  const marcos = p.lotes.map(([s, d], i) => { const tipo = m.lotes[i] || 'terrenoVago', [w, pr] = MARCOS2[tipo].base, esc = Math.min(1.35, 44 / w, 34 / pr); return { tipo, s, d: d * (13 + pr * esc / 2), esc, lote: i }; });
  const n = m.lotes.filter(Boolean).length, T = titulo();
  return pronta = { minha: 1, id: 'minha', numero: 110 + PISTAS.indexOf(p), dif: .8, nome: m.nome, uf: '', estado: 'Construída por você', regiao: 'centroOeste', voltas: p.voltas, rivais: p.rivais, musica: c.musica,
    cartao: [`${T} com ${n} de ${N} terrenos ocupados.`, p.d + '.', cid.length ? `Os itens da pista vieram de ${g.nome}, a cidade do seu primeiro monumento.` : 'Construa um monumento de outra cidade e os itens da pista mudam.'], dicaTesouro: 'Está na metade do atalho.',
    pista: { largura: 14, pontos: p.pontos }, atalhos: [p.atalho], urbano: .55, nRampas: p.nRampas, nPocas: 1, marcos,
    paineis: [m.nome.toUpperCase(), T.toUpperCase(), 'FEITA POR MIM', 'ATLAS GT'], portico: { s: 0, cores: g.portico?.cores || [0xffc629, 0xd2452e, 0x2e9e5b] }, cores: f.cores, sol: f.sol, luz: f.luz,
    predios: { semente: 1300, estilo: undefined, ...f.predios }, ruaArborizada: { passo: 14, especies: f.arvores }, mata: f.mata, fundo: f.fundo, serra: { neve: [0, 0, 0], ...f.serra }, voam: f.voam,
    item: g.item, especial: g.especial, caixa: g.caixa, carrinho: g.carrinho, tesouro: { tipo: g.tesouro.tipo, nome: g.tesouro.nome }, perguntas: unicas.flatMap((q) => q.perguntas), figurinhas: [] };
}

// ---- tela ----
const ABAS = [['obras', 'Monumentos'], ['clima', 'Clima'], ['pista', 'Pista'], ['nome', 'Nome']]; let D, aba = 'obras', lote = 0, grupo = 'brasil', prova = null; // prova = { g, id } ainda não comprado
export function abreMinha(aj) { D = aj; aba = 'obras'; prova = null; const m = M(), i = m.lotes.findIndex((t) => !t); lote = i < 0 ? 0 : i; mira(); desenha(); }
export const mira = (fora) => { const j = D.jogo(), f = j.fase; if (!f.minha) return; f.menuAlvo = fora ? null : f.marcos[lote]; j.obra = !fora; };
const cadeado = '<svg class="cadeado" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10V7a5 5 0 0 1 10 0v3h1.500v11h-13V10zm2.400 0h5.200V7a2.600 2.600 0 0 0-5.200 0z"/></svg>';
const famaH = () => { const v = fama(), px = TITULOS.find(([p]) => p > v), de = TITULOS.filter(([p]) => p <= v).pop()[0]; return `<div class="fama"><span><b>${titulo(v)}</b>${px ? `<em>${px[0] - v} em obras para virar ${px[1]}</em>` : '<em>O maior título do jogo!</em>'}</span><i><u style="width:${px ? Math.max(3, (v - de) / (px[0] - de) * 100) : 100}%"></u></i></div>`; };
const CONTEUDO = {
  obras() {
    const m = M(), g = GRUPOS.find((q) => q.id === grupo), aqui = m.lotes[lote];
    return `<div class="fila lotes" role="tablist" aria-label="Terrenos">${m.lotes.map((t, i) => `<button role="tab" data-lote="${i}" aria-selected="${i === lote}" aria-label="Terreno ${i + 1}, ${t ? obra(t).nome : 'vazio'}" class="${t ? '' : 'vago'}">${t ? `<img data-m="${t}" data-t="Monumento" alt="">` : '<i>+</i>'}<b>${i + 1}</b></button>`).join('')}</div>
    <div class="aqui"><p><b>Terreno ${lote + 1}:</b> ${aqui ? obra(aqui).nome : 'escolha o que construir'}</p><button data-alto="1">Ver do alto</button></div>
    <div class="cidades">${GRUPOS.map((q) => `<button data-mundo="${q.id}" aria-pressed="${q.id === grupo}">${q.nome}<em>${q.l.filter(([t]) => m.tem.includes(t)).length}/${q.l.length}</em></button>`).join('')}</div>
    <div class="escolhe carros fila">${g.l.map(([t, nome, cid, preco]) => { const tem = m.tem.includes(t), livre = tem || !cid || D.venceu(cid), n = m.lotes.indexOf(t); return `<button data-obra="${t}" ${livre ? '' : 'disabled'} aria-pressed="${prova?.g === 'obra' ? prova.id === t : t === aqui}" class="${tem ? '' : 'loja'} ${livre ? '' : 'preso'}">${livre ? `<img data-m="${t}" data-t="Monumento" alt="">` : `<span class="foto">${cadeado}</span>`}<span>${nome}</span>${!livre ? `<em>Vença ${D.nomeDe(cid)}</em>` : n >= 0 ? `<em>No terreno ${n + 1}</em>` : tem ? '<em>Seu, guardado</em>' : D.moeda(preco)}</button>`; }).join('')}</div>`;
  },
  clima() { const m = M(); return `<h3>Que tempo faz na sua cidade?</h3><div class="escolhe">${CLIMAS.map((c) => { const tem = m.climas.includes(c.id); return `<button data-clima="${c.id}" aria-pressed="${prova?.g === 'clima' ? prova.id === c.id : m.clima === c.id}" class="${tem ? '' : 'loja'}"><i class="tempo" style="background:linear-gradient(${c.tinta[0]} 55%,${c.tinta[1]} 55%)"></i><span>${c.nome}</span>${tem ? '' : D.moeda(c.preco)}</button>`; }).join('')}</div>`; },
  pista() { const m = M(); return `<h3>Desenho da pista</h3><p>Os monumentos mudam de lugar junto com a pista.</p><div class="escolhe pistas">${PISTAS.map((p) => { const tem = m.pistas.includes(p.id); return `<button data-pistam="${p.id}" aria-pressed="${prova?.g === 'pista' ? prova.id === p.id : m.pista === p.id}" class="${tem ? '' : 'loja'}"><svg viewBox="-215 -215 430 430" aria-hidden="true"><path d="M${p.pontos.map((q) => q.join(' ')).join('L')}Z"/></svg><span>${p.nome}</span><em>${p.d}</em>${tem ? '' : D.moeda(p.preco)}</button>`; }).join('')}</div>`; },
  nome() { const m = M(); return `${famaH()}<h3>Nome da cidade</h3><p>Ele aparece nas placas da pista. Até 16 letras.</p><input id="nomeCidade" maxlength="16" autocomplete="off" autocapitalize="words" spellcheck="false" aria-label="Nome da cidade" value="${m.nome.replace(/'/g, '&#39;')}"><button data-batiza="1">Usar este nome</button>`; },
};
const LISTA = { obra: (id) => { const o = obra(id); return { nome: o.nome, preco: o.preco }; }, clima: (id) => doId(CLIMAS, id), pista: (id) => doId(PISTAS, id) };
function pe() {
  if (prova) { const q = LISTA[prova.g](prova.id), falta = q.preco - SV.moedas; return falta > 0 ? `<p class="ganhe">Faltam ${falta} moedas para ${q.nome}. Corra para juntar mais!</p>` : `<button class="principal" data-constroi="1">${prova.g === 'obra' ? 'Construir' : 'Comprar'} por ${D.moeda(q.preco)}</button>`; }
  return `${aba === 'obras' && M().lotes[lote] ? '<button data-tira="1">Desocupar</button>' : ''}<button class="principal" data-ir="cartao">Correr aqui</button>`;
}
export function desenha(guarda) {
  const f = document.querySelector('#tela.minha .folha'), y = guarda && f ? f.scrollTop : 0, xs = guarda && f ? [...f.querySelectorAll('.abas,.cidades,.fila')].map((q) => q.scrollLeft) : [], m = M();
  D.abre('garagem minha', `<section class="folha lateral"><header class="linha"><h2>${m.nome}</h2><span class="saldo">${D.moeda(SV.moedas)}</span><button class="sai" data-ir="sairMinha">Pronto</button></header>
  <nav class="abas" role="tablist">${ABAS.map(([k, n]) => `<button role="tab" data-abam="${k}" aria-selected="${k === aba}">${n}</button>`).join('')}</nav>${CONTEUDO[aba]()}<footer>${pe()}</footer></section>`);
  const g = document.querySelector('#tela .folha'); g.scrollTop = y; [...g.querySelectorAll('.abas,.cidades,.fila')].forEach((q, i) => { q.scrollLeft = xs[i] || 0; const s = q.querySelector('[aria-selected=true],[aria-pressed=true]'); if (s) { const a = s.offsetLeft - q.offsetLeft; if (a < q.scrollLeft || a + s.offsetWidth > q.scrollLeft + q.clientWidth) q.scrollLeft = a - 40; } }); D.fotos();
}
function refaz(festa, antes) { // ergue a cidade de novo com a mudança
  salva(); document.querySelector('#tela .folha')?.classList.add('obra'); D.refaz(() => { mira(); desenha(true); if (!festa) return; const q = D.jogo().fase.marcos[lote]; D.jogo().comemora('fogos', q, 3.2); som.fx.vitoria(); const T = titulo(); if (T !== antes) D.aviso(`${M().nome} agora é ${T}!`); });
}
export function clicaMinha(d) { // devolve true se o toque era daqui
  const m = M(), T = titulo();
  if (d.abam) { aba = d.abam; prova = null; desenha(); }
  else if (d.lote) { lote = +d.lote; prova = null; mira(); desenha(true); }
  else if (d.mundo) { grupo = d.mundo; prova = null; desenha(true); }
  else if (d.obra) { if (m.tem.includes(d.obra)) { prova = null; if (m.lotes[lote] === d.obra) return desenha(true), true; const a = m.lotes.indexOf(d.obra); if (a >= 0) m.lotes[a] = m.lotes[lote]; m.lotes[lote] = d.obra; refaz(); } else { prova = { g: 'obra', id: d.obra }; desenha(true); } }
  else if (d.clima) { if (m.climas.includes(d.clima)) { prova = null; if (m.clima !== d.clima) { m.clima = d.clima; refaz(); } else desenha(true); } else { prova = { g: 'clima', id: d.clima }; desenha(true); } }
  else if (d.pistam) { if (m.pistas.includes(d.pistam)) { prova = null; if (m.pista !== d.pistam) { m.pista = d.pistam; refaz(); } else desenha(true); } else { prova = { g: 'pista', id: d.pistam }; desenha(true); } }
  else if (d.alto) { D.jogo().obra = 2; D.abre('garagem minha alto', '<button class="principal" data-desce="1">Voltar à obra</button>'); }
  else if (d.desce) { mira(); desenha(); }
  else if (d.tira) { m.lotes[lote] = ''; refaz(); }
  else if (d.batiza) { const n = limpa(document.querySelector('#nomeCidade').value); if (n && n !== m.nome) { m.nome = n; refaz(); } else desenha(true); }
  else if (d.constroi) {
    if (!prova) return true; const { g, id } = prova, q = LISTA[g](id), onde = { obra: m.tem, clima: m.climas, pista: m.pistas }[g], cid = g === 'obra' && obra(id).cidade; if (onde.includes(id) || SV.moedas < q.preco || cid && !D.venceu(cid)) return true;
    SV.moedas -= q.preco; onde.push(id); if (g === 'obra') m.lotes[lote] = id; else m[g] = id; prova = null; refaz(1, T);
  } else return false; return true;
}
