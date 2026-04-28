import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../services/api";

export const registerUser = createAsyncThunk("auth/register", async (payload, { rejectWithValue }) => {
  try {
    const { data } = await api.post("/auth/register", payload);
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Registration failed");
  }
});

export const loginUser = createAsyncThunk("auth/login", async (payload, { rejectWithValue }) => {
  try {
    const { data } = await api.post("/auth/login", payload);
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Login failed");
  }
});

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    token: null,
    registrationComplete: false,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.registrationComplete = false;
    },
    clearRegistrationState: (state) => {
      state.registrationComplete = false;
    },
  },
  extraReducers: (builder) => {
    const persist = (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
    };

    builder
      .addCase(registerUser.fulfilled, (state) => {
        state.registrationComplete = true;
      })
      .addCase(loginUser.fulfilled, persist);
  },
});

export const { logout, clearRegistrationState } = authSlice.actions;
export default authSlice.reducer;
