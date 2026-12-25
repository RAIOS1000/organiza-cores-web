// Desenhos do Junta Fruta: tudo é desenhado por código, sem imagem de terceiros.
(function (G) {
'use strict';
const TAU = Math.PI * 2;
function bola(c, x, y, r, cor) { c.fillStyle = cor; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
function elipse(c, x, y, a, b, g, cor) { c.fillStyle = cor; c.beginPath(); c.ellipse(x, y, a, b, g, 0, TAU); c.fill(); }
function rad(c, x, y, r0, r1, cores) { const g = c.createRadialGradient(x, y, r0, x, y, r1); cores.forEach((k, i) => g.addColorStop(i / (cores.length - 1), k)); return g; }
function folha(c, x, y, g, t, cor, nerv) {
  c.save(); c.translate(x, y); c.rotate(g); c.fillStyle = cor;
  c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(t * .35, -t * .5, t, 0); c.quadraticCurveTo(t * .35, t * .5, 0, 0); c.fill();
  if (nerv) { c.strokeStyle = nerv; c.lineWidth = .025; c.beginPath(); c.moveTo(.03, 0); c.lineTo(t * .85, 0); c.stroke(); }
  c.restore();
}
function borda(c, cor) { c.strokeStyle = cor; c.lineWidth = .07; c.beginPath(); c.arc(0, 0, .965, 0, TAU); c.stroke(); }

// Cada fruta é pintada num círculo de raio 1.
const PINTA = [
  c => { // jabuticaba
    bola(c, 0, 0, 1, rad(c, -.3, -.35, .1, 1.35, ['#6b4a86', '#3a2052', '#1f0f30'])); borda(c, '#170a25');
    c.strokeStyle = '#8f74a8'; c.lineWidth = .09; c.lineCap = 'round';
    for (let i = 0; i < 4; i++) { const a = -Math.PI / 2 + i * TAU / 4 + .4; c.beginPath(); c.moveTo(0, -.8); c.lineTo(Math.cos(a) * .17, -.8 + Math.sin(a) * .13); c.stroke(); }
  },
  c => { // pitanga, com os gomos
    folha(c, 0, -.9, -.5, .55, '#3f8f3a'); folha(c, 0, -.9, Math.PI + .5, .55, '#2f7a30');
    bola(c, 0, 0, 1, rad(c, -.25, -.3, .1, 1.3, ['#ff6a4a', '#e3262e', '#a30d24']));
    c.strokeStyle = '#a80f25'; c.lineWidth = .08;
    for (const k of [-.72, -.27, .27, .72]) { c.beginPath(); c.moveTo(0, -.95); c.bezierCurveTo(k * 1.5, -.5, k * 1.5, .5, 0, .95); c.stroke(); }
    borda(c, '#8f0a1f');
  },
  c => { // limão
    folha(c, .05, -.9, -.35, .6, '#2c6b2a', '#8fc45a');
    bola(c, 0, 0, 1, rad(c, -.3, -.3, .1, 1.3, ['#b9e44c', '#6dbb2c', '#2f7d1f'])); borda(c, '#276b1c');
    for (let i = 0; i < 26; i++) { const a = i * 2.4, r = .2 + (i % 9) / 9 * .7; bola(c, Math.cos(a) * r, Math.sin(a) * r, .025, 'rgba(30,90,20,.35)'); }
  },
  c => { // caju, com a castanha
    c.fillStyle = '#6f6a55'; c.beginPath(); c.moveTo(-.12, -.78); c.bezierCurveTo(-.62, -1.0, -.42, -1.45, .02, -1.32); c.bezierCurveTo(.5, -1.2, .5, -.86, .2, -.78); c.fill();
    c.fillStyle = '#8c866c'; c.beginPath(); c.ellipse(-.1, -1.12, .17, .1, -.5, 0, TAU); c.fill();
    bola(c, 0, 0, 1, rad(c, -.3, -.45, .1, 1.5, ['#ffd24a', '#ff9626', '#ec4a1c'])); borda(c, '#c43a12');
    c.strokeStyle = 'rgba(255,235,150,.55)'; c.lineWidth = .05; for (const k of [.35, .55, .75]) { c.beginPath(); c.ellipse(0, 0, k, .82, 0, 1.9, 2.7); c.stroke(); }
  },
  c => { // carambola, a fatia em estrela
    bola(c, 0, 0, 1, rad(c, 0, 0, .2, 1.05, ['#fff3a0', '#f7dc4a', '#d9b21c'])); borda(c, '#a98a10');
    c.fillStyle = '#ffe95e'; c.strokeStyle = '#c79d12'; c.lineWidth = .06; c.lineJoin = 'round'; c.beginPath();
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * TAU / 10, r = i % 2 ? .52 : .93; c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
    c.closePath(); c.fill(); c.stroke();
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * TAU / 5; elipse(c, Math.cos(a) * .66, Math.sin(a) * .66, .11, .05, a, '#8a5a1a'); }
  },
  c => { // goiaba cortada
    bola(c, 0, 0, 1, '#7fb03a'); borda(c, '#4d7a1f'); bola(c, 0, 0, .87, '#ffd9cf');
    bola(c, 0, 0, .8, rad(c, 0, 0, .1, .85, ['#ff8f8f', '#f4606e', '#e8505f']));
    for (let i = 0; i < 18; i++) { const a = i * TAU / 18, r = i % 2 ? .66 : .56; elipse(c, Math.cos(a) * r, Math.sin(a) * r, .055, .035, a, '#ffe9b8'); }
  },
  c => { // maracujá cortado
    bola(c, 0, 0, 1, '#f0a81c'); borda(c, '#b06f0c'); bola(c, 0, 0, .88, '#fff6df'); bola(c, 0, 0, .77, rad(c, 0, 0, .1, .8, ['#ffcf3a', '#f59f16']));
    for (let i = 0; i < 26; i++) { const a = i * 2.4, r = .4 + ((i * 5) % 7) / 7 * .28; elipse(c, Math.cos(a) * r, Math.sin(a) * r, .1, .075, a, '#ffe27a'); elipse(c, Math.cos(a) * r, Math.sin(a) * r, .06, .04, a, '#3a2413'); }
  },
  c => { // manga
    c.strokeStyle = '#6b4a22'; c.lineWidth = .09; c.beginPath(); c.moveTo(0, -.9); c.lineTo(.05, -1.12); c.stroke();
    folha(c, .05, -1.02, -.1, .62, '#2f7d32', '#8cc46a');
    const g = c.createLinearGradient(-.8, .7, .7, -.7); g.addColorStop(0, '#ffc42e'); g.addColorStop(.5, '#ff8a2a'); g.addColorStop(1, '#d8323a');
    bola(c, 0, 0, 1, g); borda(c, '#a8302a');
    c.fillStyle = 'rgba(110,170,60,.45)'; c.beginPath(); c.arc(0, 0, .93, .5, 1.5); c.quadraticCurveTo(.4, .7, .816, .446); c.fill();
    for (let i = 0; i < 16; i++) { const a = i * 2.4, r = .25 + (i % 6) / 6 * .65; bola(c, Math.cos(a) * r, Math.sin(a) * r, .018, 'rgba(255,240,180,.7)'); }
  },
  c => { // abacaxi
    for (const [g, t, k] of [[-2.35, .6, '#3f8b3c'], [-.8, .6, '#3f8b3c'], [-2.0, .68, '#57a64a'], [-1.15, .68, '#57a64a'], [-1.57, .72, '#74bd57']]) folha(c, 0, -.72, g, t, k);
    bola(c, 0, 0, 1, rad(c, -.25, -.3, .1, 1.3, ['#ffd84d', '#f0a322', '#b9661a']));
    c.save(); c.beginPath(); c.arc(0, 0, .96, 0, TAU); c.clip(); c.strokeStyle = 'rgba(140,72,14,.75)'; c.lineWidth = .05;
    for (let i = -8; i <= 8; i++) { c.beginPath(); c.moveTo(i * .28 - 1, -1); c.lineTo(i * .28 + 1, 1); c.moveTo(i * .28 + 1, -1); c.lineTo(i * .28 - 1, 1); c.stroke(); }
    for (let i = -4; i <= 4; i++) for (let j = -8; j <= 8; j++) bola(c, i * .28 + (j % 2 ? .14 : 0), j * .14, .028, '#8a4a12');
    c.restore(); borda(c, '#8f4d12');
  },
  c => { // melancia
    bola(c, 0, 0, 1, rad(c, -.3, -.3, .1, 1.35, ['#7cc653', '#46a03a', '#1f6a2a']));
    c.save(); c.beginPath(); c.arc(0, 0, .97, 0, TAU); c.clip(); c.fillStyle = '#17562a';
    for (const k of [-.95, -.5, 0, .5, .95]) {
      c.beginPath(); c.moveTo(k * .1, -1);
      for (let i = 0; i <= 10; i++) { const y = -1 + i * .2, b = Math.sqrt(Math.max(0, 1 - y * y)) * k; c.lineTo(b - .07 - (i % 2) * .06, y); }
      for (let i = 10; i >= 0; i--) { const y = -1 + i * .2, b = Math.sqrt(Math.max(0, 1 - y * y)) * k; c.lineTo(b + .07 + ((i + 1) % 2) * .06, y); }
      c.fill();
    }
    c.restore(); borda(c, '#0f4320');
  },
  c => { // jaca, a rainha
    c.strokeStyle = '#6b4a22'; c.lineWidth = .11; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -.92); c.quadraticCurveTo(.02, -1.05, .12, -1.12); c.stroke();
    bola(c, 0, 0, 1, rad(c, -.3, -.35, .1, 1.4, ['#d9d455', '#a9ad31', '#69761c']));
    c.save(); c.beginPath(); c.arc(0, 0, .97, 0, TAU); c.clip();
    for (let y = -9; y <= 9; y++) for (let x = -9; x <= 9; x++) {
      const X = (x + (y % 2 ? .5 : 0)) * .15, Y = y * .13, d = X * X + Y * Y; if (d > 1.02) continue;
      c.fillStyle = 'rgba(84,96,18,.6)'; c.beginPath(); c.moveTo(X - .066, Y + .045); c.lineTo(X, Y - .06); c.lineTo(X + .066, Y + .045); c.fill();
      c.fillStyle = 'rgba(238,236,130,.75)'; c.beginPath(); c.moveTo(X - .04, Y + .02); c.lineTo(X, Y - .055); c.lineTo(X, Y + .03); c.fill();
    }
    c.restore(); borda(c, '#56611a');
  },
];
const cacheS = {};
function sprite(n, px) {                       // px = raio em pixels do aparelho
  px = Math.max(4, Math.round(px)); const k = n + '_' + px;
  if (cacheS[k]) return cacheS[k];
  const L = Math.ceil(px * 1.5) + 2, cv = document.createElement('canvas'); cv.width = cv.height = L * 2;
  const c = cv.getContext('2d'); c.translate(L, L); c.scale(px, px); PINTA[n](c);
  cv.L = L; return cacheS[k] = cv;
}
function limpaSprites() { for (const k in cacheS) delete cacheS[k]; }
// Brilho e sombra não giram com a fruta: a luz da feira vem sempre do mesmo lado.
const cacheL = {};
function luz(c, r, dpr) {
  const px = Math.max(4, Math.round(r * (dpr || 1)));
  let v = cacheL[px];
  if (!v) {
    v = cacheL[px] = document.createElement('canvas'); v.width = v.height = px * 2;
    const k = v.getContext('2d'); k.translate(px, px); k.scale(px, px); k.beginPath(); k.arc(0, 0, 1, 0, TAU); k.clip();
    k.fillStyle = 'rgba(40,10,40,.2)'; k.beginPath(); k.arc(0, 0, 1.1, 0, TAU); k.arc(-.17, -.2, 1.02, 0, TAU, true); k.fill();
    k.fillStyle = 'rgba(255,255,255,.5)'; k.beginPath(); k.ellipse(-.42, -.58, .24, .11, -.65, 0, TAU); k.fill();
  }
  c.drawImage(v, -r, -r, r * 2, r * 2);
}
function rosto(c, r, o) {                      // o: olhar x,y; pisca; humor
  const ex = r * .3, ey = -r * .02, er = r * .165;
  for (const s of [-1, 1]) {
    if (o.pisca) { c.strokeStyle = '#23131f'; c.lineWidth = r * .06; c.lineCap = 'round'; c.beginPath(); c.arc(s * ex, ey - er * .2, er * .75, .3, Math.PI - .3); c.stroke(); continue; }
    c.fillStyle = '#fff'; c.beginPath(); c.arc(s * ex, ey, er * (o.humor === 'medo' ? 1.25 : 1), 0, TAU); c.fill();
    c.strokeStyle = 'rgba(35,19,31,.55)'; c.lineWidth = r * .025; c.stroke();
    c.fillStyle = '#23131f'; c.beginPath(); c.arc(s * ex + o.x * er * .4, ey + o.y * er * .4, er * (o.humor === 'medo' ? .42 : .58), 0, TAU); c.fill();
  }
  c.strokeStyle = '#23131f'; c.fillStyle = '#5a1526'; c.lineWidth = r * .055; c.lineCap = 'round'; c.beginPath();
  if (o.humor === 'medo') { c.ellipse(0, r * .32, r * .08, r * .1, 0, 0, TAU); c.fill(); }
  else if (o.humor === 'alegre') { c.arc(0, r * .2, r * .17, 0, Math.PI); c.closePath(); c.fill(); }
  else { c.arc(0, r * .16, r * .13, .35, Math.PI - .35); c.stroke(); }
}
function fruta(c, n, x, y, r, a, dpr, o) {
  const s = sprite(n, r * dpr), k = 1 / dpr;
  c.save(); c.translate(x, y); c.save(); c.rotate(a); c.scale(k, k); c.drawImage(s, -s.L, -s.L); c.restore();
  luz(c, r, dpr);
  if (o) { c.rotate(a); const co = Math.cos(-a), si = Math.sin(-a); rosto(c, r, { x: o.x * co - o.y * si, y: o.x * si + o.y * co, pisca: o.pisca, humor: o.humor }); }
  c.restore();
}
function icone(n, lado, comRosto) {            // fruta solta num canvas próprio, para botões e cartões
  const d = Math.min(3, window.devicePixelRatio || 1), cv = document.createElement('canvas');
  cv.width = cv.height = Math.round(lado * d); cv.style.width = cv.style.height = lado + 'px';
  const c = cv.getContext('2d'); c.scale(d, d);
  const r = lado * (n === 3 || n === 8 ? .39 : n === 7 || n === 10 ? .42 : n === 1 || n === 2 ? .43 : .46);
  fruta(c, n, lado / 2, lado - r - lado * .03, r, 0, d, comRosto ? { x: 0, y: 0, humor: 'alegre' } : null);
  cv.setAttribute('aria-hidden', 'true'); return cv;
}

// Os fregueses
const GENTE = [
  { nome: 'Dona Cida', pele: '#8a5231', cab: '#2a1a18', roupa: '#f2b705', tipo: 'lenco', extra: '#d6283b' },
  { nome: 'Seu Zé', pele: '#d9a06b', cab: '#e9e4dc', roupa: '#2f6fb2', tipo: 'palha', bigode: '#e9e4dc' },
  { nome: 'Bia', pele: '#6b3d25', cab: '#1c1113', roupa: '#ef5a7a', tipo: 'coques', extra: '#ffd23f', crianca: 1 },
  { nome: 'Tonho', pele: '#b9774a', cab: '#1f1512', roupa: '#1f8f5f', tipo: 'curto', bigode: '#1f1512' },
  { nome: 'Vó Lurdes', pele: '#f0c4a0', cab: '#d8d5e2', roupa: '#8a4fb0', tipo: 'coque', oculos: 1 },
  { nome: 'Caio', pele: '#e8b48a', cab: '#b5541f', roupa: '#ff7a2e', tipo: 'bone', extra: '#1d5fa8', crianca: 1 },
  { nome: 'Nina', pele: '#c98a5c', cab: '#3a1d14', roupa: '#18a0a8', tipo: 'longo' },
  { nome: 'Seu Raimundo', pele: '#5a3220', cab: '#cfc9c0', roupa: '#c9382c', tipo: 'careca', oculos: 1, barba: '#cfc9c0' },
];
function gente(i, feliz) {
  const g = GENTE[i], k = g.crianca ? 'transform="translate(5 11) scale(.9)"' : '';
  const tras = { coques: `<circle cx="27" cy="26" r="13" fill="${g.cab}"/><circle cx="73" cy="26" r="13" fill="${g.cab}"/>`,
    longo: `<path d="M22 45Q18 12 50 12T78 45L83 88H17Z" fill="${g.cab}"/>`, coque: `<circle cx="50" cy="13" r="12" fill="${g.cab}"/>`,
    lenco: `<path d="M70 26l18-6-4 14z" fill="${g.extra}"/>`, bone: '', palha: '', curto: '', careca: '' }[g.tipo];
  const frente = { lenco: `<path d="M25 43Q24 14 50 14T75 43Q50 25 25 43Z" fill="${g.extra}"/><g fill="#fff"><circle cx="40" cy="25" r="2.4"/><circle cx="52" cy="21" r="2.4"/><circle cx="63" cy="27" r="2.4"/></g>`,
    palha: `<path d="M33 27Q35 6 50 6T67 27Z" fill="#e7bd62"/><path d="M33 22h34l1 6H32z" fill="#a33124"/><ellipse cx="50" cy="29" rx="35" ry="6.5" fill="#d9a744"/>`,
    coques: `<path d="M25 44Q24 16 50 16T75 44Q66 28 50 28T25 44Z" fill="${g.cab}"/><circle cx="34" cy="21" r="4" fill="${g.extra}"/><circle cx="66" cy="21" r="4" fill="${g.extra}"/>`,
    curto: `<path d="M25 44Q21 13 50 14T75 44Q71 29 58 28T34 30Q28 33 25 44Z" fill="${g.cab}"/>`,
    coque: `<path d="M24 46Q22 17 50 17T76 46Q68 29 50 28T24 46Z" fill="${g.cab}"/>`,
    bone: `<path d="M25 38Q24 14 50 14T75 38Z" fill="${g.extra}"/><path d="M45 32h38q6 6-2 7H45z" fill="#123f73"/><path d="M25 38v8q3-1 4-8zM75 38v8q-3-1-4-8z" fill="${g.cab}"/>`,
    longo: `<path d="M24 48Q22 15 50 15T76 48Q72 30 45 27Q36 40 24 48Z" fill="${g.cab}"/>`,
    careca: `<path d="M24 47q-3-8 2-14 1 8 0 14zM76 47q3-8-2-14-1 8 0 14z" fill="${g.cab}"/>` }[g.tipo];
  const boca = feliz ? '<path d="M40 60Q50 73 60 60Z" fill="#6d1a22"/>' : '<path d="M42 62Q50 68 58 62" fill="none" stroke="#5b1c1c" stroke-width="2.6" stroke-linecap="round"/>';
  const olhos = feliz ? '<path d="M35 49q4-6 8 0M57 49q4-6 8 0" fill="none" stroke="#23131f" stroke-width="3" stroke-linecap="round"/>' : '<circle cx="39" cy="48" r="3.6" fill="#23131f"/><circle cx="61" cy="48" r="3.6" fill="#23131f"/>';
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><g ${k}>${tras}<path d="M12 104Q13 78 38 76H62Q87 78 88 104Z" fill="${g.roupa}"/><path d="M41 66h18v13q-9 8-18 0z" fill="${g.pele}" style="filter:brightness(.88)"/>
<circle cx="25" cy="50" r="5" fill="${g.pele}"/><circle cx="75" cy="50" r="5" fill="${g.pele}"/><path d="M25 44Q25 19 50 19T75 44Q76 75 50 75T25 44Z" fill="${g.pele}"/>
${g.barba ? `<path d="M26 54Q30 60 40 57H60Q70 60 74 54Q74 80 50 80T26 54Z" fill="${g.barba}"/>` : ''}${olhos}${g.oculos ? '<g fill="none" stroke="#3b2b35" stroke-width="2.4"><circle cx="39" cy="48" r="8.5"/><circle cx="61" cy="48" r="8.5"/><path d="M47.5 48h5"/></g>' : ''}${boca}
${g.bigode ? `<path d="M36 60Q43 52 50 57Q57 52 64 60Q56 62 50 60Q44 62 36 60Z" fill="${g.bigode}"/>` : ''}${frente}</g></svg>`;
}

// Cenários: o fundo inteiro da tela
const CENAS = [
  { id: 'feira', nome: 'Feira da manhã', preco: 0, toldo: ['#d6283b', '#fff6e6'], ceu: ['#2b8fd0', '#8fd3ee'] },
  { id: 'praia', nome: 'Praia no Rio', preco: 200, toldo: ['#0d7fa5', '#fff6e6'], ceu: ['#1a9ec4', '#a6e4e0'] },
  { id: 'olinda', nome: 'Ladeira de Olinda', preco: 500, toldo: ['#e8811a', '#fff3cf'], ceu: ['#d8577a', '#ffc27a'] },
  { id: 'amazonia', nome: 'Beira do rio Negro', preco: 900, toldo: ['#1f7a45', '#f4f1c9'], ceu: ['#0f5a52', '#6fbf8a'] },
  { id: 'saojoao', nome: 'Noite de São João', preco: 1500, toldo: ['#6a35a0', '#ffd34d'], ceu: ['#160f3f', '#4a2a78'] },
];
function cena(c, w, h, id, nua) {               // nua: sem sol, lua e bandeirinhas, que a corrida desenha se mexendo
  const C = CENAS.find(x => x.id === id) || CENAS[0], u = Math.min(w, h * .62) / 390, base = h * .8;
  let g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, C.ceu[0]); g.addColorStop(.8, C.ceu[1]); c.fillStyle = g; c.fillRect(0, 0, w, h);
  const rep = (passo, f) => { const n = Math.ceil(w / passo) + 1, x0 = (w - n * passo) / 2; for (let i = 0; i <= n; i++) f(x0 + i * passo, i); };
  const nuvem = (x, y, s) => { c.fillStyle = 'rgba(255,255,255,.75)'; for (const [a, b, r] of [[0, 0, 22], [24, -10, 26], [52, 0, 20]]) { c.beginPath(); c.arc(x + a * s, y + b * s, r * s, 0, TAU); c.fill(); } c.fillRect(x, y, 52 * s, 20 * s); };
  if (C.id === 'feira') {
    if (!nua) bola(c, w * .84, h * .2, 34 * u, '#ffe27a'); nuvem(w * .08, h * .26, u); nuvem(w * .55, h * .34, u * .8);
    rep(74 * u, (x, i) => { const a = (70 + i % 3 * 26) * u; c.fillStyle = ['#e9a13b', '#d9695a', '#6fb0a0', '#e7c35c'][i % 4]; c.fillRect(x, base - a, 74 * u, a + h);
      c.fillStyle = 'rgba(40,30,60,.35)'; for (const k of [14, 44]) c.fillRect(x + k * u, base - a + 16 * u, 16 * u, 24 * u); });
    c.fillStyle = '#8d8a99'; c.fillRect(0, base, w, h); c.fillStyle = 'rgba(255,255,255,.13)';
    for (let y = 0; y < 14; y++) rep(38 * u, x => c.fillRect(x + (y % 2) * 19 * u, base + y * 15 * u, 34 * u, 11 * u));
  } else if (C.id === 'praia') {
    if (!nua) bola(c, w * .2, h * .19, 32 * u, '#fff0a8'); nuvem(w * .6, h * .22, u * .9);
    c.fillStyle = '#3f8f7f'; c.beginPath(); c.moveTo(w * .42, base - 50 * u); c.bezierCurveTo(w * .55, base - 70 * u, w * .58, base - 200 * u, w * .68, base - 200 * u); c.bezierCurveTo(w * .8, base - 200 * u, w * .82, base - 90 * u, w * 1.05, base - 60 * u); c.lineTo(w * 1.05, base); c.lineTo(w * .4, base); c.fill();
    c.fillStyle = '#5aa88f'; c.beginPath(); c.ellipse(w * .2, base - 30 * u, w * .34, 62 * u, 0, Math.PI, 0); c.fill();
    c.fillStyle = '#0f8fb0'; c.fillRect(0, base - 48 * u, w, 70 * u); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2 * u;
    for (let y = 0; y < 3; y++) rep(60 * u, x => { c.beginPath(); c.moveTo(x + y * 20 * u, base - 34 * u + y * 15 * u); c.quadraticCurveTo(x + (y * 20 + 12) * u, base - 40 * u + y * 15 * u, x + (y * 20 + 24) * u, base - 34 * u + y * 15 * u); c.stroke(); });
    c.fillStyle = '#f5e6c4'; c.fillRect(0, base + 14 * u, w, h); c.fillStyle = '#2b2a33';   // calçadão
    for (let y = 0; y < 8; y++) { const Y = base + (36 + y * 26) * u; c.beginPath(); c.moveTo(-60 * u, Y); rep(60 * u, x => c.bezierCurveTo(x + 15 * u, Y - 14 * u, x + 45 * u, Y + 14 * u, x + 60 * u, Y)); c.lineTo(w + 60 * u, Y + 11 * u); c.lineTo(-60 * u, Y + 11 * u); c.fill(); }
  } else if (C.id === 'olinda') {
    if (!nua) bola(c, w * .5, h * .4, 60 * u, '#ffe08a');
    c.fillStyle = 'rgba(120,40,90,.35)'; c.beginPath(); c.moveTo(0, base - 120 * u); c.quadraticCurveTo(w * .4, base - 230 * u, w, base - 90 * u); c.lineTo(w, h); c.lineTo(0, h); c.fill();
    c.fillStyle = '#fff4e2'; c.fillRect(w * .4, base - 226 * u, 54 * u, 80 * u); c.fillRect(w * .4 - 8 * u, base - 250 * u, 18 * u, 100 * u); c.fillRect(w * .4 + 44 * u, base - 250 * u, 18 * u, 100 * u);
    c.fillStyle = '#c9553a'; for (const k of [-8, 44]) { c.beginPath(); c.moveTo(w * .4 + (k - 3) * u, base - 250 * u); c.lineTo(w * .4 + (k + 9) * u, base - 274 * u); c.lineTo(w * .4 + (k + 21) * u, base - 250 * u); c.fill(); }
    const cor = ['#1f9ea0', '#f2b430', '#e2506a', '#5a8fd6', '#79b648', '#f07f3a'];
    rep(62 * u, (x, i) => { const a = (150 - i * 9) * u; c.fillStyle = cor[i % 6]; c.fillRect(x, base - a, 62 * u, a + h); c.fillStyle = '#b8523a'; c.beginPath(); c.moveTo(x - 3 * u, base - a); c.lineTo(x + 31 * u, base - a - 20 * u); c.lineTo(x + 65 * u, base - a); c.fill();
      c.fillStyle = '#fff4e2'; for (const k of [9, 36]) { c.beginPath(); c.arc(x + (k + 9) * u, base - a + 24 * u, 9 * u, Math.PI, 0); c.lineTo(x + (k + 18) * u, base - a + 50 * u); c.lineTo(x + k * u, base - a + 50 * u); c.fill(); } });
    c.fillStyle = '#a5607a'; c.fillRect(0, base, w, h); c.fillStyle = 'rgba(255,220,200,.16)'; for (let y = 0; y < 14; y++) rep(30 * u, x => { c.beginPath(); c.ellipse(x + (y % 2) * 15 * u, base + (8 + y * 14) * u, 13 * u, 5.5 * u, 0, 0, TAU); c.fill(); });
  } else if (C.id === 'amazonia') {
    if (!nua) bola(c, w * .75, h * .22, 30 * u, '#f3efae');
    for (const [y, k, p] of [[150, '#2d8060', 70], [95, '#1f6a4c', 56], [52, '#155239', 48]]) rep(p * u, (x, i) => { bola(c, x, base - (y - 20 + i % 3 * 16) * u, p * .72 * u, k); c.fillStyle = k; c.fillRect(x - p * .6 * u, base - (y - 20) * u, p * 1.2 * u, y * u); });
    g = c.createLinearGradient(0, base - 30 * u, 0, h); g.addColorStop(0, '#1d5a56'); g.addColorStop(1, '#0a2b30'); c.fillStyle = g; c.fillRect(0, base - 30 * u, w, h);
    c.fillStyle = 'rgba(190,230,190,.18)'; for (let y = 0; y < 7; y++) rep(90 * u, x => c.fillRect(x + y % 2 * 45 * u, base + (y * 22 - 12) * u, 44 * u, 3 * u));
    for (const [x, y, r] of [[.1, 30, 24], [.9, 60, 30], [.24, 92, 32], [.74, 22, 18]]) { elipse(c, w * x, base + y * u, r * u, r * .42 * u, 0, '#4fa05a'); elipse(c, w * x, base + y * u - 2 * u, r * .82 * u, r * .3 * u, 0, '#76c26c'); }
  } else {
    for (let i = 0; i < 46; i++) { const a = Math.sin(i * 91.7) * 999, b = Math.sin(i * 37.3) * 777; bola(c, (a - Math.floor(a)) * w, (b - Math.floor(b)) * h * .6, (i % 3 + 1) * .6 * u, 'rgba(255,240,200,.8)'); }
    if (!nua) { bola(c, w * .82, h * .21, 24 * u, '#fff0c0'); bola(c, w * .82 - 10 * u, h * .21 - 5 * u, 21 * u, '#20164a'); }
    c.fillStyle = '#2a1a55'; c.beginPath(); c.moveTo(0, base - 60 * u); c.quadraticCurveTo(w * .3, base - 130 * u, w * .6, base - 60 * u); c.quadraticCurveTo(w * .85, base - 110 * u, w, base - 50 * u); c.lineTo(w, h); c.lineTo(0, h); c.fill();
    rep(96 * u, (x, i) => { if (i % 2) return; c.fillStyle = ['#e8a23a', '#c9506a', '#3f9f9a'][i % 3]; c.fillRect(x + 12 * u, base - 62 * u, 62 * u, 90 * u); c.fillStyle = '#7a3a2a'; c.beginPath(); c.moveTo(x + 4 * u, base - 60 * u); c.lineTo(x + 43 * u, base - 90 * u); c.lineTo(x + 82 * u, base - 60 * u); c.fill(); c.fillStyle = '#ffe9a0'; c.fillRect(x + 34 * u, base - 44 * u, 18 * u, 20 * u); });
    c.fillStyle = '#4a2b4f'; c.fillRect(0, base, w, h);
    const bx = w * .5, by = base + 34 * u; for (const [r, k] of [[40, 'rgba(255,150,50,.18)'], [70, 'rgba(255,150,50,.1)']]) bola(c, bx, by - 20 * u, r * u, k);
    for (const [s, k] of [[1, '#f0602a'], [.68, '#ffa62e'], [.36, '#ffe57a']]) { c.fillStyle = k; c.beginPath(); c.moveTo(bx - 24 * s * u, by); c.quadraticCurveTo(bx - 20 * s * u, by - 36 * s * u, bx, by - 66 * s * u); c.quadraticCurveTo(bx + 20 * s * u, by - 36 * s * u, bx + 24 * s * u, by); c.fill(); }
    c.strokeStyle = '#6b3b22'; c.lineWidth = 8 * u; c.lineCap = 'round'; c.beginPath(); c.moveTo(bx - 30 * u, by + 6 * u); c.lineTo(bx + 30 * u, by - 2 * u); c.moveTo(bx + 30 * u, by + 6 * u); c.lineTo(bx - 30 * u, by - 2 * u); c.stroke();
  }
  if (nua) return;
  // bandeirinhas
  const cb = ['#f7c325', '#e2364a', '#1fa36b', '#2f6fc4', '#ff8a3a'];
  for (const [y0, f] of [[.155, 26], [.235, 34]]) { const n = 11; c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 1.2 * u; const X = t => t * w, Y = t => h * y0 + Math.sin(t * Math.PI) * f * u; c.beginPath(); for (let i = 0; i <= 30; i++) c.lineTo(X(i / 30), Y(i / 30)); c.stroke();
    for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = X(t), y = Y(t), a = 10 * u; c.fillStyle = cb[(i + (y0 > .2 ? 2 : 0)) % 5]; c.beginPath(); c.moveTo(x - a, y); c.lineTo(x + a, y); c.lineTo(x + a, y + a * 2.3); c.lineTo(x, y + a * 1.5); c.lineTo(x - a, y + a * 2.3); c.fill(); } }
}
// Roupas da frutinha, desenhadas num círculo de raio 1. "tras" vai atrás da fruta.
const RI = '#2a1636';
const tr = (c, k, l) => { c.strokeStyle = k; c.lineWidth = l; c.lineJoin = c.lineCap = 'round'; c.stroke(); };
const ROUPAS = [
  { id: 'laco', nome: 'Laço', preco: 80, d: c => { for (const s of [-1, 1]) { c.fillStyle = '#ff5a8c'; c.beginPath(); c.moveTo(0, -.98); c.quadraticCurveTo(s * .35, -1.5, s * .68, -1.32); c.quadraticCurveTo(s * .56, -.98, s * .68, -.66); c.quadraticCurveTo(s * .3, -.62, 0, -.98); c.fill(); tr(c, RI, .08); } bola(c, 0, -.98, .17, '#ffb3cb'); c.beginPath(); c.arc(0, -.98, .17, 0, TAU); tr(c, RI, .08); } },
  { id: 'bone', nome: 'Boné', preco: 150, d: c => { c.fillStyle = '#1d6fc4'; c.beginPath(); c.arc(0, -.52, .82, Math.PI, 0); c.closePath(); c.fill(); tr(c, RI, .08); c.fillStyle = '#123f73'; c.beginPath(); c.roundRect(.1, -.64, 1.18, .2, .1); c.fill(); tr(c, RI, .08); bola(c, 0, -1.34, .1, '#ffd21f'); } },
  { id: 'palha', nome: 'Chapéu de palha', preco: 200, d: c => { c.fillStyle = '#f0ca6b'; c.beginPath(); c.moveTo(-.58, -.7); c.quadraticCurveTo(-.55, -1.5, 0, -1.5); c.quadraticCurveTo(.55, -1.5, .58, -.7); c.fill(); tr(c, RI, .08); c.fillStyle = '#c81e32'; c.fillRect(-.57, -.95, 1.14, .2); c.fillStyle = '#e0b04a'; c.beginPath(); c.ellipse(0, -.7, 1.18, .2, 0, 0, TAU); c.fill(); tr(c, RI, .08); } },
  { id: 'oculos', nome: 'Óculos escuros', preco: 300, d: c => { c.fillStyle = '#1b1220'; for (const x of [-.6, .06]) { c.beginPath(); c.roundRect(x, -.24, .54, .4, .14); c.fill(); tr(c, '#ffd21f', .06); } c.beginPath(); c.moveTo(-.92, -.12); c.lineTo(-.6, -.12); c.moveTo(.6, -.12); c.lineTo(.92, -.12); tr(c, '#ffd21f', .07); c.beginPath(); for (const x of [-.48, .18]) { c.moveTo(x, .02); c.lineTo(x + .16, -.14); } tr(c, 'rgba(255,255,255,.7)', .05); } },
  { id: 'cuca', nome: 'Mestre-cuca', preco: 400, d: c => { c.fillStyle = '#fff'; c.beginPath(); c.arc(-.4, -1.32, .34, 0, TAU); c.arc(.4, -1.32, .34, 0, TAU); c.arc(0, -1.5, .4, 0, TAU); tr(c, RI, .14); c.fill(); c.beginPath(); c.roundRect(-.52, -1.25, 1.04, .56, .06); tr(c, RI, .12); c.fill(); c.fillRect(-.44, -1.4, .88, .5); } },
  { id: 'fone', nome: 'Fone de ouvido', preco: 500, d: c => { c.beginPath(); c.arc(0, -.05, 1.06, Math.PI + .1, -.1); tr(c, RI, .26); c.beginPath(); c.arc(0, -.05, 1.06, Math.PI + .1, -.1); tr(c, '#18a0a8', .14); for (const x of [-1.05, 1.05]) { c.fillStyle = '#ff7a2e'; c.beginPath(); c.roundRect(x - .18, -.3, .36, .6, .16); c.fill(); tr(c, RI, .08); } } },
  { id: 'cangaco', nome: 'Chapéu de couro', preco: 700, d: c => { c.fillStyle = '#9a5a2a'; c.beginPath(); c.moveTo(-1.15, -.62); c.quadraticCurveTo(-.95, -1.62, 0, -1.62); c.quadraticCurveTo(.95, -1.62, 1.15, -.62); c.quadraticCurveTo(0, -1.02, -1.15, -.62); c.fill(); tr(c, RI, .08); for (const [x, y] of [[0, -1.32], [-.48, -1.16], [.48, -1.16]]) { c.fillStyle = '#ffd21f'; c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * TAU / 10, q = i % 2 ? .07 : .16; c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q); } c.fill(); } } },
  { id: 'capa', nome: 'Capa de herói', preco: 900, tras: (c, t) => { const z = Math.sin(t / 90) * .12; c.fillStyle = '#d6283b'; c.beginPath(); c.moveTo(-.1, -.8); c.quadraticCurveTo(-1.3, -.75 + z, -2.1, -.35 - z); c.quadraticCurveTo(-1.8, .15, -2.0, .62 + z); c.quadraticCurveTo(-1.1, .55 - z, -.2, .8); c.fill(); tr(c, RI, .09); }, d: c => { c.beginPath(); c.arc(0, 0, .9, 2.3, 3.6); tr(c, '#ffd21f', .1); } },
  { id: 'coroa', nome: 'Coroa', preco: 2000, d: c => { c.fillStyle = '#ffcf2e'; c.beginPath(); c.moveTo(-.62, -.68); c.lineTo(-.74, -1.42); c.lineTo(-.36, -1.1); c.lineTo(0, -1.62); c.lineTo(.36, -1.1); c.lineTo(.74, -1.42); c.lineTo(.62, -.68); c.quadraticCurveTo(0, -.86, -.62, -.68); c.fill(); tr(c, RI, .09); bola(c, 0, -1.0, .1, '#d6283b'); bola(c, -.36, -.92, .08, '#1d6fc4'); bola(c, .36, -.92, .08, '#1fa36b'); } },
  // prêmios das missões
  { id: 'festa', nome: 'Chapéu de festa', selo: 8, d: c => { c.fillStyle = '#7b3ff2'; c.beginPath(); c.moveTo(-.55, -.72); c.lineTo(.08, -1.95); c.lineTo(.6, -.78); c.quadraticCurveTo(0, -.98, -.55, -.72); c.fill(); tr(c, RI, .08); for (const [x, y, k] of [[-.18, -1.02, '#ffe14a'], [.22, -1.1, '#5ef2e6'], [.02, -1.42, '#ff6ad5']]) { c.fillStyle = k; c.beginPath(); c.arc(x, y, .1, 0, TAU); c.fill(); } c.fillStyle = '#ffe14a'; c.beginPath(); c.arc(.08, -1.97, .17, 0, TAU); c.fill(); tr(c, RI, .07); } },
  { id: 'astro', nome: 'Capacete de astronauta', selo: 22, tras: c => { c.fillStyle = '#e9eef6'; c.beginPath(); c.arc(0, -.12, 1.42, 0, TAU); c.fill(); tr(c, RI, .1); c.fillStyle = '#ff7a2e'; c.beginPath(); c.roundRect(-1.6, -.42, .3, .62, .1); c.roundRect(1.3, -.42, .3, .62, .1); c.fill(); tr(c, RI, .08); }, d: c => { c.fillStyle = 'rgba(120,215,255,.22)'; c.beginPath(); c.arc(0, -.12, 1.2, 0, TAU); c.fill(); tr(c, '#b9c6da', .12); c.beginPath(); c.arc(0, -.12, .98, 3.5, 4.4); tr(c, 'rgba(255,255,255,.9)', .12); } },
  { id: 'halo', nome: 'Coroa de néon', selo: 40, d: (c, t) => { const z = Math.sin(t / 220) * .06; for (const [k, l] of [['rgba(94,242,230,.35)', .34], ['#d8fffb', .11]]) { c.beginPath(); c.moveTo(-.72, -.78 + z); c.lineTo(-.86, -1.6 + z); c.lineTo(-.38, -1.18 + z); c.lineTo(0, -1.86 + z); c.lineTo(.38, -1.18 + z); c.lineTo(.86, -1.6 + z); c.lineTo(.72, -.78 + z); c.closePath(); tr(c, k, l); } } },
  // só com moedas de ouro das fases
  { id: 'brilho', nome: 'Brilho de ouro', ouro: 40, tras: (c, t) => { c.fillStyle = 'rgba(255,214,60,.85)'; c.beginPath(); for (let i = 0; i < 24; i++) { const a = t / 1400 + i * TAU / 24, q = i % 2 ? 1.12 : 1.62; c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } c.closePath(); c.fill(); tr(c, '#a86a00', .06); } },
  { id: 'asas', nome: 'Asas de ouro', ouro: 100, tras: (c, t) => { const z = Math.sin(t / 110) * .18; for (const s of [-1, 1]) { c.fillStyle = '#ffc91f'; c.beginPath(); c.moveTo(s * .5, .1); c.quadraticCurveTo(s * 1.2, -1.5 - z, s * 2.1, -1.15 - z); c.quadraticCurveTo(s * 1.95, -.6, s * 1.75, -.45); c.quadraticCurveTo(s * 1.6, -.1, s * 1.35, -.02); c.quadraticCurveTo(s * 1.1, .35, s * .5, .4); c.fill(); tr(c, '#7a4c00', .08); } } },
];
function veste(c, id, r, t, tras) { const q = id && ROUPAS.find(x => x.id === id), f = q && (tras ? q.tras : q.d); if (!f) return; c.save(); c.scale(r, r); f(c, t || 0); c.restore(); }
G.Arte = { ROUPAS, veste, fruta, icone, sprite, limpaSprites, gente, GENTE, cena, CENAS, rosto, luz };
})(window);
