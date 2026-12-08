function parseQueryString(queryString) {
  const queryParams = {};
  if (queryString.length === 0) {
    return queryParams;
  }
  const keyValuePairs = queryString.split("&");

  for (const pair of keyValuePairs) {
    if (pair.length===0){
      continue
    }
    const key = pair.slice(0,pair.indexOf("=")) // extracts everything before the first "="
    const value = pair.slice(pair.indexOf("=")+1) // extracts everything after the first "="
    queryParams[key] = value;
  }

  return queryParams;
}

module.exports = parseQueryString;

//split() — breaks a string into pieces which turns into arrays
//slice() — extracts part of a string