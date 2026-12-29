function createLookup(countryCodeAndCurrency) {
  const output = {}
  for (const pairs of countryCodeAndCurrency){
    output[pairs[0]] = pairs[1] // [pairs[0]] declares this as the key
  }
  return output
}

module.exports = createLookup;
