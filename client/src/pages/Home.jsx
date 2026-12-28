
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
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      (prev - 1 + slides.length) % slides.length
    );
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-slate-50">

      {/* Navbar */}
      <nav className="relative z-30 bg-white shadow-md px-4 sm:px-6 lg:px-10 py-4">

        <div className="flex justify-between items-center">

          <h1 className="text-xl sm:text-2xl font-bold text-blue-700">
            InfraCare
          </h1>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-5 lg:gap-8 items-center">
            <a href="#home" className="hover:text-blue-600 transition">
              Home
            </a>

            <a href="#about" className="hover:text-blue-600 transition">
              About
            </a>

            <Link to="/login" className="hover:text-blue-600 transition">
              Login
            </Link>

            <Link
              to="/register"
              className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Register
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-2xl text-blue-700 p-2"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

        </div>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <div className="md:hidden flex flex-col gap-4 pt-5 pb-3 border-t mt-4">

            <a
              href="#home"
              onClick={() => setMenuOpen(false)}
              className="hover:text-blue-600"
            >
              Home
            </a>

            <a
              href="#about"
              onClick={() => setMenuOpen(false)}
              className="hover:text-blue-600"
            >
              About
            </a>

            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="hover:text-blue-600"
            >
              Login
            </Link>

            <Link
              to="/register"
              onClick={() => setMenuOpen(false)}
              className="bg-blue-600 text-white px-5 py-2 rounded-lg text-center hover:bg-blue-700"
            >
              Register
            </Link>

          </div>
        )}

      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative h-[480px] sm:h-[550px] md:h-[650px] overflow-hidden bg-slate-900"
      >

        {/* Background Images */}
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

        <div className="absolute inset-0 bg-black/50"></div>

        {/* Hero Content */}
        <div className="relative z-10 h-full flex items-center justify-center text-center px-5 sm:px-8">

          <div className="max-w-3xl text-white">

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-5 sm:mb-6 leading-tight">
              {slides[currentSlide].title}
            </h2>

            <p className="text-base sm:text-lg md:text-xl mb-7 sm:mb-8 text-slate-100 leading-relaxed">
              {slides[currentSlide].description}
            </p>

            <Link
              to="/login"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold shadow-lg transition"
            >
              Report an Issue →
            </Link>

          </div>

        </div>

        {/* Previous Button */}
        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 z-20 bg-white/30 hover:bg-white/60 text-white text-2xl sm:text-3xl w-9 h-9 sm:w-12 sm:h-12 rounded-full"
        >
          ‹
        </button>

        {/* Next Button */}
        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 z-20 bg-white/30 hover:bg-white/60 text-white text-2xl sm:text-3xl w-9 h-9 sm:w-12 sm:h-12 rounded-full"
        >
          ›
        </button>

        {/* Navigation Dots */}
        <div className="absolute bottom-6 sm:bottom-8 left-0 right-0 z-20 flex justify-center gap-3">

          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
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
      <section className="py-12 sm:py-16 px-4 sm:px-8 lg:px-12">

        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-10">
          Report Infrastructure Issues
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">

          {[
            ["🛣️", "Road Damage"],
            ["💡", "Street Light"],
            ["🚰", "Water Supply"],
            ["🗑️", "Waste Management"]
          ].map(([icon, title]) => (
            <div
              key={title}
              className="bg-white p-6 sm:p-8 rounded-xl shadow hover:shadow-lg text-center transition"
            >
              <div className="text-4xl mb-4">{icon}</div>
              <h3 className="text-lg sm:text-xl font-semibold">
                {title}
              </h3>
            </div>
          ))}

        </div>

      </section>

      {/* How It Works */}
      <section
        id="about"
        className="bg-white py-12 sm:py-16 px-4 sm:px-8 lg:px-12"
      >

        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-9 sm:mb-12">
          How It Works
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 text-center">

          <div className="p-5 sm:p-6">
            <div className="text-4xl mb-4">📝</div>
            <h3 className="font-bold text-lg sm:text-xl mb-3">
              1. Report
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Submit infrastructure complaints with details and photos.
            </p>
          </div>

          <div className="p-5 sm:p-6">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="font-bold text-lg sm:text-xl mb-3">
              2. Track
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Track your complaint and check its progress.
            </p>
          </div>

          <div className="p-5 sm:p-6">
            <div className="text-4xl mb-4">✅</div>
            <h3 className="font-bold text-lg sm:text-xl mb-3">
              3. Resolve
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Authorities review and resolve reported issues.
            </p>
          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white text-center py-6 px-4">

        <p className="text-sm sm:text-base">
          © 2026 InfraCare. All Rights Reserved.
        </p>

        <p className="text-slate-400 mt-2 text-sm">
          Together for a Better Community.
        </p>

      </footer>

    </div>
  );
}

export default Home;
