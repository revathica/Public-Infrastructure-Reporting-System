
import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import AdminComplaints from "./pages/AdminComplaints";
import AdminUsers from "./pages/AdminUsers";
import AdminReports from "./pages/AdminReports";
import CitizenDashboard from "./pages/CitizenDashboard";
import SubmitComplaint from "./pages/SubmitComplaint";

// Backend URL
const API_URL = "https://public-infrastructure-api.onrender.com";

function App() {

  useEffect(() => {
    // Wake up Render backend
    fetch(`${API_URL}/api/test`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Backend wake-up failed");
        }
        return response.text();
      })
      .then((data) => console.log("Backend is active:", data))
      .catch((error) => {
        console.error("Backend connection error:", error);
      });
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/admin-complaints" element={<AdminComplaints />} />
        <Route path="/admin-users" element={<AdminUsers />} />
        <Route path="/admin-reports" element={<AdminReports />} />

        <Route path="/citizen-dashboard" element={<CitizenDashboard />} />
        <Route path="/submit-complaint" element={<SubmitComplaint />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
