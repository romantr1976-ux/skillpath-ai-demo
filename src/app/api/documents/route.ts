import { NextResponse } from "next/server";
import { z } from "zod";
import { getAiProvider } from "@/lib/ai";

const documentSchema = z.object({
  careerId: z.string().optional(),
  documentLanguage: z.string().default("de"),
  profile: z.object({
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
  }),
});

export async function POST(request: Request) {
  const payload = documentSchema.parse(await request.json());
  const provider = getAiProvider();
  const documents = await provider.generateDocuments(payload.profile, payload.careerId, payload.documentLanguage);

  return NextResponse.json(documents);
}
