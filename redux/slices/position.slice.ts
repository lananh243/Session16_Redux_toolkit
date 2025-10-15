import { addPosition, getAllPosition, getPositionById } from "@/apis/position.api";
import { Position } from "@/types";
import { createSlice } from "@reduxjs/toolkit";

type InitialState = {
  data: Position[];
  selectedPosition: Position | null;
  status: "ILDE" | "PENDING" | "FULFILLED" | "FAILED";
  error: string | undefined;
};

const initialState: InitialState = {
  data: [],
  selectedPosition: null,
  status: "ILDE",
  error: undefined,
};

const positionSlice = createSlice({
  name: "position",
  initialState,
  reducers: {
    addOnePosition: (state, action) => {
      state.data.push(action.payload);
    },
  },
  extraReducers(builder) {
    builder
      .addCase(getAllPosition.pending, (state) => {
        // Cập nhật lại giá trị của state
        state.status = "PENDING";
      })
      .addCase(getAllPosition.fulfilled, (state, action) => {
        // action lấy từ?
        state.status = "FULFILLED";
        state.data = action.payload;
      })
      .addCase(getAllPosition.rejected, (state, action) => {
        state.status = "FAILED";
        state.error = action.error.message;
      })
      .addCase(addPosition.fulfilled, (state, action) => {
        state.data.push(action.payload);
      })
      // ✅ Thêm xử lý lấy chi tiết vị trí
      .addCase(getPositionById.pending, (state) => {
        state.status = "PENDING";
        state.selectedPosition = null;
      })
      .addCase(getPositionById.fulfilled, (state, action) => {
        state.status = "FULFILLED";
        state.selectedPosition = action.payload;
      })
      .addCase(getPositionById.rejected, (state, action) => {
        state.status = "FAILED";
        state.error = action.error.message;
      });;
  },
});

export default positionSlice.reducer;
export const { addOnePosition } = positionSlice.actions;