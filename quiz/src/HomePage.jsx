import { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  FaUserCircle,
  FaHome,
  FaBook,
  FaInfoCircle,
  FaBars,
  FaTimes,
} from "react-icons/fa";

import aptitudeImg from "./assets/aptitude.jpg";
import codingImg from "./assets/coding.jpg";
import cLangImg from "./assets/c_lang.jpg";
import pythonImg from "./assets/python.jpg";
import mathsImg from "./assets/maths.jpg";
import logicalImg from "./assets/logical.jpg";
import englishImg from "./assets/english.jpg";
import scienceImg from "./assets/physics.jpg";
import historyImg from "./assets/history.jpg";
import gkImg from "./assets/gk.jpg";
import javaImg from "./assets/java.jpg";
import techImg from "./assets/bio.jpg";

const quizTopics = [
  { name: "Aptitude", color: "bg-indigo-100 text-indigo-700", img: aptitudeImg },
  { name: "Coding", color: "bg-green-100 text-green-700", img: codingImg },
  { name: "C Language", color: "bg-blue-100 text-blue-700", img: cLangImg },
  { name: "Python", color: "bg-yellow-100 text-yellow-700", img: pythonImg },
  { name: "Maths", color: "bg-pink-100 text-pink-700", img: mathsImg },
  { name: "Logical Reasoning", color: "bg-red-100 text-red-700", img: logicalImg },
  { name: "English Grammar", color: "bg-purple-100 text-purple-700", img: englishImg },
  { name: "Science", color: "bg-teal-100 text-teal-700", img: scienceImg },
  { name: "History", color: "bg-orange-100 text-orange-700", img: historyImg },
  { name: "General Knowledge", color: "bg-gray-100 text-gray-700", img: gkImg },
  { name: "Java", color: "bg-lime-100 text-lime-700", img: javaImg },
  { name: "Biology", color: "bg-cyan-100 text-cyan-700", img: techImg },
];

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("home");
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [navbarOpen, setNavbarOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState(null);
  const [alertType, setAlertType] = useState("info");
  const cancelAlertTimeout = useRef(null);

  const navigate = useNavigate();
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const isDemo = queryParams.get("demo") === "true";

  const userEmail = localStorage.getItem("quizUser");
  const userName = localStorage.getItem("quizName");

  useEffect(() => {
    function handleClickOutside(e) {
      if (!e.target.closest("#user-dropdown") && !e.target.closest("#user-icon")) {
        setUserDropdownOpen(false);
      }
    }
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  useEffect(() => {
    if (alertMessage) {
      if (cancelAlertTimeout.current) clearTimeout(cancelAlertTimeout.current);
      cancelAlertTimeout.current = setTimeout(() => {
        setAlertMessage(null);
      }, 4000);
    }
  }, [alertMessage]);

  const showAlert = (message, type = "info") => {
    setAlertMessage(message);
    setAlertType(type);
  };

  const handleLogout = () => {
    localStorage.removeItem("quizUser");
    localStorage.removeItem("quizName");
    setUserDropdownOpen(false);
    showAlert("You have been logged out.", "success");
    navigate("/auth");
  };

  useEffect(() => {
    async function fetchQuizHistory() {
      if (!userEmail) {
        setAlertMessage(null);
        return setQuizHistory([]);
      }
      try {
        const resp = await fetch(
          `http://localhost:5000/api/quiz-history/${encodeURIComponent(userEmail)}`
        );
        if (!resp.ok) throw new Error(`Failed to fetch: ${resp.status}`);
        const data = await resp.json();
        if (Array.isArray(data)) {
          const filtered = data.filter(
            (d) => typeof d.score === "number" && d.score >= 0 && d.score <= 100
          );
          setQuizHistory(filtered);
        } else setQuizHistory([]);
      } catch (err) {
        showAlert("Failed to load quiz history.", "error");
        setQuizHistory([]);
      }
    }
    if (activeTab === "progress") fetchQuizHistory();
  }, [activeTab, userEmail]);

  const [quizHistory, setQuizHistory] = useState([]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this history?")) return;
    try {
      const resp = await fetch(`http://localhost:5000/api/quiz-history/${id}`, {
        method: "DELETE",
      });
      if (!resp.ok) throw new Error("Delete failed");
      setQuizHistory((prev) => prev.filter((item) => item._id !== id));
      showAlert("Quiz history deleted successfully.", "success");
    } catch (err) {
      showAlert("Failed to delete quiz history.", "error");
    }
  };

  const filteredTopics = quizTopics.filter((topic) =>
    topic.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleCardClick = (topicName) => {
    if (isDemo) {
      showAlert("Please login to start the quiz.", "info");
    } else {
      navigate(`/quiz/${topicName}`);
    }
  };

  return (
    <>
      <div className="flex flex-col min-h-screen">
        {/* Navbar */}
        <nav className="sticky top-0 z-50 w-full bg-blue-700 bg-opacity-90 backdrop-blur-md border-b border-blue-900 shadow-md">
          <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
            {/* Left: Brand */}
            <div className="flex items-center">
              <button
                onClick={() => {
                  setActiveTab("home");
                  navigate("/");
                }}
                className="text-white text-3xl font-extrabold tracking-wide"
              >
                QUIZS
              </button>
            </div>
            {/* Right: Menu & User */}
            <div className="flex items-center space-x-4">
              {/* Desktop Menu */}
              <div className="hidden md:flex items-center space-x-4">
                <button
                  onClick={() => setActiveTab("home")}
                  className={`flex items-center gap-2 font-semibold px-3 py-2 rounded-md ${
                    activeTab === "home" ? "bg-blue-900 text-white" : "text-gray-200 hover:text-white hover:bg-blue-800"
                  }`}
                >
                  <FaHome /> Home
                </button>
                <button
                  onClick={() => setActiveTab("progress")}
                  className={`flex items-center gap-2 font-semibold px-3 py-2 rounded-md ${
                    activeTab === "progress" ? "bg-blue-900 text-white" : "text-gray-200 hover:text-white hover:bg-blue-800"
                  }`}
                >
                  <FaBook /> Progress
                </button>
                <button
                  onClick={() => setActiveTab("about")}
                  className={`flex items-center gap-2 font-semibold px-3 py-2 rounded-md ${
                    activeTab === "about" ? "bg-blue-900 text-white" : "text-gray-200 hover:text-white hover:bg-blue-800"
                  }`}
                >
                  <FaInfoCircle /> About
                </button>
              </div>
              {/* User/ Login */}
              <div className="relative">
                {userEmail && !isDemo ? (
                  <>
                    <button
                      id="user-icon"
                      onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                      className="relative focus:outline-none focus:ring-2 focus:ring-white rounded-full"
                    >
                      <FaUserCircle className="text-white w-9 h-9" />
                    </button>
                    {userDropdownOpen && (
                      <div
                        id="user-dropdown"
                        className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-lg border border-gray-300 p-4 text-gray-700 font-medium select-none"
                      >
                        <div className="mb-4">
                          <p className="text-lg font-bold truncate">{userName || "User"}</p>
                          <p className="text-sm text-gray-500 truncate">{userEmail}</p>
                        </div>
                        <button
                          onClick={handleLogout}
                          className="w-full py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition font-semibold"
                        >
                          Logout
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    to="/auth"
                    className="py-2 px-4 bg-blue-600 text-white rounded-md font-semibold hover:bg-blue-800 transition"
                  >
                    Login
                  </Link>
                )}
              </div>
              {/* Mobile Toggle Button */}
              <div className="md:hidden">
                <button
                  onClick={() => setNavbarOpen(!navbarOpen)}
                  className="text-white focus:outline-none"
                >
                  {navbarOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
                </button>
              </div>
            </div>
          </div>
          {/* Mobile Menu */}
          {navbarOpen && (
            <div className="md:hidden bg-blue-700 text-white flex flex-col space-y-3 p-4">
              <button
                onClick={() => {
                  setActiveTab("home");
                  setNavbarOpen(false);
                }}
                className="flex items-center gap-2 hover:bg-blue-800 rounded-md p-2"
              >
                <FaHome /> Home
              </button>
              <button
                onClick={() => {
                  setActiveTab("progress");
                  setNavbarOpen(false);
                }}
                className="flex items-center gap-2 hover:bg-blue-800 rounded-md p-2"
              >
                <FaBook /> Progress
              </button>
              <button
                onClick={() => {
                  setActiveTab("about");
                  setNavbarOpen(false);
                }}
                className="flex items-center gap-2 hover:bg-blue-800 rounded-md p-2"
              >
                <FaInfoCircle /> About
              </button>
              {userEmail && !isDemo ? (
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 hover:bg-blue-800 rounded-md p-2"
                >
                  <FaUserCircle /> Logout
                </button>
              ) : (
                <Link
                  to="/auth"
                  className="flex items-center gap-2 hover:bg-blue-800 rounded-md p-2"
                >
                  <FaUserCircle /> Login
                </Link>
              )}
            </div>
          )}
        </nav>

        {/* Alert box */}
        {alertMessage && (
          <div
            className={`fixed bottom-5 right-5 px-5 py-3 rounded-lg shadow-lg max-w-xs text-white font-semibold z-50 ${
              alertType === "success"
                ? "bg-green-600"
                : alertType === "error"
                ? "bg-red-600"
                : "bg-blue-600"
            }`}
          >
            {alertMessage}
          </div>
        )}

        {/* Main content */}
        <main className="flex-grow max-w-7xl mx-auto px-4 py-10 w-full">
          {/* Home Tab */}
          {activeTab === "home" && (
            <>
              <h2 className="text-4xl font-extrabold text-center text-blue-800 mb-12 drop-shadow-lg">
                Explore a Variety of Quizzes <span className="ml-2 animate-bounce">🚀</span>
              </h2>
              <div className="max-w-4xl mx-auto mb-8">
                <input
                  type="text"
                  placeholder="Search quizzes..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-full border border-gray-300 px-5 py-3 text-lg shadow focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
                {filteredTopics.length === 0 ? (
                  <p className="col-span-full text-center text-gray-600 font-semibold text-lg">
                    No quizzes found.
                  </p>
                ) : (
                  filteredTopics.map((topic) => (
                    <div
                      key={topic.name}
                      onClick={() => handleCardClick(topic.name)}
                      className={`cursor-pointer select-none rounded-3xl overflow-hidden shadow-lg transition-transform transform hover:scale-105 ${topic.color}`}
                    >
                      <img
                        src={topic.img}
                        alt={topic.name}
                        className="w-full h-40 object-cover"
                        draggable={false}
                      />
                      <div className="text-center py-4 font-bold text-lg text-gray-900">
                        {topic.name} {isDemo && <span className="text-sm font-normal text-gray-700 ml-1">(Login to Start)</span>}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </>
          )}

          {/* Progress Tab */}
          {activeTab === "progress" && (
            <section className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-blue-800 mb-6 text-center">
                Your Quiz Progress
              </h2>
              {quizHistory.length > 0 ? (
                quizHistory.map(({ _id, quizType, score, time }) => (
                  <div
                    key={_id}
                    className="bg-white rounded-xl shadow-md p-4 mb-4 border border-gray-200 flex justify-between items-center"
                  >
                    <div className="w-full mr-4">
                      <div className="flex justify-between mb-1 font-semibold text-gray-700">
                        <span>{quizType}</span>
                        <span>{score}%</span>
                      </div>
                      <div className="bg-gray-300 rounded-full h-5 w-full overflow-hidden">
                        <div
                          className={`h-5 transition-all duration-500 ${
                            score < 70 ? "bg-red-500" : "bg-blue-600"
                          }`}
                          style={{ width: `${score}%` }}
                        />
                      </div>
                      <div className="text-sm text-gray-500 mt-1">
                        Attempted on {new Date(time).toLocaleString()}
                      </div>
                    </div>
                    <button
                      onClick={() => handleDelete(_id)}
                      className="text-red-600 hover:text-red-800 font-bold rounded-md focus:outline-none focus:ring-2 focus:ring-red-400 px-3 py-2 border border-red-600 hover:bg-red-100 transition"
                      aria-label="Delete quiz history"
                      title="Delete this entry"
                    >
                      Delete
                    </button>
                  </div>
                ))
              ) : (
                <p className="text-center text-gray-600 font-semibold text-lg">No quiz history available.</p>
              )}
            </section>
          )}

          {/* About Tab */}
          {activeTab === "about" && (
            <section className="max-w-4xl mx-auto prose prose-blue">
  <h2>
    <center>About QUIZS 🚀</center>
  </h2>
  <p>
    QUIZS is your all-in-one quiz platform, crafted for both students and professionals who want to master core subjects, prepare for placements, or simply challenge themselves daily. Dive into a vibrant learning experience with practice tests, topic-wise challenges, and instant feedback.
  </p>

  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 my-8">
    <div className="bg-indigo-50 rounded-xl shadow p-5 flex flex-col h-full">
      <div className="text-3xl mb-2">🧠</div>
      <div className="font-bold mb-1">Aptitude & Reasoning</div>
      <div className="text-blue-900">Sharpen your problem-solving and logic skills with advanced practice sets.</div>
    </div>
    <div className="bg-green-50 rounded-xl shadow p-5 flex flex-col h-full">
      <div className="text-3xl mb-2">💻</div>
      <div className="font-bold mb-1">Programming Practice</div>
      <div className="text-blue-900">Test your coding skills in C, Java, Python, and more – from basics to advanced problems.</div>
    </div>
    <div className="bg-yellow-50 rounded-xl shadow p-5 flex flex-col h-full">
      <div className="text-3xl mb-2">📚</div>
      <div className="font-bold mb-1">GK & Trivia</div>
      <div className="text-blue-900">Explore quizzes on history, science, sports, and world facts to boost your knowledge.</div>
    </div>
    <div className="bg-pink-50 rounded-xl shadow p-5 flex flex-col h-full">
      <div className="text-3xl mb-2">🚩</div>
      <div className="font-bold mb-1">Progress Tracking</div>
      <div className="text-blue-900">Monitor your growth with instant feedback and visual analytics on your quiz journey.</div>
    </div>
  </div>

  <p>
    Join QUIZS to unlock a world of interactive quizzes! Create your own challenges, compete with friends, and earn badges as you learn. Make every day a new opportunity for self-improvement.
  </p>
</section>

          )}
        </main>

        {/* Footer */}
        <footer className="bg-blue-700 text-white text-center py-6 mt-auto">
          <p>© 2025 QUIZS. All rights reserved.</p>
          <p>
           
          </p>
        </footer>
      </div>
    </>
  );
}
