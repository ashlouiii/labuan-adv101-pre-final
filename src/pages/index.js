import { useState } from "react";

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("todo");
  const [editId, setEditId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text.trim()) return;

    if (editId) {
      setTodos(
        todos.map((t) =>
          t.id === editId ? { ...t, text } : t
        )
      );
      setEditId(null);
    } else {
      setTodos([
        ...todos,
        { id: Date.now(), text, completed: false },
      ]);
    }

    setText("");
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const handleEdit = (todo) => {
    setText(todo.text);
    setEditId(todo.id);
  };

  const filteredTodos = todos
    .filter((t) => (filter === "todo" ? !t.completed : t.completed))
    .filter((t) => t.text.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="container">
      <h1>To-do list</h1>

      <form onSubmit={handleSubmit} className="form">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a new task"
          className="input"
        />
        <button type="submit" className="btn">
          {editId ? "Update" : "Add"}
        </button>
      </form>

      <div className="controls">
        <div className="tabs">
          <button
            onClick={() => setFilter("todo")}
            className={filter === "todo" ? "active" : ""}
          >
            To Do
          </button>
          <button
            onClick={() => setFilter("completed")}
            className={filter === "completed" ? "active" : ""}
          >
            Completed
          </button>
        </div>

        <input
          type="search"
          placeholder="Search tasks"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search"
        />
      </div>

      <ul className="todo-list">
        {filteredTodos.map((todo) => (
          <li key={todo.id} className="todo-item">
            <label className="todo-label">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleComplete(todo.id)}
              />
              <span className={todo.completed ? "completed" : ""}>
                {todo.text}
              </span>
            </label>

            <div className="actions">
              <button onClick={() => handleEdit(todo)} className="edit-btn">
                Edit
              </button>
              <button onClick={() => handleDelete(todo.id)} className="delete-btn">
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="footer">
        <span>{todos.filter(t => !t.completed).length} open</span> •{" "}
        <span>{todos.filter(t => t.completed).length} completed</span>
      </div>

      <style jsx>{`
        .container {
          max-width: 480px;
          margin: 2rem auto;
          font-family: Arial, sans-serif;
          padding: 1rem;
        }
        h1 {
          text-align: center;
          margin-bottom: 1.5rem;
          color: #222;
        }
        .form {
          display: flex;
          gap: 0.5rem;
        }
        .input {
          flex-grow: 1;
          padding: 0.6rem 0.8rem;
          font-size: 1rem;
          border: 1px solid #ccc;
          border-radius: 4px;
        }
        .btn {
          padding: 0.6rem 1rem;
          background: #0070f3;
          color: white;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-weight: 600;
        }
        .btn:hover {
          background: #005bb5;
        }
        .controls {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin: 1rem 0;
        }
        .tabs button {
          background: #eee;
          border: none;
          padding: 0.4rem 1rem;
          margin-right: 0.5rem;
          border-radius: 4px;
          cursor: pointer;
          font-weight: 600;
          color: #333;
        }
        .tabs button.active {
          background: #0070f3;
          color: white;
        }
        .search {
          padding: 0.4rem 0.6rem;
          border-radius: 4px;
          border: 1px solid #ccc;
          width: 150px;
          font-size: 1rem;
        }
        .todo-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .todo-item {
          background: #f7f7f7;
          padding: 0.7rem 1rem;
          margin-bottom: 0.7rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-radius: 6px;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }
        .todo-label {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          cursor: pointer;
          user-select: none;
        }
        .completed {
          text-decoration: line-through;
          color: #999;
        }
        .actions button {
          margin-left: 0.5rem;
          border: none;
          background: none;
          cursor: pointer;
          color: #0070f3;
          font-weight: 600;
          padding: 0.3rem 0.6rem;
          border-radius: 4px;
          transition: background 0.2s;
        }
        .actions button:hover {
          background: #e1eaff;
        }
        .delete-btn {
          color: #d32f2f;
        }
        .delete-btn:hover {
          background: #f9d6d5;
        }
        .footer {
          text-align: center;
          color: #666;
          font-size: 0.9rem;
          margin-top: 1rem;
        }
      `}</style>
    </div>
  );
}
