import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// fucntion for user login with JWT token storage
export const loginUser = createAsyncThunk(
    "auth/loginUser",
    async (data, { rejectWithValue }) => {
        try {
            const response = await axios.post(
                "https://dummyjson.com/auth/login",
                data
            );

            localStorage.setItem("token", response.data.token);

            return response.data;
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    }
);

// Auth Slice to handle user login state and errors 
const authSlice = createSlice({
    name: "auth",
    initialState: {
        user: null,
        loading: false,
        error: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
                state.error = null; 
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Login failed";
                state.user = null;
            })
    }
});

export default authSlice.reducer;