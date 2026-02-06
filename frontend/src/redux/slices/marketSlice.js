import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchMarketPrices = createAsyncThunk(
    'market/fetchPrices',
    async ({ state, commodity }, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get(`http://localhost:5000/api/market/current?state=${state}&commodity=${commodity}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            return res.data.markets;
        } catch (err) {
            return rejectWithValue(err.response.data.msg || 'Failed to fetch market prices');
        }
    }
);

export const predictMarketPrices = createAsyncThunk(
    'market/predictPrices',
    async ({ state, commodity }, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.post(`http://localhost:5000/api/market/predict`, { state, commodity }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            return res.data;
        } catch (err) {
            return rejectWithValue(err.response.data.msg || 'Failed to generate predictions');
        }
    }
);

const marketSlice = createSlice({
    name: 'market',
    initialState: {
        markets: [],
        prediction: null,
        loading: false,
        error: null,
    },
    reducers: {
        clearMarketError: (state) => {
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchMarketPrices.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchMarketPrices.fulfilled, (state, action) => {
                state.loading = false;
                state.markets = action.payload;
            })
            .addCase(fetchMarketPrices.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(predictMarketPrices.pending, (state) => {
                state.loading = true;
            })
            .addCase(predictMarketPrices.fulfilled, (state, action) => {
                state.loading = false;
                state.prediction = action.payload;
            })
            .addCase(predictMarketPrices.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

export const { clearMarketError } = marketSlice.actions;
export default marketSlice.reducer;
