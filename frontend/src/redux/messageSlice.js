import { createSlice } from "@reduxjs/toolkit";

const messageSlice = createSlice({
  name: "message",
  initialState: {
    messages: [],
    socketId: null, 
  },
  reducers: {
    setMessages: (state, action) => {
      state.messages = action.payload;
    },
    addMessage: (state, action) => {
      state.messages.push(action.payload);
    },
    setSocketId: (state, action) => {
      state.socketId = action.payload;
    },
  },
});

export const { setMessages, addMessage, setSocketId } = messageSlice.actions;
export default messageSlice.reducer;
