//!Re-declaration
var userName = "Monty";
var userName = "Pavan";
console.log(userName); //Pavan

let age = 25;
let age = 30;
console.log(age); //Uncaught SyntaxError: Identifier 'age' has already been declared

const salary = 100000;
const salary = 50000;
console.log(salary); //Uncaught SyntaxError: Identifier 'salary' has already been declared

//!Re-initialization
var breakfast = "Dosa";
breakfast = "Puri";
console.log(breakfast); //Puri

let type = "Masala";
type = "Onion";
console.log(type); //Onion

const price = 40;
price = 45;
console.log(price); //Uncaught TypeError: Assignment to constant variable.

//!Must initialize while declaration?
var subject;
console.log(subject); //undefined

let trainer;
console.log(trainer); //undefined

const duration;
console.log(duration); //Uncaught SyntaxError: Missing initializer in const declaration