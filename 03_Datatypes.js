//!Primitive Datatypes

//!1)Number
// let num1 = 10;
// let num2 = 20.5;
// let num3 = 10000000000;
// console.log(num1);
// console.log(typeof num1);
// console.log(num2);
// console.log(typeof num2);
// console.log(num3);
// console.log(typeof num3);

//!2)String
// let trainer = "Monty";
// let favLetter = `M`
// let favNumber = 10
// console.log(trainer)
// console.log(typeof trainer)
// console.log(favLetter)
// console.log(typeof favLetter)
// console.log(favNumber)
// console.log(typeof favNumber)

//!3)Boolean
// let feelingSleepy = true;
// let isJsIntersting = false;
// console.log(feelingSleepy);
// console.log(typeof feelingSleepy);
// console.log(isJsIntersting);
// console.log(typeof isJsIntersting);

//!4)Undefined -- absence of a value for a variable or unintialized variable
// let box;
// console.log(box); //undefined
// console.log(typeof box); //undefined

//!5)Null -- intentional absence of a value for a variable
// let breakfast = null;
// console.log(breakfast); //null
// console.log(typeof breakfast); //historical bug in js

//!6)BigInt
// let accountNo = 987654321098765421n
// console.log(accountNo)
// console.log(typeof accountNo)

//!7)Symbol
// let pythonTrainer = Symbol("Monty")
// let model = Symbol("Monty")
// console.log(pythonTrainer == model)
// console.log(pythonTrainer)
// console.log(typeof pythonTrainer)

//!2)Non-Primitive

//!1)Array
let marks = [45, 85, 10, 90]
console.log(marks)
console.log(typeof marks) // object - arrays are not a separate primitive data type; they are a specialized type of object
let random = [10, true, "Remote"]
console.log(random)
console.log(typeof random)

//!2)Object
let breakfast = {
  name: "Dosa",
  type: "Masala",
  price: 40,
  isTasty: true
}
console.log(breakfast)
console.log(typeof breakfast)

//!3)Function
function add(a,b) {
  console.log(a+b)
}
add(10,20)
add(5,6)
add(1,3)