// Os desenhos: cada departamento tem a sua janela para o mundo. Tela lógica de 360 x 260.
(function () {
'use strict';
var K = '#17332e', LW = 2, c, T = 0;
var PELE = ['#f2c39b', '#8d5a3a', '#c98d5f'];
function pinta(cor, sem) { if (cor) { c.fillStyle = cor; c.fill(); } if (!sem) { c.strokeStyle = K; c.lineWidth = LW; c.lineJoin = c.lineCap = 'round'; c.stroke(); } }
function el(x, y, a, b, cor, sem, rot) { c.beginPath(); c.ellipse(x, y, Math.max(.01, a), Math.max(.01, b), rot || 0, 0, 7); pinta(cor, sem); }
function rr(x, y, w, h, r, cor, sem) { c.beginPath(); c.roundRect(x, y, w, h, r); pinta(cor, sem); }
function pol(p, cor, sem) { c.beginPath(); for (var i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); pinta(cor, sem); }
function lin(p, w, cor) { c.beginPath(); for (var i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.lineWidth = w; c.strokeStyle = cor || K; c.lineCap = c.lineJoin = 'round'; c.stroke(); }
function cam(d, cor, sem) { c.beginPath(); var p = new Path2D(d); if (cor) { c.fillStyle = cor; c.fill(p); } if (!sem) { c.strokeStyle = K; c.lineWidth = LW; c.lineJoin = c.lineCap = 'round'; c.stroke(p); } }
function membro(p, w, cor) { lin(p, w + LW * 2, K); lin(p, w, cor); }
function tx(s, x, y, t, cor, al, peso) { c.font = (peso || 700) + ' ' + t + 'px Barlow,sans-serif'; c.textAlign = al || 'center'; c.textBaseline = 'middle'; c.fillStyle = cor || K; c.fillText(s, x, y); }
function placa(s, x, y, t, cor) { c.font = '700 ' + (t || 14) + 'px Barlow,sans-serif'; var w = c.measureText(s).width + 16, h = (t || 14) + 10; x = Math.max(w / 2 + 4, Math.min(356 - w / 2, x)); rr(x - w / 2, y - h / 2, w, h, 5, cor || '#fff'); tx(s, x, y + 1, t || 14); }
function sp(x, y, h, f, flip, rot) { var a = LW, s = h / 100; c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(flip ? -s : s, s); LW = Math.min(9, 2 / s); f(); LW = a; c.restore(); }
function ceu(a, b) { var g = c.createLinearGradient(0, 0, 0, 260); g.addColorStop(0, a); g.addColorStop(1, b || a); c.fillStyle = g; c.fillRect(-20, -20, 400, 300); }
function chao(y, cor) { c.fillStyle = cor; c.fillRect(-20, y, 400, 300 - y); lin([-20, y, 380, y], 2); }
function sol(x, y, r) { for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6 + T * .15; lin([x + Math.cos(a) * r * 1.25, y + Math.sin(a) * r * 1.25, x + Math.cos(a) * r * 1.5, y + Math.sin(a) * r * 1.5], 3, '#ffb21e'); } el(x, y, r, r, '#ffcf3f'); }
function nuvem(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.arc(0, 0, 14, Math.PI * .5, Math.PI * 1.5); c.arc(14, -12, 16, Math.PI, Math.PI * 1.9); c.arc(36, -4, 13, Math.PI * 1.4, Math.PI * .5); c.closePath(); pinta('#fff'); c.restore(); }
var cl = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; }, sua = function (x) { x = cl(x); return x * x * (3 - 2 * x); }, mix = function (a, b, k) { return a + (b - a) * k; };
var quica = function (x) { x = cl(x); return x === 1 ? 1 : 1 - Math.pow(2, -9 * x) * Math.cos(x * 14); };

/* ---- gente e bichos: 100 de altura, pés em 0,0, olhando para a direita ---- */
function rosto(x, y, hum, o) { var k = o || 1; el(x + 1 * k, y, 1.7 * k, 2.3 * k, K, 1); el(x + 10 * k, y, 1.7 * k, 2.3 * k, K, 1); c.beginPath(); if (hum > 0) c.arc(x + 5.500 * k, y + 5 * k, 5 * k, .2, Math.PI - .2); else if (hum < 0) c.arc(x + 5.500 * k, y + 13 * k, 5 * k, Math.PI + .3, -.3); else c.ellipse(x + 5.500 * k, y + 9 * k, 3 * k, 4 * k, 0, 0, 7); c.lineWidth = 2.500 * k; c.strokeStyle = K; c.stroke(); }
function pessoa(x, y, h, o) {
  o = o || {}; var pl = o.p || PELE[0], r = o.r || '#e2402b', cb = o.c || '#4a2c1f', q = o.pose || 'normal', b = T * 12 + x;
  sp(x, y, h, function () {
    var a = q === 'corre' ? Math.sin(b) * 13 : 0, cal = o.cal || '#2b5a8c';
    if (q === 'senta') { membro([-4, -34, 16, -30, 17, -4], 9, cal); }
    else { membro([-6, -34, -7 + a, -4], 9, cal); membro([6, -34, 7 - a, -4], 9, cal); }
    var br = { normal: [-13, -56, -20, -38, 13, -56, 20, -38], cima: [-13, -58, -27, -88, 13, -58, 27, -88], corre: [-13, -56, -28, -50 + a, 13, -56, 28, -56 - a], frente: [-10, -56, 14, -50, 10, -56, 30, -58], senta: [-13, -56, -18, -36, 13, -56, 24, -44] }[q];
    membro(br.slice(0, 4), 7, o.manga ? r : pl);
    if (o.longo) rr(-19, -92, 34, 44, 12, cb);
    if (o.saia) pol([-12, -62, 12, -62, 20, -24, -20, -24], r); else rr(-14, -64, 28, 34, 8, r);
    if (o.faixa) lin([-10, -60, 11, -34], 5, o.faixa);
    membro(br.slice(4), 7, o.manga ? r : pl);
    if (o.capelo) el(0, -80, 21, 21, '#fff');
    el(0, -80, 15, 16, pl);
    if (!o.careca) cam('M-16 -80 Q-18 -100 0 -99 Q18 -99 16 -84 Q8 -92 -4 -90 Q-10 -88 -12 -78 Z', cb);
    if (o.coque) el(-6, -101, 8, 7, cb);
    if (o.bigode) cam('M-2 -72 Q6 -78 14 -72 Q6 -69 -2 -72Z', cb);
    rosto(1, -82, o.hum === undefined ? 1 : o.hum);
    if (o.oculos) { el(2, -82, 5.500, 5.500, null); el(12, -82, 5.500, 5.500, null); }
    if (o.chapeu === 'palha') { el(0, -93, 25, 5, '#f0c860'); cam('M-12 -94 Q-10 -108 0 -108 Q10 -108 12 -94Z', '#f0c860'); }
    if (o.chapeu === 'mestre') { el(0, -95, 19, 5, '#fff'); cam('M-13 -97 Q-22 -118 0 -117 Q22 -118 13 -97Z', '#fff'); }
    if (o.chapeu === 'bico') cam('M-26 -92 Q0 -122 26 -92 Q0 -100 -26 -92Z', '#23405e');
    if (o.chapeu === 'mole') { el(0, -94, 24, 5, '#e9e2cf'); rr(-12, -106, 24, 12, 4, '#e9e2cf'); }
    if (o.chapeu === 'boina') el(-2, -96, 18, 7, '#7a2331');
    if (o.capelo) { c.beginPath(); c.ellipse(5, -80, 14, 13, 0, 0, 7); c.fillStyle = 'rgba(140,200,235,.45)'; c.fill(); }
    if (o.boia) el(0, -38, 22, 9, '#ff8fb0');
  }, o.flip, o.rot);
}
var B = {};
B.cachorro = function (o) { o = o || {}; var w = Math.sin(T * 10) * 8; membro([-52, -48, -66, -66 + w], 8, '#c67a3c'); [-40, -28, 22, 34].forEach(function (x) { membro([x, -28, x, -4], 10, '#c67a3c'); }); el(-4, -42, 48, 22, '#d98d4c'); el(-18, -46, 16, 11, '#f6e3c5', 1); el(46, -70, 24, 22, '#d98d4c'); el(66, -62, 14, 10, '#f6e3c5'); el(77, -66, 5, 4, K, 1); el(52, -76, 3, 4, K, 1); el(32, -70, 8, 18, '#8a4b22', 0, .3); if (o.triste) lin([60, -54, 68, -57, 74, -54], 2.500); else cam('M58 -55 Q66 -47 73 -54', null); };
B.elefante = function () { [-44, -26, 18, 34].forEach(function (x) { rr(x - 8, -38, 17, 38, 5, '#93a5b1'); }); lin([-58, -60, -66, -36], 4); el(-6, -58, 54, 36, '#a9bac5'); membro([64, -62, 78, -40, 74, -14, 84, -10], 11, '#a9bac5'); el(48, -72, 27, 25, '#a9bac5'); el(28, -70, 17, 23, '#8d9faa'); el(56, -78, 3, 4, K, 1); cam('M60 -56 Q70 -50 76 -58', '#fff'); };
B.girafa = function () { [-22, -13, 11, 20].forEach(function (x) { membro([x, -40, x, -2], 4, '#f0c14f'); }); el(0, -45, 27, 12, '#f0c14f'); pol([13, -50, 27, -46, 35, -88, 27, -90], '#f0c14f'); el(37, -92, 13, 6.500, '#f0c14f', 0, .2); lin([28, -96, 27, -103], 3); lin([33, -97, 33, -104], 3); [[-14, -47, 5], [-2, -42, 5], [9, -49, 5], [24, -62, 3], [27, -73, 3], [30, -83, 2.500]].forEach(function (p) { el(p[0], p[1], p[2], p[2] * .8, '#9c5a26', 1); }); el(36, -94, 1.500, 2, K, 1); lin([-26, -46, -33, -32], 2.500); };
B.capivara = function (o) { [-46, -30, 20, 34].forEach(function (x) { membro([x, -22, x, -4], 11, '#7c4e2b'); }); cam('M-66 -34 Q-68 -78 -20 -80 Q24 -82 40 -72 L70 -74 Q92 -72 92 -54 Q92 -38 70 -38 L48 -36 Q40 -16 0 -16 Q-60 -14 -66 -34Z', '#a86c3d'); el(36, -80, 7, 8, '#7c4e2b'); el(60, -64, 3, 3.500, K, 1); el(88, -60, 3, 4, K, 1); cam('M70 -46 Q80 -42 88 -46', null); };
B.galinha = function () { lin([-6, -26, -6, -2, 2, -2], 5, '#e8912a'); lin([10, -26, 10, -2, 18, -2], 5, '#e8912a'); cam('M-52 -66 Q-34 -50 -20 -52 Q-6 -54 8 -78 Q14 -96 28 -92 Q44 -88 38 -66 Q36 -22 0 -22 Q-44 -22 -52 -66Z', '#fff'); cam('M16 -92 Q14 -106 22 -98 Q26 -110 30 -98 Q38 -104 36 -90Z', '#e2402b'); pol([41, -80, 56, -75, 40, -71], '#ffb21e'); el(31, -82, 3, 4, K, 1); cam('M-26 -46 Q-8 -32 8 -48', null); };
B.onca = function () { membro([-50, -44, -72, -54, -76, -76], 7, '#f0a83a'); [-42, -30, 22, 34].forEach(function (x) { membro([x, -26, x, -4], 10, '#f0a83a'); }); el(-4, -42, 50, 20, '#f0a83a'); el(34, -84, 7, 7, '#f0a83a'); el(56, -84, 7, 7, '#f0a83a'); el(46, -66, 23, 20, '#f0a83a'); el(52, -58, 12, 8, '#fff3da'); el(54, -63, 4, 3, K, 1); el(40, -70, 3, 3.500, K, 1); el(56, -71, 3, 3.500, K, 1); [[-40, -46], [-26, -36], [-22, -52], [-6, -42], [8, -52], [14, -36]].forEach(function (p) { el(p[0], p[1], 5, 4, null); }); };
B.lobo = function () { cam('M-26 0 Q-34 -44 -8 -60 L4 -78 L-2 -92 L10 -88 L34 -112 L30 -92 Q24 -72 20 -58 Q30 -30 26 0Z', '#5d6b86'); lin([10, 0, 10, -30], 4); membro([-26, -8, -46, -20, -44, -38], 8, '#5d6b86'); el(14, -88, 2, 2.500, K, 1); el(33, -110, 3.500, 3, K, 1); };
B.vaca = function () { [-42, -28, 24, 38].forEach(function (x) { membro([x, -28, x, -4], 10, '#fff'); }); rr(-54, -70, 104, 48, 18, '#fff'); el(-24, -56, 16, 10, K, 1); el(16, -40, 13, 9, K, 1); lin([-54, -58, -64, -34], 4); lin([44, -92, 40, -104], 5); lin([66, -92, 72, -104], 5); el(56, -78, 18, 20, '#fff'); el(62, -64, 16, 10, '#ffb3c0'); el(58, -64, 2, 3, K, 1); el(68, -64, 2, 3, K, 1); el(50, -82, 3, 4, K, 1); el(64, -82, 3, 4, K, 1); };
B.passaro = function (cor, asa, bico) { lin([-4, -24, -4, -2, 6, -2], 5, '#e8912a'); lin([10, -24, 10, -2, 20, -2], 5, '#e8912a'); pol([-36, -40, -78, -24, -72, -44], asa || cor); cam('M-44 -44 Q-30 -76 4 -92 Q38 -102 42 -72 Q44 -22 0 -22 Q-34 -22 -44 -44Z', cor); cam('M-34 -46 Q-10 -62 12 -52 Q4 -28 -22 -34Z', asa || cor); pol([40, -82, 62, -74, 40, -66], bico || '#ffb21e'); el(26, -80, 4, 5, K, 1); el(27, -82, 1.500, 1.500, '#fff', 1); };
B.dino = function (o) { o = o || {}; membro([-10, -34, -14, -4, -4, -4], 12, '#5da14d'); membro([14, -34, 14, -4, 24, -4], 12, '#5da14d'); cam('M-92 -26 Q-54 -30 -36 -52 Q-14 -76 8 -72 Q14 -104 42 -104 Q72 -102 74 -84 L46 -78 Q38 -72 36 -60 Q32 -24 0 -24 Q-44 -20 -92 -26Z', '#76bd62'); cam('M46 -79 L70 -74 Q60 -64 42 -68', '#fff'); el(44, -92, 4, 5, K, 1); membro([28, -56, 42, -52, 44, -58], 5, '#76bd62'); if (!o.bb) for (var i = 0; i < 4; i++) pol([-40 + i * 13, -56 - i * 6, -36 + i * 13, -68 - i * 6, -27 + i * 13, -62 - i * 5], '#e8912a'); };
B.peru = B.galinha;
function bicho(k, x, y, h, flip, o, rot) { sp(x, y, h, function () { B[k](o); }, flip, rot); }
function arvore(x, y, h, cor, neve) { sp(x, y, h, function () { rr(-6, -46, 12, 46, 3, '#8a5a33'); if (cor) { cam('M-34 -44 Q-46 -66 -26 -78 Q-20 -102 4 -98 Q30 -100 30 -76 Q46 -62 32 -44 Q0 -34 -34 -44Z', cor); } else { lin([0, -44, -22, -76], 6, '#8a5a33'); lin([0, -44, 22, -80], 6, '#8a5a33'); lin([0, -44, 0, -92], 6, '#8a5a33'); if (neve) { el(-22, -78, 12, 5, '#fff'); el(22, -82, 12, 5, '#fff'); el(0, -94, 11, 5, '#fff'); } } }); }
function casa(x, y, h, cor, neve) { sp(x, y, h, function () { rr(-44, -58, 88, 58, 3, cor || '#ffe9a3'); pol([-56, -56, 0, -100, 56, -56], neve ? '#fff' : '#c8472f'); rr(-10, -34, 20, 34, 2, '#7a4a2a'); rr(-36, -44, 18, 16, 2, '#9fd4ea'); rr(18, -44, 18, 16, 2, '#9fd4ea'); }); }
function neve(q) { for (var i = 0; i < (q || 40); i++) { var x = (i * 97 + Math.sin(T + i) * 10) % 370, y = (i * 53 + T * (24 + i % 5 * 6)) % 270; el(x, y, 2.200, 2.200, '#fff', 1); } }
function terra(x, y, r, tilt) {
  c.save(); c.translate(x, y); c.rotate((tilt || 0) * Math.PI / 180); lin([0, -r * 1.4, 0, r * 1.4], 2.500); el(0, 0, r, r, '#58aee0'); c.save(); c.beginPath(); c.arc(0, 0, r - 1, 0, 7); c.clip();
  c.fillStyle = '#5fae52'; [[-.35, -.45, .5, .32], [.1, .3, .32, .45], [.75, -.1, .3, .5]].forEach(function (p) { c.beginPath(); c.ellipse(p[0] * r, p[1] * r, p[2] * r, p[3] * r, .4, 0, 7); c.fill(); }); lin([-r, 0, r, 0], 1.500, '#fff'); c.restore(); c.restore();
}
function sombra(x, y, r, ang) { c.save(); c.translate(x, y); c.rotate(ang); c.beginPath(); c.arc(0, 0, r, -Math.PI / 2, Math.PI / 2); c.closePath(); c.fillStyle = 'rgba(16,24,58,.62)'; c.fill(); c.restore(); }
function estrelas(q) { c.fillStyle = '#fff'; for (var i = 0; i < q; i++) { c.globalAlpha = .4 + .5 * Math.abs(Math.sin(i * 7 + T * .8)); c.fillRect((i * 83 + 17) % 360, (i * 47 + 9) % 190, i % 4 ? 1.500 : 2.500, i % 4 ? 1.500 : 2.500); } c.globalAlpha = 1; }

var S = {};
/* L = valores no painel agora; R = último resultado aplicado; t = segundos desde que ligou */
S.grav = function (p, R, L, t) {
  var g = R.g, cor = { 1.6: ['#0f1a35', '#2a3558', '#b9bcc9'], 3.7: ['#e8a27a', '#f6cfa6', '#c4603a'], 9.8: ['#8fd3f0', '#dff3f5', '#6fb765'], 11.2: ['#24458f', '#5f8fd6', '#4a76bd'], 24.8: ['#d9a066', '#f3dcb4', '#b8794a'] }[g];
  ceu(cor[0], cor[1]); if (g === 1.6) estrelas(40);
  chao(224, cor[2]);
  var D = R.D, m = Math.min(33, 292 / (D + .4)), X = function (x) { return 36 + x * m; }, Y = function (y) { return 224 - y * m; };
  var xa = X(D); rr(xa + 15, Y(4.9), 7, Y(0) - Y(4.9), 1, '#e8eef0'); rr(xa + 9, Y(4.7), 7, Y(3) - Y(4.7), 1, '#fff'); 
  var a = L.a || R.a, rad = a * Math.PI / 180;
  if (t >= R.dur) { c.setLineDash([5, 6]); lin([X(0) + 6, Y(2), X(0) + 6 + Math.cos(rad) * 30, Y(2) - Math.sin(rad) * 30], 3, g === 1.6 ? '#fff' : K); c.setLineDash([]); }
  pessoa(28, 226, 1.75 * m, { r: '#ffb21e', p: PELE[1], c: '#17120f', pose: t < .5 ? 'cima' : 'frente', hum: R.ok && t > R.dur ? 1 : t < R.dur ? 0 : -1 });
  var vis = Math.min(1, t / (R.dur - .5)), pt = [], x, y, vx = R.f * Math.cos(R.a * Math.PI / 180), vy = R.f * Math.sin(R.a * Math.PI / 180), fim = R.ok ? D / vx : R.tv;
  for (var i = 0; i <= 40; i++) { var s = fim * vis * i / 40; x = vx * s; y = 2 + vy * s - g * s * s / 2; pt.push(X(x), Y(y)); }
  c.setLineDash([2, 8]); lin(pt, 3, g === 1.6 || g === 11.2 ? '#ffe9a3' : K); c.setLineDash([]);
  if (t >= R.dur && R.ok) y = Math.max(.35, 3 - (t - R.dur) * 5 - 0);
  var bx = X(x), by = Y(y);
  if (by < 8 || bx > 352) { var px = Math.min(300, Math.max(60, bx)); placa(by < 8 ? 'Bola a ' + M.n(y, 0) + ' m de altura' : 'Bola a ' + M.n(x, 0) + ' m daqui', px, 20, 13, '#ffe9a3'); }
  else if (R.des === 'panqueca' && vis === 1) el(bx, by - 1, 14, 4, '#e8772e'); else { el(bx, by, 8, 8, '#e8772e'); lin([bx - 8, by, bx + 8, by], 1.500); }
  lin([xa - 12, Y(3.05), xa + 10, Y(3.05)], 5, '#e2402b'); lin([xa - 10, Y(3.05) + 3, xa - 6, Y(2.5), xa + 5, Y(2.5), xa + 9, Y(3.05) + 3], 1.500, '#fff');
  lin([X(0), 240, xa, 240], 2); placa('Cesta a ' + M.n(D) + ' m', (X(0) + xa) / 2, 241, 13); 
};
S.escala = function (p, R, L, t) {
  var k = sua(t / 1.2), h = R.de * Math.pow(R.tam / R.de, k), mx = Math.max(h * (R.b === 'girafa' ? 1 : 1.45), 4), m = 178 / mx;
  ceu('#bfe6ef', '#eef7ea'); nuvem(50, 40, .8); nuvem(250, 28, .7); chao(222, '#7cc06d');
  if (R.des === 'casa' && k === 1) { sp(236, 224, 4 * m, function () { pol([-52, 0, -46, -30, -20, -38, 10, -30, 46, -38, 54, 0], '#ffe9a3'); pol([-64, -26, -8, -44, 60, -30, 50, -20, -50, -18], '#c8472f'); }); tx('CREC!', 90, 120, 26, '#e2402b'); } else casa(300, 222, 4 * m, '#ffe9a3');
  pessoa(R.des === 'casa' && k === 1 ? 50 : 212, 224, Math.max(2, 1.4 * m), { r: '#7a4fb3', saia: 1, longo: 1, hum: R.ok && k === 1 ? 1 : 0, pose: R.ok ? 'cima' : 'normal', p: PELE[2] });
  if (R.des === 'casa' && k === 1) bicho(R.b, 236, 222 - 1.5 * m, h * m); else bicho(R.b, R.b === 'girafa' ? 92 : 100, 224, h * m);
  if (h * m < 9) { c.save(); c.beginPath(); c.arc(100, 130, 42, 0, 7); c.fillStyle = '#dff3f5'; c.fill(); c.clip(); bicho(R.b, 98, 152, 46); c.restore(); c.lineWidth = 6; c.strokeStyle = K; c.beginPath(); c.arc(100, 130, 42, 0, 7); c.stroke(); lin([100, 174, 100, 216], 2); }
  placa(M.tam(h), R.des === 'casa' && k === 1 ? 170 : 100, 241, 15, '#ffe9a3'); placa('Menina: 1,4 m', 252, 241, 12);
};
S.escrita = function (p, R, L, t) {
  var ok = R.ok, k = R.k, e = cl(t / .6);
  if (R.cena === 'mesa') {
    ceu('#f7d9a8', '#f7d9a8'); chao(212, '#b9764a'); rr(30, 60, 62, 56, 4, '#9fd4ea'); lin([61, 60, 61, 116], 2);
    var vo = { r: '#7a4fb3', c: '#dfe3e6', coque: 1, oculos: 1, saia: 1, cal: '#d8a37a' };
    if (ok) { pessoa(180, 214, 116, Object.assign(vo, { pose: 'cima' })); [[84, '#2f9e44', 1], [276, '#e2402b', 0]].forEach(function (q, i) { pessoa(q[0], 216, 92, { r: q[1], p: PELE[i], pose: 'senta', flip: i }); }); rr(66, 172, 228, 12, 4, '#fff'); lin([84, 184, 84, 222], 6); lin([276, 184, 276, 222], 6); el(180, 166, 40, 8, '#fff'); el(180, 160, 26, 10, '#e8772e'); el(120, 169, 16, 4, '#fff'); el(240, 169, 16, 4, '#fff'); }
    else { var s = (T * 40) % 40; pessoa(80 + s * .3, 216, 116, Object.assign(vo, { pose: 'corre', hum: 1 })); lin([116 + s * .3, 156, 116 + s * .3, 110], 4); lin([108 + s * .3, 100, 108 + s * .3, 112, 124 + s * .3, 112, 124 + s * .3, 100], 3.500); lin([116 + s * .3, 100, 116 + s * .3, 112], 3.500); pessoa(206 + s * .3, 216, 92, { r: '#2f9e44', pose: 'corre', hum: 0 }); pessoa(286 + s * .3, 216, 80, { r: '#e2402b', p: PELE[1], c: '#17120f', pose: 'corre', hum: 0 }); }
  } else if (R.cena === 'praia') {
    ceu('#8fd3f0', '#dff3f5'); sol(312, 42, 18); chao(150, '#3f9fc9'); chao(182, '#f3d999'); lin([44, 214, 44, 70], 5, '#8a5a33'); cam('M-10 86 Q44 24 98 86Z', '#e2402b');
    pessoa(250, 232, 112, { r: '#2f9e44', chapeu: 'palha', pose: ok ? 'cima' : 'normal', hum: ok ? 1 : -1 }); rr(96, 190, 92, 10, 4, '#fff'); lin([106, 200, 106, 238], 5); lin([178, 200, 178, 238], 5);
    var y = 190 - (1 - quica(e)) * 40;
    if (k === 'coco') { el(142, y - 24, 25, 24, '#5fae52'); el(142, y - 43, 14, 5, '#fff'); lin([146, y - 44, 156, y - 70], 5, '#e2402b'); }
    else if (k === 'cocô') { rr(120, y - 44, 44, 44, 6, 'rgba(255,255,255,.75)'); el(142, y - 48, 21, 9, '#8a5a33'); el(142, y - 60, 14, 8, '#8a5a33'); el(142, y - 71, 7, 7, '#8a5a33'); lin([156, y - 54, 166, y - 86], 4, '#e2402b'); for (var i = 0; i < 3; i++) { var a = T * 4 + i * 2; el(142 + Math.cos(a) * 34, y - 70 + Math.sin(a * 1.3) * 14, 2.500, 2, K, 1); } }
    else { rr(122, y - 44, 40, 44, 6, 'rgba(255,255,255,.6)'); tx('?', 142, y - 20, 28); }
  } else if (R.cena === 'cela') {
    ceu('#cbd6d2', '#cbd6d2'); chao(212, '#8b9a96'); rr(18, 44, 150, 170, 4, '#6d7f7b');
    bicho('cachorro', ok ? mix(86, 206, sua(t / 1.2)) : 86, 214, 82, 0, { triste: !ok });
    if (ok) { c.save(); c.globalAlpha = 1; rr(18, 44, 16, 170, 3, '#23405e'); c.restore(); tx('Livre!', 92, 100, 24, '#ffe9a3'); } else for (var j = 0; j < 7; j++) lin([30 + j * 21, 46, 30 + j * 21, 212], 5);
    pessoa(306, 216, 122, { r: '#23405e', p: PELE[1], chapeu: 'boina', flip: 1, hum: k === 0 ? 0 : 1, pose: ok ? 'cima' : 'frente' }); if (k === 0) { tx('?', 262, 74, 34, '#e2402b'); tx('?', 340, 66, 24, '#e2402b'); }
  } else if (R.cena === 'trem') {
    ceu('#bfe6ef', '#eef7ea'); nuvem(270, 40, .8); chao(196, '#7cc06d'); for (var d = -10; d < 370; d += 22) rr(d, 212, 12, 7, 1, '#8a5a33'); lin([-10, 211, 370, 211], 4);
    var passa = !ok, tr = passa ? mix(-150, 420, cl(t / 1.8)) : mix(-150, 60, sua(t / 1.2)); if (passa && t >= 1.8) tr = 236;
    bicho('vaca', passa ? 168 : 292, passa ? 212 - Math.sin(cl(t / 1.8) * Math.PI) * 120 : 212, 74, 1);
    c.save(); c.translate(tr, 208); rr(-120, -62, 78, 52, 4, '#ffb21e'); rr(-110, -52, 24, 20, 2, '#fff'); rr(-78, -52, 24, 20, 2, '#fff'); rr(-36, -76, 40, 66, 4, '#e2402b'); rr(-28, -66, 22, 20, 2, '#9fd4ea'); rr(4, -50, 64, 40, 8, '#e2402b'); rr(40, -72, 14, 24, 2, K); [-104, -58, -20, 18, 50].forEach(function (x) { el(x, -8, 11, 11, '#5b6c68'); }); for (var f = 0; f < 3; f++) el(47 - f * 14, -84 - f * 12, 7 + f * 3, 6 + f * 2, '#fff'); c.restore();
  } else {
    ceu('#8fd3f0', '#dff3f5'); chao(222, '#7cc06d'); sp(92, 226, 210, function () { rr(-9, -60, 18, 60, 3, '#8a5a33'); cam('M-40 -56 Q-52 -78 -28 -90 Q0 -110 28 -90 Q52 -78 40 -56 Q0 -44 -40 -56Z', '#4f9d46'); [[-22, -70], [4, -82], [22, -66], [-4, -60]].forEach(function (q) { el(q[0], q[1], 4, 4, '#ff9b2e'); }); }); membro([96, 158, 300, 150], 10, '#8a5a33');
    if (k === 'sabiá') { var v = sua(t / .9); bicho('passaro', mix(380, 236, v), mix(30, 149, v), 66, 1); } else if (k === 'sábio') pessoa(234, 150, 104, { r: '#7a4fb3', saia: 1, c: '#dfe3e6', oculos: 1, bigode: 1, hum: 0, pose: 'cima' }); else tx('?', 234, 110, 50, '#e2402b');
    if (k === 'sabiá' || k === 'sábio') { tx('♪', 180, 90 + Math.sin(T * 3) * 5, 28, ok ? '#e2402b' : K); tx('♫', 296, 70 - Math.sin(T * 3) * 5, 24, ok ? '#e2402b' : K); }
  }
  placa(R.frase, 180, 20, 15, '#fff');
};
var rgb = function (r, g, b) { return 'rgb(' + [r, g, b].map(function (v) { return Math.round(v * 2.55); }) + ')'; };
S.luz = function (p, R, L, t) {
  var k = sua(t / .7); ceu('#2b2340', '#3a2c52'); c.fillStyle = '#5a4634'; c.fillRect(0, 214, 360, 60); lin([0, 214, 360, 214], 2);
  var ls = [['r', 86, '#ff2b2b'], ['g', 180, '#20e04a'], ['b', 274, '#2b6bff']];
  c.globalCompositeOperation = 'lighter'; ls.forEach(function (l) { var f = R[l[0]] / 100 * k; if (!f) return; c.globalAlpha = f * .42; c.beginPath(); c.moveTo(l[1] - 9, 34); c.lineTo(l[1] + 9, 34); c.lineTo(180 + 74, 214); c.lineTo(180 - 74, 214); c.closePath(); c.fillStyle = l[2]; c.fill(); }); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  el(180, 216, 78, 13, rgb(R.r * k, R.g * k, R.b * k));
  var e = R.ok && t > .7 ? Math.abs(Math.sin(T * 7)) * 8 : 0, cor = rgb(R.r * k, R.g * k, R.b * k); bicho('passaro', 180, 214 - e, 118, 0, 0); sp(180, 214 - e, 118, function () { B.passaro(cor, cor, rgb(R.r * k, R.g * k * .8, R.b * k * .5)); if (R.r + R.g + R.b < 60) { el(26, -80, 7, 8, '#fff', 1); el(27, -80, 3, 4, K, 1); } });
  ls.forEach(function (l) { rr(l[1] - 15, 8, 30, 26, 5, '#8a94a0'); el(l[1], 34, 12, 5, L[l[0]] ? l[2] : '#3b4148'); });
  for (var i = 0; i < 9; i++) el(20 + i * 40, 262, 17, 20, '#1b1629', 1);
  rr(284, 176, 68, 30, 5, '#fff'); rr(288, 180, 22, 22, 3, rgb.apply(0, p.alvo)); tx('Pedido', 331, 192, 12);
};
S.agua = function (p, R, L, t) {
  var i;
  if (R.t === 'piscina') {
    var q = R.T; ceu('#8fd3f0', '#dff3f5'); sol(318, 38, 17); arvore(28, 136, 90, '#4f9d46'); chao(134, '#e8dcc0');
    pol([44, 160, 316, 160, 350, 250, 10, 250], '#fff'); pol([56, 168, 304, 168, 332, 242, 28, 242], q < 0 ? '#d9f1f8' : q >= 100 ? '#cdbf9f' : q >= 45 ? '#f0a05a' : '#3fb3dc');
    if (q < 0) { lin([90, 180, 120, 200, 110, 226], 2, '#8fbfd0'); lin([240, 176, 220, 206, 262, 230], 2, '#8fbfd0'); }
    else if (q < 100) for (i = 0; i < 4; i++) { c.beginPath(); for (var x = 0; x < 200; x += 8) c.lineTo(80 + x, 184 + i * 15 + Math.sin(x / 9 + T * 3 + i) * 2); c.lineWidth = 2; c.strokeStyle = q >= 45 ? '#ffd9a8' : '#bfeaf6'; c.stroke(); }
    var gt = [[104, '#ff8fb0', 1], [180, '#ffb21e', 0], [252, '#7a4fb3', 2]];
    gt.forEach(function (o, j) {
      var pul = R.ok ? Math.sin(cl(t / 1) * Math.PI) * 60 : 0;
      if (q === -20) { rr(o[0] - 24, 116, 48, 96, 14, 'rgba(150,215,240,.75)'); pessoa(o[0], 204, 80, { p: PELE[o[2]], r: o[1], hum: 0, pose: 'normal' }); rr(o[0] - 5, 212, 10, 26, 4, '#e0b77d'); }
      else if (q < 0) pessoa(o[0] + Math.sin(T * 3 + j * 2) * 6, 214, 84, { p: PELE[o[2]], r: o[1], cal: PELE[o[2]], hum: -1, pose: 'cima' });
      else if (R.ok) { c.save(); c.beginPath(); c.rect(0, 0, 360, 212); c.clip(); pessoa(o[0], 246 - pul, 84, { p: PELE[o[2]], r: o[1], hum: 1, pose: 'cima', boia: 1 }); c.restore(); lin([o[0] - 24, 212, o[0] + 24, 212], 3, '#fff'); }
      else pessoa(58 + j * 118, 158, 84, { p: PELE[o[2]], r: o[1], cal: PELE[o[2]], hum: q >= 45 ? 0 : -1, pose: q >= 45 ? 'corre' : 'normal' });
    });
    if (q >= 45) for (i = 0; i < 6; i++) { c.globalAlpha = .6; el(70 + i * 44, 170 - (T * 30 + i * 23) % 90, 12, 9, '#fff', 1); c.globalAlpha = 1; }
    placa(q + ' °C', 180, 20, 16, '#ffe9a3');
  } else if (R.t === 'estrada') {
    ceu('#a9c6d8', '#e6eff3'); pol([0, 130, 60, 70, 120, 130], '#dfe9ee'); pol([80, 130, 170, 50, 270, 130], '#fff'); pol([230, 130, 310, 78, 370, 130], '#dfe9ee'); chao(130, '#f4f8fa'); chao(166, R.liq ? '#59636a' : '#cdeaf5'); chao(236, '#f4f8fa');
    for (i = 0; i < 6; i++) rr(12 + i * 64, 198, 34, 6, 1, R.liq ? '#ffe9a3' : '#e8f6fb', 1);
    if (!R.liq) { lin([60, 176, 100, 190, 88, 220], 2, '#8fbfd0'); lin([280, 180, 250, 200, 290, 226], 2, '#8fbfd0'); }
    for (i = 0; i < R.s * 5; i++) c.fillStyle = '#fff', c.fillRect((i * 71) % 360, 172 + (i * 37) % 58, 3, 3);
    var anda = R.ok ? mix(-120, 190, sua(t / 1.6)) : R.liq ? 60 : 170; c.save(); c.translate(anda, 214); if (!R.liq) c.rotate(Math.sin(cl(t / 1.8) * 9) * .3 + .22); rr(-72, -66, 78, 52, 4, '#ffb21e'); rr(8, -50, 44, 36, 7, '#e2402b'); rr(24, -44, 20, 16, 3, '#9fd4ea'); [-52, -14, 32].forEach(function (x) { el(x, -10, 12, 12, '#3b4148'); el(x, -10, 5, 5, '#cbd6d2'); }); c.restore();
    if (R.des) { bicho('vaca', 190, 214, 66); bicho('vaca', 300, 226, 72, 1); }
    placa(-R.T + ' graus negativos na pista', 104, 20, 14, '#ffe9a3'); placa('Com ' + R.s + '% de sal, congela a ' + (R.cong ? M.n(-R.cong) + ' negativos' : '0 °C'), 180, 48, 13);
  } else {
    if (R.h) { ceu(R.h > 6000 ? '#3f6ea8' : '#8fbfe0', '#e6eff3'); pol([0, 200, 100, 60, 190, 200], '#b8cbd8'); pol([110, 200, 240, R.h > 6000 ? 24 : 70, 370, 200], '#fff'); chao(200, '#eef4f7'); if (R.h > 4000) neve(24); } else { ceu('#8fd3f0', '#dff3f5'); sol(310, 40, 18); chao(150, '#3f9fc9'); chao(190, '#f3d999'); }
    pessoa(84, 236, 128, { r: R.h ? '#e2402b' : '#2f9e44', chapeu: 'mestre', hum: R.ok ? 1 : -1, pose: R.ok ? 'cima' : 'frente', p: PELE[2] });
    var fg = R.f === 150 ? 26 : R.f === 90 ? 17 : 9; for (i = 0; i < 5; i++) { var hh = fg + Math.sin(T * 12 + i * 2) * 3; cam('M' + (194 + i * 16) + ' 232 Q' + (188 + i * 16) + ' ' + (232 - hh * .6) + ' ' + (200 + i * 16) + ' ' + (232 - hh) + ' Q' + (212 + i * 16) + ' ' + (232 - hh * .5) + ' ' + (206 + i * 16) + ' 232Z', '#ffb21e'); }
    rr(176, 140, 112, 66, 8, '#8a94a0'); rr(162, 152, 16, 10, 4, K); rr(286, 152, 16, 10, 4, K); el(232, 142, 54, 12, '#bfeaf6');
    if (R.f >= R.fer) for (i = 0; i < 7; i++) el(192 + i * 13, 140 - Math.abs(Math.sin(T * 5 + i * 1.7)) * 8, 5, 5, '#fff');
    if (R.ok) for (i = 0; i < 5; i++) { c.beginPath(); c.moveTo(200 + i * 14, 140); c.bezierCurveTo(190 + i * 14, 118, 220 + i * 10, 116, 206 + i * 14, 98); c.lineWidth = 5; c.strokeStyle = '#f3c84b'; c.stroke(); } else for (i = 0; i < 5; i++) lin([210 + i * 10, 140, 196 + i * 18, 86], 4, '#f3c84b');
    placa('Água a ' + M.n(R.T, 0) + ' °C', 232, 176, 14, '#ffe9a3'); placa('Aqui a água ferve a ' + M.n(R.fer, 0) + ' °C', 180, 20, 14);
  }
};
function orbitaLua(L, x0, y0) {
  rr(x0 - 74, y0 - 78, 148, 156, 8, '#1a2450'); tx('Visto de cima', x0 + 6, y0 - 66, 11, '#cfd8ff'); 
  c.save(); c.beginPath(); c.rect(x0 - 73, y0 - 77, 146, 154); c.clip(); el(x0 - 80, y0, 24, 34, '#ffcf3f'); c.restore();
  for (var j = -1; j <= 1; j++) lin([x0 - 52, y0 + j * 12, x0 - 44, y0 + j * 12], 2.500, '#ffcf3f');
  c.setLineDash([3, 4]); c.lineWidth = 1.500; c.strokeStyle = '#8f9ce0'; c.beginPath(); c.arc(x0 + 14, y0, 44, 0, 7); c.stroke(); c.setLineDash([]);
  el(x0 + 14, y0, 13, 13, '#58aee0'); sombra(x0 + 14, y0, 13, 0);
  for (var i = 0; i < 8; i++) { var a = Math.PI - i * Math.PI / 4, X = x0 + 14 + Math.cos(a) * 44, Y = y0 + Math.sin(a) * 44; if (i === L.p) { el(X, Y, 10, 10, '#f4f1de'); sombra(X, Y, 10, 0); c.beginPath(); c.arc(X, Y, 13, 0, 7); c.lineWidth = 2.500; c.strokeStyle = '#ffb21e'; c.stroke(); } else el(X, Y, 3, 3, '#8f9ce0', 1); }
}
function lua(x, y, r, p) { // vista do hemisfério sul: crescendo, acende pela esquerda
  el(x, y, r, r, '#39426b', 1); var a = p * Math.PI / 4, f = Math.cos(a), esq = p < 4 ? -1 : 1; if (p) { c.save(); c.translate(x, y); c.scale(-esq, 1); c.beginPath(); c.arc(0, 0, r, Math.PI / 2, Math.PI * 1.5); c.ellipse(0, 0, Math.max(.01, Math.abs(f) * r), r, 0, -Math.PI / 2, Math.PI / 2, f > 0); c.fillStyle = '#fbf6dc'; c.fill(); c.restore(); }
}
S.lua = function (p, R, L, t) {
  var k = sua(t / 1), dia = R.p === 0, i;
  if (dia) { ceu(k > .8 ? '#1b2145' : '#8fd3f0', k > .8 ? '#e88f5a' : '#dff3f5'); } else { ceu('#131b3d', '#34437a'); estrelas(46); }
  if (R.mar) {
    var alto = R.p % 4 === 0 ? 1 : R.p % 4 === 2 ? 0 : .55, y = 214 - alto * 40 * k - Math.sin(T * 1.500) * 2; chao(222, '#e8cf94'); casa(214, 226, 54, '#ffe9a3'); casa(306, 230, 60, '#ff8fb0'); c.globalAlpha = .82; c.fillStyle = '#2f7fb0'; c.beginPath(); c.moveTo(-5, 265); for (i = 0; i <= 370; i += 10) c.lineTo(i, y + Math.sin(i / 14 + T * 2) * 3 + (alto < .1 ? i * .08 : 0)); c.lineTo(370, 265); c.fill(); c.globalAlpha = 1;
  } else { chao(218, dia ? '#4b6b45' : '#2f4a4a'); if (R.sol && R.p !== 4) { pessoa(214, 232, 78, { r: '#e2402b', longo: 1, oculos: 1, pose: R.ok ? 'cima' : 'normal', hum: R.ok ? 1 : -1 }); if (R.ok) bicho('galinha', 306, 238, 40); } }
  var mx = 266, my = 92;
  if (dia) { sol(mx, my, 36); var d = 1 - k; el(mx - d * 90, my - d * 20, 36, 36, '#232b55'); if (k > .95) { c.lineWidth = 5; c.strokeStyle = '#fff3c4'; c.beginPath(); c.arc(mx, my, 38, 0, 7); c.stroke(); } if (!R.sol && !R.mar) bicho('galinha', 214, 238, 42, 0); }
  else { c.globalAlpha = k; if (R.p > 1 && R.p < 7) el(mx, my, 58, 58, 'rgba(251,246,220,.10)', 1); lua(mx, my, 42, R.p); c.globalAlpha = 1; }
  if (R.p === 4 && !R.mar) { bicho('lobo', 206, 230, 74); bicho('lobo', 258, 236, 88); bicho('lobo', 316, 230, 70); tx('Auuu!', 304, 158, 18, '#ffe9a3'); } else if (!R.mar && !R.sol && !dia) bicho('lobo', 250, 236, 60);
  orbitaLua(L, 82, 92); placa(M.FASES[R.p], 266, 20, 13, '#ffe9a3');
};
S.alav = function (p, R, L, t) {
  ceu('#8fd3f0', '#eef7ea'); nuvem(40, 44, .7); nuvem(286, 60, .8); chao(222, '#7cc06d');
  var maxD = Math.max.apply(0, p.ds.concat(p.e[2])), long = maxD > 20, cx = long ? 92 : 180, m = long ? 1 : 150 / maxD;
  var XE = long ? 46 : p.e[2] * m, XD = long ? 30 + 200 * Math.log(1 + L.d) / Math.log(201) : L.d * m, xd2 = long ? 30 + 200 * Math.log(1 + R.d) / Math.log(201) : R.d * m;
  var alvo = R.ok ? 0 : Math.max(-1, Math.min(1, (R.B - R.A) / Math.max(R.A, R.B) * 1.600)) * (long ? .13 : .2), ang = alvo * quica(t / 1.2); if (R.ok) ang = .06 * Math.exp(-t * 2) * Math.sin(t * 9);
  var usaL = t >= R.dur && (R.d !== L.d || (L.k !== undefined && L.k !== R.kg)), xx = usaL ? XD : xd2;
  pol([cx - 18, 224, cx, 182, cx + 18, 224], '#ffb21e'); c.save(); c.translate(cx, 180); c.rotate(ang);
  var fim = long ? 246 : 166; rr(long ? -78 : -fim, -5, (long ? 78 : fim) + fim, 10, 4, '#c98d5f'); if (!long) for (var i = 1; i <= maxD; i++) { lin([i * m, -5, i * m, 5], 2); lin([-i * m, -5, -i * m, 5], 2); }
  var voo = function (l) { return R.des === l ? sua(t / 1.4) : 0; }, vE = voo('foguete'), vD = voo('catapulta');
  var pe = function (f, x, y) { c.save(); c.translate(x, y); f(); c.restore(); };
  pe(function () { if (p.e[0] === 'bia') pessoa(0, vE ? 0 : 66 * .3, 66, { r: '#ff8fb0', longo: 1, saia: 1, pose: vE ? 'cima' : 'senta', hum: R.ok ? 1 : vE ? 0 : -1 }); else if (p.e[0] === 'elefante') bicho('elefante', 0, 0, 70); else { rr(-23, -34, 46, 34, 5, '#8a5a33'); lin([-23, -20, 23, -20], 3); rr(-5, -25, 10, 11, 2, '#ffb21e'); } }, -XE, -5 - vE * 84);
  pe(function () { if (p.kg.length > 1 || p.e[0] === 'bau') { var kg = L.k || p.kg[0]; if (!usaL) kg = R.kg; var s = 18 + kg * .22; cam('M' + -s * .7 + ' 0 L' + -s * .5 + ' ' + -s + ' L' + s * .5 + ' ' + -s + ' L' + s * .7 + ' 0Z', '#5b6c68'); tx(kg + '', 0, -s * .45, 14, '#fff'); } else if (long) pessoa(0, R.ok ? 0 : 58 * .3, 58, { r: '#ff8fb0', longo: 1, saia: 1, pose: R.ok ? 'cima' : 'senta', hum: R.ok ? 1 : 0 }); else pessoa(0, 92 * .3, 92, { r: '#2b5a8c', c: '#17120f', bigode: 1, pose: 'senta', flip: 1, p: PELE[0] }); }, xx, -5 - (usaL ? 0 : vD * 60));
  c.restore();
  if (usaL && (R.d !== L.d)) placa('Ligue para testar', long ? 250 : 180, 60, 13, '#ffe9a3');
  placa(M.mil(p.e[1]) + ' kg a ' + p.e[2] + ' m', cx - (long ? 20 : 90), 242, 13); placa((L.k || p.kg[0]) + ' kg a ' + L.d + ' m', cx + (long ? 170 : 90), 242, 13, '#ffe9a3');
  if (long) placa('Desenho fora de escala', 262, 20, 12);
};
function paisagem(x, y, w, h, e, tm) { // um cartão de estação
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); var S0 = { 'verão': ['#6cc7ee', '#7cc06d', '#4f9d46'], 'outono': ['#f3d6a4', '#c79a55', '#e0762e'], 'inverno': ['#b7cbd9', '#fff', null], 'primavera': ['#bfe6ef', '#8fce7a', '#ff8fb0'], nenhuma: ['#d7dcd8', '#b9c4a8', '#93a585'] }[e]; c.fillStyle = S0[0]; c.fillRect(x, y, w, h); c.fillStyle = S0[1]; c.fillRect(x, y + h * .74, w, h); lin([x, y + h * .74, x + w, y + h * .74], 2); arvore(x + w / 2, y + h * .82, h * .66, S0[2], e === 'inverno'); if (e === 'verão') sol(x + w - 14, y + 16, 8); if (e === 'inverno') neve(60); c.restore(); rr(x, y, w, h, 4, null); placa(e === 'nenhuma' ? 'Igual' : e[0].toUpperCase() + e.slice(1), x + w / 2, y + h - 12, 12);
}
function globo(X, Y, r, tilt, noite, lat) {
  c.save(); c.translate(X, Y); c.rotate(tilt * Math.PI / 180); lin([0, -r * 1.5, 0, r * 1.5], 3, '#ffcf3f'); el(0, 0, r, r, '#58aee0'); c.beginPath(); c.arc(0, 0, r - 1, 0, 7); c.save(); c.clip(); c.fillStyle = '#5fae52'; [[-.35, -.45, .5, .32], [.1, .4, .32, .45]].forEach(function (p) { c.beginPath(); c.ellipse(p[0] * r, p[1] * r, p[2] * r, p[3] * r, .4, 0, 7); c.fill(); }); lin([-r, 0, r, 0], 1.500, '#fff'); c.restore(); c.restore();
  if (noite !== null) sombra(X, Y, r, noite);
  c.save(); c.translate(X, Y); c.rotate(tilt * Math.PI / 180); tx('N', 0, -r * 1.5 - 5, 10, '#ffcf3f'); if (lat !== undefined) { var a = lat * Math.PI / 180, s = X < 100 && noite === Math.PI ? 1 : -1; el(s * Math.cos(a) * r * .86, -Math.sin(a) * r * .86, 3.200, 3.200, '#e2402b'); } c.restore();
}
function orbitaSol(L, p, x0, y0) {
  var tilt = L.t === undefined ? (p.tilt === undefined ? 23 : p.tilt) : L.t; rr(x0 - 92, y0 - 60, 184, 126, 8, '#1a2450'); c.setLineDash([3, 4]); c.lineWidth = 1.500; c.strokeStyle = '#8f9ce0'; c.beginPath(); c.ellipse(x0, y0 + 2, 64, 30, 0, 0, 7); c.stroke(); c.setLineDash([]);
  var P = [[-64, 0], [0, 32], [64, 0], [0, -29]], pos = L.p === undefined ? p.pos : L.p, des = function (i) { var X = x0 + P[i][0], Y = y0 + 2 + P[i][1]; if (i === pos) globo(X, Y, i === 1 ? 18 : i === 3 ? 12 : 17, tilt, i === 0 ? Math.PI : i === 2 ? 0 : null, p.lat); else { el(X, Y, 8, 8, '#2c3a75'); tx(i + 1, X, Y + 1, 11, '#cfd8ff'); } };
  des(3); el(x0, y0, 15, 15, '#ffcf3f'); des(0); des(2); des(1);
}
S.estac = function (p, R, L, t) {
  if (R.t === 'ano') {
    ceu('#cbe3da'); var o = R.tilt === 0 ? ['nenhuma', 'nenhuma', 'nenhuma', 'nenhuma'] : ['verão', 'outono', 'inverno', 'primavera'], n = Math.min(4, 1 + Math.floor(t / .7)); for (var i = 0; i < n; i++) { c.save(); paisagem(8 + i * 87, 128, 83, 122, o[i]); if (R.tilt >= 45 && (i === 0 || i === 2)) placa(i ? 'Gelou!' : 'Fritou!', 49 + i * 87, 146, 13, '#ffb21e'); c.restore(); }
    orbitaSol(L, p, 180, 64); return;
  }
  var h = R.h, e = R.e, k = sua(t / 1), esc = h < 1;
  if (R.t === 'sol24') { var meia = 1; ceu(h >= 23.9 ? '#f6b26b' : '#131b3d', h >= 23.9 ? '#ffe1b0' : '#34437a'); if (h < 23.9) estrelas(40); chao(212, h >= 23.9 ? '#8fce7a' : '#e6eff3'); pol([200, 212, 280, 120, 370, 212], h >= 23.9 ? '#6fa07a' : '#56679a'); if (h >= 23.9) sol(196, 192 - 22 * k, 13); chao(212, h >= 23.9 ? '#8fce7a' : '#e6eff3'); casa(306, 226, 74, '#e2402b', h < 23.9); pessoa(244, 238, 74, { r: '#ffb21e', chapeu: h > 20 ? 'palha' : 0, pose: R.ok ? 'cima' : 'normal', hum: R.ok ? 1 : -1 }); placa('Relógio: meia-noite', 98, 148, 13, '#ffe9a3'); }
  else {
    var cs = { 'verão': ['#6cc7ee', '#dff3f5', '#7cc06d', '#4f9d46'], 'inverno': ['#a9c0d0', '#e6eff3', '#fff', null], 'outono': ['#f3d6a4', '#fbeccb', '#c79a55', '#e0762e'], 'primavera': ['#bfe6ef', '#eef7ea', '#8fce7a', '#ff8fb0'], nenhuma: ['#d7dcd8', '#eee', '#b9c4a8', '#93a585'] }[e];
    ceu(cs[0], cs[1]); if (e === 'verão') sol(320, 40, 18); chao(208, cs[2]); casa(290, 224, 92, '#ffe9a3', e === 'inverno'); arvore(194, 226, 100, cs[3], e === 'inverno');
    pessoa(240, 240, 78, e === 'inverno' ? { r: '#e2402b', cal: '#7a2331', c: '#fff', bigode: 1, chapeu: 'boina', hum: R.ok ? 1 : -1 } : { r: e === 'verão' ? '#ffb21e' : '#7a4fb3', cal: e === 'verão' ? PELE[0] : 0, bigode: 1, c: '#fff', chapeu: e === 'verão' ? 'palha' : 0, pose: R.ok ? 'cima' : 'normal', hum: R.ok ? 1 : 0 });
    if (e === 'inverno') neve(46); if (e === 'outono') for (var j = 0; j < 9; j++) el(150 + (j * 41 + T * 14) % 200, 120 + (j * 29 + T * 22) % 110, 4, 2.500, '#e0762e', 0, j + T); if (e === 'primavera') for (j = 0; j < 9; j++) { el(20 + j * 40, 236 + j % 3 * 7, 4, 4, '#ff8fb0'); }
    placa(R.lug, 60, 148, 14, '#ffe9a3');
  }
  orbitaSol(L, p, 98, 68); placa(Math.round(h) + ' h de sol por dia', 76, 176, 13);
};
S.bicho = function (p, R, L, t) {
  var f = Math.min(10, t / (R.dur - .4) * 10), i = Math.floor(f), a = R.s[i], b = R.s[Math.min(10, i + 1)], k = f - i, G = mix(a[0], b[0], k), C = mix(a[1], b[1], k), O = mix(a[2], b[2], k), j;
  ceu('#8fd3f0', '#eef7ea'); sol(28, 32, 13); chao(92, G < 12 ? '#c9965c' : G < 40 ? '#a9b660' : '#7cc06d'); c.fillStyle = '#c9965c';
  for (j = 0; j < 70; j++) if (j / 70 * 100 < G) { var gx = (j * 61 + 11) % 356, gy = 104 + (j * 37) % 96; lin([gx - 3, gy - 7, gx, gy, gx + 3, gy - 8], 2, '#3f8a3a'); }
  var nc = Math.min(26, Math.ceil(C / 4)), no = Math.min(12, Math.round(O)), it = []; if (C > 0 && !nc) nc = 1;
  for (j = 0; j < nc; j++) it.push(['capivara', 24 + (j * 89 + 13) % 310, 118 + (j * 47) % 82, 24, j % 2]); for (j = 0; j < no; j++) it.push(['onca', 40 + (j * 113 + 50) % 290, 126 + (j * 59 + 20) % 74, 34, (j + 1) % 2]);
  it.sort(function (x, y) { return x[2] - y[2]; }).forEach(function (q, z) { bicho(q[0], q[1] + Math.sin(T * 1.300 + z * 2) * 5, q[2], q[3], q[4]); });
  rr(6, 208, 348, 46, 6, '#fff'); [['Capim', G / 100, '#3f8a3a', M.n(G, 0) + '%'], ['Capivaras', C / 160, '#a86c3d', M.n(C, 0)], ['Onças', O / 16, '#f0a83a', M.n(O, 0)]].forEach(function (q, z) { var x = 14 + z * 115; tx(q[0], x, 220, 13, K, 'left'); tx(q[3], x + 104, 220, 13, K, 'right'); rr(x, 231, 104, 13, 4, '#dfe6e2'); if (q[1] > .01) rr(x, 231, Math.max(5, 104 * cl(q[1])), 13, 4, q[2]); });
  placa(i >= 10 ? 'Depois de 10 anos' : 'Ano ' + i, 300, 22, 14, '#ffe9a3'); if (R.des === 'capicity' && i >= 10) { rr(120, 40, 26, 54, 2, '#cbd6d2'); rr(150, 26, 30, 68, 2, '#dfe6e2'); rr(184, 48, 24, 46, 2, '#cbd6d2'); placa('Capivarópolis', 164, 104, 13); }
};
function visita(q, x, y, h, o) {
  if (q === 'filhote') return bicho('dino', x, y, h * .55, 0, { bb: 1 });
  var v = { cabral: { manga: 1, r: '#7a2331', c: '#3a2417', chapeu: 'boina', bigode: 1 }, pedro: { manga: 1, r: '#23405e', faixa: '#ffb21e', c: '#3a2417', chapeu: 'bico', bigode: 1, cal: '#fff' }, dumont: { manga: 1, r: '#3b4148', c: '#3a2417', bigode: 1, chapeu: 'mole', cal: '#3b4148' }, torcedor: { r: '#ffd23e', p: PELE[1], c: '#17120f', cal: '#2b5a8c' }, astronauta: { manga: 1, r: '#f2f5f7', cal: '#f2f5f7', capelo: 1, p: PELE[2] }, inventora: { r: '#7a4fb3', longo: 1, oculos: 1, p: PELE[1], c: '#17120f', pose: 'frente' } }[q];
  pessoa(x, y, h, Object.assign({}, v, o)); if (q === 'inventora') rr(x + h * .28, y - h * .68, h * .1, h * .17, 2, '#17120f'); if (q === 'torcedor') { rr(x + h * .18, y - h * .44, h * .24, h * .15, 3, '#c67a3c'); lin([x + h * .38, y - h * .44, x + h * .46, y - h * .64], 2); }
}
S.tempo = function (p, R, L, t) {
  var a = R.a, i, ok = R.ok, k = t < .5 ? 0 : 1;
  if (a < 0) { ceu('#f2b77c', '#fde6c0'); pol([220, 190, 290, 70, 312, 70, 370, 190], '#8a5a4a'); cam('M288 72 Q300 40 292 24 Q312 40 316 20 Q322 50 312 72Z', '#e2402b'); chao(190, '#8fb05a'); arvore(40, 200, 120, '#4f9d46'); bicho('dino', 262, 236, 150, 1); if (R.q === 'filhote') tx('♥', 190, 96, 30, '#e2402b'); }
  else if (a === 1500) { ceu('#8fd3f0', '#dff3f5'); chao(130, '#3f9fc9'); [[250, 150, 1], [70, 142, .7]].forEach(function (q) { c.save(); c.translate(q[0], q[1] + Math.sin(T * 2) * 2); c.scale(q[2], q[2]); cam('M-46 -14 L46 -14 L34 10 L-34 10Z', '#8a5a33'); lin([0, -14, 0, -86], 4); cam('M-28 -78 Q0 -70 28 -78 L24 -30 Q0 -22 -24 -30Z', '#fff'); lin([0, -70, 0, -34], 5, '#e2402b'); lin([-14, -54, 14, -54], 5, '#e2402b'); c.restore(); }); chao(180, '#f3d999'); arvore(26, 236, 130, '#4f9d46'); [[292, 0], [330, 1]].forEach(function (q) { pessoa(q[0], 240 - q[1] * 8, 86, { p: '#a9683f', r: '#a9683f', cal: '#c8472f', c: '#17120f', longo: 1, flip: 1, faixa: '#e2402b', hum: 0 }); }); }
  else if (a === 1822) { ceu('#bfe6ef', '#f3f0d5'); pol([-10, 170, 120, 100, 260, 170], '#8fbf7a'); chao(168, '#a9c46c'); cam('M150 262 Q180 210 140 190 Q120 176 150 168 L172 168 Q150 184 178 200 Q230 230 210 262Z', '#58aee0'); sp(284, 232, 96, function () { [-34, -20, 24, 36].forEach(function (x) { membro([x, -36, x, -4], 9, '#8a5a33'); }); el(0, -48, 48, 20, '#a86c3d'); pol([28, -56, 52, -96, 70, -80, 46, -40], '#a86c3d'); el(68, -88, 20, 10, '#a86c3d', 0, .4); el(66, -92, 2.500, 3, K, 1); }, 1); if (R.q !== 'pedro') pessoa(284, 190, 70, { r: '#23405e', cal: '#fff', chapeu: 'bico', pose: 'cima', flip: 1 }); if (R.q !== 'pedro') lin([264, 128, 250, 96], 4, '#e8eef0'); }
  else if (a === 1906) { ceu('#f0dcb4', '#fbf1d8'); cam('M70 200 Q92 120 96 40 L104 40 Q108 120 130 200 L116 200 Q100 160 84 200Z', '#a08a6a'); lin([84, 130, 116, 130], 4); chao(200, '#a9c46c'); var vo = Math.sin(T) * 5, f = R.q === 'dumont' && ok ? sua(t / 1.500) * 34 : 0; c.save(); c.translate(258, 168 - f + vo); rr(-10, -10, 90, 9, 2, '#f3e6c4'); [30, 52, 74].forEach(function (x) { lin([x, -36, x, 10], 2); }); rr(20, -42, 66, 10, 2, '#f3e6c4'); rr(20, 6, 66, 10, 2, '#f3e6c4'); rr(-44, -20, 26, 26, 2, '#f3e6c4'); lin([88, -26, 88, 12], 5, '#8a5a33'); el(40, 26, 9, 9, null); c.restore(); }
  else if (a === 1958) { ceu('#8fd3f0', '#dff3f5'); chao(70, '#c9b18b'); for (i = 0; i < 90; i++) el((i * 23) % 360, 84 + (i * 17) % 56, 5, 6, ['#e2402b', '#ffd23e', '#f2f5f7', '#2b5a8c'][i % 4], 1); chao(150, '#55a84a'); lin([210, 176, 210, 150], 4, '#fff'); lin([326, 214, 326, 110, 356, 110], 5, '#fff'); lin([250, 262, 290, 150], 3, '#fff'); placa('Brasil, campeão do mundo', 180, 46, 14, '#ffd23e'); pessoa(262, 236, 84, { r: '#2b5a8c', cal: '#fff', p: PELE[1], c: '#17120f', pose: 'corre' }); el(300, 230, 8, 8, '#d9b27a'); }
  else if (a === 1969) { ceu('#0b1022', '#161f3f'); estrelas(60); terra(66, 58, 22, 20); chao(186, '#c3c7d0'); [[60, 222, 22], [330, 246, 18], [190, 206, 14]].forEach(function (q) { el(q[0], q[1], q[2], q[2] * .3, '#a4a9b6'); }); lin([232, 150, 214, 212], 4, '#d9a13a'); lin([304, 150, 322, 212], 4, '#d9a13a'); pol([232, 156, 244, 128, 292, 128, 304, 156, 292, 176, 244, 176], '#e6b94c'); rr(246, 92, 44, 38, 8, '#cbd6d2'); el(268, 110, 8, 8, '#23405e'); }
  else { ceu('#cbd6ee', '#eef1fa'); [[210, 70], [250, 40], [300, 84], [336, 56]].forEach(function (q, z) { rr(q[0] - 20, q[1], 40, 200, 2, ['#8a94a0', '#a9b6c6', '#7f8da0', '#b8c4d2'][z]); for (var y = q[1] + 10; y < 170; y += 16) { c.fillStyle = '#ffe9a3'; c.fillRect(q[0] - 12, y, 8, 8); c.fillRect(q[0] + 4, y, 8, 8); } }); chao(186, '#9aa6a2'); [[236, '#e2402b'], [286, '#2f9e44'], [332, '#ffb21e']].forEach(function (q, z) { pessoa(q[0], 240, 90, { r: q[1], p: PELE[z], flip: 1, pose: 'frente' }); rr(q[0] - 38, 178, 12, 18, 2, '#17120f'); if (!ok && Math.sin(T * 9 + z * 2) > .8) el(q[0] - 38, 186, 14, 14, '#fff', 1); }); }
  // cabine da máquina do tempo e quem viajou
  if (t < .5) { c.globalAlpha = 1 - t * 2; c.fillStyle = '#fff'; c.fillRect(0, 0, 360, 260); c.globalAlpha = 1; }
  var fg = a < 0 && !ok; visita(R.q, 118 + (fg ? Math.sin(T * 6) * 8 : 0), a === 1906 && R.q === 'dumont' && ok ? 238 : 238, 104, fg ? { pose: 'corre', hum: 0 } : { hum: ok ? 1 : -1, pose: ok ? 'cima' : undefined });
  placa(M.EV.filter(function (e) { return e.a === a; })[0].t, 300, 20, 15, '#ffe9a3');
};
window.Cena = function (ctx, w, h, id, p, R, L, t, relogio) { c = ctx; T = relogio; LW = 2; c.setTransform(w / 360, 0, 0, h / 260, 0, 0); c.clearRect(0, 0, 360, 260); S[id](p, R, L, t); };
})();
