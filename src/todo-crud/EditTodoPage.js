import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { fetchTodos, updateTodo } from "../store/todosSlice";

const EditTodoPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { items: todos, status } = useSelector((state) => state.todos);
  const currentTodo = todos.find((item) => String(item.id) === String(id));

  const [title, setTitle] = useState("");

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchTodos());
    }
  }, [status, dispatch]);

  useEffect(() => {
    if (currentTodo) {
      setTitle(currentTodo.title);
    }
  }, [currentTodo]);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    await dispatch(updateTodo({ id, title: title.trim() }));
    navigate("/todo-list");
  };

  if (!currentTodo && status === "loading") {
    return <p style={{ textAlign: "center" }}>Загрузка...</p>;
  }

  return (
    <div>
      <h1>Редактировать задачу</h1>
      <form onSubmit={handleSave}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            display: "block",
            width: "100%",
            maxWidth: "400px",
            padding: "10px 14px",
            marginBottom: "16px",
            borderRadius: "8px",
            border: "1px solid #f4a2b8",
            fontSize: "15px",
          }}
        />
        <div style={{ display: "flex", gap: "12px" }}>
          <button type="submit" className="btn" style={{ marginTop: 0 }}>
            Сохранить
          </button>
          <button
            type="button"
            onClick={() => navigate("/todo-list")}
            style={{
              padding: "10px 18px",
              backgroundColor: "#2c2c32",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            ← Назад
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditTodoPage;
