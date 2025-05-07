// store/bannedWordsSlice.js
import { createSlice } from "@reduxjs/toolkit";

/* ──────────── helpers ──────────── */
const load = () => {
  try {
    return JSON.parse(localStorage.getItem("bannedWords")) || [];
  } catch {
    return [];
  }
};

const save = (words) => {
  try {
    localStorage.setItem("bannedWords", JSON.stringify(words));
  } catch (err) {
    console.error("Ошибка при сохранении в localStorage:", err);
  }
};

/* ──────────── initial state ──────────── */
const initialState = {
  bannedWords: load(),
};

/* ──────────── slice ──────────── */
const bannedWordsSlice = createSlice({
  name: "bannedWords",
  initialState,
  reducers: {
    setBannedWords(state, action) {
      state.bannedWords = action.payload;
      save(state.bannedWords);
    },
    addBannedWord(state, action) {
      state.bannedWords.push(action.payload);      // payload = { id, word }
      save(state.bannedWords);
    },
    removeBannedWord(state, action) {
      const id = action.payload;                   // payload = id
      state.bannedWords = state.bannedWords.filter((w) => w.id !== id);
      save(state.bannedWords);
    },
  },
});

export const { setBannedWords, addBannedWord, removeBannedWord } =
  bannedWordsSlice.actions;
export default bannedWordsSlice.reducer;
