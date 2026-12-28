
import React, { useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import MapPicker from "../components/MapPicker";
import { MapPin, ArrowLeft, ImagePlus, FileText } from "lucide-react";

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
    <div className="min-h-screen bg-slate-100 px-3 py-5 sm:px-6 sm:py-8 lg:px-10">

      <div className="max-w-3xl mx-auto">

        {/* Back Button */}
        <Link
          to="/citizen-dashboard"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium text-sm sm:text-base mb-5"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        {/* Main Form Card */}
        <div className="bg-white p-4 sm:p-6 md:p-8 lg:p-10 rounded-2xl shadow-md border border-slate-100">

          {/* Heading */}
          <div className="mb-7 sm:mb-8">

            <div className="flex items-center gap-3 mb-4">

              <div className="bg-blue-100 text-blue-700 p-3 rounded-xl">
                <FileText size={25} />
              </div>

              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
                  Submit a Complaint
                </h1>

                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  InfraCare - Public Infrastructure Reporting
                </p>
              </div>

            </div>

            <p className="text-slate-500 text-sm sm:text-base">
              Report public infrastructure problems in your area.
              Help us make your community safer.
            </p>

          </div>

          {/* Complaint Form */}
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Complaint Title */}
            <div>
              <label className="block font-semibold text-slate-700 mb-2 text-sm sm:text-base">
                Complaint Title
              </label>

              <input
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter complaint title"
                className="w-full border border-slate-300 rounded-lg px-4 py-3 text-sm sm:text-base outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                required
              />
            </div>

            {/* Category */}
            <div>
              <label className="block font-semibold text-slate-700 mb-2 text-sm sm:text-base">
                Issue Category
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-lg px-4 py-3 text-sm sm:text-base bg-white outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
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

            {/* Description */}
            <div>
              <label className="block font-semibold text-slate-700 mb-2 text-sm sm:text-base">
                Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="5"
                placeholder="Describe the problem in detail..."
                className="w-full border border-slate-300 rounded-lg px-4 py-3 text-sm sm:text-base outline-none resize-y focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                required
              />
            </div>

            {/* Location */}
            <div>

              <label className="block font-semibold text-slate-700 mb-2 text-sm sm:text-base">
                Complaint Location
              </label>

              <input
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
                className="w-full border border-slate-300 rounded-lg px-4 py-3 text-sm sm:text-base outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                placeholder="Enter location"
              />

              {/* Current Location Button */}
              <button
                type="button"
                onClick={getLocation}
                className="inline-flex items-center justify-center gap-2 mt-3 px-4 py-3 bg-blue-50 text-blue-700 rounded-lg font-semibold text-sm hover:bg-blue-100 transition w-full sm:w-auto"
              >
                <MapPin size={18} />
                Use My Current Location
              </button>

              {/* Map Section */}
              <div className="mt-5">

                <div className="mb-3">
                  <h3 className="font-semibold text-slate-700 text-sm sm:text-base">
                    Select Location on Map
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Select the exact location of the infrastructure problem.
                  </p>
                </div>

                <div className="w-full overflow-hidden rounded-xl border border-slate-200">
                  <MapPicker
                    onLocationSelect={(coords) => {
                      setFormData((prev) => ({
                        ...prev,
                        latitude: coords.latitude,
                        longitude: coords.longitude,
                        location:
                          coords.location ||
                          `${coords.latitude.toFixed(5)}, ${coords.longitude.toFixed(5)}`,
                      }));
                    }}
                  />
                </div>

              </div>

            </div>

            {/* Image Upload */}
            <div>

              <label className="block font-semibold text-slate-700 mb-2 text-sm sm:text-base">
                Upload Complaint Image
              </label>

              <div className="border-2 border-dashed border-slate-300 rounded-xl p-4 sm:p-6 text-center bg-slate-50 hover:border-blue-400 transition">

                <ImagePlus
                  size={32}
                  className="mx-auto text-blue-500 mb-3"
                />

                <p className="text-sm text-slate-600 mb-3">
                  Upload a photo showing the infrastructure problem.
                </p>

                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImage(e.target.files[0] || null)}
                  className="w-full text-xs sm:text-sm text-slate-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-blue-600 file:text-white file:font-medium hover:file:bg-blue-700"
                  required
                />

                {image && (
                  <p className="text-green-700 text-sm font-medium mt-3 break-words">
                    Selected: {image.name}
                  </p>
                )}

              </div>

            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 sm:py-4 rounded-lg font-semibold text-sm sm:text-base hover:bg-blue-700 active:scale-[0.99] transition disabled:bg-gray-400 disabled:cursor-not-allowed shadow-sm"
            >
              {loading ? "Submitting..." : "Submit Complaint"}
            </button>

          </form>

        </div>

        {/* Footer */}
        <p className="text-center text-slate-400 text-xs sm:text-sm mt-6">
          © {new Date().getFullYear()} InfraCare. All Rights Reserved.
        </p>

      </div>

    </div>
  );
}

export default SubmitComplaint;
