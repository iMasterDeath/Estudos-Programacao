const nome = ['Cotoco', 'Silva', 'Santos'];

// For Classico:
for (let i = 0; i < nome.length; i++) {
    console.log(nome[i]);
}

console.log('--------')


// For IN
for (let i in nome) {
    console.log(nome[i]);
}

console.log('--------')

// For OF
for (let valor of nome) {
    console.log(valor)
}

console.log('--------')

// For Each
nome.forEach(function(valor, indice, array) {
    console.log(valor, indice, array);
});

// For Classico - geralmente com iteraveis (array ou strings)
// For IN - retorna o indice ou chave (string, array ou objetos)
// For OF - retorna o valor em si (iteraveis, arrays ou strings)