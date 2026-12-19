exports.generatePrimes = (numberOfPrimes) => {
  const arrayOfPrimes = [];

  let count = 0;
  while (count < numberOfPrimes) {
    arrayOfPrimes.push(count + 2);
    count++;
  }

  return arrayOfPrimes;
};
