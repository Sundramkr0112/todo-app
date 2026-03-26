import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const API = "https://jsonplaceholder.typicode.com/todos";

  // READ (GET)
  useEffect(() => {
    fetch(API + "?_limit=5")
      .then(res => res.json())
      .then(data => setTodos(data));
  }, []);

  // CREATE
  const addTodo = () => {
    if (!input) return;

    const newTodo = {
      id: Date.now(),
      title: input,
      completed: false
    };

    setTodos([newTodo, ...todos]);
    setInput("");
  };

  // DELETE
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // UPDATE
  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>📚 College Todo App</h1>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter assignment..."
      />
      <button onClick={addTodo}>Add</button>

      <ul style={{ listStyle: "none" }}>
        {todos.map(todo => (
          <li key={todo.id}>
            <span
              onClick={() => toggleTodo(todo.id)}
              style={{
                cursor: "pointer",
                textDecoration: todo.completed ? "line-through" : "none"
              }}
            >
              {todo.title}
            </span>

            <button onClick={() => deleteTodo(todo.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;