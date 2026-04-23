// Your application should:
// 1. Use readlineSync.question() to prompt a user for input
// 2. Prompt a user for an index number to find the character at that index
// 3. Use bracket notation to access the character
// 4. Print out the character


const readline = require('readline-sync');

let stringToCount = readline.question("Enter a string: ");

let characterIndexPosition = readline.question("Enter a number: ");

let characterCounter = stringToCount[characterIndexPosition];

console.log(stringToCount);

console.log(characterIndexPosition);

console.log("The character selected is " + characterCounter);