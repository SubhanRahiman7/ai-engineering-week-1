import { requireString, ValidationError } from "./http.js";

export function validate(body) {
  const targetRole = requireString(body, "targetRole", 100);
  const experienceLevel = requireString(body, "experienceLevel", 50);
  const location = requireString(body, "location", 100);
  const { currentSkills } = body;
  const validSkills =
    Array.isArray(currentSkills) &&
    currentSkills.length <= 50 &&
    currentSkills.every((s) => typeof s === "string" && s.trim() && s.length <= 100);
  if (!validSkills) {
    throw new ValidationError("currentSkills must be an array of up to 50 non-empty strings");
  }
  const { weeksAvailable = 4 } = body;
  if (!Number.isInteger(weeksAvailable) || weeksAvailable < 1 || weeksAvailable > 52) {
    throw new ValidationError("weeksAvailable must be a whole number from 1 to 52");
  }
  return {
    targetRole,
    experienceLevel,
    location,
    currentSkills: currentSkills.map((s) => s.trim()),
    weeksAvailable,
  };
}
