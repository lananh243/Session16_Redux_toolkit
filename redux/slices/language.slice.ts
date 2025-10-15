import { createSlice } from "@reduxjs/toolkit";

interface LanguageState {
  currentLanguage: "en" | "vi";
}

const initialState: LanguageState = {
  currentLanguage: "en",
};

const languageSlice = createSlice({
  name: "language",
  initialState,
  reducers: {
    toggleLanguage: (state) => {
      state.currentLanguage = state.currentLanguage === "en" ? "vi" : "en";
    },
    setLanguage: (state, action) => {
      state.currentLanguage = action.payload;
    },
  },
});

export const { toggleLanguage, setLanguage } = languageSlice.actions;
export default languageSlice.reducer;
