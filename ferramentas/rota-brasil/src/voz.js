// Lê em voz alta com a voz em português do próprio aparelho (nada é baixado nem enviado).
import * as som from './som.js';
const S = window.speechSynthesis; let vez = 0, guarda = []; export let ligada = false; // guarda: sem isto o Safari descarta a fala no meio
const BOAS = /natural|premium|enhanced|aprimorad|francisca|luciana|google/i;
if (S) { S.getVoices(); try { S.addEventListener('voiceschanged', () => S.getVoices()); } catch (e) {} }
const daqui = (v) => /^pt/i.test(v.lang), nota = (v) => (/^pt[-_]br/i.test(v.lang) ? 4 : 0) + (BOAS.test(v.name) ? 2 : 0) + (v.default ? 1 : 0);
export const tem = () => !!S && !!window.SpeechSynthesisUtterance;
export function cala() { vez++; guarda = []; if (S && (S.speaking || S.pending)) S.cancel(); som.abaixa(false); }
export function desliga() { ligada = false; cala(); }
export function fala(frases, marca = () => {}, falhou = () => {}) { // marca(i) avisa a frase da vez; -1 no fim
  cala(); if (!tem()) return falhou(); ligada = true; const eu = vez, vs = S.getVoices(), v = vs.filter(daqui).sort((a, b) => nota(b) - nota(a))[0]; if (vs.length && !v) { ligada = false; return falhou(); }
  let comecou = false; som.abaixa(true); const erro = () => { if (eu !== vez) return; desliga(); marca(-1); falhou(); };
  guarda = frases.map((t, i) => { const u = new SpeechSynthesisUtterance(t); u.lang = v ? v.lang.replace('_', '-') : 'pt-BR'; if (v) u.voice = v; u.rate = .95; u.onstart = () => { if (eu === vez) { comecou = true; marca(i); } }; u.onerror = (e) => { if (!/cancel|interrupt/.test(e.error || '')) erro(); }; if (i === frases.length - 1) u.onend = () => { if (eu === vez) { marca(-1); som.abaixa(false); } }; return u; });
  for (const u of guarda) S.speak(u); setTimeout(() => { if (eu === vez && !comecou) erro(); }, 4000);
}
export function diz(texto, { tom = 1, ritmo = 1 }, fim, falhou) { // uma frase, com o jeito de falar de cada personagem
  cala(); if (!tem()) return falhou(); const eu = vez, vs = S.getVoices(), v = vs.filter(daqui).sort((a, b) => nota(b) - nota(a))[0]; if (vs.length && !v) return falhou(); som.abaixa(true); let foi = false, ok = false; const erro = () => { if (eu !== vez || ok) return; ok = true; som.abaixa(false); S.cancel(); falhou(); };
  const u = new SpeechSynthesisUtterance(texto); u.lang = v ? v.lang.replace('_', '-') : 'pt-BR'; if (v) u.voice = v; u.pitch = tom; u.rate = ritmo; u.onstart = () => { foi = true; }; u.onend = () => { if (eu === vez && !ok) { ok = true; som.abaixa(false); fim(); } }; u.onerror = (e) => { if (!/cancel|interrupt/.test(e.error || '')) erro(); }; guarda = [u]; S.speak(u); setTimeout(() => { if (!foi) erro(); }, 2500);
}
document.addEventListener('visibilitychange', () => { if (document.hidden) cala(); });
