import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../services/api";

export const fetchHomeFeed = createAsyncThunk("products/fetchHomeFeed", async () => {
  const [{ data: productsData }, { data: mobiles }, { data: laptops }] = await Promise.all([
    api.get("/products?limit=24"),
    api.get("/products/category/mobiles"),
    api.get("/products/category/laptops"),
  ]);

  return {
    all: productsData.products,
    trending: productsData.products.filter((item) => item.trending).slice(0, 8),
    popular: productsData.products.slice(0, 8),
    deals: productsData.products
      .filter((item) => item.priceComparison?.some((entry) => entry.stock))
      .slice(0, 8),
    aiLaptops: laptops.products.filter((item) => item.aiRecommended).slice(0, 8),
    mobiles: mobiles.products.slice(0, 8),
  };
});

export const fetchCategoryProducts = createAsyncThunk(
  "products/fetchCategoryProducts",
  async ({ category, queryString = "" }) => {
    const { data } = await api.get(`/products/category/${category}${queryString ? `?${queryString}` : ""}`);
    return { category, products: data.products };
  }
);

export const fetchProductDetails = createAsyncThunk("products/fetchProductDetails", async (id) => {
  const { data } = await api.get(`/products/${id}`);
  return data;
});

export const searchProducts = createAsyncThunk("products/searchProducts", async (term) => {
  const { data } = await api.get(`/products/search?q=${encodeURIComponent(term)}`);
  return data;
});

const productsSlice = createSlice({
  name: "products",
  initialState: {
    home: null,
    categoryProducts: [],
    productDetails: null,
    similarProducts: [],
    search: { suggestions: [], results: [] },
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchHomeFeed.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchHomeFeed.fulfilled, (state, action) => {
        state.loading = false;
        state.home = action.payload;
      })
      .addCase(fetchCategoryProducts.fulfilled, (state, action) => {
        state.categoryProducts = action.payload.products;
      })
      .addCase(fetchProductDetails.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProductDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.productDetails = action.payload.product;
        state.similarProducts = action.payload.similarProducts;
      })
      .addCase(searchProducts.fulfilled, (state, action) => {
        state.search = action.payload;
      })
      .addMatcher((action) => action.type.endsWith("/rejected"), (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default productsSlice.reducer;
