 require("dotenv").config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

const ai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function response(prompt) {
  try {
    const model = ai.getGenerativeModel({
      model: "gemini-2.0-flash",
      systemInstruction: `
        You are SpectateAI — a smart, friendly AI bot for Discord.
        Keep answers short, helpful, and a bit witty 😄.
      `,
    });

    const result = await model.generateContent(prompt);

    // ✅ Correct way to get the text
    const text = result.response.text();

    // ✅ Always return text, not the whole object
    return text && text.trim() !== "" ? text : "🤖 Hmm… I didn’t get that.";
  } catch (err) {
    console.error("❌ Error generating AI response:", err);
    return "⚙️ Something went wrong with the AI response!";
  }
}

module.exports = { response };
