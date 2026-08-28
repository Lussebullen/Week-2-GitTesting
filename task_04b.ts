interface Product {
    id: number;
    name: string;
    price: number;
    tags: string[];
}

//Create 6 product objects
let p1: Product = {
    id: 1,
    name: "Costume",
    price: 2500,
    tags: ["leisure", "fashion"]
};
let p2: Product = {
    id: 2,
    name: "Pants",
    price: 1400,
    tags: ["leisure", "fashion"]
};
let p3: Product = {
    id: 3,
    name: "Potato Chips",
    price: 21,
    tags: ["snacks", "foods"]
};
let p4: Product = {
    id: 4,
    name: "Bananas",
    price: 18,
    tags: ["fruits", "foods"]
};
let p5: Product = {
    id: 5,
    name: "Yoghurt",
    price: 25,
    tags: ["dairy", "foods"]
};
let p6: Product = {
    id: 6,
    name: "Salami",
    price: 140,
    tags: ["meat", "foods"]
};

//Create an array of products
let products: Product[] = [p1, p2, p3, p4, p5, p6];

//Find all product names with price less than 1000 and tagged with "foods" using chain of array methods

let cheapProductsTaggedFoods: string[] = products.filter(product => product.price < 1000 && product.tags.includes("foods")).map(product => product.name);

console.log("Cheap products (price < 1000) tagged with 'foods':", cheapProductsTaggedFoods);        
