import { NextResponse } from "next/server";
import { z } from "zod";
import { getAiProvider } from "@/lib/ai";

const userProfileSchema = z.object({
  name: z.string().default("Demo User"),
  country: z.string().default("Germany"),
  city: z.string().default("Berlin"),
  preferredInterfaceLanguage: z.string().default("en"),
  currentProfession: z.string().default("career changer"),
  pastExperience: z.string().default(""),
  education: z.string().default(""),
  languages: z.string().default(""),
  languagesSpoken: z.array(z.string()).default([]),
  otherLanguageNotes: z.string().default(""),
  germanLevel: z.string().default("A2"),
  englishLevel: z.string().default("B1"),
  targetSalary: z.string().default(""),
  preferredWorkType: z.enum(["remote", "hybrid", "onsite", "any"]).default("any"),
  physicalWorkAllowed: z.boolean().default(true),
  itInterest: z.coerce.number().min(0).max(10).default(5),
  weeklyLearningHours: z.coerce.number().min(1).max(60).default(6),
  relocationRadius: z.string().default("25 km"),
  cvText: z.string().default(""),
});

export async function POST(request: Request) {
  const payload = await request.json();
  const profile = userProfileSchema.parse(payload);
  const provider = getAiProvider();
  const [analysis, matches] = await Promise.all([provider.analyzeProfile(profile), provider.matchCareers(profile)]);

  return NextResponse.json({ analysis, matches });
}
