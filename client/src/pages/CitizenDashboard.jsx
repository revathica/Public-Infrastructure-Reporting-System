
import React, { useState, useEffect } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

function CitizenDashboard() {
  const [complaints, setComplaints] = useState([]);
const [loading, setLoading] = useState(true);


useEffect(() => {
  const fetchComplaints = async () => {
    try {
      const response = await API.get("/complaints/my");

      console.log("My Complaints:", response.data);

      const data = Array.isArray(response.data)
        ? response.data
        : response.data.complaints || [];

      setComplaints(data);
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
    value: complaints.length,
    icon: "📋",
  },
  {
    title: "Pending",
    value: complaints.filter(
      (item) => item.status?.toLowerCase().trim() === "pending"
    ).length,
    icon: "⏳",
  },
  {
    title: "Completed",
    value: complaints.filter(
      (item) => item.status?.toLowerCase().trim() === "completed"
    ).length,
    icon: "✅",
  },
];

  return (
    <div className="min-h-screen bg-slate-100">

      <nav className="bg-white shadow px-6 py-5 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-700">InfraCare</h1>
        <Link to="/login" className="bg-red-500 text-white px-4 py-2 rounded-lg">
          Logout
        </Link>
      </nav>

      <main className="p-6 md:p-10">
        <div className="flex flex-col sm:flex-row justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-800">
              Citizen Dashboard
            </h2>
            <p className="text-slate-500 mt-2">
              Welcome! Manage and track your complaints.
            </p>
          </div>

          <Link
            to="/submit-complaint"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg text-center hover:bg-blue-700"
          >
            + Submit Complaint
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          {stats.map((item) => (
            <div key={item.title} className="bg-white p-6 rounded-xl shadow">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-slate-500">{item.title}</p>
                  <h3 className="text-3xl font-bold mt-3">{item.value}</h3>
                </div>
                <span className="text-3xl">{item.icon}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-xl font-bold mb-6">My Recent Complaints</h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-100">
                <tr>
                  <th className="p-4">Complaint ID</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>

              <tbody>
              {loading ? (
                <tr>
                  <td colSpan="4" className="p-6 text-center">
                    Loading complaints...
                  </td>
                </tr>
              ) : complaints.length === 0 ? (
                <tr>
                  <td colSpan="4" className="p-6 text-center text-gray-500">
                    No complaints submitted yet.
                  </td>
                </tr>
              ) : (
                complaints.map((item) => (
                  <tr key={item._id} className="border-b">
                    <td className="p-4">#{item._id.slice(-6)}</td>
                    <td className="p-4">{item.category}</td>
                    <td className="p-4">{item.location}</td>
                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm ${
                          item.status === "Completed"
                            ? "bg-green-100 text-green-700"
                            : item.status === "Pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-purple-100 text-purple-700"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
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

export default CitizenDashboard;
