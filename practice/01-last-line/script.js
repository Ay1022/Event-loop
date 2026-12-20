// Task 1: lastLine (Easy)
// Change when one line runs.
//
// - The code prints A, B, C. Make it print A, C, B.
// - Do not change the order of the lines. Use setTimeout with 0 for one line.
//
// Expected result:
// A
// C
// B

console.log("A");
setTimeout(()=> console.log("B"),0) 
console.log("C");
