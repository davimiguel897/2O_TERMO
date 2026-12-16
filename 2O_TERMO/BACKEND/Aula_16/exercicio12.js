const entrada = require('readline-sync');

const produtos = [];

function adicionarProduto(nome) {
  produtos.push(nome);
}

function listarProdutos() {
  if (produtos.length === 0) {
    console.log('A lista esta vazia.');
    return;
  }

  console.log('\n--- Lista de compras ---');
  for (let i = 0; i < produtos.length; i++) {
    console.log(`${i + 1}. ${produtos[i]}`);
  }
}

function pesquisarProduto(termo) {
  const encontrados = produtos.filter((produto) =>
    produto.toLowerCase().includes(termo.toLowerCase())
  );

  if (encontrados.length === 0) {
    console.log(`Produto "${termo}" nao encontrado.`);
  } else {
    console.log('\nProduto(s) encontrado(s):');
    encontrados.forEach((produto) => console.log(`- ${produto}`));
  }
}

function exibirMenu() {
  console.log('\n1 - Adicionar | 2 - Listar | 3 - Pesquisar | 0 - Sair');
}

let opcao;

do {
  exibirMenu();
  opcao = entrada.questionInt('Escolha uma opcao: ');

  switch (opcao) {
    case 1: {
      const nome = entrada.question('Digite o nome do produto: ').trim();
      if (nome === '') {
        console.log('Nome inválido!');
      } else {
        adicionarProduto(nome);
        console.log(`"${nome}" adicionado a lista.`);
      }
      break;
    }
    case 2:
      listarProdutos();
      break;
    case 3: {
      const termo = entrada.question('Digite o produto que deseja pesquisar: ').trim();
      pesquisarProduto(termo);
      break;
    }
    case 0:
      console.log('Encerrando o programa...');
      break;
    default:
      console.log('Opcao invalida! Tente novamente.');
  }
} while (opcao !== 0);