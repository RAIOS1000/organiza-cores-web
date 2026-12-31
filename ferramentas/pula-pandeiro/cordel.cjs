// Robô de mão ruim para as fases de cordel: erra o tempo de cada toque e, no voo (pipa, peteca), corrige com atraso.
const fs=require('fs'),vm=require('vm'),P=process.env.P||require('path').join(__dirname,'../../site/pula-pandeiro/');
const c={btoa,atob,escape,unescape,console,Math};c.self=c;vm.createContext(c);for(const n of ['fisica.js','fases.js','fases2.js','fases3.js'])vm.runInContext(fs.readFileSync(P+n,'utf8'),c);
const F=c.Fis,FA=c.Fases.FASES;let sd=7;const u=()=>(sd=(sd*16807)%2147483647)/2147483647,nm=()=>Math.sqrt(-2*Math.log(u()))*Math.cos(6.283*u());
const modos=['pipa','peteca'];
function alvo(FF){ // caminho certo do resolvedor
  const g=F.resolve(FF,0,500);let r;while(!(r=g.next()).done);return r.value}
// altura do meio do vão em cada casa
function meio(f,F0){const m=[];for(let x=0;x<F0.fim+4;x++){let lo=0,hi=9;const s=new Set();for(const i of F0.cols[x]||[]){const o=F0.objs[i];if(o.x===x&&['bloco','tijolo'].includes(F.TIPOS[o.t].id))s.add(o.y)}if(s.size){let best=[0,0],st=null;for(let y=0;y<=9;y++){if(y<9&&!s.has(y)){if(st==null)st=y}else if(st!=null){if(y-st>best[1]-best[0])best=[st,y];st=null}}m[x]=(best[0]+best[1])/2-.5}}return m}
function joga(f,FF,M,sig,cada){const cas=ms=>ms/60000*f.bpm*4,pas=ms=>ms/60000*f.bpm*64,pl=[...f.toques.map(x=>[x,x+.35]),...(f.segura||[]).map(([a,b])=>[a,b-.1])].sort((a,b)=>a[0]-b[0]);let q=0,s=F.nasce(FF,0),pts=[{s:{...s},q:0}],b0=0,ub=0;const on={};
 const novo=()=>pl.map(([a,b])=>{const e=cas(nm()*sig+15),g=cas(nm()*sig+15);return b-a<1?[a+e,b+e]:[a+e,Math.max(a+e+.15,b+g)]});let p=novo(),i=0,h=[],ap=false,tr=0,er=0;
 while(!s.fim&&q<200){let a;
  if(modos.includes(s.modo)){h.push([s.y,s.vy]);const at=Math.round(pas(120+sig));const v=h.length>at?h[h.length-1-at]:h[0];if(--tr<0){tr=pas(150);er=nm()*sig/110;let k=Math.floor(s.cx+2.2),z=k;while(z<k+5&&M[z]==null)z++;const y=M[z]??4,prev=v[0]+v[1]*(at/64)*.8;ap=prev<y+er-(s.modo==='peteca'?.35:0);if(s.modo==='peteca'&&ap)ap=2}
   a=ap===2?(ap=3,true):ap===3?(ap=false,true):!!ap}
  else{h=[];while(i<p.length&&s.cx>p[i][1])i++;a=i<p.length&&s.cx>=p[i][0]}
  F.passo(FF,s,a);
  if(s.morto){q++;const k=s.modo+'@'+(s.cx/32|0)*32;on[k]=(on[k]||0)+1;{const P=pts[pts.length-1];if(F.batidaDe(FF,s.cx)-F.batidaDe(FF,P.s.cx)<4)P.q++;if(P.q>4&&pts.length>1)pts.pop();s={...pts[pts.length-1].s};ub=F.batidaDe(FF,s.cx)}p=novo();i=0;h=[];continue}
  const b=F.batidaDe(FF,s.cx);if(cada&&b-ub>cada&&!pl.some(([x,y])=>s.cx>x-3&&s.cx<y+2)){pts=[...pts.slice(-3),{s:{...s},q:0}];ub=b}}return[q,on]}
module.exports={F,FA,joga,meio};
if(require.main===module)for(let i=+(process.argv[2]||0);i<+(process.argv[3]||8);i++){const f={...FA[i]};if(process.env.B)f.bpm=+process.env.B.split(',')[i];const FF=F.monta(f.objs),M=meio(f,FF);let o=(i+1)+' '+f.bpm+'bpm ';for(const sig of [55,80]){const r=[],on={};for(let k=0;k<40;k++){const[q,w]=joga(f,FF,M,sig,i%8<3?12:16);r.push(q);for(const m in w)on[m]=(on[m]||0)+w[m]}r.sort((a,b)=>a-b);o+=` | ${sig}ms: ${r[20]} (${Object.entries(on).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([m,v])=>m+' '+(v/40).toFixed(1)).join(', ')})`}console.log(o)}
