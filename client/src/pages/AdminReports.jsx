
import React, { useState, useEffect } from "react";
import API from "../services/api";
import AdminHomeButton from "../components/AdminHomeButton";

function AdminReports() {
  const [complaints, setComplaints] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  const fetchComplaints = async () => {
    try {
      const response = await API.get("/complaints");
      setComplaints(response.data);
    } catch (error) {
      console.error("Failed to load reports:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchComplaints();
}, []);
  const stats = [
  {
    title: "Total Complaints",
    value: complaints.length,
    color: "bg-blue-500",
  },
  {
    title: "Pending",
    value: complaints.filter(
      (c) => c.status?.toLowerCase() === "pending"
    ).length,
    color: "bg-yellow-500",
  },
  {
    title: "In Progress",
    value: complaints.filter(
      (c) => c.status?.toLowerCase() === "processing"
    ).length,
    color: "bg-purple-500",
  },
  {
    title: "Resolved",
    value: complaints.filter(
      (c) => c.status?.toLowerCase() === "completed"
    ).length,
    color: "bg-green-500",
  },
];
  const categoryCounts = complaints.reduce((acc, complaint) => {
  const category = complaint.category || "Other";
  acc[category] = (acc[category] || 0) + 1;
  return acc;
}, {});

const categories = Object.entries(categoryCounts).map(
  ([name, value]) => ({
    name,
    value: complaints.length
      ? Math.round((value / complaints.length) * 100)
      : 0,
  })
);
if (loading) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-lg text-slate-600">
        Loading Reports...
      </p>
    </div>
  );
}
  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="mb-6">
        <AdminHomeButton />
      </div>
      <h1 className="text-3xl font-bold text-slate-800 mb-2">
        Reports & Analytics
      </h1>

      <p className="text-slate-500 mb-8">
        View infrastructure complaint statistics and reports.
      </p>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((item) => (
          <div key={item.title} className="bg-white rounded-xl shadow p-6">
            <p className="text-slate-500">{item.title}</p>
            <h2 className="text-3xl font-bold mt-3">{item.value}</h2>
            <div className={`${item.color} h-2 rounded-full mt-4`}></div>
          </div>
        ))}
      </div>

      {/* Category Reports */}
      <div className="bg-white rounded-xl shadow p-6 mb-8">
        <h2 className="text-xl font-bold mb-6">
          Category-wise Complaints
        </h2>

        <div className="space-y-6">
          {categories.map((item) => (
            <div key={item.name}>
              <div className="flex justify-between mb-2">
                <span className="font-medium text-slate-700">
                  {item.name}
                </span>
                <span className="text-slate-500">{item.value}%</span>
              </div>

              <div className="w-full bg-slate-200 rounded-full h-3">
                <div
                  className="bg-blue-600 h-3 rounded-full"
                  style={{ width: `${item.value}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Resolution Summary */}
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-bold mb-6">
          Complaint Resolution Summary
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="bg-yellow-50 p-6 rounded-xl">
            <h3 className="text-3xl font-bold text-yellow-600">{stats[1].value}</h3>
            <p className="text-slate-600 mt-2">Awaiting Action</p>
          </div>

          <div className="bg-purple-50 p-6 rounded-xl">
            <h3 className="text-3xl font-bold text-purple-600">{stats[2].value}</h3>
            <p className="text-slate-600 mt-2">Under Progress</p>
          </div>

          <div className="bg-green-50 p-6 rounded-xl">
            <h3 className="text-3xl font-bold text-green-600">{stats[3].value}</h3>
            <p className="text-slate-600 mt-2">Successfully Resolved</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminReports;
