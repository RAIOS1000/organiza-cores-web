# Vitrine de jogos

Site publicado em https://vitrine-de-jogos.netlify.app (projeto `vitrine-de-jogos` no Netlify).

- `site/` é exatamente o que vai para o ar: a vitrine na raiz e um jogo por pasta.
- `preparar.py` ajusta os jogos para esse endereço. Rode depois de copiar uma versão nova de um jogo para `site/<pasta>/`.
- Este ramo (`netlify`) é a fonte do site. O ramo `gh-pages` só mantém o endereço antigo, que leva para o novo.

## Botão "Vitrine"

- Todo jogo tem na tela inicial um botão "Vitrine" que volta para a página dos jogos. `preparar.py` coloca o botão (configurado em `vitrine_botao.py`) em robo, monstrinho, guardiao, organiza-cores, junta-fruta, vitralia, universo e pack-rush: rode depois de copiar qualquer um deles. Missão Molhada, `novos/`, `mais-cinco/` e o Atlas GT têm o botão no próprio código.
- Jogo novo: acrescente uma linha em `vitrine_botao.py`.

## Jogos que não vieram do endereço antigo

- `site/pack-rush/`: versão 6, jogo de ação (a versão da mochila está no histórico). `regras.js` tem as regras sem tela (equilíbrio em `V`, `TIPOS` e `SEMENTE`), `desenho.js` a arena, `textos.js` português e inglês, `jogo.js` as telas e o dedo. Testes em `ferramentas/pack-rush/`: `robo.cjs` joga todas as fases, `F=7 node semente.cjs` escolhe a semente de uma fase, `PARTE=1 PORTA=8121 node ver.cjs` testa por toque (partes 1 a 3). Ao mudar qualquer arquivo, aumente o número em `CACHE` no `sw.js`.
- `site/missao-molhada/`: refeito do zero em 22/12/2026 (versão 2, em pé, 30 fases). `motor.js` tem as regras, `fases.js` as fases, `jogo.js` as telas, `arte.js` e `cenas.js` os desenhos, `som.js` a música. Depois de mexer nas fases, rode `node ferramentas/robo-molhada.cjs 14` para medir a dificuldade. Ao mudar qualquer arquivo, aumente o número em `CACHE` no `sw.js`. `?livre=1` abre todas as fases.
- Só com link na vitrine: Mestre do Claude (pgalsom.netlify.app/mestre-claude/), Guardiões do Espaço (site próprio, pede senha) e Uma vela contra Drácula (ondatsu.netlify.app/testar).

## Protótipos dos cinco jogos novos

- `site/novos/`: Rei da Pipa, Capivara Lógica, Falta de Craque, Entrega no Grau e Pinta o Bairro, com uma página para dar notas. Aparecem na vitrine desde 22/12/2026, marcados como versão de teste.
- `base.js` tem o que os jogos de ação dividem (toque, som, recorde, telas). O Capivara usa `capilogica.js` (regras e dicas) e `capifases.js`, gerado por `node ferramentas/gera-capivaras.cjs`.
- Ao mudar qualquer arquivo, aumente o número em `CACHE` no `sw.js`.

## Mais cinco jogos (segundo lote)

- `site/mais-cinco/`: Rastro do Curupira, Tatu Guloso, Mico no Cipó, Elevador do Zé e Grande Prêmio da Tampinha, com uma página para dar notas. Na vitrine desde 23/12/2026, marcados como versão de teste.
- `base.js` tem o que os cinco dividem (toque, som, recorde, telas, resolução que se adapta ao celular). Cada jogo é um `.html` e um `.js`. O progresso fica no navegador com o prefixo `mais5.`.
- Os robôs que mediram a dificuldade estão na pasta de arquivos do projeto, em `mais-cinco-jogos/testes/`.
- Ao mudar qualquer arquivo, aumente o número em `CACHE` no `sw.js`.

## Universo com Defeito

- `site/universo/`: jogo com conhecimentos escolares (10 setores, 30 chamados, álbum de desastres e Plantão sem fim). Está na vitrine desde 22/12/2026.
- `mundo.js` tem as contas e todos os textos, `cenas.js` os desenhos e `jogo.js` as telas. Depois de mexer nas regras, rode `node ferramentas/testa-universo.cjs`: confere se todo chamado tem solução.
- Ao mudar qualquer arquivo, aumente o número em `CACHE` no `sw.js`.

## Vitrália

- `site/vitralia/`: blocos de vidro que caem e formam placas; linha completa estilhaça as placas inteiras e acende vitrais sacros (12 vitrais de 4 fases, sem fim, do dia, sem pressa). Na vitrine desde 22/12/2026.
- `regras.js` tem as regras e as fases, `sacro.js` os doze vitrais sacros (desenho, texto, leitura e música), `vitrais.js` a oficina que monta e acende, `som.js` a música e `jogo.js` as telas.
- Depois de mexer nas regras ou fases: `node ferramentas/testa-vitralia.cjs 12 par` (robôs jogam tudo e sugerem a tabela PAR das estrelas). Tela: `node ferramentas/tela-vitralia.cjs 0,1,4`.
- Ao mudar qualquer arquivo, aumente o número em `CACHE` no `sw.js`.

## Rota Brasil

- `site/atlas-gt/index.html`: Atlas GT (antigo Rota Brasil), corrida pelas capitais do Brasil e cidades do mundo, um arquivo só. `site/rota-brasil/` só leva ao endereço novo.
- O código fica em `ferramentas/rota-brasil/`. As cidades são dados em `src/fases.js`. Para gerar: `npm i && node build.mjs`, depois copie `dist/index.html` para `site/atlas-gt/` e aumente o número em `CACHE` no `sw.js`.
- Testes: `node uso.cjs` (teclado, toque, salvamento) e, para medir a dificuldade, `npx esbuild src/robo-teste.js --bundle --format=iife --outfile=/tmp/dedo.js && node mede.cjs normal` (robôs que dirigem com atraso de reação).

## Pracinha (bate-papo com vídeo)

- Não mora neste ramo: é o projeto `pracinha-vitrine` do Netlify, com servidor e banco próprios. O `site/_redirects` repassa `/pracinha/` para lá; não apague essa linha nem crie `site/pracinha/`.
- O código está em `/mnt/project-files/pracinha/` (e o endereço de publicação, no README de lá).
