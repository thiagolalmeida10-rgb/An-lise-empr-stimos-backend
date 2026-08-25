const express = require("express")
const sequelize = require("./config/database")

const clienteRoutes = require("./routes/clienteRoutes")
const customerLoanRoutes = require("./routes/customerLoanRoutes")

const app = express()

const PORT = 3000

app.use(express.json())

app.use("/cliente", clienteRoutes)
app.use("/cliente-emprestimos", customerLoanRoutes)

async function startServer(params) {
    try {
        await sequelize.authenticate()
        console.log("Banco conectado com sucesso!")

        await sequelize.sync()
        console.log("Tabelas sincronizadas com sucesso!")

        app.listen(PORT, ()=>{
            console.log(`Servidor rodando na porta ${PORT}.`)
        })
    } catch (error) {
        console.error(error)
    }
}

startServer()