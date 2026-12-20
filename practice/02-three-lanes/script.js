// Task 2: threeLanes (Easy)
// Use the three lanes: normal code, microtask, macrotask.
//
// - Write the code in this order: first a timer, then a promise, then a normal log.
// - The timer: setTimeout with 0 that logs "timer".
// - The promise: Promise.resolve().then that logs "promise".
// - The normal log: console.log("sync").
// - The output must be: sync, promise, timer.
//
// Expected result:
// sync
// promise
// timer

// your code
setTimeout(()=> console.log("timer"),0)
Promise.resolve().then(()=> console.log("promise"))
console.log("sync")
