const {
    criarEmprestimo
} = require("../services/clienteEmprestimoService")

async function createClienteEmprestimo(req, res) {
    try {
        const { clientId, amount } = req.body

        const loan = await criarEmprestimo(clientId, amount)

        return res.status(201).json(loan)

    } catch (error) {
        console.error(error)

        return res.status(error.statusCode || 500).json({
            mensagem: error.message || "Erro ao criar empréstimo."
        })
    }
}

module.exports = {
    createClienteEmprestimo
}
