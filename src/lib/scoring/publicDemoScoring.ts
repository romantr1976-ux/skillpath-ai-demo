import type { CareerMatchResult, CareerPath, UserProfileInput } from "@/types/skillpath";

// This is simplified demo scoring. Production scoring logic is intentionally excluded.
// It uses transparent keyword overlap only so the public repository does not reveal commercial formulas.

function stableBoost(seed: string) {
  let hash = 0;
  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash << 5) - hash + seed.charCodeAt(index);
    hash |= 0;
  }
  return Math.abs(hash % 14);
}

function tokenize(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-zäöüß0-9\s-]/gi, " ")
    .split(/\s+/)
    .filter(Boolean);
}

export function getCareerMatches(input: UserProfileInput, careers: CareerPath[]): CareerMatchResult[] {
  const profileText = `${input.currentProfession} ${input.pastExperience} ${input.education} ${input.cvText}`;
  const profileTokens = new Set(tokenize(profileText));

  return careers
    .map((career) => {
      const requiredTokens = career.requiredSkills.flatMap(tokenize);
      const overlap = requiredTokens.filter((token) => profileTokens.has(token));
      const interestBoost = Math.round((input.itInterest || 5) * (career.category.includes("Digital") ? 2.2 : 0.8));
      const base = 48 + overlap.length * 7 + interestBoost + stableBoost(`${career.id}-${profileText}`);
      const matchScore = Math.max(42, Math.min(94, base));
      const strengths = career.requiredSkills.filter((skill) =>
        tokenize(skill).some((token) => profileTokens.has(token)),
      );
      const missingSkills = career.requiredSkills.filter((skill) => !strengths.includes(skill)).slice(0, 4);

      return {
        careerId: career.id,
        matchScore,
        strengths: strengths.length ? strengths : ["Work discipline", "Learning readiness"],
        missingSkills,
        explanation: "Demo match based on visible keyword overlap, learning interest, and sample-only role signals.",
        estimatedTransitionTime: career.transitionTime,
      };
    })
    .sort((a, b) => b.matchScore - a.matchScore);
}

