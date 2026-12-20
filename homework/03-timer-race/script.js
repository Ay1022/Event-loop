// Task 3: prediction (Medium)
// Compare an interval and two timers.
//
// - The interval runs at 100, 200 and 300 ms. Look at the other times.
// - Write the labels in the array prediction. The Console must say Correct!
//
// Expected result:
// Correct!

const order = [];

let n = 0;

const id = setInterval(() => {
  n++;
  order.push("interval " + n);
  if (n === 3) clearInterval(id);
}, 100);

setTimeout(() => order.push("timeout 250"), 250);
setTimeout(() => order.push("timeout 0"), 0);

// Write your prediction: the labels in the order they run.
const prediction = ["timeout 0","interval 1","interval 2","timeout 250","interval 3"];

setTimeout(() => {
  console.log(prediction.join(" ") === order.join(" ") ? "Correct!" : "Wrong. Think about the order and try again.");
}, 500);
