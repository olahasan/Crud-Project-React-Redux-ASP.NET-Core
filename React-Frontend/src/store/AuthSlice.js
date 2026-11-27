import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  id: 1,
  isLoggedIn: false,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    LogInOut: (state) => {
      state.isLoggedIn = !state.isLoggedIn;
    },
  },
  extraReducers: {},
});

export const { LogInOut } = authSlice.actions;
export default authSlice.reducer;
