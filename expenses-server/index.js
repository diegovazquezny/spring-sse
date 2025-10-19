const express = require("express");
const app = express();
const port = 3001;

app.get("/", (req, res) => {
  globalThis.setTimeout(() => {
    res.send("Expenses data loaded!");
  }, 3000);
});

app.listen(port, () => {
  console.log(`Expenses server app listening on port ${port}`);
});
