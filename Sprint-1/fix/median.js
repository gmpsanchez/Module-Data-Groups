// Fix this implementation
// Start by running the tests for this function
// If you're in the Sprint-1 directory, you can run `npm test -- fix` to run the tests in the fix directory

// Hint: Please consider scenarios when 'list' doesn't have numbers (the function is expected to return null)
// or 'list' has mixed values (the function is expected to sort only numbers).

function calculateMedian(list) {
  //need to sort first before getting the Median. 
  // Need to make a new array to not mutate the first one. SO I made two arrays: one that filters out only numbers, and one that arranges numbers in ascending order

  if (Array.isArray(list)) { // TO check if the input is an array. adding an ! checks if it is false. Can also do "=false"
    return null
  }

    let newListAllNumbers = list.filter(x => typeof x === 'number');

 //   console.log(`mytest ${newListAllNumbers}`) --- how to run tests and easily find them in the terminal
  if (newListAllNumbers.length===0){ // if this doesn't pull out any integer, it returns as null because it shows that there are other items in the array that are non-integers
    return null
  }

  let newListOrder = [...newListAllNumbers].sort((a, b) => a - b) // this only works for numbers
  // console.log(`newListOrder ${newListOrder}`) --- how to run tests and easily find them in the terminal

    // let newListOrder = newListAllNumbers.toSorted()

  if (newListOrder.length % 2 === 1){    
    const middleIndex = Math.floor(newListOrder.length / 2); // could also shorten this by moving this computation up along with line 27
    const median = newListOrder[middleIndex]
    return median;}

  if (newListOrder.length % 2 === 0){
    const midValue1 = Math.floor(newListOrder.length / 2);
    const midValue2 = midValue1-1
    const medianEven = (newListOrder[midValue1]+newListOrder[midValue2])/2
  return medianEven
  }
}

module.exports = calculateMedian;
