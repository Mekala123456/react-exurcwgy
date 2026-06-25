import React, { useState } from "react";
import "./style.css";

export default function App() {
  const [text, setText] = useState("");
  const [todo, setTodo] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // Add or Update
  const addTodo = () => {
    if (text.trim() === "") return;

    if (editIndex !== null) {
      const updatedTodos = [...todo];
      updatedTodos[editIndex] = text;
      setTodo(updatedTodos);
      setEditIndex(null);
    } else {
      setTodo([...todo, text]);
    }

    setText("");
  };

  // Edit
  const editTodo = (index) => {
    setText(todo[index]);
    setEditIndex(index);
  };

  // Delete
  const deleteTodo = (index) => {
    const updatedTodos = todo.filter((_, i) => i !== index);
    setTodo(updatedTodos);

    if (editIndex === index) {
      setText("");
      setEditIndex(null);
    }
  };

  return (
    <div className="container">
      <h1>Todo App</h1>

      <input
        type="text"
        placeholder="Enter Todo"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={addTodo}>
        {editIndex !== null ? "Update" : "Add"}
      </button>

      <h2>Todo List</h2>

      {todo.map((item, index) => (
  <div key={index}>
    <span>{item}</span>

    <button onClick={() => editTodo(index)}>
      Edit
    </button>

    <button onClick={() => deleteTodo(index)}>
      Delete
    </button>
  </div>
))}
    </div>
  );
}