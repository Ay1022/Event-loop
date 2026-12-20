// Task 1: prediction (Medium)
// Say the order when macrotasks and microtasks add each other.
//
// - A timer can add a microtask. A promise can add a timer.
// - Write the labels in the array prediction. The Console must say Correct!
//
// Expected result:
// Correct!

const order = [];

setTimeout(() => {
  order.push("A");
  Promise.resolve().then(() => order.push("B"));
}, 0);

setTimeout(() => order.push("C"), 0);

Promise.resolve().then(() => {
  order.push("D");
  setTimeout(() => order.push("E"), 0);
});

order.push("F");

// Write your prediction: the labels in the order they run.
const prediction = ["F","D","A","B","C","E"];

setTimeout(() => {
  console.log(prediction.join(" ") === order.join(" ") ? "Correct!" : "Wrong. Think about the order and try again.");
}, 500);
