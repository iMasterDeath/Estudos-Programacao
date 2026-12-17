// 1. CAPTURAR O FORMULÁRIO NO HTML
// Procura no documento a tag <form> que tenha o id "formulario" e salva na constante form
const form = document.querySelector('#formulario');

// 2. ESCUTAR O EVENTO DE ENVIO (SUBMIT) DO FORMULÁRIO
// Fica vigiando o formulário para disparar a função assim que o usuário clicar no botão "Enviar" ou der Enter
form.addEventListener('submit', function (e) {
    // Cancela o comportamento nativo do navegador, impedindo que a página recarregue
    e.preventDefault();

    // e.target referencia o próprio formulário que foi enviado
    // Busca dentro dele os campos específicos de input pelos seus respectivos IDs
    const inputPeso = e.target.querySelector('#peso');
    const inputAltura = e.target.querySelector('#altura');
    
    // Pega o valor em texto digitado nos campos (.value) e converte para tipo numérico com Number()
    const peso = Number(inputPeso.value);
    const altura = Number(inputAltura.value);

    // Validação do peso: se o valor for inválido (NaN, vazio ou 0), !peso será verdadeiro
    if (!peso) {
        // Exibe mensagem de erro na tela; o false indica que é um dado inválido (para estilizar de vermelho)
        setResultado('Peso Invalido', false);
        // Interrompe a execução da função imediatamente para não continuar o cálculo
        return;
    }

    // Validação da altura: segue a mesma lógica do peso
    if (!altura) {
        setResultado('Altura Invalida', false);
        return;
    }

    // Se ambos os valores forem válidos, calcula o valor numérico do IMC chamando a função getImc
    const imc = getImc(peso, altura);

    // Envia o valor do IMC calculado para a função getNivelImc para saber a faixa da tabela
    const nivelImc = getNivelImc(imc);

    // Monta a string final com o valor formatado e a classificação obtida
    const msg = `Seu IMC e de: ${imc} (${nivelImc}).`;

    // Exibe a mensagem de sucesso na tela; o true indica que é válido (para estilizar com a cor verde)
    setResultado(msg, true);
    // Continua o codigo
});


// 3. FUNÇÃO QUE DETERMINA O NÍVEL DO IMC COM BASE EM UMA LISTA (ARRAY)
function getNivelImc (imc) {
    // Array com todas as categorias ordenadas por índices (0 a 5)
    const nivel = [
        'Abaixo do peso',       // índice 0
        'Peso normal',          // índice 1
        'Sobrepeso',            // índice 2
        'Obesidade Grau 1',     // índice 3
        'Obesidade Grau 2',     // índice 4
        'Obesidade Grau 3'      // índice 5
    ];

    // Checagem em ordem decrescente (do maior valor para o menor):
    // Quando uma condição for atendida, o return entrega o texto correspondente e finaliza a função na hora
    if (imc >= 39.9) {
        return nivel[5]; // Obesidade Grau 3
    }   
    
    if (imc >= 34.9) {
        return nivel[4]; // Obesidade Grau 2
    }

    if (imc >= 29.9) {
        return nivel[3]; // Obesidade Grau 1
    }

    if (imc >= 24.9) {
        return nivel[2]; // Sobrepeso
    }

    if (imc >= 18.5) {
        return nivel[1]; // Peso normal
    }

    if (imc < 18.5) {
        return nivel[0]; // Abaixo do peso
    }
}


// 4. FUNÇÃO QUE REALIZA A FÓRMULA MATEMÁTICA DO IMC
function getImc (peso, altura) {
    // Fórmula: peso dividido pela altura elevada ao quadrado (operador **)
    const imc = peso / altura ** 2;
    // .toFixed(2) formata o resultado para exibir apenas duas casas decimais
    return imc.toFixed(2);
}


// 5. FUNÇÃO FÁBRICA DE ELEMENTOS HTML
// Responsabilidade única: criar uma nova tag <p> e retorná-la pronta para uso
function criaP () {
    const p = document.createElement('p');
    return p;
}


// 6. FUNÇÃO QUE INSERE O RESULTADO NA PÁGINA
function setResultado (msg, isValid) {
    // Seleciona o container no HTML que vai receber a mensagem
    const resultado = document.querySelector('#resultado');
    
    // Limpa qualquer mensagem ou parágrafo anterior presente na div
    resultado.innerHTML = '';

    // Chama a função criaP para gerar um novo elemento de parágrafo (<p>)
    const p = criaP();

    // Aplica a classe CSS correspondente de acordo com o parâmetro isValid
    if (isValid) {
        p.classList.add('paragrafo-resultado'); // Aplica a classe que deixa o fundo verde
    } else {
        p.classList.add('bad');                 // Aplica a classe que deixa o fundo vermelho (erro)
    }

    // Insere o texto da mensagem dentro do parágrafo criado
    p.innerHTML = msg;

    // Adiciona o parágrafo <p> dentro da <div> #resultado como um elemento filho
    resultado.appendChild(p);
}