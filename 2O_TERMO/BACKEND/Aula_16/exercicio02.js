const entrada = require('readline-sync');

const numero1 = entrada.questionInt('Digite o primeiro numero: ');
const numero2 = entrada.questionInt('Digite o segundo numero: ');

const soma = numero1 + numero2;
const subtracao = numero1 - numero2;
const multiplicacao = numero1 * numero2;
const divisao = numero1 / numero2;
const resto = numero1 % numero2;

console.log(`Soma: ${soma}`);
console.log(`Subtração: ${subtracao}`);
console.log(`Multiplicação: ${multiplicacao}`);
console.log(`Divisão: ${divisao}`);
console.log(`Resto da divisão: ${resto}`);
