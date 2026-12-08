//!Global Scope
// var a = 10;
// let b = 20;
// const c = 30;
//*Accessing directly ✅
// console.log(a);
// console.log(b);
// console.log(c);
//*Accessing inside a function ✅
// function demo1() {
//   console.log(a);
//   console.log(b);
//   console.log(c);
// }
// demo1()
//*Accessing inside a block ✅
// {
//   console.log(a);
//   console.log(b);
//   console.log(c);
// }

//!Global vs Script Scope
//*Only the variables declared using var keyword are accessible through window object
// console.log(window.a) //10
// console.log(window.b) //undefined
// console.log(window.c) //undefined

//!2) Local /Function Scope
// function demo2() {
//   {
//     var sub1 = "Html";
//     let sub2 = "Css";
//     const sub3 = "Js";
//   }
  //*Even tough the variables declared inside the block which is inside a function let and const cant be accessed outside the block which is inside the function Therefore only var keyword belongs to local/function scope
//   console.log(sub1) //Html
//   console.log(sub2) //Uncaught ReferenceError: sub2 is not defined
//   console.log(sub3) //Uncaught ReferenceError: sub3 is not defined
// }
// demo2()
//*Accessing outside the function
// console.log(sub1) //Uncaught ReferenceError: sub1 is not defined
// console.log(sub2) //Uncaught ReferenceError: sub2 is not defined
// console.log(sub3) //Uncaught ReferenceError: sub3 is not defined


//!3)Block Scope
// {
//   var name1 = "Monty";
//   let name2 = "Pavan";
//   const name3 = "Ajit"
//   console.log(name1) //Monty
//   console.log(name2) //Pavan
//   console.log(name3) //Ajit
// }
//*According to the rule varibles should not be accessible outside the block but var keyword is accesible Therefore only let and const belongs to Block Scope.
// console.log(name1)
// console.log(name2)
// console.log(name3)

//!Lexical Scope
function outer() {
  let user = "Someone"
  let age = 20
  function inner() {
    console.log(age)
  }
  inner()
}
outer()