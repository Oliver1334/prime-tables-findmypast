const { generateTableData } = require("../src/generateTableData");

describe("generateTableData", () => {
  test("When passed an array the function returns an array", () => {
    expect(Array.isArray(generateTableData([2]))).toBe(true);
  });
  test("Returns a nested array [['', 2],[2, 4]] when primeNumbersArray input is [2]", () => {
    expect(generateTableData([2])).toEqual([
      ['', 2],
      [2, 4],
    ]);
  });
});
