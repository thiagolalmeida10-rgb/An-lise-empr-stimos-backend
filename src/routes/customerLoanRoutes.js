const express = require("express")
const router = express.Router()

const {
    createCustomerLoan
} = require("../controllers/clienteEmprestimoController")

router.post("/", createCustomerLoan)

module.exports = router