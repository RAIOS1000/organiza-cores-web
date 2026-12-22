# Vitrine de jogos

Site publicado em https://vitrine-de-jogos.netlify.app (projeto `vitrine-de-jogos` no Netlify).

- `site/` é exatamente o que vai para o ar: a vitrine na raiz e um jogo por pasta.
- `preparar.py` ajusta os jogos para esse endereço. Rode depois de copiar uma versão nova de um jogo para `site/<pasta>/`.
- Este ramo (`netlify`) é a fonte do site. O ramo `gh-pages` só mantém o endereço antigo, que leva para o novo.

## Jogos que não vieram do endereço antigo

- `site/pack-rush/`: feito a partir do "Pack Rush 3". Loja de mentira e painel interno ficam escondidos, e os bônus saem na hora, sem anúncio simulado. O `tailwind.css` é gerado; se mudar classes no HTML, gere de novo com tailwindcss 3.4.17.
- `site/missao-molhada/`: veio do repositório aventura-molhada---jogo (`jogo.html`), agora com recorde guardado.
- Só com link na vitrine: Mestre do Claude (pgalsom.netlify.app/mestre-claude/), Guardiões do Espaço (site próprio, pede senha) e Uma vela contra Drácula (ondatsu.netlify.app/testar).

## Protótipos dos cinco jogos novos

- `site/novos/`: Rei da Pipa, Capivara Lógica, Falta de Craque, Entrega no Grau e Pinta o Bairro, com uma página para dar notas. Aparecem na vitrine desde 22/12/2026, marcados como versão de teste.
- `base.js` tem o que os jogos de ação dividem (toque, som, recorde, telas). O Capivara usa `capilogica.js` (regras e dicas) e `capifases.js`, gerado por `node ferramentas/gera-capivaras.cjs`.
- Ao mudar qualquer arquivo, aumente o número em `CACHE` no `sw.js`.

## Universo com Defeito

- `site/universo/`: jogo com conhecimentos escolares (10 setores, 30 chamados, álbum de desastres e Plantão sem fim). Está na vitrine desde 22/12/2026.
- `mundo.js` tem as contas e todos os textos, `cenas.js` os desenhos e `jogo.js` as telas. Depois de mexer nas regras, rode `node ferramentas/testa-universo.cjs`: confere se todo chamado tem solução.
- Ao mudar qualquer arquivo, aumente o número em `CACHE` no `sw.js`.
