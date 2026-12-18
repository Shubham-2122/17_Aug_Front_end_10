import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    value : 1
}

export const counterSlice = createSlice({
    name:"counter",
    initialState,
    reducers:{
        increment : (state,action)=>{
            state.value += 1
        },
        decrement : (state,action)=>{
            state.value -= 1
        },
        reset : (state,action)=>{
            state.value = 0
        }
    }
})

export const {increment,reset,decrement} = counterSlice.actions 
export default counterSlice.reducer