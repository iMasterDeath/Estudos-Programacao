const pessoa = {
    nome: 'Joao',
    sobrenome: 'Silva',
    idade: 30,
    endereco: {
        rua: 'Av Brasil',
        numero: 320
    }
};

// Atribuicao via desestruturacao:
const { nome, sobrenome, endereco: { rua, numero} } = pessoa;
console.log(nome, sobrenome, rua, numero)