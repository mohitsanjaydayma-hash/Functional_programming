const _ = require('lodash');
const R = require('ramda');

// Task 1
const people = [
  { name: "Mohit", dept: "IT" },
  { name: "Anish", dept: "HR" },
  { name: "Parth", dept: "IT" }
];

const grouped = _.groupBy(people, "dept");
console.log(grouped);

// Task 2
const original = { name: "Mohit", address: { city: "Nanded" } };
const cloned = _.cloneDeep(original);

cloned.address.city = "Hyderabad";

console.log(original.address.city);
console.log(cloned.address.city);

// Task 3
const numbers = [1, 2, 3, 4, 5, 6];

const pipeline = R.pipe(
  R.filter(n => n % 2 === 0),
  R.map(n => n * 10),
  R.sum
);

console.log(pipeline(numbers));