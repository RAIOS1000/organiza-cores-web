// Carrega os arquivos do jogo no Node (o package.json do ramo é "module", então require não serve).
const fs = require('fs'), path = require('path'), vm = require('vm');
module.exports = (...nomes) => { const c = { btoa, atob, escape, unescape, console, Math }; c.self = c; vm.createContext(c);
  for (const n of nomes) vm.runInContext(fs.readFileSync(path.join(__dirname, '../../site/pula-pandeiro', n), 'utf8'), c, { filename: n }); return c; };
