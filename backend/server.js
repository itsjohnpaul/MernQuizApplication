const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/edulingo", { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err));


const userSchema = new mongoose.Schema({
  fullName: { type: String },
  email: {
    type: String,
    unique: true,
    required: true,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, // email regex
  },
  password: {
    type: String,
    required: true,
    minlength: 8,
  },
});
const User = mongoose.model("User", userSchema);


const quizResultSchema = new mongoose.Schema({
  userEmail: String,
  quizType: String,
  score: Number,
  time: { type: Date, default: Date.now },
});
const QuizResult = mongoose.model("QuizResult", quizResultSchema);


app.post("/api/register", async (req, res) => {
  const { fullName, email, password } = req.body;

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "Invalid email format" });
  }
  if (!password || password.length < 8) {
    return res.status(400).json({ error: "Password must be at least 8 characters" });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ fullName, email, password: hashedPassword });
    await user.save();
    res.json({ message: "User registered successfully" });
  } catch (err) {
    res.status(400).json({ error: "Email already exists or invalid data" });
  }
});


app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ error: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ error: "Password incorrect" });

    const token = jwt.sign({ userId: user._id }, "SECRET_KEY");
    res.json({
      message: "Login successful",
      token,
      fullName: user.fullName,
      email: user.email,
    });
  } catch (err) {
    res.status(500).json({ error: "Login failed" });
  }
});

app.post("/api/quiz-result", async (req, res) => {
  const { userEmail, quizType, score } = req.body;
  console.log("Received quiz result:", req.body);

  if (!userEmail) return res.status(400).json({ error: "No user provided" });

  try {
    await new QuizResult({ userEmail, quizType, score }).save();
    console.log("Quiz result saved for:", userEmail);
    res.json({ message: "Result saved" });
  } catch (e) {
    console.error("Error saving quiz result:", e);
    res.status(500).json({ error: "Saving failed" });
  }
});

app.get("/api/quiz-history/:email", async (req, res) => {
  try {
    const userEmail = req.params.email;
    const results = await QuizResult.find({ userEmail });
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch quiz history" });
  }
});
app.delete("/api/quiz-history/:id", async (req, res) => {
  try {
    const deleted = await QuizResult.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Record not found" });
    res.json({ message: "Quiz history deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete quiz history" });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
