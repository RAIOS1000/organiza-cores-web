// Melodias originais, compostas para o jogo. Números são graus da escala; - segura a nota, . é pausa. Um grupo por compasso.
// base: R raiz, 5 quinta, 3 terça, 8 oitava. bat: x forte, o fraco. inst: viola, sanfona, flauta, metal, marimba, guitarra, rabeca.
export const MUSICAS2 = {
  guarania: { tom: 50, bpm: 88, div: 6, menor: 1, inst: 'viola', dueto: 1, inst2: 'sanfona', harm: 'viola', acordes: [1, 1, 5, 5, 5, 5, 1, 1, 4, 4, 1, 1, 5, 5, 1, 1],
    a: ['5 - 8 - 9 -', '10 - - 9 8 -', '9 - - 8 7 -', '5 - - - . .', '5 - 7 - 8 -', '9 - - 8 7 -', '8 - - - 5 -', '3 - - - . .', '6 - 8 - 11 -', '10 - 9 - 8 -', '10 - - 9 8 -', '5 - - - . .', '9 - 8 - 7 -', '6 - 5 - 7 -', '8 - - - - -', '8 - . . . .'],
    b: ['10 10 9 10 12 -', '10 - - 8 5 -', '9 9 8 9 11 -', '9 - - 7 5 -', '7 8 9 8 7 5', '7 - - 6 5 -', '8 - 10 - 12 -', '10 - - - . .', '11 10 9 8 6 -', '8 - - 9 10 -', '10 9 8 7 5 -', '8 - - - . .', '7 - 9 - 11 -', '9 - 7 - 5 -', '8 - 5 - 3 -', '1 - - - . .'],
    base: 'R...5.', acomp: '..x.x.', bat: { bumbo: 'x.....', caixa: '..o.o.', chim: 'o.o.oo' } },
  siriri: { tom: 55, bpm: 148, div: 6, inst: 'viola', dueto: 1, inst2: 'viola', harm: 'viola', acordes: [1, 1, 5, 5, 5, 5, 1, 1, 4, 4, 1, 1, 5, 5, 1, 1],
    a: ['5 5 5 6 5 3', '5 - 3 1 - .', '2 2 3 4 3 2', '5 - - 5 - .', '4 4 4 5 4 2', '4 - 2 7 - .', '3 3 4 5 4 3', '1 - - 1 - .', '6 6 6 8 6 4', '6 - 4 6 - .', '5 5 6 5 3 1', '5 - 3 5 - .', '4 4 3 2 3 4', '5 4 3 2 - .', '1 3 5 8 - 5', '1 - . 1 - .'],
    b: ['8 - 8 7 8 9', '8 - 5 3 - .', '7 - 7 6 7 8', '7 - 5 2 - .', '9 - 7 5 7 9', '7 - 5 4 - .', '8 5 3 5 8 10', '8 - - 5 - .', '11 - 8 6 8 11', '10 - 8 6 - .', '8 - 5 3 5 8', '10 - 8 5 - .', '9 7 5 4 5 7', '5 4 2 7 - .', '8 5 3 1 3 5', '1 - . 1 - .'],
    base: 'R..5.5', acomp: 'x.xx.x', bat: { bumbo: 'x..x..', tambor: 'x.oxoo', chim: 'xoxxox', caixa: '...x..' } },
};
