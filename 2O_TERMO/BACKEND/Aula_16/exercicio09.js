const entrada = require('readline-sync');

function somar(a, b) {
  return a + b;
}

function subtrair(a, b) {
  return a - b;
}

function multiplicar(a, b) {
  return a * b;
}

function dividir(a, b) {
  if (b === 0) {
    return null; 
  }
  return a / b;
}

function exibirMenu() {
  console.log('\n===== CALCULADORA =====');
  console.log('1 - Somar');
  console.log('2 - Subtrair');
  console.log('3 - Multiplicar');
  console.log('4 - Dividir');
  console.log('=======================');
}

exibirMenu();
const opcao = entrada.questionInt('Escolha uma opcao: ');

if (opcao < 1 || opcao > 4) {
  console.log('Opção invalida!');
} else {
  const numero1 = entrada.questionFloat('Digite o primeiro numero: ');
  const numero2 = entrada.questionFloat('Digite o segundo numero: ');

  switch (opcao) {
    case 1:
      console.log(`Soma: ${somar(numero1, numero2)}`);
      break;
    case 2:
      console.log(`Subtração: ${subtrair(numero1, numero2)}`);
      break;
    case 3:
      console.log(`Multiplicação: ${multiplicar(numero1, numero2)}`);
      break;
    case 4:
      const resultado = dividir(numero1, numero2);
      if (resultado === null) {
        console.log('Erro: nao e possivel dividir por zero!');
      } else {
        console.log(`Divisão: ${resultado}`);
      }
      break;
  }
}