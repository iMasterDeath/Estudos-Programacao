/*
const tresHoras = 60 * 60 * 3 * 1000;
const umDia = 60 * 60 * 24 * 1000;
const data = new Date(0 + tresHoras + umDia); // 01/01/1970 Timestamp unix ou epoca unix
*/


/* tem que ter dois parametros se nao ele entende que e igual o de cima

const data = new Date(2019, 3, 20, 15, 14, 59); 
/                ano, mes, dia, hora, minuto, segundo, milesimodesegundo
*/

/*

const data = new Date('2019-04-20 20:15:59.100');
console.log('Dia', data.getDate());
console.log('Mes', data.getMonth() + 1); // Mes comeca do zero
console.log('Ano', data.getFullYear());
console.log('Hora', data.getHours());
console.log('Min', data.getMinutes());
console.log('Seg', data.getSeconds());
console.log('ms', data.getMilliseconds());
console.log('Dia semana', data.getDay()); // 0 - Domingo, 6 - Sabado
console.log((data.toString()));
console.log(Date.now());

*/

function zeroAEsquerda (num) {
    return num >= 10 ? num : `${num}`;
}


function formataData(data) {
   const dia = zeroAEsquerda(data.getDate());
   const mes = zeroAEsquerda(data.getMonth() + 1);
   const ano = zeroAEsquerda(data.getFullYear());
   const hora = zeroAEsquerda(data.getHours());
   const min = zeroAEsquerda(data.getMinutes());
   const seg = zeroAEsquerda(data.getSeconds());

   return `${dia}/${mes}/${ano} ${hora}:${min}:${seg}`
}

const data = new Date();
const dataBrasil = formataData(data);
console.log(dataBrasil)