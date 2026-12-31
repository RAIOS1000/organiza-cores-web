// Prêmios do Pula Pandeiro: tostões, barraca, missões, conquistas e números. Tudo no aparelho, tudo ganho jogando.
// Primeira parte: as contas, sem tela (o Node testa). Regra de ouro: cada pagamento deixa recibo, e recibo não paga duas vezes.
(function (raiz) {
'use strict';
const PAGA = { chegou: 30, estrela: 15, dia: 50, diaVelho: 15, diaEst: 5, propria: 15, criou: 20, missao: [30, 50, 40], trio: 30, tentou: 2, repete: 5, tetoTroco: 20 };
const TIPOS_LOJA = ['pele', 'chapeu', 'rastro', 'queda'];
const num = (v, min, max) => { v = +v; return Number.isFinite(v) ? Math.max(min || 0, Math.min(max == null ? 1e9 : max, Math.floor(v))) : (min || 0); };
const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const bits = (n) => { n &= 7; return (n & 1) + (n >> 1 & 1) + (n >> 2 & 1); };
const diaDe = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const nDia = (s) => { const [a, m, d] = String(s).split('-').map(Number); return Math.round(Date.UTC(a, m - 1, d) / 864e5) || 0; };
const sorteio = (s) => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = (h + 0x6D2B79F5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

// ---------- as 60 figurinhas ----------
// [id, grupo, nome, como ganhar, meta, medida, tostões, desenho, segredo]
const GRUPOS = [['estrada', 'Pé na estrada', '#bf3a22'], ['ceu', 'Céu de estrelas', '#965c0e'], ['passo', 'No compasso', '#2f7a78'], ['tombo', 'Tombo também conta', '#8d2347'], ['oficina', 'Oficina e praça', '#2f6f9c'], ['barraca', 'Freguês da Barraca', '#2e7350']];
const CONQ = [
  ['volta1', 0, 'Abriu a porteira', 'Chegue ao fim de um folheto', 1, 'comp', 20, 'h:pandeiro'],
  ['volta3', 0, 'Pegou gosto', 'Termine 3 folhetos', 3, 'comp', 25, 'mPipa'],
  ['volta6', 0, 'Já tem fã na feira', 'Termine 6 folhetos', 6, 'comp', 35, 'barraca'],
  ['volta12', 0, 'Meio varal', 'Termine 12 folhetos', 12, 'comp', 50, 'bandeira'],
  ['voltaT', 0, 'Varal inteirinho', 'Termine todos os folhetos', 'fases', 'comp', 120, 'igreja'],
  ['vol1', 0, 'Leu a primeira pilha', 'Termine o volume 1', 'vol1', 'cvol1', 40, 'casa'],
  ['vol2', 0, 'Quem leu um, leu dois', 'Termine o volume 2', 'vol2', 'cvol2', 60, 'palmeira'],
  ['vol3', 0, 'Trilogia de respeito', 'Termine o volume 3', 'vol3', 'cvol3', 80, 'balao'],
  ['primeira', 0, 'Sem ensaio, sem susto', 'Termine um folheto na primeira tentativa', 1, 'deprimeira', 40, 'gNormal'],
  ['teima', 0, 'Teimosia tem nome', 'Termine um folheto depois de 40 tentativas ou mais', 1, 'teimas', 40, 'cacto', 1],
  ['est1', 1, 'Achado não é roubado', 'Pegue a primeira estrela', 1, 'est', 20, 'estrela'],
  ['est10', 1, 'Bolso que brilha', 'Tenha 10 estrelas', 10, 'est', 30, 'h:pipa'],
  ['est24', 1, 'Um balaio de céu', 'Tenha 24 estrelas', 24, 'est', 45, 'passaro'],
  ['est48', 1, 'Astrônomo de feira', 'Tenha 48 estrelas', 48, 'est', 70, 'balao'],
  ['estT', 1, 'Apagou a noite', 'Tenha todas as estrelas', 'estrelas', 'est', 150, 'h:pandeiro'],
  ['perf1', 1, 'Ajuntou as três', 'Tenha as 3 estrelas de um folheto', 1, 'perf', 25, 'estrela'],
  ['perf8', 1, 'Brilho de lata areada', 'Tenha as 3 estrelas em 8 folhetos', 8, 'perf', 60, 'nota'],
  ['rodo', 1, 'Passou o rodo', 'Pegue as 3 estrelas numa corrida só', 1, 'rodos', 35, 'rodaAnda'],
  ['pega50', 1, 'Mão leve', 'Pegue 50 estrelas, vale repetida', 50, 'pegas', 30, 'mPeteca'],
  ['pega200', 1, 'Repetida também alumia', 'Pegue 200 estrelas, vale repetida', 200, 'pegas', 50, 'cVagalume', 1],
  ['pulo100', 2, 'Esquentou a canela', 'Dê 100 pulos', 100, 'pulos', 20, 'h:peteca'],
  ['pulo2k', 2, 'Mola no pé', 'Dê 2 mil pulos', 2000, 'pulos', 35, 'h:sapo'],
  ['pulo15k', 2, 'O chão sente saudade', 'Dê 15 mil pulos', 15000, 'pulos', 80, 'h:pandeiro'],
  ['nota50', 2, 'De ouvido', 'Toque 50 notas no ar', 50, 'notas', 25, 'nota'],
  ['nota500', 2, 'Afinado até caindo', 'Toque 500 notas no ar', 500, 'notas', 50, 'notaAlta'],
  ['cerca30', 2, 'Licença, vou passar', 'Quebre 30 cercas com o boi', 30, 'quebras', 35, 'h:boi'],
  ['min30', 2, 'Só mais uma', 'Toque por 30 minutos ao todo', 30, 'minutos', 25, 'h:piao'],
  ['min300', 2, 'Foi só mais uma mesmo', 'Toque por 5 horas ao todo', 300, 'minutos', 60, 'zabumba'],
  ['dias7', 2, 'Freguês conhecido', 'Jogue em 7 dias, sem precisar ser seguido', 7, 'dias', 40, 'flor'],
  ['dureza', 2, 'Osso duro', 'Termine um folheto de dificuldade 8 ou mais', 1, 'duros', 60, 'pilao'],
  ['tombo1', 3, 'Batizado no chão', 'Leve o primeiro tombo', 1, 'quedas', 10, 'cactinho'],
  ['tombo100', 3, 'Íntimo do cacto', 'Leve 100 tombos', 100, 'quedas', 25, 'cacto'],
  ['tombo1k', 3, 'Mil vezes de pé', 'Leve mil tombos e levante', 1000, 'quedas', 60, 'h:perna'],
  ['quase', 3, 'Por um fiapo', 'Caia depois dos 95%', 1, 'quases', 30, 'roda', 1],
  ['nemsaiu', 3, 'Nem saiu de casa', 'Caia antes dos 4%', 1, 'nemsaiu', 15, 'casa', 1],
  ['virada', 3, 'A forra', 'Caia depois dos 90% e termine o mesmo folheto em seguida', 1, 'viradas', 40, 'mBoi', 1],
  ['treino1', 3, 'Ensaio geral', 'Termine um folheto no treino', 1, 'treinos', 20, 'gVira'],
  ['treino10', 3, 'Ensaiou, dançou', 'Termine 10 folhetos no treino', 10, 'treinos', 40, 'mPiao'],
  ['brinca1', 3, 'Só na brincadeira', 'Termine um folheto no Modo Brincadeira', 1, 'brincas', 20, 'cConfete'],
  ['boas50', 3, 'Passou da metade', 'Passe dos 50% em 50 tentativas', 50, 'boas', 35, 'tamborim'],
  ['cria1', 4, 'Mestre de obra', 'Crie a sua primeira fase', 1, 'criadas', 25, 'tijolo'],
  ['cria5', 4, 'Rua inteira sua', 'Crie 5 fases', 5, 'criadas', 40, 'bloco'],
  ['cria15', 4, 'Prefeito do cordel', 'Crie 15 fases', 15, 'criadas', 70, 'igreja'],
  ['batuque1', 4, 'Nasceu do dedo', 'Crie uma fase batucando', 1, 'batuques', 25, 'tamborim'],
  ['propria', 4, 'Provou do próprio tempero', 'Termine uma fase sua', 1, 'proprias', 30, 'fogueira'],
  ['mandou1', 4, 'Correio elegante', 'Mande uma fase para alguém', 1, 'mandou', 25, 'passaro'],
  ['visita', 4, 'Visita com bolo', 'Abra uma fase que mandaram para você', 1, 'visitas', 25, 'h:boto'],
  ['desaf1', 4, 'Aceitou a peleja', 'Termine um desafio do dia', 1, 'desafios', 25, 'vRapido'],
  ['desaf7', 4, 'Cantador de peleja', 'Termine 7 desafios do dia', 7, 'desafios', 45, 'notaVira'],
  ['desaf25', 4, 'Peleja é café da manhã', 'Termine 25 desafios do dia', 25, 'desafios', 90, 'cerca'],
  ['compra1', 5, 'Primeira prestação', 'Compre algo na Barraca', 1, 'compras', 20, 'barraca'],
  ['compra8', 5, 'Mala cheia', 'Compre 8 coisas na Barraca', 8, 'compras', 40, 'c:pele:9'],
  ['compra20', 5, 'Guarda-roupa de circo', 'Compre 20 coisas na Barraca', 20, 'compras', 70, 'c:chapeu:6'],
  ['chapeu5', 5, 'Cabeça feita', 'Tenha 5 chapéus', 5, 'chapeus', 40, 'c:chapeu:2'],
  ['completo', 5, 'Na estica', 'Jogue de chapéu, rastro e queda comprados', 1, 'estica', 40, 'c:chapeu:4'],
  ['prova10', 5, 'Só estou olhando', 'Experimente 10 coisas na Barraca', 10, 'provas', 15, 'c:chapeu:8', 1],
  ['missao1', 5, 'Menino de recado', 'Cumpra uma missão', 1, 'missoes', 15, 'flor'],
  ['missao30', 5, 'Resolve tudo', 'Cumpra 30 missões', 30, 'missoes', 60, 'mPerna'],
  ['trio5', 5, 'Dia ganho', 'Cumpra as 3 missões do dia 5 vezes', 5, 'trios', 45, 'coqueiro'],
  ['rico', 5, 'Cofre de barro', 'Ganhe 3 mil tostões ao todo', 3000, 'ganhos', 60, 'moeda'],
].map(([id, g, nome, como, meta, med, paga, des, segredo]) => ({ id, g, nome, como, meta, med, paga, des, segredo: !!segredo }));

// ---------- o caderno de contas ----------
// amb: { S, FASES, TIPOS (peças), cat: {pele:[{nome,preco|estrelas}],...}, agora(), temDesafio, temBrinca }
function motor(amb) {
  const { S, FASES, cat } = amb, prog = () => obj(S.prog), CONTA = ['pulos', 'quedas', 'seg', 'notas', 'quebras', 'pegas', 'corridas', 'chegadas', 'criadas', 'batuques', 'mandou', 'treinos', 'brincas', 'desafios', 'missoes', 'trios', 'deprimeira', 'teimas', 'rodos', 'quases', 'nemsaiu', 'viradas', 'boas', 'dias', 'provas', 'estica', 'proprias', 'gastos', 'visitas'];
  // preço manso: até 150 fica igual; acima disso só conta um terço, para ninguém esperar mais de uns cinco dias
  for (const t of TIPOS_LOJA) for (const x of cat[t]) if (x.cheio == null) { x.cheio = x.preco || 0; if (x.preco > 150) x.preco = Math.round((150 + (x.preco - 150) * 0.35) / 10) * 10; }
  const nova = !S.premios, p = S.premios = obj(S.premios), n = p.n = obj(p.n);
  p.tostoes = num(p.tostoes); p.ganhos = Math.max(num(p.ganhos), p.tostoes); for (const k of CONTA) n[k] = num(n[k]);
  p.tem = obj(p.tem); for (const t of TIPOS_LOJA) p.tem[t] = Array.isArray(p.tem[t]) ? [...new Set(p.tem[t].filter((i) => Number.isInteger(i) && i >= 0 && i < 999))] : [];
  p.pago = obj(p.pago); p.pago.c = obj(p.pago.c); p.pago.e = obj(p.pago.e); p.pago.d = obj(p.pago.d); p.pago.m = obj(p.pago.m);
  p.conq = obj(p.conq); p.conqNovas = Array.isArray(p.conqNovas) ? p.conqNovas.filter((x) => typeof x === 'string') : []; p.dias = obj(p.dias); p.miss = obj(p.miss); p.v = 1;
  for (const d in p.dias) { const x = p.dias[d] = obj(p.dias[d]); x.m = num(x.m, 0, 15); x.t = num(x.t); }
  for (const t of TIPOS_LOJA) if (!Number.isInteger(S[t]) || S[t] < 0 || (cat[t].length && S[t] >= cat[t].length)) S[t] = 0;
  const hoje = () => diaDe(amb.agora()), dia = (d) => { d = d || hoje(); if (!p.dias[d]) { p.dias[d] = { m: 0, t: 0 }; const ks = Object.keys(p.dias).sort(); if (ks.length > 500) delete p.dias[ks[0] === d ? ks[1] : ks[0]]; } return p.dias[d]; };
  let bolso = [], fila = []; // bolso: ganhos desde o último resumo; fila: figurinhas a anunciar
  const ganha = (q, motivo, tipo) => { if (!(q > 0)) return; p.tostoes += q; p.ganhos += q; const b = bolso.find((x) => x.motivo === motivo); b ? (b.q += q) : bolso.push({ q, motivo, tipo }); };

  // estrelas e folhetos: compara o que o jogo guardou com os recibos
  const feito = (i) => { const x = obj(prog()[i]); return x.melhor >= 100 || !!x.passou; }, estDe = (i) => num(obj(prog()[i]).est, 0) & 7;
  const abertas = () => Object.keys(FASES).map(Number).filter((i) => !amb.aberta || amb.aberta(i)), estrelas = () => FASES.reduce((a, f, i) => a + bits(estDe(i)), 0);
  function acerta() {
    FASES.forEach((f, i) => { if (feito(i) && !p.pago.c[i]) { p.pago.c[i] = 1; ganha(PAGA.chegou, 'Folheto completo', 'fim'); } const e = estDe(i), ja = num(p.pago.e[i], 0, 7); if (e & ~ja) { const q = bits(e & ~ja); p.pago.e[i] = ja | e; ganha(PAGA.estrela * q, q > 1 ? 'Estrelas novas' : 'Estrela nova', 'estrela'); } });
    const tot = estrelas(); cat.pele.forEach((x, i) => { if (x.estrelas != null && tot >= x.estrelas && !p.tem.pele.includes(i)) p.tem.pele.push(i); });
    for (const t of TIPOS_LOJA) if (cat[t][S[t]] && !tem(t, S[t])) p.tem[t].push(S[t]); // o que já estava no corpo é da pessoa
    avalia();
  }

  // ---------- barraca ----------
  const tem = (t, i) => { const x = cat[t][i]; return !!x && (p.tem[t].includes(i) || (x.estrelas == null && !x.preco) || x.estrelas === 0); };
  const comprado = (t, i) => p.tem[t].includes(i) && cat[t][i] && cat[t][i].preco > 0;
  function compra(t, i) { const x = cat[t] && cat[t][i]; if (!x || x.estrelas != null || tem(t, i) || p.tostoes < x.preco) return false; p.tostoes -= x.preco; n.gastos += x.preco; p.tem[t].push(i); avalia(); return true; }
  function veste(t, i) { if (!tem(t, i)) return false; S[t] = i; return true; }

  // ---------- missões ----------
  const contaPeca = new Map(); // quantas peças de um tipo ficam no pedaço da fase que a pessoa já alcançou
  function alcanca(i, ids) { const m = num(obj(prog()[i]).melhor, 0, 100); if (!m || !amb.TIPOS) return 0; const k = i + ids.join(); if (!contaPeca.has(k)) { let fim = 0; for (const o of FASES[i].objs) fim = Math.max(fim, o.x); contaPeca.set(k, FASES[i].objs.filter((o) => ids.includes((amb.TIPOS[o.t] || {}).id)).map((o) => o.x / (fim || 1) * 100)); } return contaPeca.get(k).filter((x) => x < m - 1).length; }
  const melhorEm = (ids) => FASES.reduce((a, f, i) => Math.max(a, alcanca(i, ids)), 0);
  const comecadas = () => abertas().filter((i) => obj(prog()[i]).melhor >= 20), prontas = () => Object.keys(FASES).map(Number).filter(feito);
  const um = (r, a) => a[Math.floor(r() * a.length)], arred = (x) => Math.floor(x / 5) * 5;
  // pode: só entra no sorteio se a pessoa consegue cumprir com o que já alcançou. conta: quanto o acontecimento soma.
  const MISS = {
    pulos: { s: 0, faz: (r) => ({ m: um(r, [120, 180, 240]) }), txt: (x) => `Dê ${x.m} pulos`, conta: (e) => (e === 'pulo' ? 1 : 0) },
    tenta: { s: 0, faz: (r) => ({ m: um(r, [8, 12, 15]) }), txt: (x) => `Faça ${x.m} tentativas. Cair vale`, conta: (e) => (e === 'queda' || e === 'fim' ? 1 : 0) },
    minutos: { s: 0, faz: (r) => ({ m: um(r, [5, 6, 8]) }), txt: (x) => `Toque por ${x.m} minutos`, conta: (e) => (e === 'minuto' ? 1 : 0) },
    varios: { s: 0, faz: () => ({ m: 3 }), txt: (x) => `Toque ${x.m} folhetos diferentes`, conta: (e, d, x) => { if ((e !== 'queda' && e !== 'fim') || d.i == null) return 0; x.vis = Array.isArray(x.vis) ? x.vis : []; if (x.vis.includes(d.i)) return 0; x.vis.push(d.i); return 1; } },
    chega: { s: 1, pode: () => prontas().length > 0, faz: (r) => ({ m: prontas().length > 3 ? um(r, [2, 3]) : 1 }), txt: (x) => (x.m > 1 ? `Chegue ao fim ${x.m} vezes. Vale repetir folheto` : 'Chegue ao fim de um folheto'), conta: (e, d) => (e === 'fim' && d.vale ? 1 : 0) },
    pct: { s: 1, pode: () => comecadas().length > 0, faz: (r) => { const a = um(r, comecadas()); return { m: Math.max(15, Math.min(90, arred(prog()[a].melhor))), a }; }, ok: (x) => FASES[x.a], txt: (x) => `Chegue a ${x.m}% de “${FASES[x.a].nome}”`, maior: 1, conta: (e, d, x) => ((e === 'queda' || e === 'fim') && d.i === x.a && !d.treino && !d.brinca ? (e === 'fim' ? 100 : d.pct) : 0) },
    estrelas: { s: 1, pode: () => melhorEm(['estrela']) > 0, faz: (r) => ({ m: um(r, [3, 4, 5]) }), txt: (x) => `Pegue ${x.m} estrelas. Vale repetida`, conta: (e) => (e === 'estrela' ? 1 : 0) },
    notas: { s: 1, pode: () => melhorEm(['nota', 'notaAlta', 'notaVira']) > 1, faz: () => ({ m: 5 * Math.min(4, melhorEm(['nota', 'notaAlta', 'notaVira'])) }), txt: (x) => `Toque ${x.m} notas no ar`, conta: (e) => (e === 'nota' ? 1 : 0) },
    cercas: { s: 1, pode: () => melhorEm(['cerca']) > 1, faz: () => ({ m: 3 * Math.min(4, melhorEm(['cerca'])) }), txt: (x) => `Quebre ${x.m} cercas com o boi`, conta: (e) => (e === 'quebra' ? 1 : 0) },
    treino: { s: 1, faz: () => ({ m: 1 }), txt: () => 'Chegue ao fim de um folheto no treino', conta: (e, d) => (e === 'fim' && d.treino && d.i != null ? 1 : 0) },
    peleja: { s: 2, pode: () => amb.temDesafio && amb.temDesafio(), faz: () => ({ m: 1 }), txt: () => 'Entre no desafio do dia', conta: (e, d) => ((e === 'queda' || e === 'fim') && d.desafio ? 1 : 0) },
    cria: { s: 2, faz: () => ({ m: 1 }), txt: () => 'Crie uma fase, batucando ou na mesa', conta: (e) => (e === 'criou' ? 1 : 0) },
    roupa: { s: 2, faz: () => ({ m: 1, a: TIPOS_LOJA.map((t) => S[t]).join() }), txt: () => 'Troque de roupa na Barraca e toque', conta: (e, d, x) => ((e === 'queda' || e === 'fim') && TIPOS_LOJA.map((t) => S[t]).join() !== x.a ? 1 : 0) },
    brinca: { s: 2, pode: () => amb.temBrinca, faz: () => ({ m: 1 }), txt: () => 'Termine um folheto no Modo Brincadeira', conta: (e, d) => (e === 'fim' && d.brinca ? 1 : 0) },
    musica: { s: 2, pode: () => abertas().length > 0, faz: (r) => ({ m: 3, a: um(r, abertas()) }), ok: (x) => FASES[x.a], txt: (x) => `Faça ${x.m} tentativas em “${FASES[x.a].nome}”`, conta: (e, d, x) => ((e === 'queda' || e === 'fim') && d.i === x.a ? 1 : 0) },
  };
  const valida = (x, s) => { const M = x && MISS[x.k]; return !!M && M.s === s && x.m > 0 && Number.isFinite(x.q) && (!M.ok || !!M.ok(x)); };
  function missoes() {
    const d = hoje(), v = p.miss;
    if (v.dia === d && Array.isArray(v.lista) && v.lista.length === 3 && v.lista.every(valida)) return v.lista;
    if (v.dia && v.dia !== d && Array.isArray(v.lista)) { let q = 0; v.lista.slice(0, 3).forEach((x, s) => { if (valida(x, s) && x.q >= x.m && !(dia(v.dia).m >> s & 1)) q += recebe(s, v.dia, 1); }); if (q) p.miss.sobra = q; } // esqueceu de receber ontem? guardamos
    const r = sorteio('missao' + d), N = nDia(d), lista = [0, 1, 2].map((s) => { const ks = Object.keys(MISS).filter((k) => MISS[k].s === s && (!MISS[k].pode || MISS[k].pode())), k = ks[(N + s) % ks.length]; return { k, q: 0, ...MISS[k].faz(r) }; });
    p.miss = { dia: d, lista, sobra: num(p.miss.sobra) }; return lista;
  }
  const missao = (s) => { const x = missoes()[s]; return { s, txt: MISS[x.k].txt(x), k: x.k, q: Math.min(x.q, x.m), m: x.m, pct: MISS[x.k].maior ? 1 : 0, pronta: x.q >= x.m, recebida: !!(dia().m >> s & 1), paga: PAGA.missao[s] }; };
  function recebe(s, d0, calado) { // d0: dia de uma lista antiga
    const d = d0 || hoje(), D = dia(d); if (d0 ? p.miss.dia !== d0 : p.miss.dia !== d && !missoes()) return 0; const x = p.miss.lista[s]; if (!x || x.q < x.m || D.m >> s & 1) return 0;
    D.m |= 1 << s; n.missoes++; let q = PAGA.missao[s]; ganha(q, 'Missão cumprida', 'missao'); if ((D.m & 7) === 7 && !(D.m & 8)) { D.m |= 8; n.trios++; ganha(PAGA.trio, 'As três do dia', 'missao'); q += PAGA.trio; } if (!calado) avalia(); return q;
  }
  const prontasMiss = () => [0, 1, 2].map(missao).filter((x) => x.pronta && !x.recebida).length;

  // ---------- acontecimentos ----------
  let atual = {}, ultQueda = null, vistos = new WeakSet(), segMin = num(p.segMin, 0, 59);
  const troco = (q, motivo) => { const D = dia(), c = Math.min(q, PAGA.tetoTroco - D.t); if (c > 0) { D.t += c; ganha(c, motivo, 'troco'); } };
  function ev(tipo, d0) {
    const d = { ...obj(d0) }, op = obj(d.op);
    if (tipo === 'comecou') { atual = { i: d.i != null ? d.i : op.i, minha: d.minha || op.minha, treino: !!op.treino, brinca: !!op.brinca, desafio: op.desafio || d.desafio || '', livre: !!(op.livre || op.aoPausar) }; n.corridas++; const D = dia(); if (!D.j) { D.j = 1; n.dias++; } if (['chapeu', 'rastro', 'queda'].every((t) => comprado(t, S[t]))) n.estica = 1; return; }
    if (tipo === 'fim' && d0 && typeof d0 === 'object') { if (vistos.has(d0)) return; vistos.add(d0); }
    for (const k of ['i', 'minha', 'treino', 'brinca', 'desafio']) if (d[k] == null) d[k] = atual[k];
    d.vale = !d.treino && !d.brinca && !atual.livre; if (atual.livre) d.i = null;
    if (tipo === 'pulo') n.pulos++; else if (tipo === 'nota') n.notas++; else if (tipo === 'quebra') n.quebras++; else if (tipo === 'estrela') n.pegas++;
    else if (tipo === 'segundo') { n.seg++; segMin++; if (segMin < 60) return; segMin = 0; tipo = 'minuto'; }
    else if (tipo === 'criou') { n.criadas++; if (d.jeito === 'batuque') n.batuques++; const D = dia(); if (!D.c) { D.c = 1; ganha(PAGA.criou, 'Fase nova na oficina', 'criou'); } }
    else if (tipo === 'mandou') n.mandou++;
    else if (tipo === 'queda') {
      d.pct = num(d.pct, 0, 100); n.quedas++;
      if (d.vale) { if (d.pct >= 95) n.quases++; if (d.pct < 4) n.nemsaiu++; if (d.pct >= 50) { n.boas++; troco(PAGA.tentou, 'Boas tentativas'); } }
      ultQueda = d.vale && d.i != null ? { i: d.i, pct: d.pct } : null;
    } else if (tipo === 'fim') {
      n.chegadas++; if (d.treino) n.treinos++; if (d.brinca) n.brincas++;
      if (d.vale) {
        if (d.i != null) { if (d.tent === 1) n.deprimeira++; if (d.tent >= 40) n.teimas++; if (ultQueda && ultQueda.i === d.i && ultQueda.pct >= 90) n.viradas++; if (p.pago.c[d.i]) troco(PAGA.repete, 'Tocou de novo até o fim'); }
        if (d.est >= 3) n.rodos++;
        if (d.minha && d.minha.id) { const m = 'm' + d.minha.id; if (!d.minha.veio) n.proprias++; if (!p.pago.m[m]) { const D = dia(); p.pago.m[m] = 1; if (num(D.p) < 2) { D.p = num(D.p) + 1; ganha(PAGA.propria, 'Terminou uma fase da praça', 'fim'); } } }
        if (d.desafio) { const k = String(d.desafio).slice(0, 40), tot = 1 + num(d.est, 0, 3), ja = num(p.pago.d[k], 0, 4), dd = (k.match(/\d{4}-\d\d-\d\d/) || [])[0], novo = dd && Math.abs(nDia(dd) - nDia(hoje())) <= 1; if (!ja) { n.desafios++; ganha(novo ? PAGA.dia : PAGA.diaVelho, 'Desafio vencido', 'dia'); } if (tot > ja) { ganha(PAGA.diaEst * (tot - Math.max(1, ja)), 'Estrela do desafio', 'dia'); p.pago.d[k] = tot; } }
      }
      ultQueda = null;
    }
    missoes().forEach((x, s) => { if (x.q >= x.m) return; const q = MISS[x.k].conta(tipo, d, x) || 0; x.q = MISS[x.k].maior ? Math.max(x.q, q) : x.q + q; });
    if (tipo === 'fim' || tipo === 'criou' || tipo === 'mandou') acerta(); else if (tipo === 'queda' || tipo === 'minuto') { p.segMin = segMin; avalia(); }
  }

  // ---------- conquistas ----------
  const doVol = (v) => Object.keys(FASES).map(Number).filter((i) => (FASES[i].vol || 1) === v);
  function medidas() {
    const minhas = Array.isArray(S.minhas) ? S.minhas.filter((m) => m && typeof m === 'object') : [], pr = prontas(), m = { ...n, comp: pr.length, est: estrelas(), perf: FASES.filter((f, i) => estDe(i) === 7).length, minutos: Math.floor(n.seg / 60), duros: pr.filter((i) => (amb.dif ? amb.dif(i) : FASES[i].dif) >= 8).length, ganhos: p.ganhos,
      compras: TIPOS_LOJA.reduce((a, t) => a + p.tem[t].filter((i) => comprado(t, i)).length, 0), chapeus: p.tem.chapeu.filter((i) => i > 0).length };
    for (const v of [1, 2, 3]) m['cvol' + v] = doVol(v).filter(feito).length;
    m.criadas = Math.max(n.criadas, minhas.filter((x) => !x.veio).length); m.proprias = Math.max(n.proprias, minhas.filter((x) => !x.veio && x.passou).length); m.visitas = Math.max(n.visitas, minhas.filter((x) => x.veio).length); return m;
  }
  const META = { fases: () => Math.max(24, FASES.length), estrelas: () => Math.max(24, FASES.length) * 3, vol1: () => Math.max(8, doVol(1).length), vol2: () => Math.max(8, doVol(2).length), vol3: () => Math.max(8, doVol(3).length) };
  const metaDe = (c) => (typeof c.meta === 'number' ? c.meta : META[c.meta]());
  function avalia() { const novas = []; for (let volta = 0; volta < 4; volta++) { const m = medidas(); let mudou = 0; for (const c of CONQ) if (!p.conq[c.id] && m[c.med] >= metaDe(c)) { p.conq[c.id] = hoje(); if (!p.conqNovas.includes(c.id)) p.conqNovas.push(c.id); ganha(c.paga, 'Figurinha: ' + c.nome, 'conq'); novas.push(c); mudou = 1; } if (!mudou) break; } fila.push(...novas); n.visitas = Math.max(n.visitas, medidas().visitas); return novas; }
  const album = () => { const m = medidas(); return CONQ.map((c, k) => { const meta = metaDe(c); return { ...c, k: k + 1, alvo: meta, q: Math.min(meta, m[c.med] || 0), tem: !!p.conq[c.id], quando: p.conq[c.id], nova: p.conqNovas.includes(c.id) }; }); };

  const M = { p, n, PAGA, hoje, ganha, acerta, tem, comprado, compra, veste, missoes: () => [0, 1, 2].map(missao), recebe: (s) => recebe(s), trio: () => ({ feito: !!(dia().m & 8), paga: PAGA.trio }), prontasMiss, ev, album, medidas, estrelas, visto: () => (p.conqNovas = []), provou: () => { n.provas++; avalia(); },
    bolso: () => bolso, esvazia: () => { const b = bolso; bolso = []; return b; }, fila: () => fila, limpaFila: () => { const f = fila; fila = []; return f; }, sobra: () => { const q = num(p.miss.sobra); p.miss.sobra = 0; return q; }, nova };
  acerta(); missoes(); M.chegou = nova ? { q: p.tostoes, figs: fila.length } : null; if (nova) { fila = []; } bolso = [];
  return M;
}
// trouxe o progresso de outro aparelho? junta os dois cadernos sem perder peça nem pagar recibo de novo
function junta(a, b) {
  a = obj(a); b = obj(b); const u = (x, y, f) => { x = obj(x); y = obj(y); const z = { ...x }; for (const k in y) z[k] = k in x ? f(x[k], y[k]) : y[k]; return z; }, maior = (x, y) => Math.max(num(x), num(y)), ou = (x, y) => num(x) | num(y);
  const lado = num(a.ganhos) > num(b.ganhos) ? a : b, tem = {}; for (const t of TIPOS_LOJA) tem[t] = [...new Set([].concat(obj(a.tem)[t] || [], obj(b.tem)[t] || []))];
  return { ...a, ...b, tostoes: num(lado.tostoes), ganhos: maior(a.ganhos, b.ganhos), n: u(a.n, b.n, maior), tem, conq: { ...obj(b.conq), ...obj(a.conq) }, miss: a.miss, pago: { c: { ...obj(obj(a.pago).c), ...obj(obj(b.pago).c) }, m: { ...obj(obj(a.pago).m), ...obj(obj(b.pago).m) }, e: u(obj(a.pago).e, obj(b.pago).e, ou), d: u(obj(a.pago).d, obj(b.pago).d, maior) }, dias: u(a.dias, b.dias, (x, y) => ({ ...obj(x), ...obj(y), m: ou(obj(x).m, obj(y).m), t: maior(obj(x).t, obj(y).t) })) };
}
raiz.PremiosMotor = { motor, junta, CONQ, GRUPOS, PAGA, diaDe };
if (typeof document === 'undefined') return;
// ---------- telas ----------
const Jg = raiz.Jogo; if (!Jg || !Jg.on || !Jg.novaTela) return;
const S = Jg.S, $ = (i) => document.getElementById(i), V = () => raiz.Visual || {}, esc = Jg.esc, T = Fis.T;
const CATS = [['pele', 'Pandeiro', () => Arte.PELES], ['chapeu', 'Chapéu', () => V().CHAPEUS], ['rastro', 'Rastro', () => V().RASTROS], ['queda', 'Queda', () => V().QUEDAS]];
const cat = {}; for (const [t, , l] of CATS) cat[t] = (l() || [{ nome: 'Simples', preco: 0 }]).map((x) => (t === 'pele' && x.tostoes == null ? { nome: x.nome, estrelas: x.preco || 0 } : { nome: x.nome, preco: num(x.tostoes != null ? x.tostoes : x.preco) }));
const amb = { S, FASES: Fases.FASES, TIPOS: Fis.TIPOS, cat, agora: () => new Date(), temDesafio: () => !!raiz.Desafios || [...document.querySelectorAll('#atalhos button')].some((b) => /desafio/i.test(b.textContent)), temBrinca: true, aberta: (i) => !Jg.aberto || Jg.aberto(i >> 3), dif: Jg.difDe };
let M0 = null; const C = () => { if (!M0) { M0 = motor(amb); Jg.guarda(); } else if (S.premios !== M0.p) { const novos = M0.fila(); S.premios = junta(M0.p, S.premios); M0 = motor(amb); M0.fila().push(...novos); Jg.guarda(); } return M0; };
const calmo = () => (Jg.calmo ? Jg.calmo() : !!S.calmo), mil = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, '.'), ts = (n) => `${mil(n)} ${n === 1 ? 'tostão' : 'tostões'}`;
const MOEDA = '<svg class="moeda" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.3" fill="#f0b93e" stroke="#261613" stroke-width="2.2"/><circle cx="12" cy="12" r="7" fill="none" stroke="#a8641a" stroke-width="1.4" stroke-dasharray="2.4 1.6"/><path d="M12 7.4l1.4 3 3.2.4-2.4 2.2.7 3.2-2.9-1.6-2.9 1.6.7-3.2-2.4-2.2 3.2-.4z" fill="#fff4dc" stroke="none"/></svg>';
const CERTO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';
const saldo = () => `<span class="prSaldo" role="status" aria-label="Você tem ${ts(C().p.tostoes)}">${MOEDA}<b>${mil(C().p.tostoes)}</b></span>`;
const barra = (q, m) => `<span class="prBarra"><i style="width:${Math.round(Math.min(1, q / m) * 100)}%"></i></span>`;
function tela(id, titulo, abre) { const r = Jg.novaTela(id, titulo, () => { r.parentNode.querySelector('.prSaldo') ? poeSaldo() : r.parentNode.querySelector('header').insertAdjacentHTML('beforeend', saldo()); r.scrollTop = 0; abre(r); }); r.parentNode.classList.add('prTela'); return r; }
function poeSaldo(de) { for (const s of document.querySelectorAll('.prSaldo')) { const b = s.lastElementChild, para = C().p.tostoes; s.setAttribute('aria-label', 'Você tem ' + ts(para)); if (de == null || calmo() || !s.offsetParent) { b.textContent = mil(para); continue; } const t0 = performance.now(), anda = (t) => { const k = Math.min(1, Math.max(0, (t - t0) / 700)); b.textContent = mil(Math.round(de + (para - de) * k)); if (k < 1) requestAnimationFrame(anda); else b.textContent = mil(C().p.tostoes); }; requestAnimationFrame(anda); } }
const som = (l) => { Mus.liga(); l.forEach((m, i) => Mus.efeito(m ? 'viola' : 'jingle', m, 0.5, 0.5, i * 0.08)); };
// moedas voam do botão até o saldo
function voa(de, q) {
  const para = [...document.querySelectorAll('.prSaldo')].find((s) => s.offsetParent), antes = C().p.tostoes - q; som([67, 71, 74, 79]); if (!para || calmo() || !de.animate) return poeSaldo(); const a = de.getBoundingClientRect(), b = para.querySelector('.moeda').getBoundingClientRect(), n = Math.min(10, 4 + Math.floor(q / 12));
  for (let i = 0; i < n; i++) { const m = document.createElement('div'); m.className = 'prVoa'; m.innerHTML = MOEDA; m.style.left = a.left + a.width / 2 - 13 + 'px'; m.style.top = a.top + a.height / 2 - 13 + 'px'; document.body.appendChild(m); const dx = b.left - a.left - a.width / 2 + 13, dy = b.top - a.top - a.height / 2 + 13, l = (i / (n - 1) - 0.5) * 130, an = m.animate([{ transform: 'translate(0,0) scale(.5)' }, { transform: `translate(${l}px,${-34 - (i % 3) * 16}px) scale(1.15)`, offset: 0.35, easing: 'cubic-bezier(.5,0,.8,.5)' }, { transform: `translate(${dx}px,${dy}px) scale(.8)` }], { duration: 640 + i * 45, easing: 'cubic-bezier(.2,.7,.4,1)', fill: 'forwards' }); an.onfinish = () => m.remove(); setTimeout(() => m.remove(), 1600); }
  setTimeout(() => { poeSaldo(antes); para.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.14)' }, { transform: 'scale(1)' }], { duration: 320 }); }, 560);
}

// ---------- desenhos ----------
const PAPEL_G = [0, 7, 5, 1, 3, 4];
function heroi(g, x, y, u, op, s, t, giro, c) { Arte.jogador(g, { modo: 'pandeiro', g: 1, vy: 0, chao: 1, cx: 0, y: 0, car: 0, inv: 0, b: 0, est: 0, ...s }, x, y, u, Arte.PELES[op.pele] || Arte.PELES[0], 0, t || 0, giro || 0, { olho: 1, boca: 'riso', chapeu: op.chapeu || 0, ...c }); }
function pinta(cv, L, f) { const d = Math.min(2, raiz.devicePixelRatio || 1); cv.width = cv.height = Math.round(L * d); const g = cv.getContext('2d'); g.scale(d, d); try { f(g, d); } catch (e) { g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.translate(L / 2, L / 2); Arte.pandeiro(g, L * 0.3, 0, Arte.PELES[0], Arte.PAPEIS[0]); } }
function figura(cv, c, L) {
  const [q, a, b] = c.des.split(':'), k = PAPEL_G[c.g];
  pinta(cv, L, (g, d) => {
    if (q === 'h') heroi(g, L / 2, L * 0.53, L * (a === 'pandeiro' || a === 'peteca' ? 0.74 : 0.6), { pele: (c.k * 5) % 8 }, { modo: a }, 0.2, 0, { boca: 'canta' });
    else if (q === 'c') heroi(g, L / 2, L * (a === 'chapeu' ? 0.62 : 0.52), L * (a === 'chapeu' ? 0.62 : 0.76), { [a]: Math.min(+b, cat[a].length - 1) });
    else if (q === 'moeda') { const im = new Image(); im.onload = () => g.drawImage(im, L * 0.16, L * 0.16, L * 0.68, L * 0.68); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(MOEDA.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" ')); }
    else g.drawImage(Arte.icone(T[q] == null ? T.estrela : T[q], k, L * 0.8, d), L * 0.1, L * 0.1, L * 0.8, L * 0.8);
  });
}
// partículas da queda, no mesmo jeito do jogo (medidas em casas)
function cacos(i, x, y, S0, P) { let l = null; try { l = i && V().queda ? V().queda(i)(x, y, S0, P) : null; } catch (e) { /* desenho em obra */ } if (l && l.length) return l; l = []; const C0 = [P.tinta, Arte.CREME, S0.aro, S0.pele]; for (let k = 0; k < 26; k++) { const a = Math.random() * 6.283, v = (0.4 + Math.random()) * 6; l.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v + 3, r: 0.07 + Math.random() * 0.13, c: C0[k % 4], t: 0, d: 0.5 + Math.random() * 0.4, a }); } return l; }
function andaCacos(l, dt) { for (const p of l) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy -= (p.gr != null ? p.gr : p.f === 'n' ? 3 : 16) * dt; if (p.f) p.vx *= 1 - 3 * dt; } return l.filter((p) => p.t < p.d); }
function pintaCacos(g, l, X, Y, u, P) { for (const p of l) { const vida = 1 - p.t / p.d, r = p.r * u; g.save(); g.globalAlpha = Math.max(0, Math.min(1, vida * 2)); g.translate(X(p.x), Y(p.y)); let ok = false; try { ok = V().parte && V().parte(g, p, r, P); } catch (e) { /* desenho em obra */ } if (!ok) { g.rotate(p.a + p.t * 6); g.fillStyle = p.c; g.fillRect(-r, -r * 0.6, r * 2, r * 1.2); } g.restore(); } g.globalAlpha = 1; }
const poeRastro = (g, i, q, u, P, t) => { try { if (i && V().rastro) return V().rastro(g, i, q, u, P, t); } catch (e) { /* desenho em obra */ } Arte.fitas(g, q, u, P, t); };

// ---------- Barraca ----------
let aba = 0, prova = {}, pv = null, quadro = 0;
const loja = tela('barraca', 'Barraca', (r) => { prova = {}; for (const [t] of CATS) prova[t] = S[t]; aba = 0; if (!r.firstChild) monta(r); poeAba(); pv = { cx: 0, y: 0, t: 0, pulo: -9, tr: [], l: [], fora: 0, prox: 1.2, seg: 0, giro: 0 }; cancelAnimationFrame(quadro); ult = 0; vitrine(performance.now()); });
function monta(r) {
  r.innerHTML = `<div class="prVit"><canvas id="prVit" aria-label="Seu pandeiro vestido. Toque para ele pular."></canvas></div><div class="prAbas" role="tablist">${CATS.map(([, n], i) => `<button role="tab" data-i="${i}">${n}</button>`).join('')}</div><div class="prLista"></div><div class="prPe" role="status"></div>`;
  $('prVit').addEventListener('pointerdown', () => { if (pv && !pv.fora && pv.y === 0) { pv.pulo = pv.t; Mus.liga(); Mus.efeito('pele', 0, 0.5); } }); for (const b of r.querySelectorAll('.prAbas button')) b.onclick = () => { aba = +b.dataset.i; poeAba(); if (pv) pv.prox = pv.t + 0.5; };
}
function poeAba() {
  const [t] = CATS[aba], l = loja.querySelector('.prLista'); [...loja.querySelectorAll('.prAbas button')].forEach((b, i) => b.setAttribute('aria-selected', i === aba));
  l.innerHTML = cat[t].map((x, i) => `<button data-i="${i}"><canvas></canvas><b>${esc(x.nome)}</b><span></span></button>`).join(''); l.scrollTop = 0;
  [...l.children].forEach((b, i) => { b.onclick = () => escolhe(i); mini(b.firstElementChild, t, i, 66); }); marca(); const s = l.children[prova[t]], y = s ? s.offsetTop - l.children[0].offsetTop : 0; if (y > l.clientHeight - 150) l.scrollTop = y - 60;
}
const pk = () => ((S.vol | 0) === 3 ? 16 : 0); // a vitrine acompanha o mundo escolhido na tela inicial
function mini(cv, t, i, L) { const P = Arte.PAPEIS[0]; pinta(cv, L, (g) => {
  if (t === 'pele') return heroi(g, L / 2, L / 2, L * 0.92, { pele: i }); if (t === 'chapeu') return heroi(g, L / 2, L * 0.66, L * 0.64, { pele: S.pele, chapeu: i });
  if (t === 'rastro') { const q = []; for (let k = 0; k <= 11; k++) q.push(L * (0.04 + 0.066 * k), L * (0.62 - Math.sin(k / 11 * 3.1) * 0.2)); poeRastro(g, i, q, L * 0.42, P, 0.4); return heroi(g, L * 0.79, L * 0.62, L * 0.4, { pele: S.pele }); }
  const r = Math.random; let a = 9 + i; Math.random = () => (a = (a * 16807) % 2147483647) / 2147483647; try { let c = cacos(i, 0, 0, Arte.PELES[S.pele], P); c = andaCacos(c, 0.12); c = andaCacos(c, 0.1); pintaCacos(g, c, (x) => L / 2 + x * L * 0.27, (y) => L * 0.55 - y * L * 0.27, L * 0.42, P); } finally { Math.random = r; } }); }
function marca() {
  const [t] = CATS[aba], c = C(), est = c.estrelas(); [...loja.querySelectorAll('.prLista button')].forEach((b, i) => { const x = cat[t][i], tem = c.tem(t, i), usa = S[t] === i; b.setAttribute('aria-pressed', prova[t] === i); b.classList.toggle('usa', usa); b.classList.toggle('falta', !tem); b.lastElementChild.innerHTML = usa ? CERTO + 'Em uso' : tem ? 'É seu' : x.estrelas != null ? `${Math.min(est, x.estrelas)} de ${x.estrelas} <svg class="st sim" viewBox="0 0 24 24" aria-label="estrelas"><path d="M12 2.5l2.9 6.2 6.6.8-4.9 4.6 1.3 6.7L12 17.5l-5.9 3.3 1.3-6.7L2.5 9.5l6.6-.8z"/></svg>` : MOEDA + mil(x.preco); });
  const i = prova[t], x = cat[t][i], pe = loja.querySelector('.prPe'), tem = c.tem(t, i), falta = x.estrelas == null ? x.preco - c.p.tostoes : 0;
  pe.innerHTML = tem ? `<p><b>${esc(x.nome)}</b>${S[t] === i ? 'Você está usando.' : ''}</p>` + (S[t] === i ? '<button class="principal" data-pr="joga">Jogar assim</button>' : '<button class="principal" data-pr="veste">Usar</button>')
    : x.estrelas != null ? `<p><b>${esc(x.nome)}</b>Abre com ${x.estrelas} estrelas dos folhetos. Você tem ${est}.</p><button data-pr="casa">Folhetos</button>`
    : falta > 0 ? `<p><b>${esc(x.nome)}</b>Provando. Ainda faltam ${ts(falta)}.</p><button data-pr="missoes">Missões</button>`
    : `<p><b>${esc(x.nome)}</b>Provando. Gostou?</p><button class="principal" data-pr="compra">Comprar ${MOEDA}${mil(x.preco)}</button>`;
}
function escolhe(i) { const [t] = CATS[aba], c = C(); if (prova[t] !== i && !c.tem(t, i)) c.provou(); prova[t] = i; if (c.veste(t, i)) Jg.guarda(); Mus.liga(); Mus.efeito('pele', 0, 0.8); if (t === 'queda' && pv) pv.prox = pv.t; marca(); }
function comprar() {
  const [t] = CATS[aba], i = prova[t], x = cat[t][i], c = C(); if (c.tem(t, i) || x.preco > c.p.tostoes) return marca();
  Jg.painel(`<h2 id="pT">Levar ${esc(x.nome)}?</h2><canvas class="prGrande"></canvas><p class="prConta">${MOEDA}<b>${mil(c.p.tostoes)}</b> menos <b>${mil(x.preco)}</b>, sobram <b>${mil(c.p.tostoes - x.preco)}</b></p><div class="acoes"><button class="principal" data-a="sim"><b>Comprar</b></button><button data-a="nao">Agora não</button></div>`, { nao: () => Jg.fecha(), sim: () => {
    Jg.fecha(); const antes = c.p.tostoes; if (!C().compra(t, i)) return marca(); C().veste(t, i); C().esvazia(); Jg.guarda(); poeSaldo(antes); som([60, 64, 67, 72]); marca(); if (pv) { pv.festa = cacos(0, pv.cx, 1.2, { aro: '#f3b935', pele: '#d8452c' }, { tinta: '#2f9a92' }); pv.pulo = pv.t; } const b = loja.querySelectorAll('.prLista button')[i]; if (b && b.animate && !calmo()) b.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.1) rotate(-2deg)' }, { transform: 'scale(1)' }], { duration: 380 }); } });
  mini(document.querySelector('#painel .prGrande'), t, i, 132);
}
let ult = 0;
function vitrine(agora) {
  if (Jg.cena !== 'barraca' || !pv) return; quadro = requestAnimationFrame(vitrine); if (!$('veu').hidden || document.hidden || agora - ult < 15) return; const dt = Math.min(0.05, ult ? (agora - ult) / 1000 : 0.016); ult = agora;
  const { g, W, H, dpr } = Jg.ajusta($('prVit')); if (W < 10) return; const s = pv, P = Arte.PAPEIS[pk()], u = Math.min(46, H / 5), cy = H - Math.max(24, H * 0.14), ox = W * 0.46, par = calmo(), quedas = aba === 3; s.t += dt; const vel = par ? 1.6 : 5;
  if (!s.fora) { s.cx += vel * dt; s.giro += vel * dt * 0.95; const f = (s.t - s.pulo) / 0.62; if (f >= 1 && s.y > 0) { s.y = 0; } if (f < 1 && f >= 0) s.y = 4 * 2.05 * f * (1 - f); else if (s.t - s.pulo > (par ? 3 : 1.5)) s.pulo = s.t; s.tr.push(s.cx, s.y); if (s.tr.length > 90) s.tr.splice(0, 2); if (quedas && s.t > s.prox && s.y > 0.9) { s.l = cacos(prova.queda, s.cx, s.y + 0.5, Arte.PELES[prova.pele], P); s.fora = 1.15; s.tr = []; } }
  else { s.fora -= dt; if (s.fora <= 0) { s.fora = 0; s.y = 0; s.pulo = s.t - 0.9; s.prox = s.t + 1.4; } }
  s.l = andaCacos(s.l, dt); if (s.festa) s.festa = andaCacos(s.festa, dt);
  Arte.fundo(g, pk(), W, H, cy, s.cx * 0.6 + 6, u * 0.8, dpr, s.t % 3600, false, 0); const chao = Cen.solo(0, Math.round(u * dpr)), LL = Cen.SOLO_L * u; for (let x = -((s.cx * u) % LL); x < W; x += LL) g.drawImage(chao, x, cy, LL + 0.7, Cen.SOLO_H * u);
  const X = (x) => ox + (x - s.cx) * u, Y = (y) => cy - y * u;
  if (!s.fora) { const q = []; for (let i = 0; i < s.tr.length; i += 4) if (s.cx - s.tr[i] < 3.6 && s.cx - s.tr[i] > 0.12) q.push(X(s.tr[i]), Y(s.tr[i + 1] + 0.5)); q.push(ox, Y(s.y + 0.5)); poeRastro(g, prova.rastro, q, u, P, s.t); g.fillStyle = P.tinta; g.globalAlpha = 0.28; g.beginPath(); g.ellipse(ox, cy + 3, u * 0.46 * Math.max(0.3, 1 - s.y * 0.2), u * 0.09, 0, 0, 7); g.fill(); g.globalAlpha = 1; heroi(g, ox, Y(s.y + 0.5), u * 1.16, prova, { chao: s.y ? 0 : 1, y: s.y, vy: 0 }, s.t, s.giro, { boca: s.y > 0.2 ? 'canta' : 'riso', olho: s.t % 3.1 < 0.13 ? 0 : 1 }); }
  pintaCacos(g, s.l, X, Y, u, P); if (s.festa) pintaCacos(g, s.festa, X, Y, u, P);
  const n = Math.max(8, Math.round(W / 34)) | 1, lg = W / n; for (const [c, e] of [['#261613', 3], [0, 0]]) for (let i = 0; i < n; i++) { g.fillStyle = c || (i % 2 ? '#fff4dc' : '#c8412c'); g.beginPath(); g.moveTo(i * lg - e / 2, 0); g.lineTo(i * lg - e / 2, 13); g.arc((i + 0.5) * lg, 13, lg / 2 + e, Math.PI, 0, true); g.lineTo((i + 1) * lg + e / 2, 0); g.fill(); }
}

// ---------- Missões ----------
const tMiss = tela('missoes', 'Missões', poeMissoes);
function cartao(m) { return `<section class="prMiss${m.recebida ? ' paga' : m.pronta ? ' pronta' : ''}" data-s="${m.s}"><h3>${esc(m.txt)}</h3>${m.recebida ? '<em class="prCarimbo">Pago</em>' : ''}${m.recebida ? '' : `<div class="prAnda">${barra(m.q, m.m)}<span>${mil(m.q)}${m.pct ? '%' : ''} de ${mil(m.m)}${m.pct ? '%' : ''}</span></div>`}${m.recebida ? '' : m.pronta ? `<button class="principal" data-pr="recebe" data-s="${m.s}">${MOEDA}Receber ${m.paga}</button>` : `<p class="prVale">${MOEDA}Vale ${m.paga}</p>`}</section>`; }
function poeMissoes() {
  const c = C(), l = c.missoes(), t = c.trio(), q = l.filter((m) => m.recebida).length, sobra = c.sobra(); c.esvazia(); Jg.guarda();
  tMiss.innerHTML = `<p class="prIntro">${t.feito ? 'As três de hoje estão pagas. Amanhã chegam outras.' : 'Três por dia. Trocam à meia-noite, e o que você deixar pronto fica guardado.'}</p>${sobra ? `<p class="prAchado">${MOEDA}<span>Você deixou missão pronta outro dia. Já guardamos os ${ts(sobra)}.</span></p>` : ''}<div class="prMissoes">${l.map(cartao).join('')}<section class="prMiss prTrio${t.feito ? ' paga' : ''}"><h3>As três do dia</h3>${t.feito ? '<em class="prCarimbo">Pago</em>' : ''}<div class="prAnda"><span class="prTres">${[0, 1, 2].map((i) => `<i class="${i < q ? 'sim' : ''}">${i < q ? CERTO : ''}</i>`).join('')}</span><span>${q} de 3</span></div>${t.feito ? '' : `<p class="prVale">${MOEDA}Mais ${t.paga}</p>`}</section></div><div class="prAtalhos"><button class="principal" data-pr="casa">Ir jogar</button><button data-pr="barraca">Barraca</button></div>`;
}
function receber(b) {
  const s = +b.dataset.s, q = C().recebe(s); if (!q) return; C().esvazia(); Jg.guarda(); voa(b, q); const sec = b.closest('.prMiss');
  if (sec && Jg.cena === 'missoes') { const t = C().trio().feito; setTimeout(() => { if (Jg.cena !== 'missoes') return; poeMissoes(); for (const e of tMiss.querySelectorAll(`[data-s="${s}"].prMiss${t ? ',.prTrio' : ''}`)) e.classList.add('bate'); Mus.efeito('grave', 0, 0.7); }, calmo() ? 0 : 420); b.disabled = true; } else { b.outerHTML = `<span class="prFeito">${CERTO}Recebido</span>`; }
}

// ---------- Álbum ----------
const tAlb = tela('album', 'Álbum', () => { av.hidden = true; C().limpaFila(); poeAlbum(); C().visto(); Jg.guarda(); });
function poeAlbum() {
  const l = C().album(), n = l.filter((c) => c.tem).length;
  tAlb.innerHTML = `<div class="prCapa"><p><b>${n} de ${l.length}</b> figurinhas coladas</p>${barra(n, l.length)}<button data-pr="numeros">Meus números</button></div>` + GRUPOS.map(([, nome, cor], g) => { const q = l.filter((c) => c.g === g); return `<section class="prPag" style="--g:${cor}"><h3>${nome}<span>${q.filter((c) => c.tem).length} de ${q.length}</span></h3><div class="prFigs">${q.map((c) => `<button class="prFig${c.tem ? ' tem' : ''}${c.nova ? ' nova' : ''}" data-k="${c.k - 1}">${c.tem || !c.segredo ? '<canvas></canvas>' : '<i class="prSeg">?</i>'}<b>${c.tem || !c.segredo ? esc(c.nome) : 'Segredo'}</b>${c.tem ? '' : c.segredo || c.alvo < 2 ? `<small>Nº ${c.k}</small>` : `<small>${mil(c.q)} de ${mil(c.alvo)}</small>`}</button>`).join('')}</div></section>`; }).join('');
  for (const b of tAlb.querySelectorAll('.prFig')) { const c = l[+b.dataset.k], cv = b.querySelector('canvas'); if (cv) figura(cv, c, 64); b.onclick = () => verFig(c); }
}
function verFig(c) { const oculto = c.segredo && !c.tem; Jg.painel(`<h2 id="pT">${oculto ? 'Figurinha secreta' : esc(c.nome)}</h2>${oculto ? '<p class="prSegG">?</p>' : `<canvas class="prGrande${c.tem ? '' : ' apagada'}"></canvas>`}<p>${oculto ? 'Esta só se descobre jogando. Não vamos contar.' : esc(c.como) + '.'}</p>${c.tem ? `<p>Colada em ${c.quando.split('-').reverse().join('/')}.</p>` : oculto ? '' : `<div class="prAnda">${barra(c.q, c.alvo)}<span>${mil(c.q)} de ${mil(c.alvo)}</span></div>`}<p class="prVale">${MOEDA}${c.tem ? 'Rendeu' : 'Vale'} ${ts(c.paga)}</p>`, {}); const cv = document.querySelector('#painel .prGrande'); if (cv) figura(cv, c, 132); }

// ---------- Meus números ----------
const tNum = tela('numeros', 'Meus números', (r) => {
  const m = C().medidas(), h = Math.floor(m.seg / 3600), mi = Math.floor(m.seg / 60) % 60, tempo = h ? `${h} h ${String(mi).padStart(2, '0')}` : `${mi} min`, km = m.pulos * 2.2, F = Fases.FASES, tot = Object.keys(F).length;
  const linhas = [['Pulos', mil(m.pulos), m.pulos ? `Um em cima do outro dão ${mil(Math.round(km))} casas de altura.` : 'O primeiro é o que custa.'], ['Tombos', mil(m.quedas), m.quedas ? `E ${m.quedas === 1 ? 'levantou' : 'levantou em todos'}.` : 'Ainda de pé.'], ['Tempo tocando', tempo, m.dias ? `Em ${mil(m.dias)} ${m.dias === 1 ? 'dia' : 'dias diferentes'}.` : '']];
  const outros = [['Folhetos completos', `${m.comp} de ${tot}`], ['Estrelas', `${m.est} de ${tot * 3}`], ['Notas no ar', mil(m.notas)], ['Cercas quebradas', mil(m.quebras)], ['Fases criadas', mil(m.criadas)], ['Desafios vencidos', mil(m.desafios)], ['Missões cumpridas', mil(m.missoes)], ['Coisas compradas', mil(m.compras)], ['Tostões ganhos', mil(m.ganhos)]];
  r.innerHTML = `<div class="prNum">${linhas.map(([n, v, t]) => `<section><h3>${n}</h3><b>${v}</b><p>${t}</p></section>`).join('')}</div><dl class="prTab">${outros.map(([n, v]) => `<div><dt>${n}</dt><dd>${v}</dd></div>`).join('')}</dl><p class="prIntro">Pulos, tombos e tempo contam a partir desta versão do jogo.</p><div class="prAtalhos"><button data-pr="album">Álbum</button></div>`;
});

// ---------- fim da corrida ----------
let ultD = null, ultB = null, ultF = null;
if (Jg.resumo) Jg.resumo((d) => {
  const c = C(); if (d !== ultD || !ultD) { c.acerta(); ultD = d; ultB = c.esvazia(); ultF = c.limpaFila(); Jg.guarda(); } const q = ultB.reduce((a, b) => a + b.q, 0), por = ultB.filter((b) => b.tipo !== 'conq').sort((a, b) => b.q - a.q), figs = q - por.reduce((a, b) => a + b.q, 0), l = c.missoes().filter((m) => m.q > 0 && !m.recebida).sort((a, b) => b.pronta - a.pronta || b.q / b.m - a.q / a.m).slice(0, 2); if (!q && !l.length) return '';
  return `<div class="prResumo">${q ? `<p class="prGanho">${MOEDA}<b>+${mil(q)}</b><span>${por.slice(0, 3).map((b, i) => `${b.motivo} ${b.q}`).concat(por.length > 3 ? ['Outros ' + por.slice(3).reduce((a, b) => a + b.q, 0)] : []).concat(figs ? [`${ultF.length > 1 ? 'Figurinhas' : 'Figurinha'} ${figs}`] : []).join(', ')}.</span></p>` : ''}${ultF.length ? `<p class="prFigR"><b>${ultF.length === 1 ? 'Figurinha nova:' : ultF.length + ' figurinhas novas:'}</b> ${ultF.slice(0, 2).map((f) => esc(f.nome)).join(', ')}${ultF.length > 2 ? ' e mais ' + (ultF.length - 2) : ''}.</p>` : ''}${l.map((m) => `<div class="prLin"><span>${esc(m.txt)}</span>${m.pronta ? `<button class="principal" data-pr="recebe" data-s="${m.s}">${MOEDA}${m.paga}</button>` : `<div class="prAnda">${barra(m.q, m.m)}<span>${mil(m.q)}${m.pct ? '%' : ''} de ${mil(m.m)}${m.pct ? '%' : ''}</span></div>`}</div>`).join('')}</div>`;
});

// ---------- aviso de figurinha, só fora da corrida ----------
const av = document.createElement('div'); av.id = 'prAviso'; av.hidden = true; av.setAttribute('role', 'status'); document.body.appendChild(av); let tAv = 0;
function anuncia() {
  const f = C().fila(); if (['jogo', 'editor', 'album'].includes(Jg.cena) || document.hidden) { if (!av.hidden) { av.hidden = true; clearTimeout(tAv); } return; } if (!f.length || !av.hidden || !$('veu').hidden || !$('aviso').hidden) return;
  C().limpaFila(); const u = f[0]; av.innerHTML = `<canvas></canvas><span>${f.length > 1 ? `<b>${f.length} figurinhas novas</b>Estão coladas no Álbum.` : `<b>${esc(u.nome)}</b>Figurinha nova, mais ${ts(u.paga)}.`}</span>`; figura(av.firstElementChild, { ...u, k: CONQ.indexOf(u) + 1 }, 56); av.hidden = false; Jg.guarda(); if (Jg.cena !== 'casa') poeSaldo(); clearTimeout(tAv); tAv = setTimeout(() => (av.hidden = true), 3000);
}

// ---------- ligações ----------
document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-pr]'); if (!b || b.disabled) return; const a = b.dataset.pr; if (a === 'recebe') receber(b); else if (a === 'compra') comprar(); else if (a === 'veste') { const [t] = CATS[aba]; if (C().veste(t, prova[t])) { Jg.guarda(); marca(); } } else if (a === 'joga') { Jg.vai('casa'); $('bJogar').click(); } else Jg.vai(a); });
let sujo = 0; Jg.on((tipo, d) => { const o = (d && d.op) || (Jg.cena === 'jogo' && Jg.J && Jg.J.op) || {}, c = C(); if (o.robo && !o.conta && tipo !== 'criou' && tipo !== 'mandou') return; if (tipo === 'comecou') c.esvazia(); c.ev(tipo, d); sujo = 1; if (tipo === 'fim' || tipo === 'criou' || tipo === 'mandou') { Jg.guarda(); sujo = 0; } });
setInterval(() => { if (document.hidden) return; const j = Jg.J; if (Jg.cena === 'jogo') { if (j && !j.pausa && !j.fim && !(j.op && j.op.robo && !j.op.conta)) { C().ev('segundo'); sujo = 1; } } else if (sujo) { sujo = 0; Jg.guarda(); } anuncia(); }, 1000);
const salva = () => { if (sujo) { sujo = 0; Jg.guarda(); } }; addEventListener('pagehide', salva); document.addEventListener('visibilitychange', () => document.hidden && salva());
const c0 = C(); if (c0.chegou && c0.chegou.q > 0) setTimeout(() => Jg.cena === 'casa' && $('veu').hidden && Jg.painel(`<h2 id="pT">O que é seu, é seu</h2><p class="prConta">${MOEDA}<b>${ts(c0.chegou.q)}</b></p><p>É o pagamento de tudo o que você já tinha feito aqui: folhetos, estrelas e ${c0.chegou.figs} ${c0.chegou.figs === 1 ? 'figurinha' : 'figurinhas'}. Dá para gastar na Barraca, que abriu agora.</p><div class="acoes"><button class="principal" data-a="ver"><b>Ver a Barraca</b></button><button data-a="nao">Depois</button></div>`, { ver: () => { Jg.fecha(); Jg.vai('barraca'); }, nao: () => Jg.fecha() }), 900);
const pronto = () => {
  Jg.atalho({ id: 'peles', nome: 'Barraca', onde: 'casa', svg: '<svg viewBox="0 0 24 24"><path d="M4 9l2-5h12l2 5M4 9a2.6 2.6 0 005.3 0 2.7 2.7 0 005.4 0A2.6 2.6 0 0020 9M5.5 12.5V20h13v-7.500M10 20v-4.500h4V20"/></svg>', ao: () => Jg.vai('barraca') });
  Jg.atalho({ id: 'missoes', nome: 'Missões', onde: 'casa', svg: '<svg viewBox="0 0 24 24"><path d="M6 4h12v16l-3-2-3 2-3-2-3 2zM9 9h6M9 13h4"/></svg>', ao: () => Jg.vai('missoes'), selo: () => { const n = C().prontasMiss(); return n ? String(n) : ''; } });
  Jg.atalho({ id: 'album', nome: 'Álbum', onde: 'casa', svg: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M12 7.6l1.4 3 3.2.4-2.4 2.2.7 3.2-2.9-1.6-2.9 1.6.7-3.2-2.4-2.2 3.2-.4z"/></svg>', ao: () => Jg.vai('album'), selo: () => { const n = C().p.conqNovas.length; return n ? String(n) : ''; } });
  Jg.atalho({ id: 'numeros', nome: 'Meus números', onde: 'ajustes', svg: '<svg viewBox="0 0 24 24"><path d="M5 20V11M12 20V4M19 20v-6"/></svg>', ao: () => Jg.vai('numeros') });
};
pronto(); raiz.Premios = { get caderno() { return C(); }, abre: (t) => Jg.vai(t || 'barraca') };
})(typeof self !== 'undefined' ? self : this);
