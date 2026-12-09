const input = require("prompt-sync")({sigint: true});
const fs = require("node:fs");
const arquivo = __dirname + "/produtos.json";

function buscarIndice(produtos, id) {
    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].id === id) {
            return i;
        }
    }
    return -1;
}

function lerProdutos() {
    if (!fs.existsSync(arquivo)) {
        return [];
    }
    const texto = fs.readFileSync(arquivo, "utf8");
    if (texto.trim() === "") {
        return [];
    }
    return JSON.parse(texto);
}

function cadastrarProduto(id, nome, quantidade) {
    if (!Number.isInteger(id) || id <= 0) {
        console.log("O ID deve ser um inteiro positivo.");
        return;
    }
    const produtos = lerProdutos();
    if (buscarIndice(produtos, id) !== -1) {
        console.log("ID já cadastrado.");
        return;
    }
    const produto = { id, nome, quantidade };
    produtos.push(produto);
    fs.writeFileSync(arquivo, JSON.stringify(produtos, null, 2));
    console.log("Produto salvo no arquivo.");
}

const id = Number(input("ID do produto: "));
const nome = input("Nome do produto: ");
const quantidade = Number(input("Quantidade: "));
cadastrarProduto(id, nome, quantidade);