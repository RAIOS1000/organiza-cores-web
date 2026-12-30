// Cópias de segurança: uma automática, em outra memória do aparelho, e uma em arquivo, que a pessoa guarda onde quiser. Nada sai do aparelho sozinho.
let banco; const abre = () => banco ||= new Promise((ok, nao) => { const p = indexedDB.open('atlas-gt', 1); p.onupgradeneeded = () => p.result.createObjectStore('copias'); p.onsuccess = () => ok(p.result); p.onerror = p.onblocked = () => nao(p.error); });
const faz = async (modo, f) => { try { const b = await abre(); return await new Promise((ok, nao) => { const t = b.transaction('copias', modo), r = f(t.objectStore('copias')); t.oncomplete = () => ok(r?.result); t.onerror = t.onabort = () => nao(t.error); }); } catch (e) { return undefined; } };
const dia = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
let espera = 0, ultimo = '', feitoHoje = '', vez = 0;
async function grava() {
  clearTimeout(espera); espera = 0; const t = ultimo, v = vez; if (!t) return; ultimo = ''; const k = 'dia:' + dia(); await faz('readwrite', (s) => { if (v === vez) return s.put({ t: Date.now(), d: t }, 'agora'); });
  if (feitoHoje === k || v !== vez) return; feitoHoje = k; const ks = await faz('readonly', (s) => s.getAllKeys()) || []; if (ks.includes(k)) return;
  await faz('readwrite', (s) => { if (v !== vez) return; const dias = ks.filter((q) => String(q).startsWith('dia:')).sort(); for (const q of dias.slice(0, Math.max(0, dias.length - 2))) s.delete(q); return s.put({ t: Date.now(), d: t }, k); }); // ficam os três últimos dias de jogo
}
export function guardaCopia(t) { ultimo = t; espera ||= setTimeout(grava, 2500); }
export async function esqueceCopias() { vez++; ultimo = ''; feitoHoje = ''; clearTimeout(espera); espera = 0; await faz('readwrite', (s) => s.clear()); }
addEventListener('pagehide', grava); document.addEventListener('visibilitychange', () => document.hidden && grava());
export const guardaAntes = (t) => faz('readwrite', (s) => s.put({ t: Date.now(), d: t }, 'antes')), leAntes = () => faz('readonly', (s) => s.get('antes')), esqueceAntes = () => faz('readwrite', (s) => s.delete('antes'));
export async function resgata() { // a cópia mais nova que ainda abre
  const ks = await faz('readonly', (s) => s.getAllKeys()) || [], ordem = [...(ks.includes('agora') ? ['agora'] : []), ...ks.filter((q) => String(q).startsWith('dia:')).sort().reverse()];
  for (const k of ordem) { const c = await faz('readonly', (s) => s.get(k)); try { const d = limpa(JSON.parse(c.d)); if (d) return d; } catch (e) {} } return null;
}
export const pedeGuarda = () => { try { navigator.storage?.persist?.().catch(() => {}); } catch (e) {} }; // pede ao navegador para não jogar fora

// ---- arquivo ----
const MARCA = 'ATLASGT1', soma = (t) => { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
export function empacota(sv) {
  const b = new TextEncoder().encode(JSON.stringify(sv)); let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192)); const c = btoa(s);
  return `Progresso do Atlas GT, guardado em ${new Date().toLocaleDateString('pt-BR')}.\nPara usar: abra o Atlas GT, toque em Ajustes, Guardar meu progresso, Trazer de um arquivo.\nNão mude o texto abaixo.\n\n${MARCA}.${soma(c)}.${c}\n`;
}
// só aceita texto, número e lista simples: um arquivo mexido não consegue pôr nada estranho no jogo
function limpa(v, n = 0) {
  if (n > 6) return null; if (typeof v === 'string') return v.slice(0, 80).replace(/[<>&"'`\\]/g, ''); if (typeof v === 'number') return Number.isFinite(v) ? Math.max(-1e9, Math.min(1e9, v)) : 0; if (typeof v === 'boolean') return v; if (Array.isArray(v)) return v.slice(0, 5000).map((q) => limpa(q, n + 1)); if (!v || typeof v !== 'object') return null;
  const o = {}; for (const k of Object.keys(v).slice(0, 2000)) if (/^[\p{L}\p{N}_:. -]{1,60}$/u.test(k) && !['__proto__', 'constructor', 'prototype'].includes(k)) o[k] = limpa(v[k], n + 1); return o;
}
export function desempacota(t) { // devolve o progresso, ou null se o arquivo não serve
  const m = new RegExp(`${MARCA}\\.([a-z0-9]+)\\.([A-Za-z0-9+/=\\s]+)`).exec(t || ''); if (!m) return null; const c = m[2].replace(/\s/g, ''); if (soma(c) !== m[1]) return null;
  try { const d = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(c), (q) => q.charCodeAt(0)))); return d && typeof d === 'object' && !Array.isArray(d) && d.fases && d.carros ? limpa(d) : null; } catch (e) { return null; }
}
export async function mandaArquivo(sv) { // abre as opções do aparelho: salvar em Arquivos, mandar para si mesmo
  const nome = `atlas-gt-progresso-${dia()}.txt`, f = new File([empacota(sv)], nome, { type: 'text/plain' });
  try { if (navigator.maxTouchPoints > 0 && navigator.canShare?.({ files: [f] })) { await navigator.share({ files: [f], title: 'Progresso do Atlas GT' }); return true; } } catch (e) { if (e.name === 'AbortError') return false; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 8000); return true;
}
export const escolheArquivo = () => new Promise((ok) => { const i = document.createElement('input'); i.type = 'file'; i.id = 'arquivoSalvo'; i.hidden = true; i.onchange = async () => { const f = i.files[0]; i.remove(); if (!f) return ok(undefined); if (f.size > 2e6) return ok(null); try { ok(desempacota(await f.text())); } catch (e) { ok(null); } }; document.querySelector('#arquivoSalvo')?.remove(); document.body.append(i); i.click(); });
