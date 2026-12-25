// O passe é o cookie de quem acertou a senha: "validade.assinatura". A chave muda a cada troca de senha, e os passes antigos deixam de valer.
export const COOKIE = "vitrine_passe", DIAS = 365;
const enc = new TextEncoder();
const chave = (k) => crypto.subtle.importKey("raw", enc.encode(k), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
export async function fazPasse(k) {
  const ate = String(Date.now() + DIAS * 864e5);
  return ate + "." + hex(await crypto.subtle.sign("HMAC", await chave(k), enc.encode(ate)));
}
export async function passeVale(passe, k) {
  const m = /^(\d{13})\.([0-9a-f]{64})$/.exec(passe ?? "");
  if (!m || +m[1] < Date.now()) return false;
  return crypto.subtle.verify("HMAC", await chave(k), Uint8Array.from(m[2].match(/../g), (h) => parseInt(h, 16)), enc.encode(m[1]));
}
