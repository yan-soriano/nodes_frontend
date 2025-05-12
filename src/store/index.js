import { configureStore } from '@reduxjs/toolkit';
import authReducer from './AuthSlice';
import bannedWordsReducer from './bannedWordsSlice'; 

export const store = configureStore({
  reducer: {
    auth: authReducer,
    bannedWords: bannedWordsReducer,
  },
});
