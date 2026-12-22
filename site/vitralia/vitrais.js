// Os cinco vitrais, desenhados por código. Cada um tem 8 partes, uma por fase.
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
  const P = {
    c, r,
    v(cor, d, esp) { // um vidro: cor, contorno em chumbo
      const p = typeof d === 'string' ? new Path2D(d) : d; c.fillStyle = cor; c.fill(p); c.save(); c.clip(p); c.globalAlpha = .5; const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, 'rgba(255,255,255,.28)'); g.addColorStop(.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(20,10,60,.28)'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore();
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
const CENAS = [
  { nome: 'O ipê ao amanhecer', curto: 'Ipê', ceu: ['#ffe9cf', '#ffd2b8', '#f6b6b4'], parede: ['#5a2f4f', '#2f1a38'], tinta: '#ffd98a', nx: 6, ny: 8,
    pinta(P) {
      P.fundo(6, 8, (x, y) => rampa(['#8f7fd0', '#e78fb0', '#ffb38a', '#ffd98a'], y / 620));
      P.raios(205, 470, 18, 92, 150, i => i % 2 ? '#ffc24a' : '#ff9d5c'); P.bola('#ffe9a0', 205, 470, 92);
      P.v('#6d8fd6', 'M0 560C90 500 170 520 260 565S470 520 600 545V860H0Z'); P.v('#4a9f86', 'M0 640C120 580 230 620 330 640S510 600 600 620V860H0Z');
      P.v('#7fbf5a', 'M0 740C140 680 300 700 420 720S560 710 600 700V860H0Z'); P.l('M120 690L90 860M260 700L270 860M430 720L470 860');
      P.v('#6b3a4a', 'M352 860C372 760 360 690 352 620C330 560 290 530 262 500L282 486C320 520 350 540 368 566C372 500 362 450 350 400L374 396C388 450 394 500 396 552C420 520 450 500 476 470L494 486C460 530 420 560 408 620C402 700 408 770 430 860Z');
      P.l('M358 690L406 690M356 780L414 770M368 566L396 552');
      const fl = [[250, 480, 50], [300, 430, 52], [232, 410, 46], [350, 380, 54], [285, 350, 52], [420, 420, 50], [490, 470, 50], [500, 395, 50], [440, 340, 54], [370, 300, 56], [520, 320, 42], [300, 270, 46], [440, 260, 50], [375, 220, 46]], co = ['#ffcf2e', '#ffb81c', '#ffe066', '#f7a11b'];
      fl.forEach(([x, y, r], i) => { const p = new Path2D(); for (let k = 0; k < 6; k++) { const a = k / 6 * TAU + i, b = a + TAU / 6; if (!k) p.moveTo(x + Math.cos(a) * r * .86, y + Math.sin(a) * r * .86); p.quadraticCurveTo(x + Math.cos((a + b) / 2) * r * 1.35, y + Math.sin((a + b) / 2) * r * 1.35, x + Math.cos(b) * r * .86, y + Math.sin(b) * r * .86); } P.v(co[i % 4], p, 5); const q = new Path2D(); for (let k = 0; k < 3; k++) { const a = k / 3 * TAU + i; q.moveTo(x, y); q.lineTo(x + Math.cos(a) * r * .86, y + Math.sin(a) * r * .86); } P.l(q, 3.5); P.bola('#e8743b', x, y, r * .2); });
      [[90, 790, 20], [200, 770, 16], [520, 780, 20], [310, 815, 16]].forEach(([x, y, r]) => P.bola('#ffcf2e', x, y, r, r * .6));
    } },
  { nome: 'A baleia e o farol', curto: 'Baleia', ceu: ['#d9f3f5', '#a9e0ea', '#86c5e6'], parede: ['#1f4460', '#122843'], tinta: '#9fe3ee', nx: 6, ny: 8,
    pinta(P) {
      P.fundo(6, 8, (x, y) => y < 445 ? rampa(['#5f8fe0', '#8fd0ee', '#ffe3b0'], y / 445) : rampa(['#2fa5b8', '#1f6fb0', '#1c3f8f'], (y - 445) / 415));
      P.bola('#fff0b8', 150, 250, 52); P.v('#ffd36b', 'M452 210L592 150V262L452 226Z');
      P.v('#8a5a6a', 'M380 400C410 360 520 350 600 372V430H372Z'); P.v('#fff4e2', 'M418 372L430 232H474L486 366Z'); P.v('#d8323f', 'M427 270L430 232H474L477 270Z'); P.v('#d8323f', 'M421 330L424 300H480L483 328Z'); P.v('#ffe27a', 'M432 232V196H472V232Z'); P.v('#d8323f', 'M424 196L452 166L480 196Z');
      P.v('#3fc0c0', 'M0 420C60 380 110 440 170 410S280 370 340 410S450 440 510 405S580 400 600 410V500H0Z'); P.v('#2a94c4', 'M0 480C70 440 120 500 190 470S310 440 370 480S500 500 600 465V600H0Z');
      P.v('#2456b8', 'M62 640C70 520 190 470 320 500C410 520 450 580 492 590C520 560 515 510 480 480C520 470 552 490 560 520C580 490 590 480 600 480L600 560C575 640 520 690 440 700C340 770 90 780 62 640Z');
      P.v('#dff1f2', 'M66 660C120 690 250 710 440 700C340 772 100 775 66 660Z'); P.l('M130 690L150 742M200 702L215 758M275 708L285 756M350 708L352 740');
      P.l('M190 494C215 560 215 620 180 694M320 500C345 560 340 640 310 708M440 562C440 610 435 660 420 700'); P.v('#173a86', 'M240 660C270 700 280 760 250 800C215 790 190 730 196 676Z'); P.bola('#ffffff', 118, 622, 13); P.bola('#231d2c', 118, 622, 4);
      P.v('#cdf3f5', 'M200 486C196 430 160 420 130 440C140 390 200 390 212 430C222 380 280 372 298 420C262 412 228 436 220 486Z');
      P.v('#1a7fb0', 'M0 770C80 730 150 790 230 765S380 740 450 775S560 780 600 755V860H0Z'); P.l('M90 760L70 860M230 765L250 860M390 755L400 860M520 780L540 860');
      [[60, 340, 1], [330, 150, 1.2], [250, 190, .8]].forEach(([x, y, k]) => P.l(`M${x - 34 * k} ${y - 12 * k}Q${x - 14 * k} ${y - 26 * k} ${x} ${y}Q${x + 14 * k} ${y - 26 * k} ${x + 34 * k} ${y - 12 * k}`, 6));
    } },
  { nome: 'A arara na mata', curto: 'Arara', ceu: ['#eefad8', '#c6ecc0', '#8fd6ad'], parede: ['#1d4a3d', '#10292c'], tinta: '#c9f08a', nx: 6, ny: 8,
    pinta(P) {
      P.fundo(6, 8, (x, y) => rampa(['#fff0a8', '#c8e88a', '#6fc58a', '#2f8f7c', '#1f5f66'], y / 860 + Math.abs(x - 300) / 1400));
      [[40, 160, 190, 35, '#2f9a5a'], [560, 200, 200, 150, '#3fae6a'], [30, 330, 170, -10, '#1f7f5f'], [580, 380, 170, 190, '#237a5a'], [50, 830, 230, -60, '#2f9a5a'], [120, 850, 190, -95, '#57b85a'], [560, 840, 230, -125, '#2f9a5a'], [480, 850, 170, -85, '#6cc56a'], [20, 520, 150, 15, '#57b85a'], [590, 560, 150, 170, '#57b85a']].forEach(([x, y, t, a, c]) => P.folha(c, x, y, t, a, .32));
      P.v('#7a4a3a', 'M0 610C120 590 260 640 380 622S540 590 600 604V648C520 640 450 660 380 664S120 640 0 654Z'); P.l('M90 603L80 648M200 618L190 655M470 610L480 652');
      P.v('#c81f36', 'M300 640C290 700 296 780 320 850L346 852C352 780 350 700 346 640Z'); P.v('#2456c8', 'M346 640C356 700 366 770 392 836L372 852H346C352 780 350 700 346 640Z');
      P.v('#e0283c', 'M330 150C410 140 452 200 446 270C470 330 470 420 440 520C420 590 380 640 330 646C270 640 232 560 236 450C236 380 250 320 246 270C232 200 262 154 330 150Z');
      P.v('#f6b81f', 'M446 300C490 380 490 470 446 540C430 560 410 566 396 560C376 480 384 380 420 310Z'); P.v('#2fa36a', 'M470 400C482 460 470 510 446 540C430 560 410 566 396 560C392 530 390 500 392 470C420 460 448 436 470 400Z'); P.v('#2456c8', 'M473 466C472 540 440 620 384 690C376 650 384 600 396 560C430 540 454 510 473 466Z'); P.l('M430 312C410 380 404 470 420 550M452 340C440 400 440 460 446 536');
      P.v('#fbf0dc', 'M262 206C290 176 340 186 352 226C356 262 330 290 296 290C268 280 252 240 262 206Z'); P.l('M276 226L330 214M272 246L340 238M282 266L334 262', 3); P.bola('#ffe27a', 304, 222, 15); P.bola('#231d2c', 304, 222, 6);
      P.v('#f3e6d0', 'M264 204C216 196 184 226 186 276C190 300 200 312 208 318C214 290 232 276 266 274C258 250 258 226 264 204Z'); P.v('#3a3346', 'M266 274C232 276 214 290 208 318C232 330 262 318 276 288Z');
      P.l('M250 360C290 380 340 380 392 360M240 430C290 456 340 454 386 432M240 505C290 530 340 530 388 510M256 580C300 600 340 600 384 586');
      P.v('#5a4a56', 'M290 622H316V656H290ZM338 622H364V656H338Z');
      [[110, 440, 26], [500, 480, 24], [92, 230, 20]].forEach(([x, y, r]) => { for (let k = 0; k < 5; k++) { const a = k / 5 * TAU - 1.57; P.bola('#f08ab8', x + Math.cos(a) * r, y + Math.sin(a) * r, r * .62); } P.bola('#ffd84a', x, y, r * .5); });
    } },
  { nome: 'O lobo-guará e a lua', curto: 'Lobo-guará', ceu: ['#e8e2ff', '#c3bdf2', '#9a9ae0'], parede: ['#33306b', '#1b1b44'], tinta: '#d5ccff', nx: 6, ny: 8,
    pinta(P) {
      P.fundo(6, 8, (x, y) => rampa(['#2b2f8a', '#4a3fa8', '#7a58c0', '#c87fc0', '#f2a98a'], y / 640));
      P.raios(330, 290, 20, 150, 196, i => i % 2 ? '#8f8ae0' : '#6f6ad0'); P.bola('#fff3c8', 330, 290, 150); P.l('M210 200C270 250 260 330 200 366M330 140C360 220 400 260 478 270M300 438C320 380 390 350 470 344', 4.5);
      P.bola('#f3dfa0', 270, 240, 22, 18); P.bola('#f3dfa0', 392, 312, 26, 20);
      const est = (x, y, r) => { const p = new Path2D(); for (let k = 0; k < 8; k++) { const a = k / 8 * TAU, q = k % 2 ? r * .36 : r; p[k ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q); } p.closePath(); P.v('#ffe9a0', p, 4); };
      [[90, 330, 26], [120, 180, 20], [520, 420, 22], [530, 230, 26], [330, 90, 22], [70, 460, 18]].forEach(a => est(...a));
      P.v('#5a4fa8', 'M0 600C120 520 220 590 330 560S520 520 600 570V860H0Z'); P.v('#3b5f8f', 'M0 700C140 640 300 690 420 670S560 660 600 680V860H0Z'); P.l('M150 660L130 700M300 565L320 680M470 545L460 668');
      // lobo-guará: pernas pretas compridas, corpo laranja, crina escura, orelhas grandes
      P.v('#2e2738', 'M206 560L196 700L186 800H212L224 700L240 580ZM250 570L252 700L246 806H272L280 700L290 580Z'); P.v('#2e2738', 'M390 560L408 690L400 800H426L436 690L428 560ZM432 540L462 680L460 796H486L488 676L466 540Z');
      P.v('#e06a2c', 'M196 470C230 440 300 446 360 452C420 440 470 450 480 500C486 550 470 590 440 596C380 580 320 600 260 604C214 600 190 560 196 470Z'); P.l('M286 448C276 500 280 560 292 600M380 450C370 500 376 550 392 586');
      P.v('#fff0dc', 'M470 474C520 480 548 540 536 610C520 640 500 640 494 616C498 570 486 530 474 516Z');
      P.v('#e06a2c', 'M200 520C170 480 160 430 172 390L236 372C250 410 262 440 270 452C250 480 226 510 200 520Z'); P.v('#2e2738', 'M236 372C262 390 290 430 312 452C290 470 262 466 250 452Z'); P.v('#fff0dc', 'M176 420C184 450 200 480 222 496C206 516 190 500 182 480C172 456 170 436 176 420Z');
      P.v('#e9803a', 'M150 372C160 330 210 316 244 344C256 372 244 400 214 408C190 412 150 420 104 432C92 430 90 418 98 410C116 396 138 390 150 372Z'); P.v('#2e2738', 'M104 432C92 430 90 418 98 410L124 396L136 424Z');
      P.v('#e9803a', 'M168 338C150 290 160 262 176 246C200 270 206 300 202 326ZM212 326C216 282 236 256 258 246C268 280 258 320 240 342Z'); P.v('#fbd3b0', 'M178 326C170 296 172 280 178 270C190 288 194 306 192 322ZM222 326C228 296 238 280 250 270C252 292 246 314 236 332Z', 4); P.bola('#231d2c', 176, 368, 6);
      P.v('#4f8f5a', 'M0 800C100 770 220 800 330 790S520 780 600 796V860H0Z'); for (let i = 0; i < 9; i++) P.folha(i % 2 ? '#7fb85a' : '#3f8f6a', 20 + i * 70, 862, 90 + (i * 37) % 40, -100 + (i * 29) % 26, .14);
    } },
  { nome: 'O beija-flor na rosácea', curto: 'Beija-flor', ceu: ['#fff6d8', '#ffe0b8', '#ffc2cf'], parede: ['#6b2440', '#35142f'], tinta: '#ffd1dc', nx: 6, ny: 8,
    pinta(P) {
      P.fundo(6, 8, (x, y) => rampa(['#f29ac0', '#8f6fd8', '#3f6fd0', '#2f9fb0'], Math.hypot(x - 300, y - 400) / 560));
      const cx = 300, cy = 400, pet = (n, r0, r1, larg, cor, off) => { for (let i = 0; i < n; i++) { const p = new Path2D(), m = new DOMMatrix().translate(cx, cy).rotate((i + (off || 0)) * 360 / n); p.addPath(new Path2D(`M${r0} 0C${r0 + (r1 - r0) * .2} ${-larg} ${r0 + (r1 - r0) * .8} ${-larg} ${r1} 0C${r0 + (r1 - r0) * .8} ${larg} ${r0 + (r1 - r0) * .2} ${larg} ${r0} 0Z`), m); P.v(cor(i), p, 5); } };
      P.raios(cx, cy, 24, 238, 268, i => ['#e0283c', '#ffc42e', '#2456c8'][i % 3]);
      P.bola('#2f3fa0', cx, cy, 238); pet(12, 120, 236, 44, i => i % 2 ? '#f6b81f' : '#e8503c'); pet(12, 150, 236, 16, i => i % 2 ? '#fff0b0' : '#ffb0a0'); P.bola('#bfeee6', cx, cy, 150);
      P.raios(cx, cy, 16, 118, 150, i => i % 2 ? '#2fa36a' : '#8fdc9a');
      P.bola('#fdf3dc', cx, cy, 118); P.l('M300 282L300 340M182 400L230 400M418 400L380 400M300 518L300 470M216 317L250 350M384 317L350 350M216 483L250 450M384 483L350 450', 4);
      // beija-flor
      P.v('#138a6a', 'M262 470C240 500 226 540 206 566L238 552L240 584L268 546L284 480Z');
      P.v('#1fa884', 'M352 346C376 340 392 356 390 376C388 410 366 450 330 474C300 494 270 494 258 480C262 440 290 410 318 392C330 380 334 356 352 346Z'); P.v('#e0283c', 'M390 376C388 404 372 430 350 440C344 416 350 394 362 380Z'); P.v('#2b2436', 'M388 362C430 344 470 322 512 292C480 334 436 364 392 376Z');
      P.v('#6f58d0', 'M318 398C290 340 240 300 176 290C190 350 236 410 300 430Z'); P.v('#3f8fe0', 'M310 410C260 390 200 380 150 396C190 430 250 446 300 432Z'); P.l('M200 296C230 340 262 380 306 416M250 316C270 350 290 380 312 404', 3.5); P.bola('#ffffff', 366, 364, 8); P.bola('#231d2c', 367, 364, 4);
      [[90, 740], [300, 770], [510, 740]].forEach(([x, y], j) => { P.folha('#2f9a5a', x, y + 20, 110, -150, .28); P.folha('#57b85a', x, y + 20, 110, -30, .28); for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; P.bola(j === 1 ? '#e0283c' : '#f06a9a', x + Math.cos(a) * 34, y + Math.sin(a) * 34, 25); } P.bola('#ffd84a', x, y, 19); });
      [[110, 175], [490, 175], [300, 88]].forEach(([x, y]) => { P.bola('#ffc42e', x, y, 34); P.bola('#e0283c', x, y, 16); P.l(`M${x - 34} ${y}H${x - 16}M${x + 16} ${y}H${x + 34}M${x} ${y - 34}V${y - 16}M${x} ${y + 16}V${y + 34}`, 4); });
    } },
];
const tela = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
let grao = null;
function textura() { // ondulação leve do vidro soprado
  if (grao) return grao; const a = tela(150, 215), x = a.getContext('2d'), d = x.createImageData(150, 215);
  for (let j = 0; j < 215; j++) for (let i = 0; i < 150; i++) { const v = Math.sin(i * .16 + Math.sin(j * .07) * 3.1) * Math.sin(j * .11 + Math.sin(i * .09) * 2.6), k = (j * 150 + i) * 4, w = v > 0 ? 255 : 10; d.data[k] = d.data[k + 1] = d.data[k + 2] = w; d.data[k + 3] = Math.abs(v) * 34; }
  x.putImageData(d, 0, 0); return grao = a;
}
const feitos = {};
// Prepara o vitral: imagem acesa, imagem apagada e a lista de cacos com a parte (0 a 7) de cada um.
function monta(i, esc) {
  const k = i + '@' + esc; if (feitos[k]) return feitos[k];
  const cena = CENAS[i], r = G.Regras.sorteio(31 + i * 17), a = tela(W * esc, H * esc), c = a.getContext('2d'); c.scale(esc, esc); c.save(); const ar = arco(); c.clip(ar);
  cena.pinta(pincel(c, r)); c.imageSmoothingEnabled = true; c.drawImage(textura(), 0, 0, W, H); c.restore();
  const b = tela(a.width, a.height), d = b.getContext('2d'); d.filter = 'none'; d.drawImage(a, 0, 0);
  // apagado: mesmas linhas, vidro sem cor
  const im = d.getImageData(0, 0, b.width, b.height), q = im.data; for (let j = 0; j < q.length; j += 4) if (q[j + 3]) { const l = (q[j] * .3 + q[j + 1] * .59 + q[j + 2] * .11) / 255, e = l < .17 ? .2 + l * .5 : .5 + l * .22; q[j] = e * 226; q[j + 1] = e * 224; q[j + 2] = e * 250; } d.putImageData(im, 0, 0);
  const cacos = mosaico(G.Regras.sorteio(77 + i), 8, 12).map(({ p, pol }) => ({ p, d: poli(pol), o: p[1] + Math.abs(p[0] - 300) * .22 + (p[0] > 300 ? 20 : 0) })).sort((x, y) => y.o - x.o); cacos.forEach((f, n) => { f.parte = Math.min(7, Math.floor(n / cacos.length * 8)); });
  return feitos[k] = { acesa: a, apagada: b, cacos, esc };
}
// Desenha no contexto c (0..600 x 0..860). quanto(parte) devolve de 0 a 1 a parte acesa.
function desenha(c, i, esc, quanto) {
  const v = monta(i, esc); c.drawImage(v.apagada, 0, 0, W, H); const p = new Path2D(); let n = 0;
  for (let k = 0; k < 8; k++) { const cs = v.cacos.filter(f => f.parte === k), q = Math.round(cs.length * quanto(k)); for (let j = 0; j < q; j++) { p.addPath(cs[j].d); n++; } }
  if (n) { c.save(); c.clip(p); c.drawImage(v.acesa, 0, 0, W, H); c.restore(); }
  c.strokeStyle = CHUMBO; c.lineWidth = 16; c.lineJoin = 'round'; c.stroke(arco()); c.strokeStyle = 'rgba(200,195,225,.35)'; c.lineWidth = 2; c.stroke(arco());
}
G.Vitrais = { W, H, CENAS, monta, desenha, arco, mistura, rampa, textura, CHUMBO, tela };
})(window);
