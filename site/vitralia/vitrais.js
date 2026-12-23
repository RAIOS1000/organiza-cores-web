// Oficina de vitral: mosaico, vidro, chumbo, arco e o jeito de acender por partes. As cenas ficam em sacro.js.
(function (G) {
'use strict';
const W = 600, H = 860, CHUMBO = '#231d2c';
const TAU = Math.PI * 2;
function arco() { const p = new Path2D(); p.moveTo(14, H - 14); p.lineTo(14, 300); p.bezierCurveTo(14, 150, 150, 60, 300, 14); p.bezierCurveTo(450, 60, 586, 150, 586, 300); p.lineTo(586, H - 14); p.closePath(); return p; }
function mistura(a, b, t) { const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), x = h(a), y = h(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); }
function rampa(cs, t) { t = Math.max(0, Math.min(.9999, t)) * (cs.length - 1); const i = Math.floor(t); return mistura(cs[i], cs[i + 1], t - i); }
// Mosaico: pontos espalhados viram cacos (cada caco é a região mais perto do seu ponto).
function mosaico(r, nx, ny) {
  const ps = [], cs = [], dx = W / nx, dy = H / ny;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) ps.push([(i + .5 + (j % 2 ? .25 : -.25) + (r() - .5) * .7) * dx, (j + .5 + (r() - .5) * .7) * dy]);
  ps.forEach((p, a) => {
    let pol = [[0, 0], [W, 0], [W, H], [0, H]];
    ps.forEach((q, b) => { if (a === b || Math.hypot(p[0] - q[0], p[1] - q[1]) > 330) return;
      const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, nxx = q[0] - p[0], nyy = q[1] - p[1], d = v => (v[0] - mx) * nxx + (v[1] - my) * nyy, o = [];
      pol.forEach((v, i) => { const w = pol[(i + 1) % pol.length], dv = d(v), dw = d(w); if (dv <= 0) o.push(v); if (dv * dw < 0) { const t = dv / (dv - dw); o.push([v[0] + (w[0] - v[0]) * t, v[1] + (w[1] - v[1]) * t]); } }); pol = o; });
    if (pol.length > 2) cs.push({ p, pol });
  });
  return cs;
}
const poli = pol => { const p = new Path2D(); pol.forEach((v, i) => i ? p.lineTo(v[0], v[1]) : p.moveTo(v[0], v[1])); p.closePath(); return p; };

// Ferramentas de desenho passadas para cada cena.
function pincel(c, r) {
  const base = c.getTransform();
  const P = {
    c, r,
    v(cor, d, esp) { // um vidro: cor, contorno em chumbo
      const p = typeof d === 'string' ? new Path2D(d) : d; c.fillStyle = cor; c.fill(p); c.save(); c.clip(p); c.setTransform(base); c.globalAlpha = .5; const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, 'rgba(255,255,255,.28)'); g.addColorStop(.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(20,10,60,.28)'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore();
      if (esp !== 0) P.l(p, esp); return p;
    },
    l(d, esp) { const p = typeof d === 'string' ? new Path2D(d) : d; c.lineJoin = c.lineCap = 'round'; c.strokeStyle = CHUMBO; c.lineWidth = esp || 6; c.stroke(p); c.save(); c.translate(-.8, -1); c.strokeStyle = 'rgba(190,185,215,.4)'; c.lineWidth = 1.2; c.stroke(p); c.restore(); },
    bola(cor, x, y, a, b, g) { const p = new Path2D(); p.ellipse(x, y, a, b || a, g || 0, 0, TAU); return P.v(cor, p); },
    fundo(nx, ny, f) { mosaico(r, nx, ny).forEach(({ p, pol }) => P.v(mistura(f(p[0], p[1]), r() < .5 ? '#ffffff' : '#1c1440', r() * .13), poli(pol), 4.5)); },
    raios(cx, cy, n, r0, r1, cor) { for (let i = 0; i < n; i++) { const a = i / n * TAU, b = (i + 1) / n * TAU, p = new Path2D(); p.arc(cx, cy, r1, a, b); p.arc(cx, cy, r0, b, a, true); p.closePath(); P.v(cor(i), p, 5); } },
    folha(cor, x, y, t, a, larg) { const p = new Path2D(), m = new DOMMatrix().translate(x, y).rotate(a), q = new Path2D(`M0 0C${t * .25} ${-t * (larg || .3)} ${t * .75} ${-t * (larg || .3)} ${t} 0C${t * .75} ${t * (larg || .3)} ${t * .25} ${t * (larg || .3)} 0 0Z`), n = new Path2D(`M0 0L${t} 0`); p.addPath(q, m); P.v(cor, p, 5); const k = new Path2D(); k.addPath(n, m); P.l(k, 3.5); },
  };
  return P;
}
// Pontos ao longo do arco, com a normal para dentro, para a moldura.
function arcoPontos() {
  const bz = (a, b, c, d) => t => { const u = 1 - t; return [0, 1].map(i => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i]); }, ln = (a, b) => t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], ps = [];
  const tr = [ln([14, H - 14], [14, 300]), bz([14, 300], [14, 150], [150, 60], [300, 14]), bz([300, 14], [450, 60], [586, 150], [586, 300]), ln([586, 300], [586, H - 14]), ln([586, H - 14], [14, H - 14])], ns = [12, 10, 10, 12, 12];
  tr.forEach((f, k) => { for (let i = 0; i < ns[k]; i++) { const t = i / ns[k], a = f(t); ps.push(a); } });
  return ps.map((a, i) => { const b = ps[(i + 1) % ps.length], z = ps[(i + ps.length - 1) % ps.length], dx = b[0] - z[0], dy = b[1] - z[1], l = Math.hypot(dx, dy); let nx = -dy / l, ny = dx / l, k = 1; const c1 = [b[0] - a[0], b[1] - a[1]], c0 = [a[0] - z[0], a[1] - z[1]], cs = (c0[0] * c1[0] + c0[1] * c1[1]) / (Math.hypot(...c0) * Math.hypot(...c1)); k = 1 / Math.max(.5, Math.sqrt((1 + cs) / 2)); return [a[0], a[1], nx * k, ny * k]; });
}
const CENAS = (G.Sacro || { CENAS: [] }).CENAS;
const tela = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
let grao = null;
function textura() { // ondulação leve do vidro soprado
  if (grao) return grao; const a = tela(150, 215), x = a.getContext('2d'), d = x.createImageData(150, 215);
  for (let j = 0; j < 215; j++) for (let i = 0; i < 150; i++) { const v = Math.sin(i * .16 + Math.sin(j * .07) * 3.1) * Math.sin(j * .11 + Math.sin(i * .09) * 2.6), k = (j * 150 + i) * 4, w = v > 0 ? 255 : 10; d.data[k] = d.data[k + 1] = d.data[k + 2] = w; d.data[k + 3] = Math.abs(v) * 34; }
  x.putImageData(d, 0, 0); return grao = a;
}
const PARTES = 4, feitos = new Map(); // guarda só os últimos vitrais prontos, para não encher a memória do celular
// Prepara o vitral: imagem acesa, imagem apagada e a lista de cacos com a parte (de baixo para cima) de cada um.
function monta(i, esc) {
  if (!esc) { for (const v of feitos.values()) if (v.i === i) return v; esc = .5; }
  const k = i + '@' + esc; if (feitos.has(k)) { const v = feitos.get(k); feitos.delete(k); feitos.set(k, v); return v; }
  while (feitos.size >= 5) { const [q, v] = feitos.entries().next().value; v.acesa.width = v.apagada.width = 0; feitos.delete(q); }
  const cena = CENAS[i], r = G.Regras.sorteio(31 + i * 17), a = tela(W * esc, H * esc), c = a.getContext('2d'); c.scale(esc, esc); c.save(); const ar = arco(); c.clip(ar);
  cena.pinta(G.Sacro.arma(pincel(c, r))); c.imageSmoothingEnabled = true; c.drawImage(textura(), 0, 0, W, H); c.restore();
  const b = tela(a.width, a.height), d = b.getContext('2d'); d.filter = 'none'; d.drawImage(a, 0, 0);
  // apagado: mesmas linhas, vidro sem cor
  const im = d.getImageData(0, 0, b.width, b.height), q = im.data; for (let j = 0; j < q.length; j += 4) if (q[j + 3]) { const l = (q[j] * .3 + q[j + 1] * .59 + q[j + 2] * .11) / 255, e = l < .17 ? .2 + l * .5 : .5 + l * .22; for (let z = 0; z < 3; z++) q[j + z] = Math.max(0, e * [222, 220, 246][z] + (q[j + z] - l * 255) * .13); } d.putImageData(im, 0, 0);
  const cacos = mosaico(G.Regras.sorteio(77 + i), 8, 12).map(({ p, pol }) => ({ p, pol, d: poli(pol), o: p[1] + Math.abs(p[0] - 300) * .22 + (p[0] > 300 ? 20 : 0) })).sort((x, y) => y.o - x.o); cacos.forEach((f, n) => { f.parte = Math.min(PARTES - 1, Math.floor(n / cacos.length * PARTES)); });
  // nenhum rosto acende pela metade: os cacos que tocam o rosto vão todos para a parte do caco do centro
  const longe = (pol, x, y) => { let d = 1e9, dentro = true; pol.forEach((a, n) => { const b = pol[(n + 1) % pol.length], ux = b[0] - a[0], uy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * ux + (y - a[1]) * uy) / (ux * ux + uy * uy || 1))); d = Math.min(d, Math.hypot(a[0] + ux * t - x, a[1] + uy * t - y)); if (ux * (y - a[1]) - uy * (x - a[0]) < 0) dentro = false; }); return dentro ? 0 : d; };
  (cena.rostos || []).forEach(gr => { const [x, y] = gr[0], alvo = cacos.reduce((m, f) => longe(f.pol, x, y) < longe(m.pol, x, y) ? f : m).parte; cacos.forEach(f => { if (gr.some(([a, b, r]) => longe(f.pol, a, b) < r)) f.parte = alvo; }); });
  const v = { i, acesa: a, apagada: b, cacos, esc }; feitos.set(k, v); return v;
}
// Desenha no contexto c (0..600 x 0..860). quanto(parte) devolve de 0 a 1 a parte acesa.
function desenha(c, i, esc, quanto) {
  const v = monta(i, esc); c.drawImage(v.apagada, 0, 0, W, H); const p = new Path2D(); let n = 0;
  for (let k = 0; k < PARTES; k++) { const cs = v.cacos.filter(f => f.parte === k), q = Math.round(cs.length * quanto(k)); for (let j = 0; j < q; j++) { p.addPath(cs[j].d); n++; } }
  if (n) { c.save(); c.clip(p); c.drawImage(v.acesa, 0, 0, W, H); c.restore(); }
  c.strokeStyle = CHUMBO; c.lineWidth = 16; c.lineJoin = 'round'; c.stroke(arco()); c.strokeStyle = 'rgba(200,195,225,.35)'; c.lineWidth = 2; c.stroke(arco());
}
G.Vitrais = { W, H, CENAS, PARTES, arcoPontos, monta, desenha, arco, mistura, rampa, textura, CHUMBO, tela };
})(window);
