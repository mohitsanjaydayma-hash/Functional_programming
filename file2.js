// Task 1
function memoize(fn) {
  const cache = new Map();
  return function (arg) {
    if (cache.has(arg)) {
      return cache.get(arg);
    }
    const result = fn(arg);
    cache.set(arg, result);
    return result;
  };
}

// Task 2
let callCount = 0;
function square(n) {
  callCount++;
  return n * n;
}

const memoizedSquare = memoize(square);

memoizedSquare(2);
memoizedSquare(2);
memoizedSquare(3);
memoizedSquare(3);
memoizedSquare(4);

console.log(callCount);

// Task 3
// Memoizing an impure function is unsafe because its output can change even
// when the input stays the same (it depends on external state, e.g. a
// variable, API response, or the current time). The cache would then return
// a stale/incorrect result instead of recomputing the fresh value.