const express = require("express");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

const quotes = [
  { id: 1, text: "Small projects build real confidence." },
  { id: 2, text: "Read the error message twice." },
];

let todos = [
  { id: 1, title: "Try GET /quotes", done: false },
  { id: 2, title: "Create a todo with POST /todos", done: false },
];

app.get("/", (_request, response) => {
  response.json({
    name: "mini-rest-api-collection",
    endpoints: ["GET /quotes", "GET /todos", "POST /todos", "PATCH /todos/:id"],
  });
});

app.get("/quotes", (_request, response) => {
  response.json(quotes);
});

app.get("/todos", (_request, response) => {
  response.json(todos);
});

app.post("/todos", (request, response) => {
  const title = String(request.body.title || "").trim();
  if (!title) return response.status(400).json({ error: "title is required" });
  const todo = { id: Date.now(), title, done: false };
  todos = [todo, ...todos];
  return response.status(201).json(todo);
});

app.patch("/todos/:id", (request, response) => {
  const id = Number(request.params.id);
  const todo = todos.find((item) => item.id === id);
  if (!todo) return response.status(404).json({ error: "Todo not found" });
  Object.assign(todo, request.body);
  return response.json(todo);
});

app.listen(port, () => {
  console.log(`Mini REST API Collection running on http://localhost:${port}`);
});
