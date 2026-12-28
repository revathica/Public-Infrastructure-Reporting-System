
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import {
  Menu,
  X,
  LayoutDashboard,
  ClipboardList,
  Users,
  BarChart3,
  LogOut,
  ShieldCheck,
} from "lucide-react";

function AdminDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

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
      count: complaints.filter(
        (c) => c.status === "Pending"
      ).length,
      icon: "⏳",
      color: "bg-yellow-100",
    },
    {
      title: "In Progress",
      count: complaints.filter(
        (c) => c.status === "Processing"
      ).length,
      icon: "🔄",
      color: "bg-purple-100",
    },
    {
      title: "Resolved",
      count: complaints.filter(
        (c) => c.status === "Completed"
      ).length,
      icon: "✅",
      color: "bg-green-100",
    },
  ];

  const navigation = [
    {
      name: "Dashboard",
      path: "/admin-dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Complaints",
      path: "/admin-complaints",
      icon: ClipboardList,
    },
    {
      name: "Manage Users",
      path: "/admin-users",
      icon: Users,
    },
    {
      name: "Reports",
      path: "/admin-reports",
      icon: BarChart3,
    },
  ];

  const getStatusStyle = (status) => {
    if (status === "Completed") {
      return "bg-green-100 text-green-700";
    }

    if (status === "Pending") {
      return "bg-yellow-100 text-yellow-700";
    }

    return "bg-purple-100 text-purple-700";
  };

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Mobile Navbar */}
      <header className="md:hidden bg-slate-900 text-white px-4 py-4 flex justify-between items-center shadow-lg">

        <h1 className="text-xl font-bold text-blue-400">
          InfraCare
        </h1>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="p-2 rounded-lg hover:bg-slate-700"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-slate-900 text-white px-5 pb-5 space-y-4 shadow-lg">

          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 py-2 hover:text-blue-400 transition"
              >
                <Icon size={19} />
                {item.name}
              </Link>
            );
          })}

          <Link
            to="/login"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-3 py-2 text-red-400 hover:text-red-300"
          >
            <LogOut size={19} />
            Logout
          </Link>

        </div>
      )}

      <div className="flex min-h-screen md:min-h-0">

        {/* Desktop Sidebar */}
        <aside className="hidden md:flex md:flex-col w-56 lg:w-64 bg-slate-900 text-white p-5 lg:p-6 min-h-screen shrink-0">

          <h1 className="text-2xl font-bold text-blue-400 mb-10">
            InfraCare
          </h1>

          <nav className="space-y-5 flex-1">

            {navigation.map((item, index) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center gap-3 transition ${
                    index === 0
                      ? "text-blue-400 font-semibold"
                      : "text-slate-300 hover:text-blue-400"
                  }`}
                >
                  <Icon size={20} />
                  {item.name}
                </Link>
              );
            })}

            <Link
              to="/login"
              className="flex items-center gap-3 text-slate-300 hover:text-red-400 transition"
            >
              <LogOut size={20} />
              Logout
            </Link>

          </nav>

          <div className="border-t border-slate-700 pt-5 text-xs text-slate-400">
            InfraCare Admin Panel
          </div>

        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 px-4 py-6 sm:px-6 sm:py-8 lg:px-10">

          {/* Header */}
          <header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8 lg:mb-10">

            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-800">
                Admin Dashboard
              </h2>

              <p className="text-slate-500 mt-2 text-sm sm:text-base">
                Manage public infrastructure complaints.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 bg-white rounded-lg px-4 py-3 shadow-sm border border-slate-100 w-fit">

              <ShieldCheck size={20} className="text-blue-600" />

              <span className="text-sm sm:text-base font-medium text-slate-700">
                Administrator
              </span>

            </div>

          </header>

          {/* Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 mb-8 lg:mb-10">

            {stats.map((item) => (
              <div
                key={item.title}
                className="bg-white p-5 sm:p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition"
              >

                <div className="flex justify-between items-center gap-3">

                  <div className="min-w-0">

                    <p className="text-slate-500 text-sm">
                      {item.title}
                    </p>

                    <h3 className="text-3xl font-bold mt-3 text-slate-800">
                      {item.count}
                    </h3>

                  </div>

                  <div className={`${item.color} p-3 sm:p-4 rounded-full text-2xl shrink-0`}>
                    {item.icon}
                  </div>

                </div>

              </div>
            ))}

          </div>

          {/* Recent Complaints */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4 sm:p-6">

            <div className="mb-5">

              <h3 className="text-lg sm:text-xl font-bold text-slate-800">
                Recent Complaints
              </h3>

              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Latest five submitted complaints.
              </p>

            </div>

            {loading ? (

              <div className="py-10 text-center text-slate-500">
                Loading complaints...
              </div>

            ) : complaints.length === 0 ? (

              <div className="py-10 text-center text-slate-500">
                No complaints found.
              </div>

            ) : (

              <>
                {/* Desktop Table */}
                <div className="hidden md:block overflow-x-auto">

                  <table className="w-full text-left">

                    <thead className="bg-slate-100 text-slate-600">

                      <tr>
                        <th className="p-4 text-sm font-semibold">
                          Complaint ID
                        </th>

                        <th className="p-4 text-sm font-semibold">
                          Issue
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

                      {complaints.slice(0, 5).map((complaint) => (
                        <tr
                          key={complaint._id}
                          className="border-b border-slate-100 hover:bg-slate-50 transition"
                        >

                          <td className="p-4 text-sm font-medium text-slate-700">
                            #{complaint._id.slice(-5)}
                          </td>

                          <td className="p-4 text-sm text-slate-600">
                            {complaint.title}
                          </td>

                          <td className="p-4 text-sm text-slate-600">
                            {complaint.location}
                          </td>

                          <td className="p-4">

                            <span className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusStyle(complaint.status)}`}>
                              {complaint.status}
                            </span>

                          </td>

                        </tr>
                      ))}

                    </tbody>

                  </table>

                </div>

                {/* Mobile Complaint Cards */}
                <div className="md:hidden space-y-4">

                  {complaints.slice(0, 5).map((complaint) => (
                    <div
                      key={complaint._id}
                      className="border border-slate-200 rounded-xl p-4 bg-slate-50"
                    >

                      <div className="flex justify-between items-start gap-3 mb-4">

                        <div>
                          <p className="text-xs text-slate-500 mb-1">
                            Complaint ID
                          </p>

                          <p className="font-bold text-slate-800">
                            #{complaint._id.slice(-5)}
                          </p>
                        </div>

                        <span className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusStyle(complaint.status)}`}>
                          {complaint.status}
                        </span>

                      </div>

                      <div className="space-y-3">

                        <div>
                          <p className="text-xs text-slate-500">
                            Issue
                          </p>

                          <p className="text-sm font-medium text-slate-700 break-words">
                            {complaint.title}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-slate-500">
                            Location
                          </p>

                          <p className="text-sm text-slate-700 break-words">
                            {complaint.location}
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

    </div>
  );
}

export default AdminDashboard;
