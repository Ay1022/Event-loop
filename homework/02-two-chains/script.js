// Task 2: prediction (Medium)
// Two promise chains run at the same time.
//
// - Every then adds the next then to the microtask queue only when it ends.
// - Write the labels in the array prediction. The Console must say Correct!
//
// Expected result:
// Correct!

const order = [];

Promise.resolve()
  .then(() => order.push("1"))
  .then(() => order.push("2"))
  .then(() => order.push("3"));

Promise.resolve()
  .then(() => order.push("4"))
  .then(() => order.push("5"));

// Write your prediction: the labels in the order they run.
const prediction = ["1","4","2","5","3"];

setTimeout(() => {
  console.log(prediction.join(" ") === order.join(" ") ? "Correct!" : "Wrong. Think about the order and try again.");
}, 500);
