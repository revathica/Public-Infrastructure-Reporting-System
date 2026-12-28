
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
      textColor: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Pending",
      value: complaints.filter(
        (c) => c.status?.toLowerCase() === "pending"
      ).length,
      color: "bg-yellow-500",
      textColor: "text-yellow-600",
      bgColor: "bg-yellow-50",
    },
    {
      title: "In Progress",
      value: complaints.filter(
        (c) => c.status?.toLowerCase() === "processing"
      ).length,
      color: "bg-purple-500",
      textColor: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      title: "Resolved",
      value: complaints.filter(
        (c) => c.status?.toLowerCase() === "completed"
      ).length,
      color: "bg-green-500",
      textColor: "text-green-600",
      bgColor: "bg-green-50",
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
      <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
        <p className="text-base sm:text-lg text-slate-600">
          Loading Reports...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 px-3 py-5 sm:px-5 sm:py-7 lg:px-10 lg:py-10">

      <div className="max-w-7xl mx-auto">

        {/* Header */}

        <div className="mb-5">
          <AdminHomeButton />
        </div>

        <div className="mb-7 sm:mb-9">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-2">
            Reports & Analytics
          </h1>

          <p className="text-sm sm:text-base text-slate-500">
            View infrastructure complaint statistics and reports.
          </p>
        </div>

        {/* Statistics */}

        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6 mb-7 sm:mb-10">

          {stats.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 sm:p-6"
            >

              <p className="text-sm sm:text-base text-slate-500 font-medium">
                {item.title}
              </p>

              <h2 className={`text-3xl sm:text-4xl font-bold mt-2 sm:mt-3 ${item.textColor}`}>
                {item.value}
              </h2>

              <div className={`${item.color} h-2 rounded-full mt-4`}></div>

            </div>
          ))}

        </div>

        {/* Category Reports */}

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 sm:p-6 lg:p-7 mb-6 sm:mb-8">

          <h2 className="text-lg sm:text-xl font-bold text-slate-800 mb-5 sm:mb-6">
            Category-wise Complaints
          </h2>

          {categories.length === 0 ? (
            <p className="text-center text-slate-500 py-8 text-sm">
              No category reports available.
            </p>
          ) : (
            <div className="space-y-5 sm:space-y-6">

              {categories.map((item) => (
                <div key={item.name}>

                  <div className="flex justify-between items-center gap-3 mb-2">

                    <span className="font-medium text-sm sm:text-base text-slate-700 break-words">
                      {item.name}
                    </span>

                    <span className="text-sm font-semibold text-slate-600 shrink-0">
                      {item.value}%
                    </span>

                  </div>

                  <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">

                    <div
                      className="bg-blue-600 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${item.value}%` }}
                    ></div>

                  </div>

                </div>
              ))}

            </div>
          )}

        </div>

        {/* Resolution Summary */}

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 sm:p-6 lg:p-7">

          <h2 className="text-lg sm:text-xl font-bold text-slate-800 mb-5 sm:mb-6">
            Complaint Resolution Summary
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-6 text-center">

            <div className="bg-yellow-50 border border-yellow-100 p-5 sm:p-6 rounded-xl">

              <h3 className="text-3xl sm:text-4xl font-bold text-yellow-600">
                {stats[1].value}
              </h3>

              <p className="text-sm sm:text-base text-slate-600 mt-2">
                Awaiting Action
              </p>

            </div>

            <div className="bg-purple-50 border border-purple-100 p-5 sm:p-6 rounded-xl">

              <h3 className="text-3xl sm:text-4xl font-bold text-purple-600">
                {stats[2].value}
              </h3>

              <p className="text-sm sm:text-base text-slate-600 mt-2">
                Under Progress
              </p>

            </div>

            <div className="bg-green-50 border border-green-100 p-5 sm:p-6 rounded-xl">

              <h3 className="text-3xl sm:text-4xl font-bold text-green-600">
                {stats[3].value}
              </h3>

              <p className="text-sm sm:text-base text-slate-600 mt-2">
                Successfully Resolved
              </p>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default AdminReports;
