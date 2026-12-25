// AS FASES SÃO DADOS. Para corrigir um texto ou acrescentar uma cidade, mexa só neste arquivo.
// Coordenadas da pista em metros do jogo: x cresce para leste, z cresce para o sul.
// "marcos" usa os desenhos de mundo.js; "figurinhas" usa os desenhos de figuras.js.

import centroOeste from './cidades/centro-oeste.js';
import norte from './cidades/norte.js';
import nordeste from './cidades/nordeste.js';
import sudeste from './cidades/sudeste.js';
import sul from './cidades/sul.js';
import final from './cidades/final.js';
import argentina from './cidades/argentina.js';
import uruguai from './cidades/uruguai.js';
import chile from './cidades/chile.js';
import paraguai from './cidades/paraguai.js';
import bolivia from './cidades/bolivia.js';
import peru from './cidades/peru.js';
import equador from './cidades/equador.js';
import colombia from './cidades/colombia.js';
import venezuela from './cidades/venezuela.js';
import guianas from './cidades/guianas.js';
import portugal from './cidades/portugal.js';
import espanha from './cidades/espanha.js';
import franca from './cidades/franca.js';
import italia from './cidades/italia.js';
import inglaterra from './cidades/inglaterra.js';
import holanda from './cidades/holanda.js';
import alemanha from './cidades/alemanha.js';
import grecia from './cidades/grecia.js';
import turquia from './cidades/turquia.js';
import nordicos from './cidades/nordicos.js';
import mexico from './cidades/mexico.js';
import eua from './cidades/eua.js';
import canada from './cidades/canada.js';
import cubapanama from './cidades/cubapanama.js';

const CORES = { ceu: 0xdcebf0, ceuAlto: 0x2f8fdc, chao: 0xcdb765, chao2: 0x9db154, mato: 0x86b545, terra: 0xb4532f, calcada: 0xe9d6b0, asfalto: 0x4b4c52, zebraA: 0xfff4dc, zebraB: 0xd2452e, sol: 0xfff0cf, sombra: 0xb8a58a };
export const REGIOES = { // cores próprias de cada região; a cidade ainda pode trocar as dela
  centroOeste: {
    nome: 'Centro-Oeste', musica: 'viola', ufs: ['GO', 'MT', 'MS', 'DF'], cidades: ['goiania', 'campo-grande', 'cuiaba'],
    cores: { ceu: 0xdcebf0, ceuAlto: 0x2f8fdc, chao: 0xcdb765, chao2: 0x9db154, mato: 0x86b545, terra: 0xb4532f, calcada: 0xe9d6b0, asfalto: 0x4b4c52, zebraA: 0xfff4dc, zebraB: 0xd2452e, sol: 0xfff0cf, sombra: 0xb8a58a },
  },
  norte: { nome: 'Norte', musica: 'carimbo', ufs: ['TO', 'PA', 'AP', 'AM', 'RR', 'RO', 'AC'], cidades: ['palmas', 'belem', 'macapa', 'manaus', 'boa-vista', 'porto-velho', 'rio-branco'], cores: { ...CORES, ceu: 0xd4ece6, ceuAlto: 0x3a9ccf, chao: 0x7fae4a, chao2: 0x5f9a44, mato: 0x4f9640, terra: 0x9c5233, sombra: 0x8fae8a, zebraB: 0x1f8a5a, agua: 0x6a7a4c, raso: 0xa79a68, areia: 0xdcc594 } },
  nordeste: { nome: 'Nordeste', musica: 'forro', ufs: ['MA', 'PI', 'CE', 'RN', 'PB', 'PE', 'AL', 'SE', 'BA'], cidades: ['sao-luis', 'teresina', 'fortaleza', 'natal', 'joao-pessoa', 'recife', 'maceio', 'aracaju', 'salvador'], cores: { ...CORES, ceu: 0xd6f0f4, ceuAlto: 0x1f8ed8, chao: 0xe6cf96, chao2: 0xb9b866, mato: 0x7fb04c, terra: 0xc9803f, calcada: 0xf0dfb8, sombra: 0xcbb896, zebraB: 0x1f7fc0, agua: 0x1787b8, raso: 0x7fe0cf, areia: 0xf6e4b8 } },
  sudeste: { nome: 'Sudeste', musica: 'samba', ufs: ['ES', 'MG', 'RJ', 'SP'], cidades: ['vitoria', 'belo-horizonte', 'rio-de-janeiro', 'sao-paulo'], cores: { ...CORES, ceu: 0xdbe9f2, ceuAlto: 0x3a86cf, chao: 0x9fb45c, chao2: 0x7fa64e, mato: 0x5f9a44, terra: 0xa8603c, calcada: 0xdcd6c8, sombra: 0xa9b0a4, zebraB: 0xd2452e, agua: 0x1f6f96, raso: 0x6fc4c4, areia: 0xeeddb0 } },
  sul: { nome: 'Sul', musica: 'vanera', ufs: ['PR', 'SC', 'RS'], cidades: ['curitiba', 'florianopolis', 'porto-alegre'], cores: { ...CORES, ceu: 0xdfe8ee, ceuAlto: 0x4a8fc4, chao: 0x8fb45a, chao2: 0x6fa050, mato: 0x4f8f48, terra: 0x9c5a3c, calcada: 0xd8d4cc, sombra: 0x9fb0b0, zebraB: 0x2f6f4e, agua: 0x2a6f94, raso: 0x7ac0c0, areia: 0xe6dab8 } },
  final: { nome: 'Final', musica: 'final', ufs: ['DF', 'GO'], cidades: ['brasilia'], cores: { ...CORES } },
  // América do Sul: cada país é uma viagem à parte. A primeira cidade já começa aberta.
  argentina: { nome: 'Argentina', art: 'a', pais: 'ARG', bandeira: '<svg viewBox="0 0 30 20"><path fill="#74acdf" d="M0 0h30v20H0z"/><path fill="#fff" d="M0 6.7h30v6.6H0z"/><circle cx="15" cy="10" r="2.6" fill="#f6b40e"/></svg>', musica: 'tango', musicaMenu: 'zamba', ufs: ['ARG'], cidades: ['buenos-aires', 'puerto-iguazu', 'mendoza', 'bariloche', 'ushuaia'], cores: { ...CORES, ceu: 0xdbe8f2, ceuAlto: 0x3f88cc, chao: 0xb5b866, chao2: 0x86a650, mato: 0x6f9e48, terra: 0xa06a48, calcada: 0xdcd6ca, sombra: 0xa9b0b0, zebraA: 0xffffff, zebraB: 0x5b9fd8, agua: 0x2a6f94, raso: 0x7ac0c8, areia: 0xe6dab8 } },
  uruguai: { nome: 'Uruguai', art: 'o', pais: 'URY', bandeira: '<svg viewBox="0 0 30 20"><path fill="#fff" d="M0 0h30v20H0z"/><path fill="#3f7fd0" d="M0 2.2h30v2.2H0z"/><path fill="#3f7fd0" d="M0 6.7h30v2.2H0z"/><path fill="#3f7fd0" d="M0 11.1h30v2.2H0z"/><path fill="#3f7fd0" d="M0 15.5h30v2.2H0z"/><path fill="#fff" d="M0 0h11.2v11.1H0z"/><path stroke="#f6b40e" stroke-width=".9" d="M5.6 5.6L9.9 5.6"/><path stroke="#f6b40e" stroke-width=".9" d="M5.6 5.6L8.6 8.6"/><path stroke="#f6b40e" stroke-width=".9" d="M5.6 5.6L5.6 9.9"/><path stroke="#f6b40e" stroke-width=".9" d="M5.6 5.6L2.6 8.6"/><path stroke="#f6b40e" stroke-width=".9" d="M5.6 5.6L1.3 5.6"/><path stroke="#f6b40e" stroke-width=".9" d="M5.6 5.6L2.6 2.6"/><path stroke="#f6b40e" stroke-width=".9" d="M5.6 5.6L5.6 1.3"/><path stroke="#f6b40e" stroke-width=".9" d="M5.6 5.6L8.6 2.6"/><circle cx="5.6" cy="5.6" r="2.4" fill="#f6b40e"/></svg>', musica: 'candombe', musicaMenu: 'milonga', ufs: ['URY'], cidades: ['montevideo', 'colonia', 'punta-del-este'], cores: { ...CORES, ceu: 0xdcecf4, ceuAlto: 0x3a8ace, chao: 0x9fb868, chao2: 0x80a552, mato: 0x6f9e48, terra: 0xa8764c, calcada: 0xdad4c6, sombra: 0xa9b4b4, zebraA: 0xffffff, zebraB: 0x3f7fd0, agua: 0x3a7a94, raso: 0x9cc8c0, areia: 0xe8d8ac } },
  chile: { nome: 'Chile', art: 'o', pais: 'CHL', bandeira: '<svg viewBox="0 0 30 20"><path fill="#fff" d="M0 0h30v10H0z"/><path fill="#d52b1e" d="M0 10h30v10H0z"/><path fill="#1f4fa8" d="M0 0h10v10H0z"/><path fill="#fff" d="M5 1.9l.75 2.2 2.3.05-1.85 1.4.67 2.2L5 6.45 3.13 7.75l.67-2.2-1.85-1.4 2.3-.05z"/></svg>', musica: 'cuecaChilena', musicaMenu: 'valsPorto', ufs: ['CHL'], cidades: ['santiago', 'valparaiso', 'atacama', 'puerto-natales', 'ilha-de-pascoa'], cores: { ...CORES, ceu: 0xe0eaf0, ceuAlto: 0x3f88c8, chao: 0xacb466, chao2: 0x88a050, mato: 0x76984a, terra: 0xa87850, calcada: 0xdcd4c6, sombra: 0xa9b0b0, zebraA: 0xffffff, zebraB: 0xd52b1e, agua: 0x2a6f94, raso: 0x7ac0c8, areia: 0xe6dab8 } },
  paraguai: { nome: 'Paraguai', art: 'o', pais: 'PRY', bandeira: '<svg viewBox="0 0 30 20"><path fill="#d52b1e" d="M0 0h30v6.7H0z"/><path fill="#fff" d="M0 6.7h30v6.6H0z"/><path fill="#1f4fa8" d="M0 13.3h30V20H0z"/><circle cx="15" cy="10" r="2.6" fill="none" stroke="#2f8a4a" stroke-width=".7"/><path fill="#f0c030" d="M15 8.3l.4 1.15 1.2.02-.96.73.35 1.15L15 10.7l-.99.65.35-1.15-.96-.73 1.2-.02z"/></svg>', musica: 'polcaParaguaia', musicaMenu: 'guaraniaLua', ufs: ['PRY'], cidades: ['assuncao', 'encarnacion'], cores: { ...CORES, ceu: 0xe6eee8, ceuAlto: 0x4a9ad0, chao: 0x9fc05a, chao2: 0x7cab48, mato: 0x639a40, terra: 0xb8603a, calcada: 0xe2d6c0, sombra: 0xa8aca4, zebraA: 0xffffff, zebraB: 0xd52b1e, agua: 0x5f7f78, raso: 0xa8bc9c, areia: 0xe8d6a8 } },
  bolivia: { nome: 'Bolívia', art: 'a', pais: 'BOL', bandeira: '<svg viewBox="0 0 30 20"><path fill="#d52b1e" d="M0 0h30v6.7H0z"/><path fill="#f9e300" d="M0 6.7h30v6.6H0z"/><path fill="#007a3d" d="M0 13.3h30V20H0z"/></svg>', musica: 'huayno', musicaMenu: 'yaravi', ufs: ['BOL'], cidades: ['la-paz', 'uyuni', 'copacabana'], cores: { ...CORES, ceu: 0xe0ecf4, ceuAlto: 0x2a7ed0, chao: 0xb8a868, chao2: 0x9c9456, mato: 0x8a9a50, terra: 0xa87850, calcada: 0xd8ccb8, sombra: 0xa8a8a8, zebraA: 0xffffff, zebraB: 0xd52b1e, agua: 0x2a6f9c, raso: 0x7ac0d0, areia: 0xe6dab8 } },
  peru: { nome: 'Peru', art: 'o', pais: 'PER', bandeira: '<svg viewBox="0 0 30 20"><path fill="#d91023" d="M0 0h30v20H0z"/><path fill="#fff" d="M10 0h10v20H10z"/></svg>', musica: 'festejo', musicaMenu: 'valsLima', ufs: ['PER'], cidades: ['lima', 'cusco', 'machu-picchu', 'nazca'], cores: { ...CORES, ceu: 0xe4ecf0, ceuAlto: 0x3a88cc, chao: 0xb4aa60, chao2: 0x8fa056, mato: 0x7a9a4c, terra: 0xb07850, calcada: 0xdcd0ba, sombra: 0xacaaa4, zebraA: 0xffffff, zebraB: 0xd91023, agua: 0x2a7a94, raso: 0x7cc0c4, areia: 0xe6d4b0 } },
  equador: { nome: 'Equador', art: 'o', pais: 'ECU', bandeira: '<svg viewBox="0 0 30 20"><path fill="#ffdd00" d="M0 0h30v20H0z"/><path fill="#034ea2" d="M0 10h30v10H0z"/><path fill="#ed1c24" d="M0 15h30v5H0z"/><ellipse cx="15" cy="10.4" rx="2.9" ry="3.7" fill="#7fc0e8" stroke="#8a5a1a" stroke-width=".7"/><path fill="#5f8a4a" d="M12.6 11.6 15 8.6l2.4 3a2.9 3.7 0 0 1-4.8 0z"/><path fill="none" stroke="#5a3a1a" stroke-width="1" d="M11.2 6.8q2-1.4 3.8-.2 1.8-1.2 3.8.2"/></svg>', musica: 'sanjuanito', musicaMenu: 'pasillo', ufs: ['ECU'], cidades: ['quito', 'banos', 'cuenca', 'galapagos'], cores: { ...CORES, ceu: 0xe2eef2, ceuAlto: 0x3a8ccc, chao: 0x8fb054, chao2: 0x6f9a46, mato: 0x5f9440, terra: 0xa8704a, calcada: 0xd8ccb4, sombra: 0xa8a8a4, zebraA: 0xffffff, zebraB: 0x2f5fc0, agua: 0x1f86a8, raso: 0x6cc8c8, areia: 0xeedcb4 } },
  colombia: { nome: 'Colômbia', art: 'a', pais: 'COL', bandeira: '<svg viewBox="0 0 30 20"><path fill="#fcd116" d="M0 0h30v20H0z"/><path fill="#003893" d="M0 10h30v10H0z"/><path fill="#ce1126" d="M0 15h30v5H0z"/></svg>', musica: 'cumbia', musicaMenu: 'bambuco', ufs: ['COL'], cidades: ['bogota', 'cartagena', 'medellin', 'salento'], cores: { ...CORES, ceu: 0xe2eef2, ceuAlto: 0x3a8ccc, chao: 0x80b054, chao2: 0x609a44, mato: 0x4f9040, terra: 0xa0603c, calcada: 0xd8ccb4, sombra: 0xa8a8a4, zebraA: 0xffffff, zebraB: 0xd91023, agua: 0x1f86a8, raso: 0x6cc8c8, areia: 0xeedcb4 } },
  venezuela: { nome: 'Venezuela', art: 'a', pais: 'VEN', bandeira: '<svg viewBox="0 0 30 20"><path fill="#fc0" d="M0 0h30v7H0z"/><path fill="#00247d" d="M0 6.7h30v7H0z"/><path fill="#cf142b" d="M0 13.3h30V20H0z"/><path fill="#fff" d="M9.4 10.1L9.7 10.8L10.4 10.8L9.8 11.2L10.0 11.9L9.4 11.5L8.8 11.9L9.0 11.2L8.5 10.8L9.2 10.8z"/><path fill="#fff" d="M10.6 8.5L10.8 9.1L11.5 9.2L11.0 9.6L11.1 10.3L10.6 9.9L10.0 10.3L10.2 9.6L9.6 9.2L10.3 9.1z"/><path fill="#fff" d="M12.1 7.3L12.4 8.0L13.1 8.0L12.5 8.4L12.7 9.1L12.1 8.7L11.5 9.1L11.7 8.4L11.2 8.0L11.9 8.0z"/><path fill="#fff" d="M14.0 6.7L14.3 7.3L15.0 7.4L14.4 7.8L14.6 8.5L14.0 8.1L13.4 8.5L13.6 7.8L13.1 7.4L13.8 7.3z"/><path fill="#fff" d="M16.0 6.7L16.2 7.3L16.9 7.4L16.4 7.8L16.6 8.5L16.0 8.1L15.4 8.5L15.6 7.8L15.0 7.4L15.7 7.3z"/><path fill="#fff" d="M17.9 7.3L18.1 8.0L18.8 8.0L18.3 8.4L18.5 9.1L17.9 8.7L17.3 9.1L17.5 8.4L16.9 8.0L17.6 8.0z"/><path fill="#fff" d="M19.4 8.5L19.7 9.1L20.4 9.2L19.8 9.6L20.0 10.3L19.4 9.9L18.9 10.3L19.0 9.6L18.5 9.2L19.2 9.1z"/><path fill="#fff" d="M20.6 10.1L20.8 10.8L21.5 10.8L21.0 11.2L21.2 11.9L20.6 11.5L20.0 11.9L20.2 11.2L19.6 10.8L20.3 10.8z"/></svg>', musica: 'joropo', musicaMenu: 'granSabana', ufs: ['VEN'], cidades: ['caracas', 'canaima'], cores: { ...CORES, ceu: 0xe4eef2, ceuAlto: 0x3a8ccc, chao: 0x80b054, chao2: 0x609a44, mato: 0x4f9040, terra: 0xa8603c, calcada: 0xd8ccb4, sombra: 0xa8a8a4, zebraA: 0xffffff, zebraB: 0xd91023, agua: 0x4a90a0, raso: 0x8cc4b8, areia: 0xe8d4a8 } },
  guianas: { nome: 'Guiana e Suriname', art: 'a', pais: 'GUY', bandeira: '<svg viewBox="0 0 30 20"><path fill="#009e49" d="M0 0h15v20H0z"/><path fill="#fff" d="M0 0l15 10L0 20z"/><path fill="#fcd116" d="M0 1.2L13.6 10 0 18.8z"/><path fill="#000" d="M0 0l7.6 10L0 20z"/><path fill="#ce1126" d="M0 1.6L6.4 10 0 18.4z"/><path fill="#377e3f" d="M15 0h15v20H15z"/><path fill="#fff" d="M15 4h15v12H15z"/><path fill="#b40a2d" d="M15 6h15v8H15z"/><path fill="#ecc81d" d="M22.5 6.8l.8 2.3h2.4l-1.9 1.4.7 2.3-2-1.4-2 1.4.7-2.3-1.9-1.4h2.4z"/></svg>', musica: 'calipso', musicaMenu: 'aguasKai', ufs: ['GUY', 'SUR'], cidades: ['georgetown', 'kaieteur', 'paramaribo'], cores: { ...CORES, ceu: 0xe4eef2, ceuAlto: 0x3a8ccc, chao: 0x80b054, chao2: 0x609a44, mato: 0x4f9040, terra: 0xa8603c, calcada: 0xd8ccb4, sombra: 0xa8a8a4, zebraA: 0xffffff, zebraB: 0xd91023, agua: 0x4a90a0, raso: 0x8cc4b8, areia: 0xe8d4a8 } },
  // Europa
  portugal: { cont: 'europa', nome: 'Portugal', art: '', pais: 'PRT', bandeira: '<svg viewBox="0 0 30 20"><path fill="#da291c" d="M0 0h30v20H0z"/><path fill="#046a38" d="M0 0h12v20H0z"/><circle cx="12" cy="10" r="4.6" fill="#ffe900"/><path fill="#fff" stroke="#da291c" stroke-width="1.2" d="M9.6 7.2h4.8V10.6a2.4 2.4 0 0 1-4.8 0z"/><path fill="#1f3f9a" d="M11.4 8.4h1.2v1.4h-1.2zM11.4 10.5h1.2v1.2h-1.2z"/></svg>', musica: 'fadoLisboa', musicaMenu: 'saoJoaoPorto', ufs: ['PRT'], cidades: ['lisboa', 'porto'], cores: { ...CORES, ceu: 0xe8f2f6, ceuAlto: 0x2f88d8, chao: 0x9ab458, chao2: 0x7aa048, mato: 0x6a9a48, terra: 0xb0683c, calcada: 0xe4d8c4, sombra: 0xaaa49a, zebraA: 0xffffff, zebraB: 0xd91023, agua: 0x2f7fa8, raso: 0x7cc0cc, areia: 0xeedcb4 } },
  espanha: { cont: 'europa', nome: 'Espanha', art: 'a', pais: 'ESP', bandeira: '<svg viewBox="0 0 30 20"><path fill="#aa151b" d="M0 0h30v20H0z"/><path fill="#f1bf00" d="M0 5h30v10H0z"/><path fill="#aa151b" d="M7.4 7.4h4.8v3.6a2.4 2.4 0 0 1-4.8 0z"/><path fill="#fff" d="M9.8 7.9h1.9v1.9H9.8zM7.9 10h1.8v1.8H7.9z"/><path fill="#c8881a" d="M7.4 5.9h4.8v1H7.4z"/></svg>', musica: 'sardana', musicaMenu: 'flamencoGranada', ufs: ['ESP'], cidades: ['barcelona', 'granada'], cores: { ...CORES, ceu: 0xe8f2f6, ceuAlto: 0x2f88d8, chao: 0x9ab458, chao2: 0x7aa048, mato: 0x6a9a48, terra: 0xb0683c, calcada: 0xe4d8c4, sombra: 0xaaa49a, zebraA: 0xffffff, zebraB: 0xd91023, agua: 0x2f7fa8, raso: 0x7cc0cc, areia: 0xeedcb4 } },
  franca: { cont: 'europa', nome: 'França', art: 'a', pais: 'FRA', bandeira: '<svg viewBox="0 0 30 20"><path fill="#1f3f8f" d="M0 0h10v20H0z"/><path fill="#fff" d="M10 0h10v20H10z"/><path fill="#e0263a" d="M20 0h10v20H20z"/></svg>', musica: 'valsaParis', musicaMenu: 'mareNormanda', ufs: ['FRA'], cidades: ['paris', 'mont-saint-michel'], cores: { ...CORES, ceu: 0xeaf0f6, ceuAlto: 0x4a8ed0, chao: 0x90b458, chao2: 0x729c48, mato: 0x5f9a48, terra: 0xb0784c, calcada: 0xe0d6c4, sombra: 0xaaa49a, zebraA: 0xffffff, zebraB: 0x1f4fa8, agua: 0x3f8494, raso: 0x7ab0b0, areia: 0xe4d8b4 } },
  italia: { cont: 'europa', nome: 'Itália', art: 'a', pais: 'ITA', bandeira: '<svg viewBox="0 0 30 20"><path fill="#1f8a48" d="M0 0h10v20H0z"/><path fill="#fff" d="M10 0h10v20H10z"/><path fill="#cf2b37" d="M20 0h10v20H20z"/></svg>', musica: 'tarantelaRoma', musicaMenu: 'barcarolaVeneza', ufs: ['ITA'], cidades: ['roma', 'veneza'], cores: { ...CORES, ceu: 0xeaf0f6, ceuAlto: 0x4a8ed0, chao: 0x90b458, chao2: 0x729c48, mato: 0x5f9a48, terra: 0xb0784c, calcada: 0xe0d6c4, sombra: 0xaaa49a, zebraA: 0xffffff, zebraB: 0x1f4fa8, agua: 0x3f8494, raso: 0x7ab0b0, areia: 0xe4d8b4 } },
  inglaterra: { cont: 'europa', nome: 'Inglaterra', art: 'a', pais: 'GBR', bandeira: '<svg viewBox="0 0 30 20"><path fill="#fff" d="M0 0h30v20H0z"/><path fill="#ce1f2d" d="M13 0h4v20h-4zM0 8h30v4H0z"/></svg>', musica: 'marchaGuardas', musicaMenu: 'auroraPedras', ufs: ['GBR'], cidades: ['londres', 'stonehenge'], cores: { ...CORES, ceu: 0xe8eef2, ceuAlto: 0x5a98cc, chao: 0x88b858, chao2: 0x6ca04a, mato: 0x5a9a48, terra: 0xa87a50, calcada: 0xd8d0c2, sombra: 0xa4a69e, zebraA: 0xffffff, zebraB: 0xd0202a, agua: 0x4a7a80, raso: 0x7aa09c, areia: 0xd8cca4 } },
  holanda: { cont: 'europa', nome: 'Holanda', art: 'a', pais: 'NLD', bandeira: '<svg viewBox="0 0 30 20"><path fill="#fff" d="M0 0h30v20H0z"/><path fill="#ae1c28" d="M0 0h30v6.7H0z"/><path fill="#21468b" d="M0 13.3h30V20H0z"/></svg>', musica: 'valsaCanais', musicaMenu: 'dancaTamancos', ufs: ['NLD'], cidades: ['amsterda', 'kinderdijk'], cores: { ...CORES, ceu: 0xe8eef2, ceuAlto: 0x5a98cc, chao: 0x88b858, chao2: 0x6ca04a, mato: 0x5a9a48, terra: 0xa87a50, calcada: 0xd8d0c2, sombra: 0xa4a69e, zebraA: 0xffffff, zebraB: 0xf07a1c, agua: 0x4a7a80, raso: 0x7aa09c, areia: 0xd8cca4 } },
  alemanha: { cont: 'europa', nome: 'Alemanha', art: 'a', pais: 'DEU', bandeira: '<svg viewBox="0 0 30 20"><path fill="#1c1c1c" d="M0 0h30v6.7H0z"/><path fill="#dd1f26" d="M0 6.7h30v6.6H0z"/><path fill="#fc0" d="M0 13.3h30V20H0z"/></svg>', musica: 'marchaUrso', musicaMenu: 'dancaMontanhesa', ufs: ['DEU'], cidades: ['berlim', 'neuschwanstein'], cores: { ...CORES, ceu: 0xe8f0f6, ceuAlto: 0x5494d0, chao: 0x80b458, chao2: 0x669c48, mato: 0x4f8f44, terra: 0xa07850, calcada: 0xd0c8b8, sombra: 0xa4a69e, zebraA: 0xffffff, zebraB: 0xd8202a, agua: 0x3a88b0, raso: 0x6cb4c4, areia: 0xc0b48c } },
  grecia: { cont: 'europa', nome: 'Grécia', art: 'a', pais: 'GRC', bandeira: '<svg viewBox="0 0 30 20"><path fill="#1a5cb0" d="M0 0h30v20H0z"/><path stroke="#fff" stroke-width="2.22" d="M11 3.3h19M11 7.8h19M0 12.2h30M0 16.7h30M0 5.55h11M5.55 0v11.1"/></svg>', musica: 'dancaCordas', musicaMenu: 'brisaEgeu', ufs: ['GRC'], cidades: ['atenas', 'santorini'], cores: { ...CORES, ceu: 0xf0f6fc, ceuAlto: 0x3c8cdc, chao: 0xb8ac74, chao2: 0xa09860, mato: 0x7f9a58, terra: 0xb88a5c, calcada: 0xe8dec8, sombra: 0xa8a498, zebraA: 0xffffff, zebraB: 0x1a5cb0, agua: 0x1a70bc, raso: 0x48acd8, areia: 0xe0d0a4 } },
  turquia: { cont: 'europa', nome: 'Turquia', art: 'a', pais: 'TUR', bandeira: '<svg viewBox="0 0 30 20"><path fill="#d8202a" d="M0 0h30v20H0z"/><circle cx="11" cy="10" r="5.2" fill="#fff"/><circle cx="12.6" cy="10" r="4.2" fill="#d8202a"/><path fill="#fff" d="M15.2 10l4.5-1.5-2.8 3.9V7.6l2.8 3.9z"/></svg>', musica: 'passoBazar', musicaMenu: 'balaoManha', ufs: ['TUR'], cidades: ['istambul', 'capadocia'], cores: { ...CORES, ceu: 0xf8efe4, ceuAlto: 0x5490d0, chao: 0xb4b470, chao2: 0x9ca05c, mato: 0x86985c, terra: 0xb88858, calcada: 0xe0d4bc, sombra: 0xa8a294, zebraA: 0xffffff, zebraB: 0xd8202a, agua: 0x2474b0, raso: 0x58acc8, areia: 0xe0d0a4 } },
  nordicos: { cont: 'europa', nome: 'Noruega e Islândia', art: 'a', pais: 'NOR', bandeira: '<svg viewBox="0 0 30 20"><path fill="#c82a34" d="M0 0h15v20H0z"/><path fill="#fff" d="M4 0h4v20H4zM0 8h15v4H0z"/><path fill="#1c2f66" d="M5 0h2v20H5zM0 9h15v2H0z"/><path fill="#1c4a9c" d="M15 0h15v20H15z"/><path fill="#fff" d="M19 0h4v20h-4zM15 8h15v4H15z"/><path fill="#d8283a" d="M20 0h2v20h-2zM15 9h15v2H15z"/></svg>', musica: 'rodaFiorde', musicaMenu: 'galopeGelo', ufs: ['NOR', 'ISL'], cidades: ['geiranger', 'reykjavik'], cores: { ...CORES, ceu: 0xeaf2f6, ceuAlto: 0x5094c8, chao: 0x74a856, chao2: 0x5e9048, mato: 0x568c48, terra: 0x8a7458, calcada: 0xc8c8c4, sombra: 0x9ca4a4, zebraA: 0xffffff, zebraB: 0xc82a34, agua: 0x206080, raso: 0x4490a0, areia: 0x8c8c84 } },
  mexico: { cont: 'norte', nome: 'México', art: 'o', pais: 'MEX', bandeira: '<svg viewBox="0 0 30 20"><path fill="#fff" d="M0 0h30v20H0z"/><path fill="#0a6a48" d="M0 0h10v20H0z"/><path fill="#c8202e" d="M20 0h10v20H20z"/><path fill="none" stroke="#3a8a4a" stroke-width="1" d="M12.4 11.4a2.7 2.7 0 0 0 5.2 0"/><path fill="#8a5a2a" d="M13 7.4l2 1.2 2.6-1.6-.8 3.4-1.8 1.4-1.6-1.8z"/></svg>', musica: 'sonZocalo', musicaMenu: 'marimbaMaia', ufs: ['MEX'], cidades: ['cidade-do-mexico', 'chichen-itza'], cores: { ...CORES, ceu: 0xf6f0e4, ceuAlto: 0x4494d4, chao: 0x90b458, chao2: 0x789c48, mato: 0x5c8c3c, terra: 0xb88454, calcada: 0xe4d0ac, sombra: 0xa8a08c, zebraA: 0xffffff, zebraB: 0x0a7a4c, agua: 0x1c8cac, raso: 0x5cc0c8, areia: 0xecd8a8 } },
  eua: { cont: 'norte', nome: 'Estados Unidos', art: 'os', pais: 'USA', bandeira: '<svg viewBox="0 0 30 20"><path fill="#b8243a" d="M0 0h30v20H0z"/><path fill="#fff" d="M0 1.54h30v1.54H0zM0 4.62h30v1.54H0zM0 7.69h30v1.54H0zM0 10.77h30v1.54H0zM0 13.85h30v1.54H0zM0 16.92h30v1.54H0z"/><path fill="#2a3a6a" d="M0 0h13v10.8H0z"/><g fill="#fff"><path d="M1.6 1.6h1v1h-1z"/><path d="M3.7 1.6h1v1h-1z"/><path d="M5.8 1.6h1v1h-1z"/><path d="M7.9 1.6h1v1h-1z"/><path d="M10.0 1.6h1v1h-1z"/><path d="M2.6 3.8h1v1h-1z"/><path d="M4.7 3.8h1v1h-1z"/><path d="M6.8 3.8h1v1h-1z"/><path d="M8.9 3.8h1v1h-1z"/><path d="M11.0 3.8h1v1h-1z"/><path d="M1.6 6.0h1v1h-1z"/><path d="M3.7 6.0h1v1h-1z"/><path d="M5.8 6.0h1v1h-1z"/><path d="M7.9 6.0h1v1h-1z"/><path d="M10.0 6.0h1v1h-1z"/><path d="M2.6 8.2h1v1h-1z"/><path d="M4.7 8.2h1v1h-1z"/><path d="M6.8 8.2h1v1h-1z"/><path d="M8.9 8.2h1v1h-1z"/><path d="M11.0 8.2h1v1h-1z"/></g></svg>', musica: 'swingAvenida', musicaMenu: 'violaCanion', ufs: ['USA'], cidades: ['nova-york', 'grand-canyon'], cores: { ...CORES, ceu: 0xf2f0ec, ceuAlto: 0x4488cc, chao: 0xa8a868, chao2: 0x909454, mato: 0x7c8c50, terra: 0xa86848, calcada: 0xd8ccb8, sombra: 0xa09c94, zebraA: 0xffffff, zebraB: 0xb8243a, agua: 0x24648c, raso: 0x5a94a4, areia: 0xd8c4a0 } },
  canada: { cont: 'norte', nome: 'Canadá', art: 'o', pais: 'CAN', bandeira: '<svg viewBox="0 0 30 20"><path fill="#fff" d="M0 0h30v20H0z"/><path fill="#d8202a" d="M0 0h7.5v20H0zM22.5 0H30v20h-7.5zM15 3.2l1 2 1.6-.8-.5 3 1.7-1.6.4 1 1.9-.3-.8 1.8.9.6-3.2 2.7.4 1.2-3-.4.1 3.4h-1l.1-3.4-3 .4.4-1.2-3.2-2.7.9-.6-.8-1.8 1.9.3.4-1 1.7 1.6-.5-3 1.6.8z"/></svg>', musica: 'valsaNevoa', musicaMenu: 'gigaNeve', ufs: ['CAN'], cidades: ['niagara', 'quebec'], cores: { ...CORES, ceu: 0xf0f6fa, ceuAlto: 0x4a94d4, chao: 0x8cb060, chao2: 0x74984c, mato: 0x7c9c54, terra: 0x9a7450, calcada: 0xd4ccc0, sombra: 0x98a0a4, zebraA: 0xffffff, zebraB: 0xd8202a, agua: 0x2a94a8, raso: 0x7accd0, areia: 0xc8c0a8 } },
  cubapanama: { cont: 'norte', nome: 'Cuba e Panamá', art: 'e', pais: 'CUB', bandeira: '<svg viewBox="0 0 30 20"><path fill="#fff" d="M0 0h30v20H0z"/><path fill="#1a3a8a" d="M0 0h30v2H0zM0 4h30v2H0zM0 8h30v2H0z"/><path fill="#c8202e" d="M0 0l8.6 5L0 10z"/><path fill="#d8202a" d="M15 10h15v5H15z"/><path fill="#1a4a9a" d="M0 15h15v5H0z"/><circle cx="3" cy="5" r="1.2" fill="#fff"/><circle cx="7.5" cy="12.5" r="1.3" fill="#1a4a9a"/><circle cx="22.5" cy="17.5" r="1.3" fill="#d8202a"/></svg>', musica: 'sonMalecon', musicaMenu: 'tamboritoCanal', ufs: ['CUB', 'PAN'], cidades: ['havana', 'canal-do-panama'], cores: { ...CORES, ceu: 0xf4f8fa, ceuAlto: 0x3a94e0, chao: 0x84b050, chao2: 0x6c9840, mato: 0x6c9c44, terra: 0xa87048, calcada: 0xe4d8bc, sombra: 0x98a098, zebraA: 0xffffff, zebraB: 0x1a5ab0, agua: 0x1488b0, raso: 0x5accd0, areia: 0xf0e0b8 } },
};
export const ORDEM = Object.values(REGIOES).filter((r) => !r.pais).flatMap((r) => r.cidades);
export const NOMES = { goiania: 'Goiânia', 'campo-grande': 'Campo Grande', cuiaba: 'Cuiabá', palmas: 'Palmas', belem: 'Belém', macapa: 'Macapá', manaus: 'Manaus', 'boa-vista': 'Boa Vista', 'porto-velho': 'Porto Velho', 'rio-branco': 'Rio Branco', 'sao-luis': 'São Luís', teresina: 'Teresina', fortaleza: 'Fortaleza', natal: 'Natal', 'joao-pessoa': 'João Pessoa', recife: 'Recife', maceio: 'Maceió', aracaju: 'Aracaju', salvador: 'Salvador', vitoria: 'Vitória', 'belo-horizonte': 'Belo Horizonte', 'rio-de-janeiro': 'Rio de Janeiro', 'sao-paulo': 'São Paulo', curitiba: 'Curitiba', florianopolis: 'Florianópolis', 'porto-alegre': 'Porto Alegre', brasilia: 'Brasília' };

export const FASES = [
  {
    id: 'goiania', numero: 1, nome: 'Goiânia', uf: 'GO', estado: 'Goiás', regiao: 'centroOeste', tutorial: true,
    voltas: 3, rivais: 0.95,
    cartao: [
      'Goiânia nasceu planejada. A pedra fundamental foi lançada em 24 de outubro de 1933, para a cidade ser a nova capital no lugar da cidade de Goiás.',
      'O Iphan protege 22 prédios e monumentos art déco daqui, um estilo cheio de degraus e linhas retas. A Torre do Relógio, que você vai ver na largada, é um deles.',
      'É uma das capitais mais arborizadas do Brasil: no Censo 2022, quase 9 em cada 10 moradores tinham árvores na calçada da própria rua.',
    ],
    dicaTesouro: 'Dizem que o tesouro toca música atrás dos ipês, na curva do lago.',
    pista: {
      largura: 15,
      pontos: [[0, -10], [0, -70], [0, -125], [14, -172], [58, -200], [104, -188], [130, -148], [124, -100], [100, -58], [106, -10], [142, 28], [156, 74], [132, 116], [86, 126], [36, 134], [-22, 136], [-76, 128], [-128, 134], [-174, 112], [-188, 66], [-166, 22], [-118, 4], [-74, 26], [-38, 66], [-10, 74], [0, 40]],
    },
    atalhos: [
      { nome: 'Feira', largura: 9, piso: 'pedra', pontos: [[3, -106], [10, -132], [30, -149], [58, -150], [92, -147], [116, -138], [127, -122]] },
      { nome: 'Trilha do tesouro', largura: 8, piso: 'terra', pontos: [[-172, 116], [-200, 122], [-222, 100], [-218, 72], [-190, 58]] },
    ],
    lago: { x: -122, z: 68, rx: 36, rz: 27, mureta: true },
    zonas: [ // pintura do chão
      { tipo: 'mato', x: -130, z: 70, r: 95 }, { tipo: 'mato', x: 60, z: 60, r: 62 }, { tipo: 'mato', x: 175, z: 60, r: 50 },
      { tipo: 'praca', x: -4, z: 104, r: 26 }, { tipo: 'praca', x: 66, z: -165, r: 34 },
      { tipo: 'cidade', x: -55, z: -80, r: 75 }, { tipo: 'cidade', x: 45, z: -80, r: 52 }, { tipo: 'cidade', x: 38, z: -10, r: 46 }, { tipo: 'cidade', x: -34, z: 0, r: 44 }, { tipo: 'cidade', x: 175, z: -120, r: 55 },
    ],
    marcos: [
      { tipo: 'torreRelogio', x: -15, z: 14 },
      { tipo: 'palacio', x: -2, z: 108, rot: 0 },
      { tipo: 'coreto', x: 26, z: 92 }, { tipo: 'coreto', x: -30, z: 100 },
      { tipo: 'teatro', x: -26, z: -48, rot: 90 },
      { tipo: 'estacao', x: 66, z: -174, rot: 180 },
      { tipo: 'trampolim', x: -122, z: 50 },
    ],
    portico: { s: 0 }, paineis: ['ATLAS GT', 'GOIÂNIA', 'CERRADO', 'TERRA DO PEQUI'],
    predios: { semente: 7, n: 120, cores: [0xf3dfb6, 0xe8b98f, 0xb9d6c2, 0xf0c9b4, 0xd9cbe0, 0xf6e7c8, 0xc8d9e6] },
    ruaArborizada: { passo: 15, especies: ['ipe', 'mangueira', 'ipeRosa', 'mangueira'] },
    bosques: [
      { especie: 'ipe', x: -206, z: 92, r: 17, n: 15 }, { especie: 'buriti', x: -122, z: 68, r: 48, n: 20 }, { especie: 'mangueira', x: 62, z: 62, r: 50, n: 38 },
      { especie: 'mangueira', x: 190, z: 70, r: 45, n: 26 }, { especie: 'cerrado', x: -190, z: -40, r: 80, n: 45 }, { especie: 'cerrado', x: 60, z: 185, r: 90, n: 40 }, { especie: 'cerrado', x: -110, z: 180, r: 70, n: 30 },
    ],
    barracas: [[34, -156], [46, -144.5], [57, -156], [70, -143.5], [80, -153.5], [96, -140.5], [40, -161], [88, -155], [104, -147]],
    // s = posição na volta (0 a 1), lado = -1 (esquerda) a 1 (direita)
    item: { tipo: 'pequi', nome: 'pequi', cores: [0xffb800, 0x76b043], plural: 'pequis' },
    itens: [
      { s: .02, lado: -.5, n: 5 }, { s: .047, lado: .5, n: 5 }, { s: .127, lado: .55, n: 6, curva: 1 }, { s: .197, lado: .5, n: 5 }, { s: .262, lado: -.5, n: 5 }, { s: .337, lado: .4, n: 5 },
      { s: .402, lado: .6, n: 6 }, { s: .482, lado: -.4, n: 5 }, { s: .552, lado: .5, n: 5 }, { s: .627, lado: .55, n: 6 }, { s: .707, lado: .6, n: 5 }, { s: .782, lado: 0, n: 5 }, { s: .862, lado: -.45, n: 5 }, { s: .917, lado: -.5, n: 4 },
    ],
    itensAtalho: [[0, .3, 4], [0, .62, 4], [1, .3, 3], [1, .7, 3]],
    especial: { tipo: 'pamonha', nome: 'Pamonha' },
    especiais: [{ s: .232, lado: -.75 }, { s: .522, lado: .78 }, { s: .762, lado: .7 }],
    faixasTurbo: [{ s: .067, lado: 0 }, { s: .517, lado: -.35 }],
    lombadas: [{ s: .297 }, { s: .827 }],
    faixasPedestre: [.115, .31, .6, .965], trechos: [], caixa: { cores: [0xffb800, 0x76b043] },
    rampas: [],
    caixas: [{ s: .162, lado: -.5, n: 3 }, { s: .372, lado: -.55, n: 3 }, { s: .587, lado: -.5, n: 4 }, { s: .682, lado: -.5, n: 3 }],
    carrinhos: [{ s: .447, de: -.8, ate: .8, tempo: 7 }],
    tesouro: { x: -219, z: 86, tipo: 'viola', nome: 'Viola caipira' },
    perguntas: [
      { p: 'Goiânia foi construída para substituir qual capital de Goiás?', o: ['Cidade de Goiás', 'Anápolis', 'Brasília'], c: 0, e: 'A antiga capital era a cidade de Goiás, que já se chamou Vila Boa.' },
      { p: 'Qual estilo aparece na Torre do Relógio e em outros prédios históricos de Goiânia?', o: ['Barroco', 'Art déco', 'Gótico'], c: 1, e: 'São 22 prédios e monumentos art déco protegidos pelo Iphan.' },
      { p: 'Por que se come o pequi roendo, sem morder o caroço?', o: ['Porque ele é muito duro', 'Porque ele mancha os dentes', 'Porque há espinhos finos embaixo da polpa'], c: 2, e: 'Os espinhos ficam logo abaixo da polpa amarela. É só roer com calma.' },
      { p: 'A pamonha é cozida enrolada em quê?', o: ['Na palha do milho', 'Na folha de bananeira', 'No papel-alumínio'], c: 0, e: 'Ela é feita de milho verde ralado e cozida na palha do próprio milho.' },
    ],
    figurinhas: [
      { id: 'pequi', tipo: 'Comida', nome: 'Pequi', t: 'Fruto típico do Cerrado. Embaixo da polpa amarela há espinhos finos, por isso se come roendo, sem morder o caroço.' },
      { id: 'pamonha', tipo: 'Comida', nome: 'Pamonha', t: 'Feita de milho verde ralado e cozida na palha do próprio milho, doce ou salgada. É patrimônio cultural imaterial de Goiás.' },
      { id: 'sertanejo', tipo: 'Música', nome: 'Música sertaneja', t: 'Goiânia é conhecida como a capital do sertanejo e foi berço de muitas duplas.' },
      { id: 'torre', tipo: 'Monumento', nome: 'Torre do Relógio', t: 'Fica na Avenida Goiás e foi inaugurada em 1942. Dá para ver as horas pelos quatro lados.' },
      { id: 'ipe', tipo: 'Natureza', nome: 'Ipê', t: 'Floresce em plena seca. Nessa época ele perde parte das folhas, o que ajuda a economizar água.' },
      { id: 'viola', tipo: 'Tesouro', nome: 'Viola caipira', tesouro: true, t: 'Tem dez cordas, organizadas em cinco pares. Descende das violas trazidas de Portugal.' },
    ],
  },
  ...centroOeste, ...norte, ...nordeste, ...sudeste, ...sul, ...final,
  ...argentina, ...uruguai, ...chile, ...paraguai, ...bolivia, ...peru, ...equador, ...colombia, ...venezuela, ...guianas, ...portugal, ...espanha, ...franca, ...italia, ...inglaterra, ...holanda, ...alemanha, ...grecia, ...turquia, ...nordicos, ...mexico, ...eua, ...canada, ...cubapanama,
];
for (const [k, r] of Object.entries(REGIOES)) if (r.pais) for (const f of FASES) if (f.regiao === k) { f.pais = k; f.parada = r.cidades.indexOf(f.id) + 1; } // numero das cidades de fora segue contando depois da 27
export const BRASIL = FASES.filter((f) => !f.pais);
