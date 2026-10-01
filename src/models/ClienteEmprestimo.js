const { DataTypes } = require("sequelize")
const sequelize = require("../config/database")

const ClienteEmprestimo = sequelize.define("ClienteEmprestimo", {
    clientId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    quantia: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },

    taxaDeJuro: {
        type: DataTypes.DECIMAL(5, 2),
        allowNull: false
    },

    tipo: {
        type: DataTypes.STRING,
        allowNull: false
    }
})

module.exports = ClienteEmprestimo