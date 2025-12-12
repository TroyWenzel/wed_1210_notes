// Arrays are the same as python lists
// Order collections of any elements
// access using indices
// 0 - based index (starts with 0)

let fruits = ["apple", "banana", "pear"];
const mixedArray = ["Hello", 12, true, {name:"object"}];

console.log(fruits);
console.log(mixedArray);

// Accessing Arrays
console.log("========== Accessing Arrays ==========");
console.log(fruits[0]);
console.log(fruits[fruits.length - 1]);

// Array methods

const numbers = [1, 2, 3, 4, 5, 6];

// adding elements
numbers.push(7); //Adds to the end of the array O(1)
numbers.unshift(0); // Adds to the beginning of the array O(n)

console.log(numbers);

// removing elements
let lastItemRemoved = numbers.pop(); //removes and returns the last item that was removed O(1)
console.log(numbers);
console.log("Last item that was popped", lastItemRemoved);

let firstNumber = numbers.shift(); // removes and returns the first item from the beginning of an array that was removed O(n)
console.log(numbers);
console.log("First item that was removed from beginning", firstNumber);

//let middleItem = numbers.pop(1) Cannot remove item from specific location with pop function

// Slice vs. Splice

console.log("Slice VS Splice");

let sliced = numbers.slice(1, 4);//Out-of-place(non-destructive)
console.log(sliced);
console.log(numbers);

const numbs = [1,2,3,4,5,6,7];
// SPLICE arr.splice(start_inclusive, delete_count, elements to add)
// Splice allows us to remove, replace, or insert at any position of an array
//let spliced = numbs.splice(2, 3); - removing 3 elements at index 2
//let spliced = numbs.splice(2, 3, 'a', 'b'); - replace 2 elements at index 2
let spliced = numbs.splice(2, 0, 'a', 'b'); // - insert 2 elements at a specific index
console.log(numbs);
console.log(spliced);









