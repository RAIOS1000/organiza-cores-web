async function manda(d) {
  let r;
  try { r = await fetch("/entrada/api", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(d) }); }
  catch { throw Error("Sem internet. Confira a conexão e tente de novo."); }
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Error(j.erro || (r.status === 429 ? "Muitas tentativas. Espere um minuto e tente de novo." : "Algo deu errado. Tente de novo."));
  return j;
}
