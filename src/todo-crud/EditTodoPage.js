import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getSingleTodo, updateTodo } from "../api/api";

const saveLinkStyle = {
  display: "inline-block",
  marginLeft: "10px",
  padding: "8px 16px",
  backgroundColor: "#2c2c32",
  color: "white",
  textDecoration: "none",
  borderRadius: "4px",
};

const EditTodoPage = () => {
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const queryClient = useQueryClient();

  const { data: todo, isFetching } = useQuery({
    queryKey: ["singleTodo", id],
    queryFn: () => getSingleTodo(id),
  });

  useEffect(() => {
    if (todo) {
      setTitle(todo.title);
    }
  }, [todo]);

  const updateMutation = useMutation({
    mutationFn: updateTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const handleSave = () => {
    if (!title.trim()) return;
    updateMutation.mutate({ id, title });
  };

  if (isFetching) return <p>Завантаження...</p>;

  return (
    <div>
      <h1>Редагувати завдання #{id}</h1>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ padding: "8px", width: "260px" }}
      />
      <Link to="/todo-list" onClick={handleSave} style={saveLinkStyle}>
        Зберегти
      </Link>
    </div>
  );
};

export default EditTodoPage;
