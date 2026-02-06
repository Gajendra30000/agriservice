import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/slices/authSlice';
import {
    Leaf,
    Menu,
    X,
    User,
    LogOut,
    LayoutDashboard,
    Cloud,
    TrendingUp,
    FileText,
    MessageCircle,
    Activity,
    ShoppingBag,
    Users,
    Package
} from 'lucide-react';

const Navbar = () => {
    const { user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        window.location.href = '/';
    };

    const navLinks = [
        { name: 'Weather', path: '/farmer/weather', icon: Cloud },
        { name: 'Schemes', path: '/farmer/schemes', icon: FileText },
        { name: 'Diagnosis', path: '/farmer/diagnosis', icon: Activity },
        { name: 'Marketplace', path: '/marketplace', icon: ShoppingBag },
        { name: 'Community Hub', path: '/community', icon: Users },
        { name: 'AI Bot', path: '/farmer/chat', icon: MessageCircle },
    ];

    const adminLinks = [
        { name: 'Stats', path: '/admin-dashboard', icon: LayoutDashboard },
        { name: 'Orders', path: '/admin-orders', icon: Package },
        { name: 'Marketplace', path: '/marketplace', icon: ShoppingBag },
        { name: 'Community', path: '/community', icon: Users },
    ];

    const links = user?.role === 'admin' ? adminLinks : navLinks;

    const isActive = (path) => location.pathname === path;

    if (!user) return null;

    return (
        <nav className="bg-linear-to-r from-slate-900 via-slate-800 to-slate-900 backdrop-blur-xl border-b border-green-500/20 shadow-2xl shadow-black/20 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-18 py-2">
                    {/* Logo Section */}
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center gap-2.5 group">
                            <div className="relative w-11 h-11 bg-linear-to-br from-green-400 via-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-xl shadow-green-500/50 group-hover:shadow-2xl group-hover:shadow-green-400/60 group-hover:scale-110 transition-all duration-500">
                                <Leaf className="w-6 h-6 text-white drop-shadow-md" strokeWidth={2.5} />
                                <div className="absolute inset-0 bg-white/20 rounded-2xl group-hover:bg-white/30 transition-colors duration-500" />
                            </div>
                            <div className="relative">
                                <span className="text-2xl font-black bg-linear-to-r from-white via-green-100 to-white bg-clip-text text-transparent tracking-tight group-hover:from-green-400 group-hover:via-emerald-400 group-hover:to-teal-400 transition-all duration-500">
                                    Agri<span className="bg-linear-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">Connect</span>
                                </span>
                            </div>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden xl:flex items-center space-x-2">
                        {links.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl text-sm font-bold transition-all duration-300 group relative overflow-hidden ${isActive(link.path)
                                    ? 'bg-linear-to-r from-green-500 via-emerald-500 to-teal-500 text-white shadow-xl shadow-green-500/50'
                                    : 'text-slate-300 hover:bg-white/10 hover:text-white hover:shadow-lg hover:shadow-green-500/20'
                                    }`}
                            >
                                {isActive(link.path) && (
                                    <div className="absolute inset-0 bg-white/20 animate-pulse" />
                                )}
                                <link.icon size={19} className={`${isActive(link.path) ? 'text-white drop-shadow-md' : 'group-hover:scale-110 text-green-400'} transition-transform duration-300`} strokeWidth={2.5} />
                                <span className="relative z-10">{link.name}</span>
                            </Link>
                        ))}
                    </div>

                    {/* Profile & Mobile Menu Section */}
                    <div className="flex items-center gap-4">
                        {/* Profile Dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => setIsProfileOpen(!isProfileOpen)}
                                className="flex items-center gap-3 p-2 rounded-2xl border-2 border-green-500/30 hover:border-green-400/50 bg-white/5 hover:bg-white/10 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/30"
                            >
                                <div className="w-10 h-10 bg-linear-to-br from-green-400 via-emerald-500 to-teal-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-green-500/40 font-black text-lg ring-2 ring-slate-700">
                                    {user.username?.[0]?.toUpperCase() || 'U'}
                                </div>
                                <div className="hidden lg:block text-left">
                                    <p className="text-xs font-black text-white leading-none">{user.username}</p>
                                    <p className="text-[10px] text-green-400 uppercase tracking-widest font-bold">{user.role}</p>
                                </div>
                            </button>

                            {isProfileOpen && (
                                <div className="absolute right-0 mt-4 w-64 bg-slate-800/95 backdrop-blur-xl rounded-3xl shadow-2xl border-2 border-green-500/30 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-300">
                                    <div className="px-6 py-5 border-b border-green-500/20 bg-linear-to-r from-green-500/10 to-emerald-500/10 rounded-t-3xl">
                                        <div className="flex items-center gap-3">
                                            <div className="w-12 h-12 bg-linear-to-br from-green-400 via-emerald-500 to-teal-500 rounded-xl flex items-center justify-center text-white shadow-lg font-black text-xl ring-2 ring-slate-700">
                                                {user.username?.[0]?.toUpperCase() || 'U'}
                                            </div>
                                            <div>
                                                <p className="text-sm font-black text-white">{user.username}</p>
                                                <p className="text-xs text-slate-400">{user.email}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => {
                                            navigate('/profile');
                                            setIsProfileOpen(false);
                                        }}
                                        className="w-full text-left px-6 py-4 text-sm font-bold text-slate-200 hover:bg-green-500/20 hover:text-green-400 flex items-center gap-3 transition-all group"
                                    >
                                        <div className="w-9 h-9 bg-green-500/20 group-hover:bg-green-500/30 rounded-xl flex items-center justify-center transition-colors">
                                            <User size={18} className="text-green-400" strokeWidth={2.5} />
                                        </div>
                                        <span>Profile Settings</span>
                                    </button>
                                    <button
                                        onClick={() => {
                                            localStorage.removeItem('user');
                                            localStorage.removeItem('token');
                                            window.location.href = '/';
                                        }}
                                        className="w-full text-left px-6 py-4 text-sm font-bold text-red-400 hover:bg-red-500/20 flex items-center gap-3 transition-all border-t-2 border-slate-700/50 group"
                                    >
                                        <div className="w-9 h-9 bg-red-500/20 group-hover:bg-red-500/30 rounded-xl flex items-center justify-center transition-colors">
                                            <LogOut size={18} className="text-red-400" strokeWidth={2.5} />
                                        </div>
                                        <span>Logout</span>
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="xl:hidden p-3 rounded-2xl bg-white/10 text-white hover:bg-white/20 transition-all shadow-lg hover:shadow-xl hover:shadow-green-500/30 border-2 border-green-500/30 hover:border-green-400/50"
                        >
                            {isMenuOpen ? <X size={22} strokeWidth={2.5} /> : <Menu size={22} strokeWidth={2.5} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation Sidebar */}
            {isMenuOpen && (
                <>
                    {/* Backdrop */}
                    <div 
                        className="xl:hidden fixed inset-0 bg-gradient-to-br from-black/60 via-green-900/40 to-emerald-900/40 backdrop-blur-md z-40 animate-in fade-in duration-300"
                        onClick={() => setIsMenuOpen(false)}
                    />
                    
                    {/* Sidebar */}
                    <div className="xl:hidden fixed top-0 right-0 h-full w-70 max-w-[90vw] bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 backdrop-blur-2xl shadow-2xl border-l-2 border-green-500/30 z-50 animate-in slide-in-from-right duration-300 overflow-y-auto">
                        {/* Sidebar Header */}
                        <div className="flex items-center justify-between p-4 border-b-2 border-green-500/20 sticky top-0 bg-slate-900/90 backdrop-blur-xl z-10 shadow-lg shadow-green-500/10">
                            <div className="flex items-center gap-2.5">
                                <div className="w-9 h-9 bg-linear-to-br from-green-400 via-emerald-500 to-teal-500 rounded-xl flex items-center justify-center shadow-xl shadow-green-500/50">
                                    <Leaf className="w-5 h-5 text-white" strokeWidth={2.5} />
                                </div>
                                <span className="text-lg font-black bg-linear-to-r from-white to-green-400 bg-clip-text text-transparent">Menu</span>
                            </div>
                            <button
                                onClick={() => setIsMenuOpen(false)}
                                className="p-2 rounded-xl hover:bg-red-500/20 transition-colors group"
                            >
                                <X size={20} className="text-slate-400 group-hover:text-red-400" strokeWidth={2.5} />
                            </button>
                        </div>

                        {/* User Info */}
                        <div className="px-4 py-5 border-b-2 border-green-500/20 bg-linear-to-r from-green-500/10 via-emerald-500/10 to-teal-500/10">
                            <div className="flex items-center gap-3 bg-white/5 backdrop-blur-sm p-3 rounded-2xl shadow-lg border border-green-500/20">
                                <div className="w-12 h-12 bg-linear-to-br from-green-400 via-emerald-500 to-teal-500 rounded-xl flex items-center justify-center text-white shadow-xl shadow-green-500/50 font-black text-lg ring-2 ring-slate-700">
                                    {user.username?.[0]?.toUpperCase() || 'U'}
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="text-sm font-black text-white truncate">{user.username}</p>
                                    <p className="text-xs text-green-400 uppercase tracking-wider font-bold">{user.role}</p>
                                </div>
                            </div>
                        </div>

                        {/* Navigation Links */}
                        <div className="p-4 space-y-2 pb-24">
                            {/* Profile Settings Link */}
                            <Link
                                to="/profile"
                                onClick={() => setIsMenuOpen(false)}
                                className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all group relative overflow-hidden ${isActive('/profile')
                                    ? 'bg-linear-to-r from-green-500 via-emerald-500 to-teal-500 text-white shadow-xl shadow-green-500/50'
                                    : 'text-slate-300 bg-white/5 hover:bg-white/10 hover:text-white hover:shadow-lg hover:shadow-green-500/20 border border-green-500/20'
                                    }`}
                            >
                                {isActive('/profile') && (
                                    <div className="absolute inset-0 bg-white/20 animate-pulse" />
                                )}
                                <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${isActive('/profile') ? 'bg-white/20' : 'bg-green-500/20 group-hover:bg-green-500/30'}`}>
                                    <User size={18} className={isActive('/profile') ? 'text-white' : 'text-green-400'} strokeWidth={2.5} />
                                </div>
                                <span className="relative z-10">Profile Settings</span>
                            </Link>
                            
                            {/* Regular Navigation Links */}
                            {links.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setIsMenuOpen(false)}
                                    className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all group relative overflow-hidden ${isActive(link.path)
                                        ? 'bg-linear-to-r from-green-500 via-emerald-500 to-teal-500 text-white shadow-xl shadow-green-500/50'
                                        : 'text-slate-300 bg-white/5 hover:bg-white/10 hover:text-white hover:shadow-lg hover:shadow-green-500/20 border border-green-500/20'
                                        }`}
                                >
                                    {isActive(link.path) && (
                                        <div className="absolute inset-0 bg-white/20 animate-pulse" />
                                    )}
                                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${isActive(link.path) ? 'bg-white/20' : 'bg-green-500/20 group-hover:bg-green-500/30'}`}>
                                        <link.icon size={18} className={isActive(link.path) ? 'text-white' : 'text-green-400'} strokeWidth={2.5} />
                                    </div>
                                    <span className="truncate relative z-10">{link.name}</span>
                                </Link>
                            ))}
                        </div>

                        {/* Logout Button */}
                        <div className="fixed bottom-0 left-0 right-0 p-4 border-t-2 border-green-500/20 bg-slate-900/95 backdrop-blur-xl shadow-2xl">
                            <button
                                onClick={() => {
                                    handleLogout();
                                    setIsMenuOpen(false);
                                }}
                                className="w-full flex items-center justify-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold text-white bg-linear-to-r from-red-500 via-red-600 to-rose-600 hover:from-red-600 hover:via-red-700 hover:to-rose-700 transition-all shadow-xl shadow-red-500/50 hover:shadow-2xl hover:shadow-red-500/60 group"
                            >
                                <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
                                    <LogOut size={18} className="text-white" strokeWidth={2.5} />
                                </div>
                                <span>Logout</span>
                            </button>
                        </div>
                    </div>
                </>
            )}
        </nav>
    );
};

export default Navbar;
