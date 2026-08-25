const { DataTypes } = require("sequelize")
const sequelize = require("../config/database")

const Cliente = sequelize.define("Cliente", {
    nome: {
        type: DataTypes.STRING,
        allowNull: false
    },

    cpf: {
        type: DataTypes.STRING(11),
        allowNull: false,
        unique: true
    },
    
    idade: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    renda: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },

    estado: {
        type: DataTypes.STRING,
        allowNull: false
    }
})

module.exports = Cliente