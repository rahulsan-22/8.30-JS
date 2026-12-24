//!Example 1:
// console.log("Start")
// function outer() {
//   var a = 10;
//   let b = 20;
//   function inner() {
//     const c = 30;
//     console.log(b + c);
//   }
//   inner()
// }
// outer()
// console.log("End")

//!Example 2:
console.log("Start")
function counter() {
  let count = 0;
  return function () {
    count++;
    console.log(count);
  };
}
const increment = counter();
increment();
increment();
console.log("End")