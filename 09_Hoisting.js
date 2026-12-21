//!Hoisting :
// is a default mechanism in which the declarations of variables and functions are moved to the top of the scope.
// If memory is allocated to the variables even before we reach till that line then hoisting is done.

//!Example 1:
// function demo() {
//   console.log("Start")
//   var a = 10;
//   let b = 20;
//   const c = 30;
//   console.log("End")
// }
// demo()

//!Example 2: var keyword
//* Hoisting is done for var keyword and its initial value is undefined
// function demo1() {
//   console.log(a);
//   var a = 10;
// }
// demo1()

//!Example 3: let keyword
//*Hoisting is done but the value is not initialized or unavailable (because of TDZ) due to this accessible before their declartion will return an error
// function demo2() {
//   console.log(b); //Uncaught ReferenceError: Cannot access 'b' before initialization
//   let b = 20;
// }
// demo2()

//!Example 4: const keyword
//*Hoisting is done but the value is not initialized or unavailable (because of TDZ) due to this accessible before their declartion will return an error
// function demo3() {
//   console.log(c); //Uncaught ReferenceError: Cannot access 'b' before initialization
//   const c = 20;
// }
// demo3()

//!TDZ (Temporal Dead Zone)
// It is the time duration between the creation of a variable and its initialization.
// Only let and const keywords fall into TDZ.

//!Functions

//!Normal Function
//* Hoisting is done and its initial value is entire function due to this i can call the function even before its declaration.
// console.log("Start")
// something()
// function something() {
//   console.log("Nothing")
// }
// console.log("End");

//!Function Expression

//!var
//*Hoisting is done and the value allocated is undefined due to which accessing before declaration throws an error.
// console.log("start")
// expression1()  //undefined()
// var expression1 = () => {
//   console.log("Hello")
// }
// console.log("end")

//!let
//*Hoisting is done and the value is not initialised due to which accessing before declaration throws an error.
// console.log("start")
// expression2() //value unavailable()
// let expression2 = () => {
//   console.log("Hello")
// }
// console.log("end")

//!const
//*Hoisting is done and value is not initialised due to which accessing before declaration throws an error
// console.log("start")
// expression3()  //value unavailable()
// const expression3 = () => {
//   console.log("Hello")
// }
// console.log("end")