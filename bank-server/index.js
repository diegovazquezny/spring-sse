const express = require("express");
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  globalThis.setTimeout(() => {
    res.send("Banking data loaded!");
  }, 1000);
});

app.listen(port, () => {
  console.log(`Banking server app listening on port ${port}`);
});
