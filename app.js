const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let todos = [];

app.get('/', (req, res) => {
  let todoList = todos.map((t, i) =>
    `<li>${t} <a href="/delete/${i}">❌</a></li>`
  ).join('');

  res.send(`
    <h1>📝 DevOps Todo App</h1>
    <form method="POST" action="/add">
      <input name="todo" placeholder="Add a task..." required/>
      <button type="submit">Add</button>
    </form>
    <ul>${todoList}</ul>
  `);
});

app.post('/add', (req, res) => {
  todos.push(req.body.todo);
  res.redirect('/');
});

app.get('/delete/:id', (req, res) => {
  todos.splice(req.params.id, 1);
  res.redirect('/');
});

app.listen(PORT, () => {
  console.log(`App running on http://localhost:${PORT}`);
});

