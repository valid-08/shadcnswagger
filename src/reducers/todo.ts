import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const Api = "http://37.27.29.18:8001/api/to-dos";
export const ApiImage = "http://37.27.29.18:8001/images";
const checkUrl = "http://37.27.29.18:8001/completed";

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

export let GetTodo = createAsyncThunk("todo/GetTodo", async () => {
  try {
    const { data } = await axios.get(Api);
    return data.data;
  } catch (error) {
    console.error(error);
  }
});

export let deleteTodo = createAsyncThunk(
  "todo/deleteTodo",
  async (id: number, { dispatch }) => {
    try {
      await axios.delete(`${Api}?id=${id}`);
      dispatch(GetTodo());
    } catch (error) {
      console.error(error);
    }
  },
);

export let addTodo = createAsyncThunk(
  "todo/addTodo",
  async (formData: FormData, { dispatch }) => {
    try {
      await axios.post(Api, formData);
      dispatch(GetTodo());
    } catch (error) {
      console.error(error);
    }
  },
);
export let editTodo = createAsyncThunk(
  "todo/editTodo",
  async (obj: any, { dispatch }) => {
    try {
      await axios.put(Api, obj);
      dispatch(GetTodo());
    } catch (error) {
      console.error(error);
    }
  },
);

export let deleteImg = createAsyncThunk(
  "todo/deleteImg",
  async (id: number, { dispatch }) => {
    try {
      await axios.delete(`${Api}/images/${id}`);
      dispatch(GetTodo());
    } catch (error) {
      console.error(error);
    }
  },
);

export let checkStatus = createAsyncThunk(
  "todo/checkStatus",
  async (id: number, { dispatch }) => {
    try {
      await axios.put(`${checkUrl}?id=${id}`);
      dispatch(GetTodo());
    } catch (error) {
      console.error(error);
    }
  },
);

export let addImage = createAsyncThunk(
  "todo/addImage",
  async ({ id, formData }: any, { dispatch }) => {
    try {
      await axios.post(`${Api}/${id}/images`, formData);
      dispatch(GetTodo());
    } catch (error) {
      console.error(error);
    }
  },
);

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
