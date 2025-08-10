import { configureStore } from "@reduxjs/toolkit";
import testimonialsReducer from "./testimonialsSlice";

export const store = configureStore({
  reducer: {
    testimonials: testimonialsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    }),
  devTools: process.env.NODE_ENV !== "production",
});
