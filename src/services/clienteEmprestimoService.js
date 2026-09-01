const Cliente = require("../models/Cliente")
const ClienteEmprestimo = require("../models/ClienteEmprestimo")

function definirEmprestimo(renda, idade, estado) {

    if (
        renda > 3000 &&
        renda <= 5000 &&
        idade < 30 &&
        estado === ""
    ) {
        return {
            taxaDeJuro: 0.03,
            tipo: "GARANTIA"
        }
    }

    else if (renda <= 3000) {
        return {
            taxaDeJuro: 0.04,
            tipo: "PESSOAL"
        }
    }

    else if (renda >= 5000) {
        return {
            taxaDeJuro: 0.02,
            tipo: "CONSIGNADO"
        }
    }

    const error = new Error("Cliente não elegível para empréstimo")
    error.statusCode = 400
    throw error
}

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

    const { taxaDeJuro, tipo } = definirEmprestimo(
        renda,
        idade,
        estado
    )

    return await ClienteEmprestimo.create({
        clientId,
        quantia: amount,
        taxaDeJuro,
        tipo
    })
}

module.exports = {
    criarEmprestimo,
    definirEmprestimo
}
