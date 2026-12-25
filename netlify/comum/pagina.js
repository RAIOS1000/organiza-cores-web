// Tela da senha. Vai no próprio endereço pedido: ao acertar, a página recarrega e abre o jogo certo.
const TURMA = `<div class="turma" aria-hidden="true"><img src="/img/robo.webp" alt=""><img src="/img/moni.webp" alt=""><img src="/img/fruta.webp" alt=""></div>`;
const PEDE = `<p>Os jogos estão aqui dentro. Escreva a senha para entrar.</p>
${TURMA}
<form><label>Senha<input name="senha" type="password" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="100" required></label>
<label class="ver"><input type="checkbox">Mostrar a senha</label>
<p class="recado" role="alert"></p><button>Entrar</button></form>
<p>Este aparelho fica liberado depois da primeira vez.</p><a href="/entrada/">Sou o responsável</a>
<script src="/entrada/envia.js"></script><script>
const f=document.querySelector("form"),s=f.senha,m=f.querySelector(".recado"),b=f.querySelector("button");
f.querySelector("[type=checkbox]").onchange=e=>{s.type=e.target.checked?"text":"password"};
f.onsubmit=async e=>{e.preventDefault();b.disabled=true;m.textContent="";try{await manda({op:"entrar",senha:s.value});location.reload()}catch(x){m.textContent=x.message;b.disabled=false;s.select()}};
</script>`;
const FORA = `<p>A entrada está fora do ar por um instante. Espere um minuto e tente de novo.</p>
${TURMA}
<form><button>Tentar de novo</button></form><script>document.querySelector("form").onsubmit=e=>{e.preventDefault();location.reload()}</script>`;
export const pagina = (fora) => `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#ff7a59"><title>Vitrine de jogos</title><link rel="stylesheet" href="/entrada/estilo.css"></head>
<body><main><h1>Vitrine de jogos</h1>
${fora ? FORA : PEDE}
</main></body></html>`;
