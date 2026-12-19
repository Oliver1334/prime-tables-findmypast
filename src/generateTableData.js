exports.generateTableData = (primeNumbersArray) => {
  const tableDataArray = [];
  const headerRow = ["", ...primeNumbersArray];
  tableDataArray.push(headerRow);

  for (let i = 0; i < primeNumbersArray.length; i++) {
    const multipliedPrimes = primeNumbersArray.map(
      (prime) => prime * primeNumbersArray[i]
    );

    const currentRow = [primeNumbersArray[i], ...multipliedPrimes];
    tableDataArray.push(currentRow);
  }

  return tableDataArray;
};
