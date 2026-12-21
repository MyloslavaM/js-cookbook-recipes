import path from "node:path";
import process from "node:process";
import express from "express";

const app = express();
const port = process.env.PORT || 3000;
const __dirname = import.meta.dirname;

// 1. route: Hello World at "/"
app.get("/", (req, res) => res.send("Hello World"));

// 2. middleware: serve static files from ./files
app.use(express.static(path.join(__dirname, "files")));

// 3. template engine: Pug, templates live in ./views
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "pug");

// 4. route: render a template
app.get("/template", (req, res) => {
  res.render("template");
});

// 5. route: render a template with data
const userData = {
  name: "Adam",
  email: "adam@jseverywhere.io",
  avatar: "https://s.gravatar.com/avatar/33aab819d1ffa11fc4b31a4eebaf0c5a?s=80",
};

app.get("/user", (req, res) => {
  res.render("user", { userData });
});

// 6. start the server
app.listen(port, () => console.log(`Listening on http://localhost:${port}`));
