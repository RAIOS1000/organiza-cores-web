// Portaria da Vitrine: sem o passe, nenhum jogo sai do servidor. Ver "Senha de entrada" no README.
import { getStore } from "@netlify/blobs";
import { COOKIE, passeVale } from "../comum/passe.js";
import { pagina } from "../comum/pagina.js";

// Ficam abertos: privacidade, ícones e manifesto (instalar na tela de início e o aviso de mudança do endereço antigo) e o que a tela da senha usa.
const LIVRE = /^\/(?:[\w-]+\/(?:manifest\.webmanifest|privacidade(?:\.html)?|icon-\d+(?:-maskable)?\.png)|fonts\/gabarito\.woff2|img\/(?:robo|moni|fruta)\.webp|robots\.txt|favicon\.ico)$/;

let guardado, lido = 0, lendo;
function regra(jaJa) {
  if (!jaJa && lido && Date.now() - lido < 20000) return guardado;
  return (lendo ??= getStore({ name: "entrada", consistency: "strong" }).get("config", { type: "json" })
    .then((c) => { guardado = c; lido = Date.now(); return c; })
    .finally(() => { lendo = undefined; }));
}

export default async (req, context) => {
  if (LIVRE.test(new URL(req.url).pathname)) return;
  const passe = context.cookies.get(COOKIE);
  let c;
  try {
    c = await regra();
    // Antes de barrar um passe, confere se a senha não acabou de mudar.
    if (c?.ligada && passe && !(await passeVale(passe, c.chave))) c = await regra(true);
  } catch (e) {
    console.error(e);
    if (!lido) return resposta(pagina(true), 503);
    c = guardado; // banco fora do ar: vale a última regra conhecida
  }
  if (!c?.ligada || (await passeVale(passe, c.chave))) return;
  return resposta(pagina(false), 401);
};

// 401 de propósito: os jogos instalados só guardam respostas "ok", então a tela da senha nunca toma o lugar de um jogo.
const resposta = (html, status) => new Response(html, { status, headers: {
  "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex", "x-content-type-options": "nosniff",
  "x-frame-options": "DENY", "referrer-policy": "same-origin" } });

export const config = { path: "/*", excludedPath: ["/pracinha", "/pracinha/*", "/entrada", "/entrada/*"] };
