// Desafio extra de cada corrida: muda a cada vez que a cidade é corrida e paga moedas de prata.
import { SV } from './salvo.js';
const D = {
  facil: { paga: 30, l: [['Pegue 20 itens na pista', (r) => r.estat.itens >= 20], ['Use o nitro uma vez', (r) => r.estat.nitros >= 1], ['Ache o tesouro escondido', (r) => r.tesouro], ['Encha o turbo derrapando por 5 segundos', (r) => r.estat.derrapa >= 5]] },
  normal: { paga: 50, l: [['Pegue 40 itens na pista', (r) => r.estat.itens >= 40], ['Suba ao pódio sem passar mais de 3 segundos na grama', (r) => r.pos <= 3 && r.estat.grama <= 3], ['Derrape por 12 segundos no total', (r) => r.estat.derrapa >= 12], ['Suba ao pódio e leve o tesouro', (r) => r.pos <= 3 && r.tesouro], ['Derrube 4 caixas e suba ao pódio', (r) => r.pos <= 3 && r.estat.caixas >= 4]] },
  dificil: { paga: 100, l: [['Vença a corrida', (r) => r.pos === 1], ['Suba ao pódio sem passar mais de 1 segundo na grama', (r) => r.pos <= 3 && r.estat.grama <= 1], ['Vença e leve o tesouro', (r) => r.pos === 1 && r.tesouro], ['Suba ao pódio com 45 itens', (r) => r.pos <= 3 && r.estat.itens >= 45], ['Suba ao pódio usando todo o seu nitro', (r) => r.pos <= 3 && r.estat.nitros >= 1 && r.semNitro]] },
};
export function desafio(id, nivel = SV.op.nivel) { const d = D[nivel]; if (!d) return null; const [t, ok] = d.l[(SV.fases[id]?.vezes || 0) % d.l.length]; return { t, ok, paga: d.paga }; }
