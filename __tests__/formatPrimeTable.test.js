const { formatPrimeTable } = require("../src/formatPrimeTable");

describe("formatPrimeTable", () => {
  test("The function returns a string", () => {
    expect(
      typeof formatPrimeTable([
        ["", 2],
        [2, 4],
      ])
    ).toBe("string");
  });
  test("Returns the correct formatted string when input data array is equal to [['', 2], [2, 4]], 1 prime number", () => {
    expect(
      formatPrimeTable([
        ["", 2],
        [2, 4],
      ])
    ).toEqual("|  | 2|\n| 2| 4|");
  });
  test("Returns the correct formatted string when input data array is equal to [['', 2, 3],[2, 4, 6],[3, 6, 9]], 2 prime numbers", () => {
    expect(
      formatPrimeTable([
        ["", 2, 3],
        [2, 4, 6],
        [3, 6, 9],
      ])
    ).toEqual("|  | 2| 3|\n| 2| 4| 6|\n| 3| 6| 9|");
  });
});
