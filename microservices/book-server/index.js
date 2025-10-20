const express = require("express");
const app = express();
const port = 3001;

const duration = 2000;

const BOOKS = [
  { id: "book-1", name: "The Great Gatsby", authorId: "author-1", pageCount: 180, publisherId: "publisher-1" },
  { id: "book-2", name: "1984", authorId: "author-2", pageCount: 328, publisherId: "publisher-2" },
  { id: "book-3", name: "To Kill a Mockingbird", authorId: "author-3", pageCount: 281, publisherId: "publisher-3" },
];

app.get("/book/:bookId", (req, res) => {
  const { bookId } = req.params;
  console.log(`Received request for book ID: ${bookId}`);
  const book = BOOKS.find((b) => b.id === bookId);
  if (!book) {
    console.log(`Book not found: ${bookId}`);
    return res.status(404).send({ error: "Book not found" });
  }
  console.log(`Found book: ${JSON.stringify(book)}`);
  globalThis.setTimeout(() => {
    res.send({
      ...book,
      duration,
    });
  }, duration);
});

app.listen(port, () => {
  console.log(`Book server app listening on port ${port}`);
});
