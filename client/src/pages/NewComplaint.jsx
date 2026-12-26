
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import { ArrowLeft, Upload, MapPin } from "lucide-react";
import MapPicker from "../components/MapPicker";

export default function NewComplaint() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    category: "",
    description: "",
    location: "",
    latitude: "",
    longitude: "",
  });

  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const getLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setForm((prev) => ({
          ...prev,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          location: `${position.coords.latitude}, ${position.coords.longitude}`,
        }));
      },
      () => setError("Unable to get location. Please enter it manually.")
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      let imageUrl = "";

      if (photo) {
        const imageData = new FormData();
        imageData.append("photo", photo);

        const uploadResponse = await API.post("/upload", imageData);
        imageUrl = uploadResponse.data.imageUrl;
      }

      await API.post("/complaints", {
        ...form,
        photo: imageUrl,
        latitude: form.latitude ? Number(form.latitude) : undefined,
        longitude: form.longitude ? Number(form.longitude) : undefined,
      });

      alert("Complaint submitted successfully!");
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Complaint submission failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <Link to="/dashboard" className="flex items-center gap-2 text-blue-700 mb-6">
          <ArrowLeft size={18} /> Back to Dashboard
        </Link>

        <div className="bg-white p-7 md:p-10 rounded-2xl shadow-sm">
          <h2 className="text-3xl font-bold text-slate-900">
            Report a Public Issue
          </h2>
          <p className="text-slate-500 mt-2">
            Provide the details of the infrastructure problem.
          </p>

          {error && (
            <p className="bg-red-100 text-red-700 p-3 rounded-lg mt-5">
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div>
              <label className="block font-medium mb-2">Complaint Title</label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                className="w-full border rounded-lg p-3"
                placeholder="Example: Damaged road near bus stop"
              />
            </div>

            <div>
              <label className="block font-medium mb-2">Category</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                required
                className="w-full border rounded-lg p-3 bg-white"
              >
                <option value="">Select Category</option>
                <option>Road Damage</option>
                <option>Street Light</option>
                <option>Drainage</option>
                <option>Water Leakage</option>
                <option>Garbage</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="block font-medium mb-2">Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                required
                rows="4"
                className="w-full border rounded-lg p-3"
                placeholder="Describe the issue..."
              />
            </div>

            <div>
              <label className="block font-medium mb-2">Photo</label>
              <label className="flex items-center justify-center gap-2 border-2 border-dashed rounded-lg p-6 cursor-pointer text-slate-500">
                <Upload size={20} />
                {photo ? photo.name : "Choose a photo"}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => setPhoto(e.target.files[0])}
                />
              </label>
            </div>
            <div>
              <label className="block font-medium mb-2">
                Complaint Location
              </label>

              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                required
                className="w-full border rounded-lg p-3"
                placeholder="Enter location"
              />

              <button
                type="button"
                onClick={getLocation}
                className="flex items-center gap-2 mt-3 text-blue-700 font-semibold"
              >
                <MapPin size={18} /> Use My Current Location
              </button>

              <div className="mt-5">
                <MapPicker
                  onLocationSelect={(coords) => {
                    setForm((prev) => ({
                      ...prev,
                      latitude: coords.latitude,
                      longitude: coords.longitude,
                      location: `${coords.latitude.toFixed(5)}, ${coords.longitude.toFixed(5)}`,
                    }));
                  }}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-700 text-white py-3 rounded-lg font-semibold disabled:opacity-50"
            >
              {loading ? "Submitting..." : "Submit Complaint"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
