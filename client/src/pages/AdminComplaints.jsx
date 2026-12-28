
import React, { useState, useEffect } from "react";
import API from "../services/api";
import AdminHomeButton from "../components/AdminHomeButton";
import { Eye, X, MapPin, User, ClipboardList } from "lucide-react";

function AdminComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const response = await API.get("/complaints");
        setComplaints(response.data);
      } catch (error) {
        console.error("Failed to fetch complaints:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchComplaints();
  }, []);

  const updateStatus = async (id, newStatus) => {
    try {
      const response = await API.put(
        `/complaints/${id}/status`,
        { status: newStatus }
      );

      const updated = response.data.complaint;

      setComplaints((prev) =>
        prev.map((item) =>
          item._id === id ? updated : item
        )
      );

      if (selectedComplaint?._id === id) {
        setSelectedComplaint(updated);
      }

      alert("Complaint status updated successfully!");
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Failed to update complaint status."
      );
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-700";
      case "Processing":
        return "bg-blue-100 text-blue-700";
      case "Confirmed":
        return "bg-purple-100 text-purple-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 px-3 py-5 sm:px-5 sm:py-7 lg:px-10 lg:py-10">

      <div className="max-w-7xl mx-auto">

        <div className="mb-5">
          <AdminHomeButton />
        </div>

        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-2">
            Manage Complaints
          </h1>

          <p className="text-sm sm:text-base text-slate-500">
            View and manage all infrastructure complaints.
          </p>
        </div>

        {/* Desktop and Tablet Table */}

        <div className="hidden md:block bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">

          <div className="overflow-x-auto">

            <table className="w-full text-left">

              <thead className="bg-slate-200 text-slate-700">
                <tr>
                  <th className="p-4 text-sm font-semibold">ID</th>
                  <th className="p-4 text-sm font-semibold">User</th>
                  <th className="p-4 text-sm font-semibold">Category</th>
                  <th className="p-4 text-sm font-semibold">Location</th>
                  <th className="p-4 text-sm font-semibold">Status</th>
                  <th className="p-4 text-sm font-semibold">Action</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="6" className="p-8 text-center text-slate-500">
                      Loading complaints...
                    </td>
                  </tr>
                ) : complaints.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="p-8 text-center text-slate-500">
                      No complaints available.
                    </td>
                  </tr>
                ) : (
                  complaints.map((item) => (
                    <tr
                      key={item._id}
                      className="border-b border-slate-100 hover:bg-slate-50"
                    >

                      <td className="p-4 text-sm font-medium">
                        #{item._id.slice(-6)}
                      </td>

                      <td className="p-4 text-sm">
                        {item.citizen?.name || "Citizen"}
                      </td>

                      <td className="p-4 text-sm">
                        {item.category}
                      </td>

                      <td className="p-4 text-sm max-w-48 break-words">
                        {item.location}
                      </td>

                      <td className="p-4">
                        <select
                          value={item.status}
                          onChange={(e) =>
                            updateStatus(item._id, e.target.value)
                          }
                          className={`border border-slate-200 rounded-lg px-2 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-blue-400 ${getStatusStyle(item.status)}`}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Processing">Processing</option>
                          <option value="Completed">Completed</option>
                        </select>
                      </td>

                      <td className="p-4">
                        <button
                          onClick={() => setSelectedComplaint(item)}
                          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg text-sm transition"
                        >
                          <Eye size={16} />
                          View
                        </button>
                      </td>

                    </tr>
                  ))
                )}
              </tbody>

            </table>

          </div>
        </div>

        {/* Mobile Complaint Cards */}

        <div className="md:hidden space-y-4">

          {loading ? (
            <div className="bg-white rounded-xl p-8 text-center text-slate-500 shadow-sm">
              Loading complaints...
            </div>
          ) : complaints.length === 0 ? (
            <div className="bg-white rounded-xl p-8 text-center text-slate-500 shadow-sm">
              No complaints available.
            </div>
          ) : (
            complaints.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-xl p-4 shadow-sm border border-slate-200"
              >

                <div className="flex justify-between items-start gap-3 mb-3">

                  <div>
                    <p className="text-xs text-slate-400">
                      Complaint ID
                    </p>
                    <h3 className="font-bold text-slate-800">
                      #{item._id.slice(-6)}
                    </h3>
                  </div>

                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getStatusStyle(item.status)}`}>
                    {item.status || "Pending"}
                  </span>

                </div>

                <div className="space-y-2 text-sm mb-4">

                  <p className="flex items-center gap-2 text-slate-700">
                    <User size={16} className="text-slate-400 shrink-0" />
                    {item.citizen?.name || "Citizen"}
                  </p>

                  <p className="flex items-center gap-2 text-slate-700">
                    <ClipboardList size={16} className="text-slate-400 shrink-0" />
                    {item.category}
                  </p>

                  <p className="flex items-start gap-2 text-slate-600">
                    <MapPin size={16} className="text-slate-400 shrink-0 mt-0.5" />
                    <span className="break-words">{item.location}</span>
                  </p>

                </div>

                <div className="border-t border-slate-100 pt-3">

                  <label className="block text-xs font-semibold text-slate-500 mb-2">
                    Update Status
                  </label>

                  <select
                    value={item.status}
                    onChange={(e) =>
                      updateStatus(item._id, e.target.value)
                    }
                    className={`w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm font-semibold outline-none focus:ring-2 focus:ring-blue-400 ${getStatusStyle(item.status)}`}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Processing">Processing</option>
                    <option value="Completed">Completed</option>
                  </select>

                  <button
                    onClick={() => setSelectedComplaint(item)}
                    className="w-full mt-3 flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition"
                  >
                    <Eye size={16} />
                    View Details
                  </button>

                </div>

              </div>
            ))
          )}

        </div>

        {/* Complaint Details Modal */}

        {selectedComplaint && (
          <div
            className="fixed inset-0 bg-black/60 flex items-center justify-center p-3 sm:p-5 z-50"
            onClick={() => setSelectedComplaint(null)}
          >

            <div
              className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-4 sm:p-6"
              onClick={(e) => e.stopPropagation()}
            >

              <div className="flex justify-between items-center gap-3 mb-5 sm:mb-6">

                <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
                  Complaint Details
                </h2>

                <button
                  onClick={() => setSelectedComplaint(null)}
                  className="text-slate-500 hover:text-red-500 p-1"
                  aria-label="Close details"
                >
                  <X size={25} />
                </button>

              </div>

              <div className="space-y-4">

                <div>
                  <p className="text-gray-500 text-xs sm:text-sm">
                    Complaint ID
                  </p>
                  <p className="font-semibold break-all">
                    #{selectedComplaint._id?.slice(-6)}
                  </p>
                </div>

                <div>
                  <p className="text-gray-500 text-xs sm:text-sm">
                    Title
                  </p>
                  <p className="font-semibold break-words">
                    {selectedComplaint.title || "Not available"}
                  </p>
                </div>

                <div>
                  <p className="text-gray-500 text-xs sm:text-sm">
                    Description
                  </p>
                  <p className="text-slate-700 whitespace-pre-wrap break-words">
                    {selectedComplaint.description || "Not available"}
                  </p>
                </div>

                <div>
                  <p className="text-gray-500 text-xs sm:text-sm">
                    Citizen Name
                  </p>
                  <p className="font-semibold">
                    {selectedComplaint.citizen?.name || "Not available"}
                  </p>
                </div>

                <div>
                  <p className="text-gray-500 text-xs sm:text-sm">
                    Category
                  </p>
                  <p className="break-words">
                    {selectedComplaint.category || "Not available"}
                  </p>
                </div>

                <div>
                  <p className="text-gray-500 text-xs sm:text-sm">
                    Location
                  </p>
                  <p className="break-words">
                    {selectedComplaint.location || "Not available"}
                  </p>
                </div>

                <div>
                  <p className="text-gray-500 text-xs sm:text-sm">
                    Status
                  </p>
                  <span className={`inline-block mt-1 px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(selectedComplaint.status)}`}>
                    {selectedComplaint.status || "Pending"}
                  </span>
                </div>

                <div>
                  <p className="text-gray-500 text-xs sm:text-sm mb-2">
                    Uploaded Photo
                  </p>

                  {selectedComplaint.photo ? (
                    <img
                      src={selectedComplaint.photo}
                      alt="Complaint"
                      className="w-full max-h-80 object-contain rounded-xl border border-slate-200"
                    />
                  ) : (
                    <p className="text-gray-400 text-sm">
                      No image available.
                    </p>
                  )}
                </div>

              </div>

              <button
                onClick={() => setSelectedComplaint(null)}
                className="mt-6 w-full sm:w-auto bg-slate-800 hover:bg-slate-900 text-white px-6 py-2.5 rounded-lg transition"
              >
                Close
              </button>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default AdminComplaints;
