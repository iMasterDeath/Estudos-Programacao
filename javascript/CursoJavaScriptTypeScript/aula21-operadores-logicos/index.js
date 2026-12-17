/* 

Operadores Logicos

&& -> AND -> E ----> Todas as expressoes precisam ser verdadeiras para retornar true

|| -> OR  -> OU ---> 

!  -> NOT -> NAO -->  nega (inverte) uma expressao
 
*/

const expressaoAnd = true && true && true && true;
const expressaoOr = false || false || true || false;
console.log(expressaoAnd);

const usuario = 'Joao'; // form usuario digitou
const senha = '123456'; // form usuario digitou

const vaiLogar = usuario === 'Joao' && senha === '123456';
console.log(vaiLogar);