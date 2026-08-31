interface Book {
  title: string;
  pages: number;
}

let myBook: Book = {
  title: "Spartacus",
  pages: 480
};

const describeBook = (book: Book) => {
  console.log(`The book "${book.title}" has ${book.pages} pages.`);
}

describeBook(myBook);