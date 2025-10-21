import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { getReview } from "./src/controller/ai.controller.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Root route (for testing)
app.get("/", (req, res) => {
  res.send("Backend is running ✅");
});

// API route for frontend (real Gemini call)
app.post("/api/ask", getReview);

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});