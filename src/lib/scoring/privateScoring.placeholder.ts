import type { CareerMatchResult, CareerPath, UserProfileInput } from "@/types/skillpath";

export type PrivateScoringEngine = {
  calculateCareerMatches(input: UserProfileInput, careers: CareerPath[]): Promise<CareerMatchResult[]>;
};

// TODO: Connect private scoring service in a private repository.
// TODO: Keep production weights, formulas, datasets, calibration, and business rules out of this public demo.
// No real scoring formula is included here.

