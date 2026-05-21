import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);

    // Smooth scroll for anchor links
    const links = document.querySelectorAll('a[href^="#"]');
    const handleClick = (e) => {
      e.preventDefault();
      const target = document.querySelector(
        e.currentTarget.getAttribute("href")
      );
      if (target) target.scrollIntoView({ behavior: "smooth" });
    };
    links.forEach((link) => link.addEventListener("click", handleClick));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      links.forEach((link) => link.removeEventListener("click", handleClick));
    };
  }, []);

  return (
    <div className="bg-white text-gray-900">
      {/* Navbar */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled ? "bg-white shadow-md" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          {/* Logo left */}
          <h1
            className={`text-2xl font-bold tracking-wider ${
              scrolled ? "text-gray-800" : "text-white"
            }`}
          >
            QUIZS
          </h1>
          {/* Links right */}
          <div className="hidden md:flex items-center space-x-8 font-medium">
            <a
              href="#home"
              className={`transition ${
                scrolled
                  ? "text-gray-800 hover:text-indigo-600"
                  : "text-white"
              }`}
            >
              Home
            </a>
            <a
              href="#about"
              className={`transition ${
                scrolled
                  ? "text-gray-800 hover:text-indigo-600"
                  : "text-white"
              }`}
            >
              About
            </a>
            <a
              href="#contact"
              className={`transition ${
                scrolled
                  ? "text-gray-800 hover:text-indigo-600"
                  : "text-white"
              }`}
            >
              Contact Us
            </a>
            <Link
              to="/auth"
              className={`ml-4 px-4 py-2 rounded-full font-medium border transition ${
                scrolled
                  ? "border-gray-400 text-gray-800 hover:border-indigo-600 hover:text-indigo-600"
                  : "border-white text-white hover:bg-white hover:text-gray-900"
              }`}
            >
              Login
            </Link>
          </div>
          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <button
              onClick={() => setNavOpen(!navOpen)}
              className={`inline-flex items-center p-2 ${
                scrolled ? "text-gray-900" : "text-white"
              } hover:text-indigo-400 focus:outline-none`}
              aria-label="Open menu"
            >
              <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </button>
          </div>
        </div>
        {/* Mobile Menu */}
        {navOpen && (
          <div className={`md:hidden bg-white shadow-lg px-6 py-4`}>
            <a
              href="#home"
              className="block py-2 text-gray-800 hover:text-indigo-600"
              onClick={() => setNavOpen(false)}
            >
              Home
            </a>
            <a
              href="#about"
              className="block py-2 text-gray-800 hover:text-indigo-600"
              onClick={() => setNavOpen(false)}
            >
              About
            </a>
            <a
              href="#contact"
              className="block py-2 text-gray-800 hover:text-indigo-600"
              onClick={() => setNavOpen(false)}
            >
              Contact Us
            </a>
            <Link
              to="/auth"
              className="block py-2 text-gray-800 hover:text-indigo-600"
              onClick={() => setNavOpen(false)}
            >
              Login
            </Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative h-screen flex items-center justify-center text-center text-white"
      >
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="https://media.istockphoto.com/id/1398690866/photo/the-inscription-quiz-on-wooden-blocks-other-blocks-with-question-marks-the-concept-of.jpg?s=612x612&w=0&k=20&c=d-gj_DzY88N3PV0acdnAlpPqTJ-I9bI75nJNmCIakHM="
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        </div>

        {/* Hero Content */}
        <motion.div
          className="relative z-10 max-w-3xl px-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
            Practice! Compete! Improve! <span className="text-indigo-400">QUIZS</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8">
            Practice quizzes across aptitude, coding, reasoning, languages, and more.<br />
            QUIZS helps you master concepts with interactive practice, instant feedback, and personal progress tracking.
          </p>
          {/* Buttons */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <Link
              to="/auth"
              className="bg-black border border-white text-white px-6 py-3 rounded-full hover:bg-gray-900 transition font-medium"
            >
              Login
            </Link>
            <Link
              to="/home-demo"
              className="bg-indigo-500 px-6 py-3 rounded-full hover:bg-indigo-600 transition font-medium"
            >
              Explore as Guest
            </Link>
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gray-50 text-gray-800">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-4xl font-bold mb-6">About QUIZS</h2>
            <p className="text-lg leading-relaxed">
              QUIZS is your all-in-one quiz and practice platform for students, professionals, and learners of every level.
              Access well-crafted quizzes in math, science, programming, aptitude, logical reasoning, general knowledge, and English.
              Enjoy competitive leaderboards, topic-based challenges, instant solutions, and detailed analytics for true progress.
            </p>
          </motion.div>

          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <img
              src="https://images.unsplash.com/photo-1513258496099-48168024aec0?fit=crop&w=600&q=80"
              alt="QUIZS - Practice Platform"
              className="rounded-2xl shadow-lg"
            />
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <motion.footer
        id="contact"
        className="bg-gray-900 text-white py-10 text-center"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
        <p>Email: support@quizs.com</p>
        <p>Phone: +91 98765 43210</p>
        <div className="mt-6 text-sm text-gray-400">
          © {new Date().getFullYear()} QUIZS. All rights reserved.
        </div>
      </motion.footer>
    </div>
  );
}
