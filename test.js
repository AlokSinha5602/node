// console.log("hello");

// var a = 5;
// var a = 10;
// console.log(a);

// let a = 5;
// a = 1;
// console.log(a);

// let a = 5, b =10;
// [a,b] = [b,a];
// console.log(a,b);
// console.log(typeof a);

// function isEven(num) {
//     return num % 2 === 0 ? "Even" : "Odd";
// }
// console.log(isEven(5));
// console.log(isEven(10));

// function reverseString(str) {
//     let reversed ="";
//     for (let i = str.length - 1; i>=0; i--){
//         reversed += str[i];
//     }
//     return reversed;
// }
// console.log(reverseString("hello"));

// function toUpperCase(str) {
//     // let upperStr = "";
//     // for (let i = 0; i < str.length; i++) {
//     //     upperStr += str[i].toUpperCase();
//     // }
//     return str.toUpperCase();

// }
// console.log(toUpperCase("hello"));

// reverse an array
// function reverseArray(arr) {
//     let res = [];
//     for (let i = arr.length - 1; i >= 0; i-- )
//         res.push(arr[i]);
//     return res;
// }
// console.log(reverseArray([1, 2, 3, 4]));
// // console.log(reverseArray([1, 2, 3, 4]));

// // find maximum and minimum in array
// function findMaxMMin(arr) {
//     let max = arr[0];
//     let min = arr[0];
//     for (let i = 1; i < arr.length; i++) {
//         if (arr[i] > max) {
//             max = arr[i];
//         }
//         if (arr[i] < min) {
//             min = arr[i];
//         }
//     }
//     return { max, min };
// }