// Task 1
function pipe(...fns) {
  return function (x) {
    return fns.reduce((acc, fn) => fn(acc), x);
  };
}

const addOne = x => x + 1;
const double = x => x * 2;

const piped = pipe(addOne, double);
console.log(piped(3));

// Task 2
function compose(...fns) {
  return function (x) {
    return fns.reduceRight((acc, fn) => fn(acc), x);
  };
}

const composed = compose(addOne, double);
console.log(composed(3));

// Task 3
const addTwo = x => x + 2;
const square = x => x * x;
const halve = x => x / 2;

const transform = pipe(addTwo, square, halve);
console.log(transform(4));