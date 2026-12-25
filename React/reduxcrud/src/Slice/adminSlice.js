import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const AdminGet = createAsyncThunk(
    'AdminGet',async(data,{rejectWithValue})=>{
        try {
            const res = await axios.get(`http://localhost:3000/admin`)
            const result = await res.data
            return result
        } catch (error) {
            return rejectWithValue(error)
        }
    }
)

export const adminSlice = createSlice({
    name: "adminDetails",
    initialState: {
        loading: true,
        admins: [],
        reject: ""
    },
    reducers:{
        adminPeding : (state,action)=>{
            state.loading = true
        },
        adminFullfeild : (state,action)=>{
            state.loading = false
            state.admins.push(action.payload)
        },
        adminrejected:(state,action)=>{
            state.loading = false
            state.reject = action.payload
        }
    },
    extraReducers:(builder)=>{
        builder
        
        // getAll admin
        .addCase(AdminGet.pending,(state,action)=>{
            state.loading = true
        })
        .addCase(AdminGet.fulfilled,(state,action)=>{
            state.loading = false
            state.admins = action.payload
        })
        .addCase(AdminGet.rejected,(state,action)=>{
            state.loading = false
            state.reject = action.payload
        })
    }
})

export const {adminPeding,adminFullfeild,adminrejected} = adminSlice.actions
export default adminSlice.reducer;