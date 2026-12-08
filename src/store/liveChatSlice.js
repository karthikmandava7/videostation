import { createSlice } from "@reduxjs/toolkit";

const liveChatSlice = createSlice({
  name: "chat",
  initialState: {
    messages: [],
  },
  reducers: {
    addMessage: (state, action) => {
      if (state.messages.length >= 14) {
        state.messages.splice(0, 1); // removes oldest message (top)
      }
      state.messages.push(action.payload); // adds newest message (bottom)
    },
  },
});

export const { addMessage } = liveChatSlice.actions;

export default liveChatSlice.reducer;
