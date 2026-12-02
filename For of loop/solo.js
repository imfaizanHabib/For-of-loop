// Print all elements of an array
/*let arr = [1, 2, 3, 4, 5];

for (value of arr) {
  console.log(value);
}

// Find sum of array elements
let nums = [10, 20, 30];
let sum = 0;

for (nums of nums) {
  sum += nums;
}
console.log("sum =", sum);*/

// Print all Even Numbers
/*let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (num of arr) {
  if (num % 2 === 0) {
    // console.log(num);
  } else {
    console.log(num + " is odd number");
  }
}*/
// Count total elements
/*let arr = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
let count = 0;

for (value of arr) {
  count++;
}
console.log("Total Elements =", count);

// Find maximum array
let arr1 = [2, 10, 8, 4];
let max = arr1[0];

for (value of arr1) {
  if (value > max) {
    max = value;
  }
}
console.log("Maximum Element =", max);*/

// Multiply each element by 2
/*let arr = [2, 4, 6, 8];

/*for (value of arr) {
  console.log(value * 2);
}*/

/*for (i = 0; i < arr.length; i++) {
  arr[i] = arr[i] * 2;
}

console.log(arr);*/

// Print charactors of string
/*let str = "javaScript"; 

for (char of str) {
  console.log(char);
}*/

// COunt vowels in a string
/*let str = "JavaScript";
let count = 0;

for (char of str) {
  if ( char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u' || char === 'A' || char === 'E' || char === 'I' || char === 'O' || char === 'U') {
    count++;
  }

  if ("aeiou".includes(char)) {
    count++;
  }
  
}
console.log("Total Vowel:", count);
*/
// Convert Array in uppercase
/*let arr = ["Hello world"];

for(let word of arr) {
    console.log(word.toUpperCase(word));
}*/

// Convert Array to lowercase
/*let arr = ["Hello world"];

for(let word of arr) {
    console.log(word.toLowerCase(word));
}*/

// Find total of numbers greater than 10
let arr = [5, 12, 19, 3, 9, 24];
let count = 0;
let sum = 0;

for (num of arr) {
  if (num > 10) {

    sum += num;
    count++;
  }
}
console.log("sum:", sum);
console.log("Greater Numbers:", count);