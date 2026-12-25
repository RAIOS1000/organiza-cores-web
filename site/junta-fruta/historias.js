// A pausa a cada 20 minutos de jogo: a Manguinha lembra da água e do banheiro e conta uma história de um minuto.
// Os fatos foram conferidos em Embrapa, OMS, Guia Alimentar do Ministério da Saúde, Guinness e FAPESP.
(function (G) {
'use strict';
const $ = id => document.getElementById(id), INTERVALO = 20 * 60, DESCANSO = 10 * 60 * 1000, PREMIO = 30, INK = '#2a1636', TAU = Math.PI * 2;
// O vídeo da Manguinha foi feito no Google Flow: toca inteiro na hora da água e, sem som, ela conta as histórias.
const VIDEO = 'videos/manguinha.mp4';
// n: fruta do jogo; cada página tem o texto e as figuras que aparecem em volta
const HISTORIAS = [
  { id: 'todas', n: 9, nome: 'Por que o Liquidificador se deu mal', p: [
    ['Sabe por que as frutas fogem do Liquidificador? Eu, a Manguinha, vou contar o segredo!', '🏃🌀'],
    ['Fruta inteira tem fibra. A fibra ajuda a barriga a funcionar e deixa a gente satisfeito por mais tempo.', '🍎💪'],
    ['No suco coado, boa parte da fibra fica na peneira. Por isso, comer a fruta é melhor do que beber a fruta!', '🥤👎'],
    ['Cada cor traz coisas diferentes. Amarelo, vermelho, verde, roxo: quanto mais colorido o prato, melhor.', '🌈🍇'],
    ['Quem cuida da saúde no mundo todo recomenda frutas, verduras e legumes todos os dias, desde pequenininho.', '🌍❤️'],
    ['Então a missão de hoje é fora da tela: escolha uma fruta e coma hoje mesmo. O Liquidificador vai ficar uma fera!', '🎯😋'] ] },
  { id: 'caju', n: 3, nome: 'O maior cajueiro do mundo', p: [
    ['Meu amigo caju tem um truque: a fruta de verdade é a castanha, essa que parece um chapéu.', '🎩🥜'],
    ['A parte suculenta é só o cabinho, que cresceu demais e ficou delicioso.', '😋🧡'],
    ['No Rio Grande do Norte mora o maior cajueiro do mundo. Uma árvore só, do tamanho de um campo de futebol!', '🌳⚽'],
    ['Os galhos dela encostam no chão, criam raiz e continuam andando. Parece uma floresta, mas é uma árvore só.', '🌿👣'],
    ['O caju tem muita vitamina C, bem mais do que a laranja. Ela ajuda o corpo a se defender.', '🛡️🍊'],
    ['Só não vale morder a castanha crua: a casca queima a boca. Castanha, só torradinha!', '🔥🙅'] ] },
  { id: 'limao', n: 2, nome: 'O limão que salvou os marinheiros', p: [
    ['Há muito tempo, os navios passavam meses no mar. Sem fruta e sem verdura, os marinheiros ficavam muito doentes.', '🚢🤒'],
    ['A gengiva sangrava e as pernas doíam. Era o escorbuto, e ninguém sabia como curar.', '🦷😖'],
    ['Em 1747, um médico chamado James Lind fez um teste: deu um remédio diferente para cada dupla de marinheiros.', '👨‍⚕️🧪'],
    ['Quem ganhou laranja e limão melhorou rapidinho! O segredo era a vitamina C.', '🍋🍊'],
    ['Nosso corpo não fabrica vitamina C. Por isso a gente precisa comer fruta sempre, e não só de vez em quando.', '📅💚'],
    ['E uma dica: depois de mexer com limão, lave bem as mãos antes de ir para o sol, porque ele pode queimar a pele.', '☀️🧼'] ] },
  { id: 'jabuticaba', n: 0, nome: 'A árvore vestida de bolinhas', p: [
    ['Imagine uma árvore que esquece os galhos e se enche de fruta no tronco. É a jabuticabeira!', '🌳⚫'],
    ['Primeiro o tronco fica todo branquinho de flor. Depois aparecem as bolinhas pretas, grudadas como botões.', '🌼🔘'],
    ['Ela é brasileira, e muita gente apanha a fruta e come ali mesmo, no pé.', '🇧🇷🧗'],
    ['Tem pressa, viu? Depois de colhida, a jabuticaba estraga em poucos dias. Por isso é difícil ela viajar para longe.', '⏰🚚'],
    ['O roxo escuro da casca vem das antocianinas, as mesmas que dão cor à uva e ao açaí.', '🍇💜'],
    ['A casca ainda tem fibra. Lave bem, estoure na boca e guarde o caroço para plantar uma árvore de bolinhas!', '🌱😄'] ] },
  { id: 'melancia', n: 9, nome: 'A garrafa de água que dá no chão', p: [
    ['Se uma fruta fosse uma garrafa de água, seria a melancia. Mais de noventa por cento dela é água!', '💧🍉'],
    ['Ela nasceu na África, em lugares quentes e secos, onde guardar água é coisa muito séria.', '🌍☀️'],
    ['No Egito antigo já tinha melancia. Ela aparece desenhada em túmulos de mais de quatro mil anos!', '🏺🐪'],
    ['O vermelho dela vem do licopeno, o mesmo que pinta o tomate e a goiaba vermelha.', '🍅❤️'],
    ['A melancia não cresce em árvore. Ela dá no chão, numa planta que se espalha como um tapete.', '🌿🧶'],
    ['Num dia de calor, ela refresca. Mas ela não substitui o copo de água, tá? Pode beber o seu!', '🥛😎'] ] },
  { id: 'maracuja', n: 6, nome: 'A flor e o abelhão', p: [
    ['O maracujá nasce de uma flor tão diferente que parece uma nave espacial.', '🌸🛸'],
    ['Só que a flor não vira fruta sozinha. Ela precisa de ajuda para levar o pólen de uma flor para outra.', '🌼➡️'],
    ['Quem faz esse serviço é a mamangava, uma abelha grandona e peluda. As abelhas pequenas quase não dão conta!', '🐝💪'],
    ['Enquanto toma o néctar, ela encosta as costas no pólen e sai voando toda amarelinha.', '🍯✨'],
    ['Sem mamangava, o agricultor tem que fazer o trabalho dela com a mão, flor por flor.', '👨‍🌾🖐️'],
    ['Cuidar das abelhas é cuidar da nossa comida. E o maracujá com semente e tudo tem bastante fibra!', '💛🌎'] ] },
  { id: 'abacaxi', n: 8, nome: 'Cem frutinhas coladas', p: [
    ['Conte os gominhos da casca do abacaxi. Cada um deles foi uma flor!', '🌺🔢'],
    ['As flores viram frutinhas, e as frutinhas crescem tão juntas que grudam. O abacaxi é uma turma inteira!', '👫🍍'],
    ['Ele nasceu aqui na América do Sul, e os povos indígenas já plantavam abacaxi muito antes de os europeus chegarem.', '🏹🌎'],
    ['Abacaxi não dá em árvore: ele cresce no meio de uma planta baixinha e cheia de pontas.', '🌵👑'],
    ['É preciso paciência: do plantio até a colheita passa mais de um ano.', '📅🐢'],
    ['Ele tem vitamina C e uma coisinha chamada bromelina, que é o que às vezes faz a língua pinicar!', '😝⚡'] ] },
  { id: 'manga', n: 7, nome: 'A viajante que virou brasileira', p: [
    ['Essa história é da minha família! A manga parece brasileira, mas nasceu no sul da Ásia, lá pelos lados da Índia.', '🐘🌏'],
    ['Lá, as pessoas plantam manga há milhares de anos. Ela chegou ao Brasil de navio.', '⛵📦'],
    ['Gostou tanto do nosso calor que hoje dá sombra em muita rua. Belém é chamada de cidade das mangueiras!', '🌳🏙️'],
    ['A cor laranja vem dos carotenos. O corpo transforma parte deles em vitamina A, que ajuda os olhos e a pele.', '👀🧡'],
    ['Tem manga rosa, espada, palmer, tommy... Uma mangueira pode dar fruta por muitas e muitas décadas.', '👵🥭'],
    ['Só um aviso de amiga: depois da manga, fio dental! Os fiapos adoram morar no meio do dente.', '🦷😁'] ] },
  { id: 'goiaba', n: 5, nome: 'A campeã disfarçada', p: [
    ['Quando se fala em vitamina C, todo mundo pensa na laranja. Mas tem uma campeã disfarçada!', '🍊🕵️'],
    ['É a goiaba! Ela costuma ter mais vitamina C do que a laranja, e ainda dá para comer com casca.', '🏆💚'],
    ['Por dentro ela pode ser branca ou vermelha. O vermelho vem do licopeno, o mesmo do tomate.', '🍅🤍'],
    ['A goiabeira é da nossa parte do mundo, as Américas, e os passarinhos adoram espalhar as sementes dela.', '🐦🌱'],
    ['Com queijo, a goiabada vira Romeu e Julieta. É um doce gostoso para um dia especial.', '🧀💞'],
    ['Já a goiaba de verdade, lavadinha, pode entrar no lanche da semana. Croc!', '🎒😋'] ] },
  { id: 'jaca', n: 10, nome: 'A gigante da floresta', p: [
    ['Qual é a maior fruta que dá em árvore? Uma dica: ela pode pesar mais do que você!', '🏋️❓'],
    ['É a jaca! Algumas passam de trinta quilos. Imagine isso balançando num galho!', '😱🌳'],
    ['Por isso ela nasce no tronco e nos galhos mais grossos. Ela veio da Índia e se espalhou pelo Brasil.', '🐘🇧🇷'],
    ['Por dentro há dezenas de gomos amarelos e doces. Cada gomo guarda uma semente.', '💛🌰'],
    ['A semente cozida também se come. E a jaca verde, cozida e desfiada, vira recheio de coxinha!', '👩‍🍳🥟'],
    ['Só cuidado com o visgo, uma cola natural que gruda em tudo. Quem abre a jaca passa óleo na mão antes.', '🖐️🫒'] ] },
  { id: 'pitanga', n: 1, nome: 'O rubi do quintal', p: [
    ['Pitanga é uma palavra do tupi e quer dizer vermelha. Os povos indígenas já conheciam esse rubi!', '🏹❤️'],
    ['Ela é da Mata Atlântica, a floresta que acompanha o litoral do Brasil.', '🌳🌊'],
    ['A pitanga muda de cor enquanto cresce: verde, amarela, laranja, vermelha. Algumas ficam quase pretas!', '🟢🔴'],
    ['Essas cores vêm dos carotenoides, e o corpo usa alguns deles para fazer vitamina A.', '🎨👀'],
    ['Amasse uma folha da pitangueira e cheire: é um perfume! Já fizeram até perfume de verdade com ela.', '🍃👃'],
    ['Os sabiás também amam pitanga. Quem planta uma no quintal ganha fruta e cantoria!', '🐦🎵'] ] },
  { id: 'carambola', n: 4, nome: 'A estrela que se come', p: [
    ['Tem uma fruta que guarda uma estrela dentro dela. Não precisa de foguete, só de uma faca e de um adulto!', '⭐🚀'],
    ['Corte a carambola em fatias, atravessado, e pronto: cada fatia é uma estrela de cinco pontas.', '🔪✨'],
    ['Ela veio do outro lado do mundo, do Sudeste da Ásia, e cresce bem no calor do Brasil.', '🌏☀️'],
    ['Tem bastante água e um pouco de vitamina C, e o gosto vai do azedinho ao doce.', '💧😗'],
    ['Agora, um aviso importante: quem tem problema nos rins não pode comer carambola, porque faz mal de verdade.', '⚠️🩺'],
    ['Foram pesquisadores brasileiros que descobriram o motivo. Estudar fruta também é ser cientista!', '🔬🇧🇷'] ] },
];
const AGUA = ['Oi, amiguinho! Eu sou a Manguinha. Você já jogou vinte minutos. Vamos fazer uma pausa?', 'Beba um copo de água e vá ao banheiro. O jogo fica parado, e eu espero você!'];
const guarda = () => { const s = JF.SV; if (!s.agua || typeof s.agua !== 'object' || Array.isArray(s.agua)) s.agua = {}; const a = s.agua; a.seg = +a.seg || 0; a.prox = Math.max(0, a.prox | 0); if (!Array.isArray(a.vistas)) a.vistas = []; return a; };
let depois = null, seg = -1, H = null, pg = 0, fala = 0, falando = false, raf = 0, relogio = 0, inicioPg = 0, durPg = 1, modo = '', serie = 0;

// ---------- a voz: a do aparelho, em português, mais fina e animada
let vozes = []; const temVoz = () => 'speechSynthesis' in G && typeof SpeechSynthesisUtterance === 'function';
function achaVoz() { try { vozes = speechSynthesis.getVoices().filter(v => /^pt/i.test(v.lang)); } catch (e) { vozes = []; } return vozes.find(v => /BR/i.test(v.lang)) || vozes[0] || null; }
if (temVoz()) { achaVoz(); try { speechSynthesis.addEventListener('voiceschanged', achaVoz); } catch (e) {} }
function cala() { clearTimeout(relogio); falando = false; serie++; if (temVoz()) try { speechSynthesis.cancel(); } catch (e) {} }
const segundos = t => Math.max(4.5, t.split(' ').length * .5);
// fala o texto e chama fim quando acabar; sem voz no aparelho, conta o tempo de ler
function diz(texto, fim) {
  cala(); const eu = serie, d = segundos(texto); inicioPg = performance.now(); durPg = d * 1000; falando = true; let acabou = false;
  const pronto = () => { if (acabou || eu !== serie) return; acabou = true; clearTimeout(relogio); const falta = Math.max(500, 2600 - (performance.now() - inicioPg)); falando = false; relogio = setTimeout(() => { if (eu === serie && fim) fim(); }, falta); };
  const v = temVoz() && JF.SV.op.voz !== false ? achaVoz() : null;
  if (v) { try { const u = new SpeechSynthesisUtterance(texto); u.voice = v; u.lang = v.lang; u.pitch = 1.55; u.rate = 1.04; u.onend = pronto; u.onerror = () => {}; diz.u = u; speechSynthesis.speak(u); relogio = setTimeout(pronto, d * 1000 * 1.9 + 2500); return; } catch (e) {} }
  relogio = setTimeout(pronto, d * 1000);
}

// ---------- a Manguinha: recorte do vídeo, ou este desenho enquanto o vídeo não carrega
function manga(c, x, y, r, t, boca) {
  const calmo = JF.SV.op.calmo, z = calmo ? 0 : Math.sin(t / 260), linha = l => { c.strokeStyle = INK; c.lineWidth = l || r * .06; c.lineJoin = c.lineCap = 'round'; c.stroke(); };
  c.save(); c.translate(x, y + (calmo ? 0 : -Math.abs(z) * r * .07)); c.rotate(z * .05);
  for (const s of [-1, 1]) { c.fillStyle = '#ffc531'; c.beginPath(); c.ellipse(s * r * .42, r * 1.2, r * .2, r * .28, s * .3, 0, TAU); c.fill(); linha(); }
  const g = c.createLinearGradient(-r * .6, -r, r * .4, r); g.addColorStop(0, '#f58a5e'); g.addColorStop(.42, '#ffc93a'); g.addColorStop(1, '#c9c23a'); c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, r * .9, r * 1.14, 0, 0, TAU); c.fill(); linha();
  c.beginPath(); c.moveTo(0, -r * 1.12); c.lineTo(-r * .03, -r * 1.32); linha(r * .1); c.fillStyle = '#4fae4a'; c.beginPath(); c.moveTo(0, -r * 1.24); c.quadraticCurveTo(r * .5, -r * 1.55, r * .95, -r * .98); c.quadraticCurveTo(r * .4, -r * 1.02, 0, -r * 1.24); c.fill(); linha();
  for (const s of [-1, 1]) { c.fillStyle = 'rgba(240,110,90,.5)'; c.beginPath(); c.arc(s * r * .55, r * .16, r * .17, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.ellipse(s * r * .36, -r * .2, r * .22, r * .25, 0, 0, TAU); c.fill(); linha(); c.fillStyle = '#5a2f14'; c.beginPath(); c.arc(s * r * .34, -r * .17, r * .14, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(s * r * .34 + r * .05, -r * .23, r * .05, 0, TAU); c.fill(); c.beginPath(); c.moveTo(s * r * .48, -r * .6); c.lineTo(s * r * .24, -r * .62); linha(r * .08); }
  const a = boca ? .06 + .16 * Math.abs(Math.sin(t / 74) * Math.sin(t / 187)) : .04; c.fillStyle = '#7a1230'; c.beginPath(); c.ellipse(0, r * .3, r * .22, r * a, 0, 0, TAU); c.fill(); linha(r * .05); c.restore();
}
// o vídeo vem inteiro para a memória: assim toca sem internet e em qualquer navegador
let filme = null, pedindo = false, falhas = 0, espera = 0;
function carrega() { if (filme || pedindo || falhas >= 3 || Date.now() < espera) return; pedindo = true; fetch(VIDEO).then(r => r.ok ? r.blob() : Promise.reject()).then(b => { filme = URL.createObjectURL(new Blob([b], { type: 'video/mp4' })); }).catch(() => { pedindo = false; falhas++; espera = Date.now() + 60000; }); }
const comSom = () => JF.SV.op.voz !== false;
function toca(som) {
  const v = $('mangaV'); if (!filme) { carrega(); return false; } if (v.src !== filme) v.src = filme; v.loop = !som; v.muted = !som || !comSom(); if (som) v.currentTime = 0; $('bOuvir').hidden = true;
  const p = v.play(); if (p) p.catch(() => { if (!v.muted && modo) { v.muted = true; v.play().catch(() => {}); if (modo === 'agua' && som) $('bOuvir').hidden = false; } }); return true;
}
function copo(c, x, y, l, nivel, t) { const a = l * 1.35; c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.moveTo(x - l / 2, y - a); c.lineTo(x + l / 2, y - a); c.lineTo(x + l * .38, y); c.lineTo(x - l * .38, y); c.closePath(); c.fill(); if (nivel > .02) { const h = a * .86 * nivel, w = l * (.38 + .12 * h / a) - 3; c.fillStyle = '#35a9ee'; c.beginPath(); c.moveTo(x - l * .38 + 3, y - 3); for (let i = 0; i <= 8; i++) c.lineTo(x - w + i * w / 4, y - h - 3 + (JF.SV.op.calmo ? 0 : Math.sin(t / 160 + i) * 2.4)); c.lineTo(x + l * .38 - 3, y - 3); c.fill(); } c.strokeStyle = INK; c.lineWidth = 4; c.lineJoin = 'round'; c.beginPath(); c.moveTo(x - l / 2, y - a); c.lineTo(x - l * .38, y); c.lineTo(x + l * .38, y); c.lineTo(x + l / 2, y - a); c.stroke(); }

// ---------- o desenho da cena
const CEUS = [['#7fd6ff', '#d8f5ff'], ['#ffd37a', '#fff0c4'], ['#c5a5ff', '#efe3ff'], ['#8de8b9', '#e2fbea'], ['#ff9fb2', '#ffe6ea'], ['#ffb27a', '#ffead2']];
const figuras = s => typeof Intl !== 'undefined' && Intl.Segmenter ? [...new Intl.Segmenter('pt', { granularity: 'grapheme' }).segment(s)].map(x => x.segment) : [...s];
function cena(t) {
  raf = requestAnimationFrame(cena); const v = $('mangaC'); if (v.hidden) return; const b = v.getBoundingClientRect(); if (!b.width) return; const q = Math.min(2, devicePixelRatio || 1), W = Math.round(b.width * q), A = Math.round(b.height * q); if (v.width !== W || v.height !== A) { v.width = W; v.height = A; }
  const c = v.getContext('2d'); c.setTransform(q, 0, 0, q, 0, 0); const w = b.width, h = b.height, ceu = CEUS[modo === 'agua' ? 0 : pg % CEUS.length], g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, ceu[0]); g.addColorStop(1, ceu[1]); c.fillStyle = g; c.fillRect(0, 0, w, h);
  const calmo = JF.SV.op.calmo; c.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 9; i++) { c.beginPath(); c.arc((i * 71 + (calmo ? 0 : t / 60)) % (w + 40) - 20, 18 + (i * 47) % (h * .7), 5 + i % 4 * 4, 0, TAU); c.fill(); }
  c.fillStyle = '#6fbf63'; c.beginPath(); c.ellipse(w / 2, h + h * .2, w * .8, h * .36, 0, 0, TAU); c.fill();
  const v2 = $('mangaV'), temV = v2.readyState >= 2 && v2.videoWidth, anda = Math.min(1, (performance.now() - inicioPg) / 700);
  const M = Math.min(h * .4, w * .24), mx = M + w * .035, my = h * .54;
  if (modo === 'agua') return manga(c, w * .42, h * .52, h * .28, t, falando), copo(c, w * .72, h * .8, h * .22, calmo ? .7 : Math.max(0, 1 - (t / 5200) % 1.15), t);
  if (temV) { const k = v2.videoWidth / 1280; if (falando && v2.paused) v2.play().catch(() => {}); if (!falando && !v2.paused) v2.pause(); c.save(); c.beginPath(); c.arc(mx, my, M, 0, TAU); c.fillStyle = '#fff'; c.fill(); c.clip(); c.drawImage(v2, 348 * k, 78 * k, 590 * k, 590 * k, mx - M, my - M, M * 2, M * 2); c.restore(); c.beginPath(); c.arc(mx, my, M, 0, TAU); c.strokeStyle = '#fff'; c.lineWidth = 7; c.stroke(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(); }
  else manga(c, mx, my, M * .68, t, falando);
  const R = Math.min(h * .25, w * .16) * (H.n === 3 || H.n === 8 ? .85 : 1), fx = w * .75, fy = h * .62; Arte.fruta(c, H.n, fx, fy + (calmo ? 0 : Math.abs(Math.sin(t / 330)) * -7), R, calmo ? 0 : Math.sin(t / 500) * .08, q, { x: -.6, y: -.1, humor: 'alegre' });
  c.textAlign = 'center'; c.textBaseline = 'middle'; figuras(H.p[pg][1]).forEach((s, i) => { c.font = Math.round(Math.min(h * .19, w * .12) * (calmo ? 1 : .3 + anda * .7)) + 'px system-ui,"Apple Color Emoji","Noto Color Emoji",sans-serif'; c.fillStyle = INK; c.fillText(s, fx + (i ? 1 : -1) * w * .115, h * .17 + (calmo ? 0 : Math.sin(t / 400 + i * 2) * 5)); });
}

// ---------- as telas
// Quem estava batucando na tela não pode passar a pausa sem ver: o botão enche como um copo e só depois aceita o toque.
let travas = [];
function trava(id, ms) { const b = $(id); b.disabled = true; b.style.setProperty('--enche', ms + 'ms'); b.classList.remove('enche'); void b.offsetWidth; b.classList.add('enche'); travas.push(setTimeout(() => { b.disabled = false; b.classList.remove('enche'); if (id !== 'bPulaH' && !b.hidden && (document.activeElement === document.body || !document.activeElement)) b.focus({ preventScroll: true }); }, ms)); }
function solta() { travas.forEach(clearTimeout); travas = []; for (const id of ['bAgua', 'bSegue', 'bFimH', 'bPulaH']) { $(id).disabled = false; $(id).classList.remove('enche'); } }
function palcoV(l) { $('mangaV').hidden = !l && modo !== 'historia'; $('mangaV').classList.toggle('fora', !l); $('mangaC').hidden = !!l; if (!l && modo !== 'historia') $('mangaV').pause(); }
const fundo = l => { for (const e of document.querySelectorAll('.tela')) if (e.id !== 'pausaAgua') e.inert = l; };   // com a pausa aberta, o teclado não alcança o que está atrás
function abreTela() { $('pausaAgua').hidden = false; fundo(true); cancelAnimationFrame(raf); raf = requestAnimationFrame(cena); pintaVoz(); }
const pintaVoz = () => { const l = JF.SV.op.voz !== false; $('bVoz').setAttribute('aria-pressed', l); $('bVoz').firstChild.textContent = l ? 'Voz ligada' : 'Voz desligada'; };
function texto(t) { $('mangaTexto').textContent = t; }
function mostraAgua() {
  modo = 'agua'; $('tManga').textContent = 'Pausa da água!'; $('mangaPontos').replaceChildren(); $('bAgua').hidden = false; $('bPulaH').hidden = $('bSegue').hidden = $('bFimH').hidden = true; solta(); trava('bAgua', 5000); abreTela();
  texto(AGUA.join(' ')); const tem = toca(true); palcoV(tem); if (tem) return; falaAgua(0);
}
function falaAgua(i) { diz(AGUA[i], () => { if (i + 1 < AGUA.length) falaAgua(i + 1); }); }
function pagina(i) {
  pg = i; const P = H.p; $('mangaPontos').replaceChildren(...P.map((_, j) => { const d = document.createElement('i'); d.className = j <= i ? 'sim' : ''; return d; })); texto(P[i][0]); $('bSegue').hidden = i === P.length - 1; $('bFimH').hidden = i < P.length - 1; solta(); trava(i < P.length - 1 ? 'bSegue' : 'bFimH', 2500); if (!i) trava('bPulaH', 2500);
  diz(P[i][0], () => { if (i < P.length - 1) pagina(i + 1); });
}
function conta(h, volta) { H = h; modo = 'historia'; if (volta !== undefined) depois = volta; $('tManga').textContent = h.nome; $('bAgua').hidden = true; $('bPulaH').hidden = false; $('bOuvir').hidden = true; abreTela(); palcoV(false); toca(false); pagina(0); }
function fecha(ganha) {
  cala(); solta(); modo = ''; palcoV(false); cancelAnimationFrame(raf); $('pausaAgua').hidden = true; fundo(false); const a = guarda();
  if (ganha && H) { if (!a.vistas.includes(H.id)) { a.vistas.push(H.id); JF.SV.moedas += PREMIO; if (G.Premios) Premios.avisa('História guardada no Álbum: +' + PREMIO + ' moedas'); } } JF.grava(); const f = depois; depois = null; H = null; if (f) f();
}
// ---------- a conta do tempo: só vale tempo jogando de verdade
function soma(dt) {
  if (seg < 0) { const a = guarda(); seg = Date.now() - (+a.quando || 0) > DESCANSO ? 0 : a.seg; } seg += dt; if (seg > 20) carrega(); if (seg - (soma.g || 0) > 15 || seg < (soma.g || 0)) { soma.g = seg; const a = guarda(); a.seg = seg; a.quando = Date.now(); JF.grava(); }
}
const hora = () => seg >= INTERVALO;
// mostra a pausa se já passou da hora; volta() continua o jogo. Devolve se mostrou.
function tenta(volta) { if (!hora()) return false; seg = 0; soma.g = 0; const a = guarda(); a.seg = 0; a.quando = Date.now(); JF.grava(); depois = volta || null; Som.silencia(true); if (document.activeElement) document.activeElement.blur(); mostraAgua(); return true; }
// primeiro as que a criança ainda não ouviu até o fim; depois, em roda
function proxima() { const a = guarda(), h = HISTORIAS.find(x => !a.vistas.includes(x.id)); if (h) return h; const i = a.prox % HISTORIAS.length; a.prox = i + 1; return HISTORIAS[i]; }
document.addEventListener('DOMContentLoaded', () => {
  $('bAgua').onclick = () => conta(proxima()); $('bPulaH').onclick = () => fecha(false); $('bFimH').onclick = () => fecha(true); $('bSegue').onclick = () => pagina(Math.min(H.p.length - 1, pg + 1));
  $('bOuvir').onclick = () => toca(true); $('mangaV').addEventListener('error', () => { if (modo === 'agua' && !$('mangaV').hidden) { filme = null; palcoV(false); falaAgua(0); } });
  $('bVoz').onclick = () => { JF.SV.op.voz = JF.SV.op.voz === false; JF.grava(); pintaVoz(); if (modo === 'historia') pagina(pg); else { const v = $('mangaV'), l = comSom(); if (!v.hidden) v.muted = !l; else if (l) falaAgua(0); else cala(); } };
});
document.addEventListener('visibilitychange', () => { if ($('pausaAgua').hidden) return; if (document.hidden) { cala(); $('mangaV').pause(); } else if (modo === 'historia') pagina(pg); else if (!$('mangaV').hidden) $('mangaV').play().catch(() => {}); });
G.Pausa = { HISTORIAS, AGUA, INTERVALO, soma, hora, tenta, conta, vistas: () => guarda().vistas, fecha, carrega, manga, segundos, get pronto() { return !!filme; }, get aberta() { return !$('pausaAgua').hidden; }, _falta: s => { seg = INTERVALO - s; } };
})(window);
