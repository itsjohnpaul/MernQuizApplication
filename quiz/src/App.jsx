import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LandingPage from "./LandingPage";
import AuthPage from "./Authpage";
import HomePage from "./HomePage";
// y

// Import individual quiz pages per topic
import AptitudeQuiz from "./AptitudeQuiz";
import CodingQuiz from "./CodingQuiz";
import CLanguageQuiz from "./CLanguageQuiz";
import PythonQuiz from "./PythonQuiz";
import MathsQuiz from "./MathsQuiz";
import LogicalReasoningQuiz from "./LogicQuiz";
import EnglishGrammarQuiz from "./EnglishGrammarQuiz";
import JavaQuiz from "./JavaQuiz";
import ScienceQuiz from "./ScienceQuiz";
import HistoryQuiz from "./HistoryQuiz";
import GeneralKnowledgeQuiz from "./GeneralKnowledgeQuiz";
import BiologyQuiz from "./BiologyQuiz";

function PrivateRoute({ element }) {
  const user = localStorage.getItem("quizUser");
  return user ? element : <Navigate to="/auth" />;
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />


        {/* Private routes */}
        <Route path="/home" element={<PrivateRoute element={<HomePage />} />} />
        
        {/* Individual quiz routes */}
        <Route path="/quiz/Aptitude" element={<PrivateRoute element={<AptitudeQuiz />} />} />
        <Route path="/quiz/Coding" element={<PrivateRoute element={<CodingQuiz />} />} />
         <Route path="/quiz/C Language" element={<PrivateRoute element={<CLanguageQuiz />} />} />
         <Route path="/quiz/Python" element={<PrivateRoute element={<PythonQuiz />} />} />
           <Route path="/quiz/Maths" element={<PrivateRoute element={<MathsQuiz />} />} />
           <Route path="/quiz/Logical Reasoning" element={<PrivateRoute element={<LogicalReasoningQuiz />} />} />
                   <Route path="/quiz/English Grammar" element={<PrivateRoute element={<EnglishGrammarQuiz />} />} />
                           <Route path="/quiz/Java" element={<PrivateRoute element={<JavaQuiz />} />} />
        <Route path="/quiz/Science" element={<PrivateRoute element={<ScienceQuiz />} />} />
         <Route path="/quiz/Biology" element={<PrivateRoute element={<BiologyQuiz />} />} />
          <Route path="/quiz/History" element={<PrivateRoute element={<HistoryQuiz />} />}/>
        <Route path="/quiz/General Knowledge" element={<PrivateRoute element={<GeneralKnowledgeQuiz />} />} />
       

        {/* Demo mode accessible without login */}
        <Route path="/home-demo" element={<HomePage isDemo={true} />} />
      </Routes>
    </Router>
  );
}
