// Progresso guardado no navegador, com uma segunda cópia em outro lugar do aparelho.
import { guardaCopia, esqueceCopias } from './copia.js';
const CH = 'rota-brasil-v1';
const NOVO = { moedas: 0, fases: {}, figurinhas: [], vistas: [], carros: ['cerradinho'], cores: ['terra', 'ipe'], carro: 'cerradinho', cor: 'terra', tutorial: 0, festa: 0, itens: [], pecas: {}, montagem: {}, dicaNitro: 0, ouro: 0, saber: {}, viuOuro: 0, revisao: '', fase: '', perg: {}, postais: [], viuNiveis: 0, minha: {}, prata: [], enfeite: {}, piloto: {}, radio: 'cidade', onde: '', mares: {}, feitos: {}, missoes: {}, medalhas: [], lancha: 'original', copia: 0, op: { som: true, musica: true, nivel: 'normal', hora: 'dia', gira: true, auto: false, tremor: true, vibra: true } };
export let perdido = false; // verdadeiro quando não havia nada guardado, ou quando o que havia estava estragado
const obj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
export let SV = carrega(le());
function le() { try { const t = localStorage.getItem(CH), d = t && JSON.parse(t); if (obj(d)) return d; } catch (e) {} perdido = true; return {}; }
function carrega(d) {
  const n = JSON.parse(JSON.stringify(NOVO)); for (const k in n) if (d[k] !== undefined && typeof d[k] === typeof n[k] && Array.isArray(d[k]) === Array.isArray(n[k]) && d[k] !== null) n[k] = k === 'op' ? { ...n.op, ...d.op } : d[k];
  if (!(n.moedas >= 0)) n.moedas = 0; if (!(n.ouro >= 0)) n.ouro = 0; if (!['passeio', 'facil', 'normal', 'dificil'].includes(n.op.nivel)) n.op.nivel = 'normal'; if (!['dia', 'tarde', 'noite'].includes(n.op.hora)) n.op.hora = 'dia'; if (!n.cores.includes(n.cor)) n.cor = 'terra';
  for (const k in n.fases) { const f = n.fases[k]; if (!obj(f) || !Array.isArray(f.estrelas)) delete n.fases[k]; } return n;
}
export const comecou = (d = SV) => !!(d.moedas || d.ouro || Object.values(d.fases || {}).some((f) => f?.vezes));
export function salva() { const t = JSON.stringify(SV); try { localStorage.setItem(CH, t); } catch (e) {} if (comecou()) guardaCopia(t); }
export function troca(d) { SV = carrega(obj(d) ? d : {}); perdido = false; salva(); }
export function apaga() { try { localStorage.removeItem(CH); } catch (e) {} SV = carrega({}); esqueceCopias(); }
