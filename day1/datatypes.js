alert("Welcome to Data Type and type conversions");
let userInput = prompt("Enter something : ");
alert("You entered: " + userInput);

// Checking the type of userInput
console.log("Type of userInput is: " + typeof userInput);
// Converting string to number
let convertedNumber = Number(userInput);
console.log("Converted to number: " + convertedNumber);
console.log("Type after conversion: " + typeof convertedNumber);
alert("Converted to number: " + convertedNumber + "\nType after conversion: " + typeof convertedNumber);

// Converting string to boolean
let convertedBoolean = Boolean(userInput);
console.log("Converted to boolean: " + convertedBoolean);
console.log("Type after conversion: " + typeof convertedBoolean);
alert("Converted to boolean: " + convertedBoolean + "\nType after conversion: " + typeof convertedBoolean);

// Take number input from user
let numberInput = prompt("Enter a number: ");
alert("You entered number: " + numberInput);
console.log("Type of numberInput is: " + typeof numberInput);
// Converting string to number
let numValue = Number(numberInput);
console.log("Converted to number: " + numValue);
console.log("Type after conversion: " + typeof numValue);
alert("Converted to number: " + numValue + "\nType after conversion: " + typeof numValue);