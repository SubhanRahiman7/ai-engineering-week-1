import { requireString, ValidationError } from "./http.js";

export const TONES = ["professional", "friendly", "apologetic"];

export function validate(body) {
  const customerName = requireString(body, "customerName", 100);
  const complaint = requireString(body, "complaint");
  const tone = requireString(body, "tone", 20);
  if (!TONES.includes(tone)) {
    throw new ValidationError(`tone must be one of: ${TONES.join(", ")}`);
  }
  return { customerName, complaint, tone };
}
