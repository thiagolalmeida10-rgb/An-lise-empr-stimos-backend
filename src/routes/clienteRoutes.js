const express = require("express")
const router = express.Router()

const {
    createCliente,
    getCliente,
    getClienteById,
    updateCliente,
    deleteCliente
} = require("../controllers/clienteController")

router.post("/", createCliente)
router.get("/", getCliente)
router.get("/:id", getClienteById)
router.put("/:id", updateCliente)
router.delete("/:id", deleteCliente)

module.exports = router