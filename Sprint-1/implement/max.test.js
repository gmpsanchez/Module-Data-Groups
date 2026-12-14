/* Find the maximum element of an array of numbers

In this kata, you will need to implement a function that find the largest numerical element of an array.

E.g. max([30, 50, 10, 40]), target output: 50
E.g. max(['hey', 10, 'hi', 60, 10]), target output: 60 (sum ignores any non-numerical elements)

You should implement this function in max.js, and add tests for it in this file.

We have set things up already so that this file can see your function from the other file.
*/

const findMax = require("./max.js");

// Given an empty array
// When passed to the max function
// Then it should return -Infinity
// Delete this test.todo and replace it with a test.

it("given an empty array, returns -Infinity", () => {
    const list = [];
    const largest = findMax(list)
    expect(largest).toBe(-Infinity);
});


// Given an array with one number
// When passed to the max function
// Then it should return that number

it("given an array with one number, returns that number", () => {
    const list = [5];
    const largest = findMax(list)
    expect(largest).toEqual(5);
});

// Given an array with both positive and negative numbers
// When passed to the max function
// Then it should return the largest number overall

it("given an array with both positive and negative numbers, returns the largest number overall", () => {
    const list = [6, -2, 2, 12, 14];
    const largest = findMax(list)
    expect(largest).toEqual(14);
});

// Given an array with just negative numbers
// When passed to the max function
// Then it should return the closest one to zero

it("given an array with just negative numbers, returns the number closest to zero", () => {
    const list = [-6, -2, -7, -12, -14];
    const largest = findMax(list)
    expect(largest).toEqual(-2);
});

// Given an array with decimal numbers
// When passed to the max function
// Then it should return the largest decimal number

it("given an array with decimal numbers, returns the largest decimal number", () => {
    const list = [1.5,7.2,8.1,15.3,8.2,21.5]
    const largest = findMax(list)
    expect(largest).toEqual(21.5);
});

// Given an array with non-number values
// When passed to the max function
// Then it should return the max and ignore non-numeric values

it("given an array with non-number values, returns the largest number and ignore non-numeric values", () => {
    const list = ['hey', 10, 'hi', 60, 15]
    const largest = findMax(list)
    expect(largest).toEqual(60);
});

// Given an array with only non-number values
// When passed to the max function
// Then it should return the least surprising value given how it behaves for all other inputs

it("given an array with only non-number values, returns null", () => {
    const list = ['hey', 'apple', 'hi', 'banana']
    const largest = findMax(list)
    expect(largest).toBe(null);
});