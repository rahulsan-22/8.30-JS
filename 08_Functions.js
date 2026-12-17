//! 1) Function Declaration
// It is the most common or traditional way of creating function

//! i)Normal Function
// It is a function declared or created using function keyword and specifying function name.
// They dont accept any parameters or return any value.

//*Example 1:
// function greet() {
//   console.log("Good Morning Guys 🤩");
// }
// greet()
// greet()

//*Example 2:
// function add() {
//   let a = 10;
//   let b = 20;
//   console.log(a + b);
// }
// add();

//! ii)Parameterized Function
// It is a type of function which accepts inputs from the user through parameters.
// Arguments - are the values sent to the function.
// Parameters - are the variables which stores arguments.

//*Example :
// function findingPow(x, y) {
//   console.log(x ** y) //25 //100 //2 //NaN
// }
// findingPow(5, 2)
// findingPow(10, 2)
// findingPow(2, 1, 3)
// findingPow(2)

//! iii)Return Function
// It is a type of function which sends a value back.
// Code after return keyword will not be executed.

//*Example 1:
// function proposal() {
//   return "I love you 🥳"
// }
// let rightTime = proposal()
// console.log(rightTime)

//*Example 2:
// function sub(a, b) {
//   return a + b;
//   console.log("Hello");
// }
// console.log(sub(10, 5));
// console.log(sub(1, 3));

//! 2)Function Expression
// If the functions are stored in a variable,they are referred as function expression
// Functions are treated like values.

//*Example :
// let example = function demo() {
//   console.log("Bye")
// }
// example()

//! i)Anonymous Function
// They are the type of function which donot have a function name.
// store them in a variable , commonly used as callback functions.

//*Example 1:
// let something = function () {
//   console.log("How are you?")
// }
// something()

//*Example 2:
// const product = function (a,b) {
//   console.log(a*b)
// }
// product(3,5)
// product(10,2)

//*Example 3:
// const wish = function (user) {
//   return "Welcome " + user;
// }
// console.log(wish("Pavan"));
// let output = wish("Monty");
// console.log(output)

//! ii)Arrow Function
// ES6 (2015).
// shorter syntax to create a function.
// doesnot have function keyword as well as function name.
// modern js and react applications.
// lambda expressions.

//*Example 1: (Normal Arrow Function)
// let breakfast = () => {
//   console.log("Had Breakfast?")
// }
// breakfast()

//*Example 2: (Parameterized Arrow Function)
// let div = (a,b)=> {
//   console.log(a/b)
// }
// div(9,3)
// div(9, 4)

//*Types (Based on return keyword)

//! a)Explicit Return Arrow Function
// If you need to return a value and if you use return keyword then it is a explicit return arrow function.
//*Example:
// let explicit = (a, b) => {
//   return a+b
// }
// console.log(explicit(2, 3))

//! b)Implicit Return Arrow Function
// If you need to return a value and we dont use return keyword then it is a implicit return arrow function.
// Single line expressions
// remove return keyword as well as curly braces
// let implicit = (a,b)=> a+b
// console.log(implicit(2, 3))

//!Behavior

//* a)Single Parameter (No need to specify parenthesis for parameters)
// const askSomething = msg => msg
// console.log(askSomething("How is your life going on?"))

//* b)No Parameters (If there are no parameters then we can replace parenthesis with underscore)
// const hadChai = _ => true
// console.log(hadChai())

//! iii)Immediately invoked function expression (IIFE)
// This type of functions are executed immediately after their declartion.
// This type of functions are wrapped inside () and executed immediately using the same pair of parenthesis.
// single time use.
// avoids global scope pollution.

//*Example 1:
// (() => {
//   console.log("Please dont be late to the class")
// })();

//*Example 2:
// (function (a, b) {
//   console.log(a + b)
// })(10, 20);

//*Example 3:
// (() => {
//   var trainer = "Ajit";
//   console.log(trainer)
// })();

//*Example 4:
// let sum = ((a, b) => {
//   return a + b;
// })(10, 20);
// console.log(sum)

//!Higher Order Functions (HOF):
// A function can be called as HOF if -
// i)Function takes another function as an argument.
// or
// ii)Function returns another function.

//* i)Function takes another function as an argument.

//*Example 1:
// function user(trainer, msg, fn) {
//   return fn(trainer, msg) //askQuestion("Pavan","How is your life going on?")
// }
// function askQuestion(trainer, msg) {
//   console.log("Hello " + trainer + " " + msg)
// }
// user("Pavan", "How is your life going on?", askQuestion);

//*Example 2:
// let add = (a, b) => a + b;
// let sub = (a, b) => a - b;
// let mul = (a, b) => a * b;
// let div = (a, b) => a / b;

// let calculator = (a,b,fn) => {
//   return fn(a,b) //add(10,20) //30
// }
// console.log(calculator(10,20,add))
// console.log(calculator(10,20,sub))
// console.log(calculator(10,20,mul))
// console.log(calculator(10,20,div))

//Note: The function which is passed as an argument to hof is called as callback function.

//* ii)Function returns another function

//*Example 1:
// function outer() {
//   console.log("Outer Function Executed")
//   return function inner() {
//     console.log("Inner Function Executed")
//   }
// }
//@1st Way of executing
// let result = outer()
// result()
//@2nd Way of executing
// outer()()

//*Example 2:
// const qspiders = ()=> {
//   let trainer = "Monty";
//   return () => {
//     let subject = "Python";
//     return () => {
//       let durationInDays = 90
//       return () => {
//         console.log("Hi There ! Myself "+trainer+",I teach "+subject+" in "+durationInDays+" days")
//       }
//     }
//   }
// }
//@1st Way of executing
// let step1 = qspiders()
// let step2 = step1()
// let step3 = step2()
// step3()
//@2nd Way of executing (Currying)
// qspiders()()()()

//*Example 3:
// function lunch() {
//   const restaurant = "Krishnapattnam";
//   return function () {
//     return () => {
//       console.log(restaurant)
//     }
//   }
// }
//@1st Way of executing
// let l1 = lunch()
// let l2 = l1()
// l2()

//@2nd Way of executing (Currying)
// lunch()()()

//!Function Currying
// It is the process of transforming a function taking multiple arguments into nested series of function each taking single argument.

//*Function taking multiple arguments
function add1(a, b, c) {
  return a + b + c;
}
console.log(add1(10, 20, 30));

//*Nested series of function each taking single argument.
let add2 = a => b => c => a + b + c;
console.log(add2(10)(20)(30))