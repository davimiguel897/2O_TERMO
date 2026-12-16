// Receba nome, preço e quantidade de um produto. Armazene em um objeto com ID 1. Exiba seus dados e o
// valor em estoque (preço vezes quantidade).

const entrada = require('readline-sync');

const nome = entrada.question('Digite o nome do produto: ');
const preco = entrada.questionFloat('Digite o preco do produto: ');
const quantidade = entrada.questionInt('Digite a quantidade em estoque: ');

const produto = {
    id: 1,
    nome: nome,
    preco: preco,
    quantidade: quantidade
};

const valorEstoque = produto.preco * produto.quantidade;

console.log(`Produto ID: ${produto.id}`);
console.log(`Nome: ${produto.nome}`);
console.log(`Preço: R$${produto.preco.toFixed(2)}`);
console.log(`Quantidade em estoque: ${produto.quantidade}`);
console.log(`Valor total em estoque: R$${valorEstoque.toFixed(2)}`);
