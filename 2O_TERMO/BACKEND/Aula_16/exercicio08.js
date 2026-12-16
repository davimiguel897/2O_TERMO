const entrada = require('readline-sync');

const usuario = "admin"
const senha = 1234;
const tentativas = 3;

for (let i = 1; i <= tentativas; i++) {
    const tentativaUsuario = entrada.question('Digite o usuario: ');

    if (tentativaUsuario !== usuario) {
        console.log('Usuário incorreto');
        continue;
    }

    const tentativa = entrada.questionInt('Digite a senha: ');

    if (tentativa === senha) {
        console.log('Acesso permitido');
        break;
    } else {
        console.log('Senha incorreta');
        if (i < tentativas) {
            console.log(`Você tem mais ${tentativas - i} tentativas.`);
        }
    }
}
