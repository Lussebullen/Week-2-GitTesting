let names: string[] = ["Ida", "Lucian", "Grace", "John", "Jane", "Alice", "Bob"];

let shortNames: string[] = names.filter(name => name.length <= 4);

//write both arrays to the console
console.log(names);
console.log(shortNames);