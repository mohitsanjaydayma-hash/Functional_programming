// Task 1
const words = ['hi', 'hello', 'hey'];
const lengths1 = [];
for (let i = 0; i < words.length; i++) {
  lengths1.push(words[i].length);
}
console.log(lengths1);

// Task 2
const lengths2 = words.map(word => word.length);
console.log(lengths2);

// Task 3
// An imperative loop is preferable when you need an early exit (e.g. using
// break to stop as soon as a condition is met), since .map()/.forEach()
// cannot be stopped midway.