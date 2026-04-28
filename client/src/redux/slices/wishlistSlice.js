import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: {
    items: [],
  },
  reducers: {
    toggleWishlistItem: (state, action) => {
      const exists = state.items.find((item) => item._id === action.payload._id);
      state.items = exists
        ? state.items.filter((item) => item._id !== action.payload._id)
        : [...state.items, action.payload];
    },
  },
});

export const { toggleWishlistItem } = wishlistSlice.actions;
export default wishlistSlice.reducer;
