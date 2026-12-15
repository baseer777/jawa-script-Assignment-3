// Step 1: Arithmetic Operators

let a = 20;
let b = 10;

// Addition
console.log("Addition:", a + b);

// Subtraction
console.log("Subtraction:", a - b);

// Multiplication
console.log("Multiplication:", a * b);

// Division
console.log("Division:", a / b);

// Modulus
console.log("Modulus:", a % b);

// Step 2: Assignment Operators

// Equal (=)
let number = 20;

console.log("Starting Value:", number);

// Addition Assignment (+=)
number += 5;

console.log("After +=:", number);

// Subtraction Assignment (-=)
number -= 3;

console.log("After -=:", number);

// Multiplication Assignment (*=)
number *= 2;

console.log("After *=:", number);

// Division Assignment (/=)
number /= 2;

console.log("After /=:", number);

// Step 3: Comparison Operators

let x = 15;
let y = 10;

// Equal to (==)
console.log("Equal:", x == y);

// Strict Equal (===)
console.log("Strict Equal:", x === y);

// Not Equal (!=)
console.log("Not Equal:", x != y);

// Greater Than (>)
console.log("Greater Than:", x > y);

// Less Than (<)
console.log("Less Than:", x < y);

// Greater Than or Equal (>=)
console.log("Greater Than or Equal:", x >= y);

// Less Than or Equal (<=)
console.log("Less Than or Equal:", x <= y);

// Step 4: Expression

// Total Price
let price = 500;
let quantity = 3;

let totalPrice = price * quantity;

console.log("Total Price:", totalPrice);

// Final Marks
let marks1 = 80;
let marks2 = 75;
let marks3 = 90;

let finalMarks = marks1 + marks2 + marks3;

console.log("Final Marks:", finalMarks);

// Step 5: Practice Task

let num = 10;
let str = "10";

// Compare using ==
console.log("Using ==:", num == str);

// Compare using ===
console.log("Using ===:", num === str);

// Observation:
// == compares values after type conversion if needed.
// === compares both value and data type.
// Therefore, 10 == "10" gives true.
// But 10 === "10" gives false.
