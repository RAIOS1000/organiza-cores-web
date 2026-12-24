const {chromium}=require('playwright');const W=+process.argv[2]||1280,H=+process.argv[3]||720,cenas=(process.argv[4]||'inicio').split(','),pre=process.argv[5]||'a';
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:W,height:H},hasTouch:W<1000,isMobile:W<1000});p.on('console',m=>m.type()==='error'&&console.log('ERRO',m.text()));p.on('pageerror',e=>console.log('EXC',e.message,e.stack.split('\n').slice(0,4).join('|')));
await p.goto('file://'+__dirname+'/dist/index.html?teste');await p.waitForFunction('window.__rota&&!document.querySelector("#carrega")',null,{timeout:60000});await require('./cidade.cjs')(p);
for(const c of cenas){await p.evaluate((c)=>{const R=__rota,j=R.jogo;j.escala=1;j.tamanho();const an=(n)=>{for(let i=0;i<n;i++){j.passo(1/60);j.camera(1/60)}R.ui.q=2;if(!document.querySelector('#hud').hidden)R.ui.hud(j)};
 if(c==='inicio'){R.IR.inicio();an(60)}else if(c.startsWith('s')&&!isNaN(+c.slice(1))){ if(j.modo!=='corrida'){R.IR.largar();j.robo=null;j.eu.pil=null;an(190)} j.robo={comando:(k,pp,cs,dt)=>j.pilEu.comando(k,pp,cs,dt)};const al=+c.slice(1)/100*j.pista.L;let g=0;while(j.eu.prog<al&&g++<9000)j.passo(1/60),j.camera(1/60);R.ui.q=2;R.ui.hud(j)}
 else if(c==='contagem'){R.IR.largar();an(20)}
 else if(c==='tes'){const t=j.fase.tesouro;j.eu.x=t.x-6;j.eu.z=t.z+14;j.eu.h=.4;j.eu.vx=j.eu.vz=0;j.camA=.4;j.camera(.016)}
 else if(c==='acaba'){let g=0;while(!j.res&&g++<20000)j.passo(1/60),j.camera(1/60)}
 else if(c==='resp'){document.querySelector('[data-resp="0"]').click()}
 else {R.IR[c]();if(j.modo==='menu')an(2)}
 j.r3.render(j.cena,j.cam)},c);await p.waitForTimeout(c==='contagem'?250:900);await p.evaluate(()=>{const j=__rota.jogo;j.r3.render(j.cena,j.cam)});await p.screenshot({path:`/tmp/f/${pre}-${c}.png`})}
console.log(JSON.stringify(await p.evaluate(()=>{const i=__rota.jogo.r3.info;return{...i.render,...i.memory}})));await b.close()})()
