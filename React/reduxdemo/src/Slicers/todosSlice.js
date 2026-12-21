import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    todo : ["jay","sachin"]
}

export const todosSlice = createSlice({
    name:"todos",
    initialState,
    reducers:{
        addtodo : (state,action)=>{
            state.todo.push(action.payload)
        },
        deleteTodo:(state,action)=>{
            state.todo = state.todo.filter((data,index) => index !== action.payload)
        }
    }
})

export const {addtodo,deleteTodo} = todosSlice.actions;
export default todosSlice.reducer;