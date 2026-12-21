import { configureStore } from "@reduxjs/toolkit";
import  counterSlice from "../Slicers/counterSlice";
import  todosSlice from "../Slicers/todosSlice";

export const store = configureStore({
    reducer:{
        count : counterSlice,
        todos : todosSlice
    }
})