import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { analyzeCropImage, resetDiagnosis } from '../../redux/slices/diagnosisSlice';
import { Search, Upload, AlertCircle, CheckCircle2, FlaskConical, Beaker, Info } from 'lucide-react';

const CropDiagnosis = () => {
    const dispatch = useDispatch();
    const { result, loading, error } = useSelector((state) => state.diagnosis);
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setPreview(URL.createObjectURL(file));
            dispatch(resetDiagnosis());
        }
    };

    const handleUpload = () => {
        if (!image) return;
        const formData = new FormData();
        formData.append('image', image);
        dispatch(analyzeCropImage(formData));
    };

    return (
        <div className="p-6 space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-slate-800">Crop Diagnosis</h1>
                <p className="text-slate-500">Instant disease detection using AI Vision</p>
            </div>

            {error && (
                <div className="p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 flex items-center gap-2">
                    <Info size={16} /> {error}
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Upload Section - Fixed */}
                <div className="lg:sticky lg:top-6 lg:h-[calc(100vh-12rem)] flex flex-col">
                    <div className="bg-white rounded-2xl shadow-sm p-8 flex flex-col items-center justify-center border-dashed border-2 border-slate-200 hover:border-green-400 transition-all flex-1">
                    {preview ? (
                        <div className="relative w-full aspect-video rounded-xl overflow-hidden mb-6 group">
                            <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <label className="cursor-pointer bg-white text-slate-800 px-4 py-2 rounded-lg font-bold">
                                    Change Image
                                    <input type="file" className="hidden" onChange={handleImageChange} accept="image/*" />
                                </label>
                            </div>
                        </div>
                    ) : (
                        <label className="cursor-pointer flex flex-col items-center py-12">
                            <div className="p-4 bg-green-50 text-green-600 rounded-full mb-4">
                                <Upload size={32} />
                            </div>
                            <p className="font-bold text-slate-700">Click to upload crop image</p>
                            <p className="text-sm text-slate-400">PNG, JPG up to 10MB</p>
                            <input type="file" className="hidden" onChange={handleImageChange} accept="image/*" />
                        </label>
                    )}

                    <button
                        onClick={handleUpload}
                        disabled={!image || loading}
                        className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${!image || loading
                                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                : 'bg-green-600 text-white shadow-lg hover:bg-green-700 shadow-green-500/30'
                            }`}
                    >
                        {loading ? 'Analyzing...' : <><FlaskConical size={20} /> Start AI Diagnosis</>}
                    </button>
                </div>
                </div>

                {/* Results Section - Scrollable */}
                <div className="space-y-6 lg:max-h-[calc(100vh-12rem)] lg:overflow-y-auto lg:pr-2">
                    {!result ? (
                        <div className="bg-slate-50 rounded-2xl p-12 text-center border border-slate-100 flex flex-col items-center justify-center h-full">
                            <Beaker size={48} className="text-slate-300 mb-4" />
                            <p className="text-slate-500">Analysis results will appear here after upload.</p>
                        </div>
                    ) : (
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 space-y-6 animate-slide-up">
                            <div className="flex items-center gap-4 py-4 border-b">
                                <AlertCircle className="text-red-500" size={32} />
                                <div>
                                    <h3 className="text-2xl font-bold text-slate-800">{result.disease}</h3>
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${result.severity === 'Severe' ? 'bg-red-100 text-red-600' : 'bg-orange-100 text-orange-600'
                                        }`}>
                                        Severity: {result.severity}
                                    </span>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <h4 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                                        <CheckCircle2 size={16} className="text-green-500" /> Organic Treatment
                                    </h4>
                                    <p className="text-sm text-slate-600 leading-relaxed">{result.organic_treatment}</p>
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                                        <CheckCircle2 size={16} className="text-blue-500" /> Chemical Treatment
                                    </h4>
                                    <p className="text-sm text-slate-600 leading-relaxed">{result.chemical_treatment}</p>
                                </div>
                            </div>

                            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                                <h4 className="font-bold text-slate-800 mb-2">Symptoms Detected</h4>
                                <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
                                    {result.symptoms?.map((s, i) => <li key={i}>{s}</li>)}
                                </ul>
                            </div>

                            {result.prevention && (
                                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                                    <h4 className="font-bold text-slate-800 mb-2">Prevention Tips</h4>
                                    <p className="text-sm text-slate-600">{result.prevention}</p>
                                </div>
                            )}

                            {result.cure_steps && result.cure_steps.length > 0 && (
                                <div className="bg-green-50 p-4 rounded-xl border border-green-100">
                                    <h4 className="font-bold text-slate-800 mb-2">Treatment Steps</h4>
                                    <ol className="list-decimal list-inside text-sm text-slate-600 space-y-1">
                                        {result.cure_steps.map((step, i) => <li key={i}>{step}</li>)}
                                    </ol>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CropDiagnosis;
