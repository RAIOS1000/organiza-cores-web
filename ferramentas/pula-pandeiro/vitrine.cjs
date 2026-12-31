// Imagens da vitrine. Antes: python3 -m http.server 8123 na pasta site.
const { chromium, devices } = require('playwright'), fs = require('fs'), P = __dirname + '/../../site/img/';
(async () => { const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }), cx = await b.newContext({ ...devices['iPhone 13'], viewport: { width: 390, height: 720 }, deviceScaleFactor: 2 }), p = await cx.newPage(); await p.goto('http://localhost:8123/pula-pandeiro/'); await p.waitForTimeout(500);
  const w = async (n, d) => fs.writeFileSync(P + n, Buffer.from(d.split(',')[1], 'base64'));
  await w('pandeiro.webp', await p.evaluate(() => { const c = document.createElement('canvas'); c.width = c.height = 400; const g = c.getContext('2d'); g.translate(200, 200); Arte.pandeiro(g, 172, -0.16, Arte.PELES[0], Arte.PAPEIS[0]); return c.toDataURL('image/webp', 0.86); }));
await p.evaluate(() => { const f = Fases.FASES[26], P = f.segura; Mus.liga(); Jogo.comeca(f, { i: 26, robo: (s) => P.some(([a, b]) => s.cx >= a && s.cx < b - 0.1) }); });
  await p.waitForFunction(() => Jogo.J.s.cx > 76); await p.evaluate(() => Mus.para()); const s = (await p.screenshot({ type: 'png' })).toString('base64');
  await w('t-pandeiro.webp', await p.evaluate(async (s) => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const c = document.createElement('canvas'); c.width = 560; c.height = Math.round(560 * i.height / i.width); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); return c.toDataURL('image/webp', 0.84); }, s)); await b.close(); })();
