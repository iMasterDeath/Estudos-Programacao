const h1 = document.querySelector('.container h1');

const data = new Date();
console.log(data)


// Pega os valores atuais e deixa na constante
const diaSemana = data.getDay();
const diaMes = data.getDate();
const mes = data.getMonth();
const ano = data.getFullYear();
const hora = data.getHours();
const minuto = data.getMinutes();


// converte os valores para a escrita:
function getNomeDiaSemana (diaSemana) {
    switch (diaSemana) {
    case 0:
    return "Domingo";
    case 1:
    return "Segunda-Feira";
    case 2:
    return "Terca-Feira";
    case 3:
    return "Quarta-Feira";
    case 4:
    return "Quinta-Feira";
    case 5:
    return "Sexta-Feira";
    case 6:
    return "Sabado";
}
}

// converte os valores para a escrita:
function getNomeMes (numeroMes) {
    switch (numeroMes) {
    case 0:
    return "Janeiro";
    case 1:
    return "Fevereiro";
    case 2:
    return "Março";
    case 3:
    return "Abril";
    case 4:
    return "Maio";
    case 5:
    return "Junho";
    case 6:
    return "Julho";
    case 7:
    return "Agosto";
    case 8:
    return "Setembro";
    case 9:
    return "Outubro";
    case 10:
    return "Novembro";
    case 11:
    return "Dezembro";
    }
}

const nomeDia = getNomeDiaSemana(diaSemana);
const nomeMes = getNomeMes(mes);

const fraseCompleta = `${nomeDia}, ${diaMes} de ${nomeMes} de ${ano}, ${hora}:${minuto}`;


h1.innerHTML = fraseCompleta; // Joga dentro do h1