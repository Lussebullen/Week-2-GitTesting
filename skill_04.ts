const wrapInArray = <T>(value: T): T[] => {
  return [value];
}

console.log(wrapInArray(5)); // Output: [5]
console.log(wrapInArray("Test")); // Output: ["Test"]