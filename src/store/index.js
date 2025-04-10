// store.js
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './AuthSlice';
import usersReducer from './usersSlice';  // импортируем редуктор пользователей

export const store = configureStore({
  reducer: {
    auth: authReducer,
    users: usersReducer,  // добавляем редуктор пользователей
  },
});
