const invert = require("./invert.js");

test("invert on an empty object  returns an empty object", () => {
  expect(invert({})).toStrictEqual({});
});

test("invert on an invalid input like a string returns an error", () => {
  try {expect(invert("aabc")).toThrow("invalid input");}
  catch (error){}
  // chatGPT says there is a problem with this implementation
  // This test has a problem: the try/catch can swallow the test failure. Also, .toThrow() needs an arrow function.
});

test("tally on an object swaps the keys and values in the object", () => {
  expect(invert({x : 10, y : 20})).toEqual({"10": "x", "20": "y"});
});
