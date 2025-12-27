import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [adminData, setAdminData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is admin
    const isAdmin = localStorage.getItem("isAdmin");
    const token = localStorage.getItem("token");

    console.log("Admin Check - isAdmin:", isAdmin, "token:", !!token);

    if (!token || isAdmin !== "true") {
      // Not an admin, redirect to login
      navigate("/");
      return;
    }

    // Set admin data
    setAdminData({
      username: "admin@kongu",
      role: "Administrator",
      loginTime: new Date().toLocaleString()
    });
    setLoading(false);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("isAdmin");
    localStorage.removeItem("userData");
    navigate("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#070b18] text-white">
        <div className="text-2xl font-bold">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#070b18] to-[#0f172a] text-white">
      {/* Header */}
      <div className="bg-white/5 border-b border-white/10 p-6 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-[#facc15]">Admin Dashboard</h1>
            <p className="text-white/60 mt-2">Manage and monitor your platform</p>
          </div>
          <button
            onClick={handleLogout}
            className="px-6 py-2 bg-red-500 hover:bg-red-600 rounded-lg font-semibold transition"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-6">
        {/* Admin Info Card */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-8 mb-8 backdrop-blur-md">
          <div className="grid grid-cols-3 gap-6">
            <div>
              <p className="text-white/60 text-sm mb-2">Admin Username</p>
              <p className="text-2xl font-bold text-[#facc15]">{adminData?.username}</p>
            </div>
            <div>
              <p className="text-white/60 text-sm mb-2">Role</p>
              <p className="text-2xl font-bold text-green-400">{adminData?.role}</p>
            </div>
            <div>
              <p className="text-white/60 text-sm mb-2">Login Time</p>
              <p className="text-lg font-semibold text-white/80">{adminData?.loginTime}</p>
            </div>
          </div>
        </div>

        {/* Dashboard Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Users Management */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-md hover:bg-white/10 transition cursor-pointer"
            onClick={() => navigate("/admin-users-management")}>
            <div className="text-4xl mb-4">👥</div>
            <h3 className="text-xl font-bold mb-2">Users Management</h3>
            <p className="text-white/60 text-sm">Manage and monitor user accounts</p>
            <button className="mt-4 px-4 py-2 bg-[#facc15] text-[#0f172a] rounded-lg font-semibold hover:bg-[#eab308] transition">
              Manage
            </button>
          </div>

          {/* Posts Moderation */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-md hover:bg-white/10 transition cursor-pointer">
            <div className="text-4xl mb-4">📝</div>
            <h3 className="text-xl font-bold mb-2">Posts Moderation</h3>
            <p className="text-white/60 text-sm">Review and moderate community posts</p>
            <button className="mt-4 px-4 py-2 bg-[#facc15] text-[#0f172a] rounded-lg font-semibold hover:bg-[#eab308] transition">
              Review
            </button>
          </div>

          {/* Reports & Analytics */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-md hover:bg-white/10 transition cursor-pointer">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-bold mb-2">Reports & Analytics</h3>
            <p className="text-white/60 text-sm">View platform statistics and reports</p>
            <button className="mt-4 px-4 py-2 bg-[#facc15] text-[#0f172a] rounded-lg font-semibold hover:bg-[#eab308] transition">
              View
            </button>
          </div>

          {/* System Settings */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-md hover:bg-white/10 transition cursor-pointer">
            <div className="text-4xl mb-4">⚙️</div>
            <h3 className="text-xl font-bold mb-2">System Settings</h3>
            <p className="text-white/60 text-sm">Configure platform settings</p>
            <button className="mt-4 px-4 py-2 bg-[#facc15] text-[#0f172a] rounded-lg font-semibold hover:bg-[#eab308] transition">
              Configure
            </button>
          </div>

          {/* User Complaints */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-md hover:bg-white/10 transition cursor-pointer">
            <div className="text-4xl mb-4">⚠️</div>
            <h3 className="text-xl font-bold mb-2">User Complaints</h3>
            <p className="text-white/60 text-sm">Handle and resolve user complaints</p>
            <button className="mt-4 px-4 py-2 bg-[#facc15] text-[#0f172a] rounded-lg font-semibold hover:bg-[#eab308] transition">
              View
            </button>
          </div>

          {/* Activity Logs */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-md hover:bg-white/10 transition cursor-pointer">
            <div className="text-4xl mb-4">📋</div>
            <h3 className="text-xl font-bold mb-2">Activity Logs</h3>
            <p className="text-white/60 text-sm">View system activity logs</p>
            <button className="mt-4 px-4 py-2 bg-[#facc15] text-[#0f172a] rounded-lg font-semibold hover:bg-[#eab308] transition">
              View Logs
            </button>
          </div>
        </div>


      </div>
    </div>
  );
}
