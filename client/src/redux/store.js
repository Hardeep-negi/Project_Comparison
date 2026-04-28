import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./slices/productsSlice";
import compareReducer from "./slices/compareSlice";
import wishlistReducer from "./slices/wishlistSlice";
import authReducer from "./slices/authSlice";
import uiReducer from "./slices/uiSlice";

export const store = configureStore({
  reducer: {
    products: productsReducer,
    compare: compareReducer,
    wishlist: wishlistReducer,
    auth: authReducer,
    ui: uiReducer,
  },
});
