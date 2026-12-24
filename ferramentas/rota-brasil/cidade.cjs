// Usado pelos testes: FASE=cuiaba node ip.cjs ... abre a cidade pedida.
module.exports=async(p,id=process.env.FASE)=>{if(!id)return;await p.evaluate((id)=>{__rota.SV.livre=1;window.__ok=0;__rota.vai(id,()=>window.__ok=1);if(__rota.fase.id===id)window.__ok=1},id);await p.waitForFunction('window.__ok',null,{timeout:90000})};
