function contains(givenInput, letter) {
    if (Array.isArray(givenInput)){ // if it is an array, return an error
        throw Error ("invalid input")}
 //   return "error"}

    if (Object.hasOwn(givenInput, letter)){
        return true}
    return false
}

module.exports = contains;