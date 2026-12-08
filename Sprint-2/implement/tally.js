function tally(givenInput) {
    if (!Array.isArray(givenInput)){
    throw Error ("invalid input")}

    const count ={}
  for (let i = 0; i < givenInput.length; i++) { // loop over indexes in your array
    let current = givenInput[i]; // get current item in your array (curr)
    
    if(count[current]) // if the current item is already a key in your object then...
      count[current]++ // increment the counter for current item
    else // if the current item isn't an item in your object, then...
      count[current] = 1; // initialize the counter to 1 -- confused with this part
  }
  return count; // return the `count` (modified by the for loop)
}


module.exports = tally;
//