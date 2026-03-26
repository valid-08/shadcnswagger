import { configureStore } from "@reduxjs/toolkit";
import  todoSlice  from "../reducers/todo";

export let store = configureStore({
  reducer: {
    todo: todoSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
