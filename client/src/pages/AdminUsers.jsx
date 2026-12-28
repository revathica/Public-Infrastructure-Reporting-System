
import React, { useState, useEffect } from "react";
import API from "../services/api";
import AdminHomeButton from "../components/AdminHomeButton";
import { User, Mail, ShieldCheck, Trash2, UserCheck } from "lucide-react";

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

  const getRoleStyle = (role) => {
    switch (role?.toLowerCase()) {
      case "admin":
        return "bg-purple-100 text-purple-700";
      case "citizen":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  const getStatusStyle = (active) => {
    return active
      ? "bg-green-100 text-green-700"
      : "bg-red-100 text-red-700";
  };

  return (
    <div className="min-h-screen bg-slate-100 px-3 py-5 sm:px-5 sm:py-7 lg:px-10 lg:py-10">

      <div className="max-w-7xl mx-auto">

        <div className="mb-5">
          <AdminHomeButton />
        </div>

        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-2">
            User Management
          </h1>

          <p className="text-sm sm:text-base text-slate-500">
            Manage registered users and their account status.
          </p>
        </div>

        {/* User Count */}

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 sm:p-5 mb-5">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 text-blue-600 p-3 rounded-xl">
              <User size={23} />
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Total Registered Users
              </p>
              <h2 className="text-2xl font-bold text-slate-800">
                {users.length}
              </h2>
            </div>
          </div>
        </div>

        {/* Desktop and Tablet Table */}

        <div className="hidden md:block bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">

          <div className="overflow-x-auto">

            <table className="w-full text-left">

              <thead className="bg-slate-200 text-slate-700">
                <tr>
                  <th className="p-4 text-sm font-semibold">ID</th>
                  <th className="p-4 text-sm font-semibold">Name</th>
                  <th className="p-4 text-sm font-semibold">Email</th>
                  <th className="p-4 text-sm font-semibold">Role</th>
                  <th className="p-4 text-sm font-semibold">Status</th>
                  <th className="p-4 text-sm font-semibold">Actions</th>
                </tr>
              </thead>

              <tbody>

                {loading ? (
                  <tr>
                    <td colSpan="6" className="p-8 text-center text-slate-500">
                      Loading users...
                    </td>
                  </tr>
                ) : users.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="p-8 text-center text-slate-500">
                      No users found.
                    </td>
                  </tr>
                ) : (
                  users.map((user) => (
                    <tr
                      key={user._id}
                      className="border-b border-slate-100 hover:bg-slate-50"
                    >

                      <td className="p-4 text-sm">
                        #{user._id.slice(-6)}
                      </td>

                      <td className="p-4 text-sm font-medium text-slate-800">
                        {user.name}
                      </td>

                      <td className="p-4 text-sm text-slate-600 break-all">
                        {user.email}
                      </td>

                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getRoleStyle(user.role)}`}>
                          {user.role}
                        </span>
                      </td>

                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(user.active)}`}>
                          {user.active ? "Active" : "Inactive"}
                        </span>
                      </td>

                      <td className="p-4">
                        <div className="flex flex-wrap gap-2">

                          <button
                            onClick={() => toggleStatus(user._id, user.active)}
                            className={`px-3 py-2 rounded-lg text-white text-xs font-medium transition ${
                              user.active
                                ? "bg-orange-500 hover:bg-orange-600"
                                : "bg-green-600 hover:bg-green-700"
                            }`}
                          >
                            {user.active ? "Deactivate" : "Activate"}
                          </button>

                          <button
                            onClick={() => deleteUser(user._id)}
                            className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-white bg-red-600 hover:bg-red-700 text-xs font-medium transition"
                          >
                            <Trash2 size={14} />
                            Delete
                          </button>

                        </div>
                      </td>

                    </tr>
                  ))
                )}

              </tbody>
            </table>

          </div>
        </div>

        {/* Mobile User Cards */}

        <div className="md:hidden space-y-4">

          {loading ? (
            <div className="bg-white rounded-xl p-8 text-center text-slate-500 shadow-sm">
              Loading users...
            </div>
          ) : users.length === 0 ? (
            <div className="bg-white rounded-xl p-8 text-center text-slate-500 shadow-sm">
              No users found.
            </div>
          ) : (
            users.map((user) => (
              <div
                key={user._id}
                className="bg-white rounded-xl p-4 shadow-sm border border-slate-200"
              >

                <div className="flex justify-between items-start gap-3 mb-4">

                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">
                      User ID: #{user._id.slice(-6)}
                    </p>

                    <h3 className="text-base font-bold text-slate-800 mt-1 break-words">
                      {user.name}
                    </h3>
                  </div>

                  <span className={`shrink-0 px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(user.active)}`}>
                    {user.active ? "Active" : "Inactive"}
                  </span>

                </div>

                <div className="space-y-3 text-sm">

                  <div className="flex items-start gap-2 text-slate-600">
                    <Mail size={17} className="shrink-0 mt-0.5 text-slate-400" />
                    <span className="break-all">{user.email}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <ShieldCheck size={17} className="text-slate-400" />
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getRoleStyle(user.role)}`}>
                      {user.role}
                    </span>
                  </div>

                </div>

                <div className="grid grid-cols-2 gap-2 mt-5 pt-4 border-t border-slate-100">

                  <button
                    onClick={() => toggleStatus(user._id, user.active)}
                    className={`flex justify-center items-center gap-2 px-3 py-2.5 rounded-lg text-white text-xs sm:text-sm font-medium transition ${
                      user.active
                        ? "bg-orange-500 hover:bg-orange-600"
                        : "bg-green-600 hover:bg-green-700"
                    }`}
                  >
                    <UserCheck size={16} />
                    {user.active ? "Deactivate" : "Activate"}
                  </button>

                  <button
                    onClick={() => deleteUser(user._id)}
                    className="flex justify-center items-center gap-2 px-3 py-2.5 rounded-lg text-white bg-red-600 hover:bg-red-700 text-xs sm:text-sm font-medium transition"
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>

                </div>

              </div>
            ))
          )}

        </div>

      </div>
    </div>
  );
}

export default AdminUsers;
