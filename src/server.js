const app = require("./app")
const sequelize = require("./config/database")

require("./models")

const PORT = process.env.PORT || 3000

async function startServer() {
    try {
        await sequelize.authenticate()
        console.log("Banco conectado com sucesso!")

        await sequelize.sync()
        console.log("Tabelas sincronizadas com sucesso!")

        app.listen(PORT, () => {
            console.log(`Servidor rodando na porta ${PORT}.`)
        })
    } catch (error) {
        console.error(error)
    }
}

startServer().catch((error) => {
    console.error("Erro inesperado:", error)
    process.exit(1)
})