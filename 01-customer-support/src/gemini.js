import { GoogleGenAI } from "@google/genai";
import { requireEnv } from "./env.js";
import { buildContents, SYSTEM_INSTRUCTION } from "./prompt.js";

// One client for the whole process.
const ai = new GoogleGenAI({
  apiKey: requireEnv("GEMINI_API_KEY"),
  httpOptions: { timeout: 30_000 },
});
const model = requireEnv("GEMINI_MODEL");

export async function generateReply(input) {
  const result = await ai.models.generateContent({
    model,
    contents: buildContents(input),
    config: { systemInstruction: SYSTEM_INSTRUCTION, temperature: 0.3 },
  });
  return result.text;
}
