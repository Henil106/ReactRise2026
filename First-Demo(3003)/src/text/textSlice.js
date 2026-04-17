import { createSlice } from "@reduxjs/toolkit";

const textSlice = createSlice({
  name: "text",
  initialState: { value: "Hello" },
  reducers: {
    changeText: (state, action) => {
      state.value = action.payload;
    },
    resetText: (state) => {
      state.value = "Hello";
    },
  },
});

export const { changeText, resetText } = textSlice.actions;
export default textSlice.reducer;
