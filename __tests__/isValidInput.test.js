const { isValidInput } = require("../src/isValidInput");

describe("isValidInput", () => {
  test("The function Returns a boolean", () => {
    expect(typeof isValidInput("1")).toBe("boolean");
  });
});