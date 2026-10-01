const express = require("express")
const router = express.Router()

const {
    createClienteEmprestimo
} = require("../controllers/clienteEmprestimoController")

router.post("/", createClienteEmprestimo)

module.exports = router