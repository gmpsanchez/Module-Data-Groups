// Predict and explain first...

// This program should log out the title, how many it serves and the ingredients.
// Each ingredient should be logged on a new line
// How can you fix it?

const recipe = {
  title: "bruschetta",
  serves: 2,
  ingredients: ["olive oil", "tomatoes", "salt", "pepper"],
};

output = []
for (const ingredient of recipe.ingredients) { // The loop variable "ingredient" should represent each individual ingredient.
  output.push(ingredient) // pushes each ingredient into the output array
}

const final=output.join("\n"); // \n separates each element into a new line. Join combines all pushed ingredients into one string with the separator \n.

console.log(`${recipe.title} serves ${recipe.serves}
  ingredients:
${final}`);