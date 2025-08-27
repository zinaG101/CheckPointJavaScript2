function reverseString(str) {
  return str.split('').reverse().join('');
}

function countCharacters(str) {
  return str.length;
}

function capitalizeWords(str) {
  return str.replace(/\b\w/g, char => char.toUpperCase());
}

function findMax(arr) {
  return Math.max(...arr);
}

function findMin(arr) {
  return Math.min(...arr);
}

function sumArray(arr) {
  return arr.reduce((acc, curr) => acc + curr, 0);
}

function filterArray(arr, condition) {
  return arr.filter(condition);
}

function factorial(n) {
  return n === 0 ? 1 : n * factorial(n - 1);
}

function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

function fibonacci(n) {
  let fib = [0, 1];
  for (let i = 2; i < n; i++) {
    fib[i] = fib[i - 1] + fib[i - 2];
  }
  return fib;
}

// Question 1
console.log(reverseString("hello"));          
console.log(countCharacters("hello world")); 
console.log(capitalizeWords("hello world")); 

// Question 2
let numbers = [5, 12, 8, 130, 44];
console.log(findMax(numbers));               
console.log(findMin(numbers));               
console.log(sumArray(numbers));              
console.log(filterArray(numbers, n => n > 10)); 

// Question 3
console.log(factorial(5));   
console.log(isPrime(7));     
console.log(isPrime(10));    
console.log(fibonacci(10)); 
