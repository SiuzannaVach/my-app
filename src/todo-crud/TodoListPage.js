import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getTodos, addTodo } from "../api/api";

const editLinkStyle = {
  marginLeft: "12px",
  padding: "4px 10px",
  backgroundColor: "#2c2c32",
  color: "white",
  textDecoration: "none",
  borderRadius: "4px",
  fontSize: "14px",
};

const TodoListPage = () => {
  const [text, setText] = useState("");
  const queryClient = useQueryClient();

  const { data: todos, isFetching } = useQuery({
    queryKey: ["todos"],
    queryFn: getTodos,
  });

  const createMutation = useMutation({
    mutationFn: addTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
      setText("");
    },
  });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    createMutation.mutate({ title: text });
  };

  return (
    <div>
      <h1>Todo List</h1>

      <form onSubmit={handleAdd} style={{ marginBottom: "20px" }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Нове завдання..."
          style={{ padding: "8px", marginRight: "8px" }}
        />
        <button type="submit" style={{ padding: "8px 16px" }}>
          Додати
        </button>
      </form>

      {isFetching ? (
        <p>Завантаження...</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {todos?.map((todo) => (
            <li key={todo.id} style={{ marginBottom: "10px" }}>
              <span>{todo.title}</span>
              <Link to={`/todo-list/${todo.id}`} style={editLinkStyle}>
                Редагувати
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TodoListPage;
