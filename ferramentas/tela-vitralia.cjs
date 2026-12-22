// Antes: python3 -m http.server 8123 na pasta site. Uso: node ferramentas/tela-vitralia.cjs 0,1,4
// joga as fases pela tela, com o robô das regras escolhendo e a API do jogo soltando; testa gestos reais na fase 1
const {chromium,devices}=require('playwright');const R=require('../site/vitralia/regras.js');
(async()=>{const b=await chromium.launch();const cx=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:797},deviceScaleFactor:2});const p=await cx.newPage();let er=0;p.on('pageerror',e=>{er++;console.log('ERRO',e.message,e.stack.split('\n')[1])});
await p.goto('http://localhost:8123/vitralia/');const c=await cx.newCDPSession(p);const tq=(t,x,y)=>c.send('Input.dispatchTouchEvent',{type:t,touchPoints:t==='touchEnd'?[]:[{x,y}]});
const at=()=>p.evaluate(()=>({...VIT.J.p.at,pe:VIT.J.p.pecas,d:VIT.J.d,dica:document.getElementById('dica').textContent}));
await p.tap('#bJogar');await p.waitForTimeout(300);const a0=await at();
await tq('touchStart',200,500);for(let i=1;i<=6;i++){await tq('touchMove',200+i*6,500);await p.waitForTimeout(16)}await tq('touchEnd');const a1=await at();
await tq('touchStart',200,400);for(let i=1;i<=6;i++){await tq('touchMove',200,400+i*20);await p.waitForTimeout(20)}await tq('touchEnd');await p.waitForTimeout(900);const a2=await at();
await tq('touchStart',200,500);await p.waitForTimeout(40);await tq('touchEnd');const a3=await at();
for(const [n,a] of Object.entries({inicio:a0,arrastou:a1,soltou:a2,girou:a3}))console.log(n,a.f,'x',a.x,'r',a.r,'peças',a.pe,a.dica);
// arrasto lento para baixo não pode soltar a peça
await tq('touchStart',200,300);for(let i=1;i<=14;i++){await tq('touchMove',200,300+i*8);await p.waitForTimeout(40)}await p.waitForTimeout(60);await tq('touchEnd');const a4=await at();console.log('lento',a4.y,a4.pe);
for(const i of (process.argv[2]||'0,1,4,5,13,16,19,27,39').split(',').map(Number)){
 const r=await p.evaluate(async i=>{const espera=ms=>new Promise(r=>setTimeout(r,ms));VIT.comeca('fase',i);const R=Regras;let n=0;const f=R.FASES[i];while(VIT.tela==='jogo'&&n++<4000){const J=VIT.J;if(J.acabou||J.anima||J.fila.length||!J.p.at){await espera(16);continue}
  const conf=JSON.stringify(J.gd)===JSON.stringify(J.p.g);if(!conf)return 'tela diferente da regra na peça '+J.p.pecas;const est=R.feito(J.p,f);
  let best=null;for(let g=0;g<4;g++)for(let x=-1;x<8;x++){const t={...J.p.at,r:g,x,y:Math.min(J.p.at.y,1)};if(J.p.bate(t))continue;const k=J.p.copia();k.at=t;k.at=k.pouso();k.fixa();let h=0,bu=0;for(let a=0;a<8;a++){let v=0;for(let y=0;y<15;y++){if(k.g[y][a]){if(!v){v=1;h+=(15-y)**1.4}}else if(v)bu++}}const s=-h-bu*9+(R.feito(k,f)-est)*4-(k.fim?999:0);if(!best||s>best.s)best={s,t}}
  if(!best){VIT.larga();continue}J.p.at=best.t;VIT.larga();if(J.p.pecas>300)return 'demorou'}
  return VIT.tela+' '+document.getElementById('fimT').textContent+' | '+VIT.J.p.pecas},i);console.log('fase',i+1,r);await p.waitForTimeout(3200);if(i===1)await p.screenshot({path:'/tmp/s-fim.png'})}
const d=[];for(const m of ['fim','dia','calma']){await p.evaluate(m=>VIT.comeca(m),m);await p.waitForTimeout(300);await p.evaluate(()=>VIT.J.p.at.f&&VIT.larga());await p.waitForTimeout(500);await p.screenshot({path:`/tmp/s-${m}.png`});}
await p.evaluate(()=>{const J=VIT.J;for(let i=0;i<60&&!J.p.fim;i++){J.p.at=J.p.pouso();J.p.fixa()}});console.log('calma 60 no meio',await p.evaluate(()=>[VIT.J.p.fim,VIT.J.p.altura()]));
await p.evaluate(()=>{VIT.comeca('fim')});await p.waitForTimeout(200);await p.evaluate(()=>VIT.larga());await p.waitForTimeout(500);await p.reload();await p.waitForTimeout(500);console.log('continua:',await p.textContent('#sFim'));await p.tap('[data-modo=fim]');await p.waitForTimeout(300);console.log(await p.evaluate(()=>[VIT.J.modo,VIT.J.p.pecas]));await p.tap('#bPausa');await p.waitForTimeout(200);await p.screenshot({path:'/tmp/s-pausa.png'});
console.log('erros',er);await b.close()})()
