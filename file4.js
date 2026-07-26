// Task 1
function multiply(a, b) {
  return a * b;
}

console.log(multiply(2, 3));
console.log(multiply(2, 3));

// Task 2
let factor = 2;
function multiplyImpure(a) {
  return a * factor;
}

console.log(multiplyImpure(5));
factor = 3;
console.log(multiplyImpure(5));

// Task 3
function multiplyPure(a, factor) {
  return a * factor;
}

console.log(multiplyPure(5, 2));
console.log(multiplyPure(5, 2));