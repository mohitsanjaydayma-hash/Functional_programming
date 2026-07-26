// Task 1
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn(...args);
    }
    return function (...next) {
      return curried(...args, ...next);
    };
  };
}

function addThree(a, b, c) {
  return a + b + c;
}

const curriedAdd = curry(addThree);

console.log(curriedAdd(1)(2)(3));
console.log(curriedAdd(1, 2)(3));
console.log(curriedAdd(1, 2, 3));
console.log(curriedAdd(1)(2, 3));

// Task 2
const add5 = curriedAdd(5);
console.log(add5(2, 3));

// Task 3
// Closures make currying possible because each returned inner function
// "remembers" the outer function's arguments (args) even after the outer
// function has finished executing. This remembered state is what allows
// arguments to be collected one call at a time before finally invoking fn.