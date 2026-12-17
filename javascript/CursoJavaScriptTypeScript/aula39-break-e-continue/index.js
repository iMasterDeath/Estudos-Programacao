// CONTINUE - continua para proxima iteracao

const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9];

for (let numero of numeros) {
    
    if (numero === 2) {
        console.log('Pulei o numero 2')
        continue;
    }


/*
Da pra fazer assim tambem:
    if (numero === 5) {
        continue;
    }

*/  
    console.log(numero);
}

// -------------------------------------------------------
// BREAK - sai do laco

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

for (let number of numbers) {
    if (number === 6) {
        console.log('6 - Encontrado, saindo...')
        break;
    }
    console.log(number);
}

