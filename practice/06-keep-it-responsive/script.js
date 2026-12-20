// Task 6: keepItResponsive (Medium)
// Move heavy work out of the way.
//
// - heavyWork() keeps the call stack busy for 300 ms. Right now "Page is responsive" prints after it.
// - Change the code so the output is: Start, Page is responsive, Heavy work done.
// - Do not change heavyWork. Do not use await. Use setTimeout.
//
// Expected result:
// Start
// Page is responsive
// Heavy work done

function heavyWork() {
  const start = Date.now();
  while (Date.now() - start < 300) {}
  console.log("Heavy work done");
}

console.log("Start");
console.log("Page is responsive")
setTimeout(()=>heavyWork())




