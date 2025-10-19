const express = require("express");
const app = express();
const port = 3002;

app.get("/", (req, res) => {
  globalThis.setTimeout(() => {
    res.send("PnL data loaded!");
  }, 4000);
});

app.listen(port, () => {
  console.log(`PnL server app listening on port ${port}`);
});
