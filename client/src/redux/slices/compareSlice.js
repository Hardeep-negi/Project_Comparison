import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../services/api";

export const fetchCompareProducts = createAsyncThunk("compare/fetchCompareProducts", async (ids) => {
  const { data } = await api.get(`/products/compare?ids=${ids.join(",")}`);
  return data.products;
});

const compareSlice = createSlice({
  name: "compare",
  initialState: {
    items: [],
    comparedProducts: [],
  },
  reducers: {
    toggleCompareItem: (state, action) => {
      const exists = state.items.find((item) => item._id === action.payload._id);
      if (exists) {
        state.items = state.items.filter((item) => item._id !== action.payload._id);
      } else if (state.items.length < 4) {
        state.items.push(action.payload);
      }
    },
    clearCompare: (state) => {
      state.items = [];
      state.comparedProducts = [];
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchCompareProducts.fulfilled, (state, action) => {
      state.comparedProducts = action.payload;
    });
  },
});

export const { toggleCompareItem, clearCompare } = compareSlice.actions;
export default compareSlice.reducer;
