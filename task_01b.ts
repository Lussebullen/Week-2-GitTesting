export {};  // marks this file as a module, gives it its own scope. Otherwise TSC will throw an error about duplicate identifiers if you have multiple files with the same variable names.

let name: string = "Lucian";
let isFormal: boolean = true;

const formatGreeting =(person: string, isFormal?: boolean): string =>{
    return isFormal ? `Good day, ${person}.` : `Hi, ${person}!`;
}

console.log(formatGreeting(name, isFormal));
isFormal = false;
console.log(formatGreeting(name, isFormal)); //or
console.log(formatGreeting(name)); // Uses the default value of isFormal (undefined), which will be treated as false
