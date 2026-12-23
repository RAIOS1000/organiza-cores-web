// Desenho da arena: corredor da repartição, inimigos, tiros e efeitos.
const Arte = (() => {
  const TRACO = '#1b1633', IMG = {};
  for (const k of ['caramelo', 'coffee', 'slipper', 'badge', 'gem']) { IMG[k] = new Image(); IMG[k].src = 'img/' + k + '.png'; }
  const SPR = { cafe: 'coffee', chinelo: 'slipper', escudo: 'badge', cristal: 'gem' };
  let tela, x, w = 300, h = 200, dpr = 1, fundo = null, chave = '';
  const fx = []; let treme = 0, ataque = 0;
  function liga(el) { tela = el; x = el.getContext('2d'); }
  function mede() {
    const r = tela.parentElement.getBoundingClientRect(); w = Math.max(50, Math.round(r.width)); h = Math.max(50, Math.round(r.height));
    dpr = Math.min(2, window.devicePixelRatio || 1); const W = Math.round(w * dpr), H = Math.round(h * dpr);
    if (tela.width !== W || tela.height !== H) { tela.width = W; tela.height = H; }
  }
  // mundo (360 x 220 até o balcão) para a tela
  const base = () => h - 62, topo = 12;
  const px = (vx) => vx / 360 * w, py = (vy) => topo + vy / 220 * (base() - topo), esc = () => Math.min(w / 360, Math.max(0.7, h / 330)) * 1.12;
  const mundo = (sx, sy) => [sx / w * 360, (sy - topo) / (base() - topo) * 220];
  function cheio(c, f, p, l) { c.beginPath(); p(c); if (f) { c.fillStyle = f; c.fill(); } if (l !== 0) { c.lineWidth = l || 2.2; c.strokeStyle = TRACO; c.lineJoin = 'round'; c.stroke(); } }
  const caixa = (a, b, c, d, r) => (k) => { if (k.roundRect) k.roundRect(a, b, c, d, r); else k.rect(a, b, c, d); };

  function cenario(luta) {
    const k = w + 'x' + h + luta; if (k === chave) return fundo; chave = k;
    fundo = document.createElement('canvas'); fundo.width = w * dpr; fundo.height = h * dpr; const c = fundo.getContext('2d'); c.scale(dpr, dpr);
    // piso de ladrilho
    c.fillStyle = '#6d5fa3'; c.fillRect(0, 0, w, h);
    const t = Math.max(26, w / 9);
    for (let j = 0; j * t < h; j++) for (let i = 0; i * t < w; i++) if ((i + j) % 2) { c.fillStyle = '#645699'; c.fillRect(i * t, j * t, t, t); }
    // tapete da fila
    const m = w * 0.13; c.fillStyle = '#a8434f'; c.fillRect(m, 0, w - 2 * m, h); c.fillStyle = '#c25a60'; c.fillRect(m + 7, 0, w - 2 * m - 14, h); c.fillStyle = '#b54f58'; for (let y = 10; y < h; y += 34) c.fillRect(m + 7, y, w - 2 * m - 14, 12);
    // luz da porta em cima e sombra embaixo
    let g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(255,214,130,.5)'); g.addColorStop(0.35, 'rgba(255,214,130,0)'); g.addColorStop(1, 'rgba(27,22,51,.5)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    if (luta) {
      // pedestais com a fita da fila
      for (const lado of [m - 13, w - m + 13]) {
        c.strokeStyle = '#ffc531'; c.lineWidth = 4; c.beginPath(); let ant = null;
        for (let y = 26; y < h - 60; y += 64) { if (ant !== null) { c.moveTo(lado, ant); c.quadraticCurveTo(lado + (lado < w / 2 ? 7 : -7), (ant + y) / 2, lado, y); } ant = y; } c.stroke();
        for (let y = 26; y < h - 60; y += 64) { cheio(c, '#3a2f66', (k) => k.ellipse(lado, y + 9, 9, 4.5, 0, 0, 7)); cheio(c, '#d8d2ea', caixa(lado - 3, y - 9, 6, 18, 2)); cheio(c, '#ffc531', (k) => k.arc(lado, y - 10, 5, 0, 7)); }
      }
      // balcão
      const y = base() + 3; cheio(c, '#7a4422', caixa(-6, y + 8, w + 12, 70, 0)); cheio(c, '#d98d4a', caixa(-6, y, w + 12, 13, 4)); c.fillStyle = '#8f522b'; for (let i = 14; i < w; i += 46) c.fillRect(i, y + 20, 32, 40);
    }
    return fundo;
  }

  // Todos os inimigos são desenhados em volta de (0,0), com raio r
  function rosto(c, r, y, bravo) {
    const e = r * 0.36; for (const s of [-1, 1]) { c.fillStyle = '#fff'; c.beginPath(); c.ellipse(s * e, y, r * 0.23, r * 0.28, 0, 0, 7); c.fill(); c.fillStyle = TRACO; c.beginPath(); c.arc(s * e * 0.9, y + r * 0.06, r * 0.12, 0, 7); c.fill(); c.strokeStyle = TRACO; c.lineWidth = r * 0.13; c.lineCap = 'round'; c.beginPath(); c.moveTo(s * e * 1.75, y - r * 0.46); c.lineTo(s * e * 0.35, y - r * 0.24); c.stroke(); }
    c.beginPath(); if (bravo) { c.fillStyle = TRACO; c.ellipse(0, y + r * 0.55, r * 0.28, r * 0.2, 0, 0, 7); c.fill(); c.fillStyle = '#fff'; c.fillRect(-r * 0.2, y + r * 0.36, r * 0.13, r * 0.13); c.fillRect(r * 0.07, y + r * 0.36, r * 0.13, r * 0.13); } else { c.moveTo(-r * 0.24, y + r * 0.56); c.quadraticCurveTo(0, y + r * 0.36, r * 0.24, y + r * 0.56); c.lineWidth = r * 0.12; c.stroke(); }
  }
  function pes(c, r, f, cor) { for (const s of [-1, 1]) cheio(c, cor, (k) => k.ellipse(s * r * 0.42, r * 0.98 + Math.sin(f * 11 + (s > 0 ? 3.1 : 0)) * r * 0.14, r * 0.27, r * 0.16, 0, 0, 7), 2); }
  const BICHO = {
    papel(c, r, f) { pes(c, r, f, '#5a4a8f'); c.rotate(Math.sin(f * 7) * 0.09); cheio(c, '#fffdf4', (k) => { k.moveTo(-r * 0.78, -r); k.lineTo(r * 0.4, -r); k.lineTo(r * 0.8, -r * 0.6); k.lineTo(r * 0.78, r * 0.9); k.lineTo(-r * 0.78, r * 0.9); k.closePath(); }); cheio(c, '#d6cfe6', (k) => { k.moveTo(r * 0.4, -r); k.lineTo(r * 0.4, -r * 0.6); k.lineTo(r * 0.8, -r * 0.6); k.closePath(); }, 1.6); c.fillStyle = '#ff5b6b'; c.fillRect(-r * 0.58, -r * 0.8, r * 0.7, r * 0.14); rosto(c, r, -r * 0.1); },
    sino(c, r, f) { c.rotate(Math.sin(f * 13) * 0.22); for (const s of [-1, 1]) cheio(c, '#fff', (k) => k.ellipse(s * r * 1.05, -r * 0.35, r * 0.55, r * 0.28, s * (-0.5 + Math.sin(f * 24) * 0.35), 0, 7), 1.8); cheio(c, '#e08a00', (k) => k.arc(0, r * 0.9, r * 0.27, 0, 7)); cheio(c, '#ffc531', (k) => { k.moveTo(-r, r * 0.75); k.quadraticCurveTo(-r * 0.62, r * 0.3, -r * 0.66, -r * 0.2); k.bezierCurveTo(-r * 0.6, -r * 1.25, r * 0.6, -r * 1.25, r * 0.66, -r * 0.2); k.quadraticCurveTo(r * 0.62, r * 0.3, r, r * 0.75); k.closePath(); }); rosto(c, r * 0.88, -r * 0.15); },
    pasta(c, r, f) { pes(c, r, f, '#26375c'); c.rotate(Math.sin(f * 5) * 0.04); cheio(c, '#fffdf4', caixa(-r * 0.78, -r * 1.05, r * 1.6, r, 2)); cheio(c, '#dcd5ec', caixa(-r * 0.7, -r * 0.93, r * 1.6, r, 2), 1.5); cheio(c, '#4f7bd0', (k) => { k.moveTo(-r, -r * 0.72); k.lineTo(-r * 0.3, -r * 0.72); k.lineTo(-r * 0.12, -r * 0.5); k.lineTo(r, -r * 0.5); k.lineTo(r, r * 0.85); k.lineTo(-r, r * 0.85); k.closePath(); }); c.fillStyle = '#3a61ae'; c.fillRect(-r * 0.93, r * 0.6, r * 1.86, r * 0.2); rosto(c, r, -r * 0.02); },
    envelope(c, r, f) { pes(c, r, f, '#7a4422'); c.rotate(Math.sin(f * 6) * 0.07); cheio(c, '#f0b873', caixa(-r * 1.05, -r * 0.8, r * 2.1, r * 1.65, 3)); cheio(c, '#dd9b52', (k) => { k.moveTo(-r * 1.05, -r * 0.8); k.lineTo(0, -r * 0.18); k.lineTo(r * 1.05, -r * 0.8); k.closePath(); }); cheio(c, '#e0364d', (k) => k.arc(0, -r * 0.32, r * 0.24, 0, 7), 1.8); rosto(c, r * 0.92, r * 0.18); },
    carimbo(c, r, f) { const p = Math.abs(Math.sin(f * 3)); c.translate(0, -p * r * 0.16); cheio(c, '#c98343', (k) => k.arc(0, -r * 0.78, r * 0.42, 0, 7), 3); cheio(c, '#a86529', caixa(-r * 0.26, -r * 0.6, r * 0.52, r * 0.5, 4), 3); cheio(c, '#c98343', (k) => { k.moveTo(-r * 0.4, -r * 0.3); k.lineTo(r * 0.4, -r * 0.3); k.lineTo(r, r * 0.12); k.lineTo(r, r * 0.68); k.lineTo(-r, r * 0.68); k.lineTo(-r, r * 0.12); k.closePath(); }, 3); cheio(c, '#e0364d', caixa(-r * 1.06, r * 0.66, r * 2.12, r * 0.3, 4), 3); rosto(c, r * 0.8, r * 0.13, true); },
    dragao(c, r, f) {
      for (let i = 4; i > 0; i--) { c.save(); c.translate(Math.sin(f * 2.4 - i * 0.8) * r * 0.42, -i * r * 0.52); const q = r * (0.74 - i * 0.09); c.rotate(Math.sin(f * 2 - i) * 0.2); cheio(c, i % 2 ? '#fffdf4' : '#dcd5ec', caixa(-q, -q * 0.6, q * 2, q * 1.2, 4), 2.5); cheio(c, '#36b37a', (k) => { k.moveTo(-q * 0.25, -q * 0.6); k.lineTo(0, -q * 1.1); k.lineTo(q * 0.25, -q * 0.6); }, 2); c.restore(); }
      for (const s of [-1, 1]) { cheio(c, '#ffc531', (k) => { k.moveTo(s * r * 0.35, -r * 0.55); k.quadraticCurveTo(s * r * 0.55, -r * 1.15, s * r * 1.02, -r * 1.12); k.quadraticCurveTo(s * r * 0.85, -r * 0.8, s * r * 0.78, -r * 0.4); k.closePath(); }, 2.6); cheio(c, '#36b37a', (k) => { k.moveTo(s * r * 0.85, -r * 0.1); k.lineTo(s * r * 1.35, -r * 0.35 + Math.sin(f * 5) * 4); k.lineTo(s * r * 1.2, r * 0.3); k.lineTo(s * r * 0.85, r * 0.35); k.closePath(); }, 2.6); }
      cheio(c, '#dcd5ec', caixa(-r * 0.92, -r * 0.4, r * 1.84, r * 1.2, 9), 3); cheio(c, '#fffdf4', caixa(-r * 0.92, -r * 0.62, r * 1.84, r * 1.22, 9), 3); c.fillStyle = '#36b37a'; c.fillRect(-r * 0.7, -r * 0.52, r * 1.4, r * 0.1); rosto(c, r * 0.98, -r * 0.05, true);
    }
  };
  const quadros = {};
  // versão branca para o piscar do golpe, sem filtro (o Safari não tem)
  function branco(tipo, r) { const k = tipo + Math.round(r); if (quadros[k]) return quadros[k]; const t = Math.ceil(r * 5.6), q = document.createElement('canvas'); q.width = q.height = t; const c = q.getContext('2d'); c.translate(t / 2, t / 2 + r * 0.6); BICHO[tipo](c, r, 0); c.globalCompositeOperation = 'source-in'; c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#fff'; c.fillRect(0, 0, t, t); return (quadros[k] = q); }
  function bicho(b, s, gelo) {
    const r = b.d.r * s, X = px(b.x), Y = py(b.y);
    x.fillStyle = 'rgba(20,12,40,.32)'; x.beginPath(); x.ellipse(X, Y + r * 1.08, r * 0.95, r * 0.28, 0, 0, 7); x.fill();
    x.save(); x.translate(X, Y); BICHO[b.tipo](x, r, gelo ? 1 : b.fase); x.restore();
    if (b.dor > 0) { const q = branco(b.tipo, r); x.globalAlpha = Math.min(0.8, b.dor * 8); x.drawImage(q, X - q.width / 2, Y - q.height / 2 - r * 0.6); x.globalAlpha = 1; }
    if (gelo) { x.fillStyle = 'rgba(130,220,255,.5)'; x.strokeStyle = '#e6faff'; x.lineWidth = 2; x.beginPath(); caixa(X - r * 1.12, Y - r * 1.15, r * 2.24, r * 2.4, 7)(x); x.fill(); x.stroke(); }
    if (b.vida < b.max) { const L = r * 2, p = Math.max(0, b.vida / b.max), yb = Y - r * (b.tipo === 'dragao' ? 1.45 : 1.3) - 6; x.fillStyle = TRACO; x.fillRect(X - L / 2 - 1.5, yb - 1.5, L + 3, 7); x.fillStyle = p > 0.4 ? '#6fe59b' : '#ff6b7c'; x.fillRect(X - L / 2, yb, L * p, 4); }
  }
  function texto(t, X, Y, tam, cor) { x.font = '900 ' + tam + 'px Gabarito,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 4; x.lineJoin = 'round'; x.strokeStyle = TRACO; x.strokeText(t, X, Y); x.fillStyle = cor; x.fillText(t, X, Y); }
  function fagulha(vx, vy, cor, n, forca) { for (let i = 0; i < n && fx.length < 190; i++) { const a = Math.random() * 6.3, v = (30 + Math.random() * 110) * (forca || 1); fx.push({ k: 'p', x: px(vx), y: py(vy), vx: Math.cos(a) * v, vy: Math.sin(a) * v - 30, g: 190, cor, t: 0, dura: 0.35 + Math.random() * 0.3, r: 2 + Math.random() * 3.5, gira: Math.random() * 6 }); } }
  const numero = (vx, vy, t, cor, g) => { if (fx.length < 230) fx.push({ k: 't', x: px(vx) + Math.random() * 14 - 7, y: py(vy), vx: 0, vy: -46, g: 40, txt: t, cor, t: 0, dura: g ? 0.8 : 0.55, tam: g ? 20 : 15 }); };
  const raio = (vx, vy, crit) => fx.push({ k: 'r', x: px(vx), y: py(vy), t: 0, dura: 0.16, crit });
  const anel = (cor) => fx.push({ k: 'o', t: 0, dura: 0.45, cor });
  const toque = (sx, sy) => fx.push({ k: 'c', x: sx, y: sy, t: 0, dura: 0.25 });
  function efeitos(dt) {
    for (const f of fx) {
      f.t += dt; const p = 1 - f.t / f.dura; if (p <= 0) continue; x.globalAlpha = Math.min(1, p * 1.7);
      if (f.k === 'p') { f.vy += f.g * dt; f.x += f.vx * dt; f.y += f.vy * dt; x.fillStyle = f.cor; x.save(); x.translate(f.x, f.y); x.rotate(f.gira + f.t * 9); x.fillRect(-f.r, -f.r * 0.7, f.r * 2, f.r * 1.4); x.restore(); }
      else if (f.k === 't') { f.vy += f.g * dt; f.y += f.vy * dt; texto(f.txt, f.x, f.y, f.tam, f.cor); }
      else if (f.k === 'r') { x.strokeStyle = f.crit ? '#fff3b0' : '#ff7be5'; x.lineCap = 'round'; x.lineWidth = (f.crit ? 7 : 5) * p; x.beginPath(); x.moveTo(w / 2, base() - 8); x.lineTo(f.x, f.y); x.stroke(); x.strokeStyle = '#fff'; x.lineWidth = 2 * p; x.stroke(); }
      else if (f.k === 'o') { x.strokeStyle = f.cor; x.lineWidth = 7 * p; x.beginPath(); x.arc(w / 2, base() + 14, 24 + (1 - p) * (h * 0.6), Math.PI, 0); x.stroke(); }
      else if (f.k === 'c') { x.strokeStyle = '#fff'; x.lineWidth = 3; x.beginPath(); x.arc(f.x, f.y, 9 + (1 - p) * 24, 0, 7); x.stroke(); }
    }
    x.globalAlpha = 1; for (let i = fx.length - 1; i >= 0; i--) if (fx[i].t >= fx[i].dura) fx.splice(i, 1);
  }
  function heroi(X, Y, t, tempo) { const i = IMG.caramelo; if (!i.complete || !i.naturalWidth) return; const p = 1 + Math.sin(tempo * 4) * 0.02 - ataque * 0.07, l = t * (2 - p), a = t * p; x.drawImage(i, X - l / 2, Y - a, l, a); }

  function luta(g, dt, tempo) {
    x.setTransform(dpr, 0, 0, dpr, 0, 0); treme = Math.max(0, treme - dt); ataque = Math.max(0, ataque - dt * 6);
    x.drawImage(cenario(true), 0, 0, w, h); x.save(); if (treme > 0) x.translate((Math.random() - 0.5) * 22 * treme, (Math.random() - 0.5) * 22 * treme);
    const s = esc();
    if (g.gelo > 0) { x.fillStyle = 'rgba(120,210,255,.2)'; x.fillRect(-9, -9, w + 18, h + 18); }
    for (const b of g.bichos.slice().sort((a, b2) => a.y - b2.y)) bicho(b, s, g.gelo > 0);
    if (g.barreira > 0) { const y = base() - 7; x.strokeStyle = 'rgba(111,229,155,' + (0.65 + Math.sin(tempo * 12) * 0.25) + ')'; x.lineWidth = 8; x.beginPath(); x.moveTo(0, y); x.quadraticCurveTo(w / 2, y - 20, w, y); x.stroke(); }
    heroi(w / 2, base() + 24, 72, tempo);
    for (const t of g.tiros) { const i = IMG[SPR[t.f]]; if (!i.complete || !i.naturalWidth) continue; const q = t.f === 'cafe' ? 22 : 27; x.save(); x.translate(px(t.x), py(t.y)); x.rotate(t.f === 'cafe' ? 0 : tempo * 15); x.drawImage(i, -q / 2, -q / 2, q, q); x.restore(); }
    efeitos(dt); x.restore();
  }
  // Antes da onda: o Caramelo de um lado, quem vem aí do outro
  function espera(lista, dt, tempo) {
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.drawImage(cenario(false), 0, 0, w, h);
    const t = Math.min(h * 0.96, 128); heroi(t * 0.5, h + 2, t, tempo);
    const tipos = [...new Set(lista)], ini = t + 4, vao = (w - ini - 6) / tipos.length, r = Math.min(vao * 0.3, h * 0.2, 25);
    tipos.forEach((k, i) => { const X = ini + vao * (i + 0.5), Y = h * 0.43, q = R.BICHOS[k].chefe ? r * 1.15 : r; x.fillStyle = 'rgba(20,12,40,.32)'; x.beginPath(); x.ellipse(X, Y + q * 1.1, q, q * 0.28, 0, 0, 7); x.fill(); x.save(); x.translate(X, Y); if (k === 'dragao') x.translate(0, q * 0.25); BICHO[k](x, k === 'dragao' ? q * 0.72 : q, tempo + i); x.restore(); texto('x' + lista.filter((z) => z === k).length, X, Math.min(h - 12, Y + q * 1.1 + 17), 17, '#fff'); });
    efeitos(dt);
  }
  // fila de papéis da tela de abertura
  function fila(el) { const c = el.getContext('2d'); [[60, 82, 34], [165, 96, 42], [300, 104, 56]].reverse().forEach(([X, Y, r], i) => { c.save(); c.translate(360 - X + 0, Y); BICHO.papel(c, r, i * 1.3 + 0.4); c.restore(); }); }
  return { fila, liga, mede, luta, espera, mundo, fagulha, numero, raio, anel, toque, treme: (v) => { treme = Math.max(treme, v); }, ataca: () => { ataque = 1; }, limpa: () => { fx.length = 0; }, src: (f) => 'img/' + SPR[f] + '.png' };
})();
