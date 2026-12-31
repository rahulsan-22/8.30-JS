//!Arrays
// are special objects used to store multiple values into a single variable.
// can store different datatypes.
// are mutable (once created can be changed).
// are dynamic in size (no need to fix the length of an array).

//!Creation of an array

//*1)Array Literal
// let trainers = ["Pavan", "Monty", "Ajit", "Deva"];
// console.log(trainers) //['Pavan', 'Monty', 'Ajit', 'Deva']
// console.log(typeof trainers) //object

//*2)Array Constructor
// let random = new Array("Hello", 19, true)
// console.log(random) // ['Hello', 19, true]
// console.log(typeof random) //object

//!Accessing the elements of an array
// using indexing.
// index values starts from zero.
// if the index value is equal to length or greater than the length it returns undefined.
// [] doesnt support negative indexing.
// let breakfast = ["Dosa", "Idli", "Bonda", "Puri", "Vada"]
// console.log(breakfast[0]) //Dosa
// console.log(breakfast[3]) //Puri
// console.log(breakfast[5]) //undefined
// console.log(breakfast[-1]) //undefined

//!Length
// is a property used to determine the total number of elements present in an array.
// console.log(breakfast.length) //5
// console.log(breakfast[breakfast.length - 1]) //Vada
// console.log(breakfast[breakfast.length - 2]) //Puri

//!Mutable?
//Once created can be changed.
// let subjects = ["Html", "Css", "Js"];
// console.log(subjects) // ["Html", "Css", "Js"]
// subjects[1] = "Python"
// console.log(subjects) // ['Html', 'Python', 'Js']

//!Basic Methods
// let reasonsForBeingLate = ["Bus", "Lift"]
// console.log(reasonsForBeingLate) //['Bus', 'Lift']

//*1)push() -- adds element at the end of an array
// reasonsForBeingLate.push("Traffic", "Sleep");
// console.log(reasonsForBeingLate) //['Bus', 'Lift', 'Traffic', 'Sleep']

//*2)pop() -- removes the last element of an array
// reasonsForBeingLate.pop()
// console.log(reasonsForBeingLate) //['Bus', 'Lift', 'Traffic']

//*3)unshift() -- adds element at the starting of an array
// reasonsForBeingLate.unshift("Petrol", "Puncture")
// console.log(reasonsForBeingLate) //['Petrol', 'Puncture', 'Bus', 'Lift', 'Traffic']

//*4)shift() -- removes the first element of an array
// reasonsForBeingLate.shift()
// console.log(reasonsForBeingLate) //['Puncture', 'Bus', 'Lift', 'Traffic']

//! Methods:

//!1)Array.isArray()
// checks weather the given value is an array or not
// if it is an array returns true else returns false
//*Examples:
// console.log(Array.isArray("Hello")) //false
// console.log(Array.isArray(["Hello"])) //true
// console.log(Array.isArray({})) //false
// console.log(Array.isArray([])) //true

//!2)toString()
// converts given array to string
// let subjects = ["Html", "Css", "Js"]
// console.log(subjects.toString()) //"Html,Css,Js"
// console.log(typeof subjects.toString()) //string

//!3)concat()
// combines one or more array into a new array
// let java = ["Pavan", "Praveen", "Ajit"];
// let python = ["Monty", "Deva", "Neeha"]
// console.log(java.concat(python)) //['Pavan', 'Praveen', 'Ajit', 'Monty', 'Deva', 'Neeha']
// console.log(python.concat("Ravi Sir","Pramod",java)) //['Monty', 'Deva', 'Neeha', 'Ravi Sir', 'Pramod', 'Pavan', 'Praveen', 'Ajit']

//!4)join(separator)
// combine the array elements based on the separator in between
// output will be returned in the form of string
// let reasonsForGettingSleep = ["Late","Boring","Ac"]
// console.log(reasonsForGettingSleep.join("-")) //Late-Boring-Ac
// console.log(reasonsForGettingSleep.join("😴")) //Late😴Boring😴Ac
// console.log(reasonsForGettingSleep.join(" ")) //Late Boring Ac

//!5)reverse()
// reverses the array
// let softDrinks = ["Coke", "Sprite", "Sting"]
// console.log(softDrinks.reverse()) //['Sting', 'Sprite', 'Coke']

//!6)includes(searchElement,startIndex)
// checks weather the searchElement is present in the given original array or not.
// returns true if the element is present else returns false.
// supports negative indexing.
// let lunch = ["FriedRice", "WhiteRice", "Biryani", "CurdRice"]
// console.log(lunch.includes("Biryani")) //true
// console.log(lunch.includes("Egg")) //false
// console.log(lunch.includes("FriedRice", 2)) //false
// console.log(lunch.includes("Biryani", 2)) //true
// console.log(lunch.includes("Biryani", -3)) //true
// console.log(lunch.includes("Biryani", -1)) //false

//!7)indexOf(searchElement,startIndex)
// returns the index of the first occurence of the searchElement from the original Array.
// if the element is present it returns index else returns -1
// supports negative indexing.
// let distraction = ["Instagram", "Call", "Late", "Girls", "Call"];
// console.log(distraction.indexOf("Instagram")) //0
// console.log(distraction.indexOf("Call")) //1
// console.log(distraction.indexOf("Whatsapp")) //-1
// console.log(distraction.indexOf("Call", 2)) //4
// console.log(distraction.indexOf("Late", 3)) //-1
// console.log(distraction.indexOf("Late", -4)) //2
// console.log(distraction.indexOf("Late", -2)) //-1

//!8)slice(startIndex,endIndex)
// extract a portion of an array and returns a new array.
// startIndex is included whereas endIndex is excluded.
// supports negative indexing.
// If startIndex is greater than endIndex it returns empty array.
// doesnot modify original array.
// let lastDayOfYear = ["Drinking", "Sleep", "Cake", "Dancing", "Roam"]
// console.log(lastDayOfYear.slice(1, 4)) //['Sleep', 'Cake', 'Dancing']
// console.log(lastDayOfYear.slice(2, 3)) //['Cake']
// console.log(lastDayOfYear.slice(0, 0)) //[]
// console.log(lastDayOfYear.slice(-5, -3)) // ['Drinking', 'Sleep']
// console.log(lastDayOfYear.slice(-4, 3)) //['Sleep', 'Cake']
// console.log(lastDayOfYear.slice(4, 0)) //[]
// console.log(lastDayOfYear) //['Drinking', 'Sleep', 'Cake', 'Dancing', 'Roam']

//!9)splice(startIndex,deleteCount,elementsToBeAdded)
// used to modify the elements of an array.
// in simple words this method helps to add,update,delete the elements of an array
// supports negative indexing.
// splice method returns array of deleted elements
// modifies original array

// let newYear = ["Gym", "WakeUpEarly"]
// console.log(newYear)

//@Add
// newYear.splice(1, 0, "EatHealthy", "StopDrinking")
// console.log(newYear) //['Gym', 'EatHealthy', 'StopDrinking', 'WakeUpEarly']

//@Update
// newYear.splice(3, 1, "WakeUpLate")
// console.log(newYear) // ['Gym', 'EatHealthy', 'StopDrinking', 'WakeUpLate']

//@Delete
// newYear.splice(1, 2)
// console.log(newYear) //['Gym', 'WakeUpLate']

//@Negative Indexing
// newYear.splice(-2, 1, "LearnNewSkill", "EarnMoney")
// console.log(newYear) //['LearnNewSkill', 'EarnMoney', 'WakeUpLate']

//!Higher Order Methods
// accept callback functions as an argument.
// they simplying the concept of looping.
// widely used in modern javascript and react applications.

//!1)forEach(fn(element,index,array))
// itterates upon the array elements and perform a specific operartion.
// it cannot return values if returned give undefined.
// let trainers = ["Monty", "Pavan", "Deva"]
// trainers.forEach((element,index,array) => {
//   console.log(element+" 💥")
//   console.log(element.toUpperCase())
//   console.log(element.length)
//   console.log(element[0])
//   console.log(index)
//   console.log(array)
// })

// let forEachOutput = trainers.forEach((hero) => {
//   return `Namaste ${hero}`
// })
// console.log(forEachOutput)

//!2)map(fn(element,index,array))
// itterates upon the array elements and perform a specific operartion.
// it returns an array of transformed elements
// trainers = ["Monty", "Pavan", "Deva"]
// trainers.map((element,index,array) => {
//   console.log(element+" 💥")
//   console.log(element.toUpperCase())
//   console.log(element.length)
//   console.log(element[0])
//   console.log(index)
//   console.log(array)
// })

// let mapOutput = trainers.map((hero) => {
//   return `Namaste ${hero}`
// })
// console.log(mapOutput)

//!3)filter(fn(element,index,array))
// returns all the elements of an array that satisfy the condition.
// if none of the elements satisfy the condition it returns empty array.
// let marks = [15, 55, 35, 95, 65]
// let filteredMarks = marks.filter((value) => {
//   return value > 50
// })
// console.log(filteredMarks) //[55,95,65]

//!4)find(fn(element,index,array))
// returns first element that satisfy the condition.
// if none of the elements satisfy the condition it returns undefined.
// let findMarks = marks.find((value) => {
//   return value > 60
// })
// console.log(findMarks) //95

//!5)some(fn(element,index.array))
// returns true if atleast one of the array element satisfy the condition
// if none of the elements satisfy the condition it returns false.
// let someOutput = marks.some((value) => {
//   return value > 50
// })
// console.log(someOutput) //true

//!6)every(fn(element,index.array))
// returns true if all of the array element satisfy the condition else false
// let everyOutput = marks.every((value) => {
//   return value > 50
// })
// console.log(everyOutput) //false

//!7)reduce(fn(accumulator,element,index,array),initialValue)
// transforms entire array into a single value
// let numbers = [1, 2, 3, 4, 5]
// let output = numbers.reduce((sum,element,index,array) => {
//   return sum+=element
// },0)
// console.log(output)

//!8)sort(compareFn)
// arranges the array elements in ascending order
//*Note :
// a-b => Ascending Order
// b-a => Descending Order
// --> If compareFunction returns a negative value, 'a' comes before 'b'.
// --> If compareFunction returns a positive value, 'b' comes before 'a'.
// --> If compareFunction returns 0, positions remain unchanged.
let marks = [15, 55, 35, 100, 65]
console.log(marks.sort((a, b) => a - b)); //[15,35,55,65,100]
console.log(marks.sort((a, b) => b - a)); //[100, 65, 55, 35, 15]
