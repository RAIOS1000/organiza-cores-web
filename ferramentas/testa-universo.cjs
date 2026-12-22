const M=require('../site/universo/mundo.js');
function combos(cs){let r=[{}];for(const c of cs)r=r.flatMap(x=>c.ops.map(o=>({...x,[c.k]:o.v})));return r}
let vistos=new Set(),mal=0;
for(const d of M.D){d.cham.forEach((p,i)=>{const cs=combos(d.ctrl(p)),R=cs.map(v=>[v,d.sim(p,v)]),ok=R.filter(x=>x[1].ok);R.forEach(x=>{x[1].des&&vistos.add(x[1].des);if(!x[1].txt||/undefined|NaN/.test(x[1].txt)){console.log('TXT',d.id,x);mal++}});
 const ini=d.sim(p,p.ini);if(ini.ok||!ok.length){mal++}
 console.log(d.id,i,'combos',cs.length,'ok',ok.map(x=>JSON.stringify(x[0])).join(' '),'ini',ini.ok,'des',[...new Set(R.map(x=>x[1].des).filter(Boolean))].join())});
 let s=1;const r=()=>(s=(s*16807)%2147483647)/2147483647;let pc=[];for(let k=0;k<3000;k++){const p=d.gen(r),cs=combos(d.ctrl(p));if(/undefined|NaN/.test(JSON.stringify(p))){console.log('GEN',d.id,p);mal++;break}
  for(const c of d.ctrl(p)) if(!c.ops.some(o=>o.v===p.ini[c.k])){console.log('INI',d.id,p.ini);mal++}
  const ok=cs.filter(v=>d.sim(p,v).ok).length;if(!ok||d.sim(p,p.ini).ok){console.log('GEN sem saída/pronto',d.id,JSON.stringify(p));mal++;break}pc.push(ok/cs.length)}
 console.log('   gen chance no chute',(pc.reduce((a,b)=>a+b,0)/pc.length*100).toFixed(0)+'%')}
console.log('desastres não alcançados na carreira:',Object.keys(M.DES).filter(k=>!vistos.has(k)),'sem cadastro',[...vistos].filter(k=>!M.DES[k]),'falhas',mal);
for(const ch of [1,.72,.85]){console.log('chuva',ch);for(const c of [5,10,20,40,80])console.log(c,[0,1,2,4,8,16].map(o=>{const e=M.ecologia(c,o,ch);return [e.G|0,e.C|0,e.O.toFixed(1),e.minG|0].join('/')}).join('  '))}
