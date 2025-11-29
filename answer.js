// 1.
const numbers = [5, 10, 15, 20, 25];

const squared = numbers.map(num => num * num);
const evenNumbers = numbers.filter(num => num % 2 === 0);
const sum = numbers.reduce((total, num) => total + num, 0);

console.log("Squared:", squared);
console.log("Even numbers:", evenNumbers);
console.log("Sum:", sum);

// 2.
const students = [
  { id: 1, name: 'Alice', grade: 85 },
  { id: 2, name: 'Bob', grade: 75 },
  { id: 3, name: 'Charlie', grade: 95 },
  { id: 4, name: 'David', grade: 60 }
];

const studentNames = students.map(s => s.name);
const passedStudents = students.filter(s => s.grade >= 70);
const avgGrade = students.reduce((sum, s) => sum + s.grade, 0) / students.length;

console.log("Student names:", studentNames);
console.log("Passed students:", passedStudents);
console.log("Average grade:", avgGrade);

// 3.
const products = [
  { id: 1, name: 'Laptop', price: 800 },
  { id: 2, name: 'Mouse', price: 20 },
  { id: 3, name: 'Keyboard', price: 50 },
  { id: 4, name: 'Monitor', price: 150 }
];

const totalValue = products
  .filter(p => p.price >= 100)
  .map(p => p.price * 2)
  .reduce((sum, price) => sum + price, 0);

console.log("Total value:", totalValue);
