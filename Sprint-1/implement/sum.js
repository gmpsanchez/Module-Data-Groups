function sum(list) {

if (list.length === 0){
    return 0
}

let newListAllNumbers = list.filter(x => typeof x === 'number');

if (newListAllNumbers.length === 0){
    return null
}
    let final = newListAllNumbers[0]
        for (let i=1;i<=newListAllNumbers.length-1;i++) { // i should start at one since in final, it already starts with the first item and it'll end up readding again. so we need to start with i=1 in the for loop to avoid the first item (0) getting added again. 
            final += newListAllNumbers[i];
        }
    return final
}

module.exports = sum;
