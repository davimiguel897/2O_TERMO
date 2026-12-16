const entrada = require('readline-sync');
const fs = require('fs');

function carregarProdutos() {
  if (!fs.existsSync('produtos.json')) {
    console.log('Arquivo produtos.json nao encontrado. Execute o exercicio 17 primeiro.');
    return [];
  }

  const conteudo = fs.readFileSync('produtos.json', 'utf-8');
  return JSON.parse(conteudo);
}

function buscarIndice(produtos, id) {
  for (let i = 0; i < produtos.length; i++) {
    if (produtos[i].id === id) {
      return i;
    }
  }
  return -1;
}

function listarProdutos(produtos) {
  if (produtos.length === 0) {
    console.log('Nenhum produto encontrado.');
    return;
  }

  console.log('\n--- Produtos ---');
  for (let i = 0; i < produtos.length; i++) {
    const p = produtos[i];
    const subtotal = p.quantidade * p.preco;
    console.log(`${p.nome}: ${p.quantidade} x R$ ${p.preco.toFixed(2)} = R$ ${subtotal.toFixed(2)}`);
  }
}

function pesquisarPorId(produtos, id) {
  const indice = buscarIndice(produtos, id);

  if (indice === -1) {
    console.log(`Erro: produto com ID ${id} nao encontrado.`);
    return;
  }

  const p = produtos[indice];
  console.log(`\nID: ${p.id} | Nome: ${p.nome} | Preco: R$ ${p.preco.toFixed(2)} | Quantidade: ${p.quantidade}`);
}

function exibirResumo(produtos) {
  let totalUnidades = 0;
  let totalValor = 0;

  for (let i = 0; i < produtos.length; i++) {
    totalUnidades += produtos[i].quantidade;
    totalValor += produtos[i].quantidade * produtos[i].preco;
  }

  console.log('\n--- Resumo do estoque ---');
  console.log(`Total de registros: ${produtos.length}`);
  console.log(`Total: ${totalUnidades} unidades | R$ ${totalValor.toFixed(2)}`);
}

function exibirMenu() {
  console.log('\n1 - Listar | 2 - Pesquisar por ID | 3 - Resumo | 0 - Sair');
}

const produtos = carregarProdutos();

let opcao;

do {
  exibirMenu();
  opcao = entrada.questionInt('Escolha uma opcao: ');

  switch (opcao) {
    case 1:
      listarProdutos(produtos);
      break;
    case 2: {
      const id = entrada.questionInt('Digite o ID do produto: ');
      pesquisarPorId(produtos, id);
      break;
    }
    case 3:
      exibirResumo(produtos);
      break;
    case 0:
      console.log('Encerrando o programa...');
      break;
    default:
      console.log('Opcao invalida! Tente novamente.');
  }
} while (opcao !== 0);