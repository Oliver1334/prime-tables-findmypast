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
  test("Returns the correct formatted string when input data array is equal to [['', 2], [2, 4]]", () => {
    expect(
      formatPrimeTable([
        ["", 2],
        [2, 4],
      ])
    ).toEqual("|  | 2|\n| 2| 4|");
  });
});
