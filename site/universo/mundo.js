// As leis do Universo: chamados, contas e consequências. Sem tela, para poder testar sozinho.
(function (raiz) {
'use strict';
var n = function (x, d) { var s = (+x).toFixed(d === undefined ? 1 : d); if (s.indexOf('.') > -1) s = s.replace(/\.?0+$/, ''); return s.replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, s.indexOf('.') > -1 ? '' : '.'); };
var mil = function (x) { return String(x).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
var ops = function (a, f) { return a.map(function (v) { return { v: v, t: f ? f(v) : String(v) }; }); };
var pega = function (r, a) { return a[Math.floor(r() * a.length)]; };
var D = [];

/* ---------- 1. Gravidade ---------- */
var PLAN = [[1.6, 'Lua', 'da Lua'], [3.7, 'Marte', 'de Marte'], [9.8, 'Terra', 'da Terra'], [11.2, 'Netuno', 'de Netuno'], [24.8, 'Júpiter', 'de Júpiter']];
var plan = function (g) { return PLAN.filter(function (p) { return p[0] === g; })[0]; };
var FORCAS = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16], ANG = [30, 45, 60, 75, 90];
function distancia(g, f, a) { // onde a bola cruza a altura da cesta, descendo
  var t = a * Math.PI / 180, vy = f * Math.sin(t), d = vy * vy - 2 * g * 1.05;
  return d < 0 ? 0 : f * Math.cos(t) * (vy + Math.sqrt(d)) / g;
}
function alturaEm(g, f, a, x) { var t = a * Math.PI / 180, k = f * Math.cos(t); return 2 + x * Math.tan(t) - g * x * x / (2 * k * k); }
D.push({
  id: 'grav', nome: 'Gravidade', mat: 'Ciências',
  cham: [
    { quem: 'Técnica do time', fala: 'Cada arremesso some no céu! Alguém trocou a gravidade da nossa quadra. Isto aqui é a Terra!', sol: { g: 9.8, f: 8, a: 45 }, ini: { g: 1.6 }, usa: ['g'], ops: { g: [1.6, 3.7, 9.8, 24.8] }, dica: 'O número mostra se a gravidade do lugar é forte ou fraca. O da Terra fica entre o de Marte e o de Júpiter.', lei: 'Quanto mais forte a gravidade, mais depressa a bola cai. Na Terra, a cada segundo de queda ela ganha 9,8 m/s de velocidade.' },
    { quem: 'Colônia de Marte', fala: 'Primeira quadra de Marte! Aqui a gravidade é fraca e não dá para mexer nela. Com que velocidade eu arremesso?', sol: { g: 3.7, f: 6, a: 45 }, ini: { f: 10 }, usa: ['f'], dica: 'Marte puxa menos que a Terra. Veja onde a última bola passou e corrija aos poucos.', lei: 'Com gravidade menor, o mesmo arremesso vai mais longe. Em Marte basta um arremesso mais fraco para a mesma cesta.' },
    { quem: 'Liga de Júpiter', fala: 'Em Júpiter a bola despenca! Acerte a velocidade e o ângulo e faça essa cesta por mim.', sol: { g: 24.8, f: 14, a: 45 }, ini: { f: 8, a: 30 }, usa: ['f', 'a'], dica: 'Comece com 45°, que leva a bola mais longe. Depois acerte só a velocidade.', lei: 'A velocidade e o ângulo trabalham juntos. Perto de 45° a bola alcança mais longe; acima disso ela sobe mais e avança menos.' }],
  gen: function (r) {
    var g = pega(r, PLAN), a = pega(r, [45, 45, 60]), f = pega(r, FORCAS.filter(function (f) { var d = distancia(g[0], f, a); return d > 3 && d < 9; }));
    var fi; do { fi = pega(r, FORCAS); } while (fi === f);
    return { quem: 'Quadra ' + g[2], fala: 'A gravidade aqui é ' + n(g[0]) + ' e o ângulo está travado em ' + a + '°. Acerte a velocidade do arremesso!', sol: { g: g[0], f: f, a: a }, ini: { f: fi }, usa: ['f'], dica: 'Gravidade forte pede arremesso forte. Gravidade fraca pede arremesso leve.', lei: 'Para a mesma distância, quanto maior a gravidade, maior precisa ser a velocidade.' };
  },
  ctrl: function (p) {
    var t = { g: { k: 'g', nome: 'Gravidade', ops: ops((p.ops && p.ops.g) || PLAN.map(function (x) { return x[0]; }), function (v) { return n(v) + ' (' + plan(v)[1] + ')'; }) }, f: { k: 'f', nome: 'Velocidade do arremesso', ops: ops(FORCAS, function (v) { return v + ' m/s'; }) }, a: { k: 'a', nome: 'Ângulo', ops: ops(ANG, function (v) { return v + '°'; }) } };
    return p.usa.map(function (k) { return t[k]; });
  },
  sim: function (p, v) {
    var g = v.g || p.sol.g, f = v.f || p.sol.f, a = v.a || p.sol.a, Dx = distancia(p.sol.g, p.sol.f, p.sol.a);
    var cai = distancia(g, f, a), y = alturaEm(g, f, a, Dx), rad = a * Math.PI / 180, vy = f * Math.sin(rad);
    var ok = cai > 0 && a < 90 && Math.abs(cai - Dx) < 0.32;
    var alc = f * Math.cos(rad) * (vy + Math.sqrt(vy * vy + 4 * g)) / g, topo = 2 + vy * vy / (2 * g), des = null, txt;
    if (ok) txt = 'Cesta! A bola caiu direitinho no aro.';
    else if (a === 90) { des = 'chuva'; txt = 'A 90° a bola sobe reto e volta reto. Na cabeça.'; }
    else if (alc > 30 || topo > 15) { des = 'orbita'; txt = 'A bola passou por cima da cidade e ainda não voltou.'; }
    else if (alc < 2.2) { des = 'panqueca'; txt = 'A bola nem saiu do lugar: caiu no pé e virou panqueca.'; }
    else txt = y > 3.05 || cai > Dx ? 'Passou por cima da cesta. Faltou puxar mais para baixo, ou sobrou velocidade.' : 'Caiu antes da cesta. Sobrou gravidade ou faltou velocidade.';
    return { ok: ok, des: des, txt: txt, g: g, f: f, a: a, D: Dx, alc: alc, topo: topo, tv: alc / Math.max(.01, f * Math.cos(rad)), dur: 2.4 };
  }
});

/* ---------- 2. Escala ---------- */
var BIC = { cachorro: ['O cachorro', .8], girafa: ['A girafa', 5], elefante: ['O elefante', 3], capivara: ['A capivara', .6], galinha: ['A galinha', .4] };
var tam = function (m) { return m < .01 ? n(m * 1000, 1) + ' mm' : m < 1 ? n(m * 100, 1) + ' cm' : n(m, 2) + ' m'; };
var FR = { '÷2': .5, '÷4': .25, '÷5': .2, '÷10': .1, '÷20': .05, '×2': 2, '×3': 3, '×5': 5, '×10': 10, '×1': 1, '× 1/2': .5, '× 2/3': 2 / 3, '× 3/4': .75, '× 1': 1, '× 2': 2 };
var num = function (t) { return t.slice(-1) === '%' ? parseFloat(t.replace('.', '')) / 100 : FR[t]; };
D.push({
  id: 'escala', nome: 'Tamanhos', mat: 'Matemática',
  cham: [
    { quem: 'Dona do Rex', fala: 'Meu cachorro acordou com 8 metros! Ele precisa voltar a ter 80 centímetros antes de abanar o rabo.', b: 'cachorro', atual: 8, certo: .8, c: [['×2', '×1', '÷2', '÷4', '÷10', '÷20']], ini: { x: '×1' }, dica: 'Passe tudo para centímetros: 8 metros são 800 cm. Quantas vezes 80 cabe em 800?', lei: '8 m são 800 cm. Dividir por 10 dá 80 cm. Antes de comparar medidas, deixe todas na mesma unidade.' },
    { quem: 'Zoológico', fala: 'A girafa encolheu para 50 centímetros e fugiu na mochila de alguém. O normal dela são 5 metros!', b: 'girafa', atual: .5, certo: 5, c: [['50%', '100%', '200%', '500%', '1.000%', '4.000%']], ini: { x: '100%' }, dica: '100% é o tamanho de agora. 200% é o dobro. Quantas vezes ela precisa crescer?', lei: 'Porcentagem é uma conta de vezes: 100% é 1 vez, 500% são 5 vezes e 1.000% são 10 vezes.' },
    { quem: 'Circo da Lua', fala: 'O elefante está com 8 metros e deveria ter 3. Só que a máquina quebrou em duas: uma parte usa fração, a outra usa porcentagem.', b: 'elefante', atual: 8, certo: 3, c: [['× 2', '× 1', '× 3/4', '× 1/2'], ['50%', '75%', '100%', '300%']], ini: { x: '× 1', y: '100%' }, dica: 'Faça uma de cada vez. Metade de 8 é 4. Que porcentagem de 4 dá 3?', lei: 'Fração e porcentagem são o mesmo tipo de conta: 1/2 é 50% e 3/4 é 75%. A ordem não muda o resultado.' }],
  gen: function (r) {
    var b = pega(r, ['cachorro', 'elefante', 'girafa', 'capivara', 'galinha']), certo = BIC[b][1], pc = r() < .5;
    var L = pc ? ['10%', '20%', '25%', '50%', '100%', '200%', '500%'] : ['÷10', '÷5', '÷4', '÷2', '×1', '×2', '×5', '×10'], m, um = pc ? '100%' : '×1';
    do { m = pega(r, L); } while (m === um);
    var at = Math.round(certo / num(m) * 1000) / 1000;
    return { quem: 'Fazenda maluca', fala: BIC[b][0] + ' está com ' + tam(at) + ' e deveria ter ' + tam(certo) + '. Arruma isso!', b: b, atual: at, certo: certo, c: [L], ini: { x: um }, dica: 'Ponha as duas medidas na mesma unidade e veja quantas vezes uma cabe na outra.', lei: tam(at) + ' com ' + m + ' dá ' + tam(certo) + '.' };
  },
  ctrl: function (p) { return p.c.map(function (l, i) { return { k: 'xy'[i], nome: p.c.length > 1 ? ['Parte da fração', 'Parte da porcentagem'][i] : 'Mudar o tamanho', ops: ops(l) }; }); },
  sim: function (p, v) {
    var f = p.atual * num(v.x) * (v.y ? num(v.y) : 1), ok = Math.abs(f - p.certo) < p.certo * .02, des = null, q = BIC[p.b][0], txt;
    if (ok) txt = q + ' ficou com ' + tam(f) + '. Tamanho perfeito!';
    else if (f >= 15) { des = 'zilla'; txt = q + ' ficou com ' + tam(f) + ' e agora aparece no mapa da cidade.'; }
    else if (f <= .3 || f < p.certo * .13) { des = 'bolso'; txt = q + ' ficou com ' + tam(f) + '. Alguém traga uma lupa.'; }
    else if (f > p.certo * 1.9 && f >= 5) { des = 'casa'; txt = q + ' ficou com ' + tam(f) + ' e subiu na casa do vizinho.'; }
    else txt = q + ' ficou com ' + tam(f) + '. O certo são ' + tam(p.certo) + '.';
    return { ok: ok, des: des, txt: txt, tam: f, b: p.b, de: p.atual, dur: 1.6 };
  }
});

/* ---------- 3. Escrita ---------- */
var FRASES = {
  gente: { quem: 'Família Souza', fala: 'Socorro! Vovó leu o bilhete da cozinha e correu atrás de todo mundo com um garfo! Ponha a vírgula no lugar.', cena: 'mesa', partes: ['Vamos', 'comer', 'gente!'], ini: 0,
    res: { 0: [0, 'Sem vírgula, a gente virou o almoço.', 'canibal'], 1: [0, 'Com a vírgula aí, o convite ainda é para comer gente.', 'canibal'], 2: [1, 'Agora a frase chama a gente para comer. Ufa!'] },
    dica: 'Quem está sendo chamado? Separe esse nome do resto da frase.', lei: 'Quando chamamos alguém na frase, separamos com vírgula. Esse chamado tem nome: vocativo.' },
  coco: { quem: 'Turista na praia', fala: 'Pedi uma bebida e me trouxeram uma coisa horrível. Troque a palavra do cardápio, por favor!', cena: 'praia', frase: ['Uma água de', 'bem gelada!'], pal: ['cocô', 'coco', 'côco'], ini: 'cocô',
    res: { 'cocô': [0, 'O garçom serviu exatamente o que estava escrito.', 'coco'], 'coco': [1, 'Água de coco geladinha. O turista aplaudiu.'], 'côco': [0, 'Essa palavra não existe. O garçom trouxe um copo vazio.'] },
    dica: 'A fruta se fala com força no primeiro CO e não leva acento.', lei: 'Coco (a fruta) é paroxítona terminada em O e não leva acento. Cocô é oxítona terminada em O e leva.' },
  perdao: { quem: 'Biscoito, o cachorrinho', fala: 'Au! Roubei uma salsicha e o juiz mandou este bilhete. O guarda obedece ao que lê. Me livra dessa!', cena: 'cela', partes: ['Perdoar', 'impossível', 'prender!'], ini: 2,
    res: { 0: [0, 'Sem vírgula a frase tem dois sentidos. O guarda leu, releu e travou.', 'trava'], 1: [1, 'Perdoar! Prender é impossível. Biscoito está livre.'], 2: [0, 'Perdoar é impossível, então prender. Biscoito continua na cela.'] },
    dica: 'Leia em voz alta com a pausa em cada lugar. O que é impossível: perdoar ou prender?', lei: 'Mudar a vírgula de lugar muda quem combina com quem na frase, e o sentido pode virar o contrário.' },
  trem: { quem: 'Vaca nos trilhos', fala: 'Muuu! O maquinista perguntou “sigo em frente?” e a resposta saiu errada. O trem precisa parar!', cena: 'trem', partes: ['Não', 'pare', 'agora!'], ini: 0,
    res: { 0: [0, 'Não pare agora? Então o trem não parou. A vaca pulou por um triz.'], 1: [1, 'Não! Pare agora. O trem freou a tempo.'], 2: [0, 'Não pare? O maquinista obedeceu e seguiu em frente.'] },
    dica: 'O “não” responde à pergunta sozinho. Depois vem a ordem.', lei: 'O “não” que responde a uma pergunta vem separado por vírgula do resto da frase.' },
  sabia: { quem: 'Laranjeira do quintal', fala: 'Quem devia cantar no meu galho era um passarinho. Subiu outra pessoa! Troque a palavra.', cena: 'galho', frase: ['Mandem um', 'cantar no galho!'], pal: ['sábio', 'sabia', 'sabiá'], ini: 'sábio',
    res: { 'sábio': [0, 'Sábio é quem sabe muito. Ele subiu na árvore e canta mal.'], 'sabia': [0, 'Sabia é do verbo saber. Ninguém entendeu e ninguém veio.'], 'sabiá': [1, 'O sabiá pousou e cantou lindo.'] },
    dica: 'No nome do passarinho, a força está no final.', lei: 'O acento mostra a sílaba forte e muda a palavra: sábio, sabia e sabiá são três coisas diferentes.' }
};
Object.keys(FRASES).forEach(function (k) { var f = FRASES[k]; f.ini = f.pal ? { w: f.ini } : { v: f.ini }; });
D.push({
  id: 'escrita', nome: 'Palavras', mat: 'Português',
  cham: [FRASES.gente, FRASES.coco, FRASES.perdao],
  gen: function (r) { return FRASES[pega(r, ['gente', 'coco', 'perdao', 'trem', 'sabia', 'trem', 'sabia'])]; },
  ctrl: function (p) {
    if (p.pal) return [{ k: 'w', nome: 'Palavra certa', tipo: 'palavra', frase: p.frase, ops: ops(p.pal) }];
    return [{ k: 'v', nome: 'Toque onde vai a vírgula', tipo: 'virgula', partes: p.partes, ops: ops([0, 1, 2]) }];
  },
  sim: function (p, v) { var k = p.pal ? v.w : v.v, r = p.res[k]; return { ok: !!r[0], txt: r[1], des: r[2] || null, cena: p.cena, k: k, frase: p.pal ? p.frase[0] + ' ' + k + ' ' + p.frase[1] : p.partes.map(function (x, i) { return x + (i + 1 === k ? ',' : ''); }).join(' '), dur: 1.8 }; }
});

/* ---------- 4. Luz ---------- */
var CORES = [['amarelo', 100, 100, 0], ['branco', 100, 100, 100], ['laranja', 100, 50, 0], ['rosa', 100, 0, 100, 'magenta'], ['ciano', 0, 100, 100, 'azul-piscina'], ['violeta', 50, 0, 100], ['azul-celeste', 0, 50, 100], ['verde-limão', 50, 100, 0]];
var DLUZ = { amarelo: 'Amarelo é vermelho com verde.', branco: 'Branco precisa das três luzes.', laranja: 'Laranja é um amarelo com menos verde: use meia força.', rosa: 'Rosa forte é vermelho com azul.', ciano: 'Azul-piscina é verde com azul.', violeta: 'Violeta é azul com um pouco de vermelho: use meia força.', 'azul-celeste': 'Azul-celeste é azul com um pouco de verde: use meia força.', 'verde-limão': 'Verde-limão é verde com um pouco de vermelho: use meia força.' };
var nomeCor = function (r, g, b) { var c = CORES.filter(function (c) { return c[1] === r && c[2] === g && c[3] === b; })[0]; if (c) return c[0]; if (r + g + b === 0) return 'preto'; if (r === g && g === b) return 'cinza'; if (!g && !b) return 'vermelho'; if (!r && !b) return 'verde'; if (!r && !g) return 'azul'; return null; };
var luz = function (c, extra) { return Object.assign({ cor: c[0], alvo: [c[1], c[2], c[3]] }, extra); };
D.push({
  id: 'luz', nome: 'Luz e cor', mat: 'Ciências e Arte',
  cham: [
    luz(CORES[0], { quem: 'Teatro das Aves', fala: 'O canário entrou no palco azul! Só temos três refletores: vermelho, verde e azul. Quero ele amarelo.', niv: [0, 100], ini: { r: 0, g: 0, b: 100 }, dica: 'Luz não é tinta. Tente juntar duas luzes que não sejam a azul.', lei: 'Luz vermelha com luz verde dá amarelo. Misturar luz é diferente de misturar tinta. A tela do seu celular faz assim!' }),
    luz(CORES[1], { quem: 'Teatro das Aves', fala: 'A pomba da paz está rosa. Ela precisa ficar branquinha, e eu não tenho refletor branco!', niv: [0, 100], ini: { r: 100, g: 0, b: 100 }, dica: 'Qual das três luzes ainda está apagada?', lei: 'Vermelho, verde e azul juntos parecem brancos para os nossos olhos. A luz do Sol também é uma mistura: no arco-íris, as cores dela se separam.' }),
    luz(CORES[2], { quem: 'Teatro das Aves', fala: 'Agora o difícil: o sabiá-laranjeira pede luz laranja. Os refletores têm meia força também.', niv: [0, 50, 100], ini: { r: 50, g: 50, b: 50 }, dica: 'Laranja fica entre o vermelho e o amarelo. Quanto de verde você põe?', lei: 'Laranja é bastante vermelho com metade de verde. Com três luzes em forças diferentes dá para fazer milhões de cores.' })],
  gen: function (r) {
    var c = pega(r, CORES), n3 = c.slice(1, 4).indexOf(50) > -1, ini; do { ini = { r: pega(r, [0, 100]), g: pega(r, [0, 100]), b: pega(r, [0, 100]) }; } while (ini.r === c[1] && ini.g === c[2] && ini.b === c[3]);
    return luz(c, { quem: 'Teatro das Aves', fala: 'O próximo artista pede luz ' + ({ branco: 'branca', amarelo: 'amarela', rosa: 'rosa forte', ciano: 'ciano (azul-piscina)' }[c[0]] || c[0]) + '. Está quase na hora do show!', niv: n3 ? [0, 50, 100] : [0, 100], ini: ini, dica: DLUZ[c[0]], lei: 'Vermelho ' + c[1] + '%, verde ' + c[2] + '% e azul ' + c[3] + '% dão ' + c[0] + '.' });
  },
  ctrl: function (p) { var o = ops(p.niv, function (v) { return v === 0 ? 'Apagada' : v === 50 ? 'Meia força' : 'Acesa'; }); return [{ k: 'r', nome: 'Luz vermelha', ops: o, cor: '#e2402b' }, { k: 'g', nome: 'Luz verde', ops: o, cor: '#2f9e44' }, { k: 'b', nome: 'Luz azul', ops: o, cor: '#2f6fde' }]; },
  sim: function (p, v) {
    var ok = v.r === p.alvo[0] && v.g === p.alvo[1] && v.b === p.alvo[2], nc = nomeCor(v.r, v.g, v.b), des = null, txt;
    if (ok) txt = 'Luz perfeita! A plateia ficou de pé.';
    else if (nc === 'preto') { des = 'apagao'; txt = 'Tudo apagado. A plateia aplaudiu o escuro por engano.'; }
    else if (nc === 'verde') { des = 'marciano'; txt = 'Só luz verde: a plateia jura que viu um pássaro marciano.'; }
    else if (nc === 'cinza') { des = 'fantasma'; txt = 'Três luzes a meia força dão um branco fraquinho. Parece um fantasma.'; }
    else txt = (nc ? 'O pássaro ficou ' + nc + '.' : 'Ficou uma cor misturada.') + ' O pedido é ' + p.cor + '.';
    return { ok: ok, des: des, txt: txt, r: v.r, g: v.g, b: v.b, dur: 1.4 };
  }
});

/* ---------- 5. Água ---------- */
var CONG = { 0: 0, 5: -3, 10: -6.6, 15: -10.9, 20: -16.5 }, ferve = function (h) { return 100 - h / 300; };
var estrada = function (T, sal, ini) { return { t: 'estrada', T: T, sal: sal, ini: { s: ini } }; };
D.push({
  id: 'agua', nome: 'Água', mat: 'Ciências',
  cham: [
    { t: 'piscina', quem: 'Clube Tropical', fala: 'A piscina virou uma pedra de gelo com a galera em cima. Queremos água gostosa para nadar!', ini: { T: -5 }, dica: 'O gelo derrete acima de 0 °C. E o seu corpo tem uns 36 °C: a água boa fica um pouco abaixo disso.', lei: 'Ao nível do mar, a água é gelo abaixo de 0 °C, líquida entre 0 e 100 °C, e ferve a 100 °C.' },
    Object.assign(estrada(-6, 10, 0), { quem: 'Caminhoneira', fala: 'Estrada congelada a 6 graus negativos! Não dá para esquentar o mundo, mas dá para jogar sal. Use só o necessário.', dica: 'Cada tanto de sal faz a água congelar mais embaixo. Você precisa passar um pouquinho de 6 graus negativos.', lei: 'Com sal, fica mais difícil a água virar gelo. Com 10% de sal ela só congela perto de 6,6 graus negativos. Sal demais estraga carros e plantas.' }),
    { t: 'panela', quem: 'Alpinista no Everest', fala: 'Fogo no máximo, a água ferve sem parar e o macarrão continua duro! O que tem de errado com esta panela?', ini: { h: 8848, f: 150 }, dica: 'A água fervendo não passa da temperatura de fervura. Lá no alto, ela ferve a uma temperatura menor.', lei: 'Quanto mais alto, menor a pressão do ar, e a água ferve mais fria: perto de 70 °C no Everest. A panela de pressão faz o contrário e cozinha mais rápido.' }],
  gen: function (r) {
    if (r() < .35) return Object.assign({}, D[4].cham[2], { quem: 'Cozinha da montanha', ini: { h: pega(r, [3000, 5000, 8848]), f: 150 } });
    var c = pega(r, [[-2, 5], [-5, 10], [-6, 10], [-9, 15], [-10, 15], [-14, 20]]);
    return Object.assign(estrada(c[0], c[1], 0), { quem: 'Polícia Rodoviária', fala: 'Estrada congelada, ' + (-c[0]) + ' graus negativos. Jogue o mínimo de sal que derreta o gelo!', dica: 'A cada 5% de sal, a água só congela com uns 3 a 6 graus a menos.', lei: 'Com ' + c[1] + '% de sal, a água só congela a ' + n(-CONG[c[1]]) + ' graus negativos.' });
  },
  ctrl: function (p) {
    if (p.t === 'piscina') return [{ k: 'T', nome: 'Temperatura da água', ops: ops([-20, -5, 10, 28, 45, 70, 110], function (v) { return v + ' °C'; }) }];
    if (p.t === 'estrada') return [{ k: 's', nome: 'Sal na água da estrada', ops: ops([0, 5, 10, 15, 20], function (v) { return v + '%'; }) }];
    return [{ k: 'h', nome: 'Altitude da cozinha', ops: ops([0, 3000, 5000, 8848], function (v) { return v ? mil(v) + ' m' : 'Praia, 0 m'; }) }, { k: 'f', nome: 'Fogo', ops: ops([60, 90, 150], function (v) { return { 60: 'Baixo', 90: 'Médio', 150: 'Alto' }[v]; }) }];
  },
  sim: function (p, v) {
    var o = { t: p.t, dur: 1.8, des: null }, T;
    if (p.t === 'piscina') {
      T = o.T = v.T; o.ok = T === 28;
      o.txt = o.ok ? 'Água líquida a 28 °C. Todo mundo pulou!' : T === -20 ? 'A 20 graus negativos até os banhistas viraram picolé.' : T < 0 ? 'Ainda é gelo: abaixo de 0 °C ele não derrete.' : T === 10 ? 'Virou água, mas a 10 °C ninguém passa do dedão.' : T < 100 ? 'A ' + T + ' °C a piscina virou sopa de banhista. Todos para fora!' : 'Passou de 100 °C: a piscina ferveu e foi embora em vapor.';
      if (T === -20) o.des = 'picole'; if (T >= 45) o.des = 'sopa';
    } else if (p.t === 'estrada') {
      o.T = p.T; o.s = v.s; o.cong = CONG[v.s]; o.liq = o.cong < p.T; o.ok = v.s === p.sal;
      o.txt = o.ok ? 'O gelo derreteu com o mínimo de sal. Pista liberada!' : !o.liq ? 'Com ' + v.s + '% de sal a água congela a ' + (o.cong ? n(-o.cong) + ' graus negativos' : '0 °C') + '. A pista está mais fria que isso e segue gelada.' : 'Derreteu, mas sobrou sal: as vacas vieram lamber a estrada.';
      if (o.liq && !o.ok) o.des = 'lambida';
    } else {
      o.h = v.h; o.f = v.f; o.fer = ferve(v.h); o.T = Math.min(v.f, o.fer); o.ok = o.T >= 96;
      o.txt = o.ok ? 'Água fervendo a 100 °C. Macarrão no ponto!' : v.f < o.fer ? 'O fogo só levou a água a ' + n(o.T, 0) + ' °C. O macarrão continua duro.' : 'A água ferveu, mas a ' + n(o.fer, 0) + ' °C. Mais fogo não esquenta água que já ferve.';
    }
    return o;
  }
});

/* ---------- 6. Lua ---------- */
var FASES = ['Lua nova', 'Lua crescente fininha', 'Quarto crescente', 'Lua quase cheia', 'Lua cheia', 'Lua começando a minguar', 'Quarto minguante', 'Lua minguante fininha'];
var LUA = [
  { quem: 'Clube do Lobisomem', fala: 'Nossa festa anual é hoje e a Lua veio pela metade! Precisamos dela inteirinha, bem redonda.', al: [4], ini: { p: 2 }, dica: 'A metade iluminada é sempre a que olha para o Sol. De onde a Terra vê essa metade toda?', lei: 'Na lua cheia, a Terra fica entre o Sol e a Lua, e vemos toda a face iluminada.' },
  { quem: 'Caçadora de eclipses', fala: 'Viajei o mundo para ver o Sol ser tapado pela Lua. Coloque a Lua no lugar certo!', al: [0], ini: { p: 5 }, dica: 'Para tapar o Sol, a Lua precisa estar bem na frente dele.', lei: 'O eclipse do Sol só acontece na lua nova. Não é todo mês, porque o caminho da Lua é um pouco inclinado.' },
  { quem: 'Vila dos Pescadores', fala: 'A maré está subindo demais e molhando as casas. Que lugar da Lua deixa a maré mais fraca?', al: [2, 6], ini: { p: 4 }, dica: 'Sol e Lua puxam o mar. Quando estão na mesma linha, a força soma. Tire a Lua dessa linha.', lei: 'Na lua nova e na cheia, Sol e Lua puxam alinhados e a maré varia mais. Nos quartos, a diferença entre maré alta e baixa é menor.' }];
D.push({
  id: 'lua', nome: 'Lua e marés', mat: 'Ciências',
  cham: LUA,
  gen: function (r) {
    var x = pega(r, [LUA[0], LUA[1], LUA[2],
      { quem: 'Fotógrafa em Curitiba', fala: 'Quero a Lua fininha em forma de C, como ela aparece no Brasil logo depois da lua nova.', al: [1], dica: 'No desenho, a Lua anda da nova para a cheia passando por baixo. Um passo depois da nova.', lei: 'Vista do Brasil, a Lua fininha em C está crescendo. No hemisfério norte é ao contrário.' },
      { quem: 'Pintor de Porto Alegre', fala: 'Preciso da Lua fininha em forma de D, a última que aparece antes da lua nova.', al: [7], dica: 'É a posição logo antes de a Lua voltar para a frente do Sol.', lei: 'Depois da cheia, a parte iluminada diminui até sumir na lua nova. O ciclo todo leva uns 29 dias e meio.' }]), i;
    do { i = Math.floor(r() * 8); } while (x.al.indexOf(i) > -1); return x === LUA[0] ? x : Object.assign({}, x, { ini: { p: i } });
  },
  ctrl: function () { return [{ k: 'p', nome: 'Lugar da Lua em volta da Terra', volta: true, ops: ops([0, 1, 2, 3, 4, 5, 6, 7], function (v) { return 'Posição ' + (v + 1); }) }]; },
  sim: function (p, v) {
    var ok = p.al.indexOf(v.p) > -1, des = null, mar = p.al.length > 1, txt;
    if (ok) txt = mar ? FASES[v.p] + ': a maré acalmou e as casas secaram.' : v.p === 0 ? 'A Lua tapou o Sol. Que eclipse!' : v.p === 4 ? 'Lua cheia! Auuuuu!' : FASES[v.p] + ', do jeitinho do pedido.';
    else if (v.p === 0) { des = 'eclipse'; txt = 'A Lua entrou na frente do Sol e escureceu ao meio-dia. As galinhas foram dormir.'; }
    else if (v.p === 4) { des = 'lobos'; txt = 'Lua cheia sem aviso! Os lobisomens apareceram.' + (mar ? ' E a maré continua alta.' : ''); }
    else if (v.p === 1 || v.p === 7) { des = 'sorriso'; txt = FASES[v.p] + ': tão fina que parece um sorriso. Não é o que pediram.'; }
    else txt = FASES[v.p] + '. Ainda não é o que pediram.';
    return { ok: ok, des: des, txt: txt, p: v.p, mar: mar, sol: p.al[0] === 0, dur: 1.8 };
  }
});

/* ---------- 7. Alavanca ---------- */
D.push({
  id: 'alav', nome: 'Alavancas', mat: 'Ciências e Matemática',
  cham: [
    { quem: 'Parquinho', fala: 'O papai de 80 kg sentou e a Bia, de 40 kg, está presa lá no alto. Onde ele senta para a gangorra equilibrar?', e: ['bia', 40, 2], kg: [80], ds: [0, 1, 2, 3, 4], ini: { d: 4 }, dica: 'Multiplique peso por distância. Do lado da Bia: 40 × 2. O outro lado precisa dar igual.', lei: 'A gangorra equilibra quando peso × distância dá igual dos dois lados: 40 × 2 = 80 × 1.' },
    { quem: 'Savana', fala: 'A Bia, de 30 kg, quer equilibrar um elefante de 3.000 kg que está a 1 metro do apoio. Dá para fazer com uma tábua bem comprida?', e: ['elefante', 3000, 1], kg: [30], ds: [1, 10, 50, 100, 200], ini: { d: 1 }, dica: 'O elefante pesa quantas Bias? A distância dela precisa ser esse número de vezes maior.', lei: 'O elefante pesa 100 vezes mais, então a Bia fica 100 vezes mais longe. Alavanca troca força por distância.' },
    { quem: 'Museu', fala: 'Este baú de 60 kg está a 3 metros do apoio. Escolha o peso e a distância certos para equilibrar.', e: ['bau', 60, 3], kg: [20, 45, 50, 90], ds: [1, 2, 3, 4], ini: { k: 20, d: 1 }, dica: 'O lado do baú vale 60 × 3 = 180. Que peso vezes que distância dá 180?', lei: 'Mais de uma resposta serve: 45 × 4 e 90 × 2 dão 180, igual a 60 × 3.' }],
  gen: function (r) {
    var d, kg, dE, kE; do { kg = pega(r, [20, 30, 40, 50, 60, 80]); d = pega(r, [1, 2, 3, 4, 5, 6]); dE = pega(r, [1, 2, 3, 4]); kE = kg * d / dE; } while (kE % 5 || kE === kg || kE > 150 || kE < 15);
    var di; do { di = pega(r, [0, 1, 2, 3, 4, 5, 6]); } while (di === d);
    return { quem: 'Porto de carga', fala: 'Baú de ' + kE + ' kg a ' + dE + ' m do apoio. O outro peso tem ' + kg + ' kg. A que distância ele fica?', e: ['bau', kE, dE], kg: [kg], ds: [0, 1, 2, 3, 4, 5, 6], ini: { d: di }, dica: 'Faça ' + kE + ' × ' + dE + ' e divida por ' + kg + '.', lei: kE + ' × ' + dE + ' = ' + kg + ' × ' + d + '. Equilíbrio!' };
  },
  ctrl: function (p) { var c = [{ k: 'd', nome: 'Distância até o apoio', ops: ops(p.ds, function (v) { return v ? v + ' m' : 'No meio, 0 m'; }) }]; if (p.kg.length > 1) c.unshift({ k: 'k', nome: 'Peso', ops: ops(p.kg, function (v) { return v + ' kg'; }) }); return c; },
  sim: function (p, v) {
    var kg = v.k || p.kg[0], A = p.e[1] * p.e[2], B = kg * v.d, ok = A === B, des = null, txt, conta = ' De um lado ' + mil(A) + ', do outro ' + mil(B) + '.';
    if (ok) txt = 'Equilibrou! ' + mil(p.e[1]) + ' × ' + p.e[2] + ' = ' + kg + ' × ' + v.d + '.';
    else if (v.d === 0) { des = 'meio'; txt = 'Bem em cima do apoio, o peso não faz força nenhuma para girar.' + conta; }
    else if (B >= A * 4) { des = 'foguete'; txt = 'Pesou tanto que o outro lado saiu voando!' + conta; }
    else if (B <= A / 4) { des = 'catapulta'; txt = 'Catapulta! Quem estava na ponta leve foi parar nas nuvens.' + conta; }
    else txt = (B > A ? 'Desceu do lado direito.' : 'Desceu do lado esquerdo.') + conta;
    return { ok: ok, des: des, txt: txt, kg: kg, d: v.d, A: A, B: B, dur: 1.8 };
  }
});

/* ---------- 8. Estações ---------- */
var LUG = [['Gramado', -29], ['Ushuaia', -55], ['Quebec', 47], ['Moscou', 56]];
function horas(lat, dec) { var x = -Math.tan(lat * Math.PI / 180) * Math.tan(dec * Math.PI / 180); return x <= -1 ? 24 : x >= 1 ? 0 : Math.acos(x) * 24 / Math.PI; }
function estacao(lat, pos, tilt) { if (!tilt) return 'nenhuma'; if (pos === 0) return lat > 0 ? 'verão' : 'inverno'; if (pos === 2) return lat > 0 ? 'inverno' : 'verão'; if (pos === 1) return lat > 0 ? 'outono' : 'primavera'; return lat > 0 ? 'primavera' : 'outono'; }
D.push({
  id: 'estac', nome: 'Estações do ano', mat: 'Ciências e Geografia',
  cham: [
    { t: 'lugar', quem: 'Papai Noel em Gramado', fala: 'É Natal no Rio Grande do Sul e está nevando! Aqui dezembro é verão. Leve a Terra para o lugar certo da volta.', lug: 'Gramado', lat: -29, quer: 'verão', tilt: 23, ini: { p: 0 }, usa: ['p'], dica: 'Olhe o eixo inclinado. É verão no sul quando a parte de baixo da Terra está virada para o Sol.', lei: 'A Terra gira inclinada. Em dezembro, o hemisfério sul fica virado para o Sol: verão aqui e inverno no norte.' },
    { t: 'ano', quem: 'Sindicato das Árvores', fala: 'O ano inteiro ficou igual! Não tem outono, nem flor na primavera. Quem desentortou a Terra?', lug: 'Gramado', lat: -29, pos: 2, ini: { t: 0 }, usa: ['t'], dica: 'Nosso planeta é inclinado, mas só um pouco: menos que a metade de um ângulo reto.', lei: 'As estações existem porque o eixo da Terra é inclinado cerca de 23 graus. Não é por estar mais perto ou longe do Sol!' },
    { t: 'sol24', quem: 'Hotel no norte da Noruega', fala: 'Vendemos férias com sol à meia-noite, mas aqui escurece todo dia! Ponha a inclinação verdadeira da Terra, sem exagero, e o lugar certo dela.', lug: 'Tromsø', lat: 69.6, ini: { p: 2, t: 0 }, usa: ['p', 't'], dica: 'A Noruega fica no norte. A inclinação verdadeira é de 23°. Agora vire o norte para o Sol.', lei: 'Perto dos polos, o verão tem dias de 24 horas de sol. No inverno acontece o contrário: noites que duram semanas.' }],
  gen: function (r) {
    var l = pega(r, LUG), pos = Math.floor(r() * 4), q = estacao(l[1], pos, 23), i; do { i = Math.floor(r() * 4); } while (i === pos);
    return { t: 'lugar', quem: 'Prefeitura de ' + l[0], fala: 'Aqui é o hemisfério ' + (l[1] > 0 ? 'norte' : 'sul') + ' e a gente precisa de ' + q + '. Arrume o lugar da Terra!', lug: l[0], lat: l[1], quer: q, tilt: 23, ini: { p: i }, usa: ['p'], dica: 'Verão: o seu lado olha para o Sol. A Terra anda 1, 2, 3, 4. Depois do verão vem o outono, depois o inverno.', lei: 'Quando é ' + q + ' em um hemisfério, no outro é a estação oposta.' };
  },
  ctrl: function (p) { var t = { p: { k: 'p', nome: 'Lugar da Terra em volta do Sol', volta: true, ops: ops([0, 1, 2, 3], function (v) { return 'Posição ' + (v + 1); }) }, t: { k: 't', nome: 'Inclinação da Terra', ops: ops([0, 23, 45, 90], function (v) { return v + '°'; }) } }; return p.usa.map(function (k) { return t[k]; }); },
  sim: function (p, v) {
    var pos = v.p === undefined ? p.pos : v.p, tilt = v.t === undefined ? p.tilt : v.t, dec = tilt * [1, 0, -1, 0][pos], h = horas(p.lat, dec), e = estacao(p.lat, pos, tilt);
    var o = { t: p.t, pos: pos, tilt: tilt, h: h, e: e, lat: p.lat, lug: p.lug, des: null, dur: 1.8 }, hs = Math.round(h) + ' horas de sol';
    if (p.t === 'ano') { o.ok = tilt === 23; o.dur = 3.2; if (o.ok) o.txt = 'Verão, outono, inverno e primavera de volta. As árvores agradecem.'; else if (!tilt) { o.des = 'mesmice'; o.txt = 'Sem inclinação, todo dia do ano é igual. Que tédio!'; } else if (tilt === 45) o.txt = 'Exagerou: verão de derreter chinelo e inverno de congelar pensamento.'; }
    else if (p.t === 'sol24') { o.ok = tilt === 23 && pos === 0; o.txt = o.ok ? 'Sol à meia-noite! 24 horas de luz e hotel lotado.' : !tilt ? 'Com a Terra em pé, todo lugar tem 12 horas de dia e 12 de noite.' : pos === 0 ? 'Teve sol de 24 horas, mas com 45° o resto do mundo ficou maluco. Use a inclinação de verdade.' : pos === 2 ? 'O norte ficou de costas para o Sol: noite de 24 horas!' : Math.round(h) + ' horas de dia. O hotel precisa de 24.'; if (!tilt) o.des = 'mesmice'; else if (pos === 2) o.des = 'noitona'; }
    else { o.ok = e === p.quer; o.txt = o.ok ? { 'verão': 'Verão em ', 'inverno': 'Inverno em ', 'outono': 'Outono em ', 'primavera': 'Primavera em ' }[e] + p.lug + ', com ' + hs + ' por dia!' : 'Ficou ' + e + ' em ' + p.lug + ', com ' + hs + ' por dia.'; }
    if (tilt === 90) { o.ok = false; o.des = 'deitada'; o.txt = 'Terra deitada! Quase o planeta inteiro teria dias e noites de semanas ou meses.'; }
    return o;
  }
});

/* ---------- 9. Cadeia alimentar ---------- */
function ecologia(cap, on, chuva) {
  var G = 80, C = cap, O = on, s = [[G, C, O]], maxC = C, minG = G, seca = 0, some = 0;
  for (var a = 0; a < 10; a++) {
    var come = Math.min(G, C * .364), fed = C > .5 ? come / (C * .364) : 1;
    G = Math.min(100, (G - come) + (3 + (G - come) * .514) * chuva);
    C = C * (1 + .3675 * fed - .55 * (1 - fed));
    var caca = Math.min(C * .7, O * 4.056 * C / (C + 17.32)); C = Math.max(0, C - caca); if (C < 1) C = 0;
    if (O > 0) { O *= caca >= O * .818 ? 1.04 : caca >= O * .491 ? .9 : .6; if (O < .6) O = 0; }
    maxC = Math.max(maxC, C); minG = Math.min(minG, G); s.push([G, C, O]); if (!seca && G < 12) seca = a + 1; if (!some && C < 8) some = a + 1;
  }
  return { s: s, G: G, C: C, O: O, maxC: maxC, minG: minG, seca: seca, some: some };
}
var bomEco = function (e) { return e.G >= 25 && e.minG >= 12 && e.C >= 8 && e.O >= 1 && e.C >= 4 * e.O; };
D.push({
  id: 'bicho', nome: 'Natureza', mat: 'Ciências',
  cham: [
    { quem: 'Fazenda do Pantanal', fala: 'Tiraram todas as onças e agora são 40 capivaras comendo o campo. Quantas onças trazem o equilíbrio de volta?', c: 40, chuva: 1, ini: { o: 0 }, usa: ['o'], dica: 'Onça de menos: o capim acaba. Onça demais: falta capivara. Procure o meio.', lei: 'A onça controla as capivaras, e assim protege o capim. Tirar um bicho da cadeia mexe com todos os outros.' },
    { quem: 'Parque Nacional', fala: 'Este parque tem 2 onças e elas vão ficar. Com quantas capivaras o parque aguenta dez anos?', o: 2, chuva: 1, ini: { c: 80 }, usa: ['c'], dica: 'Capivara demais acaba com o capim. Capivara de menos acaba com o jantar das onças. Procure o meio.', lei: 'Um predador precisa de muitas presas para viver. Por isso na natureza há muito mais capivaras que onças.' },
    { quem: 'Reserva na seca', fala: 'Quase não chove e o capim cresce devagar. Monte a reserva do zero: capivaras e onças.', chuva: .42, ini: { c: 80, o: 0 }, usa: ['c', 'o'], dica: 'Com menos capim, cabem menos capivaras. Para cada 10 capivaras, pense em 1 onça.', lei: 'Tudo começa nas plantas: se chove pouco, cresce menos capim, e a cadeia toda precisa ser menor.' }],
  gen: function (r) {
    var ch = pega(r, [.42, 1]), falta = pega(r, ['o', 'c']), C = [5, 10, 20, 40, 80], O = [0, 1, 2, 4, 8, 16], c = pega(r, C.slice(1)), o = pega(r, O.slice(1, 5));
    var bons = (falta === 'o' ? O : C).filter(function (x) { return falta === 'o' ? bomEco(ecologia(c, x, ch)) : bomEco(ecologia(x, o, ch)); });
    if (!bons.length) return D[8].gen(r);
    var p = { quem: 'Fiscal da natureza', chuva: ch, usa: [falta], lei: 'Capim, capivara e onça dependem um do outro. Equilíbrio é ter os três.', dica: 'Olhe o capim no fim: se acabou, tinha capivara demais. Se as capivaras sumiram, tinha onça demais.' }, tempo = ch < 1 ? 'Quase não chove' : 'Choveu bastante';
    if (falta === 'o') { p.c = c; p.ini = { o: pega(r, [0, 16]) }; p.fala = tempo + ' e há ' + c + ' capivaras no campo. Quantas onças deixam tudo vivo por dez anos?'; }
    else { p.o = o; p.ini = { c: bons.indexOf(5) > -1 ? 80 : 5 }; p.fala = tempo + ' e há ' + (o > 1 ? o + ' onças' : '1 onça') + ' no campo. Quantas capivaras deixam tudo vivo por dez anos?'; }
    return p;
  },
  ctrl: function (p) { var t = { c: { k: 'c', nome: 'Capivaras no começo', ops: ops([5, 10, 20, 40, 80]) }, o: { k: 'o', nome: 'Onças no começo', ops: ops([0, 1, 2, 4, 8, 16]) } }; return p.usa.map(function (k) { return t[k]; }); },
  sim: function (p, v) {
    var c = v.c === undefined ? p.c : v.c, o = v.o === undefined ? p.o : v.o, e = ecologia(c, o, p.chuva), ok = bomEco(e), des = null, txt;
    if (ok) txt = 'Dez anos depois: capim, capivaras e onças. Todo mundo vivo!';
    else if (e.seca && (!e.some || e.seca <= e.some)) { des = 'deserto'; txt = 'As capivaras comeram o capim todo e depois passaram fome. ' + (o ? 'Eram capivaras demais para poucas onças.' : 'Faltou um predador.'); }
    else if (e.C < 8) { des = e.O < 1 ? 'fome' : null; txt = e.O < 1 ? 'Onças demais: elas comeram quase todas as capivaras e depois ficaram sem jantar.' : 'Onças demais: quase não sobraram capivaras.'; }
    else if (o === 0) { des = 'capicity'; txt = 'Sem onças, as capivaras fundaram uma cidade. Falta o predador.'; }
    else { des = 'fome'; txt = 'Faltou comida para as onças e elas sumiram.'; }
    return { ok: ok, des: des, txt: txt, s: e.s, dur: 4 };
  }
});

/* ---------- 10. História ---------- */
var EV = [
  { a: -66000000, t: '66 milhões de anos atrás', q: 'filhote', nome: 'Filhote de dinossauro' },
  { a: 1500, t: '1500', ev: 'a chegada de Cabral ao Brasil', q: 'cabral', nome: 'Pedro Álvares Cabral' },
  { a: 1822, t: '1822', ev: 'a Independência do Brasil', q: 'pedro', nome: 'Dom Pedro I' },
  { a: 1906, t: '1906', ev: 'o voo do 14‑Bis', q: 'dumont', nome: 'Santos Dumont' },
  { a: 1958, t: '1958', ev: 'a primeira Copa do Mundo que o Brasil ganhou', q: 'torcedor', nome: 'Torcedor de rádio na mão' },
  { a: 1969, t: '1969', ev: 'a chegada à Lua', q: 'astronauta', nome: 'Astronauta' },
  { a: 2007, t: '2007', ev: 'a chegada dos celulares só com tela de toque', q: 'inventora', nome: 'Engenheira com um celular' }];
var ev = function (a) { return EV.filter(function (e) { return e.a === a; })[0]; };
D.push({
  id: 'tempo', nome: 'Linha do tempo', mat: 'História',
  cham: [
    { quem: 'Santos Dumont', fala: 'Meu avião está pronto, mas caí no meio dos dinossauros! Meu tempo já tem luz elétrica e cinema. Televisão, ainda não.', q: 'dumont', al: 1906, ini: { a: -66000000 }, dica: 'A televisão só entrou nas casas na metade do século 20. Você quer um ano antes disso, mas já com luz elétrica.', lei: 'Em 1906, em Paris, Santos Dumont voou com o 14‑Bis diante de uma multidão.' },
    { quem: 'Dom Pedro I', fala: 'Vim gritar “Independência ou morte” e só vejo caravelas! Meu ano é 322 anos depois da chegada de Cabral.', q: 'pedro', al: 1822, ini: { a: 1500 }, dica: 'Cabral chegou em 1500. Some 322.', lei: 'Em 7 de setembro de 1822, Dom Pedro declarou a Independência. O Brasil tinha sido colônia de Portugal por mais de 300 anos.' },
    { quem: 'Astronauta', fala: 'Preciso pousar na Lua ao vivo na TV! Meu ano é 147 anos depois da Independência do Brasil.', q: 'astronauta', al: 1969, ini: { a: 1906 }, dica: 'A Independência foi em 1822. Some 147.', lei: 'Em 20 de julho de 1969, a missão Apollo 11 levou as primeiras pessoas à Lua, e milhões viram pela TV.' }],
  gen: function (r) {
    var i = Math.floor(r() * 7), e = EV[i], x; do { x = pega(r, EV); } while (x === e); var fala, dica;
    if (!i) { fala = 'Este filhote se perdeu no tempo e quer a mamãe. Leve o bichinho para casa!'; dica = 'Os grandes dinossauros sumiram muito antes de existir gente.'; }
    else { var b; do { b = EV[1 + Math.floor(r() * 6)]; } while (b === e); var d = e.a - b.a; fala = 'Meu ano é ' + Math.abs(d) + ' anos ' + (d > 0 ? 'depois' : 'antes') + ' d' + b.ev + ', que foi em ' + b.a + '. Me leve para casa!'; dica = d > 0 ? 'Depois é para a frente: some ' + d + ' a ' + b.a + '.' : 'Antes é para trás: tire ' + (-d) + ' de ' + b.a + '.'; }
    return { quem: e.nome, fala: fala, q: e.q, al: e.a, ini: { a: x.a }, dica: dica, lei: i ? e.t + ': ' + e.ev + '.' : 'Os grandes dinossauros sumiram há cerca de 66 milhões de anos. As aves são descendentes de dinossauros!' };
  },
  ctrl: function () { return [{ k: 'a', nome: 'Destino', ops: ops(EV.map(function (e) { return e.a; }), function (v) { return ev(v).t; }) }]; },
  sim: function (p, v) {
    var ok = v.a === p.al, des = null, txt, nm = EV.filter(function (e) { return e.q === p.q; })[0].nome;
    if (ok) txt = v.a < 0 ? 'A mamãe dinossauro chorou de alegria.' : 'Chegou em ' + v.a + ', na hora certa!';
    else if (v.a < 0) { des = 'almoco'; txt = 'Os dinossauros acharam a visita com cara de almoço.'; }
    else if (v.a === 2007) { des = 'meme'; txt = 'Em 2007 alguém filmou com o celular e a visita virou meme.'; }
    else if (v.a === 1500) { des = 'praia'; txt = 'Em 1500, muitos povos indígenas já viviam aqui e as caravelas estavam chegando. Ninguém entendeu a visita.'; }
    else txt = 'Parou em ' + v.a + ', durante ' + ev(v.a).ev + '. ' + (v.a < p.al ? 'O ano certo vem depois.' : 'O ano certo vem antes.');
    return { ok: ok, des: des, txt: txt, a: v.a, q: p.q, nm: nm, dur: 2 };
  }
});

var DES = {
  orbita: ['Bola em órbita', 'grav', 'Se a gravidade fosse zero, a bola nunca cairia.'], panqueca: ['Bola panqueca', 'grav', 'Em Júpiter você pesaria umas duas vezes e meia o que pesa aqui.'], chuva: ['Chuva de bola', 'grav', 'A 90°, tudo o que sobe volta para o mesmo lugar.'],
  zilla: ['Bichozilla', 'escala', 'Um bicho 10 vezes mais alto pesaria 1.000 vezes mais. As pernas não aguentariam.'], bolso: ['Bicho de bolso', 'escala', 'O mamífero mais curto do mundo tem uns 3 cm: é um morcego.'], casa: ['Visita pesada', 'escala', 'Dobrar a altura de um bicho faz o peso dele ficar 8 vezes maior.'],
  canibal: ['Almoço em família', 'escrita', 'Uma vírgula salva vidas.'], coco: ['Cardápio proibido', 'escrita', 'Um chapeuzinho no O muda tudo.'], trava: ['Frase que travou', 'escrita', 'Quando dá para entender a frase de dois jeitos, o nome disso é ambiguidade.'],
  apagao: ['Show no escuro', 'luz', 'Sem luz não vemos cor nenhuma: só enxergamos o que brilha ou o que reflete luz.'], marciano: ['Pássaro marciano', 'luz', 'O olho humano enxerga melhor o verde do que as outras cores.'], fantasma: ['Pássaro fantasma', 'luz', 'Cinza é só um branco com menos luz.'],
  picole: ['Picolé de banhista', 'agua', 'Água cresce quando congela. Por isso garrafa cheia estoura no congelador.'], sopa: ['Sopa de banhista', 'agua', 'Acima de 45 °C a água já pode queimar a pele.'], lambida: ['Estrada temperada', 'agua', 'Vacas adoram lamber sal, porque precisam dele para viver.'],
  eclipse: ['Noite ao meio-dia', 'lua', 'Num eclipse total, alguns bichos se confundem e vão dormir.'], lobos: ['Festa surpresa', 'lua', 'Lobos uivam para falar com o grupo, com ou sem lua cheia.'], sorriso: ['Lua sorrindo', 'lua', 'Perto da linha do Equador, a Lua fininha aparece deitada, como um sorriso.'],
  foguete: ['Passeio nas nuvens', 'alav', 'O pé de cabra e o abridor de lata são alavancas.'], catapulta: ['Catapulta', 'alav', 'As catapultas dos castelos eram alavancas gigantes.'], meio: ['Peso fantasma', 'alav', 'Tente abrir uma porta empurrando perto da dobradiça: quase não anda.'],
  mesmice: ['Ano sem graça', 'estac', 'No planeta Mercúrio quase não há estações: o eixo dele é quase reto.'], noitona: ['Noite sem fim', 'estac', 'Em Tromsø, na Noruega, o Sol some por umas sete semanas no inverno.'], deitada: ['Planeta deitado', 'estac', 'Urano é assim de verdade: gira quase deitado.'],
  deserto: ['Campo pelado', 'bicho', 'Sem plantas não há comida para mais ninguém.'], fome: ['Onça sem jantar', 'bicho', 'Uma onça-pintada precisa de uma área enorme para caçar.'], capicity: ['Capivarópolis', 'bicho', 'A capivara é o maior roedor do mundo.'],
  almoco: ['Prato do dia', 'tempo', 'Pessoas e dinossauros gigantes nunca se encontraram: faltaram uns 65 milhões de anos.'], meme: ['Virou meme', 'tempo', 'Em 2007, quase ninguém tinha celular com tela de toque.'], praia: ['Turista de 1500', 'tempo', 'Milhões de indígenas já viviam aqui quando Cabral chegou.']
};
var M = { D: D, DES: DES, EV: EV, FASES: FASES, horas: horas, n: n, mil: mil, tam: tam, ecologia: ecologia, BIC: BIC, dep: function (id) { return D.filter(function (d) { return d.id === id; })[0]; } };
if (typeof module !== 'undefined') module.exports = M; else raiz.M = M;
})(this);
