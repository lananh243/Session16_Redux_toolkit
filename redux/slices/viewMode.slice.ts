import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  mode: "list",
};

const viewModeSlice = createSlice({
    name: "viewMode",
    initialState,
    reducers: {
        toggleViewMode: (state) => {
            state.mode = state.mode === 'list' ? 'grid' : 'list';
        },
        setViewMode: (state, action) => {
            state.mode = action.payload;
        }
    }
})

export const { toggleViewMode, setViewMode } = viewModeSlice.actions;
export default viewModeSlice.reducer;