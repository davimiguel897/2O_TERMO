const entrada = require('readline-sync');

const aluno = entrada.question('Digite o nome do aluno: ');
const nota1 = entrada.questionFloat('Digite a primeira nota: ');
const nota2 = entrada.questionFloat('Digite a segunda nota: ');
const nota3 = entrada.questionFloat('Digite a terceira nota: ');
const nota4 = entrada.questionFloat('Digite a quarta nota: ');

const media = (nota1 + nota2 + nota3 + nota4) / 4;

console.log(`${aluno} | ${nota1}, ${nota2}, ${nota3}, ${nota4} -> Media: ${media.toFixed(2)}`);