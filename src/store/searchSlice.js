import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
  name: "search",
  initialState: {},
  reducers: {
    cacheSearch: (state, action) => {
      state = { ...state, ...action.payload };
      const keys = Object.keys(state);
      if(keys.length >= 10){
        delete state[keys[0]]
      }
      return state;
    },
  },
});

export const { cacheSearch } = searchSlice.actions;

export default searchSlice.reducer;
