import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, BarChart3, Users, Cloud, MessageCircle, TrendingUp, Award, Zap, Shield, Smartphone, Globe, Sprout, Star, Search, ShoppingBag } from 'lucide-react';

const Landing = () => {
    const [activeTab, setActiveTab] = useState(0);

    const features = [
        { title: "Smart Naap-Tol", icon: Zap, desc: "Quick and accurate crop measurement tools.", color: "bg-green-100", iconColor: "text-green-600" },
        { title: "Disease Diagnosis", icon: Search, desc: "AI-powered detection of pests and crop diseases.", color: "bg-red-100", iconColor: "text-red-600" },
        { title: "Weather Insights", icon: Cloud, desc: "Real-time alerts for irrigation and harvest timing.", color: "bg-blue-100", iconColor: "text-blue-600" },
        { title: "Crop Marketplace", icon: ShoppingBag, desc: "Direct farmer-to-buyer sales with secure payments.", color: "bg-purple-100", iconColor: "text-purple-600" },
        { title: "Community Forum", icon: Users, desc: "Ask questions and share knowledge with experts.", color: "bg-orange-100", iconColor: "text-orange-600" },
        { title: "AgroBot Assistant", icon: MessageCircle, desc: "24/7 AI support for all your farming queries.", color: "bg-emerald-100", iconColor: "text-emerald-600" },
    ];

    const faqs = [
        { q: "Is AgroPulse really free?", a: "Most features are free! We offer premium AI analysis for advanced users." },
        { q: "Can I use it on my mobile?", a: "Yes, AgroPulse is fully responsive and works great on any smartphone." },
        { q: "How do I get expert advice?", a: "You can use the Agrobot AI anytime or join the Community Chat." },
        { q: "Is my data secure?", a: "Absolutely. We use industry-standard encryption to protect all your farm data." },
    ];

    return (
        <div className="min-h-screen bg-white overflow-hidden font-sans">
            {/* Animated Background */}
            <div className="fixed inset-0 -z-10 overflow-hidden">
                <div className="absolute top-0 left-0 w-96 h-96 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20" style={{ animationDelay: '2s' }}></div>
                <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20" style={{ animationDelay: '4s' }}></div>
            </div>

            {/* Navigation Bar */}
            <nav className="flex justify-between items-center px-8 py-6 bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-600 rounded-lg flex items-center justify-center">
                        <Leaf className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">AgriBot</span>
                </div>
                <div className="flex gap-4">
                    <Link to="/login" className="px-6 py-2 text-emerald-600 font-semibold hover:bg-green-50 rounded-lg transition">
                        Login
                    </Link>
                    <Link to="/register" className="px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-lg hover:shadow-lg hover:scale-105 transition transform">
                        Register Now
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="px-8 py-20 text-center max-w-6xl mx-auto">
                <div className="inline-block px-4 py-2 bg-green-100 rounded-full text-green-700 font-extrabold text-sm mb-6 animate-bounce">
                    🌱 The Future of Indian Agriculture is Here
                </div>
                <h1 className="text-6xl md:text-8xl font-black text-gray-900 mb-6 leading-tight tracking-tighter">
                    Agri<span className="bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">Bot</span>
                </h1>
                <p className="text-2xl font-bold bg-gradient-to-r from-slate-700 to-slate-500 bg-clip-text text-transparent mb-8">
                    Smart Help for Naap-Tol & Crop Management
                </p>
                <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed font-medium">
                    From real-time weight measurements (Naap-Tol) to AI-powered disease detection, we empower 50,000+ Indian farmers with cutting-edge technology.
                </p>
                <div className="flex gap-4 justify-center flex-wrap mb-16">
                    <Link to="/register" className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-lg hover:shadow-xl hover:scale-105 transition transform flex items-center gap-2 group">
                        Get Started Free <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
                    </Link>
                    <button className="px-8 py-4 border-2 border-emerald-600 text-emerald-600 font-bold rounded-lg hover:bg-green-50 transition">
                        Watch Demo
                    </button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-12">
                    <div className="hover:scale-110 transition transform">
                        <div className="text-5xl font-bold bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">50K+</div>
                        <p className="text-gray-600 mt-2 font-semibold">Active Farmers</p>
                    </div>
                    <div className="hover:scale-110 transition transform">
                        <div className="text-5xl font-bold bg-gradient-to-r from-blue-500 to-cyan-600 bg-clip-text text-transparent">10M+</div>
                        <p className="text-gray-600 mt-2 font-semibold">Crops Tracked</p>
                    </div>
                    <div className="hover:scale-110 transition transform">
                        <div className="text-5xl font-bold bg-gradient-to-r from-purple-500 to-pink-600 bg-clip-text text-transparent">98%</div>
                        <p className="text-gray-600 mt-2 font-semibold">Satisfaction</p>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="px-8 py-20 bg-gradient-to-b from-gray-50 to-white">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl font-bold text-gray-900 mb-4">Powerful Features</h2>
                        <p className="text-xl text-gray-600">Everything you need to succeed in modern agriculture</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((feature, idx) => {
                            const Icon = feature.icon;
                            return (
                                <div key={idx} className={`${feature.color} p-8 rounded-2xl hover:shadow-xl transition transform hover:scale-105 border-2 border-white`}>
                                    <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-4">
                                        <Icon className={`w-7 h-7 ${feature.iconColor}`} />
                                    </div>
                                    <h3 className="text-xl font-bold mb-2 text-gray-900">{feature.title}</h3>
                                    <p className="text-gray-700">{feature.desc}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section className="px-8 py-20 bg-gradient-to-r from-emerald-500 via-green-500 to-cyan-500">
                <div className="max-w-6xl mx-auto text-white">
                    <h2 className="text-5xl font-bold text-center mb-16">Why 50K+ Farmers Trust AgriBot</h2>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 hover:bg-white/20 transition">
                            <Zap className="w-10 h-10 mb-4 text-yellow-300" />
                            <h3 className="text-2xl font-bold mb-3">Increase Yield by 35%</h3>
                            <p className="text-white/90">Data-driven insights to optimize your farming practices.</p>
                        </div>

                        <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 hover:bg-white/20 transition">
                            <TrendingUp className="w-10 h-10 mb-4 text-green-300" />
                            <h3 className="text-2xl font-bold mb-3">Save 25% on Costs</h3>
                            <p className="text-white/90">Smart resource management saves you significant money.</p>
                        </div>

                        <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 hover:bg-white/20 transition">
                            <Shield className="w-10 h-10 mb-4 text-blue-300" />
                            <h3 className="text-2xl font-bold mb-3">Secure & Reliable</h3>
                            <p className="text-white/90">99.9% uptime with state-to-the-art encrypted data storage.</p>
                        </div>

                        <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 hover:bg-white/20 transition">
                            <Smartphone className="w-10 h-10 mb-4 text-purple-300" />
                            <h3 className="text-2xl font-bold mb-3">Mobile Friendly</h3>
                            <p className="text-white/90">Use on any device, anywhere, anytime in your fields.</p>
                        </div>

                        <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 hover:bg-white/20 transition">
                            <Globe className="w-10 h-10 mb-4 text-red-300" />
                            <h3 className="text-2xl font-bold mb-3">Local Support</h3>
                            <p className="text-white/90">Expert regional guidance tailored to your specific climate.</p>
                        </div>

                        <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 hover:bg-white/20 transition">
                            <Award className="w-10 h-10 mb-4 text-orange-300" />
                            <h3 className="text-2xl font-bold mb-3">Award Winning</h3>
                            <p className="text-white/90">Recognized by leading agriculture and tech organizations.</p>
                        </div>
                    </div>
                </div>
            </section>



            {/* FAQ Section */}
            <section className="px-8 py-20 bg-gradient-to-b from-purple-50 to-pink-50">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-5xl font-bold text-center mb-16 text-gray-900">FAQ</h2>

                    <div className="space-y-4">
                        {faqs.map((faq, idx) => (
                            <div key={idx} className="bg-white rounded-xl border-2 border-purple-200 overflow-hidden hover:shadow-lg transition">
                                <button
                                    onClick={() => setActiveTab(activeTab === idx ? -1 : idx)}
                                    className="w-full p-6 text-left flex justify-between items-center hover:bg-purple-50 transition"
                                >
                                    <h3 className="text-lg font-bold text-gray-900">{faq.q}</h3>
                                    <span className={`text-purple-600 font-bold transition transform ${activeTab === idx ? 'rotate-180' : ''}`}>
                                        ▼
                                    </span>
                                </button>
                                {activeTab === idx && (
                                    <div className="px-6 pb-6 border-t border-purple-200 text-gray-700">
                                        {faq.a}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white px-8 py-16">
                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-4 gap-8 mb-12">
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <Leaf className="w-6 h-6 text-green-400" />
                                <span className="text-xl font-bold">AgriBot</span>
                            </div>
                            <p className="text-gray-400">Smart farming for a better tomorrow.</p>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4 text-green-400">Features</h4>
                            <ul className="text-gray-400 space-y-2">
                                <li>Crop Tracking</li>
                                <li>Market Prices</li>
                                <li>Weather Alerts</li>
                                <li>Marketplace</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4 text-green-400">Company</h4>
                            <ul className="text-gray-400 space-y-2">
                                <li>About Us</li>
                                <li>Contact</li>
                                <li>Privacy Policy</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4 text-green-400">Connect</h4>
                            <ul className="text-gray-400 space-y-2">
                                <li>Facebook</li>
                                <li>Twitter</li>
                                <li>Instagram</li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
                        <p>&copy; 2026 AgriBot - Farmer's Smart Help. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Landing;
