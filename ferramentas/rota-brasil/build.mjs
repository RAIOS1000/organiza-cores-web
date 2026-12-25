// Nada é montado se uma música pedir instrumento, batida ou nome que não existe (foi o que travou a largada em Stonehenge).
{ const { MUSICAS2 } = await import('./src/musicas.js'), { RADIO } = await import('./src/radio.js'), fs = await import('node:fs'), s = fs.readFileSync('src/som.js', 'utf8'), tem = (n) => { const i = s.indexOf('{', s.indexOf(`const ${n} = {`)); let d = 0, k = i; for (;; k++) { if (s[k] === '{') d++; if (s[k] === '}' && !--d) break; } return Object.keys((0, eval)(`(${s.slice(i, k + 1)})`)); };
  const I = tem('INST'), B = tem('BAT'), M = tem('MUSICAS'), T = { ...MUSICAS2 }, mal = []; for (const k in RADIO) T[k] = RADIO[k].m;
  for (const [k, m] of Object.entries(T)) for (const x of [...[m.inst, m.inst2, m.harm].filter((q) => q && !I.includes(q)), ...Object.keys(m.bat).filter((q) => !B.includes(q))]) mal.push(`${k}: ${x}`);
  for (const a of ['src/fases.js', 'src/minha.js', ...fs.readdirSync('src/cidades').map((q) => 'src/cidades/' + q), ...fs.readdirSync('modelos').filter((q) => q.endsWith('.js')).map((q) => 'modelos/' + q)]) for (const [, x] of fs.readFileSync(a, 'utf8').matchAll(/musica(?:Menu)?: '([^']+)'/g)) if (!T[x] && !M.includes(x)) mal.push(`${a}: música ${x}`);
  if (mal.length) { console.error('MÚSICA QUEBRADA\n' + mal.join('\n')); process.exit(1); } }
import { build } from 'esbuild'; import fs from 'fs';
const b = await build({ entryPoints: ['src/telas.js'], bundle: true, minify: true, format: 'iife', target: 'safari15', write: false, charset: 'utf8', legalComments: 'none' });
const F = 'node_modules/@fontsource/', f = (p, n, w) => `@font-face{font-family:${n};font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(F + p).toString('base64')}) format("woff2")}`;
const css = f('shrikhand/files/shrikhand-latin-400-normal.woff2', 'Shrikhand', 400) + [500, 600, 700].map((w) => f(`barlow/files/barlow-latin-${w}-normal.woff2`, 'Barlow', w)).join('') + fs.readFileSync('src/estilo.css', 'utf8').replace(/\n/g, '');
const ic = fs.existsSync('icone/icon-192.png') ? `<link rel="icon" href="data:image/png;base64,${fs.readFileSync('icone/icon-64.png').toString('base64')}">` : '';
// No site, vira aplicativo instalável; aberto do computador, funciona do mesmo jeito.
const pwa = `if(location.protocol.startsWith("http")){for(const[r,h]of[["manifest","manifest.webmanifest"],["apple-touch-icon","icon-180.png"]]){const l=document.createElement("link");l.rel=r;l.href=h;document.head.append(l)}if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{})}`;
let h = fs.readFileSync('src/index.html', 'utf8'); const js = (pwa + b.outputFiles[0].text).replace(/<\/script/g, '<\\/script');
h = h.replace('<!--ICONE-->', () => ic).replace('/*CSS*/', () => css).replace('/*JS*/', () => js); fs.mkdirSync('dist', { recursive: true }); fs.writeFileSync('dist/index.html', h); console.log('dist/index.html', (h.length / 1024 | 0) + ' KB');
