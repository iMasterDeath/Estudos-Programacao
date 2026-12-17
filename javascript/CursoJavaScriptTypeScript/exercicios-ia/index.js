/*
Escreva uma funcao que recebe 2 numeros e retorna o maior deles

function max(a, b) {
    if(a > b) {
        return a;
    } else {
        return b;
    }
}

console.log(max(15, 42))
*/

/*
// Exercicio 01 
// Contar itens de um array com for...of

const alimentos = ['Refrigerante', 'Cafe', 'Hamburguer', 'Torrada']

for (let itens of alimentos) {
    console.log(itens)
};

console.log(alimentos.length)

-----------------------------------------------------------

// Exercicio 02
// Filtrar números maiores que 10

const numeros = [4, 16, 3, 21, 9];

for (let itens of numeros) {
    if (itens > 10) {
        console.log(itens)
    }
}

-----------------------------------------------------------

// Exercicio 03 
// Ler propriedades de um objeto com for...in

const carro = { marca: 'Honda', ano: 2020, cor: 'Preta'};

for (let tudo in carro) {
    console.log(tudo, carro[tudo])
}

// Exercicio 04 -
// Somar valores de um array

const precos = [10, 25, 15, 30, 50];

let total = 0;
for (let i = 0; i < precos.length; i++) {
    total += precos[i];
};

console.log(total)

-----------------------------------------------------------

// Exercicio 05 -
// Somar valores de um array

const palavras = ['sol', 'computador', 'mesa', 'teclado', 'mouse', 'palavraenormegrandona'];

let contador = 0;

for (let tudo of palavras) {
    if (tudo.length > 5) {
        contador++;
    }
}

console.log(contador)

-----------------------------------------------------------

// Exercicio 06 -
// Percorrer um array de objetos

const produtos = [
    { nome: 'Mouse', preco: 150 },
    { nome: 'Cabo', preco: 30 },
    { nome: 'Fone', preco: 200 }
];

for (let item of produtos) {
    console.log(item.nome, item.preco)

}

*/