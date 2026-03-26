import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const Api = "http://37.27.29.18:8001/api/to-dos";
export const ApiImage = "http://37.27.29.18:8001/images";

export interface iImage {
  id: number;
  imageName: string;
}

export interface IData {
  name: string;
  description: string;
  id: number;
  images: iImage[];
}

export interface CounterState {
  data: IData[];
}

const initialState: CounterState = {
  data: [],
};

export const GetTodo = createAsyncThunk("todo/GetTodo", async () => {
  try {
    const { data } = await axios.get(Api);
    return data.data;
  } catch (error) {
    console.error(error);
  }
});

export const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(GetTodo.fulfilled, (state, action) => {
      state.data = action.payload || [];
    });
  },
});

export const {} = todoSlice.actions;

export default todoSlice.reducer;
