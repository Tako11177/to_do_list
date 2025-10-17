const person = {
  name: "John",
  age: 30,
  address: {
    city: "New York",
    country: "USA",
  },
};
const person2 = {
  name: "Alice",
  age: 25,
  profession: "Engineer",
};
const { name, age, address: { city } } = person;
console.log(name, age, city);

// const alphabet = ["A", "B", "C", "D", "E", "F"];
// const numbers = [1, 2, 3, 4, 5, 6];

// // const a = alphabet[0];
// // const b = alphabet[1];
// const [a, , c, ...chars] = alphabet;
// console.log(a, c, chars);

// const combined = [...alphabet, ...numbers];
// console.log(combined);

// function add(...numbers) {
//   let sum = 0;

//   for (let number of numbers) {
//     sum += number;
//   }

//   return sum;
// }

// let summary = add(10, 5, 14, 23, 5, 34, 1, 90, 45, 23, 4);
// console.log(summary);



// const number = 10;
// const x = 20;
// // x = 10; // TypeError: Assignment to constant variable
// // let x = 10; // syntax error: Identifier 'x' has already been declared

// function add(a, b) {
//   if (a > 0 && b > 0) {
//     let x = 50; // Local variable x inside if block
//     console.log(`Inside if block: a = ${a}, b = ${b}, x = ${x}`);
//   }

//   let num = 20;

//   let x = 30; // Local variable x
//   console.log(`Outside if block: a = ${a}, b = ${b}, x = ${x}`);
//   return a + b + x;
// }

// function multiply(a, b) {
//   //console.log(num); // ReferenceError: num is not defined
//   return a * b;
// }

// let a = 5;
// // let a = 4; // SyntaxError: Identifier 'a' has already been declared
// let b = 15;
// console.log(add(a, b));

// a = 25;
// console.log(add(a, b));

// multiply(a, b);
