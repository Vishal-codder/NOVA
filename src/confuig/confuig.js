import { GoogleGenerativeAI } from "@google/generative-ai";
const API_KEY = "AIzaSyCrCkuPywydh973XVNJ8s0z1rj_xEULWd4";
const genAI = new GoogleGenerativeAI(API_KEY);
async function runChat(prompt) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    return text;

  } catch (error) {
    console.error("Error with Gemini API call:", error);

    return "Sorry, I am unable to generate a response at the moment. Please try again later.";
  }
}
export default runChat;