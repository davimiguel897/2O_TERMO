const entrada = require('readline-sync');

const nome = entrada.question('Digite o nome do aluno: ');
const media = entrada.questionFloat('Digite a media do aluno: ');

if (media >= 70 && media <= 100) {
    console.log(`${nome} está aprovado(a) com média ${media.toFixed(2)}.`);
} else if (media >= 50 && media < 70) {
    console.log(`${nome} está de recuperação com média ${media.toFixed(2)}.`);
} else {
    console.log(`${nome} está reprovado com média ${media.toFixed(2)}`)
}
