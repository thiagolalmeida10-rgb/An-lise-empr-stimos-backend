const {
    definirEmprestimo
} = require("../services/clienteEmprestimoService")

describe("Regras de empréstimo", () => {

    test("Deve criar empréstimo do tipo GARANTIA", () => {
        const resultado = definirEmprestimo(
            4000,
            25,
            ""
        )

        expect(resultado.tipo).toBe("GARANTIA")
        expect(resultado.taxaDeJuro).toBe(0.03)
    })

    test("Deve criar empréstimo do tipo PESSOAL", () => {
        const resultado = definirEmprestimo(
            2500,
            40,
            "PE"
        )

        expect(resultado.tipo).toBe("PESSOAL")
        expect(resultado.taxaDeJuro).toBe(0.04)
    })

    test("Deve criar empréstimo do tipo CONSIGNADO", () => {
        const resultado = definirEmprestimo(
            6000,
            40,
            "PE"
        )

        expect(resultado.tipo).toBe("CONSIGNADO")
        expect(resultado.taxaDeJuro).toBe(0.02)
    })

})
