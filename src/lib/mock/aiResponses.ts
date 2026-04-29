import type { AnalyzeProfileResult } from "@/types/skillpath";

export const defaultDemoAnalysis: AnalyzeProfileResult = {
  summary:
    "You are not starting from zero. Your previous experience contains transferable skills that can support a practical career transition.",
  strengthsIntro: "These strengths come from visible demo signals and transferable experience.",
  constraintsIntro: "These constraints help keep the roadmap realistic.",
  recommendedDirectionsIntro: "These are demo recommendations, not formal career advice.",
  hardSkills: ["Documentation", "Basic digital tools", "Process follow-through"],
  softSkills: ["Communication", "Reliability", "Problem solving"],
  transferableSkills: ["Structured work", "Customer orientation", "Learning ability"],
  strengths: ["Practical work experience", "Motivation to reskill", "Clear next-step potential"],
  constraints: ["Demo profile only", "No real personal data used"],
  recommendedDirections: ["Junior QA Tester", "IT Support Specialist", "Bürokraft"],
};

