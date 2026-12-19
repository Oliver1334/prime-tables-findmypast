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
  });
  test("Returns the first 10 primes when numberOfPrimes input is equal to 10", () => {
    expect(generatePrimes(10)).toEqual([2, 3, 5, 7, 11, 13, 17, 19, 23, 29]);
  });
  test("Returns the first 100 primes when numberOfPrimes input is equal to 100", () => {
    const result = generatePrimes(100);
    expect(result).toHaveLength(100);
    expect(result.at(-1)).toBe(541);
  });
});
