/*// Print All Elements of an Array
let arr = [1, 2, 3, 4, 5];

for(let value of arr) {
    console.log(value);
}*/

/*// Find Sum of Arry Elements
let numbers = [10, 15, 20];
let sum = 0;

for(let num of numbers) {
    sum += num;
}
console.log("Sum =", sum);*/

/*// Print Only Even Numbers 
let arr =[1, 2, 3, 4, 5, 6];

for (let num of arr) {
    if(num % 2 === 0) {
        console.log(num);
    }
    // else {
    //     console.log(num + " is odd number");
    // }
} */

/*// Count Total Elements
let arr = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
let count = 0;

for (let value of arr) {
    count++;
}
console.log("Total Elements =", count);*/

/*// Find Maximum Arry
let arr = [ 2, 10, 8, 4]

let max = arr[0];

for(let num of arr) {
    if(num > max) {
        max = num;
    }
}
console.log("max:", max)*/

/*// Multiply Each Element by 2
let arr = [2, 4, 6, 8];

// for(let i = 0; i < arr.length; i++) {
//     arr[i] = arr[i] *2;
// }

for(let num of arr) {
    console.log(num * 2);
}
// console.log(arr); */

// Print Charactors of a String
/* let str = "JavaScript";

for(let char of str) {
    console.log(char);
}*/

// Count Vowels in a String
/* let str = "javaScript";
let count = 0;

for(let char of str) {
    if(char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u' || char === 'A' || char === 'E' || char === 'I' || char === 'O' || char === 'U') {
        count++;
    }
   if("aeiou".includes(char)) {
    count++;
   }
}
console.log("Total Vowels =", count);
*/
/*// Convert Arry in Uppercase
let arr = ["Hello world"];

for(let word of arr) {
    console.log(word.toUpperCase());
}*/

// Find Total of Numbers Greater than 10
let arr = [5, 20, 8, 16, 12,4]
let sum = 0;
let count = 0;

for(let num of arr) {
    if (num > 10) {
        sum += num;
        count++;
    }
}
console.log("sum:", sum);
console.log("Total Numbers Greater than 10 =", count);