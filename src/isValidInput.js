exports.isValidInput = (userInput) =>{
   const userInputNumber = Number(userInput);


    return (Number.isInteger(userInputNumber) && userInputNumber >= 1);
}