import type {
  AnalyzeProfileResult,
  CareerMatchResult,
  DocumentGenerationResult,
  RoadmapResult,
  UserProfileInput,
} from "@/types/skillpath";

export type AiProvider = {
  analyzeProfile(input: UserProfileInput): Promise<AnalyzeProfileResult>;
  matchCareers(input: UserProfileInput): Promise<CareerMatchResult[]>;
  buildRoadmap(input: UserProfileInput, careerId: string): Promise<RoadmapResult>;
  generateDocuments(input: UserProfileInput, careerId?: string, documentLanguage?: string): Promise<DocumentGenerationResult>;
};

export type {
  AnalyzeProfileResult,
  CareerMatchResult,
  DocumentGenerationResult,
  RoadmapResult,
  UserProfileInput,
};
