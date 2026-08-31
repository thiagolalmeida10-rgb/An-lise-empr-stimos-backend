const express = require("express")
const cors = require("cors")

const clienteRoutes = require("./routes/clienteRoutes")
const customerLoanRoutes = require("./routes/customerLoanRoutes")

const app = express()

app.use(cors())
app.use(express.json())

app.use("/cliente", clienteRoutes)
app.use("/emprestimos", customerLoanRoutes)

module.exports = app