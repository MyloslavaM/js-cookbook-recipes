import express from "express";
import process from "node:process";

const app = express();
const port = process.env.PORT || "3000";

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// an array of data
let todos = [
  {
    id: "1",
    text: "Order pizza",
    completed: true,
  },
  {
    id: "2",
    text: "Pick up pizza",
    completed: false,
  },
];
let nextId = todos.length + 1;

// get the list of todos
app.get("/todos", (req, res) => {
  return res.send({ data: todos });
});

// get a single todo by id
app.get("/todos/:todoId", (req, res) => {
  const foundTodo = todos.find((todo) => todo.id === req.params.todoId);
  if (!foundTodo) {
    return res.status(404).send({ error: "Todo not found" });
  }
  return res.send({ data: foundTodo });
});

// create a new todo
app.post("/todos", (req, res) => {
  if (!req.body?.text) {
    return res.status(400).send({ error: "Todo text is required" });
  }
  const todo = {
    id: String(nextId++),
    text: req.body.text,
    completed: false,
  };
  todos.push(todo);
  return res.status(201).send({ data: todo });
});

// update a todo
app.put("/todos/:todoId", (req, res) => {
  const todoIndex = todos.findIndex((todo) => todo.id === req.params.todoId);
  if (todoIndex === -1) {
    return res.status(404).send({ error: "Todo not found" });
  }
  const todo = {
    id: req.params.todoId,
    text: req.body?.text ?? todos[todoIndex].text,
    completed: req.body?.completed ?? todos[todoIndex].completed,
  };
  todos[todoIndex] = todo;
  return res.send({ data: todo });
});

// delete a todo
app.delete("/todos/:todoId", (req, res) => {
  const deleteTodo = todos.find((todo) => todo.id === req.params.todoId);
  if (!deleteTodo) {
    return res.status(404).send({ error: "Todo not found" });
  }
  todos = todos.filter((todo) => todo.id !== req.params.todoId);
  return res.send({ data: deleteTodo });
});

app.listen(port, () => console.log(`Listen on port ${port}`));
