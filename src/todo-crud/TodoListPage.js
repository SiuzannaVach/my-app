import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  fetchTodos,
  addTodo,
  updateTodo,
  deleteTodo,
} from "../store/todosSlice";

const TodoListPage = () => {
  const [title, setTitle] = useState("");
  const dispatch = useDispatch();
  const { items: todos, status, error } = useSelector((state) => state.todos);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchTodos());
    }
  }, [status, dispatch]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    dispatch(addTodo(title.trim()));
    setTitle("");
  };

  if (status === "loading") {
    return <p style={{ textAlign: "center" }}>Загрузка задач...</p>;
  }

  if (status === "failed") {
    return (
      <p style={{ color: "#d6336c", textAlign: "center" }}>Ошибка: {error}</p>
    );
  }

  return (
    <div>
      <h1>Список задач (Redux Toolkit)</h1>

      <form
        onSubmit={handleAdd}
        style={{ display: "flex", gap: "10px", marginBottom: "20px" }}
      >
        <input
          type="text"
          placeholder="Новая задача..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            flex: 1,
            padding: "10px 14px",
            borderRadius: "8px",
            border: "1px solid #f4a2b8",
            fontSize: "15px",
          }}
        />
        <button type="submit" className="btn" style={{ marginTop: 0 }}>
          Добавить
        </button>
      </form>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "12px 16px",
              marginBottom: "10px",
              background: "rgba(255, 255, 255, 0.85)",
              borderRadius: "10px",
              border: "1px solid #f4a2b8",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <input
                type="checkbox"
                checked={Boolean(todo.completed)}
                onChange={() =>
                  dispatch(
                    updateTodo({ id: todo.id, completed: !todo.completed }),
                  )
                }
              />
              <span
                style={{
                  textDecoration: todo.completed ? "line-through" : "none",
                  fontWeight: "600",
                  color: "#2c2c32",
                }}
              >
                {todo.title}
              </span>
            </div>

            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              <Link
                to={`/todo-list/${todo.id}`}
                style={{ color: "#2c2c32", fontWeight: "500" }}
              >
                Chenge
              </Link>
              <button
                onClick={() => dispatch(deleteTodo(todo.id))}
                style={{
                  padding: "6px 12px",
                  background: "linear-gradient(135deg, #f8bbd0, #f48fb1)",
                  color: "#2c2c32",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "600",
                }}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoListPage;
