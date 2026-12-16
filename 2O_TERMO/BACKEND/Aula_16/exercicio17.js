const entrada = require('readline-sync');
const fs = require('fs');

const produtos = [];
let proximoId = 1;

function cadastrarProduto(nome, preco, quantidade) {
  const produto = {
    id: proximoId,
    nome: nome,
    preco: preco,
    quantidade: quantidade,
  };

  produtos.push(produto);
  proximoId++;

  return produto;
}

function salvarProdutos() {
  const json = JSON.stringify(produtos, null, 2);
  fs.writeFileSync('produtos.json', json);
}

function exibirMenu() {
  console.log('\n1 - Cadastrar | 0 - Sair');
}

let opcao;

do {
  exibirMenu();
  opcao = entrada.questionInt('Escolha uma opcao: ');

  switch (opcao) {
    case 1: {
      const nome = entrada.question('Nome do produto: ').trim();
      const preco = entrada.questionFloat('Preco do produto: ');
      const quantidade = entrada.questionInt('Quantidade: ');

      if (nome === '' || preco < 0 || quantidade < 0) {
        console.log('Dados invalidos! Produto nao cadastrado.');
      } else {
        const novo = cadastrarProduto(nome, preco, quantidade);
        console.log(`Produto "${novo.nome}" cadastrado com ID ${novo.id}.`);
      }
      break;
    }
    case 0:
      salvarProdutos();
      console.log(`${produtos.length} produto(s) salvo(s) em produtos.json. Encerrando...`);
      break;
    default:
      console.log('Opcao invalida! Tente novamente.');
  }
} while (opcao !== 0);