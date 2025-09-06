// Task: Practice Creating Arrays

// Task 1: Initialize the Array
let greetingsArray = Array(7).fill("Hello");
console.log(greetingsArray);
// ["Hello", "Hello", "Hello", "Hello", "Hello", "Hello", "Hello"]


// Task 2: Update the Array
greetingsArray.fill("Hi", 2, 4);   // Change first three elements to "Hi"
console.log(greetingsArray); 
// ["Hello", "Hello", "Hi", "Hi", "Hello", "Hello", "Hello"]


// Task 3: Populate the Array with a for Loop
let numbersArray = Array(5);
for (let i = 0; i < numbersArray.length; i++) {
  numbersArray[i] = i * 10;
}
console.log(numbersArray); 
// [0, 10, 20, 30, 40]

