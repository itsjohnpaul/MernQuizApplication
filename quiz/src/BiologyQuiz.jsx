import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import bioBackground from "./assets/bio.jpg"; // Adjust path as needed

const biologyQuestions = [
  {
    question: "What is the basic unit of life?",
    options: ["Atom", "Cell", "Molecule", "Organ"],
    answer: "Cell",
  },
  {
    question: "Which organelle is known as the powerhouse of the cell?",
    options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi apparatus"],
    answer: "Mitochondria",
  },
  {
    question: "DNA stands for?",
    options: [
      "Deoxyribonucleic acid",
      "Deoxyribogenetic acid",
      "Dialysed nucleic acid",
      "None of the above",
    ],
    answer: "Deoxyribonucleic acid",
  },
  {
    question: "What pigment gives plants their green color?",
    options: ["Chlorophyll", "Carotene", "Xanthophyll", "Hemoglobin"],
    answer: "Chlorophyll",
  },
  {
    question: "Photosynthesis takes place in the?",
    options: ["Chloroplast", "Mitochondria", "Nucleus", "Cytoplasm"],
    answer: "Chloroplast",
  },
  {
    question: "Humans have how many chromosomes?",
    options: ["23", "46", "44", "22"],
    answer: "46",
  },
  {
    question: "Which blood cells help fight infections?",
    options: ["Red blood cells", "White blood cells", "Platelets", "Plasma"],
    answer: "White blood cells",
  },
  {
    question: "The largest organ in the human body is the?",
    options: ["Heart", "Liver", "Skin", "Lungs"],
    answer: "Skin",
  },
  {
    question: "Which part of the brain controls balance?",
    options: ["Cerebrum", "Cerebellum", "Medulla", "Pons"],
    answer: "Cerebellum",
  },
  {
    question: "Respiration in plants mainly occurs in?",
    options: ["Leaves", "Roots", "Stems", "All above"],
    answer: "All above",
  },
];

export default function BiologyQuiz() {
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
  const percentageScore = Math.round((score / biologyQuestions.length) * 100);

  // Send quiz result as percentage score on finish
  useEffect(() => {
    if (isFinished && userEmail) {
      fetch("http://localhost:5000/api/quiz-result", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userEmail, quizType: "Biology", score: percentageScore }),
      });
    }
  }, [isFinished, percentageScore, userEmail]);

  const handleOptionSelect = (opt) => {
    setSelectedOption(opt);
  };

  const handleNext = () => {
    if (selectedOption === biologyQuestions[currentIndex].answer) {
      setScore((s) => s + 1);
    }
    setSelectedOption("");
    setTimeLeft(15);
    if (currentIndex + 1 < biologyQuestions.length) {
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
    "Biology ace! You understand life in detail! 🧬",
    "Great job! Keep exploring the wonders of life! 🌿",
    "You’re a Biology buff! Keep it up! 🧪",
    "Awesome! Your knowledge is flourishing! 🌸",
    "Quiz done! Time to learn more about nature! 🌍",
  ];

  const quote = funnyQuotes[score % funnyQuotes.length];

  if (!started) {
    return (
      <div
        className="min-h-screen flex items-center justify-center px-4"
        style={{
          backgroundImage: `url(${bioBackground})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="bg-white bg-opacity-70 backdrop-blur-md rounded-3xl shadow-xl p-12 max-w-lg w-full text-center">
          <h1 className="text-5xl font-extrabold text-indigo-800 mb-6">Biology Quiz</h1>
          <p className="text-lg text-gray-700 mb-10">
            Test your Biology knowledge. <br /> Click below to begin.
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
          backgroundImage: `url(${bioBackground})`,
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

  const current = biologyQuestions[currentIndex];

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{
        backgroundImage: `url(${bioBackground})`,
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
            Question <span className="text-indigo-700 font-extrabold">{currentIndex + 1}</span> / {biologyQuestions.length}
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
            {currentIndex + 1 === biologyQuestions.length ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}
