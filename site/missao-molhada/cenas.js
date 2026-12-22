// Cenários dos 5 lugares. Cada um tem duas versões: torrando (frio=0) e refrescado (frio=1); o jogo mistura as duas.
(function (G) {
'use strict';
const { el, pt, poli, ret, linha, sorteio, TINTA, TAU, PI } = G.Arte;
const L = 390;
const grad = (c, y0, y1, ...cs) => { const g = c.createLinearGradient(0, y0, 0, y1); cs.forEach((k, i) => g.addColorStop(i / (cs.length - 1), k)); return g; };
function raios(c, x, y, cor, n, R) { c.fillStyle = cor; for (let i = 0; i < n; i++) { const a = i * TAU / n; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a - .09) * R, y + Math.sin(a - .09) * R); c.lineTo(x + Math.cos(a + .09) * R, y + Math.sin(a + .09) * R); c.fill(); } }
function nuvem(c, x, y, s, cor, som) { for (const [k, d] of [[som, 5 * s], [cor, 0]]) { c.fillStyle = k; c.beginPath(); c.arc(x, y + d, 20 * s, 0, TAU); c.arc(x + 26 * s, y - 11 * s + d, 27 * s, 0, TAU); c.arc(x + 57 * s, y - 2 * s + d, 21 * s, 0, TAU); c.roundRect(x - 20 * s, y + d - 2 * s, 98 * s, 22 * s, 11 * s); c.fill(); } }
function ceu(c, H, f, q, fr) { c.fillStyle = grad(c, 0, H * .74, ...(f ? fr : q)); c.fillRect(0, 0, L, H); }
function rachas(c, y, H, cor, s) { const r = sorteio(s); linha(c, cor, 1.6, () => { for (let i = 0; i < 12; i++) { let x = r() * L, Y = y + 14 + r() * (H - y - 20); c.moveTo(x, Y); for (let k = 0; k < 3; k++) { x += (r() - .4) * 26; Y += r() * 12; c.lineTo(x, Y); } } }); }
function pocas(c, y, H, cor, s) { const r = sorteio(s); for (let i = 0; i < 6; i++) { const x = r() * L, Y = y + 22 + r() * (H - y - 30), w = 20 + r() * 34; el(c, x, Y, w, w * .24, cor); el(c, x - w * .2, Y - w * .05, w * .5, w * .07, 'rgba(255,255,255,.75)'); } }
function tufo(c, x, y, s, cor) { poli(c, cor, 0, [x - 9 * s, y, x - 12 * s, y - 11 * s, x - 5 * s, y - 5 * s, x - 2 * s, y - 17 * s, x + 3 * s, y - 6 * s, x + 10 * s, y - 13 * s, x + 8 * s, y]); }
function copa(c, x, y, s, a, b, seco) { if (seco) return; c.fillStyle = TINTA; c.beginPath(); for (const [X, Y, R] of [[-30, 6, 27], [0, -16, 34], [32, 4, 28], [4, 14, 30]]) { c.moveTo(x + X * s + R * s + 3, y + Y * s); c.arc(x + X * s, y + Y * s, R * s + 3, 0, TAU); } c.fill(); c.fillStyle = b; c.beginPath(); for (const [X, Y, R] of [[-30, 6, 27], [0, -16, 34], [32, 4, 28], [4, 14, 30]]) { c.moveTo(x + X * s + R * s, y + Y * s); c.arc(x + X * s, y + Y * s, R * s, 0, TAU); } c.fill(); c.fillStyle = a; for (const [X, Y, R] of [[-34, -1, 18], [-3, -25, 23], [28, -4, 17]]) { c.beginPath(); c.arc(x + X * s, y + Y * s, R * s, 0, TAU); c.fill(); } }

const CENAS = [
  { nome: 'Quintal', desenha(c, H, y, f) {
    ceu(c, H, f, ['#ff8a3c', '#ffc163', '#ffe9ae'], ['#1f9bf0', '#76cdf9', '#dcf6ff']); raios(c, 320, 60, f ? 'rgba(255,255,255,.12)' : 'rgba(255,240,150,.32)', 16, 900);
    if (f) { nuvem(c, 40, 190, .9, '#fff', '#bfe4f7'); nuvem(c, 250, 290, .7, '#fff', '#bfe4f7'); }
    // vizinhança ao longe
    const m = f ? ['#8fd6a8', '#6cc08d'] : ['#f2a65a', '#e98a43']; pt(c, m[0], 0, () => { c.moveTo(0, y - 90); c.quadraticCurveTo(90, y - 150, 200, y - 96); c.quadraticCurveTo(300, y - 150, L, y - 84); c.lineTo(L, y); c.lineTo(0, y); });
    // casa
    ret(c, -30, y - 150, 158, 160, 4, f ? '#fff1d6' : '#ffd79a', 3); poli(c, f ? '#e8603c' : '#d1451f', 3, [-40, y - 144, 10, y - 206, 112, y - 206, 146, y - 144]); linha(c, 'rgba(23,32,74,.3)', 2, () => { for (let i = 0; i < 4; i++) { c.moveTo(-20, y - 158 - i * 14); c.lineTo(132 - i * 9, y - 158 - i * 14); } });
    ret(c, 66, y - 118, 44, 46, 4, f ? '#7fd4ff' : '#ffe48a', 3); linha(c, TINTA, 3, () => { c.moveTo(88, y - 118); c.lineTo(88, y - 72); c.moveTo(66, y - 95); c.lineTo(110, y - 95); }); ret(c, 60, y - 74, 56, 9, 3, '#2f7cf6', 3); ret(c, 8, y - 92, 40, 92, 4, f ? '#1d9e8a' : '#c97b2a', 3); el(c, 40, y - 44, 3, 3, '#ffc928', 2);
    // pé de manga
    pt(c, f ? '#8a5a34' : '#7a4a28', 3, () => { c.moveTo(322, y + 4); c.quadraticCurveTo(334, y - 60, 318, y - 120); c.lineTo(344, y - 126); c.quadraticCurveTo(346, y - 50, 358, y + 4); }); if (!f) linha(c, '#7a4a28', 6, () => { c.moveTo(330, y - 118); c.lineTo(300, y - 160); c.moveTo(332, y - 118); c.lineTo(366, y - 168); c.moveTo(314, y - 140); c.lineTo(318, y - 176); });
    copa(c, 334, y - 156, f ? 1.35 : .01, '#5fd36b', '#2ba84e', !f); if (f) for (const [X, Y] of [[296, -140], [330, -190], [366, -146], [342, -128]]) { el(c, X, y + Y, 8, 10, '#ffb52e', 2.4, .4); }
    // cerca
    for (let i = 0; i < 14; i++) { const X = 128 + i * 20; if (X > 380) break; poli(c, f ? '#ffffff' : '#ffdca8', 2.6, [X, y + 6, X, y - 42, X + 8, y - 52, X + 16, y - 42, X + 16, y + 6]); } ret(c, 124, y - 32, 270, 7, 2, f ? '#e3eef5' : '#f0bb7a', 2.4);
    // varal
    linha(c, TINTA, 2.4, () => { c.moveTo(120, y - 112); c.quadraticCurveTo(220, y - 84, 330, y - 116); }); for (const [X, Y, k] of [[158, -101, '#ff5d73'], [204, -96, '#ffc928'], [250, -97, '#4aa8ff']]) pt(c, k, 2.6, () => { c.moveTo(X, y + Y); c.lineTo(X + 26, y + Y - 1); c.lineTo(X + 34, y + Y + 12); c.lineTo(X + 26, y + Y + 15); c.lineTo(X + 25, y + Y + 33); c.lineTo(X + 1, y + Y + 33); c.lineTo(X, y + Y + 15); c.lineTo(X - 8, y + Y + 12); c.closePath(); });
    // chão
    c.fillStyle = f ? grad(c, y, H, '#7ee06b', '#2fae55') : grad(c, y, H, '#f3b45a', '#cf7a2c'); c.fillRect(0, y, L, H); linha(c, TINTA, 3, () => { c.moveTo(0, y); c.lineTo(L, y); }); if (f) { const r = sorteio(9); for (let i = 0; i < 20; i++) tufo(c, r() * L, y + 16 + r() * (H - y - 20), .7 + r() * .5, i % 2 ? '#a6f08a' : '#259a4b'); pocas(c, y, H, '#6cd0ff', 31); } else rachas(c, y, H, '#a4571b', 7);
  } },
  { nome: 'Praia', desenha(c, H, y, f) {
    ceu(c, H, f, ['#ff5e5b', '#ff9e57', '#ffe08a'], ['#0fa3e0', '#5fd2f2', '#e2fbf5']); raios(c, 90, 70, f ? 'rgba(255,255,255,.13)' : 'rgba(255,240,150,.3)', 16, 900);
    if (f) { nuvem(c, 250, 160, 1, '#fff', '#c3ebf5'); nuvem(c, 20, 300, .75, '#fff', '#c3ebf5'); }
    const m = f ? ['#3fae8a', '#2b8f72', '#7ddc9c'] : ['#c9583c', '#a9432f', '#ec8152'];
    pt(c, m[0], 3, () => { c.moveTo(210, y - 60); c.quadraticCurveTo(236, y - 128, 262, y - 128); c.quadraticCurveTo(284, y - 206, 308, y - 212); c.quadraticCurveTo(342, y - 206, 352, y - 120); c.quadraticCurveTo(372, y - 96, 400, y - 92); c.lineTo(400, y - 50); c.lineTo(200, y - 50); }); pt(c, m[2], 0, () => { c.moveTo(282, y - 150); c.quadraticCurveTo(292, y - 200, 307, y - 205); c.quadraticCurveTo(298, y - 170, 302, y - 128); });
    linha(c, TINTA, 1.8, () => { c.moveTo(250, y - 128); c.lineTo(308, y - 212); }); ret(c, 268, y - 172, 13, 8, 3, '#ffc928', 2);
    c.fillStyle = f ? grad(c, y - 60, y, '#0b86c8', '#36c6df') : grad(c, y - 60, y, '#e07a4a', '#f7bb68'); c.fillRect(0, y - 60, L, 66); linha(c, TINTA, 3, () => { c.moveTo(0, y - 60); c.lineTo(L, y - 60); }); linha(c, f ? '#d8fbff' : '#ffe9b0', 3, () => { const r = sorteio(5); for (let i = 0; i < 12; i++) { const X = r() * L, Y = y - 50 + r() * 40; c.moveTo(X, Y); c.quadraticCurveTo(X + 10, Y - 5, X + 20, Y); } });
    // veleiro
    poli(c, '#fff', 2.6, [118, y - 58, 118, y - 104, 148, y - 60]); poli(c, '#ff5d73', 2.6, [112, y - 58, 112, y - 92, 94, y - 60]); pt(c, '#2f7cf6', 2.6, () => { c.moveTo(88, y - 55); c.lineTo(154, y - 55); c.lineTo(144, y - 42); c.lineTo(98, y - 42); c.closePath(); });
    c.fillStyle = f ? grad(c, y, H, '#ffe7a8', '#f2bd62') : grad(c, y, H, '#ffc56b', '#e08a3a'); pt(c, c.fillStyle, 3, () => { c.moveTo(-5, y); c.quadraticCurveTo(100, y - 14, 200, y); c.quadraticCurveTo(300, y + 14, 395, y - 2); c.lineTo(395, H + 5); c.lineTo(-5, H + 5); });
    if (f) { pt(c, '#7be3ef', 0, () => { c.moveTo(0, y + 1); c.quadraticCurveTo(100, y - 11, 200, y + 2); c.quadraticCurveTo(300, y + 16, L, y); c.lineTo(L, y + 14); c.quadraticCurveTo(300, y + 30, 200, y + 16); c.quadraticCurveTo(100, y + 2, 0, y + 17); }); linha(c, '#fff', 5, () => { c.moveTo(0, y + 17); c.quadraticCurveTo(100, y + 2, 200, y + 16); c.quadraticCurveTo(300, y + 30, L, y + 14); }); pocas(c, y + 20, H, '#7be3ef', 77); } else rachas(c, y, H, '#b8641f', 21);
    // coqueiro
    const tr = f ? '#a8713c' : '#8f5526'; pt(c, tr, 3, () => { c.moveTo(12, y + 24); c.quadraticCurveTo(24, y - 80, 58, y - 160); c.lineTo(72, y - 154); c.quadraticCurveTo(42, y - 70, 38, y + 24); c.closePath(); }); linha(c, 'rgba(23,32,74,.4)', 2, () => { for (let i = 0; i < 8; i++) { const Y = y - i * 20; c.moveTo(22 + i * i * .55, Y); c.lineTo(38 + i * i * .5, Y - 5); } });
    for (const a of [-2.9, -2.3, -1.4, -.7, -.05, .45, 2.75]) { c.save(); c.translate(65, y - 158); c.rotate(a); pt(c, f ? '#2cb35c' : '#c98f2e', 2.8, () => { c.moveTo(0, 0); c.quadraticCurveTo(38, -26, f ? 88 : 70, f ? 6 : 26); c.quadraticCurveTo(40, -4, 0, 9); c.closePath(); }); c.restore(); } for (const [X, Y] of [[58, -148], [72, -146], [65, -140]]) el(c, X, y + Y, 8, 8, '#7a4522', 2.4);
    // guarda-sol
    linha(c, TINTA, 7, () => { c.moveTo(342, y + 34); c.lineTo(326, y - 60); }); linha(c, '#fff', 3, () => { c.moveTo(342, y + 34); c.lineTo(326, y - 60); }); c.save(); c.translate(325, y - 60); c.rotate(-.17); for (let i = 0; i < 6; i++) pt(c, i % 2 ? '#fff' : '#ff5d73', 2.4, () => { c.moveTo(0, -42); c.quadraticCurveTo(-60 + i * 20, -36, -60 + i * 20, 4); c.quadraticCurveTo(-50 + i * 20, -3, -40 + i * 20, 4); c.quadraticCurveTo(-40 + i * 20, -36, 0, -42); }); c.restore();
  } },
  { nome: 'Cerrado', desenha(c, H, y, f) {
    ceu(c, H, f, ['#e8412f', '#ff8a3a', '#ffd27a'], ['#3478e5', '#7fb9ff', '#fbe9d0']); raios(c, 195, 90, f ? 'rgba(255,255,255,.1)' : 'rgba(255,226,120,.28)', 18, 900);
    if (f) { nuvem(c, 30, 170, 1.05, '#fff', '#c9dcfa'); nuvem(c, 262, 230, .8, '#fff', '#c9dcfa'); }
    // chapadas
    const a = f ? ['#c96b4a', '#a94e3a', '#e58c5e'] : ['#b8432a', '#8f2f22', '#d9602f'];
    pt(c, a[1], 3, () => { c.moveTo(-10, y - 60); c.lineTo(14, y - 176); c.lineTo(112, y - 180); c.lineTo(150, y - 60); }); pt(c, a[0], 3, () => { c.moveTo(184, y - 4); c.lineTo(226, y - 218); c.lineTo(372, y - 212); c.lineTo(416, y - 4); }); linha(c, a[2], 7, () => { c.moveTo(222, y - 180); c.lineTo(378, y - 174); c.moveTo(214, y - 140); c.lineTo(386, y - 134); c.moveTo(12, y - 146); c.lineTo(120, y - 148); });
    linha(c, a[1], 3, () => { for (const X of [248, 330, 352]) { c.moveTo(X, y - 212); c.lineTo(X - 6, y - 70); } }); ret(c, 226, y - 226, 146, 13, 6, f ? '#4fb55a' : '#b98a2c', 3); ret(c, 12, y - 188, 102, 12, 6, f ? '#4fb55a' : '#b98a2c', 3);
    if (f) { pt(c, '#c9f1ff', 3, () => { c.moveTo(280, y - 222); c.lineTo(308, y - 222); c.lineTo(316, y - 20); c.lineTo(272, y - 20); }); linha(c, '#6fc6f2', 4, () => { for (const X of [286, 295, 304]) { c.moveTo(X, y - 212); c.lineTo(X, y - 30); } }); for (const X of [262, 282, 304, 324]) el(c, X, y - 26, 17, 13, '#fff'); }
    pt(c, f ? '#74c365' : '#d98a3a', 3, () => { c.moveTo(-5, y - 38); c.quadraticCurveTo(100, y - 66, 220, y - 30); c.quadraticCurveTo(320, y - 10, 395, y - 34); c.lineTo(395, y + 5); c.lineTo(-5, y + 5); });
    c.fillStyle = f ? grad(c, y, H, '#a9d86a', '#4d9f4a') : grad(c, y, H, '#e0632f', '#a63a1e'); c.fillRect(-2, y, L + 4, H); linha(c, TINTA, 3, () => { c.moveTo(0, y); c.lineTo(L, y); });
    if (f) { const r = sorteio(4); for (let i = 0; i < 22; i++) tufo(c, r() * L, y + 14 + r() * (H - y - 16), .8 + r() * .5, i % 2 ? '#d5f08a' : '#3f8c40'); pocas(c, y, H, '#7ccdf5', 12); } else rachas(c, y, H, '#6e2012', 3);
    // ipê torto
    pt(c, f ? '#7a5138' : '#5f3524', 3, () => { c.moveTo(16, y + 22); c.quadraticCurveTo(44, y - 20, 28, y - 62); c.quadraticCurveTo(20, y - 90, 48, y - 122); c.lineTo(62, y - 114); c.quadraticCurveTo(42, y - 88, 50, y - 60); c.quadraticCurveTo(62, y - 16, 54, y + 22); c.closePath(); }); linha(c, TINTA, 12, () => { c.moveTo(48, y - 70); c.quadraticCurveTo(76, y - 84, 88, y - 118); }); linha(c, f ? '#7a5138' : '#5f3524', 6, () => { c.moveTo(48, y - 70); c.quadraticCurveTo(76, y - 84, 88, y - 118); }); if (!f) linha(c, '#5f3524', 5, () => { c.moveTo(54, y - 116); c.lineTo(36, y - 158); c.moveTo(56, y - 116); c.lineTo(76, y - 156); c.moveTo(88, y - 116); c.lineTo(106, y - 146); });
    if (f) { copa(c, 50, y - 146, 1.05, '#ffe45c', '#f5b400'); copa(c, 98, y - 124, .62, '#ffe45c', '#f5b400'); const r = sorteio(8); for (let i = 0; i < 12; i++) el(c, 10 + r() * 110, y + 8 + r() * 40, 4, 2.4, '#ffd52e'); }
    // cupinzeiro e mandacaru
    pt(c, f ? '#b8653c' : '#9c3f20', 3, () => { c.moveTo(338, y + 30); c.quadraticCurveTo(334, y - 20, 356, y - 40); c.quadraticCurveTo(380, y - 28, 386, y + 30); c.closePath(); }); el(c, 356, y - 8, 4, 5, TINTA); el(c, 368, y + 8, 3, 4, TINTA); el(c, 352, y + 14, 3, 4, TINTA);
  } },
  { nome: 'Cidade', desenha(c, H, y, f) {
    ceu(c, H, f, ['#b8324f', '#f0653f', '#ffbd59'], ['#3a49c4', '#7d7ff0', '#ffc4dd']); raios(c, 60, 80, f ? 'rgba(255,255,255,.08)' : 'rgba(255,226,120,.24)', 18, 900);
    if (f) { nuvem(c, 240, 150, .95, '#ffe6f3', '#b9a8ee'); nuvem(c, 10, 250, .7, '#ffe6f3', '#b9a8ee'); }
    const r = sorteio(12); const longe = f ? '#5b5fd0' : '#c9483c'; for (let i = 0; i < 9; i++) { const X = i * 46 - 12, h = 110 + r() * 120; ret(c, X, y - h, 42, h + 6, 2, longe); c.fillStyle = f ? 'rgba(255,240,170,.55)' : 'rgba(255,214,120,.5)'; for (let a = 0; a < 3; a++) for (let b = 0; b < h / 20 - 1; b++) if (r() > .45) c.fillRect(X + 7 + a * 11, y - h + 10 + b * 20, 6, 9); }
    const predio = (X, w, h, cor, jan) => { ret(c, X, y - h, w, h + 8, 3, cor, 3); for (let b = 0; b < Math.floor((h - 26) / 36); b++) for (let a = 0; a < Math.floor((w - 12) / 26); a++) { const XX = X + 11 + a * 26, YY = y - h + 18 + b * 36; ret(c, XX, YY, 16, 20, 2, r() > .4 ? jan : TINTA, 2.4); if (r() > .7) ret(c, XX - 3, YY + 14, 22, 9, 2, '#dfe8ef', 2.2); } };
    predio(-14, 96, 214, f ? '#ff8f7a' : '#e8683f', f ? '#ffe98a' : '#ffd36a'); predio(292, 120, 180, f ? '#5fc7c0' : '#d98a3a', f ? '#fff3b0' : '#ffd36a'); predio(92, 84, 134, f ? '#ffd166' : '#f0a03c', f ? '#8ff0ff' : '#ffe48a');
    // caixas d'água
    for (const [X, Y] of [[20, -214], [330, -180]]) { ret(c, X + 6, y + Y - 12, 6, 14, 0, TINTA); ret(c, X + 40, y + Y - 12, 6, 14, 0, TINTA); ret(c, X, y + Y - 46, 52, 36, 6, '#2f7cf6', 3); ret(c, X - 4, y + Y - 54, 60, 11, 5, '#1450b8', 3); c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(X + 8, y + Y - 38, 6, 22); }
    linha(c, TINTA, 2.4, () => { c.moveTo(134, y - 134); c.lineTo(134, y - 186); c.moveTo(116, y - 176); c.lineTo(152, y - 180); c.moveTo(122, y - 164); c.lineTo(146, y - 166); });
    // laje: chão ladrilhado, muro, gambiarra de luz
    ret(c, -6, y - 26, L + 12, 34, 2, f ? '#fbe3f0' : '#f3b27a', 3); for (let i = 0; i < 13; i++) { ret(c, i * 33 - 14, y - 19, 20, 18, 9, f ? '#7d7ff0' : '#c9603a', 2.2); }
    c.fillStyle = f ? grad(c, y + 6, H, '#8fd0e8', '#4b86c9') : grad(c, y + 6, H, '#e88b52', '#b3492f'); c.fillRect(0, y + 8, L, H); linha(c, f ? 'rgba(255,255,255,.4)' : 'rgba(90,20,20,.3)', 2.4, () => { for (let i = -5; i < 14; i++) { c.moveTo(195 + (i - 4) * 40, y + 8); c.lineTo(195 + (i - 4) * 86, H + 10); } for (let i = 0, Y = y + 30; Y < H; i++, Y += 26 + i * 7) { c.moveTo(0, Y); c.lineTo(L, Y); } }); if (f) pocas(c, y + 10, H, '#c5f3ff', 44); else rachas(c, y + 8, H, '#7d2a1c', 50);
    linha(c, TINTA, 2.2, () => { c.moveTo(82, y - 118); c.quadraticCurveTo(190, y - 62, 292, y - 122); }); for (let i = 0; i < 8; i++) { const k = i / 7, X = 86 + k * 202, Y = y - 118 + Math.sin(k * PI) * 27 + 6; el(c, X, Y, 6, 7, ['#ff5d73', '#ffe14a', '#4fdc7a', '#4aa8ff'][i % 4], 2.2); }
  } },
  { nome: 'Vulcão', desenha(c, H, y, f) {
    ceu(c, H, f, ['#2b0f3a', '#8f1f3f', '#ff6a2e'], ['#123a7a', '#2f86c9', '#b9f3e4']); if (f) { const r = sorteio(6); for (let i = 0; i < 40; i++) el(c, r() * L, r() * H * .4, 1.4, 1.4, 'rgba(255,255,255,.8)'); el(c, 70, 130, 30, 30, '#fff6d8'); el(c, 82, 122, 26, 26, '#16417f'); nuvem(c, 236, 120, 1, '#e8fbff', '#8fc6e6'); } else { raios(c, 195, y - 210, 'rgba(255,170,60,.2)', 18, 900); nuvem(c, 30, 110, 1.1, '#5a2140', '#3b1430'); nuvem(c, 250, 170, 1, '#5a2140', '#3b1430'); }
    const v = f ? ['#4a6a8f', '#35506f', '#6d8fb0'] : ['#5b2436', '#3c1528', '#7d3344'];
    pt(c, v[0], 3, () => { c.moveTo(-10, y - 10); c.quadraticCurveTo(100, y - 70, 142, y - 226); c.lineTo(250, y - 226); c.quadraticCurveTo(292, y - 70, 402, y - 10); c.closePath(); }); pt(c, v[1], 0, () => { c.moveTo(250, y - 224); c.quadraticCurveTo(290, y - 70, 398, y - 12); c.lineTo(250, y - 12); c.quadraticCurveTo(236, y - 120, 226, y - 224); }); el(c, 196, y - 226, 54, 13, f ? '#2fc7e8' : '#ffb02e', 3);
    const rio = (cor, luz, l) => { for (const [X, d] of [[166, -46], [204, 8], [232, 66]]) { const q = () => { c.moveTo(X, y - 224); c.bezierCurveTo(X + d * .3, y - 150, X - 14 + d, y - 110, X + d * 1.5, y - 6); }; linha(c, TINTA, l + 6, q); linha(c, cor, l, q); linha(c, luz, l * .35, q); } }; f ? rio('#35c4ea', '#d5fbff', 18) : rio('#ff5a1f', '#ffe27a', 18);
    if (f) { for (const X of [96, 212, 330]) for (const d of [-16, 0, 16]) el(c, X + d, y - 4, 15, 11, '#fff'); }
    c.fillStyle = f ? grad(c, y, H, '#49b59a', '#1f6f7a') : grad(c, y, H, '#6b2438', '#2c0f22'); c.fillRect(-2, y, L + 4, H); linha(c, TINTA, 3, () => { c.moveTo(0, y); c.lineTo(L, y); }); if (f) { pocas(c, y, H, '#7be8f0', 15); const r = sorteio(3); for (let i = 0; i < 16; i++) tufo(c, r() * L, y + 16 + r() * (H - y - 18), .9, i % 2 ? '#8ff0b0' : '#1d7d6a'); } else { rachas(c, y, H, '#ff7a2e', 13); rachas(c, y, H, '#ffb02e', 27); }
    for (const [X, s] of [[14, 1], [372, 1.2]]) { poli(c, v[1], 3, [X - 30 * s, y + 26, X - 20 * s, y - 34 * s, X - 2 * s, y - 56 * s, X + 16 * s, y - 26 * s, X + 30 * s, y + 26]); poli(c, v[2], 0, [X - 16 * s, y + 10, X - 13 * s, y - 28 * s, X - 3 * s, y - 44 * s, X - 2 * s, y + 6]); }
  } },
];
G.Cenas = { L, lista: CENAS };
})(window);
