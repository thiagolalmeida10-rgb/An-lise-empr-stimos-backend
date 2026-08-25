const Cliente = require("../models/Cliente")

async function createCliente(req,res) {
    try {
        const cliente = await Cliente.create(req.body)

        return res.status(201).json(cliente)

    } catch (error) {
        console.error(error)

        return res.status(500).json({
            mensagem: "Erro ao criar cliente."
        })
    }
}

async function getCliente(req,res) {
    try {
        const cliente = await Cliente.findAll()

        return res.status(200).json(cliente)

    } catch (error) {
        console.error(error)

        return res.status(500).json({
            mensagem: "Erro ao buscar clientes."
        })
    }
}

async function getClienteById(req,res) {
    try {
        const { id } = req.params

        const cliente = await Cliente.findByPk(id)

        if(!cliente){
            return res.status(404).json({
                mensagem: "Cliente não encontrado!"
            })
        }

        return res.status(200).json(cliente)

    } catch (error) {
        console.error(error)

        return res.status(500).json({
            mensagem: "Erro ao buscar cliente."
        })
    }
}

async function updateCliente(req,res) {
    try {
        const { id } = req.params

        const cliente = await Cliente.findByPk(id)

        if(!cliente){
            return res.status(404).json({
                mensagem: "Cliente não encontrado!"
            })
        }

        await cliente.update(req.body)
        return res.status(200).json(cliente)

    } catch (error) {
        console.error(error)

        return res.status(500).json({
            mensagem: "Erro ao atualizar cliente."
        })
    }
}

async function deleteCliente(req,res) {
    try {
        const { id } = req.params

        const cliente = await Cliente.findByPk(id)

        if(!cliente){
            return res.status(404).json({
                mensagem: "Cliente não encontrado!"
            })
        }

        await cliente.destroy()
        return res.status(204).send()

    } catch (error) {
        console.error(error)

        return res.status(500).json({
            mensagem: "Erro ao excluir cliente."
        })
    }
}

module.exports = {
    createCliente,
    getCliente,
    getClienteById,
    updateCliente,
    deleteCliente
}