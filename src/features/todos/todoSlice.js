import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getTodos, createTodo, updateTodo, deleteTodo } from '../../api/todoApi';

export const fetchTodos = createAsyncThunk('todos/fetchTodos', async (_, thunkAPI) => {
  try {
    return await getTodos();
  } catch (error) {
    return thunkAPI.rejectWithValue(error?.message || 'Failed to fetch todos');
  }
});

export const addTodo = createAsyncThunk('todos/addTodo', async (todo, thunkAPI) => {
  try {
    return await createTodo(todo);
  } catch (error) {
    return thunkAPI.rejectWithValue(error?.message || 'Failed to add todo');
  }
});

export const editTodo = createAsyncThunk('todos/editTodo', async ({ id, data }, thunkAPI) => {
  try {
    return await updateTodo(id, data);
  } catch (error) {
    return thunkAPI.rejectWithValue(error?.message || 'Failed to edit todo');
  }
});

export const removeTodo = createAsyncThunk('todos/removeTodo', async (id, thunkAPI) => {
  try {
    await deleteTodo(id);
    return id;
  } catch (error) {
    return thunkAPI.rejectWithValue(error?.message || 'Failed to delete todo');
  }
});

const todoSlice = createSlice({
  name: 'todos',
  initialState: {
    todos: [],
    loading: false,
    error: null,
    isModalOpen: false,
    modalMode: 'add',
    activeTodo: null,
  },
  reducers: {
    openAddModal(state) {
      state.isModalOpen = true;
      state.modalMode = 'add';
      state.activeTodo = null;
      state.error = null;
    },
    openEditModal(state, action) {
      state.isModalOpen = true;
      state.modalMode = 'edit';
      state.activeTodo = action.payload;
      state.error = null;
    },
    closeModal(state) {
      state.isModalOpen = false;
      state.activeTodo = null;
      state.error = null;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.todos = action.payload;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addTodo.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addTodo.fulfilled, (state, action) => {
        state.loading = false;
        state.todos.unshift(action.payload);
      })
      .addCase(addTodo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(editTodo.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(editTodo.fulfilled, (state, action) => {
        state.loading = false;
        state.todos = state.todos.map((todo) => (todo._id === action.payload._id ? action.payload : todo));
      })
      .addCase(editTodo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(removeTodo.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeTodo.fulfilled, (state, action) => {
        state.loading = false;
        state.todos = state.todos.filter((todo) => todo._id !== action.payload);
      })
      .addCase(removeTodo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { openAddModal, openEditModal, closeModal } = todoSlice.actions;
export default todoSlice.reducer;
