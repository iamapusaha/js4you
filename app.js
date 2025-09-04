// function hello() {
//   let a = "Hello";
// }

// let msg = hello();
// console.log(msg);

// function expresstion

// const hello = function () {
//   console.log("Hello World");
// };
// console.log(hello);

// function named expresstion
// const hello = function saha() {
//   console.log("Hello There!");
// };

// Arrow function
// const hello = () => ({ a: 5, b: 6 });

// console.log(hello());

// Anonymous function

// const hello = function () {
//   return () => {
//     console.log("hello world");
//   };
// };

// console.log(hello());
// hello();

// const btn = document.getElementById("btn");
// btn.addEventListener("click", hello);
// function hello() {
//   console.log("mara galo vai");
// }

// let x = 5;
// let y = 6;

// x = y;
// y = 7;
// console.log(x, y);

// let x = ["apple", "komla"];

// let y = ["angor", "kola"];

// y = x;
// x.push("bedana");
// console.log(x, y);

// const x = ["tormuj", "apple", "orange", "govaia"];

// const fruite = x.slice(2, 4);

// console.log(fruite);
// console.log(x);

// const x = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// const result = x.reduce((pre, current) => pre + current, 1);

// console.log(result);

// console.log(x);
// const x = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// for (const element of x) {
//   if (element >= 5) {
//     console.log(element);
//   } else {
//     console.log(`${element}, hbe na pau ra`);
//   }
// }

// const human = {
//   name: "X",
//   file: "office",
//   class: 9,
//   jat: "gokra",
// };

// for (const key in human) {
//   console.log(key);
// }

// const name2 = "ApuSaha";

// for (const element of name2) {
//   console.log(element);
// }

// const a = "qulity";
// const student = {
//   name: "Apu Saha",
//   class: 5,
//   roll: 12,
//   institate: "saguna primary school",
//   village: "Saguna",
// };

// student[a] = "100%";

// console.log(student);
// console.log(Object.keys(student));
// console.log(Object.values(student));
// console.log(Object.entries(student));

const x = true;

console.log(x ?? "hello babe");
console.log(x || "hello babe");
console.log(x && "hello babe");
