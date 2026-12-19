const readline = require("readline/promises");
const { isValidInput } = require("./src/isValidInput");
const { generatePrimes } = require("./src/generatePrimes");
const { generateTableData } = require("./src/generateTableData");
const { formatPrimeTable } = require("./src/formatPrimeTable");

const startApp = async () => {
  const userPrompt = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  console.log("Welcome to the Prime Table Generator!\n");

  let userInput = await userPrompt.question(
    "Please enter a whole number of 1 or more: "
  );

  while (!isValidInput(userInput)) {
    console.log("Please enter a valid number.");
    userInput = await userPrompt.question(
      "Please enter a whole number of 1 or more: "
    );
  }

  const primes = generatePrimes(Number(userInput));
  const primesTableData = generateTableData(primes);
  const formattedPrimeTable = formatPrimeTable(primesTableData);

  console.log(formattedPrimeTable);
  await userPrompt.question("\nPress Enter to continue...");
  userPrompt.close();
};

startApp();
