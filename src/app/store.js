import { configureStore } from '@reduxjs/toolkit';
import todoReducer from '../features/todoslice.js';

export const store = configureStore({
  reducer: {
    todos: todoReducer,
  },
});
