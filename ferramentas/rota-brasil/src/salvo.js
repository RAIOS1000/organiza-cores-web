// Progresso guardado no navegador.
const CH = 'rota-brasil-v1';
const NOVO = { moedas: 0, fases: {}, figurinhas: [], vistas: [], carros: ['cerradinho'], cores: ['terra', 'ipe'], carro: 'cerradinho', cor: 'terra', tutorial: 0, festa: 0, itens: [], pecas: {}, montagem: {}, dicaNitro: 0, ouro: 0, saber: {}, viuOuro: 0, revisao: '', fase: '', perg: {}, postais: [], viuNiveis: 0, minha: {}, prata: [], enfeite: {}, op: { som: true, musica: true, nivel: 'normal', gira: true, auto: false, tremor: true, vibra: true } };
export let SV = carrega();
function carrega() { let d = {}; try { d = JSON.parse(localStorage.getItem(CH)) || {}; } catch (e) {} if (typeof d !== 'object' || Array.isArray(d)) d = {}; const n = JSON.parse(JSON.stringify(NOVO)); for (const k in n) if (d[k] !== undefined && typeof d[k] === typeof n[k] && Array.isArray(d[k]) === Array.isArray(n[k]) && d[k] !== null) n[k] = k === 'op' ? { ...n.op, ...d.op } : d[k]; if (!(n.moedas >= 0)) n.moedas = 0; if (!(n.ouro >= 0)) n.ouro = 0; if (!['passeio', 'facil', 'normal', 'dificil'].includes(n.op.nivel)) n.op.nivel = 'normal'; if (!n.cores.includes(n.cor)) n.cor = 'terra'; return n; }
export function salva() { try { localStorage.setItem(CH, JSON.stringify(SV)); } catch (e) {} }
export function apaga() { try { localStorage.removeItem(CH); } catch (e) {} SV = carrega(); }
