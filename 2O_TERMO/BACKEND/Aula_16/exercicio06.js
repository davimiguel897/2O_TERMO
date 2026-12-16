const entrada = require('readline-sync');

const valorCompra = entrada.questionFloat('Digite o valor da compra: ');

let desconto = 0;

if (valorCompra < 100) {
    desconto = 0;
} else if (valorCompra >= 100 && valorCompra < 300) {
    desconto = 0.05;
} else if (valorCompra >= 300 && valorCompra < 500) {
    desconto = 0.10;
} else if (valorCompra >= 500) {
    desconto = 0.15;
}

const valorDesconto = valorCompra * desconto;
const valorTotal = valorCompra - valorDesconto;

console.log(`Valor original: R$${valorCompra.toFixed(2)}`);
console.log(`Desconto: R$${valorDesconto.toFixed(2)}`);
console.log(`Valor total: R$${valorTotal.toFixed(2)}`);