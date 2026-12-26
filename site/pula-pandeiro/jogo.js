// Telas, corrida e progresso do Pula Pandeiro.
(function () {
'use strict';
const { TIPOS, T } = Fis, { PAPEIS, PELES } = Arte, $ = (i) => document.getElementById(i), FASES = Fases.FASES;
const CHAVE = 'pulapandeiro.v1';
const S = Object.assign({ prog: {}, pele: 0, musica: 0.9, efeitos: 0.9, atraso: 0, minhas: [], visto: {}, autor: '' }, (() => { try { return JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch (e) { return {}; } })());
let cheio = false;
const guarda = () => { try { localStorage.setItem(CHAVE, JSON.stringify(S)); cheio = false; return true; } catch (e) { if (!cheio) avisa('Este aparelho não deixou salvar. Copie o código da fase para não perder.'); cheio = true; return false; } };
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ST = (sim) => `<svg class="st${sim ? ' sim' : ''}" viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.2 6.6.8-4.9 4.6 1.3 6.7L12 17.5l-5.9 3.3 1.3-6.7L2.5 9.5l6.6-.8z"/></svg>`;
const bits = (n) => { let c = 0; while (n) { c += n & 1; n >>= 1; } return c; };
const totalEstrelas = () => FASES.reduce((a, f, i) => a + bits((S.prog[i] || {}).est || 0), 0);
Mus.cfg.musica = S.musica; Mus.cfg.efeitos = S.efeitos;

// ---------- telas e painéis ----------
let cena = 'casa';
function vai(n) { cena = n; for (const c of document.querySelectorAll('.cena')) c.hidden = c.id !== n; if (n === 'casa') casa(); if (n === 'minhas') minhas(); if (n !== 'jogo' && n !== 'editor') Mus.para(); }
let fechaCom = null;
function painel(html, liga, aoFechar) {
  $('painel').innerHTML = (aoFechar === false ? '' : '<button class="fecha" aria-label="Fechar"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>') + html; $('veu').hidden = false; $('painel').scrollTop = 0; fechaCom = aoFechar;
  const f = $('painel').querySelector('.fecha'); if (f) f.onclick = () => fecha(true); for (const b of $('painel').querySelectorAll('[data-a]')) b.onclick = () => liga[b.dataset.a](b);
  const p = $('painel').querySelector('.principal,button'); if (p) p.focus({ preventScroll: true });
}
function fecha(x) { $('veu').hidden = true; const f = fechaCom; fechaCom = null; if (x && f) f(); }
$('veu').onclick = (e) => { if (e.target === $('veu') && fechaCom !== false) fecha(true); };
let tAv; function avisa(t, s) { $('aviso').textContent = t; $('aviso').hidden = false; clearTimeout(tAv); tAv = setTimeout(() => ($('aviso').hidden = true), (s || 3.2) * 1000); }
document.querySelectorAll('[data-ir]').forEach((b) => (b.onclick = () => vai(b.dataset.ir)));

let nit = 2, conta = 0, soma = 0; // nitidez: baixa sozinha, entre uma tentativa e outra, se o aparelho não acompanhar
const dprDe = () => Math.min(nit, window.devicePixelRatio || 1);
const folego = (dt) => { soma += dt; conta++; }, respira = () => { const m = soma / conta; if (conta > 150 && ((m > 0.0205 && m < 0.031) || m > 0.037) && nit > 1.3) nit = nit > 1.6 ? 1.5 : 1.25; soma = conta = 0; };
function ajusta(c) { const r = c.getBoundingClientRect(), d = dprDe(), w = Math.round(r.width * d), h = Math.round(r.height * d); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return { g, W: r.width, H: r.height, dpr: d }; }
const prontas = new Map(); // fase pronta para jogar
const pronta = (f) => Arte.prepara(Fis.monta(f.objs));
function capa(c, f, cx, u) { const F = f.id ? pronta(f) : prontas.get(f) || (prontas.set(f, pronta(f)), prontas.get(f)); const d = 2, W = 168, H = 150; c.width = W * d; c.height = H * d; const g = c.getContext('2d'); g.scale(d, d); const k = f.papel, v = { W, H, u: u || 21, dpr: d, ox: 52, chaoY: H - 20, camX: cx, camY: 0, k, bat: 0.4, calmo: true }; Arte.mundo(g, F, v);
  const s = { modo: 'pandeiro', g: 1, vy: 0, y: 1.9 }; for (const p of F.portais) if (p.x <= cx) { const t = TIPOS[p.t]; if (t.modo) s.modo = t.modo; if (t.grav) s.g = t.grav; } if (s.modo !== 'pandeiro') s.y = 4; Arte.jogador(g, s, v.ox, v.chaoY - (s.y + 0.5) * v.u, v.u * 1.25, PELES[S.pele], k, 1, -0.2, s.modo === 'pandeiro' ? { boca: 'canta' } : null); }
// tela inicial viva: a feira com o pandeiro pulando em cima do nome do jogo
let quadroCasa = 0, ultCasa = 0; const calma = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');
function festa(t) {
  if (cena !== 'casa') return; const parado = calma && calma.matches; if (!parado) quadroCasa = requestAnimationFrame(festa); if (t && t - ultCasa < 30) return; ultCasa = t;
  const { g, W, H, dpr } = ajusta($('casaFundo')), seg = (performance.now() / 1000) % 3600, P = PAPEIS[0], deit = W > H && H < 561, cy = Math.round(H * (deit ? 0.88 : 0.8)), u = 36, camX = parado ? 3 : seg * 0.55;
  Arte.fundo(g, 0, W, H, cy, camX, u, dpr, seg, false, deit ? 0 : Math.min(cy, W * 1.75)); const s = Cen.solo(0, Math.round(u * dpr)), LL = Cen.SOLO_L * u; let x = -((camX * u) % LL); for (; x < W; x += LL) g.drawImage(s, x, cy, LL + 0.7, Cen.SOLO_H * u);
  const nome = document.querySelectorAll('#casa h1 span'), a = nome[0].getBoundingClientRect(), b = nome[1].getBoundingClientRect(), R = Math.min(a.height * 0.46, 46), emLinha = Math.abs(a.top - b.top) < 8; if (emLinha) return;
  const bt = parado ? 0.5 : seg * 1.8, passo = Math.floor(bt), f = bt - passo, lado = [0, 1, 2, 1][passo % 4], prox = [0, 1, 2, 1][(passo + 1) % 4], xs = [b.left + b.width * 0.1, (b.left + b.right) / 2, b.right - b.width * 0.1], topoDe = (i) => (i === 1 ? a.top + a.height * 0.12 : b.top + b.height * 0.14), pos = (q) => { const i = Math.floor(q), fr = q - i, l = [0, 1, 2, 1][((i % 4) + 4) % 4], p = [0, 1, 2, 1][((i + 1) % 4 + 4) % 4], y0 = topoDe(l), y1 = topoDe(p); return [xs[l] + (xs[p] - xs[l]) * fr, y0 + (y1 - y0) * fr - R - 4 * fr * (1 - fr) * R * 1.35]; };
  const [px, py] = pos(bt), dir = Math.sign(xs[prox] - xs[lado]) || 1, q = []; if (!parado) for (let i = 11; i >= 0; i--) q.push(...pos(bt - i * 0.045)); Arte.fitas(g, q, R / 0.62, P, seg);
  const amassa = f < 0.12 ? 1 - f / 0.12 : f > 0.92 ? (f - 0.92) / 0.08 : 0, st = { modo: 'pandeiro', g: 1, vy: 0, chao: 1 }; Arte.jogador(g, st, px, py, R / 0.47, PELES[S.pele], 0, seg, dir * bt * 2, { sx: 1 + amassa * 0.14 - (1 - amassa) * 0.03, sy: 1 - amassa * 0.16 + (1 - amassa) * 0.03, boca: f > 0.12 && f < 0.8 ? 'canta' : 'riso', olho: passo % 9 === 5 && f < 0.3 ? 0 : 1 });
}
const CAPAS = [9.6, 49, 124, 40, 80, 142, 62, 175];
function casa() {
  cancelAnimationFrame(quadroCasa); festa(0);
  const v = $('varal'), pos = v.scrollLeft, novo = !v.childElementCount;
  v.innerHTML = FASES.map((fa, i) => { const p = S.prog[i] || {}, P = PAPEIS[fa.papel]; return `<button class="folheto${P.escuro ? ' escuro' : ''}" data-i="${i}" style="--p:${P.papel};--i:${i}"><span><b>${fa.nome}</b><canvas></canvas><i>${p.melhor >= 100 ? 'Completo' : p.melhor ? p.melhor + '%' : Mus.SONGS[fa.musica].ritmo}<em>${[0, 1, 2].map((k) => ST((p.est || 0) >> k & 1)).join('')}</em></i></span></button>`; }).join('');
  [...v.children].forEach((b, i) => { capa(b.querySelector('canvas'), FASES[i], CAPAS[i]); b.onclick = () => abreFolheto(i); });
  if (novo) { const i = Math.max(0, FASES.findIndex((_, k) => !((S.prog[k] || {}).melhor >= 100))); v.scrollLeft = i * 210; } else v.scrollLeft = pos;
}
const MODOS = { mPipa: 'Pipa: segure para subir, solte para descer.', mPiao: 'Pião: cada toque troca o chão pelo teto.', mPeteca: 'Peteca: cada toque é uma palmada para cima.', gVira: 'De cabeça para baixo: o pulo vale igual.', zabumba: 'Zabumba: pisou, voou alto.', nota: 'Nota no ar: toque de novo em cima dela.' };
function abreFolheto(i) {
  const f = FASES[i], p = S.prog[i] || {}, tem = new Set(f.objs.map((o) => TIPOS[o.t].id)); Mus.liga(); Mus.aquece(f.musica);
  const novas = i === 0 ? ['Toque em qualquer lugar para pular. Segure para pular em toda batida.'] : Object.keys(MODOS).filter((k) => tem.has(k)).map((k) => MODOS[k]).slice(0, 3);
  painel(`<h2 id="pT">${f.nome}</h2><p class="verso" style="--p:${PAPEIS[f.papel].perto}">${f.verso.join('<br>')}</p><p><b>${Mus.SONGS[f.musica].ritmo[0].toUpperCase() + Mus.SONGS[f.musica].ritmo.slice(1)}</b>, ${f.bpm} batidas por minuto. ${p.melhor ? 'Seu melhor: ' + p.melhor + '%.' : ''}</p>${novas.map((n) => `<p>${n}</p>`).join('')}
  <div class="acoes"><button class="principal" data-a="joga"><b>Jogar</b></button><div class="dupla"><button data-a="treina">Treinar</button><button data-a="copia">Abrir no editor</button></div></div>`,
  { joga: () => { fecha(); comeca(f, { i }); }, treina: () => { fecha(); comeca(f, { i, treino: true }); }, copia: () => { fecha(); Editor.abre(nova({ ...f, nome: ('Meu ' + f.nome).slice(0, 30) })); } });
}

// ---------- fases do jogador ----------
function nova(f) { const m = { id: Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36), codigo: Fis.escreve({ autor: S.autor, ...f }), passou: false, melhor: 0 }; S.minhas.unshift(m); guarda(); return m; }
const abreMinha = (m) => ({ ...Fis.le(m.codigo), id: m.id });
function minhas() {
  $('lista').innerHTML = S.minhas.length ? S.minhas.map((m) => { const f = Fis.le(m.codigo); if (!f) return ''; const Fm = Fis.monta(f.objs), seg = Math.round(Fis.batidaDe(Fm, Fm.fim) * 60 / f.bpm); return `<section class="minha" data-id="${m.id}" style="--p:${(PAPEIS[f.papel] || PAPEIS[0]).perto}"><h3>${esc(f.nome)}</h3><p>${f.autor && !m.minha && m.veio ? 'De ' + esc(f.autor) + '. ' : ''}${(Mus.SONGS[f.musica] || Mus.SONGS[0]).nome}, ${seg} segundos. ${m.passou ? 'Você já passou.' : m.melhor ? 'Melhor: ' + m.melhor + '%.' : 'Ninguém passou ainda.'}</p><div><button class="principal" data-b="joga">Jogar</button><button data-b="edita">Editar</button><button data-b="manda">Mandar</button><button data-b="mais" aria-label="Copiar ou apagar">Mais</button></div></section>`; }).join('') : '<p class="nada">Nenhuma fase ainda. Toque em Nova fase: dá para montar peça por peça ou só batucar no ritmo e deixar a fase nascer.</p>';
  for (const b of $('lista').querySelectorAll('[data-b]')) b.onclick = () => { const m = S.minhas.find((x) => x.id === b.closest('section').dataset.id); ({ joga: () => { const f = abreMinha(m); Mus.liga(); Mus.aquece(f.musica); comeca(f, { minha: m }); }, edita: () => Editor.abre(m), manda: () => manda(m), mais: () => mais(m) })[b.dataset.b](); };
}
function mais(m) { const f = Fis.le(m.codigo); painel(`<h2 id="pT">${esc(f.nome)}</h2><div class="acoes"><button data-a="treina">Treinar</button><button data-a="dup">Fazer uma cópia</button><button data-a="apaga">Apagar</button></div>`, { treina: () => { fecha(); comeca(abreMinha(m), { minha: m, treino: true }); }, dup: () => { fecha(); nova({ ...f, nome: ('Cópia de ' + f.nome).slice(0, 30) }); minhas(); }, apaga: () => painel(`<h2 id="pT">Apagar esta fase?</h2><p>${esc(f.nome)} some deste aparelho e não dá para voltar atrás.</p><div class="acoes"><button data-a="nao">Não, guardar</button><button class="principal" data-a="sim">Apagar de vez</button></div>`, { nao: () => fecha(), sim: () => { S.minhas = S.minhas.filter((x) => x !== m); guarda(); fecha(); minhas(); } }) }); }
const linkDe = (m) => location.origin + location.pathname.replace(/index\.html$/, '') + '#' + m.codigo;
function manda(m) {
  const f = Fis.le(m.codigo), l = linkDe(m);
  painel(`<h2 id="pT">Mandar “${esc(f.nome)}”</h2>${m.passou ? '<p>Você já passou nesta fase: ela é possível, pode desafiar quem quiser.</p>' : '<p>Você ainda não passou nesta fase. Dá para mandar assim mesmo, mas o desafio é mais justo depois que você chega ao fim.</p>'}<label class="linha">Feita por <input type="text" id="autor" maxlength="20" placeholder="Seu apelido" value="${esc(S.autor)}" style="max-width:210px"></label><p>Quem receber precisa da senha da Vitrine para abrir. Se o link não abrir direto no jogo, a pessoa cola tudo em “Tenho um código”.</p>
  <div class="acoes"><button class="principal" data-a="env"><b>Mandar o link</b></button><button data-a="cop">Copiar o link</button></div>`, { env: async () => { const u = assina(m); if (navigator.share) { try { await navigator.share({ title: 'Pula Pandeiro', text: 'Duvido você passar na minha fase “' + f.nome + '”:', url: u }); } catch (e) { /* desistiu */ } } else copia(u); }, cop: () => copia(assina(m)) });
}
function assina(m) { S.autor = $('autor').value.trim().slice(0, 20); const f = Fis.le(m.codigo); if (!m.veio) { f.autor = S.autor; m.codigo = Fis.escreve(f); } guarda(); return linkDe(m); }
async function copia(t) { try { await navigator.clipboard.writeText(t); avisa('Link copiado. Agora é só colar na conversa.'); } catch (e) { painel('<h2 id="pT">Copie o texto</h2><textarea readonly id="tx"></textarea>', {}); $('tx').value = t; $('tx').select(); } }
function colar(t) {
  painel('<h2 id="pT">Tenho um código</h2><p>Cole aqui o link ou o código que mandaram para você.</p><textarea id="tx" aria-label="Link ou código da fase"></textarea><div class="acoes"><button class="principal" data-a="ok"><b>Abrir a fase</b></button></div>', { ok: () => recebe($('tx').value) || avisa('Não achei uma fase aí. Confira se copiou o link inteiro.') }); if (t) $('tx').value = t;
}
function recebe(t) {
  const f = Fis.le(t); if (!f || !f.objs.length) return false; const cod = Fis.escreve(f); let m = S.minhas.find((x) => x.codigo === cod);
  painel(`<h2 id="pT">${esc(f.nome)}</h2><p>${f.autor ? 'Fase feita por ' + esc(f.autor) + '. ' : 'Fase que mandaram para você. '}${(Mus.SONGS[f.musica] || Mus.SONGS[0]).nome}, ${f.bpm} batidas por minuto.</p><div class="acoes"><button class="principal" data-a="joga"><b>Jogar</b></button><button data-a="so">Só guardar</button></div>`, { joga: () => { poe(); fecha(); Mus.liga(); Mus.aquece(f.musica); comeca(abreMinha(m), { minha: m }); }, so: () => { poe(); fecha(); vai('minhas'); } });
  const poe = () => { if (!m) { m = { id: Date.now().toString(36), codigo: cod, veio: 1, passou: false, melhor: 0 }; S.minhas.unshift(m); guarda(); } }; return true;
}
function criar() {
  painel(`<h2 id="pT">Como quer começar?</h2><div class="acoes"><button class="principal op" data-a="ritmo"><b>Batucar a fase</b><small>A música toca, você bate o dedo no ritmo e os obstáculos nascem onde você bateu.</small></button><button class="op" data-a="zero"><b>Montar do zero</b><small>Escolha as peças e coloque uma por uma.</small></button><button class="op" data-a="modelo"><b>Mexer numa fase pronta</b><small>Abra um folheto do jogo e mude o que quiser.</small></button></div>`, {
    ritmo: () => escolheMusica((k) => { fecha(); Editor.batuca({ nome: 'Meu batuque', musica: k, bpm: Mus.SONGS[k].bpm, papel: k % PAPEIS.length }); }),
    zero: () => { fecha(); Editor.abre(nova({ nome: 'Minha fase ' + (S.minhas.length + 1), musica: 0, bpm: 108, papel: 0, objs: [{ t: T.cacto, x: 9, y: 0, f: 0 }] })); },
    modelo: () => painel(`<h2 id="pT">Qual folheto?</h2><div class="acoes">${FASES.map((f, i) => `<button data-a="${i}">${f.nome}</button>`).join('')}</div>`, Object.fromEntries(FASES.map((f, i) => [i, () => { fecha(); Editor.abre(nova({ ...f, nome: ('Meu ' + f.nome).slice(0, 30) })); }]))) });
}
function escolheMusica(ok, atual) { painel(`<h2 id="pT">Qual música?</h2><div class="musicas">${Mus.SONGS.map((s, i) => `<button data-a="${i}" aria-pressed="${i === atual}">${s.nome}<small>${s.ritmo}, ${s.bpm}</small></button>`).join('')}</div>`, Object.fromEntries(Mus.SONGS.map((s, i) => [i, () => { Mus.liga(); Mus.aquece(i); ok(i); }]))); }
$('bCriar').onclick = criar; $('bNova').onclick = criar; $('bMinhas').onclick = () => vai('minhas'); $('bColar').onclick = () => colar();

function ajustes(volta) {
  painel(`<h2 id="pT">Ajustes</h2><label class="linha">Música <input type="range" id="aM" min="0" max="1" step=".05" value="${S.musica}"></label><label class="linha">Batidas do pandeiro <input type="range" id="aE" min="0" max="1" step=".05" value="${S.efeitos}"></label><label class="linha">Atraso do som <input type="range" id="aA" min="0" max="300" step="10" value="${S.atraso}"></label><p id="aT"></p><p>Fone sem fio atrasa o som. Se a música parecer correr atrás do jogo, aumente aqui.</p><div class="acoes"><button class="principal" data-a="ok"><b>Pronto</b></button></div>`, { ok: () => fecha(true) }, volta);
  const m = () => { S.musica = Mus.cfg.musica = +$('aM').value; S.efeitos = Mus.cfg.efeitos = +$('aE').value; S.atraso = +$('aA').value; $('aT').textContent = S.atraso ? 'Atraso de ' + S.atraso + ' milésimos.' : 'Sem atraso.'; Mus.volumes(); guarda(); }; for (const i of ['aM', 'aE', 'aA']) $(i).oninput = m; m();
}
$('bAjustes').onclick = () => ajustes();
$('bPeles').onclick = function peles() { const n = totalEstrelas(); painel(`<h2 id="pT">Meu pandeiro</h2><p>Você tem ${n} de 24 estrelas dos folhetos.</p><div class="grade">${PELES.map((p, i) => `<button data-a="${i}" aria-pressed="${i === S.pele}" ${n < p.preco ? 'disabled' : ''}><canvas></canvas>${n < p.preco ? p.preco + ' estrelas' : p.nome}</button>`).join('')}</div>`, Object.fromEntries(PELES.map((p, i) => [i, () => { S.pele = i; guarda(); Mus.liga(); Mus.efeito('pele', 0, 0.8); casa(); peles(); }]))); [...$('painel').querySelectorAll('.grade canvas')].forEach((c, i) => { c.width = c.height = 116; const g = c.getContext('2d'); g.translate(58, 58); Arte.pandeiro(g, 48, 0, PELES[i], PAPEIS[0]); }); };

// ---------- corrida ----------
let J = null, quadro = 0;
function comeca(f, op) {
  const F = op.F || (f.id ? pronta(f) : prontas.get(f) || pronta(f)); if (!f.id && !op.F) prontas.set(f, F);
  J = { f, F, op, tent: 1, pontos: [], parts: [], aneis: [], mola: 0, molaV: 0, seg: 0, traco: [], est: 0, fim: 0, morte: 0, pausa: false, treme: 0 };
  vai('jogo'); $('barraE').innerHTML = F.estrelas.slice(0, 3).map((i) => ST(0).replace('<svg', `<svg style="left:${F.objs[i].x / F.fim * 100}%"`)).join(''); $('bPausa').innerHTML = op.aoPausar ? '<svg viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="1.5" fill="currentColor"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M8.5 5.5v13M15.5 5.5v13"/></svg>'; $('bPausa').setAttribute('aria-label', op.aoPausar ? 'Parar e voltar ao editor' : 'Pausar'); $('barra').style.visibility = $('pct').style.visibility = op.livre ? 'hidden' : '';
  poeNo(op.de || 0); if (op.treino) diz('Treino: se cair, volta de perto', 2.5); else if (op.dica) diz(op.dica, 4); else $('dica').hidden = true;
  cancelAnimationFrame(quadro); ult = 0; quadro = requestAnimationFrame(gira);
}
function poeNo(cx, ponto) {
  if (conta > 150) respira();
  J.s = ponto ? { ...ponto.s } : Fis.nasce(J.F, cx); J.s.segura = ap; J.s.novo = 0; J.n0 = J.s.n; J.b0 = Fis.batidaDe(J.F, J.s.cx); J.b = J.b0 - 0.4; J.firme = 0; J.morte = 0; J.giro = 0; J.camY = 0; J.ultPonto = J.b0; J.cand = null; J.traco = []; if (!ponto) J.est = 0; J.s.est = J.est; pinga(); if (J.op.i === 0 && !J.op.treino && !((S.prog[0] || {}).melhor > 12)) diz('Toque para pular o cacto', 4);
  Mus.toca(J.f.musica, J.f.bpm, J.b0, 0.4 * 60 / J.f.bpm); pend = false;
}
let ap = false, pend = false, ult = 0; const dedos = new Set();
const aperta = () => { ap = true; pend = true; if (J && J.op.aoToque && !J.pausa && !J.morte) J.op.aoToque(J); }, solta = () => { ap = dedos.size > 0; };
$('tela').addEventListener('pointerdown', (e) => { e.preventDefault(); Mus.liga(); dedos.add(e.pointerId); aperta(); });
for (const t of ['pointerup', 'pointercancel']) window.addEventListener(t, (e) => { if (dedos.delete(e.pointerId)) solta(); });
document.addEventListener('touchstart', (e) => { if (['tela', 'mesa', 'mapa'].includes(e.target.id)) e.preventDefault(); }, { passive: false });
document.addEventListener('gesturestart', (e) => e.preventDefault()); document.addEventListener('contextmenu', (e) => { if (e.target.tagName !== 'TEXTAREA' && e.target.tagName !== 'INPUT') e.preventDefault(); });
window.addEventListener('keydown', (e) => { if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return; if (e.key === 'Escape' && !$('veu').hidden && fechaCom !== false) return fecha(true); if (cena !== 'jogo' || !$('veu').hidden) return; if (e.code === 'Space' || e.code === 'ArrowUp') { e.preventDefault(); if (!e.repeat) { dedos.add('k'); aperta(); } } if (e.key === 'Escape' || e.key === 'p') pausa(); });
window.addEventListener('keyup', (e) => { if (e.code === 'Space' || e.code === 'ArrowUp') { dedos.delete('k'); solta(); } });
let tDica; function diz(t, s) { $('dica').textContent = t; $('dica').hidden = false; clearTimeout(tDica); tDica = setTimeout(() => ($('dica').hidden = true), s * 1000); }
function pinga() { const k = Math.min(100, Math.floor(J.s.cx / J.F.fim * 100)); if (k !== J.pct) { J.pct = k; $('pct').textContent = k + '%'; $('barra').firstElementChild.style.width = k + '%'; } if (J.estV !== J.s.est) { J.estV = J.s.est; [...$('barraE').children].forEach((e, i) => e.classList.toggle('sim', !!(J.s.est >> i & 1))); } }
const poeira = (n, x, y, cor, g) => { for (let i = 0; i < n; i++) J.parts.push({ f: 'p', x: x - Math.random() * 0.3, y, vx: (Math.random() - 0.75) * 3, vy: Math.random() * 1.4 * g, r: 0.1 + Math.random() * 0.14, c: cor, t: 0, d: 0.35 + Math.random() * 0.25, a: 0 }); };
const anel = (x, y, r, c, chato) => J.aneis.push({ x, y, r, c, chato, t: 0 }); // onda que se abre
const solfa = (n, x, y) => { const C = ['#f3b935', Arte.CREME, '#f0957a', '#8fd0c4']; for (let i = 0; i < n; i++) J.parts.push({ f: 'n', x, y, vx: (Math.random() - 0.5) * 4, vy: 3 + Math.random() * 3, r: 0.3 + Math.random() * 0.12, c: C[i % 4], t: 0, d: 0.9, a: (Math.random() - 0.5) * 0.6 }); };
function lasca(n, x, y, cores, f) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = (0.4 + Math.random()) * f; J.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v + f * 0.5, r: 0.06 + Math.random() * 0.13, c: cores[i % cores.length], t: 0, d: 0.4 + Math.random() * 0.4, a }); } if (J.parts.length > 90) J.parts.splice(0, J.parts.length - 90); }
function trata(ev) {
  const s = J.s, P = PAPEIS[J.f.papel], pe = s.g > 0 ? s.y : s.y + 1;
  if (ev & 1) { Mus.efeito('pele', 0, 0.55); Mus.efeito('jingle', 0, 0.5); poeira(5, s.cx, pe, Arte.CREME, s.g); J.molaV = 7; }
  if (ev & 2 && s.modo === 'pandeiro') { Mus.efeito('jingle', 0, 0.3); poeira(4, s.cx, pe, Arte.CREME, s.g); anel(s.cx, pe, 0.8, Arte.CREME, 1); J.molaV = -7; }
  if (ev & 4) { Mus.efeito('grave', 0, 0.9); Mus.efeito('jingle', 0, 0.5); solfa(3, s.cx, pe); anel(s.cx, pe, 1.6, '#f3b935', 1); lasca(6, s.cx, pe, ['#d8452c', Arte.CREME], 4); J.molaV = 11; }
  if (ev & 8) { Mus.efeito('viola', 76, 0.6, 0.4); Mus.efeito('pele', 0, 0.4); solfa(4, s.cx, s.y + 0.5); anel(s.cx, s.y + 0.5, 1.7, '#ffd866'); J.molaV = 9; }
  if (ev & 16) { Mus.efeito('triAberto', 0, 0.3); lasca(12, s.cx, s.y + 0.5, ['#d8452c', '#f3b935', '#2f9a92', Arte.CREME], 5); anel(s.cx, s.y + 0.5, 2.4, Arte.CREME); const c = s.modo + s.g; if ((S.visto[c] || 0) < 2) { const t = s.modo === 'pipa' ? 'Segure para subir' : s.modo === 'piao' ? 'Toque para trocar de chão' : s.modo === 'peteca' ? 'Toque, toque, toque' : s.g < 0 ? 'De cabeça para baixo' : ''; if (t && c !== J.dito) { diz(t, 2.2); S.visto[c] = (S.visto[c] || 0) + 1; } J.dito = c; } }
  if (ev & 32) { Mus.efeito('viola', 79, 0.6, 0.5); Mus.efeito('viola', 86, 0.6, 0.6, 0.08); lasca(14, s.cx, s.y + 0.5, ['#f3b935', '#ffe08a', Arte.CREME], 5); anel(s.cx, s.y + 0.5, 2.2, '#ffe08a'); }
}
function morre() {
  const s = J.s, P = PAPEIS[J.f.papel]; Mus.para(); Mus.efeito('grave', 0, 1); Mus.efeito('caixa', 0, 0.7); lasca(30, s.cx, s.y + 0.5, [P.tinta, Arte.CREME, PELES[S.pele].aro, PELES[S.pele].pele], 8); solfa(3, s.cx, s.y + 0.5); anel(s.cx, s.y + 0.5, 2, Arte.CREME); J.morte = 0.75; J.treme = 1; $('dica').hidden = true; anota();
  if (J.op.aoCair) J.op.aoCair(J);
}
function anota() { // guarda o melhor resultado
  if (J.op.treino || J.op.livre || J.op.de) return; const k = J.s.fim ? 100 : Math.min(99, J.pct || 0), alvo = J.op.minha || (J.op.i != null ? S.prog[J.op.i] || (S.prog[J.op.i] = {}) : null); if (!alvo) return;
  J.recorde = k > (alvo.melhor || 0) && k > 5; if (k > (alvo.melhor || 0)) alvo.melhor = k; if (J.s.fim) { alvo.passou = true; alvo.est = (alvo.est || 0) | J.s.est; } guarda();
}
function chega() {
  Mus.efeito('triAberto', 0, 0.4); [67, 72, 76, 79].forEach((m, i) => Mus.efeito('viola', m, 0.6, 0.7, i * 0.1)); setTimeout(() => Mus.para(), 500); J.fim = 1; anota(); const op = J.op, j = J; lasca(60, J.s.cx, J.s.y + 0.5, ['#f3b935', '#d8452c', '#2f9a92', '#c65f86', Arte.CREME], 10); solfa(6, J.s.cx, J.s.y + 0.5);
  setTimeout(() => { if (J !== j || cena !== 'jogo') return; if (op.aoChegar) return op.aoChegar(j); const est = (op.minha || S.prog[op.i] || {}).est || 0, n = Math.min(3, J.F.estrelas.length), prox = op.i != null && op.i < FASES.length - 1;
    painel(`<h2 id="pT">${op.treino ? 'Treino completo!' : 'Chegou ao fim!'}</h2>${n ? `<p class="estr grande">${Array.from({ length: n }, (_, k) => ST(J.s.est >> k & 1)).join('')}</p>` : ''}<p>${op.treino ? 'Agora tente de uma vez só, sem voltar de perto.' : J.tent === 1 ? 'De primeira! Isso é tocador de respeito.' : 'Foram ' + J.tent + ' tentativas.'}${!op.treino && n && bits(J.s.est) < n ? ' Ainda falta estrela.' : ''}</p>
    <div class="acoes">${op.treino ? '<button class="principal" data-a="vale"><b>Jogar valendo</b></button>' : prox ? '<button class="principal" data-a="prox"><b>Próximo folheto</b></button>' : op.minha ? '<button class="principal" data-a="manda"><b>Mandar esta fase</b></button>' : ''}<button data-a="denovo">Jogar de novo</button><button data-a="sai">Sair</button></div>`, { vale: () => { fecha(); comeca(j.f, { ...op, treino: false }); }, prox: () => { fecha(); vai('casa'); abreFolheto(op.i + 1); }, manda: () => { fecha(); vai('minhas'); manda(op.minha); }, denovo: () => { fecha(); comeca(j.f, op); }, sai: () => { fecha(); vai(op.minha ? 'minhas' : 'casa'); } }, false); }, 900);
}
function pausa() {
  if (!J || J.pausa || J.fim || cena !== 'jogo') return; if (J.op.aoPausar) return J.op.aoPausar(J); J.pausa = true; Mus.para(); const op = J.op;
  painel(`<h2 id="pT">Pausa</h2><p>${J.f.nome ? esc(J.f.nome) + ', ' : ''}tentativa ${J.tent}, em ${J.pct || 0}%.</p><div class="acoes"><button class="principal" data-a="segue"><b>Continuar</b></button><div class="dupla"><button data-a="zero">Do começo</button><button data-a="troca">${op.treino ? 'Jogar valendo' : 'Treinar'}</button></div><div class="dupla"><button data-a="aj">Ajustes</button><button data-a="sai">Sair</button></div></div>`, { segue: () => { fecha(); segue(); }, zero: () => { fecha(); comeca(J.f, op); }, troca: () => { fecha(); comeca(J.f, { ...op, treino: !op.treino }); }, aj: () => ajustes(() => { J.pausa = false; pausa(); }), sai: () => { fecha(); vai(op.minha ? 'minhas' : 'casa'); } }, false);
}
function segue() { if (!J) return; J.pausa = false; if (J.morte) return; const s = J.s; J.b0 = Fis.batidaDe(J.F, s.cx); J.n0 = s.n; J.b = J.b0 - 1.5; J.firme = 0; Mus.toca(J.f.musica, J.f.bpm, J.b0, 1.5 * 60 / J.f.bpm); }
$('bPausa').onclick = () => pausa();
document.addEventListener('visibilitychange', () => { if (document.hidden) { dedos.clear(); ap = false; if (cena === 'jogo') { if (J && J.op.livre) J.op.aoPausar(J); else pausa(); } else Mus.para(); } });

function gira(t) {
  if (cena !== 'jogo' || !J) return; quadro = requestAnimationFrame(gira); const dt = Math.min(0.05, ult ? (t - ult) / 1000 : 0.016); ult = t; if (!J.pausa && !J.morte) folego(dt); const s = J.s, bps = J.f.bpm / 60;
  if (!J.pausa) {
    J.seg += dt; J.molaV += (-J.mola * 420 - J.molaV * 17) * dt; J.mola = Math.max(-0.28, Math.min(0.28, J.mola + J.molaV * dt)); for (const a of J.aneis) a.t += dt * 2.6; J.aneis = J.aneis.filter((a) => a.t < 1);
    if (J.morte) { J.morte -= dt; if (J.morte <= 0) { if (J.op.treino && J.pontos.length) { let p = J.pontos[J.pontos.length - 1]; p.q = (p.q || 0) + 1; if (p.q > 4) { J.pontos.pop(); p = J.pontos[J.pontos.length - 1]; } J.tent++; p ? (J.est = p.s.est, poeNo(0, p)) : poeNo(J.op.de || 0); } else { J.tent++; poeNo(J.op.de || 0); } } }
    else if (!J.fim) {
      J.b += dt * bps; const a = Mus.batida(); if (a != null) { const at = a - S.atraso / 1000 * bps, e = at - J.b; if (J.firme < 6) { if (Math.abs(e) < 1.6 && J.b < J.b0) J.b = at; J.firme++; } else if (Math.abs(e) > 0.4) { Mus.toca(J.f.musica, J.f.bpm, Math.max(0, J.b), 0.05); } else J.b += Math.max(-0.012, Math.min(0.012, e * 0.08)); }
      const quer = J.n0 + Math.floor((J.b - J.b0) * Fis.PASSOS); let n = 0;
      while (s.n < quer && n++ < 60) { const p = J.op.robo ? J.op.robo(s) : ap || pend; Fis.passo(J.F, s, p); pend = false; if (s.ev) trata(s.ev); if (J.op.livre) J.op.livre(J, p); if (s.n % 6 === 0) { J.traco.push(s.cx, s.y); if (J.traco.length > 6000) J.traco.splice(0, 1000); } if (s.morto) { morre(); break; } if (s.fim) { chega(); break; } }
      J.giro += dt * bps * s.vel * 1.05 * s.g; pinga();
      if (J.op.treino && !s.morto) { const b = J.b; if (J.cand && b - J.cand.b > 2.5) { J.pontos.push(J.cand); J.cand = null; } if (!J.cand && b - J.ultPonto > 6 && (s.chao || s.modo === 'pipa' || s.modo === 'peteca')) { J.cand = { s: { ...s }, b }; J.ultPonto = b; } }
    } else { J.fimT = (J.fimT || 0) + dt; }
    J.treme = Math.max(0, J.treme - dt * 4); for (const p of J.parts) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy -= (p.f === 'p' ? 0 : p.f === 'n' ? 3 : 16) * dt; if (p.f) p.vx *= 1 - 3 * dt; } J.parts = J.parts.filter((p) => p.t < p.d);
  }
  desenha(dt);
}
function medida(W, H) { const deit = W > H, u = deit ? Math.min(H * 0.86 / 9.7, W / 15) : Math.min(W / 11.2, H * 0.6 / 9.6); return { u, ox: deit ? Math.min(W * 0.3, u * 7) : u * 2.7, chaoY: deit ? H - u * 1.15 : H * 0.7 }; }
function desenha(dt) {
  const { g, W, H, dpr } = ajusta($('tela')), m = medida(W, H), s = J.s, k = J.f.papel, bat = Math.max(0, J.b), fr = J.morte || J.fim || J.pausa || J.b < J.b0 ? 0 : Math.max(0, Math.min(1.5, J.n0 + (J.b - J.b0) * Fis.PASSOS - s.n)), cx = s.cx + fr * s.vel / Fis.PASSOS + (J.fim ? (J.fimT || 0) * 7 : 0), y = s.y + (s.chao ? 0 : fr * s.vy / Fis.PASSOS), lim = (m.chaoY - 70) / m.u - 2;
  const alvo = s.modo === 'pandeiro' && s.g > 0 ? Math.max(0, y - lim) : 0; J.camY += (alvo - J.camY) * Math.min(1, dt * 7); const tr = J.treme * J.treme * 4, camX = J.fim ? s.cx : cx;
  const v = { W, H, u: m.u, dpr, ox: m.ox + (Math.random() - 0.5) * tr, chaoY: m.chaoY + (Math.random() - 0.5) * tr, camX, camY: J.camY, k, bat: J.b, t: J.seg, pego: (i) => s.est >> J.F.estrelas.indexOf(i) & 1, semFim: !!J.op.livre };
  v.antes = (X, Y) => { if (!J.op.de && !J.op.livre) { const x = X(4.5), P = Arte.PAPEIS[k]; if (x > -200) { g.font = `900 ${Math.round(m.u * 1.05)}px Londrina`; g.textAlign = 'center'; g.lineJoin = 'round'; g.strokeStyle = P.tinta; g.lineWidth = m.u * 0.26; g.strokeText('Tentativa ' + J.tent, x, Y(5)); g.fillStyle = Arte.CREME; g.fillText('Tentativa ' + J.tent, x, Y(5)); } } };
  const { X, Y } = Arte.mundo(g, J.F, v);
  if (J.op.antes) J.op.antes(g, X, Y, v);
  if (J.op.treino) { const p = J.pontos[J.pontos.length - 1]; if (p) { const x = X(p.s.cx), yy = Y(p.s.y); g.fillStyle = '#2f7a78'; g.strokeStyle = Arte.CREME; g.lineWidth = 3; g.beginPath(); g.moveTo(x, yy); g.lineTo(x, yy - m.u * 1.3); g.lineTo(x + m.u * 0.7, yy - m.u); g.lineTo(x, yy - m.u * 0.7); g.stroke(); g.fill(); } }
  const P = PAPEIS[k], parado = calma && calma.matches;
  for (const a of J.aneis) { const r = a.r * m.u * (0.25 + 0.75 * (1 - (1 - a.t) ** 2)); g.globalAlpha = 0.75 * (1 - a.t); g.strokeStyle = a.c; g.lineWidth = m.u * 0.13 * (1 - a.t) + 0.5; g.beginPath(); g.ellipse(X(a.x), Y(a.y), r, a.chato ? r * 0.26 : r, 0, 0, 7); g.stroke(); } g.globalAlpha = 1;
  if (!J.morte) {
    const px = X(cx), py = Y(y + 0.5), q = J.traco, pts = []; for (let i = Math.max(0, q.length - 24); i < q.length; i += 2) if (cx - q[i] < 6 && cx - q[i] > 0.12) pts.push(X(q[i]), Y(q[i + 1] + 0.5)); pts.push(px, py); Arte.fitas(g, pts, m.u, P, J.seg);
    if (s.modo === 'pandeiro' && !s.chao) { const alt = s.g > 0 ? y : 8 - y, f = Math.max(0.25, 1 - alt * 0.16); g.fillStyle = P.tinta; g.globalAlpha = 0.3 * f; g.beginPath(); g.ellipse(px, s.g > 0 ? Y(0) + 3 : Y(9) - 3, m.u * 0.46 * f, m.u * 0.1, 0, 0, 7); g.fill(); g.globalAlpha = 1; }
    const mo = parado ? 0 : J.mola, pisca = (J.seg % 3.1) < 0.13, cara = { sx: 1 - mo * 0.8, sy: 1 + mo, olho: pisca ? 0 : 1, boca: J.fim || !s.chao && s.vy * s.g > 0 || J.molaV > 4 ? 'canta' : 'riso' };
    Arte.jogador(g, s, px, py, m.u, PELES[S.pele], k, J.b, J.giro, cara);
  }
  for (const p of J.parts) { const vida = 1 - p.t / p.d, r = p.r * m.u; g.globalAlpha = Math.max(0, p.f === 'p' ? vida * 0.6 : Math.min(1, vida * 2)); g.save(); g.translate(X(p.x), Y(p.y));
    if (p.f === 'p') { g.fillStyle = p.c; g.beginPath(); g.arc(0, 0, r * (1.5 - vida * 0.7), 0, 7); g.fill(); }
    else if (p.f === 'n') { g.rotate(p.a + Math.sin(p.t * 6) * 0.2); for (const [c, w] of [[P.tinta, r * 0.34], [p.c, 0]]) { g.fillStyle = g.strokeStyle = c; g.lineJoin = g.lineCap = 'round'; g.beginPath(); g.ellipse(-r * 0.2, r * 0.5, r * 0.32 + w / 2, r * 0.24 + w / 2, -0.4, 0, 7); g.fill(); g.lineWidth = r * 0.16 + w; g.beginPath(); g.moveTo(r * 0.06, r * 0.45); g.lineTo(r * 0.06, -r * 0.7); g.lineTo(r * 0.5, -r * 0.45); g.stroke(); } }
    else { g.rotate(p.a + p.t * 6); g.fillStyle = p.c; g.fillRect(-r, -r * 0.6, r * 2, r * 1.2); }
    g.restore(); } g.globalAlpha = 1;
}
window.addEventListener('resize', () => { if (cena === 'casa') casa(); });

window.Jogo = { S, vai, comeca, painel, fecha, avisa, guarda, manda, ajusta, dprDe, pronta, escolheMusica, nova, esc, diz, medida, get J() { return J; }, get cena() { return cena; }, segue, pausa };
const ini = () => { vai('casa'); if (location.hash.includes('PP1.')) { const h = location.hash; history.replaceState(null, '', location.pathname); if (!recebe(h)) avisa('Este link de fase veio incompleto. Peça para mandarem de novo.', 5); } };
window.addEventListener('hashchange', () => { if (location.hash.includes('PP1.')) { const h = location.hash; history.replaceState(null, '', location.pathname); if (cena === 'jogo' || cena === 'editor') vai('casa'); if (!recebe(h)) avisa('Este link de fase veio incompleto. Peça para mandarem de novo.', 5); } });
window.addEventListener('DOMContentLoaded', () => { ini(); if (document.fonts) document.fonts.ready.then(() => cena === 'casa' && casa()); });
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
