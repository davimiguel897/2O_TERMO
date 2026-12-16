const entrada = require('readline-sync');

const nome = entrada.question('Digite seu nome: ');
const idade = entrada.question('Digite sua idade: ');
const cidade = entrada.question('Digite sua cidade: ');

console.log(`Nome: ${nome} | Idade: ${idade} | Cidade: ${cidade}`);
console.log(`Olá, ${nome}! Você tem ${idade} anos e mora em ${cidade}.`);