// Base comum dos protótipos: tela, toque, som, recorde, partículas e telas de início e fim.
(function (G) {
'use strict';
const W = 390; let H = 780, esc = 1, dpr = 1;
const $ = s => document.querySelector(s), clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
const le = (k, d) => { try { const v = localStorage.getItem('novos.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, grava = (k, v) => { try { localStorage.setItem('novos.' + k, JSON.stringify(v)); } catch (e) {} };
const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;

// ---------- som ----------
let ac = null, sai, ruido, mudo = le('mudo', false);
function acorda() {
  if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch (e) {}
    ac = new A(); const k = ac.createDynamicsCompressor(); k.connect(ac.destination); sai = ac.createGain(); sai.gain.value = .5; sai.connect(k);
    ruido = ac.createBuffer(1, ac.sampleRate * .5, ac.sampleRate); const d = ruido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  if (ac.state !== 'running') ac.resume().catch(() => {});
}
const pode = () => ac && !mudo && ac.state === 'running';
function nota(f, dur, vol = .2, tipo = 'triangle', f2, at = 0) { if (!pode()) return; const t = ac.currentTime + .005 + at, o = ac.createOscillator(), g = ac.createGain(); o.type = tipo; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g); g.connect(sai); o.start(t); o.stop(t + dur + .03); }
function chia(freq, dur, vol = .2, at = 0) { if (!pode()) return; const t = ac.currentTime + .005 + at, s = ac.createBufferSource(), q = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = ruido; q.type = 'bandpass'; q.frequency.value = freq; q.Q.value = .9; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur); s.connect(q); q.connect(g); g.connect(sai); s.start(t, 0, Math.min(.49, dur)); }
const hz = m => 440 * Math.pow(2, (m - 69) / 12);
const som = {
  nota, chia, toque: () => nota(620, .06, .1, 'sine', 820), ponto: (n = 0) => { nota(hz(76 + Math.min(12, n)), .1, .16); nota(hz(83 + Math.min(12, n)), .2, .16, 'triangle', 0, .07); },
  festa: () => [0, 4, 7, 12, 16].forEach((d, i) => nota(hz(67 + d), .3, .18, 'triangle', 0, i * .08)), erro: () => { nota(220, .25, .22, 'sawtooth', 80); chia(700, .15, .25); },
  fim: () => [72, 69, 65, 60].forEach((m, i) => nota(hz(m), .35, .18, 'triangle', 0, i * .15)), baque: () => { nota(150, .18, .4, 'sine', 50); chia(500, .1, .3); },
};
const treme = ms => { try { navigator.vibrate && !mudo && navigator.vibrate(ms); } catch (e) {} };

// ---------- efeitos ----------
let parts = [], textos = [], tremor = 0;
const fx = {
  solta(x, y, n, cor, v = 160, o = {}) { if (calmo) n = Math.ceil(n / 4); for (let i = 0; i < n && parts.length < 260; i++) { const a = rnd(6.283), s = rnd(.25, 1) * v; parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - (o.sobe || 0), g: o.g === undefined ? 380 : o.g, t: 0, d: rnd(.4, .9) * (o.d || 1), r: rnd(2, 5) * (o.r || 1), c: Array.isArray(cor) ? cor[Math.random() * cor.length | 0] : cor, a: rnd(6), va: rnd(-9, 9) }); } },
  texto(x, y, s, cor = '#fff', tam = 26) { for (const o of textos) if (o.t < .9 && Math.abs(o.y - o.t * 26 - y) < 27) y = o.y - o.t * 26 - 29; const m = medeTexto(s, tam) / 2 + 12; if (m * 2 > W) tam *= W / m / 2; textos.push({ x: m * 2 > W ? W / 2 : clamp(x, m, W - m), y: Math.max(y, 112), s, cor, tam, t: 0 }); if (textos.length > 8) textos.shift(); },
  treme(v) { if (!calmo) tremor = Math.max(tremor, v); },
  passo(dt) { tremor = Math.max(0, tremor - dt * 26); parts = parts.filter(p => (p.t += dt) < p.d); for (const p of parts) { p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.va * dt; } textos = textos.filter(t => (t.t += dt) < 1.25); },
  parts(c) { for (const p of parts) { c.save(); c.globalAlpha = 1 - p.t / p.d; c.translate(p.x, p.y); c.rotate(p.a); c.fillStyle = p.c; c.fillRect(-p.r, -p.r * .6, p.r * 2, p.r * 1.2); c.restore(); } },
  textos(c) { for (const t of textos) { const k = Math.min(1, t.t * 9); c.globalAlpha = clamp((1.25 - t.t) * 3, 0, 1); escreve(c, t.s, t.x, t.y - t.t * 26, t.tam * (1.35 - .35 * k), t.cor); c.globalAlpha = 1; } },
  cala() { textos = []; },
  limpa() { parts = []; textos = []; tremor = 0; },
};
const mc = document.createElement('canvas').getContext('2d'), medeTexto = (s, tam) => { mc.font = `${tam}px Bungee,Gabarito,sans-serif`; return mc.measureText(s).width; };
function escreve(c, s, x, y, tam, cor = '#fff', al = 'center') { c.font = `${tam}px Bungee,Gabarito,sans-serif`; c.textAlign = al; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = tam * .24; c.strokeStyle = 'rgba(12,14,32,.9)'; c.strokeText(s, x, y); c.fillStyle = cor; c.fillText(s, x, y); }

// ---------- jogo ----------
const SVG = { volta: '<path d="M15 5l-7 7 7 7"/>', pausa: '<path d="M8 5v14M16 5v14"/>', som: '<path d="M4 10v4h4l5 4V6L8 10zM17 9q3 3 0 6"/>', mudo: '<path d="M4 10v4h4l5 4V6L8 10zM17 9l4 6M21 9l-4 6"/>' };
const icone = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${SVG[n]}</svg>`;
function Jogo(def) {
  const pal = $('#palco'); pal.innerHTML = `<canvas></canvas><div id="hud"><a class="bt ic vt" href="../" aria-label="Voltar para a Vitrine de jogos">${icone('volta')}<span>Vitrine</span></a><div class="val"></div><button class="ic" id="bs" aria-label="Ligar ou desligar o som">${icone(mudo ? 'mudo' : 'som')}</button><button class="ic" id="bp" aria-label="Pausar">${icone('pausa')}</button></div><div id="tela"></div>`;
  const cv = pal.querySelector('canvas'), c = cv.getContext('2d'), tela = $('#tela'), val = $('#hud .val');
  let estado = 'inicio', ant = 0, vagar = 1, congela = 0, hudAnt = '';
  const J = { estado: () => estado, def };
  function mede() { const h = innerHeight, w = Math.min(innerWidth, h * .64); pal.style.width = w + 'px'; pal.classList.toggle('larga', innerWidth > 500); esc = w / W; H = h / esc; dpr = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); K.H = H; if (def.mede) def.mede(); }
  function abre(html, cheia) { tela.innerHTML = html; tela.className = cheia ? 'cheia' : ''; tela.hidden = false; $('#bp').style.visibility = 'hidden'; }
  // metas: três por vez, em ordem; a ordem da lista fica salva, então só acrescente no fim
  const metas = def.metas || [], feitas = new Set(le('metas.' + def.id, [])); let ativas = [], agora = new Set(), relo = 0;
  const escolhe = () => { agora = new Set(); ativas = metas.map((_, i) => i).filter(i => !feitas.has(i)).slice(0, 3); };
  function confere(calado) { for (const i of ativas) if (!agora.has(i) && metas[i].v() >= metas[i].n) { agora.add(i); feitas.add(i); grava('metas.' + def.id, [...feitas]); if (!calado) { fx.texto(W / 2, H * .24, 'Meta cumprida!', '#ffe14a', 26); som.ponto(9); treme(25); } } }
  const titulo = () => def.titulos[feitas.size >= metas.length ? 3 : feitas.size >= 6 ? 2 : feitas.size >= 3 ? 1 : 0];
  function quadroMetas(fim) { if (!metas.length) return ''; if (!ativas.length) return `<div class="metas"><b>${titulo()}: todas as metas cumpridas!</b></div>`;
    return `<div class="metas"><b>${fim && agora.size ? 'Meta cumprida!' : 'Suas metas'}<i>${titulo()}, ${feitas.size} de ${metas.length}</i></b>${ativas.map(i => { const q = metas[i], ok = agora.has(i), a = Math.min(q.n, Math.floor(q.v())); return `<span class="${ok ? 'ok' : ''}">${q.t}${ok || estado === 'inicio' || q.n < 2 ? '' : `<em>${a} de ${q.n}</em>`}</span>`; }).join('')}</div>`; }
  function recorde() { return le('rec.' + def.id, 0); }
  function comeca() { acorda(); som.toque(); fx.limpa(); vagar = 1; congela = 0; def.novo(); escolhe(); grava('jogou.' + def.id, 1); estado = 'jogo'; tela.hidden = true; $('#bp').style.visibility = ''; }
  function inicio() { estado = 'inicio'; escolhe(); const r = recorde(), ja = metas.length && le('jogou.' + def.id, r); abre(`<h1>${def.nome}</h1>${ja ? quadroMetas() : `<p>${def.como}</p>`}${r ? `<p class="rec">Seu recorde: ${def.mostra ? def.mostra(r) : r}</p>` : ''}<button id="vai">Jogar</button>`); $('#vai').onclick = comeca; }
  function fim(pontos, frase) { if (estado !== 'jogo') return; confere(true); estado = 'fim'; const r = recorde(), novo = pontos > r; if (novo) grava('rec.' + def.id, pontos); novo || agora.size ? som.festa() : som.fim(); const f = def.mostra || (x => x), metasFim = quadroMetas(true);
    setTimeout(() => { fx.cala(); abre(`<p class="rec">${novo && r ? 'Novo recorde!' : def.unidade}</p><div class="placar">${f(pontos)}</div><p>${frase}</p>${novo ? '' : `<p>Seu recorde: ${f(r)}</p>`}${metasFim}<button id="vai">Jogar de novo</button><div class="fila"><a class="bt sec" href="../">Vitrine</a></div>`, !def.fimBaixo); $('#vai').onclick = comeca; }, def.espera || (def.fimBaixo ? 1500 : 650)); }
  function pausa() { if (estado !== 'jogo') return; estado = 'pausa'; abre('<h1>Pausa</h1><p>' + def.como + '</p>' + quadroMetas() + '<button id="vai">Continuar</button><div class="fila"><button class="sec" id="re">Recomeçar</button><a class="bt sec" href="../">Vitrine</a></div>', true); $('#vai').onclick = () => { acorda(); estado = 'jogo'; tela.hidden = true; $('#bp').style.visibility = ''; }; $('#re').onclick = comeca; }
  $('#bp').onclick = pausa; $('#bs').onclick = () => { mudo = !mudo; grava('mudo', mudo); acorda(); $('#bs').innerHTML = icone(mudo ? 'mudo' : 'som'); if (!mudo) som.toque(); };
  let dedo = null; const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / esc, (e.clientY - r.top) / esc]; };
  cv.addEventListener('pointerdown', e => { e.preventDefault(); if (dedo !== null && !def.ultimoDedo || estado !== 'jogo') return; dedo = e.pointerId; try { cv.setPointerCapture(dedo); } catch (x) {} acorda(); def.desce && def.desce(...pos(e)); });
  cv.addEventListener('pointermove', e => { if (e.pointerId === dedo && estado === 'jogo') def.move && def.move(...pos(e)); });
  const solta = e => { if (e.pointerId !== dedo) return; dedo = null; def.sobe && def.sobe(...pos(e)); };
  cv.addEventListener('pointerup', solta); cv.addEventListener('pointercancel', solta);
  document.addEventListener('touchmove', e => e.preventDefault(), { passive: false }); document.addEventListener('contextmenu', e => e.preventDefault());
  document.addEventListener('visibilitychange', () => { if (document.hidden) { pausa(); if (ac) ac.suspend().catch(() => {}); } else if (ac) ac.resume().catch(() => {}); });
  addEventListener('keydown', e => { if (e.key === 'Escape') pausa(); else if (def.tecla && estado === 'jogo' && def.tecla(e.key, true, e.repeat)) e.preventDefault(); }); addEventListener('keyup', e => def.tecla && def.tecla(e.key, false));
  addEventListener('resize', mede);
  function hud() { const h = def.hud().map(([k, v]) => `<span>${v}<small>${k}</small></span>`).join(''); if (h !== hudAnt) val.innerHTML = hudAnt = h; }
  function avanca(dt) { if (congela > 0) { congela -= dt; return; } dt *= vagar; if (estado === 'jogo') { def.passo(dt); if (estado === 'jogo' && (relo -= dt) < 0) { relo = .25; confere(); } } else if (def.ocioso && estado !== 'pausa') def.ocioso(dt); fx.passo(dt); }
  function desenha() { const k = cv.width / W; c.setTransform(k, 0, 0, k, 0, 0); if (tremor > 0) c.translate(rnd(-tremor, tremor), rnd(-tremor, tremor)); def.desenha(c); hud(); }
  function quadro(t) { const dt = Math.min(.04, (t - ant) / 1000 || 0); ant = t; if (!J.manual) { avanca(dt); desenha(); } requestAnimationFrame(quadro); }
  Object.assign(J, { fim, comeca, pausa, vagar: v => { vagar = v; }, congela: s => { if (!calmo) congela = s; }, simula(seg, f) { J.manual = true; for (let i = 0; i < seg * 60 && estado === 'jogo'; i++) { f && f(i / 60); avanca(1 / 60); } desenha(); J.manual = false; } });
  mede(); def.novo(); inicio(); requestAnimationFrame(quadro); if (document.fonts) document.fonts.load('20px Bungee');
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
  return G.J = J;
}
// iPhone antigo (antes do iOS 16) não tem roundRect
if (!CanvasRenderingContext2D.prototype.roundRect) { const rr = function (x, y, w, h, r = 0) { r = Math.max(0, Math.min(+(Array.isArray(r) ? r[0] : r) || 0, Math.abs(w) / 2, Math.abs(h) / 2)); this.moveTo(x + r, y); this.arcTo(x + w, y, x + w, y + h, r); this.arcTo(x + w, y + h, x, y + h, r); this.arcTo(x, y + h, x, y, r); this.arcTo(x, y, x + w, y, r); this.closePath(); }; CanvasRenderingContext2D.prototype.roundRect = rr; if (window.Path2D && !Path2D.prototype.roundRect) Path2D.prototype.roundRect = rr; }
// Desenho feito uma vez e guardado: deixa a cena rica sem pesar no celular.
function sprite(w, h, f, e = 2) { const s = document.createElement('canvas'); s.width = Math.ceil(w * e); s.height = Math.ceil(h * e); const c = s.getContext('2d'); c.scale(e, e); f(c); s.w = w; s.h = h; return s; }
const poe = (c, s, x, y, k = 1) => c.drawImage(s, x, y, s.w * k, s.h * k);
const sorteio = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const degrade = (c, x0, y0, x1, y1, ...cs) => { const g = c.createLinearGradient(x0, y0, x1, y1); cs.forEach((k, i) => g.addColorStop(i / (cs.length - 1), k)); return g; };
const luz = (r, cor, a = 1) => sprite(r * 2, r * 2, c => { const g = c.createRadialGradient(r, r, 0, r, r, r); g.addColorStop(0, `rgba(${cor},${a})`); g.addColorStop(.35, `rgba(${cor},${a * .42})`); g.addColorStop(1, `rgba(${cor},0)`); c.fillStyle = g; c.fillRect(0, 0, r * 2, r * 2); }, 1);
const nuvem = (sem, claro, escuro) => sprite(190, 84, c => { const R = sorteio(sem), b = Array.from({ length: 11 }, (_, i) => [24 + i * 14, 54 - Math.sin(i / 10 * Math.PI) * 22 * (.6 + R() * .6), 12 + Math.sin(i / 10 * Math.PI) * 16 * (.7 + R() * .5)]); c.fillStyle = escuro; b.forEach(([x, y, r]) => { c.beginPath(); c.arc(x, y + 5, r, 0, 7); c.fill(); }); c.fillStyle = claro; b.forEach(([x, y, r]) => { c.beginPath(); c.arc(x - 1, y - 2, r * .88, 0, 7); c.fill(); }); c.globalCompositeOperation = 'destination-out'; c.fillStyle = degrade(c, 0, 56, 0, 80, 'rgba(0,0,0,0)', '#000'); c.fillRect(0, 52, 190, 32); });
const vinheta = (c, a = .34) => { const g = c.createRadialGradient(W / 2, H * .46, H * .3, W / 2, H * .5, H * .72); g.addColorStop(0, 'rgba(8,8,28,0)'); g.addColorStop(1, `rgba(8,8,28,${a})`); c.fillStyle = g; c.fillRect(-14, -14, W + 28, H + 28); };
const K = { sprite, poe, sorteio, degrade, luz, nuvem, vinheta, W, H, clamp, lerp, rnd, le, grava, som, treme, fx, escreve, Jogo, calmo, icone, acorda, mudo: v => { if (v !== undefined) { mudo = v; grava('mudo', v); } return mudo; } };
G.K = K;
})(window);
