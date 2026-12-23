import { build } from 'esbuild'; import fs from 'fs';
const b = await build({ entryPoints: ['src/telas.js'], bundle: true, minify: true, format: 'iife', target: 'safari15', write: false, charset: 'utf8', legalComments: 'none' });
const F = 'node_modules/@fontsource/', f = (p, n, w) => `@font-face{font-family:${n};font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(F + p).toString('base64')}) format("woff2")}`;
const css = f('shrikhand/files/shrikhand-latin-400-normal.woff2', 'Shrikhand', 400) + [500, 600, 700].map((w) => f(`barlow/files/barlow-latin-${w}-normal.woff2`, 'Barlow', w)).join('') + fs.readFileSync('src/estilo.css', 'utf8').replace(/\n/g, '');
const ic = fs.existsSync('icone/icon-192.png') ? `<link rel="icon" href="data:image/png;base64,${fs.readFileSync('icone/icon-64.png').toString('base64')}">` : '';
// No site, vira aplicativo instalável; aberto do computador, funciona do mesmo jeito.
const pwa = `if(location.protocol.startsWith("http")){for(const[r,h]of[["manifest","manifest.webmanifest"],["apple-touch-icon","icon-180.png"]]){const l=document.createElement("link");l.rel=r;l.href=h;document.head.append(l)}if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{})}`;
let h = fs.readFileSync('src/index.html', 'utf8'); const js = (pwa + b.outputFiles[0].text).replace(/<\/script/g, '<\\/script');
h = h.replace('<!--ICONE-->', () => ic).replace('/*CSS*/', () => css).replace('/*JS*/', () => js); fs.mkdirSync('dist', { recursive: true }); fs.writeFileSync('dist/index.html', h); console.log('dist/index.html', (h.length / 1024 | 0) + ' KB');
