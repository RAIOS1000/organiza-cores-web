// Robôs que jogam: node robo.cjs [partidas]. crianca / comum / bom miram; louco bate sem olhar; varre arrasta sem olhar.
const D=__dirname+'/../site/missao-molhada/';for(const f of ['arte','fases','motor'])require(D+f+'.js');
const M=Motor,N=+process.argv[2]||30,rnd=(a,b)=>a+Math.random()*(b-a);
const R={crianca:{re:.62,er:26,pim:.25,fogo:.5},comum:{re:.42,er:15,pim:.07,fogo:.75},bom:{re:.29,er:9,pim:.02,fogo:.95}};
function joga(o,q){const J=M.novo(Object.assign({H:780,topo:70},o)),dt=1/60;let prox=.4,k=0,plano=null;const r=R[q]||{};
 while(!M.J.fim&&k<20000){k++;M.passo(dt);prox-=dt;
  if(q==='louco'){if(prox<=0){M.toque(rnd(30,360),rnd(120,620));M.solta();prox=.11}continue}
  if(q==='varre'){if(!J.dedo)M.toque(40,400);else M.arrasta(195+Math.sin(k*.12)*160,330+Math.sin(k*.031)*160);if(J.seco&&J.dedo)M.solta();continue}
  if(q==='arrasta'){if(J.seco){if(J.dedo)M.solta();continue}if(prox<=0){const v=J.baloes.filter(b=>b.y>90&&b.y<J.H-60&&b.x>10&&b.x<380&&b.k!=='pimenta').sort((a,b)=>(b.k==='fogo')-(a.k==='fogo')||a.y-b.y);const a=J.chefe&&J.chefe.est==='aberta'?J.chefe:v[0]||J.chefe;if(a){J.dedo?M.arrasta(a.x,a.y):M.toque(a.x,a.y)}prox=.26}continue}
  if(q==='parado'){if(J.seco){if(J.dedo)M.solta()}else if(J.chefe){J.dedo?M.arrasta(J.chefe.x,J.chefe.y):M.toque(J.chefe.x,J.chefe.y)}else if(!J.dedo)M.toque(195,400);continue}
  if(plano&&(plano.d-=dt)<=0){const b=plano.b;if(plano.c)M.toque(J.chefe.x+rnd(-20,20),J.chefe.y+rnd(-20,20));else if(!b.morto)M.toque(b.x+(b.px||0)*.05+rnd(-r.er,r.er),b.y+rnd(-r.er,r.er));M.solta();plano=null}
  if(!plano&&prox<=0&&!J.seco){const v=J.baloes.filter(b=>b.y>90&&b.y<J.H-60&&b.x>10&&b.x<380&&(b.k!=='pimenta'||Math.random()<r.pim*.05)&&(b.k!=='fogo'||Math.random()<r.fogo));
   const nota=b=>{let s=b.k==='fogo'?500+b.y:b.k==='grande'?60:b.k==='bomba'?120:b.k==='relogio'?100:0;const perto=Math.min(...J.turma.filter(a=>!a.feliz&&a.cheio+a.vindo<a.n).map(a=>Math.abs(a.x-b.x)),999);s+=perto<86?150:0;return s-(b.y<200?-40:0)+rnd(0,60)};
   if(J.chefe&&J.chefe.est==='aberta'){plano={c:1,d:r.re*.45};prox=.05}else if(v.length){v.sort((a,b)=>nota(b)-nota(a));plano={b:v[0],d:r.re*rnd(.7,1.25)};prox=.05}else if(J.chefe&&J.chefe.est!=='zonzo'){plano={c:1,d:r.re*.6}}}}
 return M.J}
if(process.argv[3]==='afina'){const F=Fases.FASES;const med=(f,q)=>{let v=0,u=0;for(let i=0;i<N;i++){const J=joga({fase:f},q);if(J.fim==='vence')v++;u+=J.fim==='vence'?1-J.resta/J.total:1}return[v/N,u/N]};const piso=[.95,.85,.7,.5,.35];
for(let f=0;f<30;f++){if(f%4!=process.argv[4])continue;const alvo=.34+.36*f/29+(F[f].chefe?.06:0);const P=F[f].chefe?[30,240,h=>{F[f].chefe.hp=h}]:[3,45,k=>{F[f].n=k}];let[a,b]=P,m;while(b-a>(F[f].chefe?3:1)){const k=Math.round((a+b)/2);P[2](k);const[v,u]=med(f,'comum'),c=med(f,'crianca');if(u<=alvo&&v>=.85&&c[0]>=piso[F[f].m]){a=k;m=[v,u,c[0]]}else b=k}console.log(f+1,a,(m||[]).map(x=>x.toFixed(2)).join(' '))}process.exit()}
const qs=(process.argv[4]||'crianca,comum,bom,louco,arrasta,parado').split(',');
console.log('fase  '+qs.map(q=>q.padEnd(16)).join(''));
const parte=process.argv[3];for(let f=0;f<30;f++){if(parte!==undefined&&f%4!=parte)continue;let s=String(f+1).padEnd(6);for(const q of qs){let v=0,e=0,t=0;for(let i=0;i<N;i++){const J=joga({fase:f},q);if(J.fim==='vence'){v++;e+=J.estrelas;t+=J.t}}s+=(Math.round(v/N*100)+'% '+(v?(e/v).toFixed(1)+'* '+(t/v).toFixed(0)+'s':'')).padEnd(16)}console.log(s)}
if(parte==0||parte===undefined){let s='60s   ';for(const q of qs){let p=0;for(let i=0;i<N;i++)p+=joga({minuto:true},q).pontos;s+=String(Math.round(p/N)).padEnd(16)}console.log(s);}
