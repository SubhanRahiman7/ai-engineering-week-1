import { tool } from "langchain";
import * as z from "zod";
import { universityInformation } from "./data.js";

export const TOPICS = universityInformation.map((entry) => entry.topic);

export function findInformation(topic) {
  const wanted = topic.trim().toLowerCase();
  const match = universityInformation.find((entry) => entry.topic === wanted);
  if (match) return { found: true, ...match };
  return { found: false, topic: wanted, availableTopics: TOPICS };
}

export const getUniversityInformation = tool(
  async ({ topic }) => {
    const result = findInformation(topic);
    console.log(`[tool executed] get_university_information topic="${topic}" found=${result.found}`);
    return JSON.stringify(result);
  },
  {
    name: "get_university_information",
    description:
      "Look up official university policy for one topic. Call once per topic when a question covers several.",
    schema: z.object({
      topic: z.string().describe(`One university topic: ${TOPICS.join(", ")}`),
    }),
  },
);
