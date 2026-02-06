// 1. Original traditional function expression
const multiply1 = function(x, y) {
  return x * y;
};

// 2. Multi-line arrow function with explicit return
const multiply2 = (x, y) => {
  return x * y;
};

// 3. Single-line arrow function with implicit return
const multiply3 = (x, y) => x * y;

// Test them all
console.log("multiply1(5, 3):", multiply1(5, 3));
console.log("multiply2(5, 3):", multiply2(5, 3));
console.log("multiply3(5, 3):", multiply3(5, 3));