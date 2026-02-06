import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Package, Search, Calendar, User, ShoppingCart, CheckCircle2, Clock, AlertCircle } from 'lucide-react';

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('http://localhost:5000/api/admin/orders', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setOrders(res.data);
        } catch (err) {
            console.error("Error fetching admin orders:", err);
        } finally {
            setLoading(false);
        }
    };

    const filteredOrders = orders.filter(o =>
        o.cropName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        o.razorpayOrderId?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-8 animate-fade-in">
            <div>
                <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-2">
                    <Package className="text-indigo-600" /> Marketplace Orders
                </h1>
                <p className="text-slate-500">View and manage all transactions across the platform.</p>
            </div>

            <div className="relative max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input
                    type="text"
                    placeholder="Search orders or ID..."
                    className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-wider">
                                <th className="px-6 py-4">Order Details</th>
                                <th className="px-6 py-4">Transaction ID</th>
                                <th className="px-6 py-4">Amount</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {loading ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-20 text-center text-slate-400">
                                        <div className="flex justify-center mb-2"><Clock className="animate-spin" /></div>
                                        Fetching system orders...
                                    </td>
                                </tr>
                            ) : filteredOrders.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-20 text-center text-slate-400">
                                        No orders found in the system.
                                    </td>
                                </tr>
                            ) : (
                                filteredOrders.map((order) => (
                                    <tr key={order._id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center font-bold">
                                                    {order.cropName[0]}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-slate-800">{order.cropName}</p>
                                                    <p className="text-[10px] text-slate-400 flex items-center gap-1">
                                                        <User size={10} /> Buyer ID: {order.buyerId.slice(-6)}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-xs font-mono text-slate-500">
                                            {order.razorpayOrderId}
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="font-bold text-slate-800">₹{order.amount}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold uppercase ${order.status === 'paid'
                                                    ? 'bg-green-100 text-green-700'
                                                    : (order.status === 'pending' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700')
                                                }`}>
                                                {order.status === 'paid' ? <CheckCircle2 size={12} /> : <Clock size={12} />}
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-xs text-slate-500">
                                            {new Date(order.createdAt).toLocaleDateString()}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminOrders;
