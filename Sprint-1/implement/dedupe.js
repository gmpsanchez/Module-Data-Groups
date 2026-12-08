function dedupe(input) {
    let set = new Set(input);
    let finalSet = [...set]
    return finalSet
}

module.exports = dedupe;
