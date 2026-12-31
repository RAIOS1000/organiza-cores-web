# Vitrine de jogos

Site publicado em https://vitrine-de-jogos.netlify.app (projeto `vitrine-de-jogos` no Netlify).

- `site/` é exatamente o que vai para o ar: a vitrine na raiz e um jogo por pasta.
- `preparar.py` ajusta os jogos para esse endereço. Rode depois de copiar uma versão nova de um jogo para `site/<pasta>/`.
- Este ramo (`netlify`) é a fonte do site. O ramo `gh-pages` só mantém o endereço antigo, que leva para o novo.

## Senha de entrada

- A Vitrine inteira pode pedir senha. A conferência é no servidor: `netlify/edge-functions/portaria.js` barra todo pedido sem o passe (cookie assinado, vale 1 ano por aparelho) e devolve a tela da senha com código 401. `netlify/functions/entrada.mjs` confere a senha e entrega o passe.
- O responsável define, troca ou desliga a senha em `/entrada/`, provando quem é com a senha de responsável da Pracinha. A senha fica só embaralhada, no Netlify Blobs (`entrada`/`config`). Nunca escreva senha neste repositório nem em conversa.
- Ficam abertos: `/pracinha/` (tem senhas próprias, e os avisos abrem direto nela), privacidade, ícones e manifestos.
- PUBLICAR sempre com o ramo inteiro (`netlify/`, `package.json`, `netlify.toml` e `site/`). Só `site/` + `netlify.toml` deixaria tudo aberto; por isso `netlify/confere.mjs` para a publicação se faltar algo.
- Com a senha ligada, conferir um jogo sem o passe responde 401: é o certo. Para conferir se cada pasta está no ar, use `/<jogo>/manifest.webmanifest` ou `/<jogo>/icon-192.png`, que respondem 200.
- Testes: `npm i`, `node ferramentas/entrada/local.mjs` e, em outra janela, `node ferramentas/entrada/testa.cjs`.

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
- Rei da Pipa, controle (31/12/2026): a pipa vai para onde o dedo está e soltar o dedo com as linhas cruzadas dá o puxão, que recarrega em 1 s. Medir com `ferramentas/novos/pipa-robos.cjs`.
- Metas (Pipa, Falta, Grau e Bairro): `metas` e `titulos` na definição de cada jogo; `base.js` mostra três por vez e guarda em `novos.metas.<id>` a posição na lista, então só acrescente no fim.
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

## Pula Pandeiro

- `site/pula-pandeiro/`: jogo de ritmo de um toque com editor de fases (na vitrine desde 25/12/2026). Tudo é medido em batidas: 4 casas valem 1 batida, então a fase fica no compasso em qualquer andamento.
- `fisica.js` tem as regras, o robô que procura caminho e o código de compartilhar. `fases.js`, `fases2.js` e `fases3.js` têm os 24 folhetos (3 volumes), `musica.js` e `musicas2.js` as 23 músicas, `cenarios.js` e `cenarios2.js` os 16 cenários, `arte.js` as peças e formas, `visual.js` chapéus, rastros e quedas, `jogo.js` as telas e a corrida, `editor.js` a mesa, `gera.js` cria fases por número (desafios), `desafios.js`, `premios.js` (tostões, Barraca, missões, Álbum) e `ajuda.js` (primeiros passos, som, cópia do progresso).
- Volume 1 do cordel (31/12/2026): toca no andamento próprio de cada música ou perto dele e usa as frases `L` de `fases.js`, com mais folga que as `Q` (os volumes 2 e 3 seguem com `Q`). Medir com `node ferramentas/pula-pandeiro/cordel.cjs`: robô que erra 55 e 80 ms e corrige pipa e peteca com atraso.
- A ordem de `TIPOS`, `SONGS`, `MUNDOS`, `PELES` e das fases entra nos códigos e no que as pessoas têm salvo: só acrescente no fim.
- Mudou desenho de camada em cenário: gere de novo `TIRA` com `Cen.tiras()`. Mudou o gerador: `gera-confere.cjs`. Mudou prêmios ou preços: `premios.cjs`.
- Mudou regra ou fase: `node ferramentas/pula-pandeiro/confere.cjs [número]` confere se dá para passar, se as 3 estrelas são alcançáveis e a folga de cada toque. Mudou música: `mixa.cjs`. Ícones e imagens da vitrine: `icones.cjs` e `vitrine.cjs`.

Pula Pandeiro 6 (Outro Mundo): quatro formas próprias em fisica.js (prisma troca de cor e só atravessa a parede de luz igual, `luzA`/`luzB`; gêmeos abrem e fecham em espelho; satélite gira sozinho e o toque inverte; dobra salta entre três trilhos). futuro.js tem os 4 mundos (16 a 19; céu em WebGL, com desenho 2D de reserva), as peças e as formas; futuro.css pinta os menus (`body.futuro` na tela inicial e no jogo, `body.iris` nas telas de dentro). As fases 25 a 32 (fases4.js) saem de `compor.cjs`; as frases prontas do editor, de `frases-futuro.cjs`; `Gera.fase(..., { futuro: true })` faz desafio, sem fim e mapa gigante nesses mundos (desafio do dia, a partir de 2027). Código de fase com peça nova começa com `PP3.`; PP1 e PP2 continuam abrindo. Desde a 6.1, as fases do jogo têm paradas (`J.leve` em jogo.js: a cada 12 ou 16 batidas; desligam em Ajustes, "Caiu, volta do começo") e `folga` em compor.cjs diz quanto cada fase perdoa.

Pula Pandeiro 5: mapas de até cerca de 15 minutos (`LARGO` e `MAX` em fisica.js), "Mapa gigante" (`gigante` em jogo.js) e "Crescer o mapa" (`crescer` em editor.js) usam `Gera.fase`; mapas do jogador com mais de 250 batidas têm paradas (`J.longo`, guardadas em `minhas[].parada`) e trocam de música a cada 192 batidas (`Mus.roda`); mapa grande é mandado como arquivo .txt. Reflexo, raios e brilho ficam em luz.js, com níveis Leve, Bonito e Máximo (automático desce sozinho). Testes: `paradas.cjs` e `cresce.cjs`.
- Regra dos desenhos: peça da jogada tem borda clara e tinta forte; paisagem é desbotada (`BRUMA` em `cenarios.js`) para nunca parecer perigo.
- Ao mudar qualquer arquivo, aumente o número em `CACHE` no `sw.js`.

## Rota Brasil

- `site/atlas-gt/index.html`: Atlas GT (antigo Rota Brasil), corrida pelas capitais do Brasil e cidades do mundo, um arquivo só. `site/rota-brasil/` só leva ao endereço novo.
- O código fica em `ferramentas/rota-brasil/`. As cidades são dados em `src/fases.js`. Para gerar: `npm i && node build.mjs`, depois copie `dist/index.html` para `site/atlas-gt/` e aumente o número em `CACHE` no `sw.js`.
- Testes: `node uso.cjs` (teclado, toque, salvamento) e, para medir a dificuldade, `npx esbuild src/robo-teste.js --bundle --format=iife --outfile=/tmp/dedo.js && node mede.cjs normal` (robôs que dirigem com atraso de reação).

## Pracinha (bate-papo com vídeo)

- Não mora neste ramo: é o projeto `pracinha-vitrine` do Netlify, com servidor e banco próprios. O `site/_redirects` repassa `/pracinha/` para lá; não apague essa linha nem crie `site/pracinha/`.
- O código está em `/mnt/project-files/pracinha/` (e o endereço de publicação, no README de lá).
