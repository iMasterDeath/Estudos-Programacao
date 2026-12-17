// 1. CAPTURAR OS ELEMENTOS DO HTML
// Seleciona o formulário pelo id para vigiar o envio
const form = document.querySelector('#formulario');

// Seleciona a div vazia onde a resposta será exibida
const resultado = document.querySelector('#resultado');


// 2. ESCUTAR O EVENTO DE ENVIO (SUBMIT) DO FORMULÁRIO
form.addEventListener('submit', function (e) {
    // Impede o recarregamento padrão da página ao clicar no botão
    e.preventDefault();
    console.log('clicou');

    // Seleciona os campos de input de peso e altura
    const inputPeso = e.target.querySelector('#peso');
    const inputAltura = e.target.querySelector('#altura');

    // Extrai o texto digitado (.value) e converte para número
    const peso = Number(inputPeso.value);
    const altura = Number(inputAltura.value);

    // Valida se os valores são números válidos (evita campos vazios ou texto)
    if (!peso) {
        resultado.innerHTML = 'Peso inválido!';
        return; // Encerra a execução aqui para não calcular errado
    }

    if (!altura) {
        resultado.innerHTML = 'Altura inválida!';
        return; // Encerra a execução aqui para não calcular errado
    }

    // Calcula o IMC chamando a função responsável pela matemática
    const imc = getImc(peso, altura);

    // Obtém o texto da classificação chamando a função de faixas
    const nivelImc = calculo(imc);

    // Monta a mensagem completa com o valor do IMC e a classificação
    const msg = `Seu IMC é de: ${imc} (${nivelImc}).`;

    // Exibe a mensagem final dentro da div resultado na página
    resultado.innerHTML = msg;
});


// 3. FUNÇÃO QUE CALCULA O IMC
function getImc (peso, altura) {
    // Fórmula: peso dividido pela altura elevada ao quadrado
    const imc = peso / (altura ** 2);
    // Retorna o valor com apenas duas casas decimais
    return imc.toFixed(2);
}


// 4. FUNÇÃO QUE CLASSIFICA O RESULTADO
function calculo (imc) {
    // Comparações em ordem crescente:
    if (imc < 18.5) {
        return 'Abaixo do peso';
    }
    if (imc < 25) {
        return 'Peso Normal';
    }
    if (imc < 30) {
        return 'Sobrepeso';
    }
    if (imc < 35) {
        return 'Obesidade grau 1';
    }
    if (imc < 40) { // Corrigido de 35 para 40
        return 'Obesidade grau 2';
    }
    
    // Qualquer valor igual ou superior a 40 cai no grau 3
    return 'Obesidade Grau 3';
}