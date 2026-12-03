import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./index.css";
import App5 from "./App5";
import TodoCrudApp from "./todo-crud/TodoCrudApp";

const queryClient = new QueryClient();

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <TodoCrudApp />
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>,
);
