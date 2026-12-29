// Let's define how invert should work

// Given an object
// When invert is passed this object
// Then it should swap the keys and values in the object

// E.g. invert({x : 10, y : 20}), target output: {"10": "x", "20": "y"}

function invert(obj) {
  const invertedObj = {};

  for (const [key, value] of Object.entries(obj)) {
    invertedObj[value] = key;
  }
  console.log(invertedObj)
  return invertedObj;
}

module.exports = invert;

// a) What is the current return value when invert is called with { a : 1 } -- i believe it'll return as undefined because there is no key called "key" 

// b) What is the current return value when invert is called with { a: 1, b: 2 }  -- i believe it'll return as undefined because there is no key called "key" 

// c) What is the target return value when invert is called with {a : 1, b: 2} target return value {"1" : "a" , "2": "b"}

// d) What does Object.entries return? Why is it needed in this program? 
// .entries converts an object's enumerable key-value pairs into an array of pairs.
// example: Object.entries({ a: 1, b: 2 })
// becomes [["a", 1], ["b", 2]]

// e) Explain why the current return value is different from the target output 
// The current return value is different from the target output because invertedObj.key = value
// creates a new property literally called "key" instead of using the original input key's value as the
// property name. It also assigns the original value rather than swapping the key and value.

// f) Fix the implementation of invert (and write tests to prove it's fixed!)
