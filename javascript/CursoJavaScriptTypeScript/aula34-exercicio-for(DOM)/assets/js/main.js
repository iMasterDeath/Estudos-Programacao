/* Minha tentativa:
const elementos = [
    {tag: 'p', texto: 'Frase 1'}, // 0
    {tag: 'div', texto: 'Frase 2'}, // 1
    {tag: 'footer', texto: 'Frase 3'}, // 2
    {tag: 'section', texto: 'Frase 4'}, // 3
]

const resultado = document.querySelector('.container');

for (let i = 0; i < elementos.length; i++) {
    console.log(elementos[i].tag, elementos[i].texto);

const tagCriada = document.createElement(elementos[i].tag);

tagCriada.innerHTML = elementos[i].texto;

resultado.appendChild(tagCriada);

}

*/

// Exercicio feito pelo Professor:

const elementos = [
    {tag: 'p', texto: 'Frase 1'}, // 0
    {tag: 'div', texto: 'Frase 2'}, // 1
    {tag: 'footer', texto: 'Frase 3'}, // 2
    {tag: 'section', texto: 'Frase 4'}, // 3
];

const container = document.querySelector('.container');
const div = document.appendChild('div');

for (let i = 0; i < elementos.length; i++) {
    let { tag, texto } = elementos[i];
    let tagCriada = document.createElement(tag);
    // Outra maneira de fazer:
    let textoCriado = document.createTextNode(texto);
    tagCriada.appendChild(textoCriado)

    div.appendChild(tagCriada);
}

container.appendChild(div);


/* Exercicio Explicado:

// 1) Criamos um array (uma lista) contendo objetos. 
// Cada objeto guarda a tag que queremos criar e o texto que vai dentro dela.
const elementos = [
    { tag: 'p', texto: 'Frase 1' },   // Índice 0: tag parágrafo
    { tag: 'div', texto: 'Frase 2' },  // Índice 1: tag div
    { tag: 'footer', texto: 'Frase 3' }, // Índice 2: tag rodapé
    { tag: 'section', texto: 'Frase 4' }  // Índice 3: tag seção
];

// 2) Selecionamos o elemento container (.container) no HTML onde 
// todos esses novos elementos criados pelo JavaScript vão ser colocados.
const resultado = document.querySelector('.container');

// 3) Criamos um loop (laço de repetição) 'for' para passar 
// por dentro do array 'elementos' um item de cada vez, do primeiro até o último.
for (let i = 0; i < elementos.length; i++) {
    
    // Apenas para acompanhar no console do navegador qual elemento está sendo processado
    console.log(elementos[i].tag, elementos[i].texto);

    // 4) Criamos o elemento HTML na memória do navegador de forma dinâmica.
    // Usamos 'elementos[i].tag' para pegar dinamicamente 'p', 'div', 'footer' ou 'section'.
    const tagCriada = document.createElement(elementos[i].tag);

    // 5) Inserimos o texto correspondente (vindo do objeto) para dentro 
    // da tag que acabamos de criar usando a propriedade innerHTML.
    tagCriada.innerHTML = elementos[i].texto;

    // 6) Pegamos a tag que já está com o texto pronto e "anexamos" ela 
    // como filha dentro da div '.container' lá no nosso HTML visível.
    resultado.appendChild(tagCriada);
}

*/