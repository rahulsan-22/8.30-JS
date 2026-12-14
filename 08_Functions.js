//! 1) Function Declaration
// It is the most common or traditional way of creating function

//! i)Normal Function
// It is a function declared or created using function keyword and specifying function name.
// They dont accept any parameters or return any value.

//*Example 1:
function greet() {
  console.log("Good Morning Guys 🤩");
}
greet()
greet()

//*Example 2:
function add() {
  let a = 10;
  let b = 20;
  console.log(a + b);
}
add();

//! ii)Parameterized Function
// It is a type of function which accepts inputs from the user through parameters.
// Arguments - are the values sent to the function.
// Parameters - are the variables which stores arguments.

//*Example :
function findingPow(x, y) {
  console.log(x ** y) //25 //100 //2 //NaN
}
findingPow(5, 2)
findingPow(10, 2)
findingPow(2, 1, 3)
findingPow(2)

//! iii)Return Function
// It is a type of function which sends a value back.
// Code after return keyword will not be executed.

//*Example 1:
function proposal() {
  return "I love you 🥳"
}
let rightTime = proposal()
console.log(rightTime)

//*Example 2:
function sub(a, b) {
  return a + b;
  console.log("Hello");
}
console.log(sub(10, 5));
console.log(sub(1, 3));