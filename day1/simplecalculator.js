alert("Welcome to Simple Calculator");
let num1 = prompt("Enter the first number: ");
let num2 = prompt("Enter the second number: ");

num1 = Number(num1);
num2 = Number(num2);

alert("You entered:\nFirst number: " + num1 + "\nSecond number: " + num2);
alert("Type of first number: " + typeof num1 + "\nType of second number: " + typeof num2);

// operations
let sum = num1 + num2;
let difference = num1 - num2;
let product = num1 * num2;
let quotient = num1 / num2;
let remainder = num1 % num2;

alert("Results:\n" +
      "Sum: " + sum + "\n" +
      "Difference: " + difference + "\n" +
      "Product: " + product + "\n" +
      "Quotient: " + quotient + "\n" +
      "Remainder: " + remainder);