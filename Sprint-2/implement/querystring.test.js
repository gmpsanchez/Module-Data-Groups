// In the prep, we implemented a function to parse query strings.
// Unfortunately, it contains several bugs!
// Below is one test case for an edge case the implementation doesn't handle well.
// Fix the implementation for this test, and try to think of as many other edge cases as possible - write tests and fix those too.

const parseQueryString = require("./querystring.js")

test("parses querystring values containing =", () => {
  expect(parseQueryString("equation=x=y+1")).toStrictEqual({
    "equation": "x=y+1",
  });
});

test("given a queryString with no query parameters, returns an empty object", () => {
    expect(parseQueryString("")).toStrictEqual({})
  });

test("given a queryString with one pair of query params, returns them in object form", () =>{
    expect(parseQueryString("fruit=banana")).toEqual({ fruit: "banana" });
  });

test("given a query string with multiple key-value pairs, returns them in object form",  () => {
  expect(parseQueryString("sort=lowest&colour=yellow")).toEqual({ sort: "lowest", colour: "yellow" });
});

test("given a query string ending with &, ignores the resulting empty pair",  () => {
  expect(parseQueryString("sort=lowest&")).toEqual({ sort: "lowest"});
});
