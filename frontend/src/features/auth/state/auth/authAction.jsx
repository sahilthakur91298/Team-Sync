import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosInstance } from "../../../../config/axiosInstance";

const loginEmployee = createAsyncThunk(
    'auth/login',
    (credentials,thunkApi) =>{
        try {
            const res = axiosInstance.post('/auth/login')
            console.log(res.data)
            return res.data
        } catch (error) {
            return thunkApi.rejectWithValue(error)            
        }
    }
)