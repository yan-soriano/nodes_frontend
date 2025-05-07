import { configureStore } from '@reduxjs/toolkit';
import authReducer from './AuthSlice';
import usersReducer from './usersSlice';
import bannedWordsReducer from './bannedWordsSlice'; // Импорт слайса

export const store = configureStore({
  reducer: {
    auth: authReducer,
    users: usersReducer,
    bannedWords: bannedWordsReducer, // Добавляем bannedWords в store
  },
});
