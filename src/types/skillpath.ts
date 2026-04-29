export type WorkType = "remote" | "hybrid" | "onsite" | "any";
export type Difficulty = "Easy" | "Medium" | "Hard";
export type DemandLevel = "Low" | "Medium" | "High";

export type UserProfileInput = {
  name: string;
  country: string;
  city: string;
  preferredInterfaceLanguage: string;
  currentProfession: string;
  pastExperience: string;
  education: string;
  languages: string;
  languagesSpoken: string[];
  otherLanguageNotes: string;
  germanLevel: string;
  englishLevel: string;
  targetSalary: string;
  preferredWorkType: WorkType;
  physicalWorkAllowed: boolean;
  itInterest: number;
  weeklyLearningHours: number;
  relocationRadius: string;
  cvText: string;
};

export type AnalyzeProfileResult = {
  summary: string;
  strengthsIntro: string;
  constraintsIntro: string;
  recommendedDirectionsIntro: string;
  hardSkills: string[];
  softSkills: string[];
  transferableSkills: string[];
  strengths: string[];
  constraints: string[];
  recommendedDirections: string[];
};

export type CareerPath = {
  id: string;
  title: string;
  category: string;
  country: string;
  description: string;
  requiredSkills: string[];
  difficulty: Difficulty;
  transitionTime: string;
  salaryMin: number;
  salaryMax: number;
  demandLevel: DemandLevel;
};

export type CareerMatchResult = {
  careerId: string;
  matchScore: number;
  strengths: string[];
  missingSkills: string[];
  explanation: string;
  estimatedTransitionTime: string;
};

export type RoadmapWeek = {
  week: string;
  tasks: string[];
  practiceAssignments: string[];
  expectedOutcome: string;
};

export type RoadmapResult = {
  title: string;
  summary: string;
  days30: string[];
  days60: string[];
  days90: string[];
  weeklyPlan: RoadmapWeek[];
};

export type JobListing = {
  id: string;
  title: string;
  company: string;
  location: string;
  matchScore: number;
  requiredSkills: string[];
  missingSkills: string[];
  salaryRange: string;
};

export type DocumentGenerationResult = {
  cvSummary: string;
  bewerbung: string;
  xingSummary: string;
  interviewQuestions: string[];
  documentLanguage: string;
};
