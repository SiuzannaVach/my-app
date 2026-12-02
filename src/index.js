import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App3 from "./App3";
import App4 from "./App4";
import TodoCrudApp from "./todo-crud/TodoCrudApp";
//import Hook from "./Hook";
//import HomeworkHooks from "./HomeworkHooks";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App4 />
    <TodoCrudApp />
  </React.StrictMode>,
);
