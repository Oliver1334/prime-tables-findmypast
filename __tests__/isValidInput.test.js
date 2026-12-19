const { isValidInput } = require("../src/isValidInput");

describe("isValidInput", () => {
  test("The function Returns a boolean", () => {
    expect(typeof isValidInput("1")).toBe("boolean");
  });
  test("Returns true for whole numbers of 1 or more", () => {
    expect(isValidInput("1")).toBe(true);
    expect(isValidInput("10")).toBe(true);
  });
});