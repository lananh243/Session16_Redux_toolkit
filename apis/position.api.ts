import axiosInstance from "@/utils/axiosInstance";
import { createAsyncThunk } from "@reduxjs/toolkit";

// Gọi API lấy danh sách vị trí
export const getAllPosition = createAsyncThunk(
  "position/getAllPosition",
  async () => {
    const response = await axiosInstance.get("positions");

    console.log("Response: ", response);

    return response.data;
  }
);

// Thêm mới cị trí
export const addPosition = createAsyncThunk(
  "position/addPosition",
  async (newPosition: { name: string; status: string }) => {
    const response = await axiosInstance.post("positions", newPosition);
    return response.data;
  }
);


// Lấy chi tiết 1 vị trí theo id
export const getPositionById = createAsyncThunk(
  "position/getPositionById",
  async (id: number) => {
    const response = await axiosInstance.get(`positions/${id}`);
    return response.data;
  }
);