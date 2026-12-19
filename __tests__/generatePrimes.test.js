const { generatePrimes } = require("../src/generatePrimes");



describe("generatePrimes", () => {
    test("The function returns an array", () =>{
        expect(Array.isArray(generatePrimes())).toBe(true);
    })
})

