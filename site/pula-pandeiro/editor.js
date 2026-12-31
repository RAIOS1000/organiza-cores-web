// Mesa de montagem: criar fases com o dedo, com frases prontas, no ritmo ou batucando; ouvir, medir com o raio-X e testar de qualquer ponto.
// Primeiro a parte sem tela (frases, raio-X, batuque), que os testes carregam no Node.
(function (raiz) {
'use strict';
const { TIPOS, T, ALTO, deco, portal } = raiz.Fis, Fases = raiz.Fases, { Q, q, avesso, corredor, colunas } = Fases;
const FORMAS = { pandeiro: 'Pandeiro', avesso: 'Avesso', pipa: 'Pipa', piao: 'Pião', peteca: 'Peteca', sapo: 'Sapo', boi: 'Boi', perna: 'Perna de pau', boto: 'Boto', prisma: 'Prisma', gemeos: 'Gêmeos', satelite: 'Satélite', dobra: 'Dobra' };
const PORTA = { pandeiro: T.mPandeiro, avesso: T.mPandeiro, pipa: T.mPipa, piao: T.mPiao, peteca: T.mPeteca, sapo: T.mSapo, boi: T.mBoi, perna: T.mPerna, boto: T.mBoto, prisma: T.mPrisma, gemeos: T.mGemeos, satelite: T.mSatelite, dobra: T.mDobra };
const curta = (s, n) => ({ ...q(s), n });

// ---------- frases prontas: [nome, forma, nível 1 a 3, desenho] ----------
const CRUAS = [
  ['Primeiro passo', 'pandeiro', 1, Q.um], ['Pé de fogo', 'pandeiro', 1, Q.fogo], ['Escadinha', 'pandeiro', 1, Q.escada], ['Zabumba', 'pandeiro', 1, Q.zab],
  ['Três em três', 'pandeiro', 2, Q.tres], ['Tábuas', 'pandeiro', 2, Q.tabuas], ['Notas no ar', 'pandeiro', 2, Q.notas],
  ['Tamborim', 'pandeiro', 2, curta(`..t.^.....t.^...
    x.......x.......`, 16)],
  ['Pilões', 'pandeiro', 2, curta(`....p...p...p...p...p...p.......
    .......x.......x.......x........`, 32)],
  ['Sincopado', 'pandeiro', 3, Q.sinco], ['Muros', 'pandeiro', 3, Q.muro],
  ['Telhado manso', 'avesso', 1, avesso(Q.um)], ['Telhado de três', 'avesso', 2, avesso(Q.tres)], ['Telhado bravo', 'avesso', 3, avesso(Q.sinco)],
  ['Brisa', 'pipa', 1, corredor(32, [[0, 4.5], [10, 4.5], [20, 5.5], [31, 4.5]], 6, [])], ['Vento de través', 'pipa', 2, corredor(32, [[0, 4.5], [8, 5.8], [18, 3.4], [31, 4.5]], 5.2, [])], ['Ventania', 'pipa', 3, corredor(32, [[0, 4.5], [7, 6.2], [15, 3], [23, 6], [31, 4.5]], 4.5, [])],
  ['Gira devagar', 'piao', 1, Q.piao1], ['Gira ligeiro', 'piao', 3, Q.piao2], ['Gira fora do tempo', 'piao', 2, Q.piao3],
  ['Palmas largas', 'peteca', 1, colunas(8, [4.5, 4.5, 5, 4.5], 5.2, [])], ['Palmas de lado', 'peteca', 2, colunas(8, [4.5, 3.5, 5.5, 4.5], 4.6, [])], ['Palmas miúdas', 'peteca', 3, colunas(8, [4.5, 6, 3.5, 5], 4, [])],
  ['Sapo na lagoa', 'sapo', 1, curta(`...^^......^^......^^......^^...
    XX......XX......XX......XX......`, 32)],
  ['Curto e longo', 'sapo', 2, curta(`.,......^^.......,......^^......
    x....XX.........x....XX.........`, 32)],
  ['Salto de sapo', 'sapo', 3, curta(`....###.............###.........
    ...^===.....^^^....^===.....^^^.
    XXX......XXX....XXX......XXX....`, 32)],
  ['Porteira', 'boi', 1, curta(`....c.......c...
    ....c.......c...
    ...x.......x....`, 16)],
  ['Cerca e cactinho', 'boi', 2, curta(`....c.......c...
    ....c...,...c...
    ...x...x...x....`, 16)],
  ['Curral', 'boi', 3, curta(`....c...c..c....c...c..c........
    ....c...c..c....c...c..c....,...
    ...x...x..x....x...x..x....x....`, 32)],
  ['Passada alta', 'perna', 1, curta(`..........o.....................
    ................................
    ................................
    ................................
    ...^^^^.......^^^......^^^^.....
    .XXXXXXX....XXXXXX...XXXXXXX....`, 32)],
  ['Sobe e desce', 'perna', 2, curta(`.......o.......o.......o........
    ................................
    ................................
    ...^^.....^^^.....^^......^^^...
    ..XXXX...XXXXX...XXXX....XXXXX..`, 32)],
  ['Pula, sapinho', 'sapo', 1, curta(`...,...,.......^...^............
    ..x...x......XX..XX.............`, 32)],
  ['Muito alto', 'perna', 3, curta(`......o.....o...o.....o.........
    ................................
    ................................
    ..^^.....^^...^....^^....^^.....
    .XXXX...XXX..XX...XXXX..XXXX....`, 32)],
  ['Mergulho', 'boto', 1, corredor(32, [[0, 4.5], [31, 4.5]], 7, [], 0)],
  ['Maré', 'boto', 2, corredor(32, [[0, 4.5], [31, 4.5]], 7, [], 0)],
];
// boto: ora mergulha por baixo de um cacho de rodas, ora salta por cima
const boto = (linhas, n) => curta(linhas, n);
CRUAS[CRUAS.length - 2][3] = boto(`.....###.............###........
  .....===.............===........
  .....===.............===........
  .....===.............===........
  .....===.............===........
  ................................
  ................................
  ................................
  ................................
  ...XXXX............XXXX.........`, 32);
CRUAS[CRUAS.length - 1][3] = boto(`.....##.........................
  .....==.........................
  .....==.........................
  .....==.........................
  .....==.......###...............
  ..............===...............
  ..............===...............
  ..............===...............
  ..............===...............
  ...XXXX..XXX....................`, 32);
// frases do Outro Mundo: nasceram em ferramentas/pula-pandeiro/frases-futuro.cjs, já com folga para cada toque
const FUTURAS = [
  ['Janela dourada', 'prisma', 1, 'WyJhIiwwLDEyMCwxNiwiIl0.BDgADhADiADjADkADlADmADnADoEDgADhADiADjADkADlADmADnADoECgAChACiACjACkAClACmACnACoECgAChACiACjACkAClACmACnACoEDgADhADiADjADkADlADmADnADoEDgADhADiADjADkADlADmADnADoECgAChACiACjACkAClACmACnACoECgAChACiACjACkAClACmACnACof-E'],
  ['Duas cores', 'prisma', 2, 'WyJhIiwwLDEyMCwxNiwiIl0.BDgADhADiADjADkADlADmADnADoBDADDgADhADiADjADkADlADmADnADoECgAChACiACjACkAClACmACnACoBDADCgAChACiACjACkAClACmACnACoEDgADhADiADjADkADlADmADnADoBDADDgADhADiADjADkADlADmADnADoECgAChACiACjACkAClACmACnACoBDADCgAChACiACjACkAClACmACnACof-E'],
  ['Vitral ligeiro', 'prisma', 3, 'WyJhIiwwLDEyMCwxNiwiIl0.BDgADhADiADjADkADlADmADnADoDCgAChACiACjACkAClACmACnACoDDgADhADiADjADkADlADmADnADoDCgAChACiACjACkAClACmACnACoECgAChACiACjACkAClACmACnACoDDgADhADiADjADkADlADmADnADoDCgAChACiACjACkAClACmACnACoDDgADhADiADjADkADlADmADnADoDCgAChACiACjACkAClACmACnACoECgAChACiACjACkAClACmACnACoe-E'],
  ['Mãos dadas', 'gemeos', 1, 'WyJhIiwwLDEyMCwxNiwiIl0.DADAAEAAFFAAAABAACAAGAAHAAIBAAAABAACAAGAAHAAIBAAAABAACAAGAAHAAIFADAAEAAFFAAAABAACAAGAAHAAIBAAAABAACAAGAAHAAIBAAAABAACAAGAAHAAIFADAAEAAFh-E'],
  ['Abre e fecha', 'gemeos', 2, 'WyJhIiwwLDEyMCwxNiwiIl0.RRDAREARFBRCARDAREARFARGBRDAREARFIRDAREARFh-E'],
  ['Espelho bravo', 'gemeos', 3, 'WyJhIiwwLDEyMCwxNiwiIl0.GAAAABAACAAGAAHAAIHAAAABAACAAGAAHAAIHAAAABAACAAGAAHAAIEEEDEEh-E'],
  ['Volta mansa', 'satelite', 1, 'WyJhIiwwLDEyMCwxNiwiIl0.BAAAABAACDAIBAGAAHAAIDAEAAFAAGAAHAAIBAFAAGAAHAAIEAAAABDAAAABAACAADBAAAABAACDAIBAGAAHAAIDAEAAFAAGAAHAAIBAFAAGAAHAAIEAAAABf-E'],
  ['Meia-lua', 'satelite', 2, 'WyJhIiwwLDEyMCwxNiwiIl0.BEDDEBDEDDECDECDEEDEBDEGDEGDEBg-E'],
  ['Órbita ligeira', 'satelite', 3, 'WyJhIiwwLDEyMCwxNiwiIl0.BADBABBAAAAIBAHBAGBAGBAHBAAAAIBABBACBAEBAEBACBABBAAAAIBAAAAIBABBACBAEBAFBAEBAEBAFBAEBACBABBAAAAIBAAAAIBABBACe-E'],
  ['Três andares', 'dobra', 1, 'WyJhIiwwLDEyMCwxNiwiIl0.BEHCEBAEHCEBAEHCEBCEBCEBAEECEBAEECEECEECEHCEHCEBAEHCEBAEHCEBAEHCEBAEHf-E'],
  ['Sobe e desce', 'dobra', 2, 'WyJhIiwwLDEyMCwxNiwiIl0.BAHBABAAHBABAAHBABAAHBABAAHBABAAHBABBABBABBABAAEBABAAEBABAAEBABAAEBABAAEBAEBAEBAEBAEAAHBAHBAHBAHBABAAHBABAAHBABAAHBABAAHBABAAHBABAAHBABAAHBABAAHBABAAHe-E'],
  ['Dobra ligeira', 'dobra', 3, 'WyJhIiwwLDEyMCwxNiwiIl0.BRAARBARCARGARHARIBRAARBARCARGARHARICRAARBARCBRAARBARCARDAREARFBRAARBARCARDAREARFCRDAREARFBRDAREARFARGARHARIBRDAREARFARGARHARICRGARHARIBRAARBARCARGARHARIBRAARBARCARGARHARICRAARBARCBRDAREARFBRDAREARFCRDAREARFARGARHARIBRDAREARFARGARHARIBRDAREARFARGARHARICRGARHARIBRAARBARCARGARHARIBRAARBARCARGARHARICRAARBARCARGARHARIBRAARBARCARGARHARIBRAARBARCARGARHARIe-E'],
];
const FRASES = CRUAS.map(([nome, forma, nivel, d]) => ({ nome, forma, nivel, n: d.n || 32, objs: Fases.fase({ papel: 0 }, [d]).objs.filter((o) => !deco(o.t)) })).concat(FUTURAS.map(([nome, forma, nivel, c]) => ({ nome, forma, nivel, n: 32, objs: raiz.Fis.le('PP3.' + c).objs.filter((o) => o.x < 40) })));

// forma, chão e velocidade que valem na casa x, só pelos portais
function estado(objs, x) { const e = { modo: 'pandeiro', g: 1, vel: 4 }; for (const p of objs.filter((o) => portal(o.t) && o.x < x).sort((a, b) => a.x - b.x)) { const t = TIPOS[p.t]; if (t.modo) { if (e.modo === 'piao' && t.modo !== 'piao') e.g = 0; e.modo = t.modo; if (raiz.Fis.solto(t.modo)) e.g = 1; } if (t.grav) e.g = t.grav; if (t.vel) e.vel = t.vel; } return e; }
// leva uma peça para outra casa; se ela sobe e desce e a mudança cai no meio da volta, troca o contratempo para continuar igual na música
const leva = (o, dx, dy, vel) => { const a = TIPOS[o.t].anda, v = a ? dx / (vel || 4) / a[1] : 0; return { ...o, x: o.x + dx, y: o.y + (dy || 0), f: a && Math.abs(v * 2 - Math.round(v * 2)) < 0.01 && Math.abs(Math.round(v * 2)) % 2 ? 1 - o.f : o.f }; };
// portais que levam do estado e até a forma pedida; g = 0 quer dizer "não se sabe" (sai do pião)
// satélite, dobra e prisma guardam a volta, o trilho e a cor: a frase pronta só encaixa vindo do pandeiro no chão. Por isso, saindo de outra forma, o pandeiro anda duas batidas antes
const EXATA = { satelite: 1, dobra: 1, prisma: 1 };
function passagem(e, forma, x) { if (EXATA[forma] && (e.modo !== 'pandeiro' || e.g !== 1 || e.vel !== 4)) { const p = (t, d) => ({ t, x: x + d, y: 4, f: 0 }), l = []; if (e.vel !== 4) l.push(p(T.vNormal, l.length)); if (e.modo !== 'pandeiro') l.push(p(T.mPandeiro, l.length)); if (e.g !== 1) l.push(p(T.gNormal, l.length)); l.push(p(PORTA[forma], 8)); l.folga = 16; return l; }
  const P = (t) => ({ t, x: x++, y: 4, f: 0 }), modo = forma === 'avesso' ? 'pandeiro' : forma, g = forma === 'avesso' ? -1 : 1, l = [], solta = raiz.Fis.solto(modo); if (e.modo !== modo) l.push(P(PORTA[forma])); if (!solta && (e.g !== g || (e.modo === 'piao' && modo !== 'piao'))) l.push(P(g > 0 ? T.gNormal : T.gVira)); if (e.vel !== 4) l.push(P(T.vNormal)); return l; }
// põe a frase na casa x (já na batida). O que vinha depois é empurrado. Devolve { objs, fim }
function carimba(objs, fr, x) {
  const e = estado(objs, x), entra = passagem(e, fr.forma, x), ini = x + (entra.length ? entra.folga || 8 : 0), b0 = Math.round(raiz.Fis.batidaDe(raiz.Fis.monta(objs.filter((o) => o.x < x)), x)) + (ini - x) / 4, novo = fr.objs.map((o) => ({ ...leva(o, b0 * 4), x: o.x + ini })); let fim = ini + fr.n; const depois = objs.filter((o) => o.x >= x), sai = [];
  if (depois.some((o) => !deco(o.t)) && entra.length) { const volta = e.modo === 'pandeiro' && e.g < 0 ? 'avesso' : e.modo, l = passagem({ modo: fr.forma === 'avesso' ? 'pandeiro' : fr.forma, g: fr.forma === 'avesso' ? -1 : 1, vel: 4 }, volta, fim); if (e.vel !== 4) l.push({ t: e.vel === 3 ? T.vLento : T.vRapido, x: fim + l.length, y: 4, f: 0 }); sai.push(...l); if (l.length) fim += l.folga || 8; }
  return { objs: objs.filter((o) => o.x < x).concat(entra, novo, sai, depois.map((o) => leva(o, fim - x, 0, e.vel))), fim, empurrou: depois.some((o) => !deco(o.t)) };
}

// ---------- raio-X: gerador que anda aos poucos; roda também dentro de um Worker, por isso não usa nada de fora ----------
function* raioX(Fis, objs, bpm) {
  const { TIPOS, T, PASSOS, passo } = Fis, F = Fis.monta(objs), ms = 60000 / bpm / PASSOS, ERRO = 50, SEGURA = { sapo: 1, perna: 1, pipa: 1, boto: 1, gemeos: 1 }, LIVRE = { pipa: 1, boto: 1, gemeos: 1, satelite: 1 };
  const busca = function* (f, a, b) { const it = Fis.resolve(f, 0, 420); let r; while (!(r = it.next()).done) yield a + (b - a) * r.value; return r.value; };
  const v = yield* busca(F, 0, 0.5), nos = []; for (let n = v.no; n; n = n.pai) nos.push(n); nos.reverse();
  const res = { ok: v.ok, caminho: nos.flatMap((n) => [n.s.cx, n.s.y]), trava: v.ok ? null : [v.no.s.cx, v.no.s.y], dif: null, duros: [], avisos: [], estrelas: null, n: F.estrelas.length, seg: Fis.batidaDe(F, F.fim) * 60 / bpm };
  const jogo = objs.filter((o) => !Fis.deco(o.t)), perigo = (o) => TIPOS[o.t].grupo === 'perigo', av = (x, t) => { if (res.avisos.length < 8 && !res.avisos.some((a) => a.t === t && Math.abs(a.x - x) < 4)) res.avisos.push({ x, t }); };
  // avisos que se leem no desenho
  { let modo = 'pandeiro', g = 1; for (const p of F.portais) { const t = TIPOS[p.t], m = t.modo || modo, n = t.grav || (Fis.solto(m) ? 1 : g); if (m !== modo || n !== g) { const o = jogo.find((o) => (perigo(o) || (TIPOS[o.t].solido && (Fis.fechado(m, n) ? o.y > 1 && o.y < 7 : o.y < 3))) && o.x > p.x && o.x <= p.x + 3); if (o) av(p.x, 'A forma muda e o perigo vem logo. Deixe pelo menos uma batida livre.'); } modo = m; g = n; } }
  for (const o of jogo) if (perigo(o)) { if (F.portais.some((p) => p.x === o.x)) av(o.x, 'Tem perigo escondido atrás de um portal.'); }
  { const xs = [...new Set(jogo.map((o) => o.x))].sort((a, b) => a - b); const pri = jogo.filter((o) => perigo(o) || TIPOS[o.t].solido).reduce((m, o) => Math.min(m, o.x), 99); if (pri < 7) av(pri, 'Começa em cima da hora. Dê duas batidas de folga para quem larga.'); for (let i = 1; i < xs.length; i++) { const b = Math.round(Fis.batidaDe(F, xs[i]) - Fis.batidaDe(F, xs[i - 1])); if (b > 8) av(xs[i - 1] + 2, 'Silêncio comprido: ' + b + ' batidas sem nada para fazer.'); } }
  yield 0.5; if (!v.ok) return res;
  if (F.estrelas.length) { const e = yield* busca({ ...F, exige: 1 }, 0.5, 0.8); res.estrelas = e.ok; if (!e.ok) av(Math.max(0, Math.round(e.longe) - 2), 'O robô não conseguiu pegar todas as estrelas. A daqui parece fora de alcance.'); }
  // plano de toques limpo, tirado do caminho achado
  const total = (nos.length - 1) * 4, A = (n) => nos[Math.min(nos.length - 1, (n >> 2) + 1)].a, faixas = (f) => { const l = []; let u = null; for (let n = 0; n <= total; n++) { const a = n < total && f(n); if (a && !u) l.push(u = [n, n + 1]); else if (a) u[1] = n + 1; else u = null; } return l; };
  const B = new Uint8Array(total + 8), modos = []; { const s = Fis.nasce(F, 0); for (let n = 0; n < total && !s.morto && !s.fim; n++) { passo(F, s, A(n)); modos[n] = s.modo; if (SEGURA[s.modo]) { if (A(n)) B[n] = 1; } else if (s.ev & (s.modo === 'prisma' ? 1024 : 9)) for (let i = 0; i < 6; i++) B[n + i] = 1; } }
  const roda = (pl, s, ate, guarda) => { let i = 0; while (s.n < ate && !s.morto && !s.fim) { while (i < pl.length && s.n >= pl[i][1]) i++; if (guarda && s.n % 4 === 0) guarda[s.n >> 2] = { ...s }; passo(F, s, i < pl.length && s.n >= pl[i][0]); } return s; };
  let pl = faixas((n) => B[n]), ref = []; if (!roda(pl, Fis.nasce(F, 0), 1e9, ref).fim) { pl = faixas(A); ref = []; roda(pl, Fis.nasce(F, 0), 1e9, ref); }
  const igual = (a, b) => a && b && Math.abs(a.y - b.y) < 0.02 && Math.abs(a.vy - b.vy) < 0.1 && a.chao === b.chao && a.g === b.g && a.modo === b.modo && (a.car || 0) === (b.car || 0) && a.pi === b.pi && a.cor === b.cor && a.tri === b.tri && a.rumo === b.rumo && (a.modo !== 'satelite' || a.fi === b.fi);
  const cheio = pl, copia = ref.slice(); pl = pl.slice();
  for (let i = 0; i < pl.length; i++) { // tira os toques que não fazem falta
    if (LIVRE[modos[pl[i][0]]]) continue; const sem = pl.slice(i + 1), k0 = pl[i][0] >> 2, s = { ...ref[k0] }, nova = []; let ok = false; for (let k = k0; k < k0 + 80 && !s.morto && !s.fim; k++) { if (k * 4 > pl[i][1] && igual(s, ref[k])) { ok = true; break; } nova[k] = { ...s }; roda(sem, s, (k + 1) * 4); } if (ok) { for (const k in nova) ref[k] = nova[k]; pl.splice(i--, 1); } if (i % 8 === 0) yield 0.82; }
  if (!roda(pl, Fis.nasce(F, 0), 1e9).fim) { pl = cheio; ref = copia; }
  // janela de cada toque: quanto dá para adiantar e atrasar sem cair
  const fi = (z) => { const t = 1 / (1 + 0.2316419 * Math.abs(z)), d = 0.3989423 * Math.exp(-z * z / 2), p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - p : p; };
  const casas = [];
  for (let volta = 0; volta < 3; volta++) { // duas voltas para pôr cada toque no meio da janela, uma para medir
    let s = Fis.nasce(F, 0); const guarda = pl.map((q) => [...q]);
    for (let i = 0; i < pl.length; i++) {
      const [a, b] = pl[i], modo = modos[a] || s.modo; if (LIVRE[modo]) { roda(pl.slice(Math.max(0, i - 1)), s, b); continue; }
      const ini = Math.max(i ? pl[i - 1][1] + 1 : 0, a - 30, s.n); roda(pl.slice(Math.max(0, i - 1)), s, ini); if (s.morto) break; const prox = pl[i + 1], ate = Math.max(b + 100, prox ? prox[0] + 80 : 0), resto = pl.slice(i + 1), seg = SEGURA[modo];
      const vale = (d, e) => { const x = [a + d, b + e]; if (x[0] < ini || x[1] <= x[0] || (prox && x[1] >= prox[0])) return false; return !roda([x, ...resto], { ...s }, ate).morto; }, anda = (f) => { let m = 0; while (m < 28 && f(m + 2)) m += 2; return m; };
      const lista = seg ? [[anda((k) => vale(-k, 0)), anda((k) => vale(k, 0))], [anda((k) => vale(0, -k)), anda((k) => vale(0, k))]] : [[anda((k) => vale(-k, -k)), anda((k) => vale(k, k))]];
      if (volta < 2) { const c = lista.map(([m, M]) => Math.round((M - m) / 2)), d = c[0], e = seg ? c[1] : c[0]; let [x, y] = (d || e) && vale(d, e) ? [d, e] : [0, 0]; if (seg) { const nota = (d, e) => { let m = 28; for (const [p, q] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { let k = 0; while (k < m && vale(d + p * (k + 3), e + q * (k + 3))) k += 3; m = Math.min(m, k); } return m; }; let n = nota(x, y); for (let v = 0; v < 6 && n < 18; v++) { let me = null; for (const p of [-4, 0, 4]) for (const q of [-4, 0, 4]) if ((p || q) && vale(x + p, y + q)) { const k = nota(x + p, y + q); if (k > n) { n = k; me = [x + p, y + q]; } } if (!me) break; [x, y] = me; } } if (x || y) pl[i] = [a + x, b + y]; }
      else { const x = s.cx + (a - s.n) * s.vel / PASSOS; for (const [e, d] of lista) { const w = (e + d) * ms / 2 + ms; casas.push({ x, ms: Math.round(w * 2), p: 2 * (1 - fi(w / ERRO)) }); } }
      if (i % 4 === 0) yield 0.82 + 0.06 * (volta + i / pl.length);
    }
    if (volta < 2 && !roda(pl, Fis.nasce(F, 0), 1e9).fim) pl = guarda;
  }
  // pipa, boto, gêmeos e satélite: conta o vão livre por batida
  for (let k = 0; k < ref.length; k += 16) { const r = ref[k]; if (!r || !LIVRE[r.modo]) continue; let menor = 9; for (let c = Math.floor(r.cx); c < r.cx + r.vel; c++) { const y = (ref[Math.min(ref.length - 1, k + Math.round((c - r.cx) * 16 / r.vel))] || r).y; let ba = 0, ci = ALTO_; for (const i of F.cols[c] || []) { const o = objs[i], t = TIPOS[o.t]; if (o.x !== c || !(t.solido || t.grupo === 'perigo')) continue; if (o.y + 0.5 < y + 0.5) ba = Math.max(ba, o.y + 1); else ci = Math.min(ci, o.y); } menor = Math.min(menor, ci - ba); } casas.push({ x: r.cx, ms: 0, vao: menor, p: (r.modo === 'gemeos' || r.modo === 'satelite' ? 0.25 : 1) * 2 * (1 - fi(Math.max(0.1, (menor - 1) / 2) / 0.8)) }); }
  let soma = 0; for (const c of casas) soma += -Math.log(1 - Math.min(0.97, c.p)) + 0.004;
  soma /= Math.max(1, res.seg / 100); /* mapa grande tem paradas: vale a dureza de um trecho, não a soma de tudo */ res.casas = casas.length; res.ritmo = pl.length / res.seg; res.formas = new Set(modos).size; res.soma = soma; res.dif = Math.max(1, Math.min(10, Math.round(1.9 * Math.sqrt(soma) + 0.8 * res.ritmo + 0.4 * (res.formas - 1) - 0.9))); res.toques = pl.length;
  for (const c of casas.sort((a, b) => b.p - a.p)) { if (res.duros.length > 4 || c.p < 0.06) break; if (!res.duros.some((d) => Math.abs(d.x - c.x) < 6)) res.duros.push(c); }
  return res;
}
const RAIO = 'const ALTO_=9;' + raioX.toString();
const ALTO_ = 9;

// ---------- batuque: do ritmo batido nasce a fase ----------
const semFim = (l) => { const F = raiz.Fis.monta(l); F.fim = 1e6; return F; };
const semente = (v) => { let s = Math.floor(v.reduce((a, b) => a + b * 97, 7)) % 99991 + 1; const f = () => (s = (s * 16807) % 2147483647) / 2147483647; f.sem = () => s; return f; };
const C = (t, x, y, f) => ({ t, x, y, f: f || 0 });
const NATV = [[0, 0], [-0.25, -0.25], [0.25, 0.25], [-0.2, 0.2], [0.2, -0.2]]; // mãos adiantada, atrasada, comprida e curta
// pandeiro. Sem nível (ou nível 1) sai igual ao batuque de sempre; 0 é mais manso e 2 mais bravo
function nasce(pulos, nivel) {
  const Fis = raiz.Fis, manso = nivel === 0, bravo = nivel === 2;
  const q = []; for (const p of pulos) { let c = manso ? Math.round(p / 4) * 4 : Math.round(p / 2) * 2; if (q.length && c < q[q.length - 1] + 4) c = q[q.length - 1] + 4; if (c >= 4) q.push(c); }
  let sem = Math.floor(pulos.reduce((a, b) => a + b * 97, 7)) % 99991 + 1; const rnd = () => (sem = (sem * 16807) % 2147483647) / 2147483647; const b = T.bloco, ti = T.tijolo, objs = []; let alt = 0, antes = null; const P = (t, x, y) => ({ t, x, y, f: 0 });
  const col = (x, h) => Array.from({ length: h }, (_, y) => P(y === h - 1 ? b : ti, x, y));
  let s = Fis.nasce(semFim([]), 0); const estado = [];
  const vale = (lista, i) => { const F = semFim(lista), t = { ...estado[i] }, prox = q[i + 1] == null ? q[i] + 7 : q[i + 1]; while (!t.morto && t.cx < prox - 0.05) Fis.passo(F, t, t.cx >= q[i] && t.cx <= q[i] + 0.3); return !t.morto && t.chao ? t : null; };
  for (let i = 0; i < q.length; i++) {
    const t = q[i], gap = (q[i + 1] || t + 8) - t; if (i === 0) { const F = semFim([]); while (s.cx < t - 0.05) Fis.passo(F, s, false); } estado[i] = { ...s };
    const perigo = [[P(T.cacto, t + 1, 0)], [P(T.cacto, t + 1, 0), P(T.cacto, t + 2, 0)], [P(T.fogueira, t + 1, 0), P(T.cactinho, t + 2, 0)], [P(T.cactinho, t + 1, 0), P(T.cacto, t + 2, 0)]].sort(() => rnd() - 0.5);
    const sobe = (h) => { const l = []; for (let x = t + 2; x <= t + gap; x++) l.push(...col(x, h)); if (alt) l.push(P(T.cacto, t + 1, 0)); return l; }; const ponte = (h) => { const l = []; for (let x = t + 1; x <= t + gap; x++) { if (x > t + 1) l.push(P(T.tabua, x, h - 1)); if (h > 1) l.push(P(T.cacto, x, 0)); } return l; };
    if (manso) perigo.splice(0, 4, [P(T.cacto, t + 2, 0)], [P(T.cactinho, t + 1, 0), P(T.cactinho, t + 2, 0)], [P(T.cacto, t + 1, 0)]); if (bravo) perigo.unshift([P(T.cacto, t + 1, 0), P(T.cacto, t + 2, 0), P(T.roda, t + 2, 5)], [P(T.cactinho, t + 1, 0), P(T.cacto, t + 2, 0), P(T.roda, t + 1, 5)]);
    const op = []; if (gap <= 8 && rnd() < 0.55) { if (alt < 3) op.push([sobe(alt + 1), alt + 1]); if (alt) op.push([sobe(alt), alt]); op.push([ponte(2), 2]); if (rnd() < 0.5) op.reverse(); } if (alt) op.push([[P(T.cacto, t + 1, 0), P(T.cacto, t + 2, 0)], 0]); for (const p of perigo) op.push([p, 0]);
    if (rnd() < 0.4) op.push(op.shift()); let ok = null; for (const [l, h] of op) { const oc = new Set(objs.map((o) => o.x * 16 + o.y)), n = l.filter((o) => !oc.has(o.x * 16 + o.y)), r = vale(objs.concat(n), i); if (r) { ok = r; objs.push(...n); alt = h; break; } }
    if (!ok) { ok = vale(objs, i); alt = 0; } if (ok) s = ok; else { const F = semFim(objs); s = Fis.nasce(F, (q[i + 1] || t + 8) - 0.05); }
  }
  for (const k of [0.25, 0.55, 0.85]) { const t = q[Math.floor(q.length * k)]; const y = 3; if (!objs.some((o) => o.x === t + 2 && o.y >= y - 1)) { const e = P(T.estrela, t + 2, y); objs.push(e); } }
  const fim = garante(objs, q.map((x) => [x, x + 0.3])); Fases.enfeita(fim, q[q.length - 1] + 8, sem % 900 + 1); return fim;
}
// formas do Outro Mundo: o batuque é cortado em frases de 8 batidas e a costura de gera.js põe as peças em volta do caminho; se a frase não couber, tira toques até caber
function brotaFuturo(forma, ap, nivel) {
  const G = raiz.Gera, sem = Math.round(ap.reduce((a, b) => a + b[0] * 97, 7)), R = G.sorteio('batuque' + sem), L = G.Costura(), d = [1, 3, 5][nivel == null ? 1 : nivel], grade = nivel ? 2 : 4, min = nivel === 2 ? 3 : 4;
  if (!ap.length) return { objs: [], plano: [] };
  L.vaga(4); L.vaga(8, [C(PORTA[forma], 4, 4)]); const ate = ap[ap.length - 1][1]; let est = 0;
  while (L.x < ate && L.x < 11000) {
    const x = L.x; let l = [], ult = -9; for (const [a, b] of ap) { const c = Math.round((a - x) / grade) * grade; if (c < 0 || c > 27 || c < ult + (forma === 'gemeos' ? 1 : min)) continue; const dur = Math.max(3, Math.min(8, Math.round(b - a) || 3)); if (forma === 'gemeos' && c + dur > 29) continue; l.push([c, dur]); ult = forma === 'gemeos' ? c + dur + 2 : c; }
    if (!l.length && x > 12) l = [[8, 4]]; let ok = false; for (let t = 0; t < 40 && !ok && l.length; t++) { if (t && t % 8 === 0) { l.splice(Math.floor(l.length / 2), 1); if (!l.length) break; } const r = Array.from({ length: 32 }, (_, i) => (l.some((q) => q[0] === i) ? 'x' : '.')).join(''); ok = L.frase(G.escolhe(R, forma, d, 4, false, L.s, { r, ev: l, jeito: forma === 'prisma' ? null : t % 3 }), d, 130); }
    if (!ok && !L.vaga(32)) break; if (ok && est < 3 && L.x > ate * [0.15, 0.45, 0.7][est] && G.estrela(L, R, d, x)) est++;
  }
  const s = L.x; const fim = garante(L.F.objs.slice(), L.plano); Fases.enfeita(fim, s + 4, sem % 900 + 1); return { objs: fim, plano: L.plano };
}
// última garantia: joga o plano; onde cair, abre caminho e tenta de novo
function garante(objs, plano) { for (let v = 0; v < 80; v++) { const F = raiz.Fis.monta(objs), s = raiz.Fis.nasce(F, 0); let i = 0; while (!s.morto && !s.fim) { while (i < plano.length && s.cx > plano[i][1]) i++; raiz.Fis.passo(F, s, i < plano.length && s.cx >= plano[i][0]); } if (s.fim) return objs; const x = s.cx; objs = objs.filter((o) => portal(o.t) || deco(o.t) || o.x + 0.5 < x - 1.6 || o.x + 0.5 > x + 1.6); } return objs.filter((o) => portal(o.t) || deco(o.t)); }
// sapo, boi e peteca. ap: apertos [início, fim] em casas
function brota(forma, ap, nivel) {
  if (['prisma', 'gemeos', 'satelite', 'dobra'].includes(forma)) return brotaFuturo(forma, ap, nivel);
  const { passo, nasce, T_PULO } = raiz.Fis; void T_PULO; const rnd = semente(ap.map((a) => a[0])), grade = nivel === 0 && forma !== 'peteca' ? 4 : 2, objs = [C(PORTA[forma], 4, 4)], pl = []; let livre = 10;
  for (const [a, b] of ap) { let x = Math.round(a / grade) * grade; if (x < livre) { if (livre - a > grade * 0.75) continue; x = Math.ceil(livre / grade) * grade; } if (forma === 'sapo') { const L = Math.max(1, Math.min(3, Math.round(b - a))); pl.push([x, x + (L === 1 ? 0.5 : L)]); livre = x + L + [0, 3, 4, 5][L]; } else { pl.push([x, x + 0.3]); livre = x + (forma === 'boi' ? 4 : 2); } }
  if (!pl.length) return { objs: [], plano: [] };
  const anda = (F, t, iv, ate) => { while (!t.morto && t.cx < ate) passo(F, t, iv.some((q) => t.cx >= q[0] && t.cx < q[1])); return t; };
  if (forma === 'peteca') {
    const F = semFim(objs), voos = [0, -0.35, 0.35, -0.2, 0.2].map((d, k) => { const s = nasce(F, 0), v = [], iv = pl.map(([a, b], i) => { const e = k > 2 && i % 2 ? -d : d; return [a + e, b + e]; }), fim = pl[pl.length - 1][1] + 8; while (s.cx < fim) { passo(F, s, iv.some((q) => s.cx >= q[0] && s.cx < q[1])); v.push([s.cx, s.y]); } return v; });
    const passoC = [8, 8, 4][nivel], folga = [1.5, 1.05, 0.7][nivel]; for (let x = Math.ceil((pl[0][0] + 3) / 4) * 4 + 2; x < pl[pl.length - 1][0] + 4; x += passoC) { let a = 9, b = 0; for (const v of voos) for (const [c, y] of v) if (c > x - 0.95 && c < x + 1.95) { a = Math.min(a, y); b = Math.max(b, y + 1); } if (b - a > 6.4) continue; for (let y = 0; y < ALTO; y++) if (y + 1 <= a - folga || y >= b + folga) objs.push(C(T.bloco, x, y)); }
  } else {
    let s = nasce(semFim(objs), 0); const b = T.bloco, ti = T.tijolo;
    for (let i = 0; i < pl.length; i++) {
      const [a, z] = pl[i], prox = pl[i + 1] ? pl[i + 1][0] : z + 9, larg = pl.map((p) => p); s = anda(semFim(objs), s, larg, a - 0.6); if (s.morto) break; const L = z - a; let op;
      if (forma === 'boi') { const cerca = (h) => Array.from({ length: h }, (_, y) => C(T.cerca, a + 1, y)); op = nivel === 0 ? [cerca(1 + (rnd() < 0.5))] : [cerca(2), cerca(3), [C(T.cactinho, a + 1, 0)], [...cerca(2), C(T.roda, a + 1, 4)]].sort(() => rnd() - 0.5).concat([cerca(1)]); if (nivel === 2 && rnd() < 0.5) op.unshift([...cerca(3), C(T.cacto, a + 3, 0)], [...cerca(2), C(T.cactinho, a + 2, 0)]); }
      else { const r = Math.ceil(z), l = (...t) => t.map((q, k) => (q == null ? null : C(q, r + 1 + k, 0))).filter(Boolean), { cacto: ca, cactinho: ci, fogueira: fo } = T, muro = (h, n) => { const m = [C(ca, r + 1, 0)]; for (let c = 0; c < n; c++) for (let y = 0; y < h; y++) m.push(C(y === h - 1 ? b : ti, r + 2 + c, y)); return m; };
        op = L < 1 ? [l(ci), nivel ? l(fo) : l(ci)] : L < 3 ? (nivel ? [l(ca, ca), l(ca, fo), l(fo, ca), l(ci, ca), muro(1, 2)] : [l(null, ca), l(ca), l(ci, ci)]) : nivel ? [l(ca, ca, ca), l(ca, fo, ca), muro(2, 1), muro(2, 2), muro(1, 3)] : [l(ca, ca), l(ci, ca), muro(1, 1)]; op.sort(() => rnd() - 0.5); if (nivel === 2 && L >= 2) op.unshift([...l(ca, ca, L >= 3 ? ca : ci), C(T.roda, r + 2, L >= 3 ? 7 : 6)]); op.push(l(ca), l(ci)); }
      const tem = new Set(objs.map((o) => o.x * 16 + o.y)); for (const c of op) { const n = c.filter((o) => !tem.has(o.x * 16 + o.y)), F = semFim(objs.concat(n)); if (NATV.every(([d, e]) => { const t = anda(F, { ...s }, [[a + d, Math.max(a + d + 0.15, z + e)]], prox - 0.6); return !t.morto && t.chao; })) { objs.push(...n); break; } }
    }
  }
  const lugar = [0.25, 0.55, 0.85].map((k) => pl[Math.floor(pl.length * k)]), F = semFim(objs), v = nasce(F, 0), est = []; while (!v.morto && v.cx < pl[pl.length - 1][1] + 4) { passo(F, v, pl.some((q) => v.cx >= q[0] && v.cx < q[1])); if (v.n % 16 === 0) est.push([v.cx, v.y]); }
  for (const p of lugar) { const x = Math.floor(p[1] + (forma === 'boi' ? 2 : 2)), e = est.find((q) => q[0] >= x + 0.4), y = e ? Math.max(0, Math.min(8, Math.round(e[1] + (forma === 'boi' ? 0 : 0.6)))) : -1; if (e && !objs.some((o) => o.x === x && Math.abs(o.y - y) < 1) && !objs.some((o) => o.t === T.estrela && o.x === x)) objs.push(C(T.estrela, x, y)); }
  const fim = garante(objs, pl); Fases.enfeita(fim, pl[pl.length - 1][1] + 8, rnd.sem() % 900 + 1); return { objs: fim, plano: pl };
}
raiz.EdPuro = { leva, FRASES, FORMAS, PORTA, estado, passagem, carimba, raioX, RAIO, nasce, brota, garante };
})(typeof self !== 'undefined' ? self : this);
/*TELA*/
(function () {
'use strict';
if (typeof document === 'undefined') return;
const { TIPOS, T, ALTO, deco, portal, efeito } = Fis, { PAPEIS } = Arte, $ = (i) => document.getElementById(i), { S, painel, fecha, avisa, esc } = Jogo, P0 = EdPuro, { FRASES, FORMAS, leva } = P0;
const GRUPOS = [['frase', 'Frases'], ['chao', 'Chão'], ['perigo', 'Perigo'], ['ajuda', 'Pulos'], ['portal', 'Formas'], ['efeito', 'Efeitos'], ['enfeite', 'Enfeites']];
const FERR = [['por', 'Pôr', 'M12 5v14M5 12h14'], ['apagar', 'Tirar', 'M4 15l9-9 7 7-6 6H8zM9 10l7 7'], ['sel', 'Escolher', 'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4'], ['mao', 'Andar', 'M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4']];
const CURTO = { gVira: 'Avesso', gNormal: 'Chão', roda: 'Roda', nota: 'Nota', rodaAnda: 'Roda viva', notaAlta: 'Nota aguda', notaVira: 'Nota vira', mPerna: 'Perna', zPerto: 'Perto', zLonge: 'Longe', zNormal: 'Normal', cLimpo: 'Limpo', balao: 'Balão', bandeira: 'Bandeiras', cVagalume: 'Vaga-lume' };
const EXPL = { tabua: 'Dá para subir na tábua por baixo.', cacto: 'Toque de novo na peça para pendurar no teto.', roda: 'A roda é maior que uma casa: deixe espaço em volta.', zabumba: 'Pisou, voa alto. Cai cinco casas depois.', nota: 'O jogador toca na tela em cima dela e pula no ar.', estrela: 'Até três por fase, em lugares difíceis.', mPipa: 'Daqui para a frente: segurar sobe, soltar desce.', mPiao: 'Daqui para a frente: cada toque troca chão e teto.', mPeteca: 'Daqui para a frente: cada toque dá um impulso para cima.', mPandeiro: 'Volta a ser pandeiro.', gVira: 'O jogador passa a correr no teto.', gNormal: 'O jogador volta para o chão.', vLento: 'Três casas por batida.', vNormal: 'Quatro casas por batida.', vRapido: 'Cinco casas por batida.',
  cerca: 'O boi quebra com a cabeçada. Para as outras formas é uma parede.', pilao: 'Sobe três casas e desce, em duas batidas. Toque de novo para trocar o tempo.', rodaAnda: 'Sobe três casas e desce, em quatro batidas. Toque de novo para trocar o tempo.', balsa: 'Chão que sobe duas casas e desce. O jogador vai junto.', notaAlta: 'Tocou em cima dela, o pulo sai bem mais alto.', notaVira: 'Tocou em cima dela, o chão vira teto.', tamborim: 'Pisou, dá um pulinho sozinho.', mPerna: 'Segurar estica as pernas: o que está no chão passa por baixo.', mBoi: 'O boi não pula: cada toque é uma cabeçada que quebra cerca.', mSapo: 'Segurar enche, soltar salta. Quanto mais cheio, mais alto.', mBoto: 'Segurar mergulha. Soltou, salta para fora da água.', mPrisma: 'Cada toque troca a cor e pula. Só atravessa a luz da mesma cor.', mGemeos: 'Segurar separa os dois. Soltar junta no meio.', mSatelite: 'Dá voltas sozinho. Cada toque inverte o giro.', mDobra: 'Cada toque salta para o próximo dos três andares.', luzA: 'Só o prisma dourado passa. Arraste para cima e faça a parede inteira.', luzB: 'Só o prisma azul passa. Arraste para cima e faça a parede inteira.',
  zPerto: 'A câmera chega perto. Bom para uma parte calma.', zLonge: 'A câmera afasta e mostra mais caminho.', zNormal: 'A câmera volta ao normal.', cConfete: 'Cai confete daqui para a frente.', cChuva: 'Chove daqui para a frente.', cVagalume: 'Vaga-lumes daqui para a frente.', cLimpo: 'O tempo limpa daqui para a frente.' };
const NIVEIS = ['', 'fácil', 'médio', 'difícil'], DICA_BAT = { pandeiro: 'Cada toque vira um pulo com alguma coisa embaixo.', sapo: 'Segure e solte: segurou mais, o salto nasce maior.', boi: 'Cada toque vira uma cabeçada numa cerca.', peteca: 'Cada toque é uma palmada. Os vãos nascem por onde ela passou.', prisma: 'Cada toque vira uma parede de luz da cor certa.', gemeos: 'Segure e solte: o caminho abre e fecha com os dois.', satelite: 'Cada toque inverte o giro, e as peças nascem em volta.', dobra: 'Cada toque muda de andar, e os outros se fecham.' };
const svg = (d, cheio) => `<svg viewBox="0 0 24 24"><path d="${d}"${cheio ? ' fill="currentColor"' : ''}/></svg>`, I = { toca: 'M8 5.5v13l11-6.5z', para: 'M7 7h10v10H7z', tudo: 'M4 9V4h5M20 15v5h-5M4 4l6 6M20 20l-6-6', raio: 'M10 4a6 6 0 100 12 6 6 0 000-12zM14.5 14.5L20 20' };
let E = null, sujo = false, mapaDedo = false, tSalva = 0, area = null, som = null, guia = 0;
const chave = (o) => o.x * 32 + o.y + (deco(o.t) ? 16 : 0), deitado = matchMedia('(orientation:landscape) and (max-height:560px)'), num = (v) => String(v).replace('.', ',');

// ---------- o que falta na página ----------
if (!document.querySelector('link[href^="editor.css"]')) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'editor.css'; document.head.append(l); }
{ const d = (id, h) => { const e = document.createElement('div'); e.id = id; e.innerHTML = h || ''; return e; }, ed = $('editor');
  const t = d('edTempo', `<button id="edOuve"></button><button id="edRitmo" aria-pressed="false">Pôr no ritmo</button><button id="edRaio">${svg(I.raio)}Raio-X</button><button id="edTudo" aria-label="Ver mais da fase">${svg(I.tudo)}</button><span id="edSalvo" role="status">Salvo</span>`); $('mapa').after(t);
  const v = d('edVazio', '<b>A mesa está vazia</b><p>Comece por uma frase pronta ou ponha peça por peça.</p><div class="dupla"><button class="principal" data-v="f">Frases prontas</button><button data-v="g">Me ensina</button></div>'); v.hidden = true; const g = d('edGuia'); g.hidden = true; ed.append(v, g); $('edBaixo').append($('edSel')); }

function abre(m, trilha) {
  const f = Fis.le(m.codigo); if (!f) return avisa('Não consegui abrir esta fase.'); cala(); solta(); if (tSalva) salva(); E = { m, f, objs: f.objs, prova: m.passou ? f.objs : null, camX: 0, camY: 0, z: 1, ferr: 'por', grupo: 'chao', peca: T.bloco, sel: null, des: [], ref: [], trilha: null, toques: [], queda: null, quedas: [], rota: null, raio: null, postas: 0, ...(trilha || {}) };
  Jogo.vai('editor'); versiona(); refaz(); monta(); salvo(guardar() ? 'Salvo' : 'Não salvou'); Mus.aquece(f.musica); guia = 0; $('edGuia').hidden = true;
  if (!S.visto.guia && f.objs.filter((o) => !deco(o.t)).length < 2 && !m.veio) ensina(1); else if ((S.visto.mesa || 0) < 3 && $('edVazio').hidden) { dica(E.F.fim > 1200 ? 'Toque na faixa lá em cima para ir direto a qualquer parte do mapa.' : 'Escolha uma peça e toque na mesa. Com dois dedos você anda e aproxima.', 6); S.visto.mesa = (S.visto.mesa || 0) + 1; } else $('edDica').hidden = true;
}
let tD; function dica(t, s) { if (guia) return; $('edDica').textContent = t; $('edDica').hidden = false; clearTimeout(tD); tD = setTimeout(() => ($('edDica').hidden = true), (s || 3) * 1000); }
function refaz() { E.F = Arte.prepara(Fis.monta(E.objs)); E.em = new Map(E.objs.map((o) => [chave(o), o])); $('edVazio').hidden = !!guia || E.objs.some((o) => !deco(o.t)) || E.grupo === 'frase'; if (!$('edVazio').hidden) $('edDica').hidden = true; suja(); }
function suja() { if (!sujo) { sujo = true; requestAnimationFrame(desenha); } }
const salvo = (t) => { $('edSalvo').textContent = t; $('edSalvo').classList.toggle('mal', t === 'Não salvou'); };
// sem espaço no aparelho: solta as versões antigas das fases (a última de cada uma fica) e tenta de novo
function guardar() { if (Jogo.guarda() !== false) return true; let n = 0; for (const m of S.minhas) if (m.versoes && m.versoes.length > 1) { n += m.versoes.length - 1; m.versoes.length = 1; } if (!n || Jogo.guarda() === false) return false; avisa('Faltou espaço no aparelho. A fase foi salva, mas as versões antigas saíram.', 5); return true; }
// fase que veio de alguém: a primeira mudança acontece numa cópia, a original fica guardada como chegou
function naCopia() { const o = E.m; if (!o.veio || o.copia) return; const nome = (Fis.le(o.codigo) || {}).nome; if (E.f.nome === nome) E.f.nome = ('Cópia de ' + nome).slice(0, 30); E.m = Jogo.nova({ ...E.f, objs: E.objs }); E.m.veio = E.m.copia = 1; versiona(); avisa('Você está mexendo numa cópia. A fase que mandaram continua guardada.', 5); }
function salva() { clearTimeout(tSalva); tSalva = 0; if (!E) return; const c = Fis.escreve({ ...E.f, objs: E.objs }); if (c !== E.m.codigo) { naCopia(); E.m.codigo = Fis.escreve({ ...E.f, objs: E.objs }); } const ok = guardar(); salvo(ok ? 'Salvo' : 'Não salvou'); return ok; }
// as últimas cinco versões ficam junto da fase
function versiona() { const v = E.m.versoes || (E.m.versoes = []), c = E.m.codigo; if ((v[0] && v[0].c === c) || !E.objs.length) return; v.unshift({ q: Date.now(), c }); v.length = Math.min(5, v.length); }
function mudou() { naCopia(); E.m.passou = !!E.prova && E.objs === E.prova; E.m.melhor = E.m.passou ? 100 : 0; E.rota = E.raio = null; refaz(); botoes(); salvo('Salvando'); clearTimeout(tSalva); tSalva = setTimeout(() => { salva(); const v = E.m.versoes; if (!v || !v[0] || Date.now() - v[0].q > 240000) { versiona(); guardar(); } }, 500); }
// cada passo do Desfazer guarda as peças e também cenário, música e andamento
const foto = (objs, nome) => ({ objs: objs || E.objs, papel: E.f.papel, musica: E.f.musica, bpm: E.f.bpm, nome });
function volta(de, para) { const q = de.pop(); if (!q) return; solta(); para.push(foto(null, q.nome == null ? null : E.f.nome)); E.objs = q.objs; const som2 = q.musica !== E.f.musica, cor = q.papel !== E.f.papel; Object.assign(E.f, { papel: q.papel, musica: q.musica, bpm: q.bpm }); if (q.nome != null) E.f.nome = q.nome; if (som2) { cala(); Mus.aquece(q.musica); } E.sel = null; mudou(); if (cor) monta(); else barraSel(); }
function lembra(l, nome) { E.des.push(foto(l, nome)); if (E.des.length > 80) E.des.shift(); E.ref = []; }
const poeLista = (objs) => { lembra(); E.objs = objs; mudou(); };
function botoes() { $('eDes').disabled = !E.des.length; $('eRef').disabled = !E.ref.length; }
function festeja() { if (E.m.criou || E.m.veio || E.postas < 8) return; E.m.criou = 1; if (Jogo.emite) Jogo.emite('criou', { jeito: 'mesa' }); }

// ---------- ícones ----------
const guardaIco = new Map();
function ico(t, k, L) { const c = t + '_' + k + '_' + L; let v = guardaIco.get(c); if (v) return v; try { v = Arte.icone(t, k, L, 2); } catch (e) { v = Arte.tela(L * 2, L * 2); const g = v.getContext('2d'), d = TIPOS[t], s = L * 2, p = PAPEIS[d.cena == null ? k : d.cena] || PAPEIS[0]; g.fillStyle = Arte.CREME; g.beginPath(); g.arc(s / 2, s / 2, s * 0.48, 0, 7); g.fill(); g.fillStyle = d.cena == null ? PAPEIS[k].perto : p.papel; g.beginPath(); g.arc(s / 2, s / 2, s * 0.41, 0, 7); g.fill(); g.fillStyle = PAPEIS[0].tinta; g.font = `900 ${s * 0.42}px Londrina`; g.textAlign = 'center'; g.fillText(d.nome.slice(0, 2), s / 2, s * 0.65); } if (guardaIco.size > 500) guardaIco.clear(); guardaIco.set(c, v); return v; }
const copia = (c) => { const n = Arte.tela(c.width, c.height); n.getContext('2d').drawImage(c, 0, 0); return n; }; // o mesmo desenho não pode estar em dois lugares da página
const nomeDe = (t) => { const d = TIPOS[t]; return d.cena != null ? (PAPEIS[d.cena] || {}).nome : CURTO[d.id] || d.nome; };
const explica = (t) => { const d = TIPOS[t]; return d.cena != null ? 'Daqui para a frente a paisagem vira ' + nomeDe(t) + '.' : EXPL[d.id]; };
const existe = (d) => d.cena == null || d.cena < PAPEIS.length;
function retrato(l, n, w, h) { const c = Arte.tela(w * 2, h * 2), g = c.getContext('2d'), P = PAPEIS[E.f.papel], u = (w - 4) / n, topo = l.reduce((a, o) => Math.max(a, deco(o.t) ? 0 : o.y + (TIPOS[o.t].anda || [0])[0] + 1.4), 4), q = (h - 4) / topo; g.scale(2, 2); g.fillStyle = P.papel; g.fillRect(0, 0, w, h); g.fillStyle = P.escuro ? Arte.CREME : P.tinta; g.fillRect(0, h - 3, w, 3); const cla = P.escuro ? Arte.CREME : P.perto, per = P.escuro ? '#ff9c7d' : '#a3281a';
  for (const o of l) { const t = TIPOS[o.t], x = (w - n * u) / 2 + o.x * u, y = h - 3 - (o.y + 1) * q, cx = x + u / 2, cy = y + q / 2, a = Math.max(u * 0.62, 3.4); if (deco(o.t)) continue; if (t.solido) { g.fillStyle = cla; g.fillRect(x, y, u + 0.3, o.t === T.tabua || o.t === T.balsa ? q * 0.4 : q + 0.3); } else if (t.grupo === 'perigo') { g.fillStyle = per; g.beginPath(); if (o.t === T.roda || o.t === T.rodaAnda) g.arc(cx, cy, a * 1.25, 0, 7); else if (o.t === T.cerca || o.t === T.pilao) g.rect(cx - a * 0.7, y, a * 1.4, q); else { const s = o.t === T.cactinho ? 0.55 : 1, p = o.f ? y : y + q, b = o.f ? y + q * s : y + q * (1 - s); g.moveTo(cx - a, p); g.lineTo(cx, b); g.lineTo(cx + a, p); } g.fill(); } else { g.fillStyle = '#c9811f'; g.beginPath(); g.arc(cx, cy, a, 0, 7); g.fill(); } } return c; }

// ---------- painel de baixo ----------
function monta() {
  $('edFerr').innerHTML = FERR.map(([k, n, d]) => `<button data-f="${k}" aria-pressed="${E.ferr === k}" aria-label="${n}">${svg(d)}<span>${n}</span></button>`).join('');
  $('edAbas').innerHTML = GRUPOS.map(([k, n]) => `<button role="tab" data-g="${k}" aria-selected="${E.grupo === k}">${n}</button>`).join('');
  const lista = E.grupo === 'frase' ? frases() : TIPOS.map((t, i) => [t, i]).filter(([t]) => t.grupo === E.grupo && existe(t)).map(([t, i]) => { const b = document.createElement('button'); b.dataset.p = t.id; b.append(copia(ico(i, E.f.papel, 44)), nomeDe(i)); b.setAttribute('aria-pressed', E.peca === i && E.ferr === 'por'); b.onclick = () => pega(i); return b; });
  $('edPecas').className = E.grupo; $('edPecas').replaceChildren(...lista);
  for (const b of $('edFerr').children) b.onclick = () => { E.ferr = b.dataset.f; if (E.ferr !== 'sel') E.sel = null; $('edDica').hidden = true; monta(); suja(); };
  for (const b of $('edAbas').children) b.onclick = () => { E.grupo = b.dataset.g; E.ferr = 'por'; E.sel = null; if (E.grupo !== 'frase') { E.peca = TIPOS.findIndex((t) => t.grupo === E.grupo); $('edDica').hidden = true; } else dica('Toque numa frase: ela entra na bandeira verde, já na batida.', 4); $('edPecas').scrollLeft = $('edPecas').scrollTop = 0; monta(); refaz(); const a = $('edAbas').querySelector('[aria-selected=true]'); a.scrollIntoView({ block: 'nearest', inline: 'center' }); };
  barraSel(); botoes(); tempo(); if (guia === 1) { const a = GUIA[1][1](); if (a) a.classList.add('edAlvo'); }
}
function pega(i) { E.peca = i; E.ferr = 'por'; E.sel = null; const t = TIPOS[i], e = explica(i); for (const b of $('edPecas').children) b.setAttribute('aria-pressed', b.dataset.p === t.id); for (const b of $('edFerr').children) b.setAttribute('aria-pressed', b.dataset.f === 'por'); if (e && !(S.visto['p' + i] > 1)) { dica(e, 4); S.visto['p' + i] = (S.visto['p' + i] || 0) + 1; } barraSel(); suja(); avanca(1, i === T.cacto); }
function cartao(fr) { const b = document.createElement('button'); b.dataset.fr = FRASES.indexOf(fr); b.append(retrato(fr.objs, fr.n, 132, 44)); const n = document.createElement('b'), s = document.createElement('small'); n.textContent = fr.nome; s.textContent = FORMAS[fr.forma] + ', ' + NIVEIS[fr.nivel]; b.append(n, s); return b; }
const formaNa = (x) => { const e = P0.estado(E.objs, x); return e.modo === 'pandeiro' && e.g < 0 ? 'avesso' : e.modo; };
function frases() {
  const todas = document.createElement('button'); todas.className = 'todas'; todas.innerHTML = svg('M4 6h7v5H4zM13 6h7v5h-7zM4 14h7v5H4zM13 14h7v5h-7z') + 'Ver todas'; todas.onclick = vitrine; const l = [todas];
  if (window.Gera && Gera.Costura) { const s = document.createElement('button'); s.className = 'todas'; s.dataset.a = 'surpresa'; s.innerHTML = svg('M6 8a6 6 0 0111-2M18 3v4h-4M18 16a6 6 0 01-11 2M6 21v-4h4') + 'Inventar uma'; s.onclick = surpresa; l.push(s); }
  if (window.Gera && Gera.fase) { const c = document.createElement('button'); c.className = 'todas'; c.dataset.a = 'crescer'; c.innerHTML = svg('M3 12h15M13 6l6 6-6 6') + 'Crescer o mapa'; c.onclick = crescer; l.push(c); }
  return l.concat(FRASES.map((fr) => { const b = cartao(fr); b.onclick = () => poeFrase(fr); return b; }));
}
function vitrine() { painel('<h2 id="pT">Frases prontas</h2><p>Cada uma já foi jogada pelo robô. Ela entra na bandeira verde.</p>' + Object.entries(FORMAS).filter(([k]) => FRASES.some((f) => f.forma === k)).map(([k, n]) => `<h3>${n}</h3><div class="edVit" data-k="${k}"></div>`).join(''), {}); for (const d of $('painel').querySelectorAll('.edVit')) d.append(...FRASES.filter((f) => f.forma === d.dataset.k).map((fr) => { const b = cartao(fr); b.onclick = () => { fecha(true); poeFrase(fr); }; return b; })); }
function poeFrase(fr) {
  const x = naBatida(), so = E.objs.filter((o) => !deco(o.t)), base = !E.postas && so.length === 1 && so[0].t === T.cacto && so[0].x === 9 ? E.objs.filter((o) => o !== so[0]) : E.objs, r = P0.carimba(base, fr, x); // o mandacaru de exemplo da fase nova dá lugar à primeira frase
  if (r.fim > Fis.LARGO) return avisa('A fase chegou ao tamanho máximo.'); if (r.objs.length > Fis.MAX) return avisa('A fase chegou ao limite de peças.');
  E.postas += 8; poeLista(r.objs); Mus.liga(); Mus.efeito('pele', 0, 0.6); desliza(r.fim - 1.5); dica(r.empurrou ? 'Entrou! O que vinha depois foi para a frente.' : 'Entrou! A próxima frase vai logo depois.', 3);
}
let ultD = 2; function surpresa() { // o gerador costura e confere uma frase nova na forma que está valendo
  const forma = formaNa(naBatida()), inv = forma === 'avesso', modo = inv ? 'pandeiro' : forma; ultD = ultD % 6 + 1; try { const R = Gera.sorteio('mesa' + Math.random()), L = Gera.Costura(), x = L.x; void x; const entra = P0.passagem({ modo: 'pandeiro', g: 1, vel: 4 }, forma, 2); if (!L.vaga(8, entra, modo === 'pipa' || modo === 'peteca')) throw 0;
    for (let i = 0; i < 30; i++) { let fr = Gera.escolhe(R, modo, ultD, 4, inv); if (!fr) continue; if (inv) fr = Gera.avesso(fr); const n = L.F.objs.length, a = L.x; if (L.frase(fr, ultD, E.f.bpm)) return poeFrase({ nome: 'Inventada', forma, nivel: 2, n: L.x - a, objs: L.F.objs.slice(n).map((o) => ({ ...o, x: o.x - a })) }); } } catch (e) { /* sem gerador para esta forma */ }
  const l = FRASES.filter((f) => f.forma === forma); poeFrase(l[Math.floor(Math.random() * l.length)]);
}

// ---------- crescer o mapa: um trecho novo, já conferido, entra no fim ----------
function emenda(objs, f) { // volta ao pandeiro no chão e na velocidade normal, e começa numa batida inteira, para as peças que andam ficarem no compasso
  const fimX = objs.reduce((a, o) => (deco(o.t) && !efeito(o.t) ? a : Math.max(a, o.x)), 3), id = (n) => TIPOS.findIndex((t) => t.id === n); if (fimX < 5) return { objs: f.objs, x: 0 };
  let bom = null; for (let d = 2; d < 9; d++) { const b = fimX + d, base = objs.concat([{ t: id('vNormal'), x: b, y: 6, f: 0 }]), F = Fis.monta(base), n = Math.ceil((Fis.batidaDe(F, b + 3) + 2) / 8) * 8, x = Fis.xDaBatida(F, n), erro = Math.abs(x - Math.round(x)); if (!bom || erro < bom.erro - 1e-6) bom = { b, x: Math.round(x), erro }; if (erro < 1e-6) break; }
  const lim = objs.filter((o) => !(deco(o.t) && o.x > fimX + 1)), porta = [['vNormal', 0], ['gNormal', 1], ['mPandeiro', 2]].map(([n, d]) => ({ t: id(n), x: bom.b + d, y: n === 'mPandeiro' ? 4 : 6, f: 0 }));
  return { objs: lim.concat(porta, f.objs.map((o) => ({ ...o, x: o.x + bom.x }))), x: bom.x };
}
function crescer() {
  Jogo.tamanho('Crescer o mapa', 'Um trecho novo entra no fim da sua fase, no ritmo da música e já conferido pelo robô. Pode repetir quantas vezes quiser, até 15 minutos.', [1, 2, 5], [['Crescer', (min, [, de, ate]) => {
    let r = null; for (let i = 0; i < 8 && !r; i++) { const f = Gera.fase('cresce' + Date.now() + i, de, Math.round(min * E.f.bpm), { sobe: ate, futuro: E.f.papel > 15 }); if (!f) continue; const q = emenda(E.objs, f); if (q.objs.some((o) => o.x > Fis.LARGO) || q.objs.length > Fis.MAX) return avisa('O mapa chegou ao tamanho máximo, cerca de 15 minutos.'); const F = Fis.monta(q.objs); if (!Gera.segue(F, f.plano.map(([a, b]) => [a + q.x, b + q.x]), Fis.nasce(F, q.x)).fim) continue; r = q; }
    if (!r) return avisa('Não consegui agora. Tente de novo.'); fecha(true); E.postas += 8; const antes = Math.max(0, r.x - 6); poeLista(r.objs); Mus.efeito('pele', 0, 0.6); desl = null; E.camX = antes; suja(); const seg = Math.round(Fis.batidaDe(E.F, E.F.fim) * 60 / E.f.bpm); dica(`O mapa cresceu! Agora ele tem ${seg < 90 ? seg + ' segundos' : Math.floor(seg / 60) + ' min e ' + seg % 60 + ' s'}.`, 4);
  }]]);
}

// ---------- escolher um pedaço ----------
const SEL = [['rep', 'Repetir'], ['cop', 'Copiar'], ['t', 'Tirar'], ['v', 'Virar'], ['h', 'Espelhar'], ['tr', 'Trocar'], ['e', svg('M19 12H5M11 6l-6 6 6 6'), 'Mover para a esquerda'], ['d', svg('M5 12h14M13 6l6 6-6 6'), 'Mover para a direita'], ['c', svg('M12 19V5M6 11l6-6 6 6'), 'Mover para cima'], ['b', svg('M12 5v14M6 13l6 6 6-6'), 'Mover para baixo'], ['col', 'Colar']], SEM = [['fim', 'Da bandeira até o fim'], ['tr', 'Trocar peças'], ['col', 'Colar']];
function barraSel() { // sem nada escolhido só aparece o que dá para usar
  const b = $('edSel'), on = E.ferr === 'sel'; b.hidden = !on; $('edAbas').hidden = $('edPecas').hidden = on; if (!on) return; const tem = !!(E.sel && E.sel.pronto); b.classList.toggle('sem', !tem);
  b.innerHTML = (tem ? '' : '<p>Arraste o dedo na mesa, em volta do trecho que quer mudar.</p>') + (tem ? SEL : SEM).filter(([k]) => k !== 'col' || area).map(([k, n, l]) => `<button data-a="${k}"${l ? ` aria-label="${l}"` : ''}>${n}</button>`).join('');
  const A = { rep: repete, cop: copiar, col: colar, e: () => move(-1, 0), d: () => move(1, 0), c: () => move(0, 1), b: () => move(0, -1), v: () => gira('v'), h: () => gira('h'), tr: troca, t: () => { const d = dentro(); poeLista(E.objs.filter((o) => !d.has(o))); E.sel = null; barraSel(); }, fim: () => { const x0 = bandeira(), xs = E.objs.filter((o) => o.x >= x0).map((o) => o.x); if (!xs.length) return dica('Não tem peça da bandeira em diante.', 2.5); E.sel = { x0, x1: xs.reduce((a, c) => Math.max(a, c), 0), y0: 0, y1: ALTO - 1, pronto: true }; barraSel(); suja(); dica(xs.length + ' peças escolhidas, da bandeira até o fim.', 2.5); } };
  for (const x of b.querySelectorAll('button')) x.onclick = () => A[x.dataset.a]();
}
const dentro = () => { const s = E.sel; return new Set(E.objs.filter((o) => o.x >= s.x0 && o.x <= s.x1 && o.y >= s.y0 && o.y <= s.y1)); };
function junta(base, novos) { // os novos tomam o lugar do que estiver na mesma casa
  const k = new Set(novos.map(chave)), px = new Set(novos.filter((o) => portal(o.t)).map((o) => o.x)); let e = 0; const r = base.filter((o) => !k.has(chave(o)) && !(portal(o.t) && px.has(o.x))).concat(novos).filter((o) => o.t !== T.estrela || ++e <= 3);
  if (r.length > Fis.MAX) { avisa('A fase chegou ao limite de peças.'); return null; } return r; }
// leva o pedaço s, tirado de base, dx e dy casas; para na beirada
function desloca(base, s, dx, dy) { const d = base.filter((o) => o.x >= s.x0 && o.x <= s.x1 && o.y >= s.y0 && o.y <= s.y1); if (!d.length) return null; const min = d.reduce((m, o) => (deco(o.t) ? m : Math.min(m, o.x - 4)), s.x0), D = new Set(d); dx = Math.max(-Math.max(0, Math.min(s.x0, min)), Math.min(Fis.LARGO - s.x1, dx)); dy = Math.max(-s.y0, Math.min(ALTO - 1 - s.y1, dy)); const objs = dx || dy ? junta(base.filter((o) => !D.has(o)), d.map((o) => ({ ...o, x: o.x + dx, y: o.y + dy }))) : base; return objs && { objs, sel: { x0: s.x0 + dx, x1: s.x1 + dx, y0: s.y0 + dy, y1: s.y1 + dy, pronto: true } }; }
function move(dx, dy) { const r = desloca(E.objs, E.sel, dx, dy); if (!r || r.objs === E.objs) return; E.sel = r.sel; poeLista(r.objs); }
function gira(eixo) { const s = E.sel, d = dentro(); if (d.size) poeLista(E.objs.filter((o) => !d.has(o)).concat([...d].map((o) => (eixo === 'h' ? { ...o, x: s.x0 + s.x1 - o.x } : { ...o, y: s.y0 + s.y1 - o.y, f: TIPOS[o.t].vira && !TIPOS[o.t].anda ? 1 - o.f : o.f })).filter((o) => deco(o.t) || o.x > 3))); }
const mostra = (x0, x1) => { const m = medida(), w = (m.W - m.ox) / m.u; if (x1 > E.camX + w - 1 || x0 < E.camX) E.camX = Math.max(0, Math.min(x0 - 1, x1 - w + 3)); if (x0 < E.camX) E.camX = Math.max(0, x0 - 1.5); suja(); };
function repete() { const s = E.sel, d = dentro(); if (!d.size) return; const w = Math.ceil((s.x1 - s.x0 + 1) / 4) * 4; if (s.x1 + w > Fis.LARGO) return avisa('A fase chegou ao tamanho máximo.'); const r = junta(E.objs, [...d].map((o) => leva(o, w))); if (!r) return; poeLista(r); s.x0 += w; s.x1 += w; mostra(s.x0, s.x1); }
function copiar() { const s = E.sel, d = [...dentro()]; if (!d.length) return; const b = Math.floor(s.x0 / 4) * 4; area = { objs: d.map((o) => leva(o, -b)), x0: s.x0 - b, x1: s.x1 - b, y0: s.y0, y1: s.y1 }; barraSel(); dica('Copiado. Leve a bandeira ao lugar e toque em Colar. Vale em outra fase também.', 4); }
function colar() { if (!area) return; const x = Math.max(4, naBatida()); if (x + area.x1 > Fis.LARGO) return avisa('A fase chegou ao tamanho máximo.'); const l = area.objs.map((o) => leva(o, x)); if (l.every((o) => { const q = E.em.get(chave(o)); return q && q.t === o.t && q.f === o.f; })) return dica('Aqui já está igual. Leve a bandeira verde para outro lugar e cole lá.', 4); const r = junta(E.objs, l); if (!r) return; E.postas += area.objs.length; poeLista(r); E.ferr = 'sel'; E.sel = { x0: x + area.x0, x1: x + area.x1, y0: area.y0, y1: area.y1, pronto: true }; barraSel(); mostra(E.sel.x0, E.sel.x1); }
function troca() { // troca todas as peças de um tipo, na fase inteira ou só no pedaço escolhido
  const onde = E.sel && E.sel.pronto ? [...dentro()] : E.objs, conta = new Map(); for (const o of onde) conta.set(o.t, (conta.get(o.t) || 0) + 1); if (!conta.size) return dica('Não tem peça para trocar.', 2); const so = E.sel ? 'no pedaço escolhido' : 'na fase inteira', bot = (t, n) => `<button data-a="${t}"><span data-i="${t}"></span>${nomeDe(t)}${n ? ' ' + n : ''}</button>`, pinta = () => { for (const s of $('painel').querySelectorAll('[data-i]')) s.replaceWith(copia(ico(+s.dataset.i, E.f.papel, 44))); };
  painel(`<h2 id="pT">Trocar qual peça?</h2><p>Vale ${so}.</p><div class="grade">${[...conta].sort((a, b) => b[1] - a[1]).map(([t, n]) => bot(t, n)).join('')}</div>`, Object.fromEntries([...conta].map(([t, n]) => [t, () => { const g = TIPOS[t].grupo, para = TIPOS.map((d, i) => [d, i]).filter(([d, i]) => i !== t && i !== T.estrela && existe(d) && (g === 'portal' || g === 'efeito' || g === 'enfeite' ? d.grupo === g : ['chao', 'perigo', 'ajuda'].includes(d.grupo))).map((x) => x[1]);
    painel(`<h2 id="pT">Trocar ${n} por qual?</h2><p>${nomeDe(t)}, ${so}.</p><div class="grade">${para.map((i) => bot(i)).join('')}</div>`, Object.fromEntries(para.map((i) => [i, () => { fecha(true); const d = new Set(onde); poeLista(E.objs.map((o) => (o.t === t && d.has(o) ? { ...o, t: i, f: TIPOS[i].vira ? o.f : 0 } : o))); dica(n === 1 ? 'Troquei uma peça.' : `Troquei ${n} peças.`, 2.5); }]))); pinta(); }]))); pinta();
}

// ---------- mesa ----------
const pe = () => parseFloat(getComputedStyle($('edBaixo')).getPropertyValue('padding-bottom')) || 0;
function medida() { const r = $('mesa').getBoundingClientRect(), d = deitado.matches, cima = (d ? $('mapa') : $('edTempo')).getBoundingClientRect().bottom - r.top, baixo = r.height - (d ? pe() : $('edBaixo').offsetHeight), h = baixo - cima, u = Math.max(16, Math.min(38, h / 9.8)) * E.z, sobra = h - u * 9.8; return { W: r.width, H: r.height, u, ox: 14, chaoY: baixo - u * 0.55 - Math.max(0, sobra) * 0.4, cima, baixo, camMax: Math.max(0, -sobra / u) }; }
let desl = null; const camAlvo = () => (desl ? desl.para : E.camX), bandeira = () => (camAlvo() < 1 ? 0 : Math.round(camAlvo() + 1.5));
const naBatida = () => Math.max(8, Math.round(Fis.xDaBatida(E.F, Math.round(Fis.batidaDe(E.F, bandeira())))));
function desliza(para) { const a = { de: E.camX, para, t: performance.now(), d: Math.min(1100, 500 + Math.abs(para - E.camX) * 14) }; desl = a; (function f() { if (desl !== a || !E) return; const k = Math.min(1, (performance.now() - a.t) / a.d); E.camX = a.de + (a.para - a.de) * (1 - Math.pow(1 - k, 3)); if (k === 1) desl = null; suja(); if (k < 1) requestAnimationFrame(f); })(); }
const compasso = (x) => Math.floor(Fis.batidaDe(E.F, x) / 4) + 1;
function desenha() {
  sujo = false; if (!E || Jogo.cena !== 'editor') return; const { g, W, H, dpr } = Jogo.ajusta($('mesa')), m = medida(), k = E.f.papel, P = PAPEIS[k] || PAPEIS[0], VERDE = '#2f7a78'; E.camY = Math.max(0, Math.min(m.camMax, E.camY)); E.camX = Math.max(0, Math.min(Math.max(E.F.fim + 12, 40), E.camX));
  const v = { W, H, u: m.u, dpr, ox: m.ox, chaoY: m.chaoY, camX: E.camX, camY: E.camY, k, bat: som && som.b != null ? Math.max(0, som.b) : null, editor: true }, a = Math.floor(E.camX) - 1, b = Math.ceil(E.camX + W / m.u) + 1, vejo = (x, n) => x > a - (n || 4) && x < b + (n || 4);
  v.antes = (X, Y) => {
    const t = Y(ALTO), c = Y(0); g.fillStyle = P.escuro ? 'rgba(255,244,220,.13)' : 'rgba(38,22,19,.13)'; if (m.u > 15) { for (let x = a; x < b; x++) g.fillRect(Math.round(X(x)), t, 1, c - t); for (let y = 0; y <= ALTO; y++) g.fillRect(0, Math.round(Y(y)), W, 1); }
    if (E.raio) for (const d of E.raio.duros) if (vejo(d.x)) { g.fillStyle = 'rgba(216,69,44,.3)'; g.fillRect(X(d.x - 0.5), t, m.u * 3.5, c - t); }
    const b0 = Math.max(0, Math.floor(Fis.batidaDe(E.F, Math.max(0, a)))); g.textAlign = 'left'; g.font = '900 17px Londrina'; for (let n = b0; ; n++) { const x = Fis.xDaBatida(E.F, n); if (x > b) break; const forte = n % 4 === 0; g.fillStyle = P.escuro ? Arte.CREME : P.tinta; g.globalAlpha = forte ? 0.75 : 0.35; g.fillRect(Math.round(X(x)) - 1, t - (forte ? 16 : 0), forte ? 3 : 2, c - t + (forte ? 16 : 0)); if (forte) { g.globalAlpha = 0.9; g.fillText(n / 4 + 1, X(x) + 6, t - 4); } g.globalAlpha = 1; }
  };
  const { X, Y } = Arte.mundo(g, E.F, v);
  for (const o of E.objs) { if (!vejo(o.x)) continue; const d = TIPOS[o.t];
    if (d.anda) { const x = X(o.x + 0.5), y0 = Y(o.y + 0.5), y1 = Y(o.y + d.anda[0] + 0.5), L = m.u * 0.86; g.strokeStyle = Arte.CREME; g.lineWidth = 5; g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1); g.stroke(); g.strokeStyle = P.tinta; g.lineWidth = 2; g.setLineDash([5, 5]); g.stroke(); g.setLineDash([]); if (v.bat == null) { g.globalAlpha = 0.45; g.drawImage(ico(o.t, k, 44), x - L / 2, (o.f ? y0 : y1) - L / 2, L, L); g.globalAlpha = 1; } }
    if (efeito(o.t)) { const x = X(o.x + 0.5), y = Y(o.y + 0.5), L = Math.max(24, m.u * 0.95); g.strokeStyle = P.escuro ? Arte.CREME : P.tinta; g.globalAlpha = 0.6; g.lineWidth = 2; g.setLineDash([3, 7]); g.beginPath(); g.moveTo(X(o.x), Y(ALTO)); g.lineTo(X(o.x), Y(0)); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; g.drawImage(ico(o.t, k, 44), x - L / 2, y - L / 2, L, L); } }
  const linha = (p, cor, passo) => { if (!p || p.length < 4) return; for (const [c, w] of [[P.tinta, 7], [cor, 3.5]]) { g.strokeStyle = c; g.lineWidth = w; g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i < p.length; i += passo) { if (p[i] < a - 2) continue; const x = X(p[i]), y = Y(p[i + 1] + 0.5); g.lineTo(x, y); if (p[i] > b + 2) break; } g.stroke(); } };
  linha(E.rota, '#8fd0a8', 2); linha(E.trilha, '#f0b93e', 2);
  for (const [x, y] of E.toques) if (vejo(x)) { g.fillStyle = P.tinta; g.beginPath(); g.arc(X(x), Y(y + 0.5), 8, 0, 7); g.fill(); g.fillStyle = Arte.CREME; g.beginPath(); g.arc(X(x), Y(y + 0.5), 5, 0, 7); g.fill(); }
  const xis = (q, r, w) => { const x = X(q[0]), y = Y(q[1] + 0.5); for (const [c, l] of [[Arte.CREME, w * 2], ['#c8402b', w]]) { g.strokeStyle = c; g.lineWidth = l; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - r, y - r); g.lineTo(x + r, y + r); g.moveTo(x + r, y - r); g.lineTo(x - r, y + r); g.stroke(); } };
  for (const q of E.quedas) if (vejo(q[0])) xis(q, 5, 2.5); if (E.queda && vejo(E.queda[0])) xis(E.queda, 10, 5);
  if (!som) { const x = X(bandeira()); g.fillStyle = VERDE; g.strokeStyle = Arte.CREME; g.lineWidth = 2; g.beginPath(); g.moveTo(x, Y(0)); g.lineTo(x, Y(0) - m.u * 1.5); g.lineTo(x + m.u * 0.9, Y(0) - m.u * 1.15); g.lineTo(x + 3, Y(0) - m.u * 0.8); g.lineTo(x + 3, Y(0)); g.closePath(); g.stroke(); g.fill(); }
  else if (som.x != null) { const x = X(som.x), f = Math.max(0, 1 - (performance.now() - (som.pos || 0)) / 350); g.fillStyle = Arte.CREME; g.fillRect(x - 4, Y(ALTO) - 14, 8, Y(0) - Y(ALTO) + 14); g.fillStyle = '#c8402b'; g.fillRect(x - 2, Y(ALTO) - 14, 4, Y(0) - Y(ALTO) + 14); if (f) { g.strokeStyle = '#f0b93e'; g.lineWidth = 6 * f; g.beginPath(); g.arc(X(som.px + 0.5), Y(som.py + 0.5), m.u * (1.7 - f), 0, 7); g.stroke(); } }
  if (E.sel) { const s = E.sel, x = X(s.x0), y = Y(s.y1 + 1), w = (s.x1 - s.x0 + 1) * m.u, h = (s.y1 - s.y0 + 1) * m.u; g.fillStyle = 'rgba(240,185,62,.25)'; g.fillRect(x, y, w, h); g.strokeStyle = P.tinta; g.lineWidth = 5; g.strokeRect(x, y, w, h); g.strokeStyle = '#f0b93e'; g.lineWidth = 2.5; g.strokeRect(x, y, w, h); }
  const quadro = (x, y, cor) => { g.strokeStyle = P.tinta; g.lineWidth = 6; g.strokeRect(X(x), Y(y + 1), m.u, m.u); g.strokeStyle = cor; g.lineWidth = 3; g.strokeRect(X(x), Y(y + 1), m.u, m.u); };
  if (guia === 2) quadro(13, 0, '#ffd866');
  if (gesto && gesto.tipo === 'risco' && gesto.y >= 0 && gesto.y < ALTO) { g.fillStyle = 'rgba(255,216,102,.22)'; g.fillRect(X(gesto.x), Y(ALTO), m.u, Y(0) - Y(ALTO)); g.fillRect(0, Y(gesto.y + 1), W, m.u); quadro(gesto.x, gesto.y, E.ferr === 'apagar' ? '#ff9c7d' : '#ffd866'); if (gesto.lupa) lupa(g, W, m, dpr); }
  desenhaMapa(m);
}
// lente: mostra em cima do dedo o que está embaixo dele
function lupa(g, W, m, dpr) { const R = 58, z = 1.7, fx = gesto.fx, fy = gesto.fy, x = Math.max(R + 6, Math.min(W - R - 6, fx)), y = Math.max(m.cima + R + 6, fy - R - 52), xx = y > fy - R - 24 ? (fx > W / 2 ? fx - R - 60 : fx + R + 60) : x, r = R / z, c = $('mesa'); g.save(); g.beginPath(); g.arc(xx, y, R, 0, 7); g.clip(); g.drawImage(c, (fx - r) * dpr, (fy - r) * dpr, r * 2 * dpr, r * 2 * dpr, xx - R, y - R, R * 2, R * 2); g.restore(); for (const [q, w] of [[PAPEIS[0].tinta, 7], [Arte.CREME, 3]]) { g.strokeStyle = q; g.lineWidth = w; g.beginPath(); g.arc(xx, y, R, 0, 7); g.stroke(); } }
const escala = (W) => W / Math.max(120, E.F.fim + 24);
// o desenho do mapa só é refeito quando a fase muda; andar por ele é só mover a moldura
let mapaPronto = null, mapaDe = [];
function desenhaMapa(m) { const { g, W, H, dpr } = Jogo.ajusta($('mapa')), e = escala(W), P = PAPEIS[E.f.papel] || PAPEIS[0], q = [E.objs, E.f.papel, E.f.bpm, E.raio, W, H, dpr, E.quedas.length, E.queda];
  if (!mapaPronto || q.some((x, i) => x !== mapaDe[i])) { mapaDe = q; if (!mapaPronto) mapaPronto = document.createElement('canvas'); mapaPronto.width = W * dpr; mapaPronto.height = H * dpr; const c = mapaPronto.getContext('2d'); c.scale(dpr, dpr); pecasDoMapa(c, W, H, P, e); }
  g.drawImage(mapaPronto, 0, 0, W, H); if (som && som.x != null) { g.fillStyle = '#c8402b'; g.fillRect(som.x * e - 1.5, 0, 3, H); }
  const w = Math.max(14, (m.W / m.u) * e), a = Math.min(W - w - 3, E.camX * e); g.strokeStyle = Arte.CREME; g.lineWidth = 6; g.strokeRect(a + 2, 2, w, H - 5); g.strokeStyle = P.tinta; g.lineWidth = 2.5; g.strokeRect(a + 2, 2, w, H - 5); }
function pecasDoMapa(g, W, H, P, e) { const h = (H - 6) / ALTO; g.fillStyle = P.papel; g.fillRect(0, 0, W, H); const longe = e < 0.25;
  if (longe) { for (const [x, k] of E.F.cenas) { g.fillStyle = (PAPEIS[k] || P).papel; g.fillRect(x * e, 0, W, H); } g.globalAlpha = 0.5; } // mapa comprido: faixas com a cor de cada paisagem
  if (E.raio) for (const d of E.raio.duros) { g.fillStyle = 'rgba(216,69,44,.45)'; g.fillRect(d.x * e - 3, 0, 8, H); }
  for (const o of E.objs) { if (efeito(o.t)) { g.fillStyle = '#2f7a78'; g.fillRect(o.x * e, 0, 2, 7); } if (deco(o.t)) continue; if (portal(o.t)) { if (longe) continue; g.fillStyle = P.escuro ? '#f0b93e' : '#8a4a1c'; g.fillRect(o.x * e, 0, Math.max(2, e), H); continue; } const t = TIPOS[o.t]; g.fillStyle = t.solido ? (P.escuro ? Arte.CREME : P.perto) : t.grupo === 'perigo' ? (P.escuro ? '#f0957a' : P.tinta) : '#f0b93e'; g.fillRect(o.x * e, H - 3 - (o.y + 1) * h, Math.max(1.6, e), h + 0.5); }
  g.globalAlpha = 1; g.fillStyle = '#c8402b'; for (const q of E.quedas) g.fillRect(q[0] * e - 1, H - 9, 2, 9); if (E.queda) g.fillRect(E.queda[0] * e - 1.5, 0, 3, H);
  const total = Fis.batidaDe(E.F, E.F.fim) / E.f.bpm; if (total > 1.6) { g.font = '900 16px Londrina'; g.textAlign = 'left'; g.lineJoin = 'round'; const pula = total > 8 ? 2 : 1; for (let n = pula; n < total - 0.2; n += pula) { const x = Fis.xDaBatida(E.F, n * E.f.bpm) * e; g.fillStyle = PAPEIS[0].tinta; g.fillRect(x, 0, 2, H); g.strokeStyle = Arte.CREME; g.lineWidth = 5; g.strokeText(n + (n === pula ? ' min' : ''), x + 5, 16); g.fillText(n + (n === pula ? ' min' : ''), x + 5, 16); } } }

// ---------- ouvir a mesa, sem jogar ----------
function tempo() { $('edOuve').innerHTML = som ? svg(I.para, 1) + 'Parar' : svg(I.toca, 1) + 'Ouvir'; $('edRitmo').hidden = !som; $('edRitmo').setAttribute('aria-pressed', !!(som && som.ritmo)); $('edRitmo').textContent = som && som.ritmo ? 'No ritmo: toque!' : 'Pôr no ritmo'; $('edRaio').hidden = $('edTudo').hidden = !!som; $('editor').classList.toggle('batendo', !!(som && som.ritmo)); }
function ouve() {
  if (som) return cala(); if (!Mus.liga()) return avisa('Este aparelho não tocou o som.'); if (desl) { E.camX = desl.para; desl = null; } const b = Math.max(0, Math.round(Fis.batidaDe(E.F, bandeira()))), s = som = { segue: true, ritmo: false, volta: E.camX, b: null, x: null, ult: -1 }; E.sel = null; barraSel(); const rd = Mus.roda(E.f.musica, E.f.bpm, Fis.batidaDe(E.F, E.F.fim)); Mus.toca(E.f.musica, E.f.bpm, b, 0.15, false, rd); tempo(); avanca(3, true);
  (function f() { if (som !== s) return; if (Jogo.cena !== 'editor') return cala(); requestAnimationFrame(f); const at = Mus.batida(); if (at == null) return; s.b = at - (S.atraso || 0) / 1000 * E.f.bpm / 60; const x = s.x = Fis.xDaBatida(E.F, Math.max(0, s.b)), m = medida(), larg = (m.W - m.ox) / m.u;
    if (s.laco && at > s.laco[1]) { s.ult = -1; Mus.toca(E.f.musica, E.f.bpm, s.laco[0], 0.05, false, rd); } if (!s.laco && x > E.F.fim + 6) { E.camX = s.volta; return cala(); }
    const c = Math.floor(x); if (c !== s.ult) { if (s.ult >= 0 && c > s.ult && [...Array(ALTO).keys()].some((y) => { const o = E.em.get(c * 32 + y); return o && TIPOS[o.t].grupo === 'perigo'; }) && ![...Array(ALTO).keys()].some((y) => { const o = E.em.get((c - 1) * 32 + y); return o && TIPOS[o.t].grupo === 'perigo'; })) Mus.efeito('tamborim', 0, 0.45); s.ult = c; }
    if (s.segue) E.camX = Math.max(s.volta, x - larg * 0.4); desenha(); })();
}
function cala() { if (!som) return; som = null; Mus.para(); if (E) { tempo(); suja(); } }
// onde a peça costuma morar na casa x
function lugar(t, x) { const d = TIPOS[t], inv = P0.estado(E.objs, x + 1).g < 0; if (d.grupo === 'portal') return [4, 0]; if (d.grupo === 'efeito') return [ALTO - 1, 0]; if (t === T.nota || t === T.notaAlta || t === T.notaVira || t === T.estrela) return [inv ? 5 : 3, 0]; if (t === T.passaro || t === T.balao || t === T.bandeira) return [5, 0]; if (inv && !deco(t)) { let y = ALTO - 1; while (y > 0 && E.em.has(x * 32 + y)) y--; return [y, d.vira ? 1 : 0]; } let y = 0; if (!deco(t)) while (y < ALTO - 1 && E.em.has(x * 32 + y)) y++; return [y, 0]; }
function noRitmo() { if (som.b == null) return; const t = E.peca, x = Math.round(Fis.xDaBatida(E.F, Math.max(0, Math.round(som.b * 2) / 2))), [y, f] = lugar(t, x), antes = E.objs; som.pos = performance.now(); som.px = x; som.py = y; if ([...Array(ALTO).keys()].some((k) => { const o = E.em.get(x * 32 + k); return o && o.t === t; })) return; if (poe(x, y, f)) { lembra(antes); botoes(); } }
$('edOuve').onclick = ouve; $('edRaio').onclick = () => raio(); $('edRitmo').onclick = () => { som.ritmo = !som.ritmo; if (som.ritmo) { som.segue = true; som.laco = null; E.ferr = 'por'; if (E.grupo === 'frase') { E.grupo = 'perigo'; E.peca = T.cacto; } monta(); dica(`Bata o dedo na mesa: ${nomeDe(E.peca)} cai na batida.`, 4); } tempo(); };
$('edTudo').onclick = () => { const r = $('mesa').getBoundingClientRect(), u1 = medida().u / E.z, cabe = (n) => (r.width - 28) / n / u1; if (E.sel && E.sel.pronto) { E.z = Math.max(0.32, Math.min(1.7, cabe(E.sel.x1 - E.sel.x0 + 3))); E.camX = Math.max(0, E.sel.x0 - 1); } else if (E.z < 0.7) E.z = 1; else { E.z = Math.max(0.32, Math.min(0.6, cabe(E.F.fim + 8))); if (cabe(E.F.fim + 8) >= 0.32) E.camX = 0; } suja(); };

// ---------- dedos ----------
const ded = new Map(); let gesto = null;
// larga tudo sem esperar o dedo sair (girou o aparelho, saiu do jogo, o sistema tomou o toque): nada fica preso
function solta() { mapaDedo = false; ded.clear(); const q = gesto; gesto = null; if (!q || !E) return; clearTimeout(q.tempo); if (q.antes) { if (q.andou && q.fez) { lembra(q.antes); botoes(); } else if (q.fez) { E.objs = q.antes; if (q.sel0) E.sel = q.sel0; mudou(); } } if (q.tipo === 'sel') E.sel = q.selA; barraSel(); suja(); }
const casaEm = (x, y) => { const m = medida(), r = $('mesa').getBoundingClientRect(); return [Math.floor(E.camX + (x - r.left - m.ox) / m.u), Math.floor(E.camY + (m.chaoY - (y - r.top)) / m.u)]; };
function poe(x, y, vf) {
  if (E.grupo === 'frase') { dica('Escolha uma peça nas outras abas para pôr com o dedo.', 2.5); return; } if (y < 0 || y >= ALTO || x < 0 || x > Fis.LARGO) return; const t = E.peca; if (x < 4 && !deco(t)) { dica('As quatro primeiras casas ficam livres para o jogador largar.', 2.5); return; }
  const o = { t, x, y, f: vf || 0 }, tem = E.em.get(chave(o)); if (tem && tem.t === t) return; if (t === T.estrela && E.F.estrelas.length >= 3) { avisa('Cada fase tem no máximo três estrelas.'); return; }
  if (vf == null && TIPOS[t].vira && !TIPOS[t].anda) { const so = (yy) => { const q = E.em.get(x * 32 + yy); return q && TIPOS[q.t].solido; }; if ((y === ALTO - 1 || so(y + 1)) && y > 0 && !so(y - 1)) o.f = 1; }
  const r = junta(E.objs, [o]); if (!r) return; E.objs = r; E.postas++; if (gesto) gesto.fez = true; mudou(); Mus.efeito(TIPOS[t].grupo === 'perigo' ? 'tamborim' : 'vara', 0, 0.3); avanca(2, x === 13 && y === 0); return true;
}
const naCasa = (x, y) => E.em.get(x * 32 + y) || E.objs.find((p) => portal(p.t) && p.x === x) || E.em.get(x * 32 + y + 16);
function tira(x, y) { const o = naCasa(x, y); if (o) { E.objs = E.objs.filter((p) => p !== o); gesto.fez = true; mudou(); } }
function age(x, y) { if (E.ferr === 'por') poe(x, y, gesto.f); else if (E.ferr === 'apagar') tira(x, y); }
function abreLupa() { const q = gesto; if (!q || q.tipo !== 'risco' || q.andou || ded.size !== 1) return; q.lupa = true; $('edDica').hidden = true; if (q.mesmo) { q.base = q.antes.filter((p) => p !== q.mesmo); q.f = q.mesmo.f; q.mesmo = null; } else q.base = q.antes; suja(); }
$('mesa').addEventListener('pointerdown', (e) => {
  if (!E) return; Mus.liga(); desl = null; if (som && som.ritmo) return noRitmo(); if (som && som.segue) { som.segue = false; const m = medida(), b0 = Math.ceil(Fis.batidaDe(E.F, E.camX) - 0.1), n = Math.max(4, Math.ceil(((m.W / m.u) / 4) / 4) * 4); som.laco = [b0, b0 + n]; dica('Repetindo este pedaço enquanto você mexe.', 3); }
  try { $('mesa').setPointerCapture(e.pointerId); } catch (x) { /* dedo já saiu */ } ded.set(e.pointerId, [e.clientX, e.clientY]); const [x, y] = casaEm(e.clientX, e.clientY), r = $('mesa').getBoundingClientRect();
  if (ded.size === 2) { if (gesto) clearTimeout(gesto.tempo); if (gesto && gesto.antes && gesto.fez) { E.objs = gesto.antes; if (gesto.sel0) E.sel = gesto.sel0; mudou(); } if (gesto && gesto.tipo === 'sel') E.sel = gesto.selA; const [a, b] = [...ded.values()]; gesto = { tipo: 'pinca', d: Math.hypot(a[0] - b[0], a[1] - b[1]), z: E.z, mx: (a[0] + b[0]) / 2, my: (a[1] + b[1]) / 2, camX: E.camX, camY: E.camY }; barraSel(); suja(); return; }
  if (ded.size > 2) return;
  if (E.ferr === 'mao') { gesto = { tipo: 'mao', x: e.clientX, y: e.clientY, camX: E.camX, camY: E.camY }; return; }
  if (E.ferr === 'sel') { const s = E.sel; if (s && s.pronto && x >= s.x0 && x <= s.x1 && y >= s.y0 && y <= s.y1) gesto = { tipo: 'leva', x, y, antes: E.objs, sel0: s, fez: false }; else { gesto = { tipo: 'sel', x, y, selA: s }; E.sel = { x0: Math.max(0, x), x1: Math.max(0, x), y0: lim(y), y1: lim(y) }; } barraSel(); suja(); return; }
  gesto = { tipo: 'risco', x, y, antes: E.objs, fez: false, fx: e.clientX - r.left, fy: e.clientY - r.top }; gesto.tempo = setTimeout(abreLupa, 280); const o = E.em.get(x * 32 + y + (deco(E.peca) ? 16 : 0)); if (E.ferr === 'por' && o && o.t === E.peca && E.grupo !== 'frase') gesto.mesmo = o; else age(x, y); suja();
});
const lim = (y) => Math.max(0, Math.min(ALTO - 1, y));
$('mesa').addEventListener('pointermove', (e) => {
  if (!ded.has(e.pointerId) || !gesto) return; ded.set(e.pointerId, [e.clientX, e.clientY]); const m = medida();
  if (gesto.tipo === 'pinca') { if (ded.size < 2) return; const [a, b] = [...ded.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, u0 = m.u / E.z * gesto.z, foco = gesto.camX + (gesto.mx - m.ox) / u0; E.z = Math.max(0.32, Math.min(1.7, gesto.z * d / gesto.d)); const u = medida().u; E.camX = foco - (mx - m.ox) / u; E.camY = gesto.camY + (my - gesto.my) / u; suja(); return; }
  if (gesto.tipo === 'mao') { E.camX = gesto.camX - (e.clientX - gesto.x) / m.u; E.camY = gesto.camY + (e.clientY - gesto.y) / m.u; suja(); return; }
  const [x, y] = casaEm(e.clientX, e.clientY); if (gesto.tipo === 'risco') { const r = $('mesa').getBoundingClientRect(); gesto.fx = e.clientX - r.left; gesto.fy = e.clientY - r.top; if (gesto.lupa) suja(); } if (x === gesto.x && y === gesto.y) return;
  if (gesto.tipo === 'sel') { E.sel = { x0: Math.max(0, Math.min(x, gesto.x)), x1: Math.max(0, x, gesto.x), y0: lim(Math.min(y, gesto.y)), y1: lim(Math.max(y, gesto.y)) }; suja(); return; }
  if (gesto.tipo === 'leva') { const r = desloca(gesto.antes, gesto.sel0, x - gesto.x, y - gesto.y); if (r && (r.sel.x0 !== E.sel.x0 || r.sel.y0 !== E.sel.y0)) { E.objs = r.objs; E.sel = r.sel; gesto.fez = gesto.andou = r.objs !== gesto.antes; mudou(); } return; }
  if (gesto.tipo === 'risco') { if (gesto.lupa) { E.objs = gesto.base; gesto.x = x; gesto.y = y; mudou(); age(x, y); gesto.fez = true; suja(); return; }
    gesto.andou = true; gesto.mesmo = null; const ax = gesto.x, ay = gesto.y; gesto.x = x; gesto.y = y; suja(); if (E.ferr === 'por' && (portal(E.peca) || efeito(E.peca) || E.grupo === 'frase')) return; const n = Math.max(Math.abs(x - ax), Math.abs(y - ay)); for (let i = 1; i <= n; i++) age(Math.round(ax + (x - ax) * i / n), Math.round(ay + (y - ay) * i / n)); }
});
function larga(e) {
  if (!ded.delete(e.pointerId) || !gesto) return;
  if (gesto.tipo === 'pinca') { if (!ded.size) gesto = null; return; } clearTimeout(gesto.tempo);
  if (gesto.tipo === 'risco') { const o = gesto.mesmo; if (o) { E.objs = E.objs.filter((p) => p !== o); if (TIPOS[o.t].vira && !o.f) E.objs.push({ ...o, f: 1 }); gesto.fez = true; mudou(); } if (gesto.fez) { lembra(gesto.antes); botoes(); $('edDica').hidden = true; } }
  if (gesto.tipo === 'leva' && gesto.fez) { lembra(gesto.antes); botoes(); }
  if (gesto.tipo === 'sel') { E.sel.pronto = true; if (!dentro().size) { E.sel = null; dica('Não tem peça nesse pedaço.', 2); } barraSel(); }
  gesto = null; suja();
}
$('mesa').addEventListener('pointerup', larga); $('mesa').addEventListener('pointercancel', (e) => { if (ded.has(e.pointerId)) solta(); });
$('mesa').addEventListener('wheel', (e) => { e.preventDefault(); if (e.ctrlKey) E.z = Math.max(0.32, Math.min(1.7, E.z * (1 - e.deltaY * 0.01))); else E.camX += (e.deltaX + e.deltaY) / 30; suja(); }, { passive: false });
let mapaPega = null; // em mapa comprido o toque leva até lá e o arrasto anda devagar, para acertar o lugar
const mapaVai = (e) => { desl = null; if (som) { som.segue = false; som.laco = null; } const r = $('mapa').getBoundingClientRect(), m = medida(); const es = escala(r.width), cabe = m.W / m.u; if (es > 0.25) E.camX = (e.clientX - r.left) / es - cabe / 2; else if (e.type === 'pointerdown') { const a = E.camX * es, dentroDela = e.clientX - r.left > a - 12 && e.clientX - r.left < a + Math.max(14, cabe * es) + 12; if (!dentroDela) E.camX = Math.max(0, (e.clientX - r.left) / es - cabe / 2); mapaPega = [e.clientX, E.camX]; } else if (mapaPega) E.camX = mapaPega[1] + (e.clientX - mapaPega[0]) * Math.max(1.5, Math.min(1 / es, 0.25 / es)); suja(); };
$('mapa').addEventListener('pointerdown', (e) => { if (!E) return; mapaDedo = true; try { $('mapa').setPointerCapture(e.pointerId); } catch (x) { /* dedo já saiu */ } mapaVai(e); }); $('mapa').addEventListener('pointermove', (e) => mapaDedo && mapaVai(e)); for (const t of ['pointerup', 'pointercancel']) $('mapa').addEventListener(t, () => (mapaDedo = false));
$('eDes').onclick = () => volta(E.des, E.ref); $('eRef').onclick = () => volta(E.ref, E.des);
$('eSair').onclick = () => { solta(); cala(); para(); festeja(); salva(); versiona(); const vai = () => { guia = 0; $('edGuia').hidden = true; Jogo.vai('minhas'); }; if (guardar()) return vai(); $('aviso').hidden = true;
  painel('<h2 id="pT">A fase não foi salva</h2><p>O aparelho está sem espaço. Se fechar o jogo agora, as últimas mudanças somem. Copie o link da fase e guarde numa conversa: ele traz tudo de volta.</p><div class="acoes"><button class="principal" data-a="m"><b>Copiar o link</b></button><button data-a="s">Sair assim mesmo</button></div>', { m: () => { fecha(); Jogo.manda(E.m); }, s: () => { fecha(); vai(); } }); };
window.addEventListener('keydown', (e) => { if (Jogo.cena !== 'editor' || !$('veu').hidden || /INPUT|TEXTAREA/.test(e.target.tagName)) return; const k = e.key.toLowerCase(), c = e.ctrlKey || e.metaKey, s = E.sel && E.sel.pronto; if (c && k === 'z') { e.preventDefault(); $(e.shiftKey ? 'eRef' : 'eDes').click(); } if (c && k === 'c' && s) copiar(); if (c && k === 'v') colar(); if ((k === 'delete' || k === 'backspace') && s) $('edSel').querySelector('[data-a=t]').click(); if (e.key === 'ArrowRight') { E.camX += 4; suja(); } if (e.key === 'ArrowLeft') { E.camX -= 4; suja(); } });
window.addEventListener('resize', () => { if (Jogo.cena === 'editor') { solta(); barraSel(); suja(); } }); const some = () => { if (E && Jogo.cena === 'editor') { solta(); cala(); salva(); } }; document.addEventListener('visibilitychange', () => { if (document.hidden) some(); }); window.addEventListener('pagehide', some);

// ---------- primeira vez: quatro passos, dá para pular ----------
const GUIA = [null, ['Toque no Mandacaru para escolher a peça.', () => $('edPecas').querySelector('[data-p=cacto]')], ['Agora toque no quadrado amarelo, no chão da mesa.', () => null], ['Toque em Ouvir. A linha vermelha anda junto com a música.', () => $('edOuve')], ['Pronto! Toque em Testar e pule o que você montou.', () => $('eTesta')]];
function ensina(n) {
  guia = n; for (const a of document.querySelectorAll('.edAlvo')) a.classList.remove('edAlvo'); const c = $('edGuia'); if (n > 4 || !n) { guia = 0; c.hidden = true; S.visto.guia = 1; Jogo.guarda(); refaz(); return; }
  $('edDica').hidden = $('edVazio').hidden = true; if (n === 1) { E.grupo = 'perigo'; E.ferr = 'por'; E.peca = T.bloco; E.z = 1; E.camX = 4.5; monta(); } if (n === 2) { E.camX = 4.5; } if (n === 3) E.camX = 0; suja(); c.innerHTML = `<p><b>${n} de 4</b> ${GUIA[n][0]}</p><button>Pular a ajuda</button>`; c.hidden = false; c.lastChild.onclick = () => ensina(0); const a = GUIA[n][1](); if (a) a.classList.add('edAlvo');
}
const avanca = (n, sim) => { if (guia === n && sim) ensina(n + 1); };
$('edVazio').onclick = (e) => { const b = e.target.closest('[data-v]'); if (!b) return; if (b.dataset.v === 'g') ensina(1); else $('edAbas').querySelector('[data-g=frase]').click(); };

// ---------- testar ----------
function testa() {
  if (!E.objs.some((o) => !deco(o.t))) return avisa('Coloque pelo menos um obstáculo antes de testar.'); cala(); if (desl) { E.camX = desl.para; desl = null; } solta(); const aula = guia === 4; if (guia) ensina(0); festeja(); salva(); versiona(); guardar(); E.sel = null; Mus.liga(); const de = bandeira(), X = E, cam = E.camX; let toques = [];
  const volta = (j, limpo) => { if (!limpo) { X.trilha = j.traco.slice(); X.toques = toques; } Jogo.vai('editor'); E = X; const q = X.queda || X.quedas[X.quedas.length - 1]; if (q && !limpo) { const m = medida(), larg = m.W / m.u; if (q[0] < cam || q[0] > cam + larg - 2) E.camX = Math.max(0, q[0] - larg * 0.6); } refaz(); monta(); if (X.quedas.length > 2 && !limpo) dica(`${X.quedas.length} quedas marcadas com X. Onde elas se juntam é o lugar apertado.`, 4.5); else if (aula) dica('Agora é com você! Toque em Frases para a fase crescer rápido.', 5); };
  X.queda = null; X.trilha = null; X.toques = []; X.quedas = [];
  Jogo.comeca({ ...E.f, objs: E.objs }, { F: E.F, de, dica: de ? 'Testando a partir da bandeira' : 'Testando do começo', aoToque: (j) => { toques.push([j.s.cx, j.s.y]); }, aoCair: (j) => { X.trilha = j.traco.slice(); X.queda = [j.s.cx, j.s.y]; if (X.quedas.length < 80) X.quedas.push(X.queda); X.toques = toques; toques = []; }, aoPausar: (j) => { if (!j.morte && j.traco.length > 30) { X.queda = null; volta(j); } else volta(j, true); },
    aoChegar: (j) => { X.trilha = j.traco.slice(); X.toques = toques; X.queda = null; if (!de) { X.prova = X.objs; X.m.passou = true; X.m.melhor = 100; guardar(); } volta(j); painel(`<h2 id="pT">Você passou!</h2><p>${de ? 'Agora teste do começo: leve o mapa para o início e toque em Testar.' : 'A fase está pronta para desafiar alguém.'}</p><div class="acoes">${de ? '' : '<button class="principal" data-a="m"><b>Mandar a fase</b></button>'}<button data-a="c">Continuar montando</button></div>`, { m: () => { fecha(); Jogo.manda(X.m); }, c: () => fecha() }); } });
}
$('eTesta').onclick = testa;

// ---------- raio-X ----------
let trab = null, codFis = null; // trab: { para() } enquanto a conta corre
const para = () => { if (trab) { trab.para(); trab = null; } };
function calcula(objs, bpm, anda, fim) { // num Worker; se o aparelho não deixar, em fatias curtas
  let vivo = true, w = null, vez = 0; const fatias = () => { if (!vivo) return; const it = P0.raioX(Fis, objs, bpm); (function f() { if (!vivo) return; const t = performance.now(); let r; do r = it.next(); while (!r.done && performance.now() - t < 10); if (r.done) return fim(r.value); anda(r.value); setTimeout(f, 4); })(); }, cai = () => { if (!vivo || vez++) return; if (w) w.terminate(); w = null; fatias(); };
  (codFis || (codFis = fetch('fisica.js').then((r) => { if (!r.ok) throw 0; return r.text(); }))).then((c) => { if (!vivo) return; const u = URL.createObjectURL(new Blob([c, '\n;', P0.RAIO, '\nonmessage=(e)=>{const g=raioX(self.Fis,e.data[0],e.data[1]);let r,t=0;while(!(r=g.next()).done)if(Date.now()-t>90){t=Date.now();postMessage([0,r.value])}postMessage([1,r.value])}'], { type: 'text/javascript' })); w = new Worker(u); w.onmessage = (e) => { if (!vivo) return; vez = 1; if (e.data[0]) { w.terminate(); fim(e.data[1]); } else anda(e.data[1]); }; w.onerror = (e) => { if (e.preventDefault) e.preventDefault(); vez = 0; cai(); }; w.postMessage([objs, bpm]); }).catch(() => { codFis = null; cai(); });
  return { para() { vivo = false; if (w) w.terminate(); } };
}
function raio() {
  const jogo = E.objs.filter((o) => !deco(o.t)); if (!jogo.some((o) => !portal(o.t))) return avisa('Coloque pelo menos um obstáculo para eu examinar.'); cala(); para(); salva(); const X = E, lista = E.objs;
  painel('<h2 id="pT">Raio-X da fase</h2><p id="rT" role="status">O robô está jogando a sua fase.</p><div class="edBarra"><i></i></div><div class="acoes"><button data-a="n">Cancelar</button></div>', { n: () => fecha(true) }, para);
  trab = calcula(jogo, E.f.bpm, (p) => { const i = $('painel').querySelector('.edBarra i'); if (!i) return; i.style.width = Math.round(p * 100) + '%'; if (p >= 0.5) $('rT').textContent = 'Agora ele mede onde aperta.'; }, (r) => { trab = null; if (E !== X || E.objs !== lista || Jogo.cena !== 'editor') return; E.raio = r; E.rota = r.caminho; E.trilha = null; E.toques = []; E.queda = r.trava; mostraRaio(r); suja(); });
}
function mostraRaio(r) {
  const vai = (x) => { fecha(); E.sel = null; desl = null; const m = medida(); E.camX = Math.max(0, x - m.W / m.u * 0.45); suja(); }, A = { ok: () => fecha(true) }, B = (x, t, c) => { const k = 'x' + Object.keys(A).length; A[k] = () => vai(x); return `<button data-a="${k}" class="edIr ${c || ''}"><b>Compasso ${compasso(x)}</b><small>${t}</small></button>`; }, fala = r.soma < 0.8 ? 'Quem conhece o jogo passa em poucas tentativas.' : r.soma < 2.5 ? 'Pede algumas tentativas.' : r.soma < 5 ? 'Pede bastante treino.' : 'Coisa de mestre: muita gente vai desistir.';
  painel(`<h2 id="pT">Raio-X da fase</h2><p class="edSim ${r.ok ? 'sim' : 'nao'}">${r.ok ? 'Dá para passar!' : 'O robô não achou caminho'}</p>${r.ok ? `<div class="edDif" role="img" aria-label="Dificuldade ${r.dif} de 10">${Array.from({ length: 10 }, (_, i) => `<i${i < r.dif ? ' class="on"' : ''}></i>`).join('')}</div><p><b>Dificuldade ${r.dif} de 10.</b> ${fala}</p><p>${Math.round(r.seg)} segundos, ${r.toques} toques.${r.n ? (r.estrelas ? (r.n > 1 ? ` As ${r.n} estrelas dão para pegar numa corrida só.` : ' A estrela dá para pegar.') : ' As estrelas não saem todas numa corrida só.') : ''}</p>` : `<p>Ele travou aqui. Mude as peças em volta e faça outro raio-X.</p>${B(r.trava[0], 'Ver onde trava', 'nao')}`}
  ${r.duros.length ? '<h3>Onde aperta mais</h3>' + r.duros.slice(0, 4).map((d) => B(d.x, d.vao ? `Vão de ${d.vao} casas para passar.` : `O toque tem ${num((d.ms / 1000).toFixed(2))} segundo de folga.`)).join('') : r.ok ? '<p>Nenhum lugar apertado demais.</p>' : ''}${r.avisos.length ? '<h3>Vale olhar</h3>' + r.avisos.slice(0, 5).map((a) => B(a.x, a.t)).join('') : ''}
  <p class="edNota">É uma estimativa do robô, que não erra o dedo. Quem decide se está gostoso é você, testando.</p><div class="acoes"><button class="principal" data-a="ok"><b>Ver na mesa</b></button></div>`, A);
}

// ---------- mais ----------
function escolheSom(volta) { // ouvir antes de escolher
  let k = E.f.musica; const ouvir = (i) => { Mus.liga(); if (Mus.previa) Mus.previa(i); else Mus.toca(i, Mus.SONGS[i].bpm, 16, 0.1); };
  painel(`<h2 id="pT">Qual música?</h2><p>Toque para ouvir um pedaço.</p><div class="musicas">${Mus.SONGS.map((s, i) => `<button data-a="${i}" aria-pressed="${i === k}">${s.nome}<small>${s.ritmo}, ${s.bpm}</small></button>`).join('')}</div><div class="acoes edFixo"><button class="principal" data-a="ok"><b>Usar esta</b></button></div>`, { ...Object.fromEntries(Mus.SONGS.map((_, i) => [i, () => { k = i; for (const [j, b] of [...$('painel').querySelectorAll('.musicas button')].entries()) b.setAttribute('aria-pressed', i === j); ouvir(i); }])), ok: () => { Mus.para(); if (k !== E.f.musica) { lembra(); E.m.passou = false; E.prova = null; botoes(); E.f.musica = k; E.f.bpm = Mus.SONGS[k].bpm; E.raio = null; Mus.aquece(k); salva(); } volta(); } }, () => { Mus.para(); });
}
const faz = (q) => { const s = (Date.now() - q) / 1000; return s < 90 ? 'agora há pouco' : s < 3600 ? `há ${Math.round(s / 60)} minutos` : s < 5400 ? 'há uma hora' : s < 86400 ? `há ${Math.round(s / 3600)} horas` : s < 172800 ? 'há um dia' : `há ${Math.round(s / 86400)} dias`; };
function versoes() { salva(); versiona(); const l = (E.m.versoes || []).map((v) => ({ ...v, f: Fis.le(v.c) })).filter((v) => v.f); painel(`<h2 id="pT">Versões guardadas</h2><p>As cinco últimas ficam neste aparelho. Se voltar e não gostar, use Desfazer.</p><div class="acoes">${l.map((v, i) => `<button data-a="${i}" class="op"${v.c === E.m.codigo ? ' disabled' : ''}><b>${faz(v.q)}</b><small>${v.f.objs.length === 1 ? 'uma peça' : v.f.objs.length + ' peças'}${v.c === E.m.codigo ? ', é a de agora' : ''}</small></button>`).join('')}</div>`, Object.fromEntries(l.map((v, i) => [i, () => { fecha(true); const { objs, ...f } = v.f; lembra(null, E.f.nome); E.f = { ...E.f, ...f, autor: E.f.autor }; E.sel = null; E.objs = objs; mudou(); monta(); salva(); dica('Voltei para a versão escolhida.', 3); }]))); }
function mais() {
  cala(); const f = E.f, min = 80, max = 170; painel(`<h2 id="pT">Sua fase</h2><label class="linha" style="display:block">Nome <input type="text" id="mN" maxlength="30" value="${esc(f.nome)}"></label><div class="acoes" style="margin-top:0"><button data-a="mus">Música: ${Mus.SONGS[f.musica].nome}</button></div><label class="linha">Andamento <input type="range" id="mB" min="${min}" max="${max}" step="2" value="${f.bpm}"><span id="mBt" style="min-width:2.6em;text-align:right">${f.bpm}</span></label><b>Cenário</b><div class="grade">${PAPEIS.map((p, i) => `<button data-a="p${i}" aria-pressed="${i === f.papel}"><span class="cor" style="background:linear-gradient(${p.longe},${p.papel} 60%,${p.perto} 60%)"></span>${p.nome}</button>`).join('')}</div>
  <div class="acoes"><button data-a="cre" class="op"><b>Crescer o mapa</b><small>Põe mais um trecho pronto no fim, de 1 a 5 minutos.</small></button><button data-a="enf">Espalhar enfeites</button><button data-a="aju">Me ensina</button><button class="principal" data-a="manda"><b>Mandar para alguém</b></button></div><details class="edMais"><summary>Mais ferramentas</summary><div class="acoes"><button data-a="ver" class="op"><b>Versões guardadas</b><small>Voltar a fase para como ela estava antes.</small></button><button data-a="tr" class="op"><b>Trocar peças</b><small>Troca todas de um tipo por outro.</small></button><button data-a="abre" class="op"><b>Abrir uma batida</b><small>Põe um espaço vazio na bandeira verde.</small></button><button data-a="tira" class="op"><b>Fechar uma batida</b><small>Tira um espaço na bandeira verde, com o que tiver nele.</small></button></div></details>`, {
    cre: () => { fecha(true); crescer(); }, mus: () => escolheSom(mais), manda: () => { fecha(true); salva(); Jogo.manda(E.m); }, ver: versoes, aju: () => { fecha(true); ensina(1); }, tr: () => { fecha(true); E.sel = null; troca(); },
    abre: () => { const b = Math.max(4, bandeira()), v = Fis.velEm(E.F, b); fecha(true); if (E.objs.some((o) => o.x >= b && o.x + v > Fis.LARGO)) return avisa('A fase chegou ao tamanho máximo.'); poeLista(E.objs.map((o) => (o.x >= b ? leva(o, v, 0, v) : o))); dica('Abri uma batida na bandeira.'); }, tira: () => { const b = Math.max(4, bandeira()), v = Fis.velEm(E.F, b); fecha(true); const n = E.objs.filter((o) => o.x >= b && o.x < b + v).length; poeLista(E.objs.filter((o) => o.x < b || o.x >= b + v).map((o) => (o.x >= b + v ? leva(o, -v, 0, v) : o))); dica('Fechei uma batida na bandeira.' + (n ? ` ${n === 1 ? 'Uma peça saiu' : n + ' peças saíram'} junto.` : '')); },
    enf: () => { fecha(true); const n = E.objs.filter((o) => TIPOS[o.t].grupo !== 'enfeite'); lembra(); Fases.enfeita(n, E.F.fim - 4, 1 + Math.floor(Math.random() * 900)); E.objs = n.slice(0, Fis.MAX); mudou(); },
    ...Object.fromEntries(PAPEIS.map((_, i) => ['p' + i, () => { if (i === f.papel) return; lembra(); f.papel = i; salva(); monta(); suja(); for (const [j, b] of [...$('painel').querySelectorAll('.grade button')].entries()) b.setAttribute('aria-pressed', i === j); }])) }, () => salva());
  $('mN').oninput = () => { f.nome = $('mN').value.trim() || 'Fase sem nome'; salva(); }; let pegou = false; $('mB').oninput = () => { if (!pegou) { pegou = true; lembra(); botoes(); } E.m.passou = false; E.prova = null; f.bpm = +$('mB').value; $('mBt').textContent = f.bpm; E.raio = null; salva(); };
}
$('eMais').onclick = mais;

// ---------- batucar: a fase nasce do ritmo ----------
function batuca(meta, op) {
  if (!op) { const q = { forma: 'pandeiro', nivel: 1 }, F4 = ['pandeiro', 'sapo', 'boi', 'peteca', 'prisma', 'gemeos', 'satelite', 'dobra'], N = ['Mansa', 'No ponto', 'Brava'], marca = () => { for (const b of $('painel').querySelectorAll('[data-a]')) { const a = b.dataset.a; if (a[0] === 'f') b.setAttribute('aria-pressed', a.slice(1) === q.forma); if (a[0] === 'n') b.setAttribute('aria-pressed', +a[1] === q.nivel); } $('batT').textContent = DICA_BAT[q.forma]; };
    painel(`<h2 id="pT">Batucar com quem?</h2><div class="grade">${F4.map((k) => `<button data-a="f${k}"><span data-i="${P0.PORTA[k]}"></span>${FORMAS[k]}</button>`).join('')}</div><p id="batT"></p><b>A fase nasce</b><div class="grade edTres">${N.map((n, i) => `<button data-a="n${i}">${n}</button>`).join('')}</div><div class="acoes"><button class="principal" data-a="vai"><b>Batucar!</b></button></div>`, { ...Object.fromEntries(F4.map((k) => ['f' + k, () => { q.forma = k; marca(); }])), ...Object.fromEntries(N.map((_, i) => ['n' + i, () => { q.nivel = i; marca(); }])), vai: () => { fecha(); Mus.liga(); batuca(meta, q); } }); for (const s of $('painel').querySelectorAll('[data-i]')) s.replaceWith(copia(ico(+s.dataset.i, meta.papel, 44))); marca(); return; }
  const { forma, nivel } = op, pan = forma === 'pandeiro', F = Arte.prepara(Fis.monta(pan ? [] : [{ t: P0.PORTA[forma], x: 4, y: 4, f: 0 }])); F.fim = 4 * 96; const pulos = [], ap = []; let seg = false;
  const acaba = () => { const n = pan ? pulos.length : ap.length; if (n < 4) { Jogo.vai('minhas'); return avisa('Batuque pelo menos quatro vezes para a fase nascer.', 4); } const objs = pan ? P0.nasce(pulos, nivel) : P0.brota(forma, ap, nivel).objs, m = Jogo.nova({ ...meta, objs }); m.criou = 1; if (Jogo.emite) Jogo.emite('criou', { jeito: 'batuque' }); abre(m); dica(`Sua fase nasceu com ${n} batidas. Toque em Testar!`, 6); };
  const livre = (j, p) => { if (pan) { if (j.s.ev & 1) pulos.push(j.s.cx); return; } const x = j.s.cx; if (p && !seg && x > 7) ap.push([x, x + 0.3]); else if (p && seg && ap.length) ap[ap.length - 1][1] = x; seg = p; };
  Jogo.comeca({ ...meta, objs: [] }, { F, livre, dica: forma === 'sapo' || forma === 'gemeos' ? 'Segure e solte no ritmo! O quadrado acaba.' : 'Bata o dedo no ritmo! Toque no quadrado quando quiser acabar.', aoPausar: acaba, aoChegar: acaba, antes: (g, X, Y, v) => { const P = PAPEIS[v.k]; for (const p of pan ? pulos : ap) { const a = X(pan ? p : p[0]), b = pan ? a : X(p[1]); if (b < -30 || a > v.W + 30) continue; g.fillStyle = P.cor; g.strokeStyle = Arte.CREME; g.lineWidth = 3; const r = v.u * 0.3; g.beginPath(); g.roundRect(a - r, Y(0) - 2 - r, b - a + r * 2, r * 2, r); g.stroke(); g.fill(); } } });
}
window.Editor = { abre, batuca, nasce: P0.nasce, brota: P0.brota, FRASES, raioX: P0.raioX, get E() { return E; }, desenha, get som() { return som; }, casa: (x, y) => { const m = medida(), r = $('mesa').getBoundingClientRect(); return [r.left + m.ox + (x + 0.5 - E.camX) * m.u, r.top + m.chaoY - (y + 0.5 - E.camY) * m.u]; } };
})();
