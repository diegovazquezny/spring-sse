const express = require("express");
const app = express();
const port = 3002;

const duration = 3000;

const PUBLISHERS = [
  { id: "publisher-1", name: "Penguin" },
  { id: "publisher-2", name: "Seagull" },
  { id: "publisher-3", name: "Dove" },
];

app.get("/publisher/:publisherId", (req, res) => {
  const { publisherId } = req.params;
  console.log(`Received request for publisher ID: ${publisherId}`);
  const publisher = PUBLISHERS.find((p) => p.id === publisherId);
  if (!publisher) {
    console.log(`Publisher not found: ${publisherId}`);
    return res.status(404).send({ error: "Publisher not found" });
  }
  console.log(`Found publisher: ${JSON.stringify(publisher)}`);
  globalThis.setTimeout(() => {
    res.send({
      ...publisher,
      duration,
    });
  }, duration);
});

app.listen(port, () => {
  console.log(`Publisher server app listening on port ${port}`);
});
