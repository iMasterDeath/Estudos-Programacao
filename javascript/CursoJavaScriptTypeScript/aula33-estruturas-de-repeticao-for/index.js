/*
console.log('Linha 0');
console.log('Linha 1');
console.log('Linha 2');
console.log('Linha 3');
console.log('Linha 4');
console.log('Linha 5');


------------------------------------------------

// i - index
for (let i = 0; i <= 10; i++) {
    console.log(`Linha ${i}`);
}

------------------------------------------------

for (let i = 0; i <= 10; i++) {
    const par = i % 2 === 0 ? 'par' : 'impar';
    console.log(i, par)
}

------------------------------------------------

*/

const frutas = ['Maca', 'Pera', 'Uva', 'Banana', 'Abacaxi', 'Pessego', 'Morango'];

console.log(frutas.length)

for (let i = 0; i < frutas.length; i++) {
    console.log(`Indice ${i}`, frutas[i]);
}