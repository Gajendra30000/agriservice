import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getCropRecommendation } from '../../redux/slices/recommendationSlice';
import { Sprout, DollarSign, AlertTriangle, Leaf, CheckCircle, Loader2, Info } from 'lucide-react';
import { INDIAN_STATES } from '../../constants/states';

const CropRecommendation = () => {
  const dispatch = useDispatch();
  const { prediction, loading, error } = useSelector((state) => state.recommendation);
  const [formData, setFormData] = useState({
    nitrogen: '',
    phosphorus: '',
    potassium: '',
    phLevel: '',
    rainfall: '',
    state: 'Odisha',
    city: '',
    acres: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(getCropRecommendation(formData));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-2">
          <Leaf className="text-green-500" /> AI Crop Recommendation
        </h1>
        <p className="text-slate-500">
          Enter soil, weather, and regional data to get the most accurate suggestion.
        </p>
      </div>

      {error && (
        <div className="p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 flex items-center gap-2">
          <Info size={16} /> {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-fit">
          <h3 className="text-lg font-bold text-slate-700 mb-4">🌱 Soil & Farm Data</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-500">Nitrogen (N)</label>
                <input required name="nitrogen" type="number" placeholder="90" className="w-full p-2 border rounded-lg bg-slate-50 focus:outline-green-500" onChange={handleChange} />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500">Phosphorus (P)</label>
                <input required name="phosphorus" type="number" placeholder="42" className="w-full p-2 border rounded-lg bg-slate-50 focus:outline-green-500" onChange={handleChange} />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500">Potassium (K)</label>
                <input required name="potassium" type="number" placeholder="43" className="w-full p-2 border rounded-lg bg-slate-50 focus:outline-green-500" onChange={handleChange} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-bold text-slate-600">pH Level</label>
                <input required name="phLevel" type="number" step="0.1" placeholder="6.5" className="w-full p-2 border rounded-lg bg-slate-50 focus:outline-green-500" onChange={handleChange} />
              </div>
              <div>
                <label className="text-sm font-bold text-slate-600">Rainfall (mm)</label>
                <input required name="rainfall" type="number" placeholder="200" className="w-full p-2 border rounded-lg bg-slate-50 focus:outline-green-500" onChange={handleChange} />
              </div>
            </div>

            <div>
              <label className="text-sm font-bold text-slate-600">State</label>
              <select
                required
                name="state"
                value={formData.state}
                className="w-full p-2 border rounded-lg bg-slate-50 focus:outline-green-500"
                onChange={handleChange}
              >
                {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div>
              <label className="text-sm font-bold text-slate-600">Farm Location (City/District)</label>
              <input required name="city" type="text" placeholder="Ludhiana" className="w-full p-2 border rounded-lg bg-slate-50 focus:outline-green-500" onChange={handleChange} />
            </div>

            <div>
              <label className="text-sm font-bold text-slate-600">Land Size (Acres)</label>
              <input required name="acres" type="number" placeholder="5" className="w-full p-2 border rounded-lg bg-slate-50 focus:outline-green-500" onChange={handleChange} />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-linear-to-r from-green-600 to-green-700 text-white py-3 rounded-xl font-bold hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? <><Loader2 className="animate-spin" /> Analyzing soil & data...</> : 'Get AI Recommendation'}
            </button>
          </form>
        </div>

        <div className="lg:col-span-2">
          {!prediction && !loading && (
            <div className="h-full min-h-100 flex flex-col items-center justify-center bg-slate-50 rounded-2xl border-2 border-dashed border-slate-300 text-slate-400">
              <Sprout size={64} className="mb-4 opacity-50" />
              <p className="text-lg font-medium">No data analyzed yet.</p>
              <p className="text-sm">Fill the form to consult the AI expert.</p>
            </div>
          )}

          {loading && (
            <div className="h-full min-h-100 flex flex-col items-center justify-center bg-white rounded-2xl shadow-sm border border-slate-100">
              <div className="relative">
                <div className="w-20 h-20 border-4 border-green-200 border-t-green-600 rounded-full animate-spin"></div>
                <Leaf className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-green-600" size={24} />
              </div>
              <p className="mt-4 text-slate-600 font-medium animate-pulse">Analyzing regional & soil profiles...</p>
            </div>
          )}

          {prediction && prediction.crops && (
            <div className="space-y-4">
              {prediction.crops.map((crop, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg border border-green-100 overflow-hidden animate-fade-in-up">
                  <div className={`bg-linear-to-r p-6 text-white relative ${index === 0 ? 'from-green-600 to-emerald-800' : index === 1 ? 'from-blue-600 to-blue-800' : 'from-slate-600 to-slate-800'}`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="opacity-80 text-xs font-bold tracking-wider uppercase">Rank #{index + 1} • {crop.suitabilityScore} Suitability</p>
                        <h2 className="text-3xl font-extrabold mt-1">{crop.crop}</h2>
                      </div>
                      <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/30">
                        <span className="font-bold text-sm">✨ {crop.confidence}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 grid grid-cols-2 md:grid-cols-4 gap-3 border-b border-slate-100 bg-slate-50">
                    <div className="p-3 bg-white rounded-lg border border-slate-100">
                      <p className="text-xs text-slate-500 font-bold uppercase">Exp. Yield</p>
                      <p className="text-green-800 font-bold text-sm leading-tight mt-1">{crop.estimatedYield}</p>
                    </div>
                    <div className="p-3 bg-white rounded-lg border border-slate-100">
                      <p className="text-xs text-slate-500 font-bold uppercase">Water Needs</p>
                      <p className="text-blue-800 font-bold text-sm leading-tight mt-1">{crop.waterNeeds}</p>
                    </div>
                    <div className="p-3 bg-white rounded-lg border border-slate-100">
                      <p className="text-xs text-slate-500 font-bold uppercase">Market Price</p>
                      <p className="text-yellow-800 font-bold text-sm leading-tight mt-1">{crop.marketPrice}</p>
                    </div>
                    <div className="p-3 bg-white rounded-lg border border-slate-100">
                      <p className="text-xs text-slate-500 font-bold uppercase">Fertilizer</p>
                      <p className="text-red-800 font-bold text-xs leading-tight mt-1">{crop.requiredFertilizer}</p>
                    </div>
                  </div>

                  <div className="p-6 bg-white">
                    <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-2 text-sm">
                      <CheckCircle size={16} className="text-green-600" /> Why This Crop?
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">{crop.reason}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CropRecommendation;