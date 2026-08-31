
//Should work fine with arrays of primitive types and arrays of objects. 
// The function should return the first item of the array if it exists, 
// otherwise it should return undefined.
const pickFirstArrayItem = <T>(items: T[]): T | undefined => {
  return items.length > 0 ? items[0] : undefined;
};

console.log(pickFirstArrayItem([1, 2, 3])); // Output: 1
console.log(pickFirstArrayItem(["a", "b", "c"])); // Output: "a"
console.log(pickFirstArrayItem([])); // Output: undefined
