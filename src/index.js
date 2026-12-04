import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./index.css";
import App5 from "./App5";
import { AuthContext } from "./context/AuthContext";

const queryClient = new QueryClient();
const contextValue = "Hello Worl!";
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <AuthContext.Provider value={contextValue}>
    <React.StrictMode>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <App5 />
        </BrowserRouter>
      </QueryClientProvider>
    </React.StrictMode>
  </AuthContext.Provider>,
);
