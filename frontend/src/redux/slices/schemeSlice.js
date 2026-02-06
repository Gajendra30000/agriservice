import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchSchemes = createAsyncThunk(
    'schemes/fetchAll',
    async (state, { rejectWithValue }) => {
        try {
            const res = await axios.get(`http://localhost:5000/api/schemes?state=${state}`);
            return res.data;
        } catch (err) {
            return rejectWithValue(err.response.data.msg || 'Failed to fetch schemes');
        }
    }
);

export const checkSchemeEligibility = createAsyncThunk(
    'schemes/checkEligibility',
    async (profile, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.post(`http://localhost:5000/api/schemes/check`, { profile }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            return res.data;
        } catch (err) {
            return rejectWithValue(err.response.data.msg || 'Eligibility check failed');
        }
    }
);

const schemeSlice = createSlice({
    name: 'schemes',
    initialState: {
        schemes: [],
        analysis: null,
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchSchemes.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchSchemes.fulfilled, (state, action) => {
                state.loading = false;
                state.schemes = action.payload;
            })
            .addCase(fetchSchemes.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(checkSchemeEligibility.pending, (state) => {
                state.loading = true;
            })
            .addCase(checkSchemeEligibility.fulfilled, (state, action) => {
                state.loading = false;
                state.analysis = action.payload;
            })
            .addCase(checkSchemeEligibility.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

export default schemeSlice.reducer;
