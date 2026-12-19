exports.formatPrimeTable = (tableDataArray) => {
  const formattedRows = [];
  for (let i = 0; i < tableDataArray.length; i++) {
    const row = tableDataArray[i];
    const paddedRow = row.map((currentCell) => String(currentCell).padStart(2));
    const formattedRow = `|${paddedRow.join("|")}|`;
    formattedRows.push(formattedRow);
  }

  return formattedRows.join("\n");
};
