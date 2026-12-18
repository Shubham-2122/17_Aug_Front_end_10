import { configureStore } from "@reduxjs/toolkit";
import  counterSlice  from "../Slicers/counterSlice";

export const store = configureStore({
    reducer:{
        count : counterSlice,
    }
})