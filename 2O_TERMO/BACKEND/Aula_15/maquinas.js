const fs = require("node:fs");
const arquivo = __dirname + "/maquinas.json";

function carregarMaquinas() {
    const texto = fs.readFileSync(arquivo, "utf8"); // lê o arquivo como string
    return JSON.parse(texto);                       // converte para array de objetos
}

function listarMaquinas(maquinas) {
    maquinas.forEach(function (m) {
        console.log(`ID: ${m.id} | ${m.nome} | Setor: ${m.setor} | Status: ${m.status}`);
    });
}

function buscarPorId(maquinas, id) {
    return maquinas.find(function (m) {
        return m.id === id;
    });
}

function filtrarPorStatus(maquinas, status) {
    return maquinas.filter(function (m) {
        return m.status === status;
    });
}

function filtrarPorSetor(maquinas, setor) {
    return maquinas.filter(function (m) {
        return m.setor === setor;
    });
}

module.exports = {
    carregarMaquinas,
    listarMaquinas,
    buscarPorId,
    filtrarPorStatus,
    filtrarPorSetor
};

// Roda só quando você executa: node maquinas.js
if (require.main === module) {
    const maquinas = carregarMaquinas();

    console.log("=== Evidência 1: listagem ===");
    console.log("Total de registros:", maquinas.length);
    listarMaquinas(maquinas);

    console.log("\n=== Evidência 2: busca por ID ===");
    const existente = buscarPorId(maquinas, 3);
    console.log("ID 3:", existente);

    const inexistente = buscarPorId(maquinas, 99);
    if (inexistente === undefined) {
        console.log("ID 99: máquina não encontrada.");
    } else {
        console.log("ID 99:", inexistente);
    }

    console.log("\n=== Evidência 3: filtros ===");
    console.log('Status "manutencao":', filtrarPorStatus(maquinas, "manutencao").length, "registros");
    console.log('Status "operando":', filtrarPorStatus(maquinas, "operando").length, "registros");
    console.log('Status "inexistente":', filtrarPorStatus(maquinas, "inexistente"));
    console.log('Setor "Usinagem":', filtrarPorSetor(maquinas, "Usinagem").length, "registros");
}