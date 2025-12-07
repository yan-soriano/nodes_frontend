import { createSlice } from '@reduxjs/toolkit';

const loadUser = () => {
  try {
    const raw = localStorage.getItem('user');
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed;
  } catch (err) {
    console.error("Failed to read user from localStorage:", err);
    localStorage.removeItem('user');
    return null;
  }
};

const initialState = {
  user: loadUser(),
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser(state, action) {
      console.log("SET_USER reducer called:", action.payload);
      state.user = action.payload;
      try {
        localStorage.setItem('user', JSON.stringify(action.payload));
        console.log("Saved user to localStorage:", localStorage.getItem('user'));
      } catch (err) {
        console.error("Failed to save to localStorage:", err);
      }
    },
    logout(state) {
      state.user = null;
      localStorage.removeItem('user');
      console.log("Logged out and removed from localStorage");
    },
  },
});

export const { setUser, logout } = authSlice.actions;
export default authSlice.reducer;
