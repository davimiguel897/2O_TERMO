const entrada = require('readline-sync');

const produtoValor = entrada.questionInt('Digite o valor do produto: ');
const quantidade = entrada.questionInt('Digite a quantidade: ');

const total = produtoValor * quantidade;

console.log(`Total R$${total}`);