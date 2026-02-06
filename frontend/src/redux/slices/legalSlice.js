import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const getLegalAdvice = createAsyncThunk(
    'legal/getAdvice',
    async (query, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.post('http://localhost:5000/api/chat/legal', { query }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            return res.data.response;
        } catch (err) {
            return rejectWithValue(err.response.data.msg || 'Legal consultation failed');
        }
    }
);

const legalSlice = createSlice({
    name: 'legal',
    initialState: {
        advice: null,
        loading: false,
        error: null,
    },
    reducers: {
        clearLegalAdvice: (state) => {
            state.advice = null;
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(getLegalAdvice.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getLegalAdvice.fulfilled, (state, action) => {
                state.loading = false;
                state.advice = action.payload;
            })
            .addCase(getLegalAdvice.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

export const { clearLegalAdvice } = legalSlice.actions;
export default legalSlice.reducer;
