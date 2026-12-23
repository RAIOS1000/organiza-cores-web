// "Pessoa" simulada: só aperta esquerda/direita/nada, com atraso de reação e mira imprecisa.
import {difAng,sorteio} from './src/pista.js';
export class Dedo{constructor(o){Object.assign(this,{atraso:.18,folga:.13,erro:.05,sem:1,turboEm:.4},o);this.r=sorteio(this.sem*131);this.f=[];this.v=0;this.lado=0;this.t=0}
 comando(c,p,cs,dt){this.t+=dt;if(this.t>1.5){this.t=0;this.lado=(this.r()-.5)*(p.larg-7);this.e=(this.r()-.5)*2*this.erro}
  const e=p.em(c.s+9+Math.max(0,c.vel)*.42),x=e.x+Math.cos(e.h)*this.lado,z=e.z+Math.sin(e.h)*this.lado,d=difAng(Math.atan2(x-c.x,-(z-c.z)),c.h)+(this.e||0);
  const q=Math.abs(d)>(this.v?this.folga*.45:this.folga)?Math.sign(d):0;this.f.push(q);if(this.f.length>this.atraso/dt)this.v=this.f.shift();
  this.pr=c.vel<2?(this.pr||0)+dt:0;if(this.pr>1){this.re=.8;this.pr=0}if(this.re>0){this.re-=dt;this.pr=0;return{freio:true,vira:-this.v}}
  return{acel:true,vira:this.v,turbo:c.turbo>this.turboEm&&Math.abs(p.em(c.s+25).k)<.014||c.usaTurbo&&Math.abs(p.em(c.s+15).k)<.02}}}
