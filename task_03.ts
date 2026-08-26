interface Book {
    title: string;
    author: string;
    pages: number;
}

let book: Book = {
    title: "Anna Karenina",
    author: "Leo Tolstoy",
    pages: 864
};

console.log(`Book: ${book.title}`);