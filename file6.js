// Task 1
function multiplier(factor) {
  return function (num) {
    return num * factor;
  };
}

console.log(multiplier(4)(3));

// Task 2
function withLogging(fn) {
  return function (...args) {
    console.log("Arguments:", args);
    return fn(...args);
  };
}

const loggedMultiply = withLogging((a, b) => a * b);
console.log(loggedMultiply(5, 2));

// Task 3
const double = multiplier(2);
console.log([1, 2, 3].map(double));