// Instructions
// Create a command-line quiz application that tests students on knowledge from the
// Values, Data Types, and Operations module.
// Your application should:
// 1. Use the readline-sync node module to ask users questions and collect their
// responses.
// 2. Prompt the user for their name and greet them.
// 3. Use readline-sync.question() to ask the user 5 questions that test their
// knowledge of Values, Data Types, and Operations.
// ○ At least one of your questions should prompt the user for a number.
// 4. Store the user’s answers in variables.
// 5. Print the value of those answers back to the user.

const input = require('readline-sync');

console.log("Welcome to the Values, Data Types, and Operations quiz!");

let name = input.question("Enter your name:  ");

console.log("Alright " + name + ", let's get started!");

let answer1 = input.question("What type of value would 4 be?:  ");
let answer2 = input.question("What type of value would 'Hello' be?:  ");
let answer3 = input.question("What type of value would false be?:  ");

console.log("Nice! gonna get harder though.");

let answer4 = input.questionInt("What number is falsey?:  ");
let answer5 = input.questionInt("What does '5'*'2' return?:  ");

console.log("----------------------------------");
console.log("YOUR ANSWERS:");
console.log("What type of value would 4 be?:  " + answer1);
console.log("What type of value would 'Hello' be?:  " + answer2);
console.log("What type of value would false be?:  " + answer3);
console.log("What number is falsey?:  " + answer4);
console.log("What does '5'*'2' return?:  " + answer5);

