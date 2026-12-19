const { isValidInput } = require("../src/isValidInput");

describe("isValidInput", () => {
  test("The function Returns a boolean", () => {
    expect(typeof isValidInput("1")).toBe("boolean");
  });
  test("Returns true for whole numbers of 1 or more", () => {
    expect(isValidInput("1")).toBe(true);
    expect(isValidInput("10")).toBe(true);
  });
  test("Returns false for numbers that are not whole numbers of 1 or more", () => {
    expect(isValidInput("0")).toBe(false);
    expect(isValidInput("-5")).toBe(false);
    expect(isValidInput("3.5")).toBe(false);
  });
  test("Returns false for input that is not a number", () => {
    expect(isValidInput("eight")).toBe(false);
    expect(isValidInput(";")).toBe(false);
    expect(isValidInput("1 0")).toBe(false);
    expect(isValidInput("")).toBe(false);
  });
});