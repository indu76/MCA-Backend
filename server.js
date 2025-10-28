// server.js
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// In-memory array (no DB)
let todos = [
  { id: 1, task: "Learn React", completed: false },
  { id: 2, task: "Do Exercise", completed: true },
];

// Home
app.get("/", (req, res) => {
  res.send("Todo List API Running...");
});

// Get all todos
app.get("/todos", (req, res) => {
  res.json(todos);
});

// Get specific todo
app.get("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todos.find((t) => t.id === id);
  if (!todo) return res.status(404).json({ msg: "Todo not found" });
  res.json(todo);
});

// Add new todo
app.post("/todos", (req, res) => {
  const { id, task, completed } = req.body;
  if (!task) return res.status(400).json({ msg: "Task name required" });

  const newTodo = { id: Number(id), task, completed: completed || false };
  todos.push(newTodo);
  res.json({ msg: "Todo added successfully", todo: newTodo });
});

// Update todo
app.put("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { task, completed } = req.body;
  const todo = todos.find((t) => t.id === id);
  if (!todo) return res.status(404).json({ msg: "Todo not found" });

  if (task !== undefined) todo.task = task;
  if (completed !== undefined) todo.completed = completed;

  res.json({ msg: "Todo updated successfully", todo });
});

// Delete todo
app.delete("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) return res.status(404).json({ msg: "Todo not found" });
  todos.splice(index, 1);
  res.json({ msg: "Todo deleted successfully" });
});

// Start server
app.listen(3000, () => console.log("Server running on port 3000"));
