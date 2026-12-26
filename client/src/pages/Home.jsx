
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const slides = [
  {
    image: "/images/road-streetlight.jpg",
    title: "Build Safer Roads Together",
    description:
      "Report damaged roads and street light problems to make our community safer."
  },
  {
    image: "/images/waterleakage.jpg",
    title: "Stop Water Leakage",
    description:
      "Report water leakage and help protect our valuable water resources."
  },
  {
    image: "/images/waste.jpg",
    title: "Keep Our City Clean",
    description:
      "Report waste management issues and help create a cleaner environment."
  }
];

function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

useEffect(() => {
  const timer = setInterval(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, 4000);

  return () => clearInterval(timer);
}, []);
  return (
    <div className="min-h-screen bg-slate-50">

      {/* Navbar */}
      <nav className="bg-white shadow-md px-8 py-5 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-700">
          InfraCare
        </h1>

        <div className="flex gap-6 items-center">
          <a href="#home" className="hover:text-blue-600">Home</a>
          <a href="#about" className="hover:text-blue-600">About</a>
          <Link to="/login" className="hover:text-blue-600">Login</Link>
          <Link
            to="/register"
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
          >
            Register
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      {/* Hero Image Slider */}

<section
  id="home"
  className="relative h-[550px] md:h-[650px] overflow-hidden bg-slate-900"
>

  {/* Background Image */}

  {slides.map((slide, index) => (
    <img
      key={index}
      src={slide.image}
      alt={slide.title}
      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
        currentSlide === index ? "opacity-100" : "opacity-0"
      }`}
    />
  ))}

  {/* Dark Overlay */}

  <div className="absolute inset-0 bg-black/50"></div>

  {/* Content */}

  <div className="relative z-10 h-full flex items-center justify-center text-center px-6">

    <div className="max-w-3xl text-white">

      <h2 className="text-4xl md:text-6xl font-bold mb-6">
        {slides[currentSlide].title}
      </h2>

      <p className="text-lg md:text-xl mb-8 text-slate-100">
        {slides[currentSlide].description}
      </p>

      <Link
        to="/login"
        className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold shadow-lg transition"
      >
        Report an Issue →
      </Link>

    </div>

  </div>

  {/* Previous Button */}

  <button
    onClick={() =>
      setCurrentSlide(
        (currentSlide - 1 + slides.length) % slides.length
      )
    }
    className="absolute left-5 top-1/2 -translate-y-1/2 z-20 bg-white/30 hover:bg-white/60 text-white text-3xl w-12 h-12 rounded-full"
  >
    ‹
  </button>

  {/* Next Button */}

  <button
    onClick={() =>
      setCurrentSlide(
        (currentSlide + 1) % slides.length
      )
    }
    className="absolute right-5 top-1/2 -translate-y-1/2 z-20 bg-white/30 hover:bg-white/60 text-white text-3xl w-12 h-12 rounded-full"
  >
    ›
  </button>

  {/* Navigation Dots */}

  <div className="absolute bottom-8 left-0 right-0 z-20 flex justify-center gap-3">

    {slides.map((_, index) => (
      <button
        key={index}
        onClick={() => setCurrentSlide(index)}
        className={`h-3 rounded-full transition-all ${
          currentSlide === index
            ? "bg-white w-9"
            : "bg-white/50 w-3"
        }`}
      />
    ))}

  </div>

</section>
      {/* Categories */}
      <section className="py-16 px-8">
        <h2 className="text-3xl font-bold text-center mb-10">
          Report Infrastructure Issues
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {[
            ["🛣️", "Road Damage"],
            ["💡", "Street Light"],
            ["🚰", "Water Supply"],
            ["🗑️", "Waste Management"]
          ].map(([icon, title]) => (
            <div
              key={title}
              className="bg-white p-8 rounded-xl shadow hover:shadow-lg text-center"
            >
              <div className="text-4xl mb-4">{icon}</div>
              <h3 className="text-xl font-semibold">{title}</h3>
            </div>
          ))}

        </div>
      </section>

      {/* How it works */}
      <section id="about" className="bg-white py-16 px-8">
        <h2 className="text-3xl font-bold text-center mb-12">
          How It Works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">

          <div className="p-6">
            <div className="text-4xl mb-4">📝</div>
            <h3 className="font-bold text-xl mb-3">1. Report</h3>
            <p className="text-slate-600">
              Submit infrastructure complaints with details and photos.
            </p>
          </div>

          <div className="p-6">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="font-bold text-xl mb-3">2. Track</h3>
            <p className="text-slate-600">
              Track your complaint and check its progress.
            </p>
          </div>

          <div className="p-6">
            <div className="text-4xl mb-4">✅</div>
            <h3 className="font-bold text-xl mb-3">3. Resolve</h3>
            <p className="text-slate-600">
              Authorities review and resolve reported issues.
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white text-center py-6">
        <p>© 2026 InfraCare. All Rights Reserved.</p>
        <p className="text-slate-400 mt-2">
          Together for a Better Community.
        </p>
      </footer>

    </div>
  );
}

export default Home;
