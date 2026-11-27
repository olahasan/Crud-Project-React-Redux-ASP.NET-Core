import { configureStore } from "@reduxjs/toolkit";
import PostReducer from "./PostSlice";
import authReducer from "./AuthSlice";

export const store = configureStore({
  reducer: {
    Posts: PostReducer,
    auth: authReducer,
  },
});
