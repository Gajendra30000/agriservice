import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../redux/slices/authSlice';
import { User, Mail, MapPin, Phone, Calendar, Edit2, Save, X } from 'lucide-react';

const Profile = () => {
    const { user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        username: user?.username || '',
        email: user?.email || '',
        phone: user?.phone || '',
        location: user?.location || '',
    });

    const handleSave = () => {
        // TODO: Implement profile update API call
        console.log('Saving profile:', formData);
        setIsEditing(false);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-12">
            {/* Close Button */}
            <div className="flex justify-end">
                <button
                    onClick={() => navigate(-1)}
                    className="p-3 bg-white hover:bg-slate-100 rounded-xl border border-slate-200 transition-all active:scale-95"
                >
                    <X size={24} className="text-slate-600" />
                </button>
            </div>

            {/* Header */}
            <div className="bg-linear-to-r from-green-600 to-emerald-600 rounded-3xl p-8 text-white shadow-xl">
                <div className="flex items-center gap-6">
                    <div className="w-24 h-24 bg-white/20 rounded-2xl flex items-center justify-center text-4xl font-black backdrop-blur-sm">
                        {user?.username?.[0]?.toUpperCase() || 'U'}
                    </div>
                    <div>
                        <h1 className="text-3xl font-black mb-2">{user?.username}</h1>
                        <p className="text-green-100 font-medium flex items-center gap-2">
                            <Mail size={16} /> {user?.email}
                        </p>
                        <span className="inline-block mt-2 px-4 py-1 bg-white/20 rounded-full text-xs font-bold uppercase tracking-widest">
                            {user?.role}
                        </span>
                    </div>
                </div>
            </div>

            {/* Profile Information */}
            <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-black text-slate-800">Profile Information</h2>
                    {!isEditing ? (
                        <button
                            onClick={() => setIsEditing(true)}
                            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-xl font-bold flex items-center gap-2 transition-all active:scale-95"
                        >
                            <Edit2 size={18} /> Edit Profile
                        </button>
                    ) : (
                        <div className="flex gap-2">
                            <button
                                onClick={handleSave}
                                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-xl font-bold flex items-center gap-2 transition-all active:scale-95"
                            >
                                <Save size={18} /> Save
                            </button>
                            <button
                                onClick={() => setIsEditing(false)}
                                className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-6 py-2 rounded-xl font-bold flex items-center gap-2 transition-all active:scale-95"
                            >
                                <X size={18} /> Cancel
                            </button>
                        </div>
                    )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-600 uppercase tracking-widest flex items-center gap-2">
                            <User size={14} className="text-green-600" /> Username
                        </label>
                        {isEditing ? (
                            <input
                                type="text"
                                value={formData.username}
                                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                className="w-full p-4 bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-green-500 outline-none font-medium"
                            />
                        ) : (
                            <p className="p-4 bg-slate-50 rounded-xl font-bold text-slate-800">{user?.username}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-600 uppercase tracking-widest flex items-center gap-2">
                            <Mail size={14} className="text-blue-600" /> Email
                        </label>
                        <p className="p-4 bg-slate-50 rounded-xl font-medium text-slate-600">{user?.email}</p>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-600 uppercase tracking-widest flex items-center gap-2">
                            <Phone size={14} className="text-purple-600" /> Phone
                        </label>
                        {isEditing ? (
                            <input
                                type="tel"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                className="w-full p-4 bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-green-500 outline-none font-medium"
                                placeholder="Enter phone number"
                            />
                        ) : (
                            <p className="p-4 bg-slate-50 rounded-xl font-medium text-slate-600">{formData.phone || 'Not provided'}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-600 uppercase tracking-widest flex items-center gap-2">
                            <MapPin size={14} className="text-red-600" /> Location
                        </label>
                        {isEditing ? (
                            <input
                                type="text"
                                value={formData.location}
                                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                className="w-full p-4 bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-green-500 outline-none font-medium"
                                placeholder="Enter location"
                            />
                        ) : (
                            <p className="p-4 bg-slate-50 rounded-xl font-medium text-slate-600">{formData.location || 'Not provided'}</p>
                        )}
                    </div>
                </div>
            </div>

            {/* Account Details */}
            <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm">
                <h2 className="text-2xl font-black text-slate-800 mb-6">Account Details</h2>
                <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                        <div className="flex items-center gap-3">
                            <Calendar size={20} className="text-slate-400" />
                            <div>
                                <p className="text-xs font-bold text-slate-400 uppercase">Member Since</p>
                                <p className="font-bold text-slate-800">January 2026</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                        <div className="flex items-center gap-3">
                            <User size={20} className="text-slate-400" />
                            <div>
                                <p className="text-xs font-bold text-slate-400 uppercase">Account Type</p>
                                <p className="font-bold text-slate-800 capitalize">{user?.role}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
