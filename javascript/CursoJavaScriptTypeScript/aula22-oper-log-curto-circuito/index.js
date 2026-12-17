/*  

&& -> false && true -> false "o valor mesmo"

|| -> true || false -> true (vai retornar o valor verdadeiro)
false (literal)
FALSY abaixo:
0
'' "" ``
null / undefined
NaN
*/

// -------------------------------------------------------------------- //

// Referente ao &&

console.log('Irineu Souza' && true && NaN); // vai retornar NaN


console.log('Irineu' && 'Joao')  // vai retornar Joao
console.log('Irineu' && NaN && 'Joao')  // vai retornar NaN

// Exemplo de uso pratico:


function falaOi () {
    return 'Oi';
}

let vaiExecutar = true;

console.log(vaiExecutar && falaOi());

// nesse caso vai avaliar em verdadeiro o vaiExecutar vai passar pra funcao que a proxima e vai executar a funcao normal, retornando > oi <

// -------------------------------------------------------------------- //
// precisa apenas de 1 expressao verdadeira para retornar verdadeiro

// Referente ao ||

console.log(0 || false || null || 'Joao Silva' || true);

const corUsuario = null;
const corPadrao = corUsuario || 'preto';

console.log(corPadrao);


const a = 0;
const b = null;
const c = 'false'; // avaliado em verdadeiro em JS
const d = false;
const e = NaN;

console.log(a || b || c || d || e);

// vai retornar o 'false' pq ele tem valor, se nao seria retornado o NaN
// -------------------------------------------------------------------- //