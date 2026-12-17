// For in -> Le os indices ou chaves do objeto

/*

const pessoa = {
    nome: 'Cotoco',
    sobrenome: 'Souza',
    idade: 30,
};

for (let keys in pessoa) {
    console.log(keys);
}

*/

const pessoa = {
    nome: 'Cotoco',
    sobrenome: 'Souza',
    idade: 30,
};

for (let chave in pessoa) {
    console.log(chave, pessoa[chave]);
}