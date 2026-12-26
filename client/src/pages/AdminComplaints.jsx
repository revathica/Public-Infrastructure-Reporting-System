
import React, { useState, useEffect } from "react";
import API from "../services/api";
import AdminHomeButton from "../components/AdminHomeButton";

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

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="mb-6">
        <AdminHomeButton />
      </div>
      <h1 className="text-3xl font-bold text-slate-800 mb-2">
        Manage Complaints
      </h1>

      <p className="text-slate-500 mb-8">
        View and manage all infrastructure complaints.
      </p>

      <div className="bg-white rounded-xl shadow overflow-x-auto">

        <table className="w-full text-left">
          <thead className="bg-slate-200">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">User</th>
              <th className="p-4">Category</th>
              <th className="p-4">Location</th>
              <th className="p-4">Status</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="p-6 text-center">
                  Loading complaints...
                </td>
              </tr>
            ) : complaints.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-6 text-center">
                  No complaints available.
                </td>
              </tr>
            ) : (
              complaints.map((item) => (
                <tr key={item._id} className="border-b hover:bg-slate-50">

                  <td className="p-4">
                    #{item._id.slice(-6)}
                  </td>

                  <td className="p-4">
                    {item.citizen?.name || "Citizen"}
                  </td>

                  <td className="p-4">{item.category}</td>

                  <td className="p-4">{item.location}</td>

                  <td className="p-4">
                    <select
                      value={item.status}
                      onChange={(e) =>
                        updateStatus(item._id, e.target.value)
                      }
                      className="border rounded-lg p-2"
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
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                    >
                      View Details
                    </button>
                  </td>

                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Complaint Details Modal */}

      {selectedComplaint && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">

          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6">

            <div className="flex justify-between items-center mb-6">

              <h2 className="text-2xl font-bold text-slate-800">
                Complaint Details
              </h2>

              <button
                onClick={() => setSelectedComplaint(null)}
                className="text-2xl text-gray-500 hover:text-red-500"
              >
                &times;
              </button>

            </div>

            <div className="space-y-4">

              <div>
                <p className="text-gray-500 text-sm">Complaint ID</p>
                <p className="font-semibold">
                  #{selectedComplaint._id?.slice(-6)}
                </p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Title</p>
                <p className="font-semibold">
                  {selectedComplaint.title || "Not available"}
                </p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Description</p>
                <p className="text-slate-700">
                  {selectedComplaint.description || "Not available"}
                </p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Citizen Name</p>
                <p className="font-semibold">
                  {selectedComplaint.citizen?.name || "Not available"}
                </p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Category</p>
                <p>{selectedComplaint.category || "Not available"}</p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Location</p>
                <p>{selectedComplaint.location || "Not available"}</p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Status</p>
                <p>{selectedComplaint.status || "Pending"}</p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Uploaded Photo</p>

                {selectedComplaint.photo ? (
                  <img
                    src={selectedComplaint.photo}
                    alt="Complaint"
                    className="w-full max-h-80 object-contain rounded-xl border mt-2"
                  />
                ) : (
                  <p className="text-gray-400">
                    No image available.
                  </p>
                )}
              </div>

            </div>

            <button
              onClick={() => setSelectedComplaint(null)}
              className="mt-6 bg-slate-800 text-white px-6 py-2 rounded-lg"
            >
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

export default AdminComplaints;
