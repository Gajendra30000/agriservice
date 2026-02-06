// frontend/src/pages/admin/Analytics.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Users, ShieldCheck, Activity } from "lucide-react";

const Analytics = () => {
  const [stats, setStats] = useState({
    totalFarmers: 0,
    totalAdmins: 0,
    systemHealth: "—",
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/admin/stats", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStats(res.data);
    } catch (err) {
      console.error("Stats fetch error:", err);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <h1 className="text-3xl font-bold text-slate-800">
        📈 System Analytics
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
              <Users size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-700">Farmers</h3>
          </div>
          <p className="text-3xl font-bold text-slate-800">{stats.totalFarmers}</p>
          <p className="text-sm text-slate-400 mt-2">Active agricultural users</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-indigo-100 text-indigo-600 rounded-lg">
              <ShieldCheck size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-700">Administrators</h3>
          </div>
          <p className="text-3xl font-bold text-slate-800">{stats.totalAdmins}</p>
          <p className="text-sm text-slate-400 mt-2">System management staff</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-green-100 text-green-600 rounded-lg">
              <Activity size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-700">System Status</h3>
          </div>
          <p className="text-3xl font-bold text-green-600">{stats.systemHealth}</p>
          <p className="text-sm text-slate-400 mt-2">Overall platform health</p>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
