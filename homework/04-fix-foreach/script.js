// Task 4: fixForEach (Hard)
// Fix a loop with await.
//
// - delay(ms) waits for some milliseconds. The code uses forEach with an async function, so "All done" prints first.
// - Change the code so the output is: item 1, item 2, item 3, All done.
// - Use for...of and await inside main. Do not change delay.
//
// Expected result:
// item 1
// item 2
// item 3
// All done

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  for (const n of [1,2,3]){
    await delay(50);
    console.log("item " + n);
  }
  console.log("All done");
}

main();
