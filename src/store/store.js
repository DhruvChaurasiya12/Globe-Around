import { configureStore } from "@reduxjs/toolkit";
import loginSlice from "./loginSlice";

const myntraStore = configureStore({
  reducer: {
    login: loginSlice.reducer
  },
});

export default myntraStore;
