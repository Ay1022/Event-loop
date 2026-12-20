// Task 5: countInChunks (Hard)
// Split a long job in chunks, like in the lesson.
//
// - onProgress(count) is ready: it logs "Progress: " and the count.
// - Write countInChunks(total, size, onProgress, done). It counts from 1 to total, but only size numbers in one macrotask. After every chunk it calls onProgress(count). Then it uses setTimeout with 0 for the next chunk. When it reaches total, it calls done().
// - Do not run any chunk at once: even the first chunk starts with setTimeout.
// - Call countInChunks(10, 4, onProgress, ...) with a done function that logs "Finished". After the call, log "Started".
//
// Expected result:
// Started
// Progress: 4
// Progress: 8
// Progress: 10
// Finished

function onProgress(count) {
  console.log("Progress: " + count);
}

// your code
function countInChunks(total, size, onProgress, done){
  let count =0;
  function runChunk(){
    for (let i =0; i< size && count < total; i++){
      count++;
    }
    onProgress(count);
    if (count >= total){
      done();
    }else{
      setTimeout(runChunk,0)
    }
  }
  setTimeout(runChunk,0);
}
countInChunks(10, 4,onProgress,()=>{
  console.log("Finished")
})

console.log("Started")