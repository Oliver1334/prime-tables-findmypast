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
  test("Returns the correct formatted string when input data array is for 3 prime numbers", () => {
    expect(
      formatPrimeTable([
        ["", 2, 3, 5],
        [2, 4, 6, 10],
        [3, 6, 9, 15],
        [5, 10, 15, 25],
      ])
    ).toEqual("|   |  2|  3|  5|\n|  2|  4|  6| 10|\n|  3|  6|  9| 15|\n|  5| 10| 15| 25|");
  });
  test("Pads every column to fit the widest number when numbers have different lengths", () => {
    expect(
      formatPrimeTable([
        ["", 2, 11],
        [2, 4, 22],
        [11, 22, 121],
      ])
    ).toBe("|    |   2|  11|\n|   2|   4|  22|\n|  11|  22| 121|");
  });

});
