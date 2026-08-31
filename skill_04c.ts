const swapFirstTwoElements = <T>(arr: T[]): T[] => {
    // Check if the array has less than 2 elements, if so return the array as is
    if (arr.length < 2) {
        return arr;
    }
    //Set the flag "noUncheckedIndexedAccess": false in tsconfig.json to avoidcompile time errors
    let temp: T = arr[1];
    arr[1] = arr[0];
    arr[0] = temp;
        return arr;
}
console.log(swapFirstTwoElements([1, 2, 3])); // Output: [2, 1, 3]
console.log(swapFirstTwoElements(["C", "b", "a"])); // Output: ["b", "C", "a"]