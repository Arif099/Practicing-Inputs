// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

const name = prompt('What is your name? ');
console.log(name);
console.log(`My name is ${name}.`);

const age = prompt('What is your age? ');
console.log(age);
console.log(`My age is ${age}.`);

const birthday = prompt('When is your birthday?');
console.log(birthday);
console.log(`My birthday is on ${birthday}.`);
