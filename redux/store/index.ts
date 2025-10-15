import { configureStore } from "@reduxjs/toolkit";
import counterSlice from "../slices/counter.slice";
import randomSlice from "../slices/random.slice";
import viewModeSlice from "../slices/viewMode.slice"
import favoriteSlice from "../slices/favorite.slice"
import languageSlice from "../slices/language.slice"
import positionSlice from "../slices/position.slice";

// Khởi tạo store cho toàn bộ ứng dụng
const store = configureStore({
  reducer: {
    counter: counterSlice,
    random: randomSlice,
    viewMode: viewModeSlice,
    favorite: favoriteSlice,
    language: languageSlice,
    position: positionSlice,
  },
});

export default store;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;