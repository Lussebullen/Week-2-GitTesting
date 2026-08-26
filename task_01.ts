export {};  // marks this file as a module, gives it its own scope. Otherwise TSC will throw an error about duplicate identifiers if you have multiple files with the same variable names.

let age: number = 25;
let name: string = "Lucian";
let isEnrolled: boolean = true; //Is never used, but is a good example of a boolean variable.

const describeStudent =(person: string, age: number): string =>{
    return `${person} is ${age} years old.`;
}

console.log(describeStudent(name, age));