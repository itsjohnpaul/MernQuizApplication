import { motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      setMsg("Please enter a valid email");
      return;
    }
    if (form.password.length < 8) {
      setMsg("Password must be at least 8 characters");
      return;
    }
    if (!isLogin && form.password !== form.confirmPassword) {
      setMsg("Passwords do not match");
      return;
    }

    try {
      if (!isLogin) {
        const res = await fetch("http://localhost:5000/api/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fullName: form.fullName,
            email: form.email,
            password: form.password,
          }),
        });
        const data = await res.json();
        setMsg(data.message || data.error || "");
        if (data.message === "User registered successfully") {
          localStorage.setItem("quizUser", form.email);
          localStorage.setItem("quizName", form.fullName);
          setForm({ fullName: "", email: "", password: "", confirmPassword: "" });
          navigate("/home");
        }
      } else {
        const res = await fetch("http://localhost:5000/api/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: form.email,
            password: form.password,
          }),
        });
        const data = await res.json();
        setMsg(data.message || data.error || "");
        if (data.message === "Login successful") {
          localStorage.setItem("quizUser", data.email || form.email);
          localStorage.setItem("quizName", data.fullName || "User");
          navigate("/home");
        }
      }
    } catch (err) {
      setMsg("Something went wrong, please try again");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative px-6 bg-gray-50">
      {/* Go to Home Link */}
      <button
        onClick={() => navigate("/")}
        className="absolute top-8 left-8 z-20 text-white bg-indigo-600 px-5 py-2 rounded-full font-semibold shadow hover:bg-indigo-800 transition"
        title="Go to Home"
      >
        Go to Home
      </button>

      {/* Background and overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://media.istockphoto.com/id/1398690866/photo/the-inscription-quiz-on-wooden-blocks-other-blocks-with-question-marks-the-concept-of.jpg?s=612x612&w=0&k=20&c=d-gj_DzY88N3PV0acdnAlpPqTJ-I9bI75nJNmCIakHM="
          alt="Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
      </div>

      <motion.div
        className="bg-white bg-opacity-10 backdrop-blur-sm backdrop-opacity-40 rounded-2xl shadow-xl p-10 max-w-md w-full border border-gray-200 relative z-10"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-3xl font-bold text-center mb-6 text-white">
          {isLogin ? "Login" : "Register an Account"}
        </h1>

        {msg && <div className="mb-4 text-center text-red-500">{msg}</div>}

        <form className="space-y-5" onSubmit={handleSubmit}>
          {!isLogin && (
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={form.fullName}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-500 transition"
              required
            />
          )}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-500 transition"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-500 transition"
            required
          />
          {!isLogin && (
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={form.confirmPassword}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-500 transition"
              required
            />
          )}
          <button
            type="submit"
            className="w-full py-3 rounded-full bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
          >
            {isLogin ? "Login" : "Register"}
          </button>
        </form>

        <p className="mt-6 text-center text-white">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <button
            className="text-indigo-600 font-semibold hover:underline focus:outline-none"
            onClick={() => {
              setIsLogin(!isLogin);
              setMsg("");
            }}
          >
            {isLogin ? "Register" : "Login"}
          </button>
        </p>
      </motion.div>
    </div>
  );
}
