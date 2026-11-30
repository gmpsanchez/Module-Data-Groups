/* Sum the numbers in an array

In this kata, you will need to implement a function that sums the numerical elements of an array

E.g. sum([10, 20, 30]), target output: 60
E.g. sum(['hey', 10, 'hi', 60, 10]), target output: 80 (ignore any non-numerical elements)
*/

const sum = require("./sum.js");

// Acceptance Criteria:

// Given an empty array
// When passed to the sum function
// Then it should return 0
it("given an empty array, returns 0", () => {
    const list = [];
    const final = sum(list)
    expect(final).toEqual(0);
});

// Given an array with just one number
// When passed to the sum function
// Then it should return that number
it("given an array with just one number, returns that number", () => {
    const list = [5];
    const final = sum(list)
    expect(final).toBe(5);
});

// Given an array containing negative numbers
// When passed to the sum function
// Then it should still return the correct total sum
it("given an array with both positive and negative numbers, returns the correct sum", () => {
    const list = [6, -2, 2, 12, 14];
    const final = sum(list)
    expect(final).toEqual(32);
});

// Given an array with decimal/float numbers
// When passed to the sum function
// Then it should return the correct total sum
it("given an array with decimal numbers, returns the correct sum", () => {
    const list = [1.5,7.2,8.1,15.3,8.2,21.5]
    const final = sum(list)
    expect(final).toEqual(61.8);
});

// Given an array containing non-number values
// When passed to the sum function
// Then it should ignore the non-numerical values and return the sum of the numerical elements
it("given an array with non-number values, ignores the non-numerical values and return the sum of the numerical elements", () => {
    const list = ['hey', 10, 'hi', 60, 15]
    const final = sum(list)
    expect(final).toEqual(85);
});

// Given an array with only non-number values
// When passed to the sum function
// Then it should return the least surprising value given how it behaves for all other inputs
it("given an array with only non-number values, returns null", () => {
    const list = ['hey', 'apple', 'hi', 'banana']
    const final = sum(list)
    expect(final).toBe(null);
});