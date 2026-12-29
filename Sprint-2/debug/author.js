// Predict and explain first...

// This program attempts to log out all the property values in the object.
// But it isn't working. Explain why first and then fix the problem

const author = {
  firstName: "Zadie",
  lastName: "Smith",
  occupation: "writer",
  age: 40,
  alive: true,
};

let finalValues = Object.values(author); // source: https://www.geeksforgeeks.org/javascript/how-to-get-all-property-values-of-a-javascript-object-without-knowing-the-keys/
// Object.values gets all property values without needing the keys

for (const value of finalValues) { // can also use let instead of const
  console.log(value);
}
