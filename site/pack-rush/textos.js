// Todos os textos do jogo, em português e inglês.
const TX = {
  pt: {
    onda: 'Onda', faltam: (n) => 'Faltam ' + n, bomba: 'Bomba', gelo: 'Gelo', barreira: 'Barreira',
    nomes: {
      cafe: ['Cafezinho', 'Garrafa', 'Prensa', 'Caldeira', 'Canhão de café'],
      chinelo: ['Chinelo', 'Chinelos', 'Bumerangue', 'Chinelo drone', 'Míssil da vovó'],
      escudo: ['Crachá', 'Distintivo', 'Escudo', 'Barreira blindada', 'Domo'],
      cristal: ['Quartzo', 'Safira', 'Rubi', 'Esmeralda', 'Cristal supremo']
    },
    faz: {
      cafe: (n) => `Tiro rápido. Vizinhos atacam ${12 * n}% mais rápido.`,
      chinelo: (n) => `Quica em ${n + 2} inimigos. Dobro de dano em sinos.`,
      escudo: (n) => `Empurra a fila. Vizinhos batem ${12 * n}% mais forte.`,
      cristal: (n) => `Fura pastas. Vizinhos ganham ${8 * n}% de golpe duplo.`
    },
    nivel: 'nível', vender: (v) => 'Vender ' + v, solte: (v) => `Solte aqui para vender por ${v} moedas`,
    resumo: (p, e) => `Balcão aguenta <em>${e}</em>. Toque numa arma para ver o que ela faz.`,
    comeca: (o) => 'Começar onda ' + o, trocar: 'Trocar', comprado: 'Comprado',
    semMoedas: 'Faltam moedas. Vença ondas ou venda um item.', cheia: 'Mochila cheia. Junte dois iguais ou abra um bolso.',
    certeza: (v) => `Toque de novo para abrir por ${v} moedas`, vizinho: 'Abra primeiro um bolso ao lado', maximo: 'Este já está no nível máximo',
    soLuta: 'Mate inimigos para carregar', carregou: (k) => k + ' pronta! Toque no botão', carregouM: (k) => k + ' pronto! Toque no botão',
    vazia: 'O Caramelo precisa de pelo menos uma arma',
    tut: { toca: 'Toque nos papéis! Não deixe chegarem ao balcão', junta: 'Arraste um café para cima do outro. Dois iguais viram um mais forte!', compra: 'Compre mais uma arma para o Caramelo', comeca: 'Pronto! Toque em começar', bomba: 'Ficou apertado? Toque na Bomba', vizinho: 'Dica: arma encostada no café atira mais rápido' },
    historia: ['A papelada quer invadir!', 'Papéis furiosos vêm em fila até o balcão do Caramelo. Se muitos chegarem, vocês perdem.', 'O Caramelo atira sozinho. Você ajuda tocando nos papéis.', 'Defender o balcão'],
    balcao: 'Balcão', novidade: 'Novidade', vamos: 'Continuar',
    nov: { 1: ['Você ganhou outro café', 'Tudo o que está na mochila é arma do Caramelo. Junte os dois cafés para atirar mais forte.'], 2: ['Você ganhou um chinelo', 'Ele bate e quica no próximo. E a loja abriu: use suas moedas para comprar mais armas.'], 3: ['Você ganhou a bomba', 'Ela machuca todos de uma vez. Matar inimigos carrega de novo.'], 4: ['Você ganhou o gelo', 'Ele para a fila por um instante. E agora dá para abrir os cadeados e ter mais espaço.'], 5: ['Você ganhou a barreira', 'Ela protege o balcão. E as gemas compram treinos para o Caramelo, no botão azul lá em cima.'] },
    verbo: { cafe: 'atira rápido', chinelo: 'quica', escudo: 'empurra', cristal: 'tiro forte' },
    pular: 'Pular', entendi: 'Entendi',
    chega: { sino: ['Sinos na fila', 'São rápidos. O chinelo acerta em dobro.'], pasta: ['Pastas grossas', 'Café e chinelo fazem metade. Use cristal e escudo.'], envelope: ['Envelopes', 'Quando abrem, saltam dois papéis.'], carimbo: ['Chefe: Carimbão', 'Bate forte e chama papéis. Guarde a bomba.'], dragao: ['Chefe: Dragão da Papelada', 'O último da fila. Use tudo o que tiver.'] },
    venceu: (o) => `Onda ${o} vencida!`, escolha: 'Escolha um prêmio para levar', fimT: 'Plantão cumprido!',
    fimP: 'Você derrotou o Dragão da Papelada. Escolha um prêmio e entre na hora extra: fica cada vez mais difícil e só dá para perder uma vez.',
    p: { item: (n, l) => [n, 'Item de nível ' + l + ' para a mochila'], moedas: (q) => [q + ' moedas', 'Para gastar na loja'], reforco: (q) => ['Escudo +' + q, 'Vale até o fim deste plantão'], poderes: () => ['Poderes carregados', 'Bomba, gelo e barreira prontos'], bolso: () => ['Mais um bolso', 'Abre um espaço na mochila'] },
    perdeu: 'A fila passou!', perto: (n) => (n === 1 ? 'Faltava só 1 inimigo.' : `Faltavam ${n} inimigos.`),
    dica: { sino: 'Os sinos passaram: o chinelo acerta neles em dobro.', pasta: 'As pastas passaram: cristal e escudo furam pasta.', envelope: 'Os envelopes passaram: o escudo empurra os papéis que saltam.', papel: 'Junte mais itens iguais e encoste as armas no café.', carimbo: 'Guarde a bomba e a barreira para o Carimbão.', dragao: 'Guarde a bomba e a barreira para o Dragão.' },
    chance: 'Segunda chance', chanceD: 'Escudo cheio e uma bomba. Só uma vez por plantão.', denovo: 'Arrumar a mochila e tentar de novo', mantem: 'Você fica com os itens e as moedas.',
    fimExtra: 'Fim do plantão', chegou: (o, m) => `Você chegou à onda ${o}. Recorde: ${m}.`, novo: 'Novo plantão', novoCert: 'Toque de novo: isto apaga a partida atual',
    pausa: 'Pausa', continuar: 'Continuar', som: 'Som', musica: 'Música', sim: 'ligado', nao: 'desligado', simF: 'ligada', naoF: 'desligada', idioma: 'English', ajuda: 'Como jogar', outros: 'Outros jogos', recorde: (m) => 'Maior onda vencida: ' + m,
    treino: 'Treino do Caramelo', treinoP: 'As gemas ficam com você mesmo em um novo plantão.', tr: { escudo: ['Escudo', '+15 de escudo'], apito: ['Apito', '+25% de dano no toque'], moedas: ['Bolso cheio', '+12 moedas ao começar'], faro: ['Faro', '+3% de golpe duplo'] }, cheio: 'Máximo', fechar: 'Fechar',
    como: ['Dois itens iguais viram um mais forte. O nível 5 é o máximo.', 'O café deixa os vizinhos mais rápidos (bolinha laranja).', 'O escudo deixa os vizinhos mais fortes (verde) e protege o posto.', 'O cristal dá golpe duplo aos vizinhos (rosa) e fura pastas.', 'O chinelo quica e acerta sinos em dobro.', 'Na onda, toque nos inimigos para apitar e use a bomba, o gelo e a barreira.']
  },
  en: {
    onda: 'Wave', faltam: (n) => n + ' left', bomba: 'Bomb', gelo: 'Freeze', barreira: 'Barrier',
    nomes: {
      cafe: ['Espresso', 'Thermos', 'Press', 'Boiler', 'Coffee cannon'], chinelo: ['Flip-flop', 'Flip-flops', 'Boomerang', 'Drone flip-flop', "Grandma's missile"],
      escudo: ['Badge', 'Gold badge', 'Shield', 'Armored wall', 'Dome'], cristal: ['Quartz', 'Sapphire', 'Ruby', 'Emerald', 'Supreme crystal']
    },
    faz: { cafe: (n) => `Fast shots. Neighbors attack ${12 * n}% faster.`, chinelo: (n) => `Bounces to ${n + 2} enemies. Double damage to bells.`, escudo: (n) => `Pushes the line back. Neighbors hit ${12 * n}% harder.`, cristal: (n) => `Pierces folders. Neighbors get ${8 * n}% double hits.` },
    nivel: 'level', vender: (v) => 'Sell ' + v, solte: (v) => `Drop here to sell for ${v} coins`,
    resumo: (p, e) => `Desk holds <em>${e}</em>. Tap a weapon to see what it does.`,
    comeca: (o) => 'Start wave ' + o, trocar: 'Reroll', comprado: 'Bought',
    semMoedas: 'Not enough coins. Win waves or sell an item.', cheia: 'Backpack full. Merge a pair or open a pocket.',
    certeza: (v) => `Tap again to open for ${v} coins`, vizinho: 'Open a pocket next to it first', maximo: 'Already at max level',
    soLuta: 'Defeat enemies to charge it', carregou: (k) => k + ' ready! Tap the button', carregouM: (k) => k + ' ready! Tap the button',
    vazia: 'Put at least one item in the backpack',
    tut: { toca: 'Tap the papers! Do not let them reach the desk', junta: 'Drag one coffee onto the other. Two of a kind make a stronger one!', compra: 'Buy Caramelo another weapon', comeca: 'Ready! Tap start', bomba: 'Too many? Tap the Bomb', vizinho: 'Tip: a weapon next to the coffee shoots faster' },
    historia: ['Paperwork is invading!', 'Angry papers march toward the desk. If too many get there, you lose.', 'Caramelo shoots on his own. You help by tapping the papers.', 'Defend the desk'],
    balcao: 'Desk', novidade: 'New', vamos: 'Continue',
    nov: { 1: ['You got another coffee', 'Everything in the backpack is a weapon. Merge the two coffees to shoot harder.'], 2: ['You got a flip-flop', 'It hits and bounces to the next one. And the shop is open: spend your coins on more weapons.'], 3: ['You got the bomb', 'It hurts everyone at once. Defeating enemies charges it again.'], 4: ['You got the freeze', 'It stops the line for a moment. And now you can open locks to get more space.'], 5: ['You got the barrier', 'It protects the desk. And gems buy training for Caramelo, with the blue button at the top.'] },
    verbo: { cafe: 'fast shots', chinelo: 'bounces', escudo: 'pushes', cristal: 'big shot' },
    pular: 'Skip', entendi: 'Got it',
    chega: { sino: ['Bells in line', 'They are fast. Flip-flops hit them twice as hard.'], pasta: ['Thick folders', 'Coffee and flip-flops do half. Use crystal and shield.'], envelope: ['Envelopes', 'Two papers jump out when they open.'], carimbo: ['Boss: Big Stamp', 'Hits hard and calls papers. Save your bomb.'], dragao: ['Boss: Paperwork Dragon', 'The last in line. Use everything you have.'] },
    venceu: (o) => `Wave ${o} cleared!`, escolha: 'Choose one reward', fimT: 'Shift complete!', fimP: 'You beat the Paperwork Dragon. Pick a reward and start overtime: it keeps getting harder and you can only lose once.',
    p: { item: (n, l) => [n, 'A level ' + l + ' item for the backpack'], moedas: (q) => [q + ' coins', 'To spend in the shop'], reforco: (q) => ['Shield +' + q, 'Lasts until this shift ends'], poderes: () => ['Powers charged', 'Bomb, freeze and barrier ready'], bolso: () => ['One more pocket', 'Opens a space in the backpack'] },
    perdeu: 'They got through!', perto: (n) => (n === 1 ? 'Only 1 enemy was left.' : `${n} enemies were left.`),
    dica: { sino: 'The bells got through: flip-flops hit them twice as hard.', pasta: 'The folders got through: crystal and shield pierce them.', envelope: 'The envelopes got through: shields push the papers back.', papel: 'Merge more pairs and keep weapons next to the coffee.', carimbo: 'Save the bomb and barrier for the Big Stamp.', dragao: 'Save the bomb and barrier for the Dragon.' },
    chance: 'Second chance', chanceD: 'Full shield and a bomb. Once per shift.', denovo: 'Fix the backpack and try again', mantem: 'You keep your items and coins.',
    fimExtra: 'Shift over', chegou: (o, m) => `You reached wave ${o}. Best: ${m}.`, novo: 'New shift', novoCert: 'Tap again: this erases the current run',
    pausa: 'Paused', continuar: 'Continue', som: 'Sound', musica: 'Music', sim: 'on', nao: 'off', simF: 'on', naoF: 'off', idioma: 'Português', ajuda: 'How to play', outros: 'Other games', recorde: (m) => 'Best wave cleared: ' + m,
    treino: "Caramelo's training", treinoP: 'Gems stay with you even in a new shift.', tr: { escudo: ['Shield', '+15 shield'], apito: ['Whistle', '+25% tap damage'], moedas: ['Full pockets', '+12 starting coins'], faro: ['Nose', '+3% double hits'] }, cheio: 'Max', fechar: 'Close',
    como: ['Two of a kind make a stronger item. Level 5 is the max.', 'Coffee makes neighbors faster (orange dot).', 'The shield makes neighbors stronger (green) and protects the post.', 'The crystal gives neighbors double hits (pink) and pierces folders.', 'The flip-flop bounces and hits bells twice as hard.', 'During a wave, tap enemies to whistle, and use the bomb, freeze and barrier.']
  }
};
