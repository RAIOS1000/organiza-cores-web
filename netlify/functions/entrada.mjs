// GET: diz se a senha está ligada. POST {op:"entrar"|"definir"|"desligar"}.
// Quem manda na senha é o responsável da Pracinha: a senha dele é conferida lá, e nada dela fica guardado aqui.
import { getStore } from "@netlify/blobs";
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { COOKIE, DIAS, fazPasse } from "../comum/passe.js";

const PRACINHA = process.env.PRACINHA_API || "https://pracinha-vitrine.netlify.app/pracinha/api";
class Erro extends Error { constructor(m, status = 400) { super(m); this.status = status; } }
const cofre = () => getStore({ name: "entrada", consistency: "strong" });
const cifra = (s, sal) => scryptSync(s, sal, 32);
const limpa = (v) => { if (typeof v !== "string" || v.length > 200) throw new Erro("Pedido inválido."); return v.normalize("NFC").trim(); };
const json = (o, status = 200, extra = {}) => Response.json(o, { status, headers: { "cache-control": "no-store", ...extra } });
const cookie = async (c) => ({ "set-cookie": `${COOKIE}=${await fazPasse(c.chave)}; Path=/; Max-Age=${DIAS * 86400}; HttpOnly; Secure; SameSite=Lax` });

async function responsavel(senha) {
  const pede = async (corpo, token) => fetch(PRACINHA, { method: "POST", signal: AbortSignal.timeout(8000), body: JSON.stringify(corpo),
    headers: { "content-type": "application/json", ...(token ? { authorization: "Bearer " + token } : {}) } });
  let r, d;
  try { r = await pede({ op: "porta", resp: true, senha }); d = await r.json(); } catch { throw new Erro("A Pracinha não respondeu. Tente de novo em um minuto.", 502); }
  if (r.status === 403) throw new Erro("Essa não é a senha do responsável da Pracinha.", 403);
  if (r.status === 429) throw new Erro("Muitas tentativas. Espere 15 minutos e tente de novo.", 429);
  if (!r.ok || !(d.token || d.ok === true)) throw new Erro("A Pracinha não respondeu. Tente de novo em um minuto.", 502);
  if (d.token) await pede({ op: "sair" }, d.token).catch(() => {}); // fecha a sessão que a conferência abriu
}

const ops = {
  async entrar(d) {
    const c = await cofre().get("config", { type: "json" });
    if (!c?.ligada) return json({ ok: true });
    if (!timingSafeEqual(cifra(limpa(d.senha), c.sal), Buffer.from(c.senha, "hex"))) throw new Erro("Senha errada. Confira e tente de novo.", 403);
    return json({ ok: true }, 200, await cookie(c));
  },
  async definir(d) {
    const nova = limpa(d.nova), resp = limpa(d.resp);
    if (nova.length < 6) throw new Erro("Use pelo menos 6 letras ou números.");
    if (nova === resp) throw new Erro("A senha da Vitrine precisa ser diferente da sua senha de responsável.");
    await responsavel(resp);
    const sal = randomBytes(16).toString("hex"), c = { ligada: true, sal, senha: cifra(nova, sal).toString("hex"), chave: randomBytes(32).toString("hex") };
    await cofre().setJSON("config", c);
    return json({ ok: true, ligada: true }, 200, await cookie(c));
  },
  async desligar(d) {
    await responsavel(limpa(d.resp));
    await cofre().setJSON("config", { ligada: false });
    return json({ ok: true, ligada: false });
  },
};

export default async (req) => {
  try {
    if (req.method === "GET") return json({ ligada: !!(await cofre().get("config", { type: "json" }))?.ligada });
    if (req.method !== "POST" || !/^application\/json/.test(req.headers.get("content-type") ?? "")) throw new Erro("Pedido inválido.", 405);
    let d; try { d = await req.json(); } catch { throw new Erro("Pedido inválido."); }
    if (!d || !Object.hasOwn(ops, d.op)) throw new Erro("Pedido inválido.");
    return await ops[d.op](d);
  } catch (e) {
    if (e instanceof Erro) return json({ erro: e.message }, e.status);
    console.error(e); return json({ erro: "Algo deu errado aqui. Tente de novo." }, 500);
  }
};
export const config = { path: "/entrada/api", rateLimit: { windowLimit: 20, windowSize: 60, aggregateBy: ["ip", "domain"] } };
