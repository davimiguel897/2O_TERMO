notas = [80, 50, 90, 60, 100]

function maiorNota(notas) {
    let maior = notas[0];
    for (let i = 1; i < notas.length; i++) {
        if (notas[i] > maior) {
            maior = notas[i];
        }
    }
    return maior;
}

function menorNota(notas) {
    let menor = notas[0];
    for (let i = 1; i < notas.length; i++) {
        if (notas[i] < menor) {
            menor = notas[i];
        }
    }
    return menor;
}

function mediaNotas(notas) {
    let soma = 0;
    for (let i = 0; i < notas.length; i++) {
        soma += notas[i];
    }
    return soma / notas.length;
}

function maiorQue70(notas) {
    let count = 0;
    for (let i = 0; i < notas.length; i++) {
        if (notas[i] > 70) {
            count++;
        }
    }
    return count;
}

function menorQue70(notas) {
    let count = 0;
    for (let i = 0; i < notas.length; i++) {
        if (notas[i] < 70) {
            count++;
        }
    }
    return count;
}

console.log(`Maior nota: ${maiorNota(notas)}`);
console.log(`Menor nota: ${menorNota(notas)}`);
console.log(`Média das notas: ${mediaNotas(notas)}`);
console.log(`Quantidade de notas maiores que 70: ${maiorQue70(notas)}`);
console.log(`Quantidade de notas menores que 70: ${menorQue70(notas)}`);