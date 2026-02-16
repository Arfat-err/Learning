//---------- PROBLEM 1 --------

// let hello = "Hello world";
// console.log(hello)

// ---------PROBLEM 2 ------

// function sum(a,b){
//  let sum = a + b ;
//  return sum;
// }

// console.log(sum(10,20))

// ------- PROBLEM 3 ------

// function areaOfRectangle(length,width){

// if(length <= 0 ){
//     throw new RangeError("length should be a positive numbers")
// }

// if(width <= 0 ){
//     throw new RangeError("width should be a positive numbers")
// }

//  let areaOfRectangle = length * width;
//  console.log(areaOfRectangle)
// }

// areaOfRectangle(20,-20)

// -------- PROBLEM 4 ------

// function evenOdd(num){
// if(num % 2 === 0){
//     console.log("its an even number ")
// }else{
//     console.log("its an odd number")
// }
// }

// evenOdd(3);

// ------ PROBLEM 5 ------

// function smallestNumber(num1, num2, num3) {
//     const smallest = Math.min(num1, num2, num3);
//     console.log(`smallest number is ${smallest}`);
// }

// smallestNumber(1,2,3)

// ----- PROBLEM 6 -----

// const str = 'hi my name is arfat'
// const arr = str.split(" ");
// let largestChar = ''
// arr.map((elem)=>{
//     if(elem.length > largestChar.length){
//         largestChar = elem;
//     }
// })
// console.log(largestChar)

// ----- PROBLEM 7 -----

// const arr1 = [10,20,30,40]
// const arr2 = [10,20,30,40]
// let arr3 = arr2;
// console.log(arr1 == arr2)
// console.log(arr2 == arr3)
// console.log(arr1 == arr3)
// console.log(typeof(null))

// let arr = [1,2,3,4,5]
// let newArr = arr.map((elem)=>{
//     return elem>3
// })
// console.log(newArr)

// const strings = ["apple", "kiwi", "banana", "grape"];
// let smallest = '';

// for (let i = 1; i < strings.length; i++) {
//   if (strings[i].length < smallest.length) {
//     smallest = strings[i];
//   }
// }

// console.log(smallest);

// const arr = [1,2,3,3,4,5,5]
// const max_value = Math.max(...arr)
// console.log(max_value)
// const hashArray =  Array(max_value + 1).fill(0)
// console.log(hashArray)

// const str = "Arfat"
// let reversed = ""
//     for(let i= str.length - 1 ; i>=0; i--){
//         reversed += str[i]
//     }

// console.log(reversed)

// let add = (num1, num2) => num1 + num2;
// console.log(add(10,20))

// function rollADie(numberOfSides = 6) {
//     return Math.floor(Math.random() * numberOfSides) + 1;
// }

// console.log(rollADie(3))

// function reverseString(str){
//     let num = str.toString();
//     let result = "";
//     for (let i = num.length -1; i >= 0; i--){
//         result += num[i];
//     }
//     console.log(result)
// }

// reverseString(564163436)

// -------- PROBLEM 8 ------

let factorial = (num) => {
  let result = 1;
  if (num <= 0) {
    return "undefined for negative numbers";
  } else {
    for (let i = 1; i <= num; i++) {
      result = result * i;
    }
  }
  return result;
};

console.log(factorial(0));
