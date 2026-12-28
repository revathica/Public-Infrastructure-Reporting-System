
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
      color: "bg-blue-100",
    },
    {
      title: "Pending",
      value: complaints.filter(
        (item) => item.status?.toLowerCase().trim() === "pending"
      ).length,
      icon: "⏳",
      color: "bg-yellow-100",
    },
    {
      title: "Completed",
      value: complaints.filter(
        (item) => item.status?.toLowerCase().trim() === "completed"
      ).length,
      icon: "✅",
      color: "bg-green-100",
    },
  ];

  const getStatusStyle = (status) => {
    const value = status?.toLowerCase().trim();

    if (value === "completed") {
      return "bg-green-100 text-green-700";
    }

    if (value === "pending") {
      return "bg-yellow-100 text-yellow-700";
    }

    return "bg-purple-100 text-purple-700";
  };

  return (
    <div className="min-h-screen bg-slate-100 overflow-x-hidden">

      {/* Navbar */}
      <nav className="bg-white shadow-sm px-4 sm:px-6 lg:px-10 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center gap-3">
          <h1 className="text-xl sm:text-2xl font-bold text-blue-700">
            InfraCare
          </h1>

          <Link
            to="/login"
            className="bg-red-500 hover:bg-red-600 text-white px-4 sm:px-5 py-2 rounded-lg text-sm sm:text-base transition"
          >
            Logout
          </Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8 lg:py-10">

        {/* Dashboard Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-5 mb-8">

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-800">
              Citizen Dashboard
            </h2>

            <p className="text-slate-500 mt-2 text-sm sm:text-base">
              Welcome! Manage and track your complaints.
            </p>
          </div>

          <Link
            to="/submit-complaint"
            className="inline-flex justify-center items-center bg-blue-600 hover:bg-blue-700 text-white px-5 sm:px-6 py-3 rounded-lg font-medium text-sm sm:text-base transition shadow-sm w-full sm:w-auto"
          >
            + Submit Complaint
          </Link>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-10">

          {stats.map((item) => (
            <div
              key={item.title}
              className="bg-white p-5 sm:p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition"
            >
              <div className="flex justify-between items-center">

                <div>
                  <p className="text-slate-500 text-sm sm:text-base">
                    {item.title}
                  </p>

                  <h3 className="text-3xl sm:text-4xl font-bold mt-3 text-slate-800">
                    {item.value}
                  </h3>
                </div>

                <div className={`${item.color} w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center text-2xl sm:text-3xl`}>
                  {item.icon}
                </div>

              </div>
            </div>
          ))}

        </div>

        {/* Recent Complaints */}
        <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-slate-100">

          <div className="mb-5">
            <h3 className="text-lg sm:text-xl font-bold text-slate-800">
              My Recent Complaints
            </h3>

            <p className="text-sm text-slate-500 mt-1">
              Track the status of your submitted complaints.
            </p>
          </div>

          {loading ? (

            <div className="py-10 text-center text-slate-500">
              Loading complaints...
            </div>

          ) : complaints.length === 0 ? (

            <div className="py-10 text-center">
              <div className="text-4xl mb-3">📋</div>

              <p className="text-slate-500">
                No complaints submitted yet.
              </p>

              <Link
                to="/submit-complaint"
                className="inline-block mt-4 text-blue-600 font-medium hover:underline"
              >
                Submit your first complaint
              </Link>
            </div>

          ) : (

            <>
              {/* Desktop and Tablet Table */}
              <div className="hidden md:block overflow-x-auto">

                <table className="w-full text-left">

                  <thead className="bg-slate-100 text-slate-700">
                    <tr>
                      <th className="p-4 text-sm font-semibold">
                        Complaint ID
                      </th>

                      <th className="p-4 text-sm font-semibold">
                        Category
                      </th>

                      <th className="p-4 text-sm font-semibold">
                        Location
                      </th>

                      <th className="p-4 text-sm font-semibold">
                        Status
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {complaints.map((item) => (
                      <tr
                        key={item._id}
                        className="border-b border-slate-100 hover:bg-slate-50 transition"
                      >
                        <td className="p-4 text-sm font-medium text-slate-700">
                          #{item._id.slice(-6)}
                        </td>

                        <td className="p-4 text-sm text-slate-600">
                          {item.category}
                        </td>

                        <td className="p-4 text-sm text-slate-600">
                          {item.location}
                        </td>

                        <td className="p-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(item.status)}`}
                          >
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>

                </table>
              </div>

              {/* Mobile Complaint Cards */}
              <div className="md:hidden space-y-4">

                {complaints.map((item) => (
                  <div
                    key={item._id}
                    className="border border-slate-200 rounded-xl p-4 bg-slate-50"
                  >

                    <div className="flex justify-between items-start gap-3 mb-4">

                      <div>
                        <p className="text-xs text-slate-500 mb-1">
                          Complaint ID
                        </p>

                        <h4 className="font-bold text-slate-800">
                          #{item._id.slice(-6)}
                        </h4>
                      </div>

                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusStyle(item.status)}`}
                      >
                        {item.status}
                      </span>

                    </div>

                    <div className="space-y-3">

                      <div>
                        <p className="text-xs text-slate-500">
                          Category
                        </p>

                        <p className="text-sm font-medium text-slate-700">
                          {item.category}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-slate-500">
                          Location
                        </p>

                        <p className="text-sm font-medium text-slate-700 break-words">
                          {item.location}
                        </p>
                      </div>

                    </div>

                  </div>
                ))}

              </div>
            </>
          )}

        </div>

        {/* Footer */}
        <footer className="text-center text-slate-400 text-xs sm:text-sm mt-8 pb-4">
          © {new Date().getFullYear()} InfraCare. All Rights Reserved.
        </footer>

      </main>
    </div>
  );
}

export default CitizenDashboard;
