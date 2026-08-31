function identity<Type>(arg: Type): Type {
  return arg;
}

// Usage examples (but useless in this context)
//Important to note that the type parameter 
// can be inferred from the argument passed to the function, 
// so you don't always have to explicitly specify it.
//The type is also preserved and can be used in the return type of the function
//This allows us to traffic that type information in one side of the function (via parameters) 
// and out of the function via the return type, which is a powerful feature of generics in TypeScript.
const output1 = identity<string>("myString");
console.log(output1); // Output: "myString"
const output2 = identity<number>(42);
console.log(output2); // Output: 42

if (identity(true)) {
  console.log("The identity function returned true");
}

let a = identity(10); //also works without specifying the type parameter, as TypeScript can infer it from the argument passed to the function.
console.log(a); // Output: 10