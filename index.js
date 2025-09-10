// Task 1: Create a multi-dimensional array (3 shelves × 3 items each)
let library = [
  ["The Hobbit", "Inception", "Pride and Prejudice"],
  ["The Matrix", "To Kill a Mockingbird", "Finding Nemo"],
  ["1984", "The Lion King", "The Godfather"]
];

// Task 2: Access and log all elements with numbers
console.log(library[0][0]); // "The Hobbit"
console.log(library[0][1]); // "Inception"
console.log(library[0][2]); // "Pride and Prejudice"

console.log(library[1][0]); // "The Matrix"
console.log(library[1][1]); // "To Kill a Mockingbird"
console.log(library[1][2]); // "Finding Nemo"

console.log(library[2][0]); // "1984"
console.log(library[2][1]); // "The Lion King"
console.log(library[2][2]); // "The Godfather"

// Task 3: Access and log with variables row + item
let row = 1;   // second shelf
let item = 2;  // third item on that shelf
console.log(library[row][item]); // "Finding Nemo"

// Task 4: Loop to print second shelf
for (let i = 0; i < library[1].length; i++) {
  console.log(library[1][i]);
}
