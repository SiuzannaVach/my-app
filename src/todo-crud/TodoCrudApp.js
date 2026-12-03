import { Routes, Route } from "react-router-dom";
import "../App.css";
import TodoLayout from "./TodoLayout";
import HomeTodo from "./HomeTodo";
import AboutTodo from "./AboutTodo";
import TodoListPage from "./TodoListPage";
import EditTodoPage from "./EditTodoPage";

const TodoCrudApp = () => {
  return (
    <Routes>
      <Route path="/" element={<TodoLayout />}>
        <Route index element={<HomeTodo />} />
        <Route path="todo-list" element={<TodoListPage />} />
        <Route path="todo-list/:id" element={<EditTodoPage />} />
        <Route path="about" element={<AboutTodo />} />
      </Route>
    </Routes>
  );
};

export default TodoCrudApp;
