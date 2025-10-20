const express = require("express");
const app = express();
const port = 3000;

const duration = 1000;

const AUTHORS = [
  { id: "author-1", firstName: "Alice", lastName: "Smith" },
  { id: "author-2", firstName: "Bob", lastName: "Johnson" },
  { id: "author-3", firstName: "Charlie", lastName: "Williams" },
];

app.get("/author/:authorId", (req, res) => {
  const { authorId } = req.params;
  console.log(`Received request for author ID: ${authorId}`);
  const author = AUTHORS.find((a) => a.id === authorId);
  if (!author) {
    console.log(`Author not found: ${authorId}`);
    return res.status(404).send({ error: "Author not found" });
  }
  console.log(`Found author: ${JSON.stringify(author)}`);
  globalThis.setTimeout(() => {
    res.send({
      ...author,
      duration,
    });
  }, duration);
});

app.listen(port, () => {
  console.log(`Author server app listening on port ${port}`);
});
