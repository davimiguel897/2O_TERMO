const entrada = require('readline-sync');
const fs = require('fs');

const ARQUIVO = 'produtos.json';

function carregarProdutos() {
  if (!fs.existsSync(ARQUIVO)) {
    return [];
  }

  try {
    const conteudo = fs.readFileSync(ARQUIVO, 'utf-8');
    return JSON.parse(conteudo);
  } catch (erro) {
    console.log('Erro ao ler produtos.json. Iniciando com lista vazia.');
    return [];
  }
}

function salvarProdutos() {
  fs.writeFileSync(ARQUIVO, JSON.stringify(produtos, null, 2));
}

function calcularProximoId() {
  let maior = 0;
  for (let i = 0; i < produtos.length; i++) {
    if (produtos[i].id > maior) {
      maior = produtos[i].id;
    }
  }
  return maior + 1;
}

const produtos = carregarProdutos();
let proximoId = calcularProximoId();

function cadastrarProduto(nome, preco, quantidade) {
  const produto = {
    id: proximoId,
    nome: nome,
    preco: preco,
    quantidade: quantidade,
  };

  produtos.push(produto);
  proximoId++;
  salvarProdutos();

  return produto;
}

function exibirProduto(p) {
  console.log(
    `ID: ${p.id} | Nome: ${p.nome} | Preco: R$ ${p.preco.toFixed(2)} | Quantidade: ${p.quantidade}`
  );
}

function listarProdutos() {
  if (produtos.length === 0) {
    console.log('Nenhum produto cadastrado.');
    return;
  }

  console.log('\n--- Produtos cadastrados ---');
  for (let i = 0; i < produtos.length; i++) {
    exibirProduto(produtos[i]);
  }
}

function buscarIndice(produtos, id) {
  for (let i = 0; i < produtos.length; i++) {
    if (produtos[i].id === id) {
      return i;
    }
  }
  return -1;
}

function atualizarProduto(id) {
  const indice = buscarIndice(produtos, id);

  if (indice === -1) {
    console.log(`Erro: produto com ID ${id} nao encontrado.`);
    return;
  }

  const produto = produtos[indice];

  console.log('\nProduto atual:');
  exibirProduto(produto);
  console.log('\n1 - Nome | 2 - Preco | 3 - Quantidade');
  const campo = entrada.questionInt('O que deseja alterar? ');

  switch (campo) {
    case 1: {
      const nome = entrada.question('Novo nome: ').trim();
      if (nome === '') {
        console.log('Nome invalido! Nada foi alterado.');
        return;
      }
      produto.nome = nome;
      break;
    }
    case 2: {
      const preco = entrada.questionFloat('Novo preco: ');
      if (preco < 0) {
        console.log('Preco invalido! Nada foi alterado.');
        return;
      }
      produto.preco = preco;
      break;
    }
    case 3: {
      const quantidade = entrada.questionInt('Nova quantidade: ');
      if (quantidade < 0) {
        console.log('Quantidade invalida! Nada foi alterado.');
        return;
      }
      produto.quantidade = quantidade;
      break;
    }
    default:
      console.log('Opcao invalida! Nada foi alterado.');
      return;
  }

  salvarProdutos();
  console.log('Produto atualizado com sucesso:');
  exibirProduto(produto);
}

function excluirProduto(id) {
  const indice = buscarIndice(produtos, id);

  if (indice === -1) {
    console.log(`Erro: produto com ID ${id} nao encontrado.`);
    return;
  }

  const removido = produtos.splice(indice, 1)[0];
  salvarProdutos();
  console.log(`Produto "${removido.nome}" (ID ${removido.id}) excluido.`);
}

function exibirMenu() {
  console.log('\n1 - Cadastrar | 2 - Listar | 3 - Buscar');
  console.log('4 - Atualizar | 5 - Excluir | 0 - Sair');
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
    case 2:
      listarProdutos();
      break;
    case 3: {
      const id = entrada.questionInt('Digite o ID do produto: ');
      const indice = buscarIndice(produtos, id);

      if (indice === -1) {
        console.log(`Erro: produto com ID ${id} nao encontrado.`);
      } else {
        console.log(`\nProduto encontrado (posicao ${indice} no array):`);
        exibirProduto(produtos[indice]);
      }
      break;
    }
    case 4: {
      const id = entrada.questionInt('Digite o ID do produto a atualizar: ');
      atualizarProduto(id);
      break;
    }
    case 5: {
      const id = entrada.questionInt('Digite o ID do produto a excluir: ');
      excluirProduto(id);
      break;
    }
    case 0:
      console.log('Encerrando o programa...');
      break;
    default:
      console.log('Opcao invalida! Tente novamente.');
  }
} while (opcao !== 0);