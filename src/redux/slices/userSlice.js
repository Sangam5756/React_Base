import { createSlice } from '@reduxjs/toolkit';
import { createAsyncThunk } from '@reduxjs/toolkit';
import toast from 'react-hot-toast';
import axios from 'axios';
import { BaseUrl } from '../../constants/api';

export const login = createAsyncThunk("user/login", async (userData, { rejectWithValue }) => {
    try {
        const { data } = await axios.post(BaseUrl + "/user/login", userData, {

        })
        localStorage.setItem("user", JSON.stringify(data));

        return { user: data?.data, token: data?.token };
    } catch (error) {
        const errorMessage =
            error.response?.data?.message || "An error occurred during login";
      
        return rejectWithValue(errorMessage);
    }
})

const initialState = {
    loading: false,
    message: null,
    success: false,
    error: null,
    data: null,
};

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setUser: (state, action) => {
            state.data = action.payload;
        },
        logout: (state) => {
            localStorage.clear();
            return { ...initialState };
        }

    },
    extraReducers: (builder) => {
        builder
            .addCase(login.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.message = null;
                state.success = false;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;
                state.data = action.payload;
                state.message = "Login successful";
            })
            .addCase(login.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Failed to login";
                state.success = false;
            })

    }
})


export const { setUser, logout } = userSlice.actions;
export default userSlice.reducer;