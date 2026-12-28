
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import { ShieldCheck, User, Mail, Lock, ArrowLeft } from "lucide-react";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await API.post("/auth/register", form);
      alert("Registration successful! Please login.");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-slate-50 to-cyan-50 px-3 py-8 sm:px-6">

      <div className="w-full max-w-md">

        {/* Register Card */}

        <div className="bg-white p-5 sm:p-8 rounded-2xl shadow-xl border border-slate-100">

          {/* Logo */}

          <div className="flex justify-center mb-5">
            <div className="bg-blue-100 text-blue-700 p-4 rounded-2xl">
              <ShieldCheck size={38} />
            </div>
          </div>

          {/* Heading */}

          <h2 className="text-2xl sm:text-3xl font-bold text-center text-blue-700">
            Create Account
          </h2>

          <p className="text-center text-slate-500 mt-2 text-sm sm:text-base">
            Join InfraCare and improve your community
          </p>

          {/* Error Message */}

          {error && (
            <p className="bg-red-100 text-red-700 text-sm p-3 rounded-lg mt-5 break-words">
              {error}
            </p>
          )}

          {/* Register Form */}

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">

            {/* Full Name */}

            <div>
              <label className="block mb-2 text-sm font-semibold text-slate-700">
                Full Name
              </label>

              <div className="relative">
                <User
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                  className="w-full border border-slate-300 rounded-lg py-3 pl-10 pr-3 text-sm sm:text-base outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition"
                  placeholder="Enter your name"
                />
              </div>
            </div>

            {/* Email */}

            <div>
              <label className="block mb-2 text-sm font-semibold text-slate-700">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                  className="w-full border border-slate-300 rounded-lg py-3 pl-10 pr-3 text-sm sm:text-base outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            {/* Password */}

            <div>
              <label className="block mb-2 text-sm font-semibold text-slate-700">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  minLength={6}
                  autoComplete="new-password"
                  className="w-full border border-slate-300 rounded-lg py-3 pl-10 pr-3 text-sm sm:text-base outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition"
                  placeholder="Minimum 6 characters"
                />
              </div>

              <p className="text-xs text-slate-400 mt-2">
                Password must contain at least 6 characters.
              </p>
            </div>

            {/* Register Button */}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-700 text-white py-3 rounded-lg font-semibold text-sm sm:text-base hover:bg-blue-800 active:scale-[0.98] transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Creating Account..." : "Register"}
            </button>

          </form>

          {/* Login Link */}

          <p className="text-center mt-6 text-sm sm:text-base text-slate-600">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-blue-700 font-bold hover:underline"
            >
              Login
            </Link>
          </p>

        </div>

        {/* Back to Home */}

        <Link
          to="/"
          className="flex justify-center items-center gap-2 text-sm text-slate-500 hover:text-blue-700 mt-6 transition"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>

        <p className="text-center text-xs text-slate-400 mt-5">
          © 2026 InfraCare. All rights reserved.
        </p>

      </div>
    </div>
  );
}
