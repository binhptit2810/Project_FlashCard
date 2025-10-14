import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../slices/userSlice";
import categoriesReducer from "../slices/categoriesSlice";
import vocabsReducer from "../slices/vocabsSlice";
import flashcardsReducer from "../slices/flashcardSlice";

export const store = configureStore({
  reducer: {
    user: userReducer,
    categories: categoriesReducer,
    vocabs: vocabsReducer,
    flashcards: flashcardsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
