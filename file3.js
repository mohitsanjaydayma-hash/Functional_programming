// Task 1
function addItemImmutable(arr, item) {
  return [...arr, item];
}

const original1 = [1, 2, 3];
const updated1 = addItemImmutable(original1, 4);

console.log(original1.length);
console.log(updated1);

// Task 2
function addItemMutable(arr, item) {
  arr.push(item);
  return arr;
}

const original2 = [1, 2, 3];
addItemMutable(original2, 4);

console.log(original2);

// Task 3
const frozenObj = Object.freeze({ name: "Mohit" });
frozenObj.name = "Diya";

console.log(frozenObj.name);