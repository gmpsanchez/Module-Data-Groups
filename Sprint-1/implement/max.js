function findMax(list) {

if (list.length === 0){
    return -Infinity
}

let newListAllNumbers = list.filter(x => typeof x === 'number');

if (newListAllNumbers.length === 0){
    return null
}

    let largest = newListAllNumbers[0]
     for (i=0; i<=newListAllNumbers.length-1; i++){
        if (newListAllNumbers[i]>largest){
            largest = newListAllNumbers[i]
            }
    }
    return largest
}

module.exports = findMax;
