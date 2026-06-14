/* //1.
let num = Number("123");
num += 7;
console.log(num); */

/* //2.
let x = 0;
if (x) {
  console.log("Valid");
} else {
  console.log("Invalid");
} */

/* //3.
const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
for (let i = 0; i < arr.length; i++) {
  const ele = arr[i];
  if (ele % 2 == 0) {
    continue;
  }
  console.log(ele);
} */

/* //4.
const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const even = arr.filter((ele) => {
  return ele % 2 === 0;
});
console.log(even); */

/* //5.
const arr1 = [1,2,3]
const arr2 = [4,5,6]
const arr3 = [...arr1,...arr2]
console.log(arr3) */

/* //6.
let day = 2;
switch (day) {
  case 1:
    console.log("Sunday");
    break;
  case 2:
    console.log("Monday");
    break;
  case 3:
    console.log("Tuesday");
    break;
  case 4:
    console.log("Wednesday");
    break;
  case 5:
    console.log("Thursday");
    break;
  case 6:
    console.log("Friday");
    break;
  case 7:
    console.log("Saturday");
    break;
} */

/* //7.
const arr = ["a", "ab", "abc", "abcd", "abcde"];
const strlength = arr.map((ele) => {
  return ele.length;
});
console.log(strlength); */

/*//8.
function checkDivisible(num) {
    if (num % 3 === 0 && num % 5 === 0) {
        console.log("Divisible by both");
    }
    else{
        console.log("Not Divisible by both");
    }
}
checkDivisible(15); */

/*//9.
const calcSquare = (num) => {
  return num ** 2 ;
};
console.log(calcSquare(5)); */

/*//10.
const person = {
  name: "Mahmoud",
  age: 21,
};
function formatString({name, age}) {
  return `${name} is ${age} years old.`;
}
console.log(formatString(person)); */

//11.
/* function sum(...data) {
  return data.reduce((total, curr) => total + curr, 0);
}
console.log(sum(1, 2, 3, 4, 5)); */

/*//12.
function message(){
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Success");
    },3000);
  })
}
message().then((result)=>{
  console.log(result);
}) */

/* //13.
function findNum(arr) {
  return Math.max(...arr);
}
console.log(findNum([1, 3, 7, 2, 4])); */

/* //14.
function returnKey(data) {
  return Object.keys(data);
}
console.log(returnKey({ name: "John", age: 30 })); */

/*//15.
function splitString(str) {
  return str.split(" ");
}
console.log(splitString("The quick brown fox")); */

//================================================================//

/* 1. ForEach iterate over an array and print all elements while you can not stop it once it starts even with break or continue and you cannot use async and await.It will be used if i want to upload data to database and i want to make sure that all data is uploaded at the same time before moving to the next step.
For of iterate over an array and print all elements while you can stop even if it starts with break or continue and can you use async and await with it so you can control the loop.It will be used if i want to iterate over an array and perform asynchronous operations on each element and send data one by one */

/* 2. Hositing is accessing a variable before its declaration like this:
console.log(x);
var x = 5; // Output: undefined
// and in let and const it will give an error even though they are hoisted but not initialized this means that the block of code is aware of the variable but cannot be used until it is has been declared like this:
// console.log(y);
// let y = 5; // ReferenceError: Cannot access 'y' before initialization 
 Temporal Dead Zone is the period between accessing a variable and its declaration where the variable is in a "dead zone" and cannot be accessed. variables declared with let and const are hoisted but not initialized, which means they are in a temporal dead zone until they are declared. If you try to access them before declaration, it will throw a ReferenceError. 
 
 let z; //virtually hoisted but not initialized so it is in temporal dead zone until line 142 where it's declared and initialized
 

 console.log(z);

 
 
 let z = 10;
*/

/* 3. == compares values only while === compares values and data type */

/* 4. it works by making 2 block of codes one for try and one for catch. try block contains the code that might throw an error and if doesn't throw an error it will be executed, and catch block contains the code that handles the error. It's important for async and await because when we write async/await with try catch it provides cleaner way to write asynchronous code with promises.If the status of the promise is fulfilled then the code will run normally in try block and if the status of promise is reject then it will be handled by catch */

/* 5. Type Conversion is the process in which data types are converted from one type to another manually using built in functions like Number(), String(), Boolean().
for Example:
let x = "5"; // 5 is string here
let y = Number("5"); // 5 is a number here

Type Coercion is the process in which data types are automatically converted by JavaScript when performing operations between different data types.
for Example:
let x = "5";
let y = 10;
console.log(x+y) // Output:510 
console.log(x-y) // Output:-5
*/
