import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchDeletedTodos = createAsyncThunk(
  'deletedTodos/fetchDeletedTodos',
  async () => {
    const res = await axios.get('/api/todos/deleted');
    return res.data;
  }
);

export const restoreTodo = createAsyncThunk(
  'deletedTodos/restoreTodo',
  async (id) => {
    const res = await axios.patch(`/api/todos/${id}/restore`);
    return id;
  }
);

const deletedTodoSlice = createSlice({
  name: 'deletedTodos',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDeletedTodos.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchDeletedTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchDeletedTodos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(restoreTodo.fulfilled, (state, action) => {
        state.items = state.items.filter(todo => todo.id !== action.payload);
      });
  },
});

export default deletedTodoSlice.reducer;
