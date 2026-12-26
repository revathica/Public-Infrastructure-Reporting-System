
import React, { useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import MapPicker from "../components/MapPicker";
import { MapPin } from "lucide-react";

function SubmitComplaint() {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    location: "",
    latitude: "",
    longitude: "",
  });

  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

 const getLocation = () => {
  if (!navigator.geolocation) {
    alert("Geolocation is not supported.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;

      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&accept-language=en`
        );

        const data = await response.json();
        const address = data.address || {};

        const placeName =
          address.village ||
          address.town ||
          address.city ||
          address.suburb ||
          address.municipality ||
          address.county ||
          data.display_name ||
          "Location not found";

        setFormData((prev) => ({
          ...prev,
          latitude: lat,
          longitude: lng,
          location: placeName,
        }));

      } catch (error) {
        console.error("Location error:", error);

        setFormData((prev) => ({
          ...prev,
          latitude: lat,
          longitude: lng,
          location: `${lat.toFixed(5)}, ${lng.toFixed(5)}`,
        }));
      }
    },
    () => alert("Unable to get your location.")
  );
};

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.title ||
      !formData.category ||
      !formData.description ||
      !formData.location
    ) {
      alert("Please fill all required fields.");
      return;
    }

    if (!image) {
      alert("Please upload a complaint photo.");
      return;
    }

    try {
      setLoading(true);

      const uploadData = new FormData();
      uploadData.append("photo", image);

      const uploadResponse = await API.post(
        "/upload",
        uploadData
      );

      const imageUrl = uploadResponse.data.imageUrl;

      await API.post("/complaints", {
        ...formData,
        photo: imageUrl,
        latitude: formData.latitude
          ? Number(formData.latitude)
          : undefined,
        longitude: formData.longitude
          ? Number(formData.longitude)
          : undefined,
      });

      alert("Complaint submitted successfully!");

      setFormData({
        title: "",
        category: "",
        description: "",
        location: "",
        latitude: "",
        longitude: "",
      });

      setImage(null);
      e.target.reset();

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Failed to submit complaint."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow">

        <Link
          to="/citizen-dashboard"
          className="text-blue-600 hover:underline"
        >
          ← Back to Dashboard
        </Link>

        <h1 className="text-3xl font-bold text-slate-800 mt-6 mb-2">
          Submit a Complaint
        </h1>

        <p className="text-slate-500 mb-8">
          Report public infrastructure problems in your area.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">

          <div>
            <label className="block font-medium mb-2">
              Complaint Title
            </label>
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter complaint title"
              className="w-full border rounded-lg p-3"
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-2">
              Issue Category
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
              required
            >
              <option value="">Select Category</option>
              <option value="Road Damage">Road Damage</option>
              <option value="Street Light">Street Light</option>
              <option value="Water Supply">Water Supply</option>
              <option value="Waste Management">Waste Management</option>
              <option value="Drainage">Drainage Problem</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block font-medium mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="5"
              placeholder="Describe the problem..."
              className="w-full border rounded-lg p-3"
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-2">
              Complaint Location
            </label>

            <input
              name="location"
              value={formData.location}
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
              <MapPin size={18} />
              Use My Current Location
            </button>

            <div className="mt-5">
              <MapPicker
                onLocationSelect={(coords) => {
                  setFormData((prev) => ({
                    ...prev,
                    latitude: coords.latitude,
                    longitude: coords.longitude,
                    location: coords.location || `${coords.latitude.toFixed(5)}, ${coords.longitude.toFixed(5)}`,
                  }));
                }}
              />
            </div>
          </div>

          <div>
            <label className="block font-medium mb-2">
              Upload Image
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              className="w-full border rounded-lg p-3"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400"
          >
            {loading ? "Submitting..." : "Submit Complaint"}
          </button>

        </form>
      </div>
    </div>
  );
}

export default SubmitComplaint;
