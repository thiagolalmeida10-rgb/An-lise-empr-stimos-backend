const Customer = require("../models/Cliente")
const CustomerLoan = require("../models/ClienteEmprestimo")

async function createCustomerLoan(req,res) {
    try {
        const { customerId, amount} = req.body

        const customer = await Customer.findByPk(customerId)

        if(!customer){
            return res.status(404).json({
                mensagem: "Cliente não encontrado!"
            })
        }

        const renda = Number(customer.renda)
        const idade = Number(customer.idade)
        const estado = customer.estado?.toUpperCase()

        const elegivelParaEmprestimoPessoal = 
            renda <= 3000 ||
            (
                renda > 3000 &&
                renda <= 5000 &&
                idade < 30 &&
                estado === "SP"
            )

        if(elegivelParaEmprestimoPessoal){
            const loan = await CustomerLoan.create({
                clientId: customerId,
                quantia: amount,
                taxaDeJuro: 0.04,
                tipo: "PESSOAL"
            })

            return res.status(201).json(loan)
        }

        const elegivelEmprestimoComGarantido = 
                renda > 3000 &&
                renda <= 5000 &&
                idade < 30 &&
                estado === "SP"
            
        if(elegivelEmprestimoComGarantido){
            const loan = await CustomerLoan.create({
                clientId: customerId,
                quantia: amount,
                taxaDeJuro: 0.03,
                tipo: "GARANTIA"
            })

            return res.status(201).json(loan)
        }

        const elegivelEmprestimoConsignado = renda >= 5000

        if(elegivelEmprestimoConsignado){
            const loan = await CustomerLoan.create({
                clientId: customerId,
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
    createCustomerLoan
}