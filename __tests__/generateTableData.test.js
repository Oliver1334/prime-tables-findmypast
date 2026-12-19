const { generateTableData } = require("../src/generateTableData");

describe("generateTableData", () => {
  test("When passed an array the function returns an array", () => {
    expect(Array.isArray(generateTableData([2]))).toBe(true);
  });
});
