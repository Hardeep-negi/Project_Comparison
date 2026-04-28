import { createSlice } from "@reduxjs/toolkit";

const uiSlice = createSlice({
  name: "ui",
  initialState: {
    darkMode: false,
  },
  reducers: {
    loadTheme: (state) => {
      state.darkMode = localStorage.getItem("comparehub-theme") === "dark";
      document.documentElement.classList.toggle("dark", state.darkMode);
    },
    toggleTheme: (state) => {
      state.darkMode = !state.darkMode;
      localStorage.setItem("comparehub-theme", state.darkMode ? "dark" : "light");
      document.documentElement.classList.toggle("dark", state.darkMode);
    },
  },
});

export const { loadTheme, toggleTheme } = uiSlice.actions;
export default uiSlice.reducer;
