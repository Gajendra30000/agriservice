import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const getCropRecommendation = createAsyncThunk(
    'recommendation/get',
    async (formData, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.post("http://localhost:5000/api/ai/recommend-crop", formData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            return res.data;
        } catch (err) {
            return rejectWithValue(err.response.data.msg || 'AI Recommendation failed');
        }
    }
);

const recommendationSlice = createSlice({
    name: 'recommendation',
    initialState: {
        prediction: null,
        loading: false,
        error: null,
    },
    reducers: {
        clearRecommendation: (state) => {
            state.prediction = null;
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(getCropRecommendation.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getCropRecommendation.fulfilled, (state, action) => {
                state.loading = false;
                state.prediction = action.payload;
            })
            .addCase(getCropRecommendation.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

export const { clearRecommendation } = recommendationSlice.actions;
export default recommendationSlice.reducer;
