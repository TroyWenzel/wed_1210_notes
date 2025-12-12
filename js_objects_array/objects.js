// Basic Object Creation

// Objects are equivalent to Dictionaries in Python
// Key Value Pair structure
// Keys must be unique

const student = {
    name: "Benjamin",
    age: 35,
    major: "Computer Science",
    gpa: 4.0,
    isGraduated: false
}

console.log(student);

// Accessing values in JS Objects
console.log("\n================ Accessing Properties ===============");
console.log("Name:", student["name"]); //Bracket Notation
console.log("Age:", student.age); //Dot Notation
console.log("Major:", student.major);

console.log("\n================ Adding Properties ===============");
student["email"] = "benjamin@email.com";
student.gradYear = "2026"
console.log(student);

console.log("\n================ Updating Properties ===============");
student.gradYear = "2025";
student["email"] = "benjamin12@gmail.com";
console.log(student);

// Delete a key value pair
delete student.gradYear;
console.log(student);

const student2 = {
    name: "Benjamin",
    age: 35,
    major: "Computer Science",
    gpa: 4.0,
    isGraduated: false,

    displayProfile: function(){
        console.log("Name", this.name);
        console.log("age", this.age);
        console.log("major", this.major);
        console.log("gpa", this.gpa);
        console.log("isGraduated", this.isGraduated);
} // Very uncommon as it's rare to create a function that's used by one object

}
//Object Methods
console.log("=====Universal Object Methods=====");
console.log("Keys", Object.keys(student2));
//Python - students2.keys() => list of keys
console.log("Values:", Object.values(student2));
console.log("Entries:", Object.entries(student2));

// For in loop
// Allows you to loop over the keys in an array
for (let key in student2){
    if(typeof student2[key] != 'function'){
        console.log(student2[key]);
    }
}

// Iterating over arrays

// For of Loop - allows you to directly loop over items in an array
fruits = ["apple", "banana", 'pear'];
for (let fruit of fruits){
    console.log(fruit);
}

// .forEach() Method

// foreach:  run this function for ever element in this array
fruits.forEach(fruit => {
    capFruit = fruit.toUpperCase();
    console.log(capFruit);
})

console.log(fruits);

// .map method
// syntax: array.map(callbackFn): returns a new array of modified items

let capFruits = fruits.map(fruit => fruit.toUpperCase());
console.log(capFruits);

console.log(fruits);

// .filter method
// syntax: array.filter(callbackFn that produce true or false) return a new list of all items that "passed" the test

const numbs = [1,2,3,4,5,6,7,8];

let evens = numbs.filter(num => num % 2 === 0); //Checking if each number is even, if so, allow through to output list

console.log(evens);



