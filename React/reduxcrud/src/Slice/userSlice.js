import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const getUserAll = createAsyncThunk(
    'getUserAll',async(data,{rejectWithValue})=>{
        try {
            const res = await axios.get("http://localhost:3000/users")
            const result = await res.data
            return result;

        } catch (error) {
            return rejectWithValue(error)
        }
    }
)

export const NewUser = createAsyncThunk(
    'NewUser',async(data,{rejectWithValue})=>{
        try {
            const res = await axios.post("http://localhost:3000/users",data)
            const result = await res.data 
            return result
        } catch (error) {
            return rejectWithValue(error)
        }
    }
)

export const deleteUser = createAsyncThunk(
    'deleteUser',async(id,{rejectWithValue})=>{
        try {
            const res = await axios.delete(`http://localhost:3000/users/${id}`)
            const result = await res.data 
            return result;
        } catch (error) {
            return rejectWithValue(error)
        }
    }
)

export const userSlice = createSlice({
    name:"userDetails",
    initialState:{
        loading : true,
        users : [],
        reject : ""
    },
    reducers:{
        userPending:(state,action)=>{
            state.loading = true
        },
        userFullfield : (state,action)=>{
            state.loading = false
            state.users.push(action.payload)
        },
        userRejected:(state,action)=>{
            state.loading = false
            state.reject = action.payload
        }
    },
    extraReducers:(builder)=>{
        builder

        // all read users
        .addCase(getUserAll.pending,(state,action)=>{
            state.loading = true
        })
        .addCase(getUserAll.fulfilled,(state,action)=>{
            state.loading = false
            state.users = action.payload
        })
        .addCase(getUserAll.rejected,(state,action)=>{
            state.loading = false
            state.reject = action.payload
        })


        // new user
        .addCase(NewUser.pending,(state,action)=>{
            state.loading = true
        })
        .addCase(NewUser.fulfilled,(state,action)=>{
            state.loading = false
            state.users.push(action.payload)
        })
        .addCase(NewUser.rejected,(state,action)=>{
            state.loading = false
            state.reject = action.payload
        })

        // ddelete user
         .addCase(deleteUser.pending,(state,action)=>{
            state.loading = true
        })
        .addCase(deleteUser.fulfilled,(state,action)=>{
            state.loading = false
            state.users = state.users.filter((data,index) => data.id !== action.payload.id)
        })
        .addCase(deleteUser.rejected,(state,action)=>{
            state.loading = false
            state.reject = action.payload
        })

    }
})

export const {userFullfield,userPending,userRejected} = userSlice.actions;

export default userSlice.reducer;