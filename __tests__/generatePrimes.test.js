const { generatePrimes } = require("../src/generatePrimes");

describe("generatePrimes", () => {
  test("The function returns an array", () => {
    expect(Array.isArray(generatePrimes())).toBe(true);
  });
  test("Returns array [2] when numberOfPrimes input is equal to 1", () => {
    expect(generatePrimes(1)).toEqual([2]);
  });
  test("Returns array [2, 3] when numberOfPrimes input is equal to 2", () => {
    expect(generatePrimes(2)).toEqual([2, 3]);
  });
  test("Returns array [2, 3, 5] when numberOfPrimes input is equal to 3", () => {
    expect(generatePrimes(3)).toEqual([2, 3, 5]);
  })
});
