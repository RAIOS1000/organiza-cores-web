// Luz da corrida: chão molhado que reflete, claridade que vaza das cores vivas, raios de sol e luz em volta do pandeiro.
// Tudo é feito por cima do quadro pronto, com cópias pequenas dele: não muda peça nenhuma nem a física.
// Níveis: 0 leve (sem nada disto), 1 bonito (reflexo, raios, luz do pandeiro), 2 máximo (mais a claridade e o brilho no ar).
(function (raiz) {
'use strict';
if (typeof document === 'undefined') return;
const tela = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
const R = []; { let s = 977; for (let i = 0; i < 64; i++) { s = (s * 16807) % 2147483647; R.push(s / 2147483647); } }
const volta = (x, w) => ((x % w) + w) % w;
let mini = null, mg = null, claro = null, cg = null, claro2 = null, c2 = null, raios = null; const manchas = new Map();
let teto = 2, soma = 0, conta = 0;
// quanto usar agora. escolha: 'auto' ou 0, 1, 2. No automático desce sozinho se o aparelho não acompanhar.
const nivel = (escolha) => (escolha === 'auto' || escolha == null ? teto : +escolha);
function mede(dt) { soma += dt; if (++conta < 150) return false; const m = soma / conta; soma = conta = 0; if (teto > 0 && ((m > 0.0205 && m < 0.031) || m > 0.037)) { teto--; return true; } return false; }

// mancha redonda de luz, guardada por cor
function mancha(cor) { let v = manchas.get(cor); if (v) return v; if (manchas.size > 60) manchas.clear(); v = tela(128, 128); const g = v.getContext('2d'), q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, cor + 'ff'); q.addColorStop(0.25, cor + '90'); q.addColorStop(0.55, cor + '30'); q.addColorStop(1, cor + '00'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); manchas.set(cor, v); return v; }
// leque de raios, desenhado uma vez e só girado
function leque() {
  if (raios) return raios; const N = 512, v = tela(N, N), g = v.getContext('2d'), c = N / 2; g.translate(c, c);
  for (let i = 0; i < 15; i++) { const a = i / 15 * 6.2832 + R[i] * 0.2, l = 0.05 + R[i + 20] * 0.09; g.globalAlpha = 0.35 + R[i + 40] * 0.65; g.fillStyle = '#fff'; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a - l) * c * 1.5, Math.sin(a - l) * c * 1.5); g.lineTo(Math.cos(a + l) * c * 1.5, Math.sin(a + l) * c * 1.5); g.fill(); }
  g.globalAlpha = 1; g.globalCompositeOperation = 'destination-in'; const q = g.createRadialGradient(0, 0, c * 0.1, 0, 0, c); q.addColorStop(0, 'rgba(0,0,0,.9)'); q.addColorStop(0.35, 'rgba(0,0,0,.5)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(-c, -c, N, N); return (raios = v);
}
// atrás das peças: raios que saem do sol, névoa junto do chão. o: { cy, u, t, cor: [alto, baixo, vivo], n, calmo, forca, sol: [x, y] }
function atras(g, W, H, o) {
  if (!o.n) return; const { cy, u, cor } = o, S = o.sol, f = o.forca; g.save(); g.beginPath(); g.rect(0, 0, W, Math.max(0, cy)); g.clip(); g.globalCompositeOperation = 'screen';
  if (S && S.length) { const L = Math.max(W, cy) * 2.3; g.globalAlpha = 0.17 + 0.1 * f; g.save(); g.translate(S[0], S[1]); g.rotate(o.calmo ? 0.4 : o.t * 0.035); g.drawImage(leque(), -L / 2, -L / 2, L, L); g.restore(); const B = Math.max(W, cy) * 0.95; g.globalAlpha = 0.34; g.drawImage(mancha('#ffe2a8'), S[0] - B / 2, S[1] - B / 2, B, B); }
  const n = u * 5, q = g.createLinearGradient(0, cy - n, 0, cy); q.addColorStop(0, cor[2] + '00'); q.addColorStop(1, cor[2] + '66'); g.globalAlpha = 0.5 + 0.3 * f; g.fillStyle = q; g.fillRect(0, cy - n, W, n); g.restore();
}
// luz que o pandeiro joga em volta e no chão; entra antes dele e depois das peças
function heroi(g, x, y, cy, u, o) {
  if (!o.n) return; const a = o.forca, L = u * (5.4 + a * 1.6), m = mancha(o.cor[2]); g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.34 + 0.26 * a; g.drawImage(m, x - L / 2, y - L / 2, L, L);
  const d = Math.max(0, 1 - Math.abs(cy - y) / (u * 6)); if (d > 0 && !o.semChao) { g.globalAlpha = 0.6 * d; g.drawImage(m, x - u * 1.8, cy - u * 0.16, u * 3.6, u * 0.6); } g.restore();
}
// por cima do quadro pronto, em pontos da tela. c: o próprio canvas; cy: linha do chão; o: { n, t, u, cor, calmo, chao, anda, forca, limpo }
function frente(g, c, cy, o) {
  if (!o.n) return; const W = c.width, H = c.height, E = 4, w = Math.ceil(W / E), h = Math.ceil(H / E);
  if (!mini || mini.width !== w || mini.height !== h) { mini = tela(w, h); mg = mini.getContext('2d', { alpha: false }); claro = tela(w / 2, h / 2); cg = claro.getContext('2d', { alpha: false }); claro2 = tela(w / 5, h / 5); c2 = claro2.getContext('2d', { alpha: false }); }
  mg.globalCompositeOperation = 'copy'; mg.imageSmoothingEnabled = true; mg.imageSmoothingQuality = 'medium'; mg.drawImage(c, 0, 0, w, h);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = true; const u = o.u;
  // chão: a cena de cabeça para baixo, em tiras que ondulam devagar e somem para o fundo
  const topo = Math.round(cy + u * 0.4), alt = Math.min(H - topo, Math.round(u * 6.5)); if (alt > 4 && cy > u * 2) {
    g.save(); g.beginPath(); g.rect(0, topo, W, H - topo); g.clip(); g.fillStyle = o.cor[0]; g.globalAlpha = 0.7; g.fillRect(0, topo, W, H - topo);
    const N = o.calmo ? 1 : Math.max(6, Math.min(16, Math.round(alt / (u * 0.4)))), p = alt / N;
    for (let i = 0; i < N; i++) { const k = i / N, x = o.calmo ? 0 : Math.sin(o.t * 1.9 + i * 0.95) * u * (0.03 + 0.13 * k), sy = (cy - (i + 1) * p * 0.94) / E, sh = p * 0.94 / E; if (sy < 0) break; g.globalAlpha = o.calmo ? 0.4 : 0.58 * Math.pow(1 - k, 1.2) + 0.04; g.save(); g.translate(0, topo + i * p); g.scale(1, -1); g.drawImage(mini, 0, sy, w, sh, x - u * 0.2, -p - 0.7, W + u * 0.4, p + 1); g.restore(); }
    // riscos de brilho que correm com o chão
    g.globalCompositeOperation = 'screen'; g.fillStyle = o.cor[2]; for (let i = 0; i < 14; i++) { const k = R[i + 20], q = 0.75 + k * 1.1, l = u * (0.7 + R[i] * 2.2) * q, x = volta(R[i + 40] * (W + u * 8) - o.anda * q, W + u * 8) - u * 4; g.globalAlpha = 0.1 + 0.16 * (1 - k); g.fillRect(x, topo + u * 0.25 + k * alt * 0.9, l, Math.max(1, u * 0.035 * q)); }
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; const s = g.createLinearGradient(0, topo, 0, topo + u * 0.5); s.addColorStop(0, 'rgba(20,8,24,.5)'); s.addColorStop(1, 'rgba(20,8,24,0)'); g.fillStyle = s; g.fillRect(0, topo, W, u * 0.5); g.restore(); }
  if (o.n > 1 && !o.limpo) {
    // claridade: só o que já é claro e vivo, borrado e somado de volta
    const a = claro.width, b = claro.height; cg.globalCompositeOperation = 'copy'; cg.drawImage(mini, 0, 0, a, b); cg.globalCompositeOperation = 'multiply'; cg.drawImage(mini, 0, 0, a, b); cg.drawImage(mini, 0, 0, a, b); c2.globalCompositeOperation = 'copy'; c2.drawImage(claro, 0, 0, claro2.width, claro2.height);
    g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.2 + 0.05 * o.forca; g.drawImage(claro, 0, 0, W, H); g.globalAlpha = 0.24 + 0.08 * o.forca; g.drawImage(claro2, 0, 0, W, H);
    // pontos de luz fora de foco, bem perto da câmera
    if (!o.calmo) for (let i = 0; i < 9; i++) { const q = 1.3 + R[i] * 1.1, L = u * (0.7 + R[i + 10] * 1.9), x = volta(R[i + 20] * (W + L * 4) - o.anda * q * 0.8, W + L * 4) - L * 2, y = cy * (0.08 + 0.86 * R[i + 30]) + Math.sin(o.t * 0.7 + i * 2) * u * 0.4; g.globalAlpha = 0.09 + 0.08 * R[i + 50]; g.drawImage(mancha(i % 3 ? o.cor[2] : '#fff1d0'), x, y, L, L); }
  }
  g.restore();
}
raiz.Luz = { nivel, mede, mancha, atras, heroi, frente, get teto() { return teto; }, set teto(v) { teto = v; } };
})(self);
