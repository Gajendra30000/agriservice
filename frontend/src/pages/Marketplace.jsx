import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
    ShoppingBag,
    Plus,
    MapPin,
    Tag,
    Package,
    CreditCard,
    CheckCircle2,
    Info,
    Loader2,
    X,
    Search,
    TrendingUp,
    BarChart3,
    Sparkles,
    Image as ImageIcon,
    Trash2,
    User
} from 'lucide-react';

const Marketplace = () => {
    const { user } = useSelector((state) => state.auth);
    const [crops, setCrops] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showSellModal, setShowSellModal] = useState(false);
    const [sellFormData, setSellFormData] = useState({
        cropName: '',
        quantity: '',
        unit: 'kg',
        pricePerUnit: '',
        description: '',
        location: ''
    });
    const [selectedImages, setSelectedImages] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        fetchCrops();
    }, []);

    const fetchCrops = async () => {
        try {
            setLoading(true);
            const res = await axios.get('http://localhost:5000/api/marketplace/crops');
            setCrops(res.data);
        } catch (err) {
            console.error("Error fetching crops:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleSellSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            if (!token) {
                toast.error('Please login to list crops');
                return;
            }

            const formData = new FormData();
            formData.append('cropName', sellFormData.cropName);
            formData.append('quantity', sellFormData.quantity);
            formData.append('unit', sellFormData.unit);
            formData.append('pricePerUnit', sellFormData.pricePerUnit);
            formData.append('description', sellFormData.description);
            formData.append('location', sellFormData.location);

            selectedImages.forEach(image => {
                formData.append('images', image);
            });

            await axios.post('http://localhost:5000/api/marketplace/list', formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            });
            setShowSellModal(false);
            toast.success('Crop listed successfully!');
            fetchCrops();
            setSellFormData({ cropName: '', quantity: '', unit: 'kg', pricePerUnit: '', description: '', location: '' });
            setSelectedImages([]);
        } catch (err) {
            console.error('Sell error:', err.response?.data);
            toast.error(err.response?.data?.msg || "Error listing crop. Please try logging in again.");
        }
    };

    const handleBuy = async (crop) => {
        try {
            // Check if Razorpay is loaded
            if (!window.Razorpay) {
                toast.error("Payment system not loaded. Please refresh the page.");
                return;
            }

            const token = localStorage.getItem('token');
            if (!token) {
                toast.error("Please login to make a purchase");
                return;
            }

            // Create Order on Backend
            const { data: orderData } = await axios.post('http://localhost:5000/api/marketplace/create-order', {
                cropId: crop._id,
                quantity: 1 // Defaulting to 1 for demo
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            const options = {
                key: orderData.key,
                amount: orderData.amount,
                currency: "INR",
                name: "AgroPulse Marketplace",
                description: `Buying ${crop.cropName}`,
                order_id: orderData.orderId,
                handler: async (response) => {
                    try {
                        const verifyRes = await axios.post('http://localhost:5000/api/marketplace/verify-payment', response, {
                            headers: { Authorization: `Bearer ${token}` }
                        });
                        toast.success("Payment Successful! Your order is placed.");
                        fetchCrops();
                    } catch (err) {
                        toast.error("Payment verification failed!");
                    }
                },
                prefill: {
                    name: user?.username || 'Guest',
                    email: user?.email || '',
                },
                theme: { color: "#16a34a" }
            };

            const rzp = new window.Razorpay(options);
            rzp.open();

        } catch (err) {
            console.error('Payment error:', err);
            toast.error(err.response?.data?.msg || "Error initiating payment. Please check Razorpay configuration.");
        }
    };

    const handleDeleteCrop = async (cropId) => {
        if (!window.confirm('Are you sure you want to delete this listing? This action cannot be undone.')) {
            return;
        }

        try {
            const token = localStorage.getItem('token');
            await axios.delete(`http://localhost:5000/api/marketplace/crops/${cropId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            toast.success('Crop listing deleted successfully!');
            fetchCrops();
        } catch (err) {
            console.error('Delete error:', err);
            toast.error(err.response?.data?.msg || 'Failed to delete crop listing');
        }
    };

    const filteredCrops = crops.filter(c =>
        c.cropName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.location?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-6 md:space-y-8 animate-fade-in pb-12 px-4 md:px-0">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-slate-800 flex items-center gap-2">
                        <ShoppingBag className="text-green-600" size={28} /> Farmers Marketplace
                    </h1>
                    <p className="text-sm md:text-base text-slate-500">Direct trade between farmers and buyers with secure payments.</p>
                </div>
                {user?.role === 'farmer' && (
                    <button
                        onClick={() => setShowSellModal(true)}
                        className="bg-green-600 hover:bg-green-700 text-white px-4 md:px-6 py-2 md:py-3 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-green-500/20 transition-all active:scale-95 w-full md:w-auto text-sm md:text-base"
                    >
                        <Plus size={18} /> Sell Your Crop
                    </button>
                )}
            </div>

            {/* Search Bar */}
            <div className="relative max-w-xl">
                <Search className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                    type="text"
                    placeholder="Search crops or location..."
                    className="w-full pl-10 md:pl-12 pr-4 py-2 md:py-3 text-sm md:text-base bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-green-500 outline-none transition-all"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            {/* Market Prices Navigation Button */}
            <div className="flex justify-center">
                <Link
                    to="/farmer/market"
                    className="bg-linear-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white px-4 md:px-8 py-3 md:py-4 rounded-2xl font-bold flex items-center justify-center gap-2 md:gap-3 shadow-xl shadow-indigo-500/30 transition-all active:scale-95 w-full md:w-auto text-sm md:text-base"
                >
                    <TrendingUp size={20} />
                    <span className="hidden sm:inline">View Market Trends & Prices</span>
                    <span className="sm:hidden">Market Trends</span>
                </Link>
            </div>

            {/* List Section */}
            {loading ? (
                <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                    <Loader2 className="animate-spin mb-4" size={40} />
                    <p className="font-medium">Loading marketplace listings...</p>
                </div>
            ) : filteredCrops.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200">
                    <ShoppingBag size={64} className="mx-auto text-slate-200 mb-4" />
                    <p className="text-slate-500 font-medium">No crops found matching your search.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredCrops.map((crop) => (
                        <div key={crop._id} className="bg-gradient-to-br from-white to-slate-50 rounded-3xl border-2 border-slate-200 overflow-hidden hover:shadow-2xl hover:border-green-400 transition-all duration-300 group relative shadow-lg">
                            {/* Decorative gradient border on hover */}
                            <div className="absolute inset-0 bg-gradient-to-br from-green-400/0 via-green-400/0 to-green-400/0 group-hover:from-green-400/10 group-hover:via-transparent group-hover:to-blue-400/10 transition-all duration-300 pointer-events-none rounded-3xl"></div>

                            {/* Crop Images */}
                            {crop.images && crop.images.length > 0 ? (
                                <div className="relative h-48 overflow-hidden">
                                    <img
                                        src={crop.images[0]}
                                        alt={crop.cropName}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    {/* Image overlay gradient */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                                </div>
                            ) : (
                                <div className="relative h-48 bg-gradient-to-br from-green-100 via-emerald-100 to-green-200 flex items-center justify-center">
                                    <Package size={64} className="text-green-400 drop-shadow-lg" />
                                </div>
                            )}

                            <div className="p-6 space-y-4 relative z-10">
                                <div>
                                    <h3 className="text-lg font-bold text-slate-800 mb-1 group-hover:text-green-600 transition-colors uppercase tracking-tight drop-shadow-sm">{crop.cropName}</h3>
                                    <p className="text-xs text-slate-500 flex items-center gap-1 font-medium">
                                        <MapPin size={12} className="text-green-600" /> {crop.location || 'Unknown Location'}
                                    </p>
                                </div>

                                <div className="grid grid-cols-2 gap-3 py-3 border-y border-slate-200">
                                    <div className="space-y-1 bg-slate-50 p-3 rounded-xl">
                                        <p className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Quantity</p>
                                        <p className="font-bold text-slate-800 text-sm">{crop.quantity} {crop.unit}</p>
                                    </div>
                                    <div className="space-y-1 bg-green-50 p-3 rounded-xl border border-green-200">
                                        <p className="text-[9px] font-bold text-green-700 uppercase tracking-wider">Price/Unit</p>
                                        <p className="font-bold text-green-700 text-sm">₹{crop.pricePerUnit}</p>
                                    </div>
                                </div>

                                <div className="space-y-1 bg-slate-50 p-3 rounded-xl border border-slate-200">
                                    <p className="text-[10px] font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1">
                                        <Info size={10} /> Description
                                    </p>
                                    <p className="text-xs text-slate-600 leading-relaxed break-words">"{crop.description || 'No description provided.'}"</p>
                                </div>

                                <div className="pt-3 flex items-center justify-between gap-3">
                                    <div className="flex items-center gap-2 min-w-0 flex-1 bg-white p-2 rounded-xl border border-slate-200">
                                        <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center shrink-0 shadow-md">
                                            <User size={14} className="text-white" />
                                        </div>
                                        <span className="text-[11px] font-bold text-slate-700 truncate">{crop.farmerName}</span>
                                    </div>
                                    {crop.farmerId === user?._id ? (
                                        <button
                                            onClick={() => handleDeleteCrop(crop._id)}
                                            className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all active:scale-95 shrink-0 shadow-lg shadow-red-500/30"
                                        >
                                            <Trash2 size={14} /> Delete
                                        </button>
                                    ) : (
                                        <button
                                            onClick={() => handleBuy(crop)}
                                            className="bg-gradient-to-r from-slate-900 to-slate-800 hover:from-green-600 hover:to-green-700 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all active:scale-95 shrink-0 shadow-lg shadow-slate-900/30 hover:shadow-green-500/30"
                                        >
                                            <CreditCard size={14} /> Buy
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Sell Modal */}
            {showSellModal && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-100 flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl animate-slide-up">
                        <div className="p-4 md:p-6 bg-green-600 text-white flex justify-between items-center sticky top-0">
                            <h2 className="text-lg md:text-xl font-bold flex items-center gap-2"><Plus /> List Your Crop</h2>
                            <button onClick={() => setShowSellModal(false)}><X /></button>
                        </div>
                        <form onSubmit={handleSellSubmit} className="p-4 md:p-8 space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs md:text-sm font-bold text-slate-600">Crop Name</label>
                                    <input required type="text" className="w-full mt-1 p-2 md:p-3 bg-slate-50 border rounded-xl text-sm" placeholder="e.g. Basmati Rice" value={sellFormData.cropName} onChange={e => setSellFormData({ ...sellFormData, cropName: e.target.value })} />
                                </div>
                                <div>
                                    <label className="text-xs md:text-sm font-bold text-slate-600">Location</label>
                                    <input required type="text" className="w-full mt-1 p-2 md:p-3 bg-slate-50 border rounded-xl text-sm" placeholder="e.g. Ludhiana" value={sellFormData.location} onChange={e => setSellFormData({ ...sellFormData, location: e.target.value })} />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs md:text-sm font-bold text-slate-600">Quantity</label>
                                    <div className="flex mt-1 gap-2">
                                        <input required type="number" className="w-1/2 p-2 md:p-3 bg-slate-50 border rounded-xl text-sm" placeholder="500" value={sellFormData.quantity} onChange={e => setSellFormData({ ...sellFormData, quantity: e.target.value })} />
                                        <select className="w-1/2 p-2 md:p-3 bg-slate-100 border rounded-xl text-sm" value={sellFormData.unit} onChange={e => setSellFormData({ ...sellFormData, unit: e.target.value })}>
                                            <option value="kg">kg</option>
                                            <option value="quintal">quintal</option>
                                            <option value="ton">ton</option>
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label className="text-xs md:text-sm font-bold text-slate-600">Price per unit (₹)</label>
                                    <input required type="number" className="w-full mt-1 p-2 md:p-3 bg-slate-50 border rounded-xl text-sm" placeholder="80" value={sellFormData.pricePerUnit} onChange={e => setSellFormData({ ...sellFormData, pricePerUnit: e.target.value })} />
                                </div>
                            </div>
                            <div>
                                <label className="text-xs md:text-sm font-bold text-slate-600">Detailed Description</label>
                                <textarea className="w-full mt-1 p-2 md:p-3 bg-slate-50 border rounded-xl h-20 md:h-24 text-sm" placeholder="Mention variety, quality..." value={sellFormData.description} onChange={e => setSellFormData({ ...sellFormData, description: e.target.value })}></textarea>
                            </div>

                            {/* Image Upload */}
                            <div>
                                <label className="text-xs md:text-sm font-bold text-slate-600 flex items-center gap-2">
                                    <ImageIcon size={16} className="text-purple-600" /> Crop Images (Optional, max 5)
                                </label>
                                <div className="border-2 border-dashed border-slate-200 rounded-xl p-4 mt-1 bg-slate-50 hover:border-green-400 transition-all">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        multiple
                                        onChange={(e) => {
                                            const files = Array.from(e.target.files).slice(0, 5);
                                            setSelectedImages(files);
                                        }}
                                        className="w-full text-sm text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-bold file:bg-green-100 file:text-green-700 hover:file:bg-green-200 cursor-pointer"
                                    />
                                    {selectedImages.length > 0 && (
                                        <div className="mt-3 grid grid-cols-5 gap-2">
                                            {selectedImages.map((file, idx) => (
                                                <div key={idx} className="relative group">
                                                    <img
                                                        src={URL.createObjectURL(file)}
                                                        alt={`Preview ${idx + 1}`}
                                                        className="w-full h-16 object-cover rounded-lg border-2 border-slate-200"
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => setSelectedImages(selectedImages.filter((_, i) => i !== idx))}
                                                        className="absolute -top-1 -right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                                    >
                                                        <Trash2 size={10} />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>

                            <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-2xl shadow-lg transition-all active:scale-95">
                                List Crop Now
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Marketplace;
