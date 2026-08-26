const express = require("express")

const clienteRoutes = require("./routes/clienteRoutes")
const customerLoanRoutes = require("./routes/customerLoanRoutes")

const app = express()

app.use(express.json())

app.use("/cliente", clienteRoutes)
app.use("/cliente-emprestimos", customerLoanRoutes)

module.exports = app