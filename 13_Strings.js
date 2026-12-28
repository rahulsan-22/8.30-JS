//! Strings:
// are sequence of characters used to represent textual data in javascript.
// are enclosed in Single Quotes(''),Double Quotes("") or Backticks(``).
// are immutable (after creation cannot be changed).

//!Ways of creating a string

//*1)Using Single Quotes ('')
// let trainer = 'Pavan';
// console.log(trainer);
// console.log(typeof trainer)

//*2)Using Double Quotes ("")
// let subject = "Core Java";
// console.log(subject);
// console.log(typeof subject)

//*3)Using Backticks (``)
// ES6
// Template Literals
// Supports interpolation using ${} and multi-line strings
// Interpolation means writing expression inside strings
// let duration = `90`
// console.log(duration)
// console.log(typeof duration)
// console.log(`My name is ${trainer} I teach ${subject} in ${duration - 5} days`);
// console.log(`
// H
// I
// `)

//!Accessing the characters of a string.
// To access the characters of a string we use indexing concept
// Index value always starts from 0.
// If the index value is equal to length or greater than length it returns undefined.
// Negative indexing is not supported.
// let breakfast = 'Dosa';
// console.log(breakfast[0]) //D
// console.log(breakfast[2]) //s
// console.log(breakfast[4]) //undefined
// console.log(breakfast[-1]) //undefined

//!Length
// is a property which returns the total number of characters in a string.
// let dosaType = "Masala Dosa"
// console.log(dosaType.length) //11
// console.log(dosaType[dosaType.length - 1]) //a
// console.log(dosaType[dosaType.length - 2]) //s

//!Strings are immutable?
//Once created cannot be changed.
// let data = "Hi";
// console.log(data);
// data[1] = "a";
// console.log(data);

//!Methods:

//!1)toLowerCase()
// converts to lowercase
// let market = 'PVT';
// console.log(market.toLowerCase())

//!2)toUpperCase()
// converts to uppercase
// let restaurant = "Krishnapattnam";
// console.log(restaurant.toUpperCase())

//!3)at(index)
// returns the character at the specified index.
// If the index value is equal to length or greater than length it returns undefined.
// Negative indexing is supported.
// let classStatus = "Sleeping";
// console.log(classStatus.at(0)) //S
// console.log(classStatus.at(5)) //i
// console.log(classStatus.at(8)) //undefined
// console.log(classStatus.at(-2)) //n

//!4)trim()
// removes the spaces at the beginning and end of a string.
// let fullName = "   Model Monty   ";
// console.log(fullName.trim())

//!5)slice(startIndex,endIndex)
// extract a portion of string.
// startIndex is included where as endIndex is excluded.
// extraction always takes from left to right side.
// -ve Index values are accepted (considered from the end).
// If startIndex is greater than endIndex it returns empty string.
// doesnt effect original string.
// let icecream = "Chocolate Cone";
// console.log(icecream.slice(0, 5)) //Choco
// console.log(icecream.slice(3, 9)) //colate
// console.log(icecream.slice(1, 1)) //""
// console.log(icecream.slice(6)) //ate Cone
// console.log(icecream.slice(-9, -1)) //late Con
// console.log(icecream.slice(-9, 10)) //late
// console.log(icecream.slice(5, 2)) //""
// console.log(icecream.slice(-100, 3)) //Cho
// console.log(icecream)

//!6)substring(startIndex,endIndex)
// extract a portion of string.
// startIndex is included where as endIndex is excluded.
// extraction always takes from left to right side.
// -ve Index values are converted to zero (0)
// If startIndex is greater than endIndex it swaps the index.
// doesnt effect original string.
// let icecream = "Chocolate Cone";
// console.log(icecream.substring(0, 5)) //Choco
// console.log(icecream.substring(3, 9)) //colate
// console.log(icecream.substring(1, 1)) //""
// console.log(icecream.substring(6)) //ate Cone
// console.log(icecream.substring(-9, -1)) //""
// console.log(icecream.substring(-9, 10)) //Chocolate
// console.log(icecream.substring(5, 2)) //oco
// console.log(icecream.substring(-100, 3)) //Cho
// console.log(icecream) //Chocolate Cone

//!7)replace(oldString,newString)
// replaces only the first occurence of old string with a new string
// replaceAll() - replaces all the occurences of the old string with a new string.
// let something = "I LOVE MYSELF I LOVE MYSELF"
// console.log(something.replace("LOVE","HATE")) //I HATE MYSELF I LOVE MYSELF
// console.log(something.replaceAll("LOVE","HATE")) //I HATE MYSELF I HATE MYSELF

//!8)includes(searchString,startIndex)
// checks weather the given substring is present in the original string or not
// if present it returns true else returns false.
// -ve index are converted to zero
// let subject = "Core Java";
// console.log(subject.includes("r")) //true
// console.log(subject.includes("z")) //false
// console.log(subject.includes("re", 2)) //true
// console.log(subject.includes("re", 3)) //false
// console.log(subject.includes("ava", -100)) //true

//!9)indexOf(searchString,startIndex)
// returns the index of the first occurence of a string
// if present it returns index else returns -1.
// -ve index are converted to zero
// let subject = "Core Java";
// console.log(subject.indexOf("r")) //2
// console.log(subject.indexOf("z")) //-1
// console.log(subject.indexOf("re", 2)) //2
// console.log(subject.indexOf("re", 3)) //-1
// console.log(subject.indexOf("ava", -100)) //6
// console.log(subject.indexOf("a", 3)) //6
// console.log(subject.indexOf("a", 7)) //8

//!10)split(separator)
// divides the string based on the separator and returns output in the form of array
// let iplTeams = "SRH RCB DC KKR"
// console.log(iplTeams.split(" ")) //["SRH","RCB","DC","KKR"]
// console.log(iplTeams.split("R")) //["S","H ","CB DC KK",""]

//!11)startsWith(searchValue,startIndex)
// checks weather the given string starts with the search value or not
// If it starts with the search value it returns true else returns false
// negative index are treated as Zero.
// default startIndex is considered as zero.
// let str11 = "Good Morning Guys"
// console.log(str11.startsWith("G")) //true
// console.log(str11.startsWith("r")) //false
// console.log(str11.startsWith("Go",0)) //true
// console.log(str11.startsWith("Go",5)) //false
// console.log(str11.startsWith("Go", -100)) //true

//!12)endsWith(searchValue,length)
// checks weather the given string ends with the search value or not
// If it ends with the search value it returns true else returns false
// negative length are treated as Zero.
// default length depends upon the string length
// let str12 = "Chicken Biryani"
// console.log(str12.endsWith("ni")) //true
// console.log(str12.endsWith("ri")) //false
// console.log(str12.endsWith("ryan",14)) //true
// console.log(str12.endsWith("ryan",13)) //false
// console.log(str12.endsWith("ryan",-100)) //false
// console.log(str12.endsWith("",-100)) //true