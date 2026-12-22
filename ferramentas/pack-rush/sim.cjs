// Joga partidas inteiras sozinho. perfis: distraido (não toca, não usa poder, arruma ao acaso), comum, atento
const R=require(process.argv[2]||'../../site/pack-rush/regras.js');const N=+process.argv[3]||150;if(process.env.V)Object.assign(R.V,JSON.parse(process.env.V));
function arruma(p,perfil){ // junta tudo
  let mexeu=true;while(mexeu){mexeu=false;for(let i=0;i<25;i++)for(let j=i+1;j<25;j++)if(R.junta(p.grade[i],p.grade[j])){R.move(p,j,i);mexeu=true}}
  if(perfil==='distraido')return;
  const voltas=perfil==='atento'?60:12;let m=R.bonus(p).poder;
  for(let k=0;k<voltas;k++){const a=Math.floor(Math.random()*25),b=Math.floor(Math.random()*25);if(!p.aberto[b]||!p.grade[a]||R.junta(p.grade[a],p.grade[b]))continue;const g=p.grade.slice();R.move(p,a,b);const n=R.bonus(p).poder;if(n<m)p.grade=g;else m=n}}
function prepara(p,perfil){let g=0;while(g++<30){let fez=false;
  for(let k=0;k<3;k++){const o=p.loja[k];if(!o.vendido&&p.moedas>=o.preco){const casa=p.grade.some(x=>x&&x.f===o.f&&x.n===o.n);if(perfil==='distraido'?Math.random()<.7:casa||p.moedas>o.preco*1.5||Math.random()<.4){if(!R.compra(p,k).erro)fez=true}}}
  arruma(p,perfil);
  if(p.moedas>=R.precoBolso(p)&&p.grade.filter(Boolean).length>=p.aberto.filter(Boolean).length-1){const i=[...Array(25).keys()].find(i=>R.podeAbrir(p,i));if(i>=0){p.moedas-=R.precoBolso(p);p.aberto[i]=true;fez=true}}
  if(!fez){if(perfil!=='distraido'&&p.moedas>=R.precoTroca(p)+30){p.moedas-=R.precoTroca(p);p.trocas++;p.loja=R.sorteiaLoja(p)}else break}}}
function batalha(p,perfil){const b=R.novaBatalha(p,{});let toque=0;const cada={distraido:1e9,comum:.8,atento:.35}[perfil];
  while(!b.fim&&b.tempo<240){R.passo(b,1/30);toque+=1/30;if(toque>cada&&b.bichos.length){toque=0;const a=b.bichos.reduce((m,x)=>x.y>m.y?x:m);R.apita(b,a.x,a.y)}
   if(perfil!=='distraido'){const perigo=b.bichos.filter(x=>x.y>130).length;const lim=perfil==='atento'?2:4;if(perigo>=lim){if(!R.usaPoder(b,'bomba'))R.usaPoder(b,'gelo')}if(b.vida<b.max*.5)R.usaPoder(b,'barreira')}}
  return b}
for(const perfil of process.env.P?process.env.P.split(','):['distraido','comum','atento']){const der=Array(16).fill(0),dur=Array(16).fill(0),vid=Array(16).fill(0),n=Array(16).fill(0);let prim=0,ext=0,tent=0;
 for(let k=0;k<N;k++){const p=R.novaPartida();let perdeu=false;
  while(p.onda<=15){prepara(p,perfil);const b=batalha(p,perfil);const o=p.onda;n[o]++;dur[o]+=b.tempo;vid[o]+=b.vida/b.max;tent++;
   if(b.fim!=='venceu'){der[o]++;perdeu=true;p.trocas=0;p.loja=R.sorteiaLoja(p);if(o>10||der[o]>N*20)break;continue}
   p.moedas+=R.premioOnda(o);const pr=R.sorteiaPremios(p);R.aplicaPremio(p,perfil==='distraido'?pr[Math.floor(Math.random()*3)]:pr.find(x=>x.t==='bolso')||pr[0]);p.onda++;p.trocas=0;p.loja=R.sorteiaLoja(p);if(o===10&&!perdeu)prim++;}
  ext+=p.onda}
 console.log(perfil,'zera sem perder',Math.round(prim/N*100)+'%','onda final',(ext/N).toFixed(1));
 console.log('  derrotas% ',n.map((x,i)=>x?i+':'+Math.round(der[i]/x*100):'').join(' '));console.log('  escudo%   ',n.map((x,i)=>x?i+':'+Math.round(vid[i]/x*100):'').join(' '));console.log('  segundos  ',n.map((x,i)=>x?i+':'+Math.round(dur[i]/x):'').join(' '))}
