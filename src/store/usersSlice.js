// usersSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  users: [],
};

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setUsers(state, action) {
      console.log("✅ SET_USERS reducer called:", action.payload);
      state.users = action.payload;
    },
    removeUser(state, action) {
      console.log("✅ REMOVE_USER reducer called:", action.payload);
      state.users = state.users.filter(user => user.id !== action.payload);
    },
    updateUserRole(state, action) {
      console.log("✅ UPDATE_USER_ROLE reducer called:", action.payload);
      const { userId, newRole } = action.payload;
      const user = state.users.find(user => user.id === userId);
      if (user) {
        user.role = newRole;
      }
    },
  },
});

export const { setUsers, removeUser, updateUserRole } = usersSlice.actions;
export default usersSlice.reducer;
