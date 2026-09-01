const Cliente = require("../models/Cliente")
const ClienteEmprestimo = require("../models/ClienteEmprestimo")

async function criarEmprestimo(clientId, amount) {
    const cliente = await Cliente.findByPk(clientId)

    if (!cliente) {
        const error = new Error("Cliente não encontrado!")
        error.statusCode = 404
        throw error
    }

    const renda = Number(cliente.renda)
    const idade = Number(cliente.idade)
    const estado = cliente.estado?.toUpperCase()

    let taxaDeJuro
    let tipo

    // Empréstimo com garantia
    if (
        renda > 3000 &&
        renda <= 5000 &&
        idade < 30 &&
        estado === ""
    ) {
        taxaDeJuro = 0.03
        tipo = "GARANTIA"
    }

    // Empréstimo pessoal
    else if (
        renda <= 3000 ||
        (
            renda > 3000 &&
            renda <= 5000 &&
            idade < 30 &&
            estado === ""
        )
    ) {
        taxaDeJuro = 0.04
        tipo = "PESSOAL"
    }

    // Empréstimo consignado
    else if (renda >= 5000) {
        taxaDeJuro = 0.02
        tipo = "CONSIGNADO"
    }

    else {
        const error = new Error("Cliente não elegível para empréstimo")
        error.statusCode = 400
        throw error
    }

    return await ClienteEmprestimo.create({
        clientId,
        quantia: amount,
        taxaDeJuro,
        tipo
    })
}

module.exports = {
    criarEmprestimo
}