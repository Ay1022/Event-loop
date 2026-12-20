// Task 7: prediction (Medium)
// Say the order of a loadPosts like in Class News.
//
// - fakeFetch gives the data after 100 ms.
// - Think about the stack, the microtask and the timers (50 ms and 100 ms).
// - Write the labels in the array prediction. The Console must say Correct!
//
// Expected result:
// Correct!

const order = [];

const fakeFetch = () => new Promise((resolve) => {
  setTimeout(() => resolve("data"), 100);
});

async function loadPosts() {
  order.push("show loading");
  const data = await fakeFetch();
  order.push("render " + data);
}

setTimeout(() => order.push("timer 50"), 50);
loadPosts();
order.push("user clicks");
Promise.resolve().then(() => order.push("microtask"));

// Write your prediction: the labels in the order they run.
const prediction = ["show loading","user clicks","microtask","timer 50","render data" ];

setTimeout(() => {
  console.log(prediction.join(" ") === order.join(" ") ? "Correct!" : "Wrong. Think about the order and try again.");
}, 500);
