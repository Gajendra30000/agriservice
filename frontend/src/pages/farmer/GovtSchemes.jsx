import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FileText, CheckCircle2, ChevronRight, Search, ShieldCheck, Sparkles, Info } from 'lucide-react';
import { INDIAN_STATES } from '../../constants/states';

const GovtSchemes = () => {
    const [schemes, setSchemes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedScheme, setSelectedScheme] = useState(null);
    const [userProfile, setUserProfile] = useState({
        state: 'Odisha',
        farmSize: '2-5 Acres',
        crops: ['Wheat', 'Rice'],
        income: 'Under 5 Lakhs'
    });

    useEffect(() => {
        fetchRealSchemes();
    }, [userProfile.state]);

    const fetchRealSchemes = async () => {
        try {
            setLoading(true);
            const response = await fetch(`http://localhost:5000/api/schemes?state=${userProfile.state}`);
            const data = await response.json();

            if (data && data.length > 0) {
                setSchemes(data);
            } else {
                setSchemes([]);
                setError('No schemes found for this state');
            }
        } catch (error) {
            console.error('Error fetching schemes:', error);
            setError('Failed to load schemes');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-6 space-y-8 animate-fade-in">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800">Government Schemes</h1>
                    <p className="text-slate-500">Find benefits and check eligibility with AI</p>
                </div>
                <div className="flex gap-4 items-center">
                    <select
                        className="bg-white border border-slate-200 rounded-lg px-4 py-2"
                        value={userProfile.state}
                        onChange={(e) => setUserProfile({ ...userProfile, state: e.target.value })}
                    >
                        {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <Link
                        to="/farmer/recommendation"
                        className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-green-500/20 transition-all active:scale-95"
                    >
                        <Sparkles size={20} /> Get Crop Recommendations
                    </Link>
                </div>
            </div>

            {error && (
                <div className="p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 flex items-center gap-2">
                    <Info size={16} /> {error}
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Schemes List */}
                <div className="lg:col-span-2 space-y-4">
                    {loading && !schemes.length ? (
                        <p className="text-slate-400">Loading schemes...</p>
                    ) : schemes.map((s) => (
                        <div
                            key={s._id}
                            onClick={() => setSelectedScheme(s)}
                            className={`p-6 bg-white rounded-2xl border transition-all cursor-pointer group hover:shadow-md ${selectedScheme?._id === s._id ? 'border-green-500 shadow-lg shadow-green-500/5' : 'border-slate-100'
                                }`}
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                                    <FileText size={24} />
                                </div>
                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${s.scheme_type === 'Central' ? 'bg-indigo-100 text-indigo-600' : 'bg-orange-100 text-orange-600'
                                    }`}>
                                    {s.scheme_type} Scheme
                                </span>
                            </div>
                            <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-green-600 transition-colors">
                                {s.title}
                            </h3>
                            <p className="text-slate-500 text-sm line-clamp-2 mb-4">{s.description}</p>
                            <div className="flex items-center justify-between text-xs font-bold text-slate-400">
                                <span className="flex items-center gap-1"><ShieldCheck size={14} /> {s.state || 'All India'}</span>
                                <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                            </div>
                        </div>
                    ))}
                </div>

                {/* AI Analysis Sidebar */}
                <div className="space-y-6">
                    {selectedScheme && (
                        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm sticky top-6 animate-fade-in">
                            <h3 className="text-xl font-bold text-slate-800 mb-4">Scheme Details</h3>
                            <div className="space-y-4">
                                <div>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Description</p>
                                    <p className="text-sm text-slate-600">{selectedScheme.description}</p>
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Key Criteria</p>
                                    <ul className="space-y-2">
                                        <li className="flex items-center gap-2 text-sm text-slate-600">
                                            <CheckCircle2 size={16} className="text-green-500" /> State: {selectedScheme.state || 'National'}
                                        </li>
                                        <li className="flex items-center gap-2 text-sm text-slate-600">
                                            <CheckCircle2 size={16} className="text-green-500" /> Type: {selectedScheme.scheme_type}
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default GovtSchemes;
