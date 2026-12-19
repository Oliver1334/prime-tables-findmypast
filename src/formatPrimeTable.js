exports.formatPrimeTable = (tableDataArray) => {
  const formattedRows = [];
  const largestNumber = tableDataArray.at(-1).at(-1);
  const columnWidth = String(largestNumber).length + 1;
  for (let i = 0; i < tableDataArray.length; i++) {
    const row = tableDataArray[i];
    const paddedRow = row.map((currentCell) =>
      String(currentCell).padStart(columnWidth)
    );
    const formattedRow = `|${paddedRow.join("|")}|`;
    formattedRows.push(formattedRow);
  }

  return formattedRows.join("\n");
};
