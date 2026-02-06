import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import marketReducer from './slices/marketSlice';
import diagnosisReducer from './slices/diagnosisSlice';
import schemeReducer from './slices/schemeSlice';
import recommendationReducer from './slices/recommendationSlice';
import legalReducer from './slices/legalSlice';

export const store = configureStore({
    reducer: {
        auth: authReducer,
        market: marketReducer,
        diagnosis: diagnosisReducer,
        schemes: schemeReducer,
        recommendation: recommendationReducer,
        legal: legalReducer,
    },
});
