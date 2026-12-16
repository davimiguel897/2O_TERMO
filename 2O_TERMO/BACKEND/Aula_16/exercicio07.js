const entrada = require('readline-sync');

const numero = entrada.questionInt('Digite um numero inteiro para ver sua tabuada: ');

for (let i = 1; i <= 10; i++) {
    const resultado = numero * i;
    console.log(`${numero} x ${i} = ${resultado}`);
}