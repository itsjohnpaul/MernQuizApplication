import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const codingQuestions = [
  { question: "What does HTML stand for?", options: ["Hyper Type Markup Language", "Hotmail", "HyperText Markup Language", "Getting Markup Language"], answer: "HyperText Markup Language" },
  { question: "Which symbol is used for comments in JavaScript?", options: ["<!-- -->", "//", "#", "/* */"], answer: "//" },
  { question: "What is the output of: console.log(typeof [])?", options: ["array", "object", "undefined", "null"], answer: "object" },
  { question: "Which keyword declares a variable that cannot be re-assigned?", options: ["var", "const", "let", "function"], answer: "const" },
  { question: "Which function is used to parse a string to integer in JS?", options: ["parseInt()", "Int()", "parseInteger()", "stringToInt()"], answer: "parseInt()" },
  { question: "Which company developed JavaScript?", options: ["Microsoft", "Netscape", "Google", "Apple"], answer: "Netscape" },
  { question: "Which language runs in the browser?", options: ["Python", "C++", "JavaScript", "Java"], answer: "JavaScript" },
  { question: "What is React primarily used for?", options: ["Backend development", "Mobile apps only", "Building user interfaces", "Writing SQL queries"], answer: "Building user interfaces" },
  { question: "Which protocol is used for website communication?", options: ["FTP", "HTTP", "SMTP", "IDK"], answer: "HTTP" },
  { question: "Which tag is used for line break in HTML?", options: ["<lb>", "<break>", "<br>", "<hr>"], answer: "<br>" }
];

export default function CodingQuiz() {
  const navigate = useNavigate();
  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [isFinished, setIsFinished] = useState(false);

  const userEmail = localStorage.getItem("quizUser");

  useEffect(() => {
    if (!started || isFinished) return;
    if (timeLeft === 0) {
      handleNext();
      return;
    }
    const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, started, isFinished]);

  // Calculate percentage score to send to backend
  const percentageScore = Math.round((score / codingQuestions.length) * 100);

  // Send quiz result as a percentage score when finished
  useEffect(() => {
    if (isFinished && userEmail) {
      fetch("http://localhost:5000/api/quiz-result", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userEmail, quizType: "Coding", score: percentageScore }),
      });
    }
  }, [isFinished, percentageScore, userEmail]);

  const handleOptionSelect = (opt) => {
    setSelectedOption(opt);
  };

  const handleNext = () => {
    if (selectedOption === codingQuestions[currentIndex].answer) {
      setScore((s) => s + 1);
    }
    setSelectedOption("");
    setTimeLeft(15);
    if (currentIndex + 1 < codingQuestions.length) {
      setCurrentIndex((idx) => idx + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setScore(0);
    setIsFinished(false);
    setTimeLeft(15);
    setSelectedOption("");
  };

  const funnyQuotes = [
    "Code quiz done! Time for some debugging snacks 🍪",
    "You cracked it! Have a git-commit break 😄",
    "Result: 100% geek energy ⚡",
    "You're now officially a keyboard ninja 🎯",
    "Awesome! Next: conquer the world with code 👾",
  ];

  const quote = funnyQuotes[score % funnyQuotes.length];

  if (!started) {
    return (
      <div
        className="min-h-screen flex items-center justify-center px-4"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1461749280684-dccba630e2f6?fit=crop&w=800&q=80")',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="bg-white bg-opacity-50 backdrop-blur-md rounded-3xl shadow-xl p-12 max-w-lg w-full text-center">
          <h1 className="text-5xl font-extrabold text-indigo-800 mb-6">Coding Quiz</h1>
          <p className="text-lg text-gray-700 mb-10">
            Test your computer & programming basics. <br /> Click below to begin.
          </p>
          <button
            onClick={() => setStarted(true)}
            className="bg-indigo-700 text-white text-xl font-bold px-12 py-4 rounded-full shadow-lg hover:bg-indigo-900 transition"
          >
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  if (isFinished) {
    return (
      <div
        className="min-h-screen flex items-center justify-center px-4"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1461749280684-dccba630e2f6?fit=crop&w=800&q=80")',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="bg-white bg-opacity-90 backdrop-blur-md rounded-3xl shadow-xl p-12 max-w-md w-full text-center">
          <h2 className="text-4xl font-bold text-indigo-800 mb-6">Quiz Complete!</h2>
          <p className="text-3xl font-semibold text-gray-900 mb-4">
            Your Score: <span className="text-green-600">{percentageScore}%</span>
          </p>
          <p className="italic text-indigo-700 mb-8 text-lg">{quote}</p>
          <div className="flex justify-center space-x-6">
            <button
              onClick={handleRestart}
              className="bg-indigo-700 text-white px-10 py-4 rounded-full text-xl font-bold shadow-lg hover:bg-indigo-900 transition"
            >
              Restart Quiz
            </button>
            <button
              onClick={() => navigate("/home")}
              className="bg-gray-500 text-white px-10 py-4 rounded-full text-xl font-bold shadow-lg hover:bg-gray-700 transition"
            >
              Return Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const current = codingQuestions[currentIndex];

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{
        backgroundImage:
          'url("https://images.unsplash.com/photo-1461749280684-dccba630e2f6?fit=crop&w=800&q=80")',
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="bg-white bg-opacity-90 backdrop-blur-md rounded-3xl shadow-xl p-10 max-w-3xl w-full">
        <div className="flex flex-col md:flex-row items-center justify-between mb-6">
          <div className="text-lg font-semibold text-indigo-900">
            Question <span className="text-indigo-700 font-extrabold">{currentIndex + 1}</span> / {codingQuestions.length}
          </div>
          <div className="flex items-center space-x-2 bg-indigo-100 px-5 py-2 rounded-full shadow-md w-24 justify-center">
            <svg
              className="w-6 h-6 text-red-600 animate-pulse"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3"></path>
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"></circle>
            </svg>
            <span className="font-bold text-red-600 text-lg">{timeLeft}s</span>
          </div>
        </div>
        <h2 className="text-3xl font-extrabold text-indigo-900 mb-10">{current.question}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {current.options.map((opt) => (
            <button
              key={opt}
              onClick={() => handleOptionSelect(opt)}
              className={`w-full rounded-2xl border-2 text-lg font-medium p-5 transition-shadow shadow-sm hover:shadow-lg ${
                selectedOption === opt
                  ? "bg-indigo-700 border-indigo-800 text-white"
                  : "bg-white border-gray-300 text-indigo-900 hover:bg-indigo-50"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
        <div className="flex justify-end mt-10">
          <button
            onClick={handleNext}
            disabled={!selectedOption}
            className={`px-10 py-4 rounded-full text-xl font-bold transition ${
              selectedOption
                ? "bg-indigo-700 text-white shadow-lg hover:bg-indigo-900"
                : "bg-gray-400 text-white cursor-not-allowed"
            }`}
          >
            {currentIndex + 1 === codingQuestions.length ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}
