// Vitrine com a portaria, no computador: node ferramentas/entrada/local.mjs [porta]. A Pracinha é de mentira; senha de responsável: resp-teste-123
import http from "node:http"; import { readFileSync, existsSync, statSync, mkdtempSync } from "node:fs"; import { extname, join } from "node:path"; import { tmpdir } from "node:os";
import { BlobsServer } from "@netlify/blobs/server";
const PORTA = +(process.argv[2] || 8899), RAIZ = new URL("../../site", import.meta.url).pathname;
const blobs = new BlobsServer({ directory: mkdtempSync(join(tmpdir(), "entrada-")), token: "t" }), { port } = await blobs.start();
process.env.NETLIFY_BLOBS_CONTEXT = Buffer.from(JSON.stringify({ edgeURL: `http://localhost:${port}`, uncachedEdgeURL: `http://localhost:${port}`, siteID: "s", token: "t", deployID: "d" })).toString("base64");
process.env.PRACINHA_API = `http://localhost:${PORTA + 1}/`;
let sessoes = 0;
http.createServer((q, r) => { let b = ""; q.on("data", (x) => (b += x)).on("end", () => { const d = JSON.parse(b || "{}"); let s = 200, o = {};
  if (d.op === "porta") { if (d.senha === "resp-teste-123") { sessoes++; o = { token: "t".repeat(43) }; } else { s = 403; o = { erro: "x" }; } } else if (d.op === "sair") sessoes--; else o = { sessoes };
  r.writeHead(s, { "content-type": "application/json" }); r.end(JSON.stringify(o)); }); }).listen(PORTA + 1);
const portaria = (await import("../../netlify/edge-functions/portaria.js")).default, entrada = (await import("../../netlify/functions/entrada.mjs")).default;
const TIPO = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".webmanifest": "application/manifest+json" };
http.createServer(async (q, r) => {
  const partes = []; for await (const p of q) partes.push(p);
  const url = new URL(q.url, `http://localhost:${PORTA}`), req = new Request(url, { method: q.method, headers: q.headers, body: partes.length ? Buffer.concat(partes) : undefined });
  const cookies = { get: (n) => (q.headers.cookie ?? "").split(/; */).find((c) => c.startsWith(n + "="))?.slice(n.length + 1) };
  let res;
  if (url.pathname === "/entrada/api") res = await entrada(req, {});
  else if (!/^\/(pracinha|entrada)(\/|$)/.test(url.pathname)) res = await portaria(req, { cookies });
  if (!res) { let f = join(RAIZ, decodeURIComponent(url.pathname)); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, "index.html");
    res = existsSync(f) ? new Response(readFileSync(f), { headers: { "content-type": TIPO[extname(f)] ?? "application/octet-stream" } }) : new Response("nao achei", { status: 404 }); }
  r.writeHead(res.status, Object.fromEntries(res.headers)); r.end(Buffer.from(await res.arrayBuffer()));
}).listen(PORTA, () => console.log("http://localhost:" + PORTA));
