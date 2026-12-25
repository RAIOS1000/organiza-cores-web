import { existsSync, readFileSync } from "node:fs";
for (const f of ["netlify/edge-functions/portaria.js", "netlify/functions/entrada.mjs", "netlify/comum/pagina.js", "site/entrada/index.html", "site/index.html"])
  if (!existsSync(f)) { console.error("Falta " + f + ": sem isso a Vitrine ficaria sem a senha de entrada."); process.exit(1); }
if (!/^\/pracinha\/\*/m.test(readFileSync("site/_redirects", "utf8"))) { console.error("Falta a linha da Pracinha em site/_redirects."); process.exit(1); }
console.log("Vitrine conferida.");
