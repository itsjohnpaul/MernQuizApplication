import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import logicalBackground from "./assets/logical.jpg"; // Adjust path and filename

const logicalQuestions = [
  {
    question: "A man walks 30 meters south, then 40 meters east. How far is he from the starting point?",
    options: ["50 meters", "70 meters", "30 meters", "40 meters"],
    answer: "50 meters",
  },
  {
    question: "If all roses are flowers, and some flowers fade quickly, which statement is true?",
    options: [
      "All roses fade quickly",
      "Some roses fade quickly",
      "Some flowers are roses",
      "All flowers fade quickly",
    ],
    answer: "Some flowers are roses",
  },
  {
    question: "Find the odd one out: 2, 3, 5, 8, 7",
    options: ["2", "3", "5", "8"],
    answer: "8",
  },
  {
    question: "In a code language, 'APPLE' is written as 'BQQMF'. How is 'BANANA' written?",
    options: ["CBOBOB", "CBMBMB", "CBNBNB", "CBNBNA"],
    answer: "CBNBNB",
  },
  {
    question: "What comes next in the series: 2, 4, 8, 16, __?",
    options: ["18", "20", "32", "24"],
    answer: "32",
  },
  {
    question: "In a family tree, A is the brother of B. B is the father of C. How is C related to A?",
    options: ["Son", "Nephew", "Brother", "Father"],
    answer: "Nephew",
  },
  {
    question: "If 5 workers complete a job in 10 days, how many days will 10 workers take?",
    options: ["10 days", "5 days", "15 days", "20 days"],
    answer: "5 days",
  },
  {
    question: "Which number does not belong: 4, 9, 16, 25, 26",
    options: ["4", "9", "16", "26"],
    answer: "26",
  },
  {
    question: "Complete the analogy: Bird is to Air as Fish is to __?",
    options: ["Water", "Land", "Gills", "Sea"],
    answer: "Water",
  },
  {
    question: "If Monday is day 1, what day is 10 days later?",
    options: ["Wednesday", "Thursday", "Sunday", "Tuesday"],
    answer: "Wednesday",
  },
];

export default function LogicalReasoningQuiz() {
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

  // Calculate percentage score for backend
  const percentageScore = Math.round((score / logicalQuestions.length) * 100);

  // Send quiz result as percentage score on finish
  useEffect(() => {
    if (isFinished && userEmail) {
      fetch("http://localhost:5000/api/quiz-result", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userEmail, quizType: "Logical Reasoning", score: percentageScore }),
      });
    }
  }, [isFinished, percentageScore, userEmail]);

  const handleOptionSelect = (opt) => {
    setSelectedOption(opt);
  };

  const handleNext = () => {
    if (selectedOption === logicalQuestions[currentIndex].answer) {
      setScore((s) => s + 1);
    }
    setSelectedOption("");
    setTimeLeft(15);
    if (currentIndex + 1 < logicalQuestions.length) {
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
    "Logic wins! You nailed the quiz! 🧠",
    "Great reasoning skills! Keep it sharp! ✨",
    "You are a true thinker! Keep puzzling! 🧩",
    "Fantastic! Your logic is on point! 🎯",
    "Quiz done! Time to challenge yourself even more! 🚀",
  ];

  const quote = funnyQuotes[score % funnyQuotes.length];

  if (!started) {
    return (
      <div
        className="min-h-screen flex items-center justify-center px-4"
        style={{
          backgroundImage: `url(${logicalBackground})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="bg-white bg-opacity-70 backdrop-blur-md rounded-3xl shadow-xl p-12 max-w-lg w-full text-center">
          <h1 className="text-5xl font-extrabold text-indigo-800 mb-6">Logical Reasoning Quiz</h1>
          <p className="text-lg text-gray-700 mb-10">
            Test your logical reasoning skills. <br /> Click below to begin.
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
          backgroundImage: `url(${logicalBackground})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="bg-white bg-opacity-70 backdrop-blur-md rounded-3xl shadow-xl p-12 max-w-md w-full text-center">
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

  const current = logicalQuestions[currentIndex];

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{
        backgroundImage: `url(${logicalBackground})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        className="backdrop-blur-md rounded-3xl shadow-xl p-10 max-w-3xl w-full"
        style={{ backgroundColor: "rgba(255,255,255,0.6)" }}
      >
        <div className="flex flex-col md:flex-row items-center justify-between mb-6">
          <div className="text-lg font-semibold text-indigo-900">
            Question <span className="text-indigo-700 font-extrabold">{currentIndex + 1}</span> / {logicalQuestions.length}
          </div>
          <div className="flex items-center space-x-2 bg-indigo-100 px-5 py-2 rounded-full shadow-md w-24 justify-center">
            <svg
              className="w-6 h-6 text-red-600 animate-pulse"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3" />
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" />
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
            {currentIndex + 1 === logicalQuestions.length ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}
