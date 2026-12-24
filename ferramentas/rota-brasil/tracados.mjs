// O que cada traçado precisa respeitar. fixos: a reta da largada (o segundo ponto é a linha). caixa: limites. ponte: faixa de z em que a pista pode cruzar a água.
const vert = (x, z = 0, d = -1) => [[x, z - 46 * d], [x, z], [x, z + 46 * d]], hor = (z, x = 0, d = 1) => [[x - 46 * d, z], [x, z], [x + 46 * d, z]];
export const PEDE = {
  'sao-luis': { larg: 13.2, L: 1230, raio: 17, fixos: hor(120, -10), aguas: [{ tipo: 'mar', ang: 315, dist: 205, onda: 5 }], caixa: [-185, -165, 160, 142] },
  teresina: { larg: 13.2, L: 1290, raio: 17, fixos: hor(130, -90, -1), caixa: [-175, -160, 160, 148], ponte: [-400, 400], molha: 84, aguas: [{ tipo: 'rio', largura: 60, pontos: [[-232, 440], [-226, 200], [-222, 0], [-226, -180], [-236, -440]] }, { tipo: 'rio', largura: 32, pontos: [[90, 440], [60, 230], [30, 140], [36, 50], [10, -40], [-40, -110], [-110, -185], [-240, -260]] }] },
  fortaleza: { larg: 13, L: 1260, raio: 16.5, fixos: hor(-152, 0), aguas: [{ tipo: 'mar', ang: 0, dist: 172, onda: 3 }], caixa: [-190, -153, 160, 155] },
  natal: { larg: 13, L: 1280, raio: 16, fixos: vert(146, 0), aguas: [{ tipo: 'mar', ang: 90, dist: 166, onda: 4 }], caixa: [-200, -170, 147, 155] },
  'joao-pessoa': { larg: 12.9, L: 1260, raio: 16, fixos: vert(142, 40, 1), aguas: [{ tipo: 'mar', ang: 90, dist: 164, onda: 5 }], caixa: [-200, -170, 143, 155] },
  recife: { larg: 12.8, L: 1290, raio: 16, fixos: vert(140, -10), caixa: [-190, -165, 141, 155], ponte: [-400, 400], molha: 110, aguas: [{ tipo: 'mar', ang: 90, dist: 164, onda: 2 }, { tipo: 'rio', largura: 26, pontos: [[-440, 60], [-250, 40], [-150, 60], [-60, 20], [20, 40], [90, 10], [260, 30]] }] },
  maceio: { larg: 12.8, L: 1290, raio: 15.5, fixos: [[122, 60], [88, 94], [54, 128]], aguas: [{ tipo: 'mar', ang: 135, dist: 148, onda: 4 }, { tipo: 'mar', ang: 270, dist: 215, onda: 6 }], caixa: [-185, -175, 165, 170] },
  aracaju: { larg: 12.7, L: 1290, raio: 15.5, fixos: hor(138, 10, -1), aguas: [{ tipo: 'mar', ang: 180, dist: 158, onda: 3 }], caixa: [-195, -180, 165, 139] },
  salvador: { larg: 12.6, L: 1300, raio: 15, fixos: vert(-152, 10), aguas: [{ tipo: 'mar', ang: 270, dist: 172, onda: 3 }], caixa: [-153, -175, 170, 155] },
  vitoria: { larg: 12.4, L: 1290, raio: 15, fixos: hor(-148, 0), aguas: [{ tipo: 'mar', ang: 0, dist: 168, onda: 3 }, { tipo: 'mar', ang: 180, dist: 176, onda: 3 }], caixa: [-190, -149, 165, 152] },
  'belo-horizonte': { larg: 12.2, L: 1310, raio: 14.5, fixos: hor(140, -30, -1), aguas: [{ tipo: 'mar', ang: 0, dist: 176, onda: 9 }], caixa: [-190, -148, 165, 150] },
  rio: { larg: 12.1, L: 1320, raio: 14.5, fixos: vert(146, 0), aguas: [{ tipo: 'mar', ang: 90, dist: 166, onda: 8 }], caixa: [-195, -170, 147, 155] },
  'sao-paulo': { larg: 12, L: 1360, raio: 14, fixos: [[-80, 130], [-20, 130], [60, 130]], aguas: [], caixa: [-195, -170, 165, 150] },
  curitiba: { larg: 11.9, L: 1330, raio: 14, fixos: vert(-150, 10), aguas: [], caixa: [-180, -170, 170, 155] },
  florianopolis: { larg: 11.8, L: 1330, raio: 14, fixos: vert(-140, 10), aguas: [{ tipo: 'mar', ang: 270, dist: 164, onda: 4 }, { tipo: 'mar', ang: 90, dist: 190, onda: 6 }], caixa: [-141, -170, 168, 155] },
  'porto-alegre': { larg: 11.7, L: 1340, raio: 14, fixos: vert(-146, -10), aguas: [{ tipo: 'mar', ang: 270, dist: 168, onda: 4 }], caixa: [-147, -170, 175, 155] },
  brasilia: { larg: 12.6, L: 1480, raio: 14, fixos: [[-150, 60], [-70, 60], [20, 60], [100, 60]], aguas: [{ tipo: 'mar', ang: 90, dist: 196, onda: 7 }], caixa: [-200, -175, 172, 155] },
  // Argentina
  'buenos-aires': { larg: 13, L: 1290, raio: 16, fixos: vert(144, 0), aguas: [{ tipo: 'mar', ang: 90, dist: 166, onda: 2 }], caixa: [-195, -170, 145, 155] },
  'puerto-iguazu': { larg: 12.6, L: 1300, raio: 15, fixos: hor(-146, -20), aguas: [{ tipo: 'mar', ang: 0, dist: 168, onda: 7 }], caixa: [-190, -147, 165, 155] },
  mendoza: { larg: 12.6, L: 1330, raio: 15, fixos: hor(136, 0, -1), aguas: [], caixa: [-195, -170, 168, 150] },
  bariloche: { larg: 12.3, L: 1330, raio: 14.5, fixos: hor(-144, 20), aguas: [{ tipo: 'mar', ang: 0, dist: 166, onda: 6 }], caixa: [-190, -145, 168, 155] },
  ushuaia: { larg: 12.2, L: 1330, raio: 14.5, fixos: hor(138, 0, -1), aguas: [{ tipo: 'mar', ang: 180, dist: 158, onda: 5 }], caixa: [-190, -170, 168, 139] },
  // Uruguai
  montevideo: { larg: 12.9, L: 1290, raio: 15.5, fixos: hor(138, 0, -1), aguas: [{ tipo: 'mar', ang: 180, dist: 158, onda: 4 }], caixa: [-190, -170, 168, 139] },
  colonia: { larg: 12.5, L: 1300, raio: 15, fixos: vert(-144, 0), aguas: [{ tipo: 'mar', ang: 270, dist: 166, onda: 5 }], caixa: [-145, -170, 170, 155] },
  'punta-del-este': { larg: 12.3, L: 1320, raio: 14.5, fixos: vert(144, 0), aguas: [{ tipo: 'mar', ang: 90, dist: 166, onda: 4 }, { tipo: 'mar', ang: 270, dist: 206, onda: 6 }], caixa: [-185, -170, 145, 155] },
  // Chile
  santiago: { larg: 12.8, L: 1310, raio: 15.5, fixos: hor(-146, -10), aguas: [], caixa: [-190, -147, 168, 155] },
  valparaiso: { larg: 12.2, L: 1330, raio: 14, fixos: vert(-144, 0), aguas: [{ tipo: 'mar', ang: 270, dist: 166, onda: 5 }], caixa: [-145, -170, 170, 155] },
  atacama: { larg: 12.8, L: 1340, raio: 15, fixos: hor(136, 10, -1), aguas: [], caixa: [-195, -170, 168, 150] },
  'puerto-natales': { larg: 12.2, L: 1330, raio: 14.5, fixos: hor(-144, 0), aguas: [{ tipo: 'mar', ang: 0, dist: 166, onda: 6 }], caixa: [-190, -145, 168, 155] },
  'ilha-de-pascoa': { larg: 12.2, L: 1340, raio: 14, fixos: vert(144, 10), aguas: [{ tipo: 'mar', ang: 90, dist: 166, onda: 6 }, { tipo: 'mar', ang: 180, dist: 186, onda: 5 }], caixa: [-190, -170, 145, 150] },
  // Paraguai
  assuncao: { larg: 12.9, L: 1310, raio: 15.5, fixos: hor(-146, 0), aguas: [{ tipo: 'mar', ang: 0, dist: 168, onda: 6 }], caixa: [-190, -147, 168, 155] },
  encarnacion: { larg: 12.7, L: 1320, raio: 15, fixos: hor(138, 0, -1), aguas: [{ tipo: 'mar', ang: 180, dist: 158, onda: 4 }], caixa: [-190, -170, 168, 139] },
  // Bolívia
  'la-paz': { larg: 12.6, L: 1320, raio: 15, fixos: hor(138, 0, -1), aguas: [], caixa: [-190, -170, 168, 150] },
  uyuni: { larg: 13, L: 1330, raio: 15, fixos: hor(-144, 0), aguas: [], caixa: [-190, -147, 168, 155] },
  copacabana: { larg: 12.3, L: 1330, raio: 14.5, fixos: vert(-144, 0), aguas: [{ tipo: 'mar', ang: 270, dist: 166, onda: 5 }], caixa: [-145, -170, 170, 155] },
  lima: { larg: 12.6, L: 1330, raio: 15, fixos: vert(-138, 0, 1), aguas: [{ tipo: 'mar', ang: 270, dist: 164, onda: 5 }], caixa: [-139, -170, 170, 155] },
  cusco: { larg: 12.4, L: 1320, raio: 14.5, fixos: vert(142, 0, 1), aguas: [], caixa: [-190, -170, 143, 155] },
  'machu-picchu': { larg: 12.2, L: 1320, raio: 14.5, fixos: hor(138, 0, 1), aguas: [], caixa: [-190, -165, 168, 139] },
  nazca: { larg: 13, L: 1340, raio: 15, fixos: hor(-142, 20, -1), aguas: [], caixa: [-190, -143, 168, 155] },
};
