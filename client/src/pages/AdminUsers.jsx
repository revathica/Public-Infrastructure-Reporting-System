
import React, { useState, useEffect } from "react";
import API from "../services/api";
import AdminHomeButton from "../components/AdminHomeButton";

function AdminUsers() {
  const [users, setUsers] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  const fetchUsers = async () => {
    try {
      const response = await API.get("/auth/users");
      setUsers(response.data);
    } catch (error) {
      console.error("Failed to load users:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchUsers();
}, []);

  
const toggleStatus = async (id, currentStatus) => {
  try {
    const response = await API.put(`/auth/users/${id}/status`, {
      active: !currentStatus,
    });

    setUsers((prev) =>
      prev.map((user) =>
        user._id === id ? response.data.user : user
      )
    );
  } catch (error) {
    console.error("Failed to update status:", error);
    alert("Failed to update user status");
  }
};


  
const deleteUser = async (id) => {
  if (window.confirm("Are you sure you want to delete this user?")) {
    try {
      await API.delete(`/auth/users/${id}`);

      setUsers((prev) =>
        prev.filter((user) => user._id !== id)
      );

      alert("User deleted successfully");
    } catch (error) {
      console.error("Failed to delete user:", error);
      alert("Failed to delete user");
    }
  }
};


  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="mb-6">
        <AdminHomeButton />
      </div>
      <h1 className="text-3xl font-bold text-slate-800 mb-2">
        User Management
      </h1>

      <p className="text-slate-500 mb-8">
        Manage registered users and their account status.
      </p>

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-200">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Role</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="p-6 text-center">
                  Loading users...
                </td>
              </tr>
            ) : users.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-6 text-center">
                  No users found.
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user._id} className="border-b hover:bg-slate-50">
                  <td className="p-4">{user._id.slice(-6)}</td>
                  <td className="p-4 font-medium">{user.name}</td>
                  <td className="p-4">{user.email}</td>
                  <td className="p-4">{user.role}</td>
                  
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full ${
                        user.active
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {user.active ? "Active" : "Inactive"}
                   
                    </span>
                    
                  </td>

                  <td className="p-4">
                    <button
                      onClick={() => toggleStatus(user._id, user.active)}
                      className={`px-4 py-2 rounded-lg text-white ${
                        user.active
                          ? "bg-red-500 hover:bg-red-600"
                          : "bg-green-500 hover:bg-green-600"
                      }`}
                    >
                      {user.active ? "Deactivate" : "Activate"}
                    </button>
                    

                    <button
                      onClick={() => deleteUser(user._id)}
                      className="ml-2 px-4 py-2 rounded-lg text-white bg-red-600 hover:bg-red-700"
                    >
                      Delete
                    </button>

                  </td>

                </tr>
              ))
            )}
          </tbody>
        </table>

        {users.length === 0 && (
          <p className="text-center p-8 text-slate-500">
            No users found.
          </p>
        )}
      </div>
    </div>
  );
}

export default AdminUsers;
