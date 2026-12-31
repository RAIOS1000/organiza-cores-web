// Robôs do Rei da Pipa (controle: a pipa vai ao dedo, soltar puxa). Rode com site/ em http://localhost:8123.
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();
// nome, atraso (s), erro do dedo (px), pressa entre gestos (s), modo
const jogos=[['bom',.25,15,.15,'joga'],['mediano',.4,35,.45,'joga'],['iniciante',.6,60,.9,'joga'],['bate sem olhar',0,0,.18,'acaso'],['bate no mesmo lugar',0,0,.18,'fixo'],['bate lento no lugar',0,0,1,'fixo'],['lento sempre igual',0,0,1,'igual'],['balança sem soltar',0,0,.4,'balanca'],['parado',0,0,9,'nada']];
await Promise.all(jogos.map(async([n,at,er,pr,modo])=>{const p=await b.newPage({viewport:{width:390,height:760}});p.on('pageerror',x=>console.log(n,x.message));await p.addInitScript(()=>{const q=CanvasRenderingContext2D.prototype;q.drawImage=q.fill=q.stroke=q.fillRect=()=>{}});await p.goto('http://localhost:8123/novos/pipa.html');await p.waitForTimeout(300);
const r=await p.evaluate(([at,er,pr,modo])=>{const out=[];for(let k=0;k<24;k++){J.comeca();const d=J.def;let seg=0,fila=[],ch=.5,baixo=0,pos=[195,400],cz=0,lado=1,pri=0;const R=()=>(Math.random()*2-1)*er,toca=(x,y)=>{pos=[x,y];d[baixo?'move':'desce'](x,y);baixo=1},solta=()=>{if(baixo)d.sobe();baixo=0};
J.simula(400,()=>{seg+=1/60;const s=J.t();if(!pri&&s.cortes)pri=seg;const v=s.riv.find(q=>q.entrou),c=s.caidas[0];fila.push({v:v&&[v.x,v.y,v.ax,!!v.cruz],c:c&&[c.x,c.y],l:s.eu.linha,f:s.eu.forca});if(fila.length>Math.max(1,at*60))fila.shift();const q=fila[0];ch-=1/60;
 if(modo==='nada')return;
 if(modo==='acaso'){if(ch<0){ch=pr;solta();toca(40+Math.random()*310,150+Math.random()*450)}return}
 if(modo==='fixo'){if(ch<0){ch=pr;solta();toca(s.riv[0]&&s.riv[0].ax>195?345:200,420)}return}
 if(modo==='igual'){if(ch<0){ch=pr;solta();toca(345,420)}return}
 if(modo==='balanca'){if(ch<0){ch=pr;lado=!lado;toca(lado?60:340,380)}return}
 if(baixo&&q.v&&q.v[3]&&!q.c){if(q.f>.85||er>50){solta();ch=pr}return}
 if(ch<0){ch=pr+.35;if(q.c&&q.c[1]<590&&q.c[1]>90)toca(q.c[0]+R(),q.c[1]+R());else if(q.l<.35&&er<50)toca(q.v&&q.v[2]>195?50:200,600);else if(q.v)toca(Math.max(20,Math.min(370,(q.v[0]+q.v[2])/2+(q.v[2]>s.eu.ax?80:-80)+R())),(q.v[1]+620)/2+R())}
});const s=J.t();out.push([Math.round(seg),s.cortes,s.pontos,s.eu.linha<=0?1:0,Math.round(pri)])}return out},[at,er,pr,modo]);
const m=i=>r.map(x=>x[i]).sort((a,b)=>a-b),q=a=>[a[2],a[12],a[21]].join('/');console.log(n.padEnd(21),'seg',q(m(0)),'cortes',q(m(1)),'pontos',q(m(2)),'1º corte',q(m(4)),'cortado',m(3).filter(x=>x).length+'/24')}));await b.close()})();
