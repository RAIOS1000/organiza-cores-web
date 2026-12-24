// Céu, reflexos do ambiente e efeitos de material usados em todo o cenário.
import * as THREE from 'three';
import { tex, ruidoSuave } from './textura.js';
export const TEMPO = { value: 0 }; let ruido;
export const texRuido = () => ruido ||= tex(ruidoSuave(), { dado: 1 });
const GL_CEU = `float h=clamp(normalize(vD).y,-1.,1.);vec3 c=mix(horiz,alto,pow(clamp(h*1.5,0.,1.),.55));vec2 q=normalize(vD).xz/(max(h,.02)+.16);float n=texture2D(ru,q*.13+t*.0012).r*.62+texture2D(ru,q*.37+t*.002).r*.38;float nu=smoothstep(.5,.68,n)*smoothstep(.02,.2,h);c=mix(c,vec3(1.,.985,.95),nu*.85);float s=max(dot(normalize(vD),sol),0.);c+=vec3(1.,.78,.45)*(pow(s,9.)*.24+pow(s,700.)*forca);c=mix(c,baixo,smoothstep(0.,-.12,h));`;
export function ceu(K, dir, forca = 1.5) {
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { ru: { value: texRuido() }, t: TEMPO, horiz: { value: new THREE.Color(K.ceu) }, alto: { value: new THREE.Color(K.ceuAlto) }, baixo: { value: new THREE.Color(K.chao).multiplyScalar(.8) }, sol: { value: dir.clone().normalize() }, forca: { value: forca } },
    vertexShader: 'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `uniform sampler2D ru;uniform float t,forca;uniform vec3 horiz,alto,baixo,sol;varying vec3 vD;void main(){${GL_CEU}gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` });
  const d = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 20), m); d.renderOrder = -5; d.frustumCulled = false; return d;
}
export function reflexos(r3, K, dir) { const c = new THREE.Scene(), d = ceu({ ...K, chao: 0x7a7a80 }, dir, 14); d.scale.setScalar(.1); c.add(d); for (const [x, z, a] of [[-22, 0, .3], [22, 8, -.2], [0, -30, 1.57]]) { const s = new THREE.Mesh(new THREE.BoxGeometry(5, .5, 46), new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 5, 4.8) })); s.position.set(x, 24, z); s.rotation.y = a; c.add(s); } const g = new THREE.PMREMGenerator(r3), a = r3.toneMapping; r3.toneMapping = THREE.NoToneMapping; const rt = g.fromScene(c, .012, .1, 200), t = rt.texture; r3.toneMapping = a; g.dispose(); c.traverse((o) => { if (o.geometry) { o.geometry.dispose(); o.material.dispose(); } }); t.solta = () => rt.dispose(); return t; }
// sombra de nuvem passando devagar, vento nas folhas e mistura grama/piso
export function veste(m, o = {}) {
  m.onBeforeCompile = (s) => {
    s.uniforms.tG = TEMPO; s.uniforms.ruG = { value: texRuido() }; if (o.map2) s.uniforms.map2 = { value: o.map2 };
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vMu;uniform float tG;${o.map2 ? 'attribute float urb;varying float vUrb;' : ''}`).replace('#include <begin_vertex>', `#include <begin_vertex>\n${o.vento ? `float fv=position.y*position.y*${o.vento.toFixed(4)};float ph=0.;\n#ifdef USE_INSTANCING\nph=instanceMatrix[3][0]*.13+instanceMatrix[3][2]*.17;\n#endif\ntransformed.x+=sin(tG*1.7+ph+position.y*.6)*fv+sin(tG*4.3+position.x*3.+ph)*fv*.28;transformed.z+=cos(tG*1.4+ph)*fv*.7;` : ''}${o.map2 ? 'vUrb=urb;' : ''}`)
      .replace('#include <project_vertex>', '#include <project_vertex>\nvec4 mw=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nmw=instanceMatrix*mw;\n#endif\nvMu=(modelMatrix*mw).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vMu;uniform float tG;uniform sampler2D ruG;${o.map2 ? 'uniform sampler2D map2;varying float vUrb;' : ''}`)
      .replace('#include <map_fragment>', o.map2 ? 'vec4 gA=texture2D(map,vMapUv),gB=texture2D(map2,vMapUv*2.6);float gn=texture2D(ruG,vMapUv*.9).r;float gm=smoothstep(.42,.58,vUrb+(gn-.5)*.5);diffuseColor*=mix(gA,gB,gm);' : '#include <map_fragment>')
      .replace('#include <color_fragment>', '#include <color_fragment>\nfloat nv=texture2D(ruG,vMu.xz*.0032+vec2(tG*.004,tG*.0025)).r;diffuseColor.rgb*=mix(vec3(.74,.77,.9),vec3(1.05,1.04,1.),smoothstep(.36,.6,nv));');
    if (o.folha) s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', 'vec4 tf=texture2D(map,vMapUv);tf.rgb/=max(tf.a,.08);diffuseColor*=vec4(min(tf.rgb,vec3(1.)),tf.a);').replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal=normalize(vNormal);');
  }; m.customProgramCacheKey = () => JSON.stringify([!!o.vento && o.vento, !!o.map2, !!o.folha]); return m;
}
