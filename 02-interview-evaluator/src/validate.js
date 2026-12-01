import { requireString } from "./http.js";

export function validate(body) {
  const input = {
    topic: requireString(body, "topic", 100),
    difficulty: requireString(body, "difficulty", 50),
    question: requireString(body, "question"),
    candidateAnswer: requireString(body, "candidateAnswer"),
  };
  if (body.referenceAnswer !== undefined) {
    input.referenceAnswer = requireString(body, "referenceAnswer");
  }
  return input;
}
