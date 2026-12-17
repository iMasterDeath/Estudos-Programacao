/* Exemplo de Atribuicao via desestruturacao:

let a = 'A';  // B
let b = 'B';  // C
let c = 'C';  // A

const letras = [b, c, a];
[a, b, c] = letras;

console.log(a, b, c)

*/

/*

// Exemplo 2:
// operador ...  rest (pra pegar o resto)
// operador ...  spread (distrubuir alguma coisa)
const numeros = [100, 200, 300, 400, 500, 600, 700, 800, 900];
const [um, , tres, , cinco, , sete] = numeros;

console.log(um, tres, cinco, sete)

*/


/* 3 Exemplo:

// Indices            0          2          3
// Indices         0  1  2    0  1  2    0  1  2
const numeros = [ [1, 2, 3], [4, 5, 6], [7, 8, 9] ];

const [, [, , seis]] = numeros;

console.log(seis);
*/

// Indices            0          2          3
// Indices         0  1  2    0  1  2    0  1  2
const numeros = [ [1, 2, 3], [4, 5, 6], [7, 8, 9] ];
const [lista1, lista2, lista3] = numeros;
console.log(lista3[2]);