import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function AdminDashboard() {
  const [complaints, setComplaints] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  const fetchComplaints = async () => {
    try {
      const response = await API.get("/complaints");
      setComplaints(response.data);
    } catch (error) {
      console.error("Failed to load complaints:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchComplaints();
}, []);
const stats = [
  {
    title: "Total Complaints",
    count: complaints.length,
    icon: "📋",
    color: "bg-blue-100",
  },
  {
    title: "Pending Complaints",
    count: complaints.filter((c) => c.status === "Pending").length,
    icon: "⏳",
    color: "bg-yellow-100",
  },
  {
    title: "In Progress",
    count: complaints.filter((c) => c.status === "Processing").length,
    icon: "🔄",
    color: "bg-purple-100",
  },
  {
    title: "Resolved",
    count: complaints.filter((c) => c.status === "Completed").length,
    icon: "✅",
    color: "bg-green-100",
  },
];
  return (
    <div className="min-h-screen bg-slate-100 flex">

      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white p-6 hidden md:block">
        <h1 className="text-2xl font-bold text-blue-400 mb-10">
          InfraCare
        </h1>

        <nav className="space-y-5">
          <Link to="/admin-dashboard" className="block text-blue-400">
            🏠 Dashboard
          </Link>
          <Link to="/admin-complaints" className="block hover:text-blue-400">
            📋 Complaints
          </Link>
          <Link to="/admin-users" className="block hover:text-blue-400">
            👥 Manage Users
          </Link>
          <Link to="/admin-reports" className="block hover:text-blue-400">
            📊 Reports
          </Link>
          <Link to="/login" className="block hover:text-red-400">
            🚪 Logout
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10">

        <header className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-bold text-slate-800">
              Admin Dashboard
            </h2>
            <p className="text-slate-500 mt-2">
              Manage public infrastructure complaints.
            </p>
          </div>

          <div className="bg-white rounded-lg px-4 py-2 shadow">
            👤 Administrator
          </div>
        </header>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
          {stats.map((item) => (
            <div key={item.title} className="bg-white p-6 rounded-xl shadow">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-slate-500">{item.title}</p>
                  <h3 className="text-3xl font-bold mt-3">
                    {item.count}
                  </h3>
                </div>
                <div className={`${item.color} p-4 rounded-full text-2xl`}>
                  {item.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Complaints */}
        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-xl font-bold mb-6">
            Recent Complaints
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b text-slate-500">
                  <th className="p-3">Complaint ID</th>
                  <th className="p-3">Issue</th>
                  <th className="p-3">Location</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>

              <tbody>
              {loading ? (
                <tr>
                  <td colSpan="4" className="p-5 text-center">
                    Loading complaints...
                  </td>
                </tr>
              ) : complaints.length === 0 ? (
                <tr>
                  <td colSpan="4" className="p-5 text-center">
                    No complaints found.
                  </td>
                </tr>
              ) : (
                complaints.slice(0, 5).map((complaint) => (
                  <tr key={complaint._id} className="border-b">
                    <td className="p-3">
                      #{complaint._id.slice(-5)}
                    </td>
                    <td className="p-3">{complaint.title}</td>
                    <td className="p-3">{complaint.location}</td>
                    <td className="p-3">{complaint.status}</td>
                  </tr>
                ))
              )}
            </tbody>
            </table>
          </div>
        </div>

      </main>
    </div>
  );
}

export default AdminDashboard;
