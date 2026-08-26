const Cliente = require("../models/Cliente")
const ClienteEmprestimo  = require("../models/ClienteEmprestimo")

async function createClienteEmprestimo(req,res) {
    try {
        const { clientId, amount} = req.body

        const cliente = await Cliente.findByPk(clientId)

        if(!cliente){
            return res.status(404).json({
                mensagem: "Cliente não encontrado!"
            })
        }

        const renda = Number(cliente.renda)
        const idade = Number(cliente.idade)
        const estado = cliente.estado?.toUpperCase()

        const elegivelPessoal = 
            renda <= 3000 ||
            (
                renda > 3000 &&
                renda <= 5000 &&
                idade < 30 &&
                estado === "SP"
            )

        if(elegivelPessoal){
            const loan = await ClienteEmprestimo.create({
                clientId: clientId,
                quantia: amount,
                taxaDeJuro: 0.04,
                tipo: "PESSOAL"
            })

            return res.status(201).json(loan)
        }

        const elegivelGarantido = 
                renda > 3000 &&
                renda <= 5000 &&
                idade < 30 &&
                estado === "SP"
            
        if(elegivelGarantido){
            const loan = await ClienteEmprestimo.create({
                clientId: clientId,
                quantia: amount,
                taxaDeJuro: 0.03,
                tipo: "GARANTIA"
            })

            return res.status(201).json(loan)
        }

        const elegivelConsignado = renda >= 5000

        if(elegivelConsignado){
            const loan = await ClienteEmprestimo.create({
                clientId: clientId,
                quantia: amount,
                taxaDeJuro: 0.02,
                tipo: "CONSIGNADO"
            })

            return res.status(201).json(loan)
        }

        return res.status(400).json({
            mensagem: "Cliente não elegível para empréstimo"
        })
    } catch (error) {
        console.error(error)

        return res.status(500).json({
            mensagem: "Erro ao criar empréstimo."
        })
    }
}

module.exports = {
    createClienteEmprestimo
}