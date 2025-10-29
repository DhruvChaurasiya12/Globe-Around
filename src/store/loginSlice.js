import { createSlice } from "@reduxjs/toolkit";

const loginSlice = createSlice({
  name: "login",
  initialState: false,
  reducers: {
    toggleLogin: (state) => {
      return !state;
    }
  },
});

export default loginSlice;
export const loginActions = loginSlice.actions;
