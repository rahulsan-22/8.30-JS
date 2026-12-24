//!Execution Context
// is a area or environment where our js code is executed.
// It consists of variable declarations,function declaration,scope chains etc...
// When does execution context gets created -
// i)Whenever global code executes.
// ii)Whenever function is invoked.

//!Types
// There are 2 types of execution context
// 1) Global Execution Context - created when top level code executes.
// 2) Function Execution Context - created when function is invoked

//!Phases
// Each type of execution context runs in 2 phases :
// 1) Memory Creation Phase
// 2) Code Execution Phase

//! 1) Memory Creation Phase
// Memory allocation will be done for varaibles and functions.
// They will be allocated with their default or initial values.
// Default values:
// var - undefined
// let  - value unavailable
// const  - value unavailable
// Function Declaration - entire function
// Function Expression with var - undefined
// Function Expression with let - value unavailable
// Function Expression with const - value unavailable

//! 2) Code Execution Phase
// Code executes line by line.
// Variables will get their actual values.
// Function gets invoked.
// New Function Execution Context gets created whenever function is invoked.

//!Example 1:
// var a = 10;
// let b = 20;
// function example1() {
//   const c = 30;
//   console.log(a + b + c);
// }
// example1()

//!Example 2:
// console.log("Start");
// function one() {
//   var name1 = "Monty";
//   console.log(name1);
// }
// let two = function () {
//   let name2 = "Pavan";
//   console.log(name2);
// }
// const three = () => {
//   const name3 = "Ajit";
//   console.log(name3);
// }
// three()
// two()
// one()
// console.log("End");
