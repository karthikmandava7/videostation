import { createSlice } from "@reduxjs/toolkit";

const configSlice = createSlice({
  name: "appconfig",
  initialState: {
    isMenuOpen: true,
  },
  reducers: {
    toggleMenu: (state, action) => {
      state.isMenuOpen = !state.isMenuOpen;
    },
  },
});

export const { toggleMenu } = configSlice.actions;

export default configSlice.reducer;
