import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./index.css";
import TodoCrudApp from "./todo-crud/TodoCrudApp";
import { store } from "./store/store";
import { Provider } from "react-redux";
import App5 from "./App5";
const queryClient = new QueryClient();
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <Provider store={store}>
    <React.StrictMode>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          {/* <TodoCrudApp /> */}
          <App5 />
        </BrowserRouter>
      </QueryClientProvider>
    </React.StrictMode>
  </Provider>,
);
