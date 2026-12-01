import { useState } from "react";
import { debounce } from "lodash";

function TodoComponent() {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all"); // "all" | "active" | "completed"
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // 6, 7, 8. Добавление задачи с валидацией (мин. 3, макс. 20 символов)
  const addTodoHandler = () => {
    const trimmed = input.trim();

    if (trimmed.length < 3) {
      setError("Мінімальна кількість символів — 3");
      return;
    }

    if (trimmed.length > 20) {
      setError("Максимальна кількість символів — 20");
      return;
    }

    const newTodo = {
      id: Date.now(),
      text: trimmed,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInput("");
    setError("");
  };

  // 1. Переключение чекбокса (выполнено / не выполнено)
  const toggleTodoHandler = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const onChangeHandler = (e) => {
    setInput(e.target.value);
    if (error) setError(""); // убираем ошибку, когда пользователь начинает исправлять текст
  };

  const onKeyDownHandler = (e) => {
    if (e.key === "Enter") {
      addTodoHandler();
    }
  };

  // 9. Поиск с debounce (необязательное задание)
  const handleSearchChange = debounce((value) => {
    setSearch(value);
  }, 300);

  // 2, 3, 4, 5. Фильтрация по <select> и по поиску
  const filteredTodos = todos.filter((todo) => {
    const matchesSelect =
      filter === "all" ||
      (filter === "active" && !todo.completed) ||
      (filter === "completed" && todo.completed);

    const matchesSearch = todo.text
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesSelect && matchesSearch;
  });

  console.log("Список задач:", todos);

  
  return (
    <div style={{ padding: "20px", maxWidth: "400px" }}>
      {/* Поле добавления новой задачи */}
      <div>
        <input
          type="text"
          placeholder="Нове завдання..."
          value={input}
          onChange={onChangeHandler}
          onKeyDown={onKeyDownHandler}
        />
        <button onClick={addTodoHandler} style={{ marginLeft: "8px" }}>
          Add TO DO
        </button>

        {/* Вывод ошибки валидации */}
        {error && <p style={{ color: "red", margin: "5px 0" }}>{error}</p>}
      </div>

      {/* Фильтр Select и Поиск */}
      <div style={{ marginTop: "15px", display: "flex", gap: "10px" }}>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">Всі</option>
          <option value="active">Активні</option>
          <option value="completed">Завершені</option>
        </select>

        <input
          type="text"
          placeholder="Пошук завдань..."
          onChange={(e) => handleSearchChange(e.target.value)}
        />
      </div>

      <h2>Кількість: {filteredTodos.length}</h2>

      {/* Список задач с чекбоксами */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {filteredTodos.map((todo) => (
          <li key={todo.id} style={{ marginBottom: "8px" }}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodoHandler(todo.id)}
              style={{ marginRight: "8px" }}
            />
            <span
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
              }}
            >
              {todo.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoComponent;
