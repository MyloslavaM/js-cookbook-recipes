import express from "express";
import builder from "xmlbuilder";
import process from "node:process";

const app = express();
const port = process.env.PORT || "3000";

const xml = builder
  .create("resources")
  .ele("resources")
  .ele("title", "Ecma-262 Edition 10")
  .up()
  .ele("url", "https://www.ecma-international.org/ecma-262/10.0/index.html")
  .up()
  .end({ pretty: true });

app.get("/", (req, res) => {
  res.setHeader("Content-Type", "application/xml");
  res.end(xml.toString(), "utf8");
});

app.listen(port, () => console.log(`Listen on port ${port}`));
