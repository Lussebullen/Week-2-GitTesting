interface Address {
    city: string;
    zipCode?: string;
}

interface Person {
    name: string;
    age: number;
    address: Address;
}

let p1: Person = {
    name: "Lucian Ralea",
    age: 55,
    address: {
        city: "Göteborg",
        zipCode: "423 45"
    }
};

let p2: Person = {
    name: "Jose Mourino",
    age: 62,
    address: {
        city: "Santa Clara",
    }
};

console.log(`Person 1: City: ${p1.address.city}`);
console.log(`Person 2: City: ${p2.address.city}`);