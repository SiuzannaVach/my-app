import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../redux/counter/counterSlice";

import todosReducer from "./todosSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    todos: todosReducer,
  },
});
