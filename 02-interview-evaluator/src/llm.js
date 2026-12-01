import { ChatGoogle } from "@langchain/google";
import { requireEnv } from "./env.js";
import { buildMessages } from "./prompt.js";

// One chat model for the whole process.
const llm = new ChatGoogle({
  model: requireEnv("GEMINI_MODEL"),
  apiKey: requireEnv("GEMINI_API_KEY"),
  temperature: 0.2,
  maxRetries: 2,
});

export async function evaluateAnswer(input) {
  const message = await llm.invoke(buildMessages(input), { timeout: 30_000 });
  return message.text;
}
