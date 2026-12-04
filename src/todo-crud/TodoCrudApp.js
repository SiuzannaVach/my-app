import { lazy, Suspense, useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import "../App.css";
import { getAuthStatus, setAuthStatus } from "../api/api";
import { AuthContext } from "../context/AuthContext";
import TodoLayout from "./TodoLayout";
import PrivateRoute from "./PrivateRoute";

const HomeTodo = lazy(() => import("./HomeTodo"));
const TodoListPage = lazy(() => import("./TodoListPage"));
const EditTodoPage = lazy(() => import("./EditTodoPage"));
const AboutTodo = lazy(() => import("./AboutTodo"));
const LoginPage = lazy(() => import("./LoginPage"));
const ErrorPage = lazy(() => import("./ErrorPage"));
const NotFoundTodoPage = lazy(() => import("./NotFoundTodoPage"));

const TodoCrudApp = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  useEffect(() => {
    getAuthStatus()
      .then((data) => setIsAuthenticated(Boolean(data?.isAuthenticated)))
      .catch(() => setIsAuthenticated(false))
      .finally(() => setIsAuthLoading(false));
  }, []);

  const handleToggleAuth = async (nextState) => {
    try {
      await setAuthStatus(nextState);
      setIsAuthenticated(nextState);
    } catch {
      setIsAuthenticated(nextState);
    }
  };

  if (isAuthLoading) {
    return (
      <p style={{ textAlign: "center", marginTop: "40px" }}>Завантаження...</p>
    );
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, handleToggleAuth }}>
      <Suspense
        fallback={
          <p style={{ textAlign: "center", marginTop: "40px" }}>
            Завантаження сторінки...
          </p>
        }
      >
        <Routes>
          <Route path="/" element={<TodoLayout />}>
            <Route index element={<HomeTodo />} />
            <Route path="login" element={<LoginPage />} />

            <Route element={<PrivateRoute />}>
              <Route path="todo-list" element={<TodoListPage />} />
              <Route path="todo-list/:id" element={<EditTodoPage />} />
              <Route path="about" element={<AboutTodo />} />
            </Route>

            <Route path="error-page" element={<ErrorPage />} />
            <Route path="not-found-page" element={<NotFoundTodoPage />} />
            <Route
              path="*"
              element={<Navigate to="/not-found-page" replace />}
            />
          </Route>
        </Routes>
      </Suspense>
    </AuthContext.Provider>
  );
};

export default TodoCrudApp;
