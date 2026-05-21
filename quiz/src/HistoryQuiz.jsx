import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import historyBackground from "./assets/history.jpg"; // Adjust the path as needed

const historyQuestions = [
  {
    question: "Who was the first President of the United States?",
    options: ["Abraham Lincoln", "George Washington", "Thomas Jefferson", "John Adams"],
    answer: "George Washington",
  },
  {
    question: "In which year did World War II end?",
    options: ["1945", "1939", "1918", "1963"],
    answer: "1945",
  },
  {
    question: "The Great Wall of China was primarily built to protect against?",
    options: ["Mongol invasions", "Japanese invasions", "Russian invasions", "Indian invasions"],
    answer: "Mongol invasions",
  },
  {
    question: "Who was known as the 'Maid of Orléans'?",
    options: ["Joan of Arc", "Marie Curie", "Cleopatra", "Queen Elizabeth I"],
    answer: "Joan of Arc",
  },
  {
    question: "The Renaissance began in which country?",
    options: ["France", "Italy", "Germany", "England"],
    answer: "Italy",
  },
  {
    question: "Who discovered America in 1492?",
    options: ["Christopher Columbus", "Ferdinand Magellan", "Marco Polo", "Vasco da Gama"],
    answer: "Christopher Columbus",
  },
  {
    question: "Which empire was ruled by Genghis Khan?",
    options: ["Roman Empire", "Mongol Empire", "Ottoman Empire", "British Empire"],
    answer: "Mongol Empire",
  },
  {
    question: "The Cold War was primarily between the USA and which other country?",
    options: ["China", "Russia (USSR)", "Germany", "Japan"],
    answer: "Russia (USSR)",
  },
  {
    question: "Who was the principal author of the Declaration of Independence?",
    options: ["Benjamin Franklin", "George Washington", "Thomas Jefferson", "John Hancock"],
    answer: "Thomas Jefferson",
  },
  {
    question: "Which historical event happened first?",
    options: ["French Revolution", "American Revolution", "World War I", "World War II"],
    answer: "American Revolution",
  },
];

export default function HistoryQuiz() {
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

  const percentageScore = Math.round((score / historyQuestions.length) * 100);

  useEffect(() => {
    if (isFinished && userEmail) {
      fetch("http://localhost:5000/api/quiz-result", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userEmail, quizType: "History", score: percentageScore }),
      });
    }
  }, [isFinished, percentageScore, userEmail]);

  const handleOptionSelect = (opt) => {
    setSelectedOption(opt);
  };

  const handleNext = () => {
    if (selectedOption === historyQuestions[currentIndex].answer) {
      setScore((s) => s + 1);
    }
    setSelectedOption("");
    setTimeLeft(15);
    if (currentIndex + 1 < historyQuestions.length) {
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
    "History buff! You know your past! 📜",
    "Great job! Time to make history! ✨",
    "You mastered history’s mysteries! 🏰",
    "Awesome! You’re a timeline guru! ⏳",
    "Quiz complete! Keep exploring the past! 🌍",
  ];

  const quote = funnyQuotes[score % funnyQuotes.length];

  if (!started) {
    return (
      <div
        className="min-h-screen flex items-center justify-center px-4"
        style={{
          backgroundImage: `url(${historyBackground})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="bg-white bg-opacity-70 backdrop-blur-md rounded-3xl shadow-xl p-12 max-w-lg w-full text-center">
          <h1 className="text-5xl font-extrabold text-indigo-800 mb-6">History Quiz</h1>
          <p className="text-lg text-gray-700 mb-10">
            Test your history knowledge. <br /> Click below to begin.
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
          backgroundImage: `url(${historyBackground})`,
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

  const current = historyQuestions[currentIndex];

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{
        backgroundImage: `url(${historyBackground})`,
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
            Question <span className="text-indigo-700 font-extrabold">{currentIndex + 1}</span> / {historyQuestions.length}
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
              onClick={() => setSelectedOption(opt)}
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
            {currentIndex + 1 === historyQuestions.length ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}
