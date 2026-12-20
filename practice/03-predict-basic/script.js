// Task 3: prediction (Easy)
// Say the order, then check it.
//
// - The code adds four labels to the array order.
// - Do not run it first. Think, then write the labels in the array prediction (for example ["A", "B", "C", "D"]).
// - Run the page. The Console says Correct! or Wrong.
//
// Expected result:
// Correct!

const order = [];

setTimeout(() => order.push("A"), 20);
setTimeout(() => order.push("B"), 0);
Promise.resolve().then(() => order.push("C"));
order.push("D");

// Write your prediction: the labels in the order they run.
const prediction = ["D","C","B","A"];

setTimeout(() => {
  console.log(prediction.join(" ") === order.join(" ") ? "Correct!" : "Wrong. Think about the order and try again.");
}, 500);
