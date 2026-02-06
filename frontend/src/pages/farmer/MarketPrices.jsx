import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchMarketPrices, predictMarketPrices } from '../../redux/slices/marketSlice';
import { TrendingUp, MapPin, Calendar, Info, LineChart, ChevronRight } from 'lucide-react';
import { INDIAN_STATES } from '../../constants/states';

const MarketPrices = () => {
    const dispatch = useDispatch();
    const { markets, prediction, loading, error } = useSelector((state) => state.market);
    const [filters, setFilters] = useState({ state: 'Odisha', commodity: 'Wheat' });

    useEffect(() => {
        dispatch(fetchMarketPrices(filters));
    }, [filters, dispatch]);

    const handlePredict = () => {
        dispatch(predictMarketPrices(filters));
    };

    return (
        <div className="p-6 space-y-8 animate-fade-in">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800">Market Intelligence</h1>
                    <p className="text-slate-500">Real-time prices and AI-powered forecasts</p>
                </div>
                <div className="flex gap-4">
                    <select
                        className="bg-white border border-slate-200 rounded-lg px-4 py-2"
                        value={filters.state}
                        onChange={(e) => setFilters({ ...filters, state: e.target.value })}
                    >
                        {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <select
                        className="bg-white border border-slate-200 rounded-lg px-4 py-2"
                        value={filters.commodity}
                        onChange={(e) => setFilters({ ...filters, commodity: e.target.value })}
                    >
                        <option value="Wheat">Wheat</option>
                        <option value="Rice">Rice</option>
                        <option value="Potato">Potato</option>
                    </select>
                </div>
            </div>

            {error && (
                <div className="p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 flex items-center gap-2">
                    <Info size={16} /> {error}
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Market Prices List */}
                <div className="lg:col-span-2 space-y-4">
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <TrendingUp className="text-green-500" /> Nearby Markets
                        </h2>
                        <div className="space-y-3">
                            {loading && !markets.length ? (
                                <p className="text-slate-400">Loading market data...</p>
                            ) : markets.map((m, i) => (
                                <div key={i} className="flex items-center justify-between p-4 border border-slate-50 rounded-xl hover:bg-slate-50 transition-colors">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-green-100 text-green-600 rounded-lg">
                                            <MapPin size={20} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-800">{m.market}</p>
                                            <p className="text-xs text-slate-400">{m.district}, {m.state}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-lg font-bold text-slate-800">₹{m.modalPrice}</p>
                                        <p className="text-xs text-slate-400 tracking-tighter">{m.date}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* AI Prediction */}
                <div className="space-y-6">
                    <div className="bg-linear-to-br from-indigo-600 to-blue-700 rounded-2xl p-6 text-white shadow-xl">
                        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <LineChart /> AI Price Predictions
                        </h2>
                        {!prediction ? (
                            <div className="text-center py-8">
                                <button
                                    onClick={handlePredict}
                                    disabled={loading}
                                    className="bg-white/20 hover:bg-white/30 px-6 py-2 rounded-full font-bold transition-all disabled:opacity-50"
                                >
                                    {loading ? 'Analyzing...' : 'Generate Forecast'}
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <div className="flex justify-between items-center p-3 bg-white/10 rounded-xl border border-white/10">
                                    <span className="text-blue-100">7 Days</span>
                                    <span className="font-bold">₹{prediction['7day']}</span>
                                </div>
                                <div className="flex justify-between items-center p-3 bg-white/10 rounded-xl border border-white/10">
                                    <span className="text-blue-100">15 Days</span>
                                    <span className="font-bold">₹{prediction['15day']}</span>
                                </div>
                                <div className="flex justify-between items-center p-3 bg-white/10 rounded-xl border border-white/10 text-lg">
                                    <span className="text-blue-100">30 Days</span>
                                    <span className="font-bold">₹{prediction['30day']}</span>
                                </div>
                                <div className="mt-4 p-4 bg-white/5 rounded-xl text-sm border border-white/10">
                                    <p className="text-blue-200 font-medium flex items-center gap-1 mb-1">
                                        <Info size={14} /> Recommendation
                                    </p>
                                    <p>{prediction.advice}</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MarketPrices;
