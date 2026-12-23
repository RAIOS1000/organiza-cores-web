// Desenho do jogo de ação. Tudo em unidades do mundo (360 de largura); a tela só multiplica pela escala.
const Arte = (() => {
  const TRACO = '#1b1633', IMG = {};
  for (const k of ['caramelo', 'coffee', 'slipper', 'badge', 'gem']) { IMG[k] = new Image(); IMG[k].src = 'img/' + k + '.png'; }
  const SPR = { cafe: 'coffee', chinelo: 'slipper', escudo: 'badge', cristal: 'gem' }, COR = { cafe: '#ffab3d', chinelo: '#4fd0ff', escudo: '#4ce08a', cristal: '#ff7be5', coracao: '#ff5b6b' };
  let tela, x, w = 360, h = 640, H = 640, s = 1, dpr = 1, chao = null, chave = '', rola = 0, treme = 0, clarao = 0;
  const fx = [], calmo = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  function liga(el) { tela = el; x = el.getContext('2d', { alpha: false }); }
  function mede() {
    const r = tela.parentElement.getBoundingClientRect(); w = Math.max(50, Math.round(r.width)); h = Math.max(50, Math.round(r.height)); s = w / 360; H = h / s;
    dpr = Math.min(2, window.devicePixelRatio || 1); const W = Math.round(w * dpr), A = Math.round(h * dpr); if (tela.width !== W || tela.height !== A) { tela.width = W; tela.height = A; } return H;
  }
  function cheio(c, f, p, l) { c.beginPath(); p(c); if (f) { c.fillStyle = f; c.fill(); } if (l !== 0) { c.lineWidth = l || 2.2; c.strokeStyle = TRACO; c.lineJoin = 'round'; c.stroke(); } }
  const caixa = (a, b, c, d, r) => (k) => { if (k.roundRect) k.roundRect(a, b, c, d, r); else k.rect(a, b, c, d); };

  // Três lugares da repartição, um desenho que se repete a cada 480
  const LUGAR = [
    { piso: ['#4b3f7c', '#453a74'], pano: '#7d3546', fio: '#8b4150', faixa: '#743041', movel: '#8a5a34', luz: '#ffc531' },
    { piso: ['#27566a', '#234f63'], pano: '#1d4152', fio: '#2b5c70', faixa: '#1a3b4b', movel: '#5d7f8d', luz: '#7fe0ff' },
    { piso: ['#4a2f52', '#432a4b'], pano: '#33213d', fio: '#a8763a', faixa: '#2d1d37', movel: '#5a2a3a', luz: '#ffb04f' }];
  const FAIXA = 480;
  function piso(n) {
    const k = n + '/' + w + '/' + dpr; if (k === chave) return chao; chave = k; const L = LUGAR[n], q = s * dpr; chao = document.createElement('canvas'); chao.width = Math.round(360 * q); chao.height = Math.round(FAIXA * q); const c = chao.getContext('2d'); c.scale(chao.width / 360, chao.height / FAIXA);
    for (let j = 0; j < 12; j++) for (let i = 0; i < 9; i++) { c.fillStyle = L.piso[(i + j) % 2]; c.fillRect(i * 40, j * 40, 40.5, 40.5); }
    c.fillStyle = L.fio; c.fillRect(44, 0, 272, FAIXA); c.fillStyle = L.pano; c.fillRect(50, 0, 260, FAIXA); c.fillStyle = L.faixa; for (let y = 0; y < FAIXA; y += 60) c.fillRect(50, y, 260, 24);
    const mesa = (X, Y) => { c.fillStyle = 'rgba(12,8,28,.35)'; c.fillRect(X + 3, Y + 5, 40, 62); cheio(c, L.movel, caixa(X, Y, 38, 60, 4)); cheio(c, '#e9e3f5', caixa(X + 7, Y + 9, 15, 20, 1), 1.4); cheio(c, '#d5cde8', caixa(X + 13, Y + 34, 15, 19, 1), 1.4); };
    const planta = (X, Y) => { c.fillStyle = 'rgba(12,8,28,.35)'; c.beginPath(); c.arc(X + 3, Y + 5, 17, 0, 7); c.fill(); for (let i = 0; i < 7; i++) { c.save(); c.translate(X, Y); c.rotate(i * 0.9); cheio(c, i % 2 ? '#2f8f63' : '#3aa873', (k) => k.ellipse(0, -11, 5, 11, 0, 0, 7), 1.6); c.restore(); } cheio(c, '#b5633a', (k) => k.arc(X, Y, 6, 0, 7), 1.8); };
    const poste = (X, Y) => { cheio(c, L.luz, (k) => k.arc(X, Y, 5, 0, 7), 2); };
    mesa(1, 30); planta(20, 190); mesa(1, 300); planta(340, 60); mesa(321, 160); mesa(321, 370); for (let y = 40; y < FAIXA; y += 120) { poste(47, y); poste(313, y); }
    return chao;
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
  BICHO.aviao = (c, r, f, e) => { c.rotate((e && e.ang !== undefined ? e.ang : Math.PI / 2) - Math.PI / 2); if (e && !e.foi && e.t > 0.35) c.translate(Math.sin(f * 60) * 1.6, 0); cheio(c, '#fffdf4', (k) => { k.moveTo(0, r * 1.25); k.lineTo(-r * 1.1, -r * 0.8); k.lineTo(0, -r * 0.35); k.lineTo(r * 1.1, -r * 0.8); k.closePath(); }); cheio(c, '#cfc6e4', (k) => { k.moveTo(0, r * 1.25); k.lineTo(-r * 0.22, -r * 0.85); k.lineTo(0, -r * 0.35); k.lineTo(r * 0.22, -r * 0.85); k.closePath(); }, 1.6); for (const l of [-1, 1]) { c.fillStyle = '#ff3f58'; c.beginPath(); c.arc(l * r * 0.4, -r * 0.14, r * 0.17, 0, 7); c.fill(); } };
  BICHO.gaveta = (c, r, f) => { pes(c, r, f, '#33475c'); cheio(c, '#8fa6b8', caixa(-r * 0.86, -r * 1.1, r * 1.72, r * 2.05, 4), 2.6); for (const y of [-0.95, 0.42]) { cheio(c, '#a9bfcf', caixa(-r * 0.7, r * y, r * 1.4, r * 0.4, 2), 1.8); c.fillStyle = TRACO; c.fillRect(-r * 0.2, r * (y + 0.15), r * 0.4, r * 0.1); } rosto(c, r * 0.86, -r * 0.1, true); };
  const quadros = {};
  function branco(e) { const r = e.r, k = e.tipo; if (quadros[k]) return quadros[k]; const t = Math.ceil(r * 5.6), q = document.createElement('canvas'); q.width = q.height = t; const c = q.getContext('2d'); c.translate(t / 2, t / 2 + r * 0.6); BICHO[k](c, r, 0); c.globalCompositeOperation = 'source-in'; c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#fff'; c.fillRect(0, 0, t, t); return (quadros[k] = q); }
  function bicho(e, t) {
    const alto = e.fase === 'mira' ? 26 : 0, giro = e.tipo === 'aviao' && e.ang !== undefined;
    x.fillStyle = 'rgba(12,8,28,.35)'; x.beginPath(); x.ellipse(e.x + 4, e.y + e.r * 1.05 + alto, e.r * 0.9, e.r * 0.3, 0, 0, 7); x.fill();
    x.save(); x.translate(e.x, e.y); BICHO[e.tipo](x, e.r, e.t + e.x0, e); x.restore();
    if (e.dor > 0 && !giro) { const q = branco(e); x.globalAlpha = e.D.chefe ? 0.3 : 0.65; x.drawImage(q, e.x - q.width / 2, e.y - q.height / 2 - e.r * 0.6); x.globalAlpha = 1; }
    if (!e.D.chefe && e.vida < e.max && e.max > 40) { const L = e.r * 1.8, y = e.y - e.r * 1.35 - 6; x.fillStyle = TRACO; x.fillRect(e.x - L / 2 - 1.5, y - 1.5, L + 3, 7); x.fillStyle = '#ff7b8a'; x.fillRect(e.x - L / 2, y, L * Math.max(0, e.vida / e.max), 4); }
  }
  function texto(t, X, Y, tam, cor, al) { x.font = '900 ' + tam + 'px Gabarito,sans-serif'; x.textAlign = al || 'center'; x.textBaseline = 'middle'; x.lineWidth = 4; x.lineJoin = 'round'; x.strokeStyle = TRACO; x.strokeText(t, X, Y); x.fillStyle = cor; x.fillText(t, X, Y); }
  function coracao(X, Y, r, cor) { cheio(x, cor, (k) => { k.moveTo(X, Y + r); k.bezierCurveTo(X - r * 1.7, Y - r * 0.2, X - r * 0.9, Y - r * 1.3, X, Y - r * 0.45); k.bezierCurveTo(X + r * 0.9, Y - r * 1.3, X + r * 1.7, Y - r * 0.2, X, Y + r); }, 2); }
  function moeda(X, Y, r, t) { const g = Math.max(0.25, Math.abs(Math.cos(t * 5))); cheio(x, '#ffc531', (k) => k.ellipse(X, Y, r * g, r, 0, 0, 7), 2); x.fillStyle = '#fff0b8'; x.beginPath(); x.ellipse(X - r * 0.2 * g, Y - r * 0.2, r * 0.35 * g, r * 0.45, 0, 0, 7); x.fill(); }

  // O carrinho de café do Caramelo
  function carrinho(p, t, rush, escala) {
    const inc = calmo ? 0 : Math.max(-0.2, Math.min(0.2, (p.vx || 0) * 0.0007)), y = p.y + (calmo ? 0 : Math.sin(t * 16) * 0.7);
    x.fillStyle = 'rgba(12,8,28,.4)'; x.beginPath(); x.ellipse(p.x + 4, p.y + 27, 30, 9, 0, 0, 7); x.fill();
    x.save(); x.translate(p.x, y); x.rotate(inc); if (escala) x.scale(escala, escala);
    if (rush) { for (const l of [-15, 0, 15]) { const f = 22 + Math.sin(t * 40 + l) * 9; cheio(x, '#ff8a2b', (k) => { k.moveTo(l - 8, 24); k.quadraticCurveTo(l, 30 + f * 2, l + 8, 24); }, 0); cheio(x, '#fff0b8', (k) => { k.moveTo(l - 4, 24); k.quadraticCurveTo(l, 24 + f, l + 4, 24); }, 0); } }
    for (const l of [-1, 1]) { x.save(); x.translate(l * 25, 15); cheio(x, '#2a2342', caixa(-5, -10, 10, 20, 4)); x.fillStyle = '#6b6190'; for (let i = 0; i < 3; i++) x.fillRect(-4, -8 + ((i * 7 + t * 60) % 19), 8, 2); x.restore(); }
    const i = IMG.caramelo; if (i.complete && i.naturalWidth) x.drawImage(i, -31, -40, 62, 62);
    for (const l of [-1, 1]) { const rec = p.tiro > 0.1 ? 3 : 0; cheio(x, '#cfd8e6', caixa(l * 21 - 5, -20 + rec, 10, 26, 3)); cheio(x, '#7a4422', caixa(l * 21 - 6, -23 + rec, 12, 6, 2)); }
    cheio(x, rush ? '#ffc531' : '#e2563f', (k) => { k.moveTo(-26, 2); k.lineTo(26, 2); k.lineTo(21, 27); k.lineTo(-21, 27); k.closePath(); }, 2.6); x.fillStyle = '#fff7e8'; x.fillRect(-23, 7, 46, 4);
    cheio(x, '#fff7e8', caixa(-7, 13, 13, 10, 3), 1.8); x.strokeStyle = TRACO; x.lineWidth = 1.8; x.beginPath(); x.arc(7.500, 17.500, 3, -1.4, 1.4); x.stroke();
    x.restore();
    if (p.escudo) { x.strokeStyle = '#7bffb0'; x.lineWidth = 3; x.globalAlpha = 0.75 + Math.sin(t * 6) * 0.2; x.beginPath(); x.arc(p.x, p.y - 4, 41, 0, 7); x.stroke(); x.globalAlpha = 0.13; x.fillStyle = '#7bffb0'; x.fill(); x.globalAlpha = 1; }
  }
  function item(it, t) {
    const p = 1 + Math.sin(t * 6) * 0.07, r = 19 * p; x.globalAlpha = 0.3; x.fillStyle = COR[it.k]; x.beginPath(); x.arc(it.x, it.y, r + 7, 0, 7); x.fill(); x.globalAlpha = 1;
    cheio(x, '#fff7e8', (k) => k.arc(it.x, it.y, r, 0, 7), 2.4); x.lineWidth = 3.5; x.strokeStyle = COR[it.k]; x.beginPath(); x.arc(it.x, it.y, r - 3, 0, 7); x.stroke();
    if (it.k === 'coracao') { coracao(it.x, it.y, 9, '#ff5b6b'); return; } const i = IMG[SPR[it.k]]; if (i.complete && i.naturalWidth) x.drawImage(i, it.x - 14, it.y - 14, 28, 28);
  }
  function fagulha(X, Y, cor, n, f) { for (let i = 0; i < n && fx.length < 170; i++) { const a = Math.random() * 6.3, v = (40 + Math.random() * 130) * (f || 1); fx.push({ k: 'p', x: X, y: Y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 30, cor, t: 0, dura: 0.35 + Math.random() * 0.35, r: 2 + Math.random() * 3.500, gira: Math.random() * 6 }); } }
  const letra = (X, Y, t, cor, tam) => { if (tam === 18) for (const f of fx) if (f.tam === 18) f.t = f.dura; x.font = '900 ' + (tam || 15) + 'px Gabarito,sans-serif'; const m = x.measureText(t).width / 2 + 8; fx.push({ k: 't', x: Math.max(m, Math.min(360 - m, X)), y: Y, vy: -34, txt: t, cor, t: 0, dura: tam > 16 ? 1.5 : 0.6, tam: tam || 15 }); };
  const anel = (X, Y, cor, r) => fx.push({ k: 'o', x: X, y: Y, t: 0, dura: 0.4, cor, r: r || 60 });
  function efeitos(dt) {
    for (const f of fx) {
      f.t += dt; const p = 1 - f.t / f.dura; if (p <= 0) continue; x.globalAlpha = Math.min(1, p * 1.8);
      if (f.k === 'p') { f.vy += 220 * dt; f.x += f.vx * dt; f.y += f.vy * dt; x.fillStyle = f.cor; x.save(); x.translate(f.x, f.y); x.rotate(f.gira + f.t * 9); x.fillRect(-f.r, -f.r * 0.7, f.r * 2, f.r * 1.4); x.restore(); }
      else if (f.k === 't') { f.vy *= 1 - 2 * dt; f.y += f.vy * dt; texto(f.txt, f.x, f.y, f.tam, f.cor); }
      else { x.strokeStyle = f.cor; x.lineWidth = 6 * p; x.beginPath(); x.arc(f.x, f.y, 10 + (1 - p) * f.r, 0, 7); x.stroke(); }
    }
    x.globalAlpha = 1; for (let i = fx.length - 1; i >= 0; i--) if (fx[i].t >= fx[i].dura) fx.splice(i, 1);
  }
  function fundo(n, dt, v) {
    x.setTransform(s * dpr, 0, 0, s * dpr, 0, 0); rola = (rola + dt * v) % FAIXA; const c = piso(n); for (let y = rola - FAIXA; y < H; y += FAIXA) x.drawImage(c, 0, y, 360, FAIXA + 0.6);
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(18,12,38,.55)'); g.addColorStop(0.3, 'rgba(18,12,38,.12)'); g.addColorStop(1, 'rgba(18,12,38,.25)'); x.fillStyle = g; x.fillRect(0, 0, 360, H);
  }
  const lugar = (f) => (f % 10 === 0 ? 2 : (f - 1) % 10 < 5 ? 0 : 1);

  function jogo(g, dt, t, hud) {
    const rush = g.rushT > 0; treme = Math.max(0, treme - dt); clarao = Math.max(0, clarao - dt); fundo(lugar(g.f), dt, rush ? 620 : 120 + g.f * 6);
    x.save(); if (treme > 0 && !calmo) x.translate((Math.random() - 0.5) * 26 * treme, (Math.random() - 0.5) * 26 * treme);
    if (rush && !calmo) { x.strokeStyle = 'rgba(255,240,184,.35)'; x.lineWidth = 3; for (let i = 0; i < 9; i++) { const X = (i * 83 + 20) % 360, Y = (t * 1100 + i * 170) % (H + 160) - 160; x.beginPath(); x.moveTo(X, Y); x.lineTo(X, Y + 90); x.stroke(); } }
    for (const a of g.areas) { x.fillStyle = 'rgba(255,50,80,' + (0.2 + 0.14 * Math.sin(t * 24)) + ')'; x.fillRect(a.x - a.r, 0, a.r * 2, H); x.strokeStyle = '#ff5b6b'; x.lineWidth = 3; x.setLineDash([12, 9]); x.strokeRect(a.x - a.r, -6, a.r * 2, H + 12); x.setLineDash([]); }
    const p = g.p;
    if (p.laser > 0) { const l = 15 + Math.sin(t * 40) * 3; x.fillStyle = 'rgba(255,123,229,.45)'; x.fillRect(p.x - l, 0, l * 2, p.y - 22); x.fillStyle = '#fff'; x.fillRect(p.x - l * 0.4, 0, l * 0.8, p.y - 22); }
    for (const it of g.itens) if (it.k === 'moeda') moeda(it.x, it.y, 7.500, it.t + it.x);
    for (const e of g.ini) bicho(e, t);
    x.lineCap = 'round'; for (const pass of [0, 1]) { x.strokeStyle = pass ? '#ffd27a' : '#7a3c10'; x.lineWidth = pass ? 5 : 9; x.beginPath(); for (const b of g.tiros) if (b.k === 'cafe') { const q = 0.016; x.moveTo(b.x, b.y); x.lineTo(b.x - b.vx * q, b.y - b.vy * q); } x.stroke(); }
    for (const b of g.tiros) if (b.k === 'chinelo') { const i = IMG.slipper; if (i.complete && i.naturalWidth) { x.save(); x.translate(b.x, b.y); x.rotate(t * 16); x.drawImage(i, -13, -13, 26, 26); x.restore(); } }
    for (const it of g.itens) if (it.k !== 'moeda') item(it, t);
    if (g.fim !== 'perdeu' && (p.inv <= 0 || rush || g.t < 1.2 || Math.floor(t * 12) % 2)) carrinho(p, t, rush);
    // bolinhas do inimigo por cima de tudo: é delas que se desvia
    for (const b of g.balas) { x.fillStyle = TRACO; x.beginPath(); x.arc(b.x, b.y, b.r + 2.500, 0, 7); x.fill(); x.fillStyle = '#ff3f58'; x.beginPath(); x.arc(b.x, b.y, b.r + 0.500, 0, 7); x.fill(); x.fillStyle = '#ffe3e6'; x.beginPath(); x.arc(b.x, b.y, b.r * 0.5, 0, 7); x.fill(); }
    efeitos(dt); x.restore();
    if (clarao > 0) { x.fillStyle = 'rgba(255,60,80,' + clarao * 0.9 + ')'; x.fillRect(0, 0, 360, H); }
    painel(g, t, hud);
  }
  function painel(g, t, hud) {
    const y = hud.topo / s + 20, gr = x.createLinearGradient(0, 0, 0, y + 46); gr.addColorStop(0, 'rgba(18,12,38,.96)'); gr.addColorStop(0.72, 'rgba(18,12,38,.88)'); gr.addColorStop(1, 'rgba(18,12,38,0)'); x.fillStyle = gr; x.fillRect(0, 0, 360, y + 46);
    for (let i = 0; i < g.p.max; i++) coracao(22 + i * 25, y, 9.500, i < g.p.vida ? '#ff5b6b' : 'rgba(27,22,51,.7)');
    moeda(276, y, 8, 0); texto(String(g.ouro), 289, y + 1, 18, '#fff7e8', 'left');
    if (g.semFim) texto(String(g.pontos), 194, y + 1, 20, '#fff7e8');
    // caminho até o chefe, ou a vida dele
    const yb = y + 22, ch = g.chefe, v = ch ? Math.max(0, ch.vida / ch.max) : R.andou(g); x.fillStyle = TRACO; x.beginPath(); caixa(12, yb, 336, 11, 5.500)(x); x.fill(); x.save(); x.beginPath(); caixa(14, yb + 2, 332, 7, 3.500)(x); x.clip(); x.fillStyle = ch ? '#ff3f58' : '#7fe0ff'; x.fillRect(14, yb + 2, 332 * v, 7); x.restore(); if (ch) texto(hud.chefe, 180, yb + 24, 16, '#ffd0d6');
    // turbo
    const r = g.rushT > 0, q = r ? g.rushT / (5 + (g.m.rush || 0)) : g.rush / R.RUSH, Y = H - hud.pe / s - 15; x.fillStyle = TRACO; x.beginPath(); caixa(70, Y - 8, 220, 16, 8)(x); x.fill(); x.save(); x.beginPath(); caixa(73, Y - 5, 214, 10, 5)(x); x.clip(); x.fillStyle = r && Math.floor(t * 10) % 2 ? '#fff0b8' : '#ffc531'; x.fillRect(73, Y - 5, 214 * q, 10); x.restore(); moeda(70, Y, 9, 0); texto('RUSH', 180, Y + 0.5, 14, '#fff7e8');
  }
  // tela de abertura: o corredor anda, papéis passam e o Caramelo espera embaixo
  function abertura(dt, t, f, y) { fundo(lugar(f), dt, 70); for (let i = 0; i < 5; i++) { const Y = (t * 42 + i * 173) % (H + 80) - 40, X = [70, 290, 120, 250, 60][i]; x.save(); x.globalAlpha = 0.55; x.translate(X, Y); BICHO.papel(x, 16, t + i); x.restore(); } x.globalAlpha = 1; carrinho({ x: 180 + Math.sin(t * 1.3) * 34, y: y / s, vx: Math.cos(t * 1.3) * 90, tiro: 0 }, t, false, 1.7); efeitos(dt); }
  return { liga, mede, jogo, abertura, fagulha, letra, anel, coracao, COR, treme: (v) => { treme = Math.max(treme, v); }, clarao: () => { clarao = 0.35; }, limpa: () => { fx.length = 0; treme = clarao = 0; }, escala: () => s };
})();
