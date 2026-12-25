// Com o local.mjs rodando: node ferramentas/entrada/testa.cjs [porta] [pasta das fotos]
const { chromium, devices } = require("playwright"), assert = require("assert");
const B = "http://localhost:" + (process.argv[2] || 8899), F = process.argv[3], R = "resp-teste-123";
(async () => {
  const nav = await chromium.launch(), novo = () => nav.newContext({ ...devices["iPhone 13"], defaultBrowserType: undefined, locale: "pt-BR" });
  const c1 = await novo(), p = await c1.newPage(), foto = (pg, n) => F && pg.screenshot({ path: `${F}/${n}.png`, fullPage: true });
  const st = async (cx, u) => (await cx.request.get(B + u)).status(), ok = (m) => console.log("ok " + m);
  assert.equal(await st(c1, "/robo/"), 200); ok("sem senha definida, tudo aberto");
  // jogo instalado antes da senha
  const velho = await novo(), v = await velho.newPage(); await v.goto(B + "/robo/"); await v.evaluate(() => navigator.serviceWorker.ready); await v.reload(); await v.waitForTimeout(800);
  await p.goto(B + "/entrada/"); await foto(p, "painel");
  const define = async (resp, nova) => { await p.fill("[name=resp]", resp); await p.fill("[name=nova]", nova); await p.click("button:not([type])"); await p.waitForFunction(() => !/^(Salvando…)?$/.test(document.querySelector(".recado").textContent)); return p.textContent(".recado"); };
  assert.match(await define("errada", "banana-1"), /não é a senha do responsável/); assert.equal(await st(await novo(), "/robo/"), 200); ok("quem não é o responsável não define senha");
  assert.match(await define(R, R), /diferente/);
  assert.match(await define(R, "Pão-de-queijo"), /já vale/); await foto(p, "painel-ligada"); ok("responsável define a senha");
  assert.equal(await st(c1, "/robo/"), 200); await new Promise((r) => setTimeout(r, 21000));
  const c2 = await novo(), q = await c2.newPage();
  for (const u of ["/", "/index.html", "/robo/", "/robo/index.html", "/robo/sw.js", "/atlas-gt/", "/novos/base.js", "/img/capa.jpg", "/x", "/entrada/..%2frobo/index.html/", "//robo/", "/robo/icon-192.png/../index.html", "/ROBO/"]) { const s = await st(c2, u); assert(s === 401 || (s === 404 && u.startsWith("/entrada")), u + " " + s); }
  for (const u of ["/entrada/", "/entrada/estilo.css", "/robo/icon-192.png", "/robo/manifest.webmanifest", "/robo/privacidade.html", "/fonts/gabarito.woff2"]) assert.equal(await st(c2, u), 200, u); ok("sem o passe, só abre o que deve");
  for (const x of ["9999999999999." + "a".repeat(64), "x", "1000000000000." + "0".repeat(64)]) assert.equal((await c2.request.get(B + "/", { headers: { cookie: "vitrine_passe=" + x } })).status(), 401); ok("passe falso não entra");
  await q.goto(B + "/atlas-gt/?a=1#b"); await foto(q, "porta"); await q.fill("[name=senha]", "errada"); await q.click("button"); await q.waitForFunction(() => document.querySelector(".recado").textContent); assert.match(await q.textContent(".recado"), /Senha errada/); await foto(q, "porta-errada");
  await q.fill("[name=senha]", " Pão-de-queijo "); await Promise.all([q.waitForEvent("load"), q.click("button")]); assert.match(await q.title(), /Atlas/); assert(q.url().endsWith("/atlas-gt/?a=1#b")); assert.equal(await st(c2, "/junta-fruta/"), 200); ok("a senha certa abre o jogo pedido e todos os outros");
  await v.reload(); assert.equal(await v.title(), "Vitrine de jogos"); await v.fill("[name=senha]", "Pão-de-queijo"); await Promise.all([v.waitForEvent("load"), v.click("button")]); assert.match(await v.title(), /Robô/);
  const guardou = await v.evaluate(async () => { for (const k of await caches.keys()) for (const r of await (await caches.open(k)).keys()) if ((await (await (await caches.open(k)).match(r)).text()).includes("entrada/envia.js")) return r.url; return null; }); assert.equal(guardou, null); ok("jogo já instalado pede a senha uma vez, volta, e a tela da senha não fica guardada nele");
  assert.match(await define(R, "outra-senha-2"), /já vale/); await new Promise((r) => setTimeout(r, 21000)); assert.equal(await st(c2, "/robo/"), 401); assert.equal(await st(c1, "/robo/"), 200); ok("trocar a senha derruba os passes antigos");
  await p.fill("[name=resp]", R); await p.click("#desliga"); await p.waitForFunction(() => /desligada/.test(document.querySelector(".recado").textContent)); await new Promise((r) => setTimeout(r, 21000)); assert.equal(await st(await novo(), "/robo/"), 200); ok("desligar reabre");
  await nav.close();
})().catch((e) => { console.error(e); process.exit(1); });
