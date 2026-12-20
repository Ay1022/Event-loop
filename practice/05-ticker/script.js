// Task 5: ticker (Medium)
// Use setInterval and stop it.
//
// - Use setInterval to run a function every 100 ms.
// - The function counts and logs "tick 1", "tick 2", "tick 3".
// - After tick 3, stop the interval with clearInterval. Then log "done".
//
// Expected result:
// tick 1
// tick 2
// tick 3
// done

// your code

let count = 0;

const timer = setInterval(() => {
  count++;

  console.log(`tick ${count}`);

  if (count === 3) {
    clearInterval(timer);
    console.log("done");
  }
}, 100);
