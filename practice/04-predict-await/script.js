// Task 4: prediction (Medium)
// Say the order of code with await, then check it.
//
// - Think about what runs at once, what is a microtask and what is a macrotask.
// - Write the labels in the array prediction.
// - The Console must say Correct!
//
// Expected result:
// Correct!

const order = [];

async function run() {
  order.push("A");
  await null;
  order.push("B");
}

run();
order.push("C");
setTimeout(() => order.push("D"), 0);
Promise.resolve().then(() => order.push("E"));
order.push("F");

// Write your prediction: the labels in the order they run.
const prediction = ["A","C","F","B","E","D"];

setTimeout(() => {
  console.log(prediction.join(" ") === order.join(" ") ? "Correct!" : "Wrong. Think about the order and try again.");
}, 500);
