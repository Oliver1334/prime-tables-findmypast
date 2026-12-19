exports.generatePrimes = (numberOfPrimes) => {
  const arrayOfPrimes = [];
  let numberToCheck = 2;

  while (arrayOfPrimes.length < numberOfPrimes) {
    let isPrime = true;
    for (let i = 2; i <= numberToCheck - 1; i++) {
      if (numberToCheck % i === 0) {
        isPrime = false;
        break;
      }
    }
    if (isPrime) {
      arrayOfPrimes.push(numberToCheck);
    }
    numberToCheck++;
  }

  return arrayOfPrimes;
};
