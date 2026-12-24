// Acha a força dos rivais que deixa a cidade no ponto (iniciante perto de 4º, médio perto de 3º): node rivais.cjs alvo cidade...
const { chromium } = require('playwright'), fs = require('fs');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), alvo = +process.argv[2];
  for (const id of process.argv.slice(3)) {
    const p = await b.newPage({ viewport: { width: 320, height: 200 } }); await p.goto('file://' + __dirname + '/dist/index.html?teste'); await p.waitForFunction('window.__rota&&!document.querySelector("#carrega")'); await require('./cidade.cjs')(p, id); await p.evaluate(fs.readFileSync('/tmp/f/dedo.js', 'utf8'));
    const mede = (riv) => p.evaluate((riv) => { const R = __rota, j = R.jogo, M = []; R.SV.op.nivel = 'normal'; R.SV.tutorial = 1; j.anima = () => {}; j.fase.rivais = riv; for (const o of [{ atraso: .26, erro: .16, turboEm: .8 }, { atraso: .2, erro: .09 }]) { let t = 0; for (let s = 1; s <= 7; s++) { R.IR.largar(); j.robo = new __Dedo({ ...o, sem: s * 7 }); let g = 0; while (!j.res && g++ < 18000) j.passo(1 / 60); t += j.res ? j.res.pos : 6; } M.push(t / 7); } j.robo = null; return M; }, riv);
    let a = .8, z = 1.02, m, r; for (let i = 0; i < 5; i++) { r = (a + z) / 2; m = await mede(r); const x = (m[0] + m[1]) / 2; if (Math.abs(x - alvo) < .25) break; if (x > alvo) z = r; else a = r; }
    console.log(id, r.toFixed(3), 'iniciante', m[0].toFixed(1), 'médio', m[1].toFixed(1)); await p.close();
  }
  await b.close();
})();
