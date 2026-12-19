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
});
