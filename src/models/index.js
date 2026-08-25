const Cliente = require("./Cliente")
const ClienteEmprestimo = require("./ClienteEmprestimo")

Cliente.hasMany(ClienteEmprestimo, {
    foreignKey: "clientId"
})

ClienteEmprestimo.belongsTo(Cliente, {
    foreignKey: "clientId"
})

module.exports = {
    Cliente,
    ClienteEmprestimo
}
