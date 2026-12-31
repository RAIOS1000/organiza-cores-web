// Primeiros passos, acerto do som pelo toque, cópia do progresso e o "como se joga" de cada forma.
(function (raiz) {
'use strict';
const { S, esc } = Jogo, T = Fis.T, $ = (i) => document.getElementById(i), P = (id, x, y, f) => ({ t: T[id], x, y, f: f ? 1 : 0 });
const ico = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`, dados = () => (S.ajuda && typeof S.ajuda === 'object' && !Array.isArray(S.ajuda) ? S.ajuda : (S.ajuda = {}));

// ---------- primeiros passos: uma ideia por vez, espera dar certo ----------
const cactos = (l) => l.map((x) => P('cacto', x + 2, 0)), pipaVao = () => { const o = []; for (let x = 20; x < 28; x++) o.push(P('tijolo', x, 0), P(x === 20 || x === 27 ? 'tijolo' : 'bloco', x, 1)); for (let x = 36; x < 44; x++) for (let y = 6; y < 9; y++) o.push(P(y === 6 ? 'bloco' : 'tijolo', x, y)); return o; };
const LICOES = [
  { diz: 'Toque na tela para pular o cacto', objs: () => [...cactos([12, 24]), P('flor', 27, 0)], marca: [[12, 12.4], [24, 24.4]], erro: ['Toque quando ele pisar na mancha dourada', 'Quase! Espere chegar na mancha dourada'] },
  { diz: 'Agora segure o dedo: ele pula em toda batida', objs: () => [...cactos([11, 15, 19, 23]), P('flor', 27, 0)], marca: [[12, 25]], erro: ['Aperte na mancha e só solte depois do último cacto'] },
  { diz: 'Pule para pegar a estrela', objs: () => [P('estrela', 13, 3), P('estrela', 21, 3), P('flor', 27, 0)], marca: [[12, 12.4], [20, 20.4]], exige: 1, erro: ['A estrela ficou para trás. Pule na mancha dourada'] },
  { diz: 'Na nota, toque de novo no ar', objs: () => [P('nota', 14, 2), P('cacto', 14, 0), P('cacto', 15, 0), P('cacto', 16, 0), P('cacto', 17, 0), P('flor', 27, 0)], marca: [[12, 12.4], [14, 14.4]], erro: ['Dois toques: um no chão e outro em cima da nota'] },
  { diz: 'Virou pipa! Segure para subir, solte para descer', objs: () => [P('mPipa', 8, 4), ...pipaVao(), P('mPandeiro', 46, 4), P('flor', 51, 0)], marca: [[9, 13]], erro: ['Segure um pouquinho, solte um pouquinho', 'Suba sobre o muro, depois desça'] },
];
const fase = (k) => ({ nome: 'Primeiros passos', musica: 0, bpm: 92, papel: 0, objs: LICOES[k].objs() });
let selo = null, depois = null, vezes = 0;
function passos(ao) { depois = ao || (() => Jogo.vai('casa')); vezes = 0; Mus.liga(); Jogo.fecha(); Jogo.avisa('Afinando os instrumentos…', 0.9); const onde = Jogo.cena; let foi = false; const vamos = () => { if (!foi && Jogo.cena === onde) { foi = true; licao(0); } }; Promise.resolve(Mus.aquece(0)).then(vamos, vamos); setTimeout(vamos, 900); }
function licao(k) {
  const L = LICOES[k], f = fase(k), F = Arte.prepara(Fis.monta(f.objs), 0); if (L.exige) F.exige = 1; let erros = 0;
  if (!selo) { selo = document.createElement('div'); selo.id = 'ajTopo'; $('jogo').appendChild(selo); }
  selo.hidden = false; selo.innerHTML = `<span aria-label="Lição ${k + 1} de ${LICOES.length}">${LICOES.map((_, i) => `<i class="${i < k ? 'foi' : i === k ? 'aqui' : ''}"></i>`).join('')}</span><button>Pular lição</button>`; selo.querySelector('button').onclick = () => (k < LICOES.length - 1 ? licao(k + 1) : fim(true));
  Jogo.comeca(f, { F, livre: (J) => { if (J.s.morto) return; }, aoSair: sai, aoPausar: para,
    aoCair: () => { vezes++; const m = L.erro[Math.min(L.erro.length - 1, erros++ % L.erro.length)]; setTimeout(() => { if (selo && !selo.hidden) Jogo.diz(m, 6); }, 60); }, aoChegar: () => (k < LICOES.length - 1 ? licao(k + 1) : fim()),
    antes: (g, X, Y, v) => { const u = v.u, J = Jogo.J; for (const [a, b] of L.marca) { const x0 = X(a - 0.55), x1 = X(b + 0.55), y = Y(0), perto = J && J.s.cx > a - 0.6 && J.s.cx < b + 0.6; if (x1 < 0 || x0 > v.W) continue;
      g.save(); g.fillStyle = perto ? '#ffd866' : '#f0b93e'; g.strokeStyle = '#261613'; g.lineWidth = 3; g.beginPath(); const h = u * 0.34; if (g.roundRect) g.roundRect(x0, y - h * 0.4, x1 - x0, h, h / 2); else g.rect(x0, y - h * 0.4, x1 - x0, h); g.fill(); g.stroke(); // a mancha dourada: é aqui que o dedo encosta
      // seta e palavra: embaixo do chão; deitado não cabe, então vão para o alto, apontando para baixo
      const mx = Math.max(x0 + u * 0.4, Math.min((x0 + x1) / 2, x1 - u * 0.4)), cima = y + u * 2 > v.H, d = cima ? -1 : 1, my = cima ? Y(3.6) : y + u * 1.05, salto = v.calmo ? 0 : Math.abs(Math.sin(v.bat * Math.PI)) * u * 0.16 * d; g.beginPath(); g.moveTo(mx, my - u * 0.45 * d - salto); g.lineTo(mx + u * 0.34, my - salto); g.lineTo(mx - u * 0.34, my - salto); g.closePath(); g.fill(); g.stroke();
      const ty = my + (cima ? -u * 0.25 : u * 0.72) - salto; g.font = `900 ${Math.max(17, Math.round(u * 0.62))}px Londrina`; g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 5; g.strokeText(b - a > 1 ? 'Segure' : 'Toque', mx, ty); g.fillStyle = '#fff4dc'; g.fillText(b - a > 1 ? 'Segure' : 'Toque', mx, ty); g.restore(); } } });
  $('bPausa').innerHTML = ico('<path d="M8.5 5.5v13M15.5 5.5v13"/>'); $('bPausa').setAttribute('aria-label', 'Pausar'); Jogo.diz(L.diz, 7);
}
function para(J) { if (!J || J.pausa || J.fim) return; J.pausa = true; Mus.para(); Jogo.painel('<h2 id="pT">Primeiros passos</h2><p>São cinco lições curtinhas.</p><div class="acoes"><button class="principal" data-a="segue"><b>Continuar</b></button><button data-a="pula">Já sei jogar</button><button data-a="sai">Ir para a tela inicial</button></div>', { segue: () => { Jogo.fecha(); Jogo.segue(); }, pula: () => { Jogo.fecha(); fim(true); }, sai: () => { Jogo.fecha(); sai(); } }, false); }
const some = () => { if (selo) selo.hidden = true; };
function sai() { some(); dados().passos = dados().passos || 1; Jogo.guarda(); Jogo.vai('casa'); }
function fim(pulou) { some(); dados().passos = pulou ? 1 : 2; Jogo.guarda(); const ao = depois; if (pulou) return ao();
  Jogo.J.pausa = true; Jogo.painel(`<h2 id="pT">Aprendeu tudo!</h2><p>${vezes ? 'Tropeçar faz parte: aqui se tenta quantas vezes quiser.' : 'E sem cair nenhuma vez!'} O resto o caminho ensina.</p><p>Usa fone sem fio? Vale a pena acertar o som antes.</p><div class="acoes"><button class="principal" data-a="vai"><b>Vamos jogar</b></button><button data-a="som">Acertar o som</button></div>`, { vai: () => { Jogo.fecha(); ao(); }, som: () => { Jogo.fecha(); Jogo.vai('afina'); } }, false); }
new MutationObserver(() => { if ($('jogo').hidden) some(); }).observe($('jogo'), { attributes: true, attributeFilter: ['hidden'] });
Jogo.on((tipo, d) => { if (tipo === 'comecou' && selo && !(d.op && d.op.aoPausar === para)) some(); });
// quem nunca jogou e toca em Jogar passa primeiro pelas lições
const novato = () => !dados().passos && !S.minhas.length && !Object.keys(S.prog).some((i) => S.prog[i] && (S.prog[i].melhor || S.prog[i].brincou));

// ---------- acertar o som: bater junto com a batida ----------
const BPM = 92, SEG = 60 / BPM, QUER = 12; let A = null;
const relogio = () => { const ac = Mus.ac; return ac ? ac.currentTime - Math.min(0.12, ac.outputLatency || ac.baseLatency || 0) : 0; }; // mesma conta que o jogo faz
const mediana = (v) => { const o = [...v].sort((a, b) => a - b), n = o.length; return n ? (n % 2 ? o[n >> 1] : (o[n / 2 - 1] + o[n / 2]) / 2) : 0; };
// toques em segundos desde a primeira batida; devolve o atraso em milésimos, ou null se saiu espalhado demais
function calcula(toques) {
  const d = toques.map((t) => { const r = t / SEG, x = r - Math.floor(r); return (x > 0.78 ? x - 1 : x) * SEG * 1000; }), m = mediana(d), perto = d.filter((x) => Math.abs(x - m) < 90), esp = mediana(d.map((x) => Math.abs(x - m))); if (d.length < 6 || perto.length < d.length * 0.6 || esp > 55) return null;
  return { bruto: Math.round(mediana(perto)), atraso: Math.max(0, Math.min(300, Math.round(mediana(perto) / 10) * 10)), firmeza: Math.round(esp) };
}
const fala = (n) => (n < 30 ? 'Seu som está juntinho com o jogo.' : n < 90 ? 'Seu som chega um tiquinho depois.' : n < 180 ? 'Seu som chega atrasado, coisa comum em fone sem fio.' : 'Seu som chega bem atrasado. Deve ser fone ou caixa sem fio.');
function paraSom() { if (!A) return; clearInterval(A.bate); cancelAnimationFrame(A.quadro); Mus.cfg.efeitos = S.efeitos; Mus.volumes(); A = null; }
function ligaSom(ouve) { // agenda as batidas um pouco antes da hora
  paraSom(); if (!Mus.liga() && !Mus.ac) return false; Mus.para(); if (S.efeitos < 0.5) { Mus.cfg.efeitos = 0.9; Mus.volumes(); }
  A = { t0: Mus.ac.currentTime + 0.5, n: 0, toques: [], ouve }; const toca = () => { if (!A) return; const ac = Mus.ac; if (ac.state !== 'running') return; if (ac.currentTime - A.t0 > A.n * SEG + 0.5) A.n = Math.ceil((ac.currentTime - A.t0) / SEG); while (A.t0 + A.n * SEG < ac.currentTime + 0.35) { const dep = Math.max(0, A.t0 + A.n * SEG - ac.currentTime); Mus.efeito('pele', 0, 0.9, 0, dep); Mus.efeito('tamborim', 0, 0.5, 0, dep); A.n++; } }; A.bate = setInterval(toca, 90); toca(); return true;
}
function telaAfina(el) {
  paraSom(); el.innerHTML = `<section class="ajBloco"><p>Fone sem fio e caixinha de som atrasam a música. Bata junto com o que você <b>ouve</b> e o jogo se acerta sozinho.</p><button id="ajTambor" aria-label="Bater junto com a batida"><canvas></canvas><b>Tocar para começar</b></button><div id="ajConta" aria-hidden="true">${'<i></i>'.repeat(QUER)}</div><div id="ajDiz" role="status"></div></section>
  <section class="ajBloco"><h3>Ajuste na mão</h3><p>Se o desenho parecer adiantado em relação ao som, aumente.</p><div class="ajMais"><button class="redondo" id="ajMenos" aria-label="Diminuir 10 milésimos">${ico('<path d="M6 12h12"/>')}</button><b id="ajVal"></b><button class="redondo" id="ajSoma" aria-label="Aumentar 10 milésimos">${ico('<path d="M6 12h12M12 6v12"/>')}</button></div><button id="ajProva">Ver o som e o desenho juntos</button><canvas id="ajPalco" hidden></canvas></section>`;
  const b = $('ajTambor'), cv = b.querySelector('canvas'), mostra = () => { $('ajVal').textContent = S.atraso ? S.atraso + ' milésimos' : 'Sem atraso'; }, conta = (n) => [...$('ajConta').children].forEach((x, i) => x.classList.toggle('sim', i < n)); Arte.mostra(cv, { pele: S.pele, chapeu: S.chapeu }, 132); mostra();
  const muda = (q) => { S.atraso = Math.max(0, Math.min(300, (S.atraso || 0) + q)); Jogo.guarda(); mostra(); }; $('ajMenos').onclick = () => muda(-10); $('ajSoma').onclick = () => muda(10);
  let trava = 0; b.addEventListener('pointerdown', (e) => {
    e.preventDefault(); if (performance.now() < trava) return; const atrasoToque = Math.max(0, Math.min(0.1, (performance.now() - e.timeStamp) / 1000)) || 0; b.classList.remove('bate'); void b.offsetWidth; b.classList.add('bate');
    if (!A || !A.ouve) { $('ajPalco').hidden = true; $('ajProva').textContent = 'Ver o som e o desenho juntos'; if (!ligaSom(true)) return Jogo.avisa('Este aparelho não ligou o som. Confira o volume.'); $('ajDiz').textContent = ''; b.querySelector('b').textContent = 'Bata junto com o som'; conta(0); return; }
    if (Mus.ac.state !== 'running') return; const t = relogio() - atrasoToque - A.t0; if (t < SEG * 0.6) return; A.toques.push(t); conta(A.toques.length); if (A.toques.length < QUER) return;
    const r = calcula(A.toques.slice(2)); paraSom(); trava = performance.now() + 900; b.querySelector('b').textContent = 'Bater de novo'; conta(0);
    if (!r) { $('ajDiz').innerHTML = '<p><b>As batidas saíram espalhadas.</b> Não mudei nada. Ouça umas três batidas antes e tente de novo.</p>'; return; }
    const antes = S.atraso || 0; S.atraso = r.atraso; dados().som = { m: r.bruto, f: r.firmeza }; Jogo.guarda(); mostra(); $('ajDiz').innerHTML = `<p><b>${fala(r.atraso)}</b> ${r.atraso ? 'Acertei em ' + r.atraso + ' milésimos' : 'Não precisa de ajuste'}${antes !== r.atraso ? ' (antes: ' + (antes || 'sem atraso') + ')' : ''}.</p>`; });
  b.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); b.dispatchEvent(new PointerEvent('pointerdown', { cancelable: true })); } });
  $('ajProva').onclick = () => { const p = $('ajPalco'); if (!p.hidden) { p.hidden = true; paraSom(); $('ajProva').textContent = 'Ver o som e o desenho juntos'; return; } b.querySelector('b').textContent = 'Tocar para começar'; conta(0); if (!ligaSom(false)) return Jogo.avisa('Este aparelho não ligou o som. Confira o volume.'); p.hidden = false; $('ajProva').textContent = 'Parar'; p.scrollIntoView({ block: 'nearest' }); palco(p); };
}
function palco(c) { // o pandeiro pousa na linha exatamente quando a batida deve soar
  const eu = A; (function gira() { if (A !== eu || !eu || Jogo.cena !== 'afina') return; eu.quadro = requestAnimationFrame(gira); const { g, W, H } = Jogo.ajusta(c), b = (relogio() - eu.t0 - (S.atraso || 0) / 1000) / SEG, f = b - Math.floor(b), r = 24, chao = H - 26, y = chao - r - 4 * f * (1 - f) * (H - 26 - r * 2 - 10), am = f < 0.1 ? 1 - f / 0.1 : f > 0.94 ? (f - 0.94) / 0.06 : 0, k = Arte.PAPEIS[0];
    g.clearRect(0, 0, W, H); g.fillStyle = am > 0.2 ? '#f0b93e' : '#b8502f'; g.fillRect(0, chao, W, 26); g.fillStyle = k.tinta; g.fillRect(0, chao, W, 4); Arte.jogador(g, { modo: 'pandeiro', g: 1, vy: 0, y: 0, chao: 1 }, W / 2, y, r / 0.47, Arte.PELES[S.pele] || Arte.PELES[0], 0, b, b * 1.2, { sx: 1 + am * 0.14, sy: 1 - am * 0.16, boca: 'canta', olho: 1, chapeu: S.chapeu || 0 }); })();
}

// ---------- cópia do progresso ----------
const lido = (txt) => { const m = /PPS1\.([\w+/=]+)/.exec(String(txt || '').replace(/\s+/g, '')); if (!m) return null; try { const o = JSON.parse(decodeURIComponent(escape(atob(m[1])))); return o && typeof o === 'object' && !Array.isArray(o) && o.prog && typeof o.prog === 'object' && !Array.isArray(o.prog) ? o : null; } catch (e) { return null; } };
function resumoDe(o) { const bits = (n) => (n & 1) + (n >> 1 & 1) + (n >> 2 & 1); let est = 0, ok = 0; for (const i in o.prog) if (/^\d+$/.test(i) && +i < 32) { const p = o.prog[i] || {}; est += bits(p.est | 0); if (p.melhor >= 100) ok++; } const n = (Array.isArray(o.minhas) ? o.minhas : []).filter((f) => f && Fis.le(f.codigo)).length; return `${ok} ${ok === 1 ? 'folheto completo' : 'folhetos completos'}, ${est} ${est === 1 ? 'estrela' : 'estrelas'} e ${n} ${n === 1 ? 'fase criada ou guardada' : 'fases criadas ou guardadas'}`; }
const nomeArq = () => { const d = new Date(); return `pula-pandeiro-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}.txt`; };
function guardou() { dados().copia = Date.now(); Jogo.guarda(); }
async function arquivo() {
  const txt = 'Cópia do progresso do Pula Pandeiro. Para trazer de volta: Ajuda, Trazer uma cópia.\n' + Jogo.exporta(), b = new Blob([txt], { type: 'text/plain' }); let f = null; try { f = new File([b], nomeArq(), { type: 'text/plain' }); } catch (e) { /* navegador antigo */ }
  if (f && navigator.canShare && navigator.canShare({ files: [f] }) && matchMedia('(pointer: coarse)').matches) { try { await navigator.share({ files: [f], title: 'Cópia do Pula Pandeiro' }); guardou(); return Jogo.avisa('Cópia pronta. Guarde num lugar que você ache depois.'); } catch (e) { if (e && e.name === 'AbortError') return; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = nomeArq(); document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); guardou(); Jogo.avisa('Arquivo guardado nos seus downloads.');
}
async function copia() { const t = Jogo.exporta(); try { await navigator.clipboard.writeText(t); guardou(); Jogo.avisa('Texto copiado. Cole numa conversa com você mesmo ou nas notas.'); } catch (e) { Jogo.painel('<h2 id="pT">Copie este texto</h2><textarea readonly id="ajTx" aria-label="Cópia do progresso"></textarea>', {}); $('ajTx').value = t; $('ajTx').select(); } }
function traz() {
  Jogo.painel('<h2 id="pT">Trazer uma cópia</h2><p>Escolha o arquivo que você guardou ou cole o texto aqui.</p><input type="file" id="ajArq" accept=".txt,text/plain" hidden><textarea id="ajTx" aria-label="Texto da cópia"></textarea><p id="ajErro" role="alert" hidden></p><div class="acoes"><button data-a="arq">Escolher o arquivo</button><button class="principal" data-a="ok"><b>Conferir</b></button></div>', { arq: () => $('ajArq').click(), ok: () => ve($('ajTx').value) });
  $('ajArq').onchange = async () => { const f = $('ajArq').files[0]; if (!f) return; if (f.size > 6e6) return ve(''); try { ve(await f.text()); } catch (e) { ve(''); } };
}
function ve(txt) {
  const o = lido(txt); if (!o) { $('ajErro').textContent = 'Isso não parece uma cópia do Pula Pandeiro. Confira se veio inteira. Nada foi mudado.'; $('ajErro').hidden = false; return; }
  Jogo.painel(`<h2 id="pT">Trazer esta cópia?</h2><p><b>Na cópia:</b> ${resumoDe(o)}.</p><p><b>Neste aparelho:</b> ${resumoDe(S)}.</p><p>Fases e estrelas se somam: fica sempre o melhor de cada. A aparência e os ajustes passam a ser os da cópia.</p><div class="acoes"><button data-a="nao">Deixar como está</button><button class="principal" data-a="sim"><b>Trazer a cópia</b></button></div>`, { nao: () => Jogo.fecha(), sim: () => { const des = JSON.parse(JSON.stringify(S.desafios || {})), som = S.atraso; const ok = Jogo.importa(txt); if (ok) { S.atraso = som; if (raiz.Desafios) Desafios.junta(des); Jogo.guarda(); } Jogo.fecha(); Jogo.vai(ok ? 'casa' : 'ajuda'); Jogo.avisa(ok ? 'Tudo de volta! Bom jogo.' : 'Não consegui abrir esta cópia. Nada foi mudado.', 4); } });
}

// ---------- a tela de ajuda ----------
const FORMAS = [
  ['pandeiro', 'Pandeiro', 'Toque para pular. Segure para pular em toda batida.'], ['pipa', 'Pipa', 'Segure para subir, solte para descer.'], ['piao', 'Pião', 'Cada toque troca o chão pelo teto.'], ['peteca', 'Peteca', 'Cada toque é uma palmada para cima.'],
  ['sapo', 'Sapo', 'Segure para encher e solte para saltar. Mais tempo, mais alto.'], ['perna', 'Perna de pau', 'Segure para ficar alto. O que é baixo passa por baixo.'], ['boi', 'Boi', 'Toque pertinho da cerca: a cabeçada quebra a madeira.'], ['boto', 'Boto', 'Segure para mergulhar. Solte e ele salta da água.'],
  ['prisma', 'Prisma', 'Cada toque pula e troca a cor. Só passa na luz igual à sua.'], ['gemeos', 'Gêmeos', 'Segure e os dois se afastam. Solte e se juntam no meio.'], ['satelite', 'Satélite', 'Ele gira sozinho. Cada toque inverte o giro.'], ['dobra', 'Dobra', 'Cada toque salta para o próximo dos três andares.'],
];
function telaAjuda(el) {
  const c = dados().copia; el.innerHTML = `<section class="ajBloco"><h3>Aprender</h3><p>Cinco lições curtinhas, sem pressa.</p><button class="principal" id="ajP"><b>Primeiros passos</b></button></section>
  <section class="ajBloco"><h3>Som no tempo</h3><p>${S.atraso ? 'Ajustado em ' + S.atraso + ' milésimos.' : 'Usa fone sem fio? Acerte aqui.'}</p><button id="ajS">Acertar o som</button></section>
  <section class="ajBloco ajLarga"><h3>As doze formas</h3><div class="ajFormas">${FORMAS.map(([, n, t]) => `<div><canvas></canvas><p><b>${n}</b>${t}</p></div>`).join('')}</div></section>
  <section class="ajBloco ajLarga"><h3>Guardar meu progresso</h3><p>Tudo fica só neste aparelho. Faça uma cópia para não perder se trocar de celular.${c ? ' Última cópia: ' + new Date(c).toLocaleDateString('pt-BR') + '.' : ''}</p><div class="ajBotoes"><button id="ajG" class="principal"><b>Guardar cópia</b></button><button id="ajC">Copiar em texto</button><button id="ajT">Trazer uma cópia</button></div></section>
  <section class="ajBloco ajLarga"><h3>Sobre o jogo</h3><p>Pula Pandeiro é um pandeiro que saiu do cordel e foi parar em outro mundo: maracatu, frevo, coco e baião, em planetas que não existem. Tudo anda na batida, então ouvir ajuda tanto quanto olhar.</p><p>Está difícil? No folheto, escolha <b>Treinar</b> para voltar de perto ou <b>Brincar</b> para seguir sem cair.</p></section>`;
  $('ajP').onclick = () => passos(); $('ajS').onclick = () => Jogo.vai('afina'); $('ajG').onclick = arquivo; $('ajC').onclick = copia; $('ajT').onclick = traz;
  [...el.querySelectorAll('.ajFormas canvas')].forEach((cv, i) => Arte.mostra(cv, { pele: S.pele, chapeu: S.chapeu, modo: FORMAS[i][0] }, 72));
}
const tA = Jogo.novaTela('ajuda', 'Ajuda', telaAjuda), tS = Jogo.novaTela('afina', 'Acertar o som', telaAfina); tA.classList.add('ajRola'); tS.classList.add('ajRola');
new MutationObserver(() => { if ($('afina').hidden) paraSom(); }).observe($('afina'), { attributes: true, attributeFilter: ['hidden'] }); document.addEventListener('visibilitychange', () => { if (document.hidden && A) { paraSom(); if (Jogo.cena === 'afina') telaAfina(tS); } });
const vaiAjuda = { id: 'ajuda', nome: 'Ajuda', svg: ico('<circle cx="12" cy="12" r="9"/><path d="M9.4 9.4a2.7 2.7 0 115 1.6c-.6.9-2.4 1.3-2.4 2.9M12 17.4v.1"/>'), ao: () => Jogo.vai('ajuda') };
Jogo.atalho({ ...vaiAjuda, id: 'ajuda2', nome: 'Ajuda e cópia do progresso', onde: 'ajustes' }); Jogo.atalho({ id: 'afina', nome: 'Acertar o som pelo toque', onde: 'ajustes', svg: ico('<path d="M4 10v4h3l5 4V6l-5 4zM16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11"/>'), ao: () => Jogo.vai('afina') }); Jogo.atalho(vaiAjuda);
raiz.Ajuda = { passos, calcula, lido, resumoDe, LICOES, fase, novato };
})(window);
