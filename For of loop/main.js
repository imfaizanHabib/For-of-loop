// Print all elements of an array
/*let num = [1, 2, 3, 4, 5];

for(let key of num) {
    console.log(key);
};*/

// Find sum of arr
/*let numbers = [10, 20, 30];
let sum = 0;

for (let num of numbers) {
    sum+=num
}
console.log("sum =", sum);
// console.log(sum)*/

// Print of even numbers
/*let arr = [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let num of arr) {
    if (num%2===0) {
        console.log(num);
    } else {
        // console.log(num + "is odd numbers");
    }
}*/

// Count total elements
/*let arr = [ 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
let count = 0;

for (let num of arr) {
    count++;
}
console.log("Total number of =", arr); */

// Find Maximum arr
/*let arr = [ 30, 40, 50, 20, 10];
let max = 0;

for (let num of arr) {
    if (num > max) {
        max = num
    }
}
console.log("max :", max);*/

// Multiplying each element
/*let arr = [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 ];

for (let i=0; i<arr.length; i++) {
    arr[i] = arr[i] * 2;
}
for (let num of arr) {
    console.log(num*2)
}
console.log(arr);*/

// Print charactor of string
/*let str = "JavaScript";
let count = 0;

for (let char of str) {
    // if(char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u' || char === 'A' || char === 'E' || char === 'I' || char === 'O' || char === 'U') {
    //     count++;
    // }
    if ("aeiou".includes(char)) {
        count++
    }
    console.log(char)
}
console.log("Total vowels =", count);*/

// Convert str in uppercase
/*let str = "pakistan";

for (let words of str) {
    console.log(words.toUpperCase());
}*/

// Find total of numbers greater than 10
let arr = [5, 8, 12, 2, 44, 17];
let count = 0;
let sum = 0;

for (let num of arr) {
    if (num > 10) {
        count++;
        sum+=num
    }
}
console.log("sum =", sum);
console.log("Total numbers greater than 10 =", count);