// services/ai.service.js
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_KEY);

const model = genAI.getGenerativeModel({
  model: "gemini-2.0-flash",
  systemInstruction: `
  You are an AI code reviewer. 
  - Detect syntax errors, logic bugs, inefficiencies. 
  - Suggest best practices, optimizations, and security improvements.
  - Keep explanations clear and structured.
  `
});

export default async function generateContent(prompt) {
  try {
    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (error) {
    console.error("❌ Gemini API Error:", error);
    return "⚠️ Sorry, something went wrong while generating the review.";
  }
}
