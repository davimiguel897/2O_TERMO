const entrada = require('readline-sync');
const fs = require('fs');

const ARQUIVO = 'produtos.json';
const ESTOQUE_BAIXO = 5;

// ---------- Persistencia ----------

function calcularProximoId(lista) {
  let maior = 0;
  for (let i = 0; i < lista.length; i++) {
    if (lista[i].id > maior) {
      maior = lista[i].id;
    }
  }
  return maior + 1;
}

function carregarDados() {
  if (!fs.existsSync(ARQUIVO)) {
    return { proximoId: 1, produtos: [] };
  }

  try {
    const lido = JSON.parse(fs.readFileSync(ARQUIVO, 'utf-8'));

    // aceita o formato antigo (exercicios 17 a 19): apenas um array
    const lista = Array.isArray(lido) ? lido : lido.produtos;
    if (!Array.isArray(lista)) {
      throw new Error('formato invalido');
    }

    for (let i = 0; i < lista.length; i++) {
      if (!lista[i].categoria) {
        lista[i].categoria = 'Sem categoria';
      }
    }

    const idSalvo = Array.isArray(lido) ? 0 : Number(lido.proximoId) || 0;
    const proximoId = Math.max(idSalvo, calcularProximoId(lista));

    return { proximoId: proximoId, produtos: lista };
  } catch (erro) {
    console.log('Erro: produtos.json esta corrompido ou em formato invalido.');
    console.log('Corrija ou apague o arquivo e execute novamente.');
    process.exit(1);
  }
}

const dadosIniciais = carregarDados();
const produtos = dadosIniciais.produtos;
let proximoId = dadosIniciais.proximoId;

function salvarDados() {
  const conteudo = { proximoId: proximoId, produtos: produtos };
  fs.writeFileSync(ARQUIVO, JSON.stringify(conteudo, null, 2));
}

// ---------- Auxiliares ----------

function buscarIndice(produtos, id) {
  for (let i = 0; i < produtos.length; i++) {
    if (produtos[i].id === id) {
      return i;
    }
  }
  return -1;
}

function precoValido(preco) {
  return Number.isFinite(preco) && preco > 0;
}

function exibirProduto(p) {
  const alerta = p.quantidade < ESTOQUE_BAIXO ? ' (ESTOQUE BAIXO)' : '';
  console.log(
    `ID: ${p.id} | ${p.nome} | ${p.categoria} | R$ ${p.preco.toFixed(2)} | Qtd: ${p.quantidade}${alerta}`
  );
}

function pedirProduto(mensagem) {
  const id = entrada.questionInt(mensagem);
  const indice = buscarIndice(produtos, id);

  if (indice === -1) {
    console.log(`Erro: produto com ID ${id} nao encontrado.`);
    return null;
  }

  return produtos[indice];
}

// ---------- Operacoes ----------

function cadastrarProduto() {
  const nome = entrada.question('Nome: ').trim();
  const categoria = entrada.question('Categoria: ').trim();
  const preco = entrada.questionFloat('Preco: ');
  const quantidade = entrada.questionInt('Quantidade inicial: ');

  if (nome === '' || categoria === '') {
    console.log('Nome e categoria nao podem ser vazios. Produto nao cadastrado.');
    return;
  }
  if (!precoValido(preco)) {
    console.log('Preco deve ser um numero maior que zero. Produto nao cadastrado.');
    return;
  }
  if (quantidade < 0) {
    console.log('Quantidade nao pode ser negativa. Produto nao cadastrado.');
    return;
  }

  const produto = {
    id: proximoId,
    nome: nome,
    categoria: categoria,
    preco: preco,
    quantidade: quantidade,
  };

  produtos.push(produto);
  proximoId++;
  salvarDados();

  console.log(`Produto "${produto.nome}" cadastrado com ID ${produto.id}.`);
}

function listarProdutos() {
  if (produtos.length === 0) {
    console.log('Nenhum produto cadastrado.');
    return;
  }

  console.log('\n--- Produtos ---');
  for (let i = 0; i < produtos.length; i++) {
    exibirProduto(produtos[i]);
  }
}

function consultarPorId() {
  const produto = pedirProduto('Digite o ID do produto: ');
  if (produto !== null) {
    console.log('');
    exibirProduto(produto);
  }
}

function atualizarProduto() {
  const produto = pedirProduto('Digite o ID do produto a atualizar: ');
  if (produto === null) {
    return;
  }

  console.log('\nProduto atual:');
  exibirProduto(produto);
  console.log('\n1 - Nome | 2 - Categoria | 3 - Preco | 4 - Quantidade');
  const campo = entrada.questionInt('O que deseja alterar? ');

  switch (campo) {
    case 1: {
      const nome = entrada.question('Novo nome: ').trim();
      if (nome === '') {
        console.log('Nome nao pode ser vazio. Nada foi alterado.');
        return;
      }
      produto.nome = nome;
      break;
    }
    case 2: {
      const categoria = entrada.question('Nova categoria: ').trim();
      if (categoria === '') {
        console.log('Categoria nao pode ser vazia. Nada foi alterado.');
        return;
      }
      produto.categoria = categoria;
      break;
    }
    case 3: {
      const preco = entrada.questionFloat('Novo preco: ');
      if (!precoValido(preco)) {
        console.log('Preco deve ser um numero maior que zero. Nada foi alterado.');
        return;
      }
      produto.preco = preco;
      break;
    }
    case 4: {
      const quantidade = entrada.questionInt('Nova quantidade: ');
      if (quantidade < 0) {
        console.log('Quantidade nao pode ser negativa. Nada foi alterado.');
        return;
      }
      produto.quantidade = quantidade;
      break;
    }
    default:
      console.log('Opcao invalida. Nada foi alterado.');
      return;
  }

  salvarDados();
  console.log('Produto atualizado com sucesso:');
  exibirProduto(produto);
}

function excluirProduto() {
  const id = entrada.questionInt('Digite o ID do produto a excluir: ');
  const indice = buscarIndice(produtos, id);

  if (indice === -1) {
    console.log(`Erro: produto com ID ${id} nao encontrado.`);
    return;
  }

  const removido = produtos.splice(indice, 1)[0];
  salvarDados();
  console.log(`Produto "${removido.nome}" (ID ${removido.id}) excluido.`);
}

function entradaEstoque() {
  const produto = pedirProduto('Digite o ID do produto: ');
  if (produto === null) {
    return;
  }

  const quantidade = entrada.questionInt('Quantidade a adicionar: ');
  if (quantidade <= 0) {
    console.log('A entrada deve ser um numero inteiro positivo.');
    return;
  }

  produto.quantidade += quantidade;
  salvarDados();

  console.log(`Entrada registrada. Estoque de "${produto.nome}": ${produto.quantidade} unidade(s).`);
}

function saidaEstoque() {
  const produto = pedirProduto('Digite o ID do produto: ');
  if (produto === null) {
    return;
  }

  const quantidade = entrada.questionInt('Quantidade a retirar: ');
  if (quantidade <= 0) {
    console.log('A saida deve ser um numero inteiro positivo.');
    return;
  }
  if (quantidade > produto.quantidade) {
    console.log(`Erro: saida maior que o estoque. Disponivel: ${produto.quantidade} unidade(s).`);
    return;
  }

  produto.quantidade -= quantidade;
  salvarDados();

  console.log(`Saida registrada. Estoque de "${produto.nome}": ${produto.quantidade} unidade(s).`);
  if (produto.quantidade < ESTOQUE_BAIXO) {
    console.log(`ALERTA: ${produto.nome} - estoque baixo`);
  }
}

function relatorioEstoque() {
  if (produtos.length === 0) {
    console.log('Nenhum produto cadastrado.');
    return;
  }

  let totalUnidades = 0;
  let totalValor = 0;

  console.log('\n--- Relatorio de estoque ---');
  for (let i = 0; i < produtos.length; i++) {
    const p = produtos[i];
    const subtotal = p.quantidade * p.preco;

    totalUnidades += p.quantidade;
    totalValor += subtotal;

    console.log(
      `${p.nome.padEnd(20)} ${String(p.quantidade).padStart(3)} x R$ ${p.preco.toFixed(2).padStart(7)} = R$ ${subtotal.toFixed(2).padStart(8)}`
    );
  }

  for (let i = 0; i < produtos.length; i++) {
    if (produtos[i].quantidade < ESTOQUE_BAIXO) {
      console.log(`ALERTA: ${produtos[i].nome} - estoque baixo`);
    }
  }

  console.log(`${produtos.length} produtos | ${totalUnidades} unidades | Total: R$ ${totalValor.toFixed(2)}`);
}

// ---------- Menu ----------

function exibirMenu() {
  console.log('\n=========== TECHSTORE SYSTEM ===========');
  console.log('1 - Cadastrar produto   5 - Excluir produto');
  console.log('2 - Listar produtos     6 - Entrada de estoque');
  console.log('3 - Consultar por ID    7 - Saida de estoque');
  console.log('4 - Atualizar produto   8 - Relatorio de estoque');
  console.log('0 - Encerrar');
  console.log('========================================');
}

let opcao;

do {
  exibirMenu();
  opcao = entrada.questionInt('Escolha uma opcao: ');

  switch (opcao) {
    case 1:
      cadastrarProduto();
      break;
    case 2:
      listarProdutos();
      break;
    case 3:
      consultarPorId();
      break;
    case 4:
      atualizarProduto();
      break;
    case 5:
      excluirProduto();
      break;
    case 6:
      entradaEstoque();
      break;
    case 7:
      saidaEstoque();
      break;
    case 8:
      relatorioEstoque();
      break;
    case 0:
      console.log('Encerrando o programa...');
      break;
    default:
      console.log('Opcao invalida! Tente novamente.');
  }
} while (opcao !== 0);