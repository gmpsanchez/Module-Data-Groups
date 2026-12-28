/*
  Count the number of times a word appears in a given string.

  Write a function called countWords that
    - takes a string as an argument
    - returns an object where
          - the keys are the words from the string and
          - the values are the number of times the word appears in the string

  Example
  If we call countWords like this:

  countWords("you and me and you") then the target output is { you: 2, and: 2, me: 1 }

  To complete this exercise you should understand
    - Strings and string manipulation
    - Loops
    - Comparison inside if statements
    - Setting values on an object

## Advanced challenges

1. Remove all of the punctuation (e.g. ".", ",", "!", "?") to tidy up the results

2. Ignore the case of the words to find more unique words. e.g. (A === a, Hello === hello)

3. Order the results to find out which word is the most common in the input


CHECK 700.TEST.JS TO SPLIT A SENTENCE INTO ARRAYS AND THEN CHECK TALLY.JS TO SEE 
HOW TO COUNT 
*/

// turn sentence into an Array -- 700.test.js
// count using tally

function countWords(sentence){
  const noCharacters = sentence.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()@]/g,"") // regEx. some characters have a backslash before them so that it's taken literally rather than executed
  const splitSentence = noCharacters.split(' ')
  const count={}
  for (let i=0;i<splitSentence.length;i++){
    let current=splitSentence[i];
    if(count[current])
      count[current]++
    else count[current]=1
  }
  return Object.fromEntries(Object.entries(count).sort((a,b) => b[1]-a[1]));
//Object.entries() converts the object into an array of key-value pairs.
//You can't directly use .sort() on an object. So we first convert the object into an array using Object.entries().
//Object.fromEntries() converts an array of key-value pairs back into an object.


}


console.log(countWords("me you! and# me you you@"))