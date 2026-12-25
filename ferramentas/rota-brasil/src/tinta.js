// Acabamentos especiais da pintura, feitos no próprio material: grão metálico, camaleão, carbono e céu estrelado.
const RUIDO = 'float hG(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}';
const FLOCO = (dens, forca) => `{vec3 pG=vO*${dens};float fG=clamp(1.-length(fwidth(pG))*1.1,0.,1.);vec3 iG=floor(pG);float kG=hG(iG);vec3 nG=normalize(vec3(kG,hG(iG+7.),hG(iG+13.))*2.-1.);float bG=pow(max(dot(nG,normalize(vViewPosition)),0.),9.);diffuseColor.rgb+=tG*bG*fG*${forca};}`;
const COR = 'float lG=dot(diffuseColor.rgb,vec3(.3,.59,.11));vec3 tG=diffuseColor.rgb*1.6+.12*lG;float zG=1.-abs(dot(normalize(vNormal),normalize(vViewPosition)));';
const EFEITO = {
  metalica: FLOCO('95.', '1.1'), perolada: FLOCO('120.', '.8'),
  camaleao: `{float a=zG*3.3+vO.y*.9;vec3 k=vec3(.57735);vec3 c=diffuseColor.rgb;vec3 r=c*cos(a)+cross(k,c)*sin(a)+k*dot(k,c)*(1.-cos(a));vec3 e=.5+.5*cos(6.2832*(zG*.9+vec3(0.,.33,.67)));float sG=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b));diffuseColor.rgb=max(mix(c*(.35+1.1*e),r,smoothstep(.05,.3,sG)),0.);}${FLOCO('110.', '.7')}`,
  carbono: `{vec2 q=(abs(vNormal.y)>.75?vO.zx:vO.zy)*46.;vec2 i=floor(q),f=fract(q);float m=mod(i.x+i.y,2.);float w=m>.5?f.x:f.y;float s=.45+.75*sin(w*3.1416);float g=clamp(1.2-length(fwidth(q))*1.3,0.,1.);diffuseColor.rgb=mix(vec3(.03),diffuseColor.rgb,.34)*mix(.8,mix(.5,1.25,m)*s,g);}`,
  estelar: `{float h=vO.y*.7+sin(vO.z*1.7)*.35;vec3 n=mix(vec3(.02,.03,.12),vec3(.2,.05,.3),smoothstep(.2,1.1,h+.3*sin(vO.z*3.+vO.x*2.)));float d=smoothstep(.02,.12,lG);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.12+n,d*.92);vec3 p=vO*12.,i=floor(p);float k=hG(i);vec3 o=fract(p)-.5;float e=smoothstep(.2,.02,length(o))*step(.88,k);diffuseColor.rgb+=vec3(.9,.95,1.)*e*(.7+1.3*fract(k*31.))*d;tG=vec3(.7,.75,1.);}${FLOCO('80.', '.5')}`,
};
export const aplicaTinta = (s, nome) => { const e = EFEITO[nome]; if (e) s.fragmentShader = s.fragmentShader.replace('void main() {', `${RUIDO}\nvoid main() {`).replace('#include <color_fragment>', `#include <color_fragment>\n${COR}${e}`); };
