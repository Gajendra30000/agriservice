import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const analyzeCropImage = createAsyncThunk(
    'diagnosis/analyze',
    async (formData, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.post('http://localhost:5000/api/diagnosis/analyze', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'Authorization': `Bearer ${token}`
                }
            });
            return res.data;
        } catch (err) {
            return rejectWithValue(err.response.data.msg || 'Analysis failed');
        }
    }
);

const diagnosisSlice = createSlice({
    name: 'diagnosis',
    initialState: {
        result: null,
        loading: false,
        error: null,
    },
    reducers: {
        resetDiagnosis: (state) => {
            state.result = null;
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(analyzeCropImage.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(analyzeCropImage.fulfilled, (state, action) => {
                state.loading = false;
                state.result = action.payload;
            })
            .addCase(analyzeCropImage.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

export const { resetDiagnosis } = diagnosisSlice.actions;
export default diagnosisSlice.reducer;
