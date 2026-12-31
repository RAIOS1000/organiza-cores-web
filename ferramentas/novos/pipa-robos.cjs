const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();
const jogos=[['esperto .3/40',.3,40,4],['esperto lento .5/60',.5,60,4],['iniciante',.45,60,3],['vaivem cego .35',.35,0,2],['vaivem largo .6',.6,0,5],['parado',9,0,1]];
await Promise.all(jogos.map(async([n,at,er,modo])=>{const p=await b.newPage({viewport:{width:390,height:760}});p.on('pageerror',x=>console.log(x.message));await p.addInitScript(()=>{const q=CanvasRenderingContext2D.prototype;q.drawImage=q.fill=q.stroke=q.fillRect=()=>{}});await p.goto('http://localhost:8123/novos/pipa.html');await p.waitForTimeout(300);
const r=await p.evaluate(([at,er,modo])=>{const r=[];for(let k=0;k<24;k++){J.comeca();const d=J.def;let seg=0,fila=[],px=195,py=500,alvo=[195,300],ch=0,f=0,at2=0;d.desce(px,py);
J.simula(400,()=>{seg+=1/60;const s=J.t(),v=s.riv[0],c=s.caidas[0];fila.push({v:v&&[v.x,v.y,v.ax],c:c&&[c.x,c.y],l:s.eu.linha,fo:s.eu.forca});if(fila.length>at*60)fila.shift();const q=fila[0],R=()=>(Math.random()*2-1)*er;
 if(modo===1)return;
 if((ch-=1/60)<0){f=!f;
  if(modo===2||modo===5){ch=modo===2?.35:.6;alvo=[f?60:330,330]}
  else if(modo===3){ch=.7;if(q.c&&Math.random()<.8)alvo=[q.c[0]+R()*.4,q.c[1]+R()*.4];else if(q.l<.3)alvo=[60,560];else if(q.v)alvo=[q.v[0]+(f?90:-100)+R(),q.v[1]+70+R()]}
  else{ch=.15;if(q.c&&q.c[1]<560)alvo=[q.c[0]+R()*.4,q.c[1]+R()*.4];else if(q.l<.3&&q.v){alvo=[q.v[2]>195?50:340,560];ch=.8}
   else if(q.fo>.75&&q.v){const lx=(q.v[0]+q.v[2])/2,y=(q.v[1]+600)/2;alvo=[s.eu.x<lx?lx+110+R()*.5:lx-110+R()*.5,Math.max(130,y-90+R())];ch=.45}
   else{alvo=null;ch=.25}}}
 if(!alvo){d.sobe();d.desce(px,py);return}
 const dx=(alvo[0]-s.eu.x)/1.55,dy=(alvo[1]-s.eu.y)/1.55,m=Math.hypot(dx,dy)||1,st=Math.min(m,(modo===3?250:500)/60);px+=dx/m*st;py+=dy/m*st;const a=s.eu.alvo;if(Math.hypot(a[0]-alvo[0],a[1]-alvo[1])>12)d.move(px,py);else{d.sobe();d.desce(px,py)}
});const s=J.t();r.push([Math.round(seg),s.cortes,s.pontos,s.eu.linha<=0?1:0]);}return r},[at,er,modo]);
const m=i=>r.map(x=>x[i]).sort((a,b)=>a-b),q=a=>[a[2],a[12],a[21]].join('/');console.log(n.padEnd(20),'seg',q(m(0)),'cortes',q(m(1)),'pontos',q(m(2)),'cortado',m(3).filter(x=>x).length+'/24')}));await b.close()})();
