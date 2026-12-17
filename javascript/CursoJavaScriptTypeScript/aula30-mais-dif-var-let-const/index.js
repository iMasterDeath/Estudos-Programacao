const verdadeira = true;

/*

-----------------------------------------
// Let tem escopo de bloco  {... bloco }
// Var so tem escopo de funcao
-----------------------------------------

let nome = 'Irineu'; // criando
var nome2 = 'Irineu'; // criando

if (verdadeira) {
    let nome = 'Joao'; // criando
    var nome2 = 'Alberto'; // redeclarando

    if (verdadeira) {
        var nome2 = 'Joao'; // redeclarada
        let nome = 'Outra Coisa';
    }
}

 console.log(nome, nome2);
 
--------------------------------------

function falaOi () {
    
    if (verdadeira) {
        let nome = 'Irineu';
        var sobrenome = 'sobrenome';
    }
    
    console.log(sobrenome);
 }

 falaOi();

 */

 // so ocorre o holsting com a funcao mesmo sem ser constante e nem nada.

let sobrenome = 'sobrenome';
console.log(sobrenome);